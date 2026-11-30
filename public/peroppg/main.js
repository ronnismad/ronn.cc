var lp=Object.defineProperty;var Ct=(i,e)=>()=>(i&&(e=i(i=0)),e);var cp=(i,e)=>{for(var t in e)lp(i,t,{get:e[t],enumerable:!0})};function xh(i){let e=(i%24+24)%24,t=e<2.6?"insert":e<8.4?"record":e<10.8?"analyse":e<20?"result":e<22.6?"withdraw":"ready",n=e<2.6?gh(e/2.6):e<20?1:e<22.6?1-gh((e-20)/2.6):0;return{phase:t,insertion:n,progress:Math.max(0,Math.min(1,(e-2.6)/8.2)),hasResults:e>=10.8&&e<22.6,contact:e>=2.6&&e<20,elapsed:e}}var Dr,gh,la=Ct(()=>{Dr=Object.freeze({pulse:"72",spo2:"97.4",hba1c:"5.6",breathing:"14"}),gh=i=>{let e=Math.max(0,Math.min(1,i));return e*e*(3-2*e)}});function Yt(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]).toLowerCase()}function Mt(i,e,t){return Math.max(e,Math.min(t,i))}function Ac(i,e){return(i%e+e)%e}function Kp(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Jp(i,e,t){return i!==e?(t-i)/(e-i):0}function Wr(i,e,t){return(1-t)*i+t*e}function Yp(i,e,t,n){return Wr(i,e,1-Math.exp(-t*n))}function Qp(i,e=1){return e-Math.abs(Ac(i,e*2)-e)}function e0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function t0(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function n0(i,e){return i+Math.floor(Math.random()*(e-i+1))}function i0(i,e){return i+Math.random()*(e-i)}function r0(i){return i*(.5-Math.random())}function s0(i){i!==void 0&&(Eh=i);let e=Eh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function o0(i){return i*or}function a0(i){return i*gr}function l0(i){return(i&i-1)===0&&i!==0}function c0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function h0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function u0(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),d=o((e-n)/2),p=s((n-e)/2),g=o((n-e)/2);switch(r){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function fn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function rt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}function nd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function d0(){let i=Qr("canvas");return i.style.display="block",i}function Gr(i){i in Rh||(Rh[i]=!0,console.warn(i))}function p0(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function f0(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function m0(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}function kn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ar(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}function pa(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){_i.fromArray(i,s);let a=r.x*Math.abs(_i.x)+r.y*Math.abs(_i.y)+r.z*Math.abs(_i.z),l=e.dot(_i),c=t.dot(_i),h=n.dot(_i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Ta(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function E0(i,e,t,n,r,s,o,a){let l;if(e.side===St?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Qt,a),l===null)return null;Os.copy(a),Os.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Os);return c<t.near||c>t.far?null:{distance:c,point:Os.clone(),object:i}}function ks(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Ds),i.getVertexPosition(l,Ns),i.getVertexPosition(c,Bs);let h=E0(i,e,t,n,Ds,Ns,Bs,qh);if(h){let u=new T;ri.getBarycoord(qh,Ds,Ns,Bs,u),r&&(h.uv=ri.getInterpolatedAttribute(r,a,l,c,u,new he)),s&&(h.uv1=ri.getInterpolatedAttribute(s,a,l,c,u,new he)),o&&(h.normal=ri.getInterpolatedAttribute(o,a,l,c,u,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new T,materialIndex:0};ri.getNormal(Ds,Ns,Bs,d.normal),h.face=d,h.barycoord=u}return h}function Ar(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Bt(i){let e={};for(let t=0;t<i.length;t++){let n=Ar(i[t]);for(let r in n)e[r]=n[r]}return e}function R0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function rd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Je.workingColorSpace}function sd(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function D0(i){let e=new WeakMap;function t(a,l){let c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){let g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}function gm(i,e,t,n,r,s,o){let a=new Ue(0),l=s===!0?0:1,c,h,u=null,d=0,p=null;function g(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function x(M){let _=!1,A=g(M);A===null?f(a,l):A&&A.isColor&&(f(A,1),_=!0);let L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,o):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,_){let A=g(_);A&&(A.isCubeTexture||A.mapping===qo)?(h===void 0&&(h=new Ie(new Ut(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:Ar(An.backgroundCube.uniforms),vertexShader:An.backgroundCube.vertexShader,fragmentShader:An.backgroundCube.fragmentShader,side:St,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,E,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Mi.copy(_.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(mm.makeRotationFromEuler(Mi)),h.material.toneMapped=Je.getTransfer(A.colorSpace)!==st,(u!==A||d!==A.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,p=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new Ie(new yr(2,2),new _n({name:"BackgroundMaterial",uniforms:Ar(An.background.uniforms),vertexShader:An.background.vertexShader,fragmentShader:An.background.fragmentShader,side:Qt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Je.getTransfer(A.colorSpace)!==st,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,p=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,_){M.getRGB(Hs,rd(i)),n.buffers.color.setClear(Hs.r,Hs.g,Hs.b,_,o)}return{getClearColor:function(){return a},setClearColor:function(M,_=1){a.set(M),l=_,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(a,l)},render:x,addToRenderList:m}}function xm(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(v,R,k,U,B){let W=!1,F=u(U,k,R);s!==F&&(s=F,c(s.object)),W=p(v,U,k,B),W&&g(v,U,k,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(W||o)&&(o=!1,A(v,R,k,U),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,R,k){let U=k.wireframe===!0,B=n[v.id];B===void 0&&(B={},n[v.id]=B);let W=B[R.id];W===void 0&&(W={},B[R.id]=W);let F=W[U];return F===void 0&&(F=d(l()),W[U]=F),F}function d(v){let R=[],k=[],U=[];for(let B=0;B<t;B++)R[B]=0,k[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:U,object:v,attributes:{},index:null}}function p(v,R,k,U){let B=s.attributes,W=R.attributes,F=0,Q=k.getAttributes();for(let $ in Q)if(Q[$].location>=0){let me=B[$],_e=W[$];if(_e===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(_e=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(_e=v.instanceColor)),me===void 0||me.attribute!==_e||_e&&me.data!==_e.data)return!0;F++}return s.attributesNum!==F||s.index!==U}function g(v,R,k,U){let B={},W=R.attributes,F=0,Q=k.getAttributes();for(let $ in Q)if(Q[$].location>=0){let me=W[$];me===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(me=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(me=v.instanceColor));let _e={};_e.attribute=me,me&&me.data&&(_e.data=me.data),B[$]=_e,F++}s.attributes=B,s.attributesNum=F,s.index=U}function x(){let v=s.newAttributes;for(let R=0,k=v.length;R<k;R++)v[R]=0}function m(v){f(v,0)}function f(v,R){let k=s.newAttributes,U=s.enabledAttributes,B=s.attributeDivisors;k[v]=1,U[v]===0&&(i.enableVertexAttribArray(v),U[v]=1),B[v]!==R&&(i.vertexAttribDivisor(v,R),B[v]=R)}function M(){let v=s.newAttributes,R=s.enabledAttributes;for(let k=0,U=R.length;k<U;k++)R[k]!==v[k]&&(i.disableVertexAttribArray(k),R[k]=0)}function _(v,R,k,U,B,W,F){F===!0?i.vertexAttribIPointer(v,R,k,B,W):i.vertexAttribPointer(v,R,k,U,B,W)}function A(v,R,k,U){x();let B=U.attributes,W=k.getAttributes(),F=R.defaultAttributeValues;for(let Q in W){let $=W[Q];if($.location>=0){let ce=B[Q];if(ce===void 0&&(Q==="instanceMatrix"&&v.instanceMatrix&&(ce=v.instanceMatrix),Q==="instanceColor"&&v.instanceColor&&(ce=v.instanceColor)),ce!==void 0){let me=ce.normalized,_e=ce.itemSize,Oe=e.get(ce);if(Oe===void 0)continue;let je=Oe.buffer,j=Oe.type,ie=Oe.bytesPerElement,we=j===i.INT||j===i.UNSIGNED_INT||ce.gpuType===uc;if(ce.isInterleavedBufferAttribute){let oe=ce.data,Pe=oe.stride,Ne=ce.offset;if(oe.isInstancedInterleavedBuffer){for(let Be=0;Be<$.locationSize;Be++)f($.location+Be,oe.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Be=0;Be<$.locationSize;Be++)m($.location+Be);i.bindBuffer(i.ARRAY_BUFFER,je);for(let Be=0;Be<$.locationSize;Be++)_($.location+Be,_e/$.locationSize,j,me,Pe*ie,(Ne+_e/$.locationSize*Be)*ie,we)}else{if(ce.isInstancedBufferAttribute){for(let oe=0;oe<$.locationSize;oe++)f($.location+oe,ce.meshPerAttribute);v.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let oe=0;oe<$.locationSize;oe++)m($.location+oe);i.bindBuffer(i.ARRAY_BUFFER,je);for(let oe=0;oe<$.locationSize;oe++)_($.location+oe,_e/$.locationSize,j,me,_e*ie,_e/$.locationSize*oe*ie,we)}}else if(F!==void 0){let me=F[Q];if(me!==void 0)switch(me.length){case 2:i.vertexAttrib2fv($.location,me);break;case 3:i.vertexAttrib3fv($.location,me);break;case 4:i.vertexAttrib4fv($.location,me);break;default:i.vertexAttrib1fv($.location,me)}}}}M()}function L(){P();for(let v in n){let R=n[v];for(let k in R){let U=R[k];for(let B in U)h(U[B].object),delete U[B];delete R[k]}delete n[v]}}function E(v){if(n[v.id]===void 0)return;let R=n[v.id];for(let k in R){let U=R[k];for(let B in U)h(U[B].object),delete U[B];delete R[k]}delete n[v.id]}function I(v){for(let R in n){let k=n[R];if(k[v.id]===void 0)continue;let U=k[v.id];for(let B in U)h(U[B].object),delete U[B];delete k[v.id]}}function P(){b(),o=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:P,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfProgram:I,initAttributes:x,enableAttribute:m,disableUnusedAttributes:M}}function Am(i,e,t){let n;function r(c){n=c}function s(c,h){i.drawArrays(n,c,h),t.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),t.update(h,n,u))}function a(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];t.update(p,n,1)}function l(c,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ym(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let I=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(I){return!(I!==Jt&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){let P=I===ps&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(I!==Fn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==mn&&!P)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:A,vertexTextures:L,maxSamples:E}}function vm(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Bn,a=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||r;return r=d,n=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):c();else{let M=s?0:n,_=M*4,A=f.clippingState||null;l.value=A,A=h(g,d,_,p);for(let L=0;L!==_;++L)A[L]=t[L];f.clippingState=A,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let f=p+x*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,A=p;_!==x;++_,A+=4)o.copy(u[_]).applyMatrix4(M,a),o.normal.toArray(m,A),m[A+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function _m(i){let e=new WeakMap;function t(o,a){return a===el?o.mapping=hr:a===tl&&(o.mapping=ur),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===el||a===tl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ll(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}function bm(i){let e=[],t=[],n=[],r=i,s=i-nr+1+jh.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-nr?l=jh[o-i+nr-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,M=new Float32Array(x*g*p),_=new Float32Array(m*g*p),A=new Float32Array(f*g*p);for(let E=0;E<p;E++){let I=E%3*2/3-1,P=E>2?0:-1,b=[I,P,0,I+2/3,P,0,I+2/3,P+1,0,I,P,0,I+2/3,P+1,0,I,P+1,0];M.set(b,x*g*E),_.set(d,m*g*E);let v=[E,E,E,E,E,E];A.set(v,f*g*E)}let L=new ft;L.setAttribute("position",new vt(M,x)),L.setAttribute("uv",new vt(_,m)),L.setAttribute("faceIndex",new vt(A,f)),e.push(L),r>nr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Jh(i,e,t){let n=new Hn(i,e,t);return n.texture.mapping=qo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Vs(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function wm(i,e,t){let n=new Float32Array(Ri),r=new T(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:Ri,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:yc(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Yh(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yc(),fragmentShader:`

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
		`,blending:oi,depthTest:!1,depthWrite:!1})}function Qh(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:oi,depthTest:!1,depthWrite:!1})}function yc(){return`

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
	`}function Mm(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===el||l===tl,h=l===hr||l===ur;if(c||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new _r(i)),u=c?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return c&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new _r(i)),u=c?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let l=0,c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Sm(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&Gr("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Tm(i,e,t,n){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)e.remove(x[m])}d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)e.update(d[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,f=x.length;m<f;m++)e.update(x[m],i.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let M=p.array;x=p.version;for(let _=0,A=M.length;_<A;_+=3){let L=M[_+0],E=M[_+1],I=M[_+2];d.push(L,E,E,I,I,L)}}else if(g!==void 0){let M=g.array;x=g.version;for(let _=0,A=M.length/3-1;_<A;_+=3){let L=_+0,E=_+1,I=_+2;d.push(L,E,E,I,I,L)}}else return;let m=new(nd(d)?mo:fo)(d,1);m.version=x;let f=s.get(u);f&&e.remove(f),s.set(u,m)}function h(u){let d=s.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return s.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function Em(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,s,d*o),t.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,d*o,g),t.update(p,n,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];t.update(m,n,1)}function u(d,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,x,0,g);let f=0;for(let M=0;M<g;M++)f+=p[M]*x[M];t.update(f,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Rm(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Cm(i,e,t){let n=new WeakMap,r=new et;function s(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let b=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let A=a.attributes.position.count*_,L=1;A>e.maxTextureSize&&(L=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let E=new Float32Array(A*L*4*u),I=new uo(E,A,L,u);I.type=mn,I.needsUpdate=!0;let P=_*4;for(let v=0;v<u;v++){let R=m[v],k=f[v],U=M[v],B=A*L*4*v;for(let W=0;W<R.count;W++){let F=W*P;p===!0&&(r.fromBufferAttribute(R,W),E[B+F+0]=r.x,E[B+F+1]=r.y,E[B+F+2]=r.z,E[B+F+3]=0),g===!0&&(r.fromBufferAttribute(k,W),E[B+F+4]=r.x,E[B+F+5]=r.y,E[B+F+6]=r.z,E[B+F+7]=0),x===!0&&(r.fromBufferAttribute(U,W),E[B+F+8]=r.x,E[B+F+9]=r.y,E[B+F+10]=r.z,E[B+F+11]=U.itemSize===4?r.w:1)}}d={count:u,texture:I,size:new he(A,L)},n.set(a,d),a.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Im(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,h=l.geometry,u=e.get(l,h);if(r.get(u)!==c&&(e.update(u),r.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return u}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}function Cr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=tu[r];if(s===void 0&&(s=new Float32Array(r),tu[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function _t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function bt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function jo(i,e){let t=nu[e];t===void 0&&(t=new Int32Array(e),nu[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Pm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function zm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2fv(this.addr,e),bt(t,e)}}function Lm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(_t(t,e))return;i.uniform3fv(this.addr,e),bt(t,e)}}function Dm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4fv(this.addr,e),bt(t,e)}}function Nm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(_t(t,n))return;su.set(n),i.uniformMatrix2fv(this.addr,!1,su),bt(t,n)}}function Bm(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(_t(t,n))return;ru.set(n),i.uniformMatrix3fv(this.addr,!1,ru),bt(t,n)}}function Um(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(_t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(_t(t,n))return;iu.set(n),i.uniformMatrix4fv(this.addr,!1,iu),bt(t,n)}}function Om(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function km(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2iv(this.addr,e),bt(t,e)}}function Fm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3iv(this.addr,e),bt(t,e)}}function Hm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4iv(this.addr,e),bt(t,e)}}function Vm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Gm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(_t(t,e))return;i.uniform2uiv(this.addr,e),bt(t,e)}}function $m(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(_t(t,e))return;i.uniform3uiv(this.addr,e),bt(t,e)}}function qm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(_t(t,e))return;i.uniform4uiv(this.addr,e),bt(t,e)}}function Wm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(eu.compareFunction=td,s=eu):s=od,t.setTexture2D(e||s,r)}function Xm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||ld,r)}function jm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||cd,r)}function Zm(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||ad,r)}function Km(i){switch(i){case 5126:return Pm;case 35664:return zm;case 35665:return Lm;case 35666:return Dm;case 35674:return Nm;case 35675:return Bm;case 35676:return Um;case 5124:case 35670:return Om;case 35667:case 35671:return km;case 35668:case 35672:return Fm;case 35669:case 35673:return Hm;case 5125:return Vm;case 36294:return Gm;case 36295:return $m;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Wm;case 35679:case 36299:case 36307:return Xm;case 35680:case 36300:case 36308:case 36293:return jm;case 36289:case 36303:case 36311:case 36292:return Zm}}function Jm(i,e){i.uniform1fv(this.addr,e)}function Ym(i,e){let t=Cr(e,this.size,2);i.uniform2fv(this.addr,t)}function Qm(i,e){let t=Cr(e,this.size,3);i.uniform3fv(this.addr,t)}function e2(i,e){let t=Cr(e,this.size,4);i.uniform4fv(this.addr,t)}function t2(i,e){let t=Cr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function n2(i,e){let t=Cr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function i2(i,e){let t=Cr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function r2(i,e){i.uniform1iv(this.addr,e)}function s2(i,e){i.uniform2iv(this.addr,e)}function o2(i,e){i.uniform3iv(this.addr,e)}function a2(i,e){i.uniform4iv(this.addr,e)}function l2(i,e){i.uniform1uiv(this.addr,e)}function c2(i,e){i.uniform2uiv(this.addr,e)}function h2(i,e){i.uniform3uiv(this.addr,e)}function u2(i,e){i.uniform4uiv(this.addr,e)}function d2(i,e,t){let n=this.cache,r=e.length,s=jo(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),bt(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||od,s[o])}function p2(i,e,t){let n=this.cache,r=e.length,s=jo(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),bt(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||ld,s[o])}function f2(i,e,t){let n=this.cache,r=e.length,s=jo(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),bt(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||cd,s[o])}function m2(i,e,t){let n=this.cache,r=e.length,s=jo(t,r);_t(n,s)||(i.uniform1iv(this.addr,s),bt(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||ad,s[o])}function g2(i){switch(i){case 5126:return Jm;case 35664:return Ym;case 35665:return Qm;case 35666:return e2;case 35674:return t2;case 35675:return n2;case 35676:return i2;case 5124:case 35670:return r2;case 35667:case 35671:return s2;case 35668:case 35672:return o2;case 35669:case 35673:return a2;case 5125:return l2;case 36294:return c2;case 36295:return h2;case 36296:return u2;case 35678:case 36198:case 36298:case 36306:case 35682:return d2;case 35679:case 36299:case 36307:return p2;case 35680:case 36300:case 36308:case 36293:return f2;case 36289:case 36303:case 36311:case 36292:return m2}}function ou(i,e){i.seq.push(e),i.map[e.id]=e}function x2(i,e,t){let n=i.name,r=n.length;for(Na.lastIndex=0;;){let s=Na.exec(n),o=Na.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){ou(t,c===void 0?new Dl(a,i,e):new Nl(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Bl(a),ou(t,u)),t=u}}}function au(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function v2(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function _2(i){Je._getMatrix(lu,Je.workingColorSpace,i);let e=`mat3( ${lu.elements.map(t=>t.toFixed(4))} )`;switch(Je.getTransfer(i)){case Xo:return[e,"LinearTransferOETF"];case st:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function cu(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+v2(i.getShaderSource(e),o)}else return r}function b2(i,e){let t=_2(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function w2(i,e){let t;switch(e){case zp:t="Linear";break;case Lp:t="Reinhard";break;case Dp:t="Cineon";break;case cc:t="ACESFilmic";break;case Bp:t="AgX";break;case Up:t="Neutral";break;case Np:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function M2(){Je.getLuminanceCoefficients(Gs);let i=Gs.x.toFixed(4),e=Gs.y.toFixed(4),t=Gs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($r).join(`
`)}function T2(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function E2(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function $r(i){return i!==""}function hu(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function uu(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Ul(i){return i.replace(R2,I2)}function I2(i,e){let t=qe[e];if(t===void 0){let n=C2.get(e);if(n!==void 0)t=qe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ul(t)}function du(i){return i.replace(P2,z2)}function z2(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function pu(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function L2(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Hu?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===lc?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Nn&&(e="SHADOWMAP_TYPE_VSM"),e}function D2(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hr:case ur:e="ENVMAP_TYPE_CUBE";break;case qo:e="ENVMAP_TYPE_CUBE_UV";break}return e}function N2(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ur:e="ENVMAP_MODE_REFRACTION";break}return e}function B2(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vu:e="ENVMAP_BLENDING_MULTIPLY";break;case Ip:e="ENVMAP_BLENDING_MIX";break;case Pp:e="ENVMAP_BLENDING_ADD";break}return e}function U2(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function O2(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=L2(t),c=D2(t),h=N2(t),u=B2(t),d=U2(t),p=S2(t),g=T2(s),x=r.createProgram(),m,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($r).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter($r).join(`
`),f.length>0&&(f+=`
`)):(m=[pu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($r).join(`
`),f=[pu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?qe.tonemapping_pars_fragment:"",t.toneMapping!==ai?w2("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,b2("linearToOutputTexel",t.outputColorSpace),M2(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($r).join(`
`)),o=Ul(o),o=hu(o,t),o=uu(o,t),a=Ul(a),a=hu(a,t),a=uu(a,t),o=du(o),a=du(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let _=M+m+o,A=M+f+a,L=au(r,r.VERTEX_SHADER,_),E=au(r,r.FRAGMENT_SHADER,A);r.attachShader(x,L),r.attachShader(x,E),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function I(R){if(i.debug.checkShaderErrors){let k=r.getProgramInfoLog(x).trim(),U=r.getShaderInfoLog(L).trim(),B=r.getShaderInfoLog(E).trim(),W=!0,F=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,L,E);else{let Q=cu(r,L,"vertex"),$=cu(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+Q+`
`+$)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(U===""||B==="")&&(F=!1);F&&(R.diagnostics={runnable:W,programLog:k,vertexShader:{log:U,prefix:m},fragmentShader:{log:B,prefix:f}})}r.deleteShader(L),r.deleteShader(E),P=new lr(r,x),b=E2(r,x)}let P;this.getUniforms=function(){return P===void 0&&I(this),P};let b;this.getAttributes=function(){return b===void 0&&I(this),b};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=r.getProgramParameter(x,A2)),v},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=y2++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=E,this}function F2(i,e,t,n,r,s,o){let a=new po,l=new Ol,c=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,v,R,k,U){let B=k.fog,W=U.geometry,F=b.isMeshStandardMaterial?k.environment:null,Q=(b.isMeshStandardMaterial?t:e).get(b.envMap||F),$=Q&&Q.mapping===qo?Q.image.height:null,ce=g[b.type];b.precision!==null&&(p=r.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let me=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,_e=me!==void 0?me.length:0,Oe=0;W.morphAttributes.position!==void 0&&(Oe=1),W.morphAttributes.normal!==void 0&&(Oe=2),W.morphAttributes.color!==void 0&&(Oe=3);let je,j,ie,we;if(ce){let it=An[ce];je=it.vertexShader,j=it.fragmentShader}else je=b.vertexShader,j=b.fragmentShader,l.update(b),ie=l.getVertexShaderID(b),we=l.getFragmentShaderID(b);let oe=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),Ne=U.isInstancedMesh===!0,Be=U.isBatchedMesh===!0,Ze=!!b.map,K=!!b.matcap,te=!!Q,C=!!b.aoMap,Me=!!b.lightMap,Y=!!b.bumpMap,ue=!!b.normalMap,ae=!!b.displacementMap,ze=!!b.emissiveMap,Ae=!!b.metalnessMap,S=!!b.roughnessMap,y=b.anisotropy>0,O=b.clearcoat>0,X=b.dispersion>0,J=b.iridescence>0,q=b.sheen>0,be=b.transmission>0,de=y&&!!b.anisotropyMap,ge=O&&!!b.clearcoatMap,He=O&&!!b.clearcoatNormalMap,ne=O&&!!b.clearcoatRoughnessMap,pe=J&&!!b.iridescenceMap,Le=J&&!!b.iridescenceThicknessMap,ee=q&&!!b.sheenColorMap,re=q&&!!b.sheenRoughnessMap,De=!!b.specularMap,Re=!!b.specularColorMap,Xe=!!b.specularIntensityMap,z=be&&!!b.transmissionMap,le=be&&!!b.thicknessMap,G=!!b.gradientMap,Z=!!b.alphaMap,xe=b.alphaTest>0,ye=!!b.alphaHash,Ve=!!b.extensions,pt=ai;b.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(pt=i.toneMapping);let Rt={shaderID:ce,shaderType:b.type,shaderName:b.name,vertexShader:je,fragmentShader:j,defines:b.defines,customVertexShaderID:ie,customFragmentShaderID:we,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:Be,batchingColor:Be&&U._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&U.instanceColor!==null,instancingMorph:Ne&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:Lt,alphaToCoverage:!!b.alphaToCoverage,map:Ze,matcap:K,envMap:te,envMapMode:te&&Q.mapping,envMapCubeUVHeight:$,aoMap:C,lightMap:Me,bumpMap:Y,normalMap:ue,displacementMap:d&&ae,emissiveMap:ze,normalMapObjectSpace:ue&&b.normalMapType===Vp,normalMapTangentSpace:ue&&b.normalMapType===ed,metalnessMap:Ae,roughnessMap:S,anisotropy:y,anisotropyMap:de,clearcoat:O,clearcoatMap:ge,clearcoatNormalMap:He,clearcoatRoughnessMap:ne,dispersion:X,iridescence:J,iridescenceMap:pe,iridescenceThicknessMap:Le,sheen:q,sheenColorMap:ee,sheenRoughnessMap:re,specularMap:De,specularColorMap:Re,specularIntensityMap:Xe,transmission:be,transmissionMap:z,thicknessMap:le,gradientMap:G,opaque:b.transparent===!1&&b.blending===rr&&b.alphaToCoverage===!1,alphaMap:Z,alphaTest:xe,alphaHash:ye,combine:b.combine,mapUv:Ze&&x(b.map.channel),aoMapUv:C&&x(b.aoMap.channel),lightMapUv:Me&&x(b.lightMap.channel),bumpMapUv:Y&&x(b.bumpMap.channel),normalMapUv:ue&&x(b.normalMap.channel),displacementMapUv:ae&&x(b.displacementMap.channel),emissiveMapUv:ze&&x(b.emissiveMap.channel),metalnessMapUv:Ae&&x(b.metalnessMap.channel),roughnessMapUv:S&&x(b.roughnessMap.channel),anisotropyMapUv:de&&x(b.anisotropyMap.channel),clearcoatMapUv:ge&&x(b.clearcoatMap.channel),clearcoatNormalMapUv:He&&x(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&x(b.clearcoatRoughnessMap.channel),iridescenceMapUv:pe&&x(b.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&x(b.iridescenceThicknessMap.channel),sheenColorMapUv:ee&&x(b.sheenColorMap.channel),sheenRoughnessMapUv:re&&x(b.sheenRoughnessMap.channel),specularMapUv:De&&x(b.specularMap.channel),specularColorMapUv:Re&&x(b.specularColorMap.channel),specularIntensityMapUv:Xe&&x(b.specularIntensityMap.channel),transmissionMapUv:z&&x(b.transmissionMap.channel),thicknessMapUv:le&&x(b.thicknessMap.channel),alphaMapUv:Z&&x(b.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(ue||y),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!W.attributes.uv&&(Ze||Z),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Pe,skinning:U.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:_e,morphTextureStride:Oe,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:pt,decodeVideoTexture:Ze&&b.map.isVideoTexture===!0&&Je.getTransfer(b.map.colorSpace)===st,decodeVideoTextureEmissive:ze&&b.emissiveMap.isVideoTexture===!0&&Je.getTransfer(b.emissiveMap.colorSpace)===st,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Kt,flipSided:b.side===St,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Ve&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&b.extensions.multiDraw===!0||Be)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Rt.vertexUv1s=c.has(1),Rt.vertexUv2s=c.has(2),Rt.vertexUv3s=c.has(3),c.clear(),Rt}function f(b){let v=[];if(b.shaderID?v.push(b.shaderID):(v.push(b.customVertexShaderID),v.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)v.push(R),v.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(M(v,b),_(v,b),v.push(i.outputColorSpace)),v.push(b.customProgramCacheKey),v.join()}function M(b,v){b.push(v.precision),b.push(v.outputColorSpace),b.push(v.envMapMode),b.push(v.envMapCubeUVHeight),b.push(v.mapUv),b.push(v.alphaMapUv),b.push(v.lightMapUv),b.push(v.aoMapUv),b.push(v.bumpMapUv),b.push(v.normalMapUv),b.push(v.displacementMapUv),b.push(v.emissiveMapUv),b.push(v.metalnessMapUv),b.push(v.roughnessMapUv),b.push(v.anisotropyMapUv),b.push(v.clearcoatMapUv),b.push(v.clearcoatNormalMapUv),b.push(v.clearcoatRoughnessMapUv),b.push(v.iridescenceMapUv),b.push(v.iridescenceThicknessMapUv),b.push(v.sheenColorMapUv),b.push(v.sheenRoughnessMapUv),b.push(v.specularMapUv),b.push(v.specularColorMapUv),b.push(v.specularIntensityMapUv),b.push(v.transmissionMapUv),b.push(v.thicknessMapUv),b.push(v.combine),b.push(v.fogExp2),b.push(v.sizeAttenuation),b.push(v.morphTargetsCount),b.push(v.morphAttributeCount),b.push(v.numDirLights),b.push(v.numPointLights),b.push(v.numSpotLights),b.push(v.numSpotLightMaps),b.push(v.numHemiLights),b.push(v.numRectAreaLights),b.push(v.numDirLightShadows),b.push(v.numPointLightShadows),b.push(v.numSpotLightShadows),b.push(v.numSpotLightShadowsWithMaps),b.push(v.numLightProbes),b.push(v.shadowMapType),b.push(v.toneMapping),b.push(v.numClippingPlanes),b.push(v.numClipIntersection),b.push(v.depthPacking)}function _(b,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),b.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),b.push(a.mask)}function A(b){let v=g[b.type],R;if(v){let k=An[v];R=C0.clone(k.uniforms)}else R=b.uniforms;return R}function L(b,v){let R;for(let k=0,U=h.length;k<U;k++){let B=h[k];if(B.cacheKey===v){R=B,++R.usedTimes;break}}return R===void 0&&(R=new O2(i,v,b,s),h.push(R)),R}function E(b){if(--b.usedTimes===0){let v=h.indexOf(b);h[v]=h[h.length-1],h.pop(),b.destroy()}}function I(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:A,acquireProgram:L,releaseProgram:E,releaseShaderCache:I,programs:h,dispose:P}}function H2(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function V2(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function fu(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function mu(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,d,p,g,x,m){let f=i[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),e++,f}function a(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?r.push(f):t.push(f)}function l(u,d,p,g,x,m){let f=o(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||V2),n.length>1&&n.sort(d||fu),r.length>1&&r.sort(d||fu)}function h(){for(let u=e,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:h,sort:c}}function G2(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new mu,i.set(n,[o])):r>=s.length?(o=new mu,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function $2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new T,color:new Ue};break;case"SpotLight":t={position:new T,direction:new T,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new T,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new T,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new T,halfWidth:new T,halfHeight:new T};break}return i[e.id]=t,t}}}function q2(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function X2(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function j2(i){let e=new $2,t=q2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new T);let r=new T,s=new Fe,o=new Fe;function a(c){let h=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,M=0,_=0,A=0,L=0,E=0,I=0;c.sort(X2);for(let b=0,v=c.length;b<v;b++){let R=c[b],k=R.color,U=R.intensity,B=R.distance,W=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=k.r*U,u+=k.g*U,d+=k.b*U;else if(R.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(R.sh.coefficients[F],U);I++}else if(R.isDirectionalLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,$=t.get(R);$.shadowIntensity=Q.intensity,$.shadowBias=Q.bias,$.shadowNormalBias=Q.normalBias,$.shadowRadius=Q.radius,$.shadowMapSize=Q.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=R.shadow.matrix,M++}n.directional[p]=F,p++}else if(R.isSpotLight){let F=e.get(R);F.position.setFromMatrixPosition(R.matrixWorld),F.color.copy(k).multiplyScalar(U),F.distance=B,F.coneCos=Math.cos(R.angle),F.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),F.decay=R.decay,n.spot[x]=F;let Q=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,Q.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[x]=Q.matrix,R.castShadow){let $=t.get(R);$.shadowIntensity=Q.intensity,$.shadowBias=Q.bias,$.shadowNormalBias=Q.normalBias,$.shadowRadius=Q.radius,$.shadowMapSize=Q.mapSize,n.spotShadow[x]=$,n.spotShadowMap[x]=W,A++}x++}else if(R.isRectAreaLight){let F=e.get(R);F.color.copy(k).multiplyScalar(U),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=F,m++}else if(R.isPointLight){let F=e.get(R);if(F.color.copy(R.color).multiplyScalar(R.intensity),F.distance=R.distance,F.decay=R.decay,R.castShadow){let Q=R.shadow,$=t.get(R);$.shadowIntensity=Q.intensity,$.shadowBias=Q.bias,$.shadowNormalBias=Q.normalBias,$.shadowRadius=Q.radius,$.shadowMapSize=Q.mapSize,$.shadowCameraNear=Q.camera.near,$.shadowCameraFar=Q.camera.far,n.pointShadow[g]=$,n.pointShadowMap[g]=W,n.pointShadowMatrix[g]=R.shadow.matrix,_++}n.point[g]=F,g++}else if(R.isHemisphereLight){let F=e.get(R);F.skyColor.copy(R.color).multiplyScalar(U),F.groundColor.copy(R.groundColor).multiplyScalar(U),n.hemi[f]=F,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==p||P.pointLength!==g||P.spotLength!==x||P.rectAreaLength!==m||P.hemiLength!==f||P.numDirectionalShadows!==M||P.numPointShadows!==_||P.numSpotShadows!==A||P.numSpotMaps!==L||P.numLightProbes!==I)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=A,n.spotShadowMap.length=A,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=A+L-E,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=I,P.directionalLength=p,P.pointLength=g,P.spotLength=x,P.rectAreaLength=m,P.hemiLength=f,P.numDirectionalShadows=M,P.numPointShadows=_,P.numSpotShadows=A,P.numSpotMaps=L,P.numLightProbes=I,n.version=W2++)}function l(c,h){let u=0,d=0,p=0,g=0,x=0,m=h.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){let _=c[f];if(_.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),u++}else if(_.isSpotLight){let A=n.spot[p];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let A=n.rectArea[g];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),A.halfWidth.set(_.width*.5,0,0),A.halfHeight.set(0,_.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let A=n.point[d];A.position.setFromMatrixPosition(_.matrixWorld),A.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let A=n.hemi[x];A.direction.setFromMatrixPosition(_.matrixWorld),A.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function gu(i){let e=new j2(i),t=[],n=[];function r(h){c.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function l(h){e.setupView(t,h)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Z2(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new gu(i),e.set(r,[a])):s>=o.length?(a=new gu(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function Y2(i,e,t){let n=new es,r=new he,s=new he,o=new et,a=new Fl({depthPacking:Hp}),l=new Hl,c={},h=t.maxTextureSize,u={[Qt]:St,[St]:Qt,[Kt]:Kt},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:K2,fragmentShader:J2}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new ft;g.setAttribute("position",new vt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ie(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Hu;let f=this.type;this.render=function(E,I,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=i.getRenderTarget(),v=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),k=i.state;k.setBlending(oi),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=f!==Nn&&this.type===Nn,B=f===Nn&&this.type!==Nn;for(let W=0,F=E.length;W<F;W++){let Q=E[W],$=Q.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let ce=$.getFrameExtents();if(r.multiply(ce),s.copy($.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/ce.x),r.x=s.x*ce.x,$.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/ce.y),r.y=s.y*ce.y,$.mapSize.y=s.y)),$.map===null||U===!0||B===!0){let _e=this.type!==Nn?{minFilter:zt,magFilter:zt}:{};$.map!==null&&$.map.dispose(),$.map=new Hn(r.x,r.y,_e),$.map.texture.name=Q.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let me=$.getViewportCount();for(let _e=0;_e<me;_e++){let Oe=$.getViewport(_e);o.set(s.x*Oe.x,s.y*Oe.y,s.x*Oe.z,s.y*Oe.w),k.viewport(o),$.updateMatrices(Q,_e),n=$.getFrustum(),A(I,P,$.camera,Q,this.type)}$.isPointLightShadow!==!0&&this.type===Nn&&M($,P),$.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(b,v,R)};function M(E,I){let P=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Hn(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(I,null,P,d,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(I,null,P,p,x,null)}function _(E,I,P,b){let v=null,R=P.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)v=R;else if(v=P.isPointLight===!0?l:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let k=v.uuid,U=I.uuid,B=c[k];B===void 0&&(B={},c[k]=B);let W=B[U];W===void 0&&(W=v.clone(),B[U]=W,I.addEventListener("dispose",L)),v=W}if(v.visible=I.visible,v.wireframe=I.wireframe,b===Nn?v.side=I.shadowSide!==null?I.shadowSide:I.side:v.side=I.shadowSide!==null?I.shadowSide:u[I.side],v.alphaMap=I.alphaMap,v.alphaTest=I.alphaTest,v.map=I.map,v.clipShadows=I.clipShadows,v.clippingPlanes=I.clippingPlanes,v.clipIntersection=I.clipIntersection,v.displacementMap=I.displacementMap,v.displacementScale=I.displacementScale,v.displacementBias=I.displacementBias,v.wireframeLinewidth=I.wireframeLinewidth,v.linewidth=I.linewidth,P.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let k=i.properties.get(v);k.light=P}return v}function A(E,I,P,b,v){if(E.visible===!1)return;if(E.layers.test(I.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&v===Nn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,E.matrixWorld);let U=e.update(E),B=E.material;if(Array.isArray(B)){let W=U.groups;for(let F=0,Q=W.length;F<Q;F++){let $=W[F],ce=B[$.materialIndex];if(ce&&ce.visible){let me=_(E,ce,b,v);E.onBeforeShadow(i,E,I,P,U,me,$),i.renderBufferDirect(P,null,U,me,E,$),E.onAfterShadow(i,E,I,P,U,me,$)}}}else if(B.visible){let W=_(E,B,b,v);E.onBeforeShadow(i,E,I,P,U,W,null),i.renderBufferDirect(P,null,U,W,E,null),E.onAfterShadow(i,E,I,P,U,W,null)}}let k=E.children;for(let U=0,B=k.length;U<B;U++)A(k[U],I,P,b,v)}function L(E){E.target.removeEventListener("dispose",L);for(let P in c){let b=c[P],v=E.target.uuid;v in b&&(b[v].dispose(),delete b[v])}}}function eg(i,e){function t(){let z=!1,le=new et,G=null,Z=new et(0,0,0,0);return{setMask:function(xe){G!==xe&&!z&&(i.colorMask(xe,xe,xe,xe),G=xe)},setLocked:function(xe){z=xe},setClear:function(xe,ye,Ve,pt,Rt){Rt===!0&&(xe*=pt,ye*=pt,Ve*=pt),le.set(xe,ye,Ve,pt),Z.equals(le)===!1&&(i.clearColor(xe,ye,Ve,pt),Z.copy(le))},reset:function(){z=!1,G=null,Z.set(-1,0,0,0)}}}function n(){let z=!1,le=!1,G=null,Z=null,xe=null;return{setReversed:function(ye){if(le!==ye){let Ve=e.get("EXT_clip_control");le?Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.ZERO_TO_ONE_EXT):Ve.clipControlEXT(Ve.LOWER_LEFT_EXT,Ve.NEGATIVE_ONE_TO_ONE_EXT);let pt=xe;xe=null,this.setClear(pt)}le=ye},getReversed:function(){return le},setTest:function(ye){ye?oe(i.DEPTH_TEST):Pe(i.DEPTH_TEST)},setMask:function(ye){G!==ye&&!z&&(i.depthMask(ye),G=ye)},setFunc:function(ye){if(le&&(ye=Q2[ye]),Z!==ye){switch(ye){case Xa:i.depthFunc(i.NEVER);break;case ja:i.depthFunc(i.ALWAYS);break;case Za:i.depthFunc(i.LESS);break;case cr:i.depthFunc(i.LEQUAL);break;case Ka:i.depthFunc(i.EQUAL);break;case Ja:i.depthFunc(i.GEQUAL);break;case Ya:i.depthFunc(i.GREATER);break;case Qa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=ye}},setLocked:function(ye){z=ye},setClear:function(ye){xe!==ye&&(le&&(ye=1-ye),i.clearDepth(ye),xe=ye)},reset:function(){z=!1,G=null,Z=null,xe=null,le=!1}}}function r(){let z=!1,le=null,G=null,Z=null,xe=null,ye=null,Ve=null,pt=null,Rt=null;return{setTest:function(it){z||(it?oe(i.STENCIL_TEST):Pe(i.STENCIL_TEST))},setMask:function(it){le!==it&&!z&&(i.stencilMask(it),le=it)},setFunc:function(it,cn,En){(G!==it||Z!==cn||xe!==En)&&(i.stencilFunc(it,cn,En),G=it,Z=cn,xe=En)},setOp:function(it,cn,En){(ye!==it||Ve!==cn||pt!==En)&&(i.stencilOp(it,cn,En),ye=it,Ve=cn,pt=En)},setLocked:function(it){z=it},setClear:function(it){Rt!==it&&(i.clearStencil(it),Rt=it)},reset:function(){z=!1,le=null,G=null,Z=null,xe=null,ye=null,Ve=null,pt=null,Rt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,M=null,_=null,A=null,L=null,E=null,I=new Ue(0,0,0),P=0,b=!1,v=null,R=null,k=null,U=null,B=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,Q=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec($)[1]),F=Q>=1):$.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),F=Q>=2);let ce=null,me={},_e=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),je=new et().fromArray(_e),j=new et().fromArray(Oe);function ie(z,le,G,Z){let xe=new Uint8Array(4),ye=i.createTexture();i.bindTexture(z,ye),i.texParameteri(z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ve=0;Ve<G;Ve++)z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY?i.texImage3D(le,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(le+Ve,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return ye}let we={};we[i.TEXTURE_2D]=ie(i.TEXTURE_2D,i.TEXTURE_2D,1),we[i.TEXTURE_CUBE_MAP]=ie(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[i.TEXTURE_2D_ARRAY]=ie(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),we[i.TEXTURE_3D]=ie(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),oe(i.DEPTH_TEST),o.setFunc(cr),Y(!1),ue(Ah),oe(i.CULL_FACE),C(oi);function oe(z){h[z]!==!0&&(i.enable(z),h[z]=!0)}function Pe(z){h[z]!==!1&&(i.disable(z),h[z]=!1)}function Ne(z,le){return u[z]!==le?(i.bindFramebuffer(z,le),u[z]=le,z===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=le),z===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=le),!0):!1}function Be(z,le){let G=p,Z=!1;if(z){G=d.get(le),G===void 0&&(G=[],d.set(le,G));let xe=z.textures;if(G.length!==xe.length||G[0]!==i.COLOR_ATTACHMENT0){for(let ye=0,Ve=xe.length;ye<Ve;ye++)G[ye]=i.COLOR_ATTACHMENT0+ye;G.length=xe.length,Z=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,Z=!0);Z&&i.drawBuffers(G)}function Ze(z){return g!==z?(i.useProgram(z),g=z,!0):!1}let K={[Ei]:i.FUNC_ADD,[pp]:i.FUNC_SUBTRACT,[fp]:i.FUNC_REVERSE_SUBTRACT};K[mp]=i.MIN,K[gp]=i.MAX;let te={[xp]:i.ZERO,[Ap]:i.ONE,[yp]:i.SRC_COLOR,[qa]:i.SRC_ALPHA,[Sp]:i.SRC_ALPHA_SATURATE,[wp]:i.DST_COLOR,[_p]:i.DST_ALPHA,[vp]:i.ONE_MINUS_SRC_COLOR,[Wa]:i.ONE_MINUS_SRC_ALPHA,[Mp]:i.ONE_MINUS_DST_COLOR,[bp]:i.ONE_MINUS_DST_ALPHA,[Tp]:i.CONSTANT_COLOR,[Ep]:i.ONE_MINUS_CONSTANT_COLOR,[Rp]:i.CONSTANT_ALPHA,[Cp]:i.ONE_MINUS_CONSTANT_ALPHA};function C(z,le,G,Z,xe,ye,Ve,pt,Rt,it){if(z===oi){x===!0&&(Pe(i.BLEND),x=!1);return}if(x===!1&&(oe(i.BLEND),x=!0),z!==dp){if(z!==m||it!==b){if((f!==Ei||A!==Ei)&&(i.blendEquation(i.FUNC_ADD),f=Ei,A=Ei),it)switch(z){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lo:i.blendFunc(i.ONE,i.ONE);break;case yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case lo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case yh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case vh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}M=null,_=null,L=null,E=null,I.set(0,0,0),P=0,m=z,b=it}return}xe=xe||le,ye=ye||G,Ve=Ve||Z,(le!==f||xe!==A)&&(i.blendEquationSeparate(K[le],K[xe]),f=le,A=xe),(G!==M||Z!==_||ye!==L||Ve!==E)&&(i.blendFuncSeparate(te[G],te[Z],te[ye],te[Ve]),M=G,_=Z,L=ye,E=Ve),(pt.equals(I)===!1||Rt!==P)&&(i.blendColor(pt.r,pt.g,pt.b,Rt),I.copy(pt),P=Rt),m=z,b=!1}function Me(z,le){z.side===Kt?Pe(i.CULL_FACE):oe(i.CULL_FACE);let G=z.side===St;le&&(G=!G),Y(G),z.blending===rr&&z.transparent===!1?C(oi):C(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);let Z=z.stencilWrite;a.setTest(Z),Z&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ze(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):Pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Y(z){v!==z&&(z?i.frontFace(i.CW):i.frontFace(i.CCW),v=z)}function ue(z){z!==hp?(oe(i.CULL_FACE),z!==R&&(z===Ah?i.cullFace(i.BACK):z===up?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Pe(i.CULL_FACE),R=z}function ae(z){z!==k&&(F&&i.lineWidth(z),k=z)}function ze(z,le,G){z?(oe(i.POLYGON_OFFSET_FILL),(U!==le||B!==G)&&(i.polygonOffset(le,G),U=le,B=G)):Pe(i.POLYGON_OFFSET_FILL)}function Ae(z){z?oe(i.SCISSOR_TEST):Pe(i.SCISSOR_TEST)}function S(z){z===void 0&&(z=i.TEXTURE0+W-1),ce!==z&&(i.activeTexture(z),ce=z)}function y(z,le,G){G===void 0&&(ce===null?G=i.TEXTURE0+W-1:G=ce);let Z=me[G];Z===void 0&&(Z={type:void 0,texture:void 0},me[G]=Z),(Z.type!==z||Z.texture!==le)&&(ce!==G&&(i.activeTexture(G),ce=G),i.bindTexture(z,le||we[z]),Z.type=z,Z.texture=le)}function O(){let z=me[ce];z!==void 0&&z.type!==void 0&&(i.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function X(){try{i.compressedTexImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function be(){try{i.texSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function de(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ge(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function He(){try{i.texStorage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ne(){try{i.texStorage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{i.texImage2D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Le(){try{i.texImage3D.apply(i,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(z){je.equals(z)===!1&&(i.scissor(z.x,z.y,z.z,z.w),je.copy(z))}function re(z){j.equals(z)===!1&&(i.viewport(z.x,z.y,z.z,z.w),j.copy(z))}function De(z,le){let G=c.get(le);G===void 0&&(G=new WeakMap,c.set(le,G));let Z=G.get(z);Z===void 0&&(Z=i.getUniformBlockIndex(le,z.name),G.set(z,Z))}function Re(z,le){let Z=c.get(le).get(z);l.get(le)!==Z&&(i.uniformBlockBinding(le,Z,z.__bindingPointIndex),l.set(le,Z))}function Xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},ce=null,me={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,M=null,_=null,A=null,L=null,E=null,I=new Ue(0,0,0),P=0,b=!1,v=null,R=null,k=null,U=null,B=null,je.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:oe,disable:Pe,bindFramebuffer:Ne,drawBuffers:Be,useProgram:Ze,setBlending:C,setMaterial:Me,setFlipSided:Y,setCullFace:ue,setLineWidth:ae,setPolygonOffset:ze,setScissorTest:Ae,activeTexture:S,bindTexture:y,unbindTexture:O,compressedTexImage2D:X,compressedTexImage3D:J,texImage2D:pe,texImage3D:Le,updateUBOMapping:De,uniformBlockBinding:Re,texStorage2D:He,texStorage3D:ne,texSubImage2D:q,texSubImage3D:be,compressedTexSubImage2D:de,compressedTexSubImage3D:ge,scissor:ee,viewport:re,reset:Xe}}function xu(i,e,t,n){let r=tg(n);switch(t){case Xu:return i*e;case Zu:return i*e;case Ku:return i*e*2;case fc:return i*e/r.components*r.byteLength;case mc:return i*e/r.components*r.byteLength;case Ju:return i*e*2/r.components*r.byteLength;case gc:return i*e*2/r.components*r.byteLength;case ju:return i*e*3/r.components*r.byteLength;case Jt:return i*e*4/r.components*r.byteLength;case xc:return i*e*4/r.components*r.byteLength;case io:case ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case so:case oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case il:case sl:return Math.max(i,16)*Math.max(e,8)/4;case nl:case rl:return Math.max(i,8)*Math.max(e,8)/2;case ol:case al:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case pl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case fl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ao:case wl:case Ml:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Yu:case Sl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Tl:case El:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function tg(i){switch(i){case Fn:case $u:return{byteLength:1,components:1};case Yr:case qu:case ps:return{byteLength:2,components:1};case dc:case pc:return{byteLength:2,components:4};case Ii:case uc:case mn:return{byteLength:4,components:1};case Wu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ng(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,y){return p?new OffscreenCanvas(S,y):Qr("canvas")}function x(S,y,O){let X=1,J=Ae(S);if((J.width>O||J.height>O)&&(X=O/Math.max(J.width,J.height)),X<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){let q=Math.floor(X*J.width),be=Math.floor(X*J.height);u===void 0&&(u=g(q,be));let de=y?g(q,be):u;return de.width=q,de.height=be,de.getContext("2d").drawImage(S,0,0,q,be),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+q+"x"+be+")."),de}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),S;return S}function m(S){return S.generateMipmaps}function f(S){i.generateMipmap(S)}function M(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(S,y,O,X,J=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let q=y;if(y===i.RED&&(O===i.FLOAT&&(q=i.R32F),O===i.HALF_FLOAT&&(q=i.R16F),O===i.UNSIGNED_BYTE&&(q=i.R8)),y===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.R8UI),O===i.UNSIGNED_SHORT&&(q=i.R16UI),O===i.UNSIGNED_INT&&(q=i.R32UI),O===i.BYTE&&(q=i.R8I),O===i.SHORT&&(q=i.R16I),O===i.INT&&(q=i.R32I)),y===i.RG&&(O===i.FLOAT&&(q=i.RG32F),O===i.HALF_FLOAT&&(q=i.RG16F),O===i.UNSIGNED_BYTE&&(q=i.RG8)),y===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RG8UI),O===i.UNSIGNED_SHORT&&(q=i.RG16UI),O===i.UNSIGNED_INT&&(q=i.RG32UI),O===i.BYTE&&(q=i.RG8I),O===i.SHORT&&(q=i.RG16I),O===i.INT&&(q=i.RG32I)),y===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGB8UI),O===i.UNSIGNED_SHORT&&(q=i.RGB16UI),O===i.UNSIGNED_INT&&(q=i.RGB32UI),O===i.BYTE&&(q=i.RGB8I),O===i.SHORT&&(q=i.RGB16I),O===i.INT&&(q=i.RGB32I)),y===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),O===i.UNSIGNED_INT&&(q=i.RGBA32UI),O===i.BYTE&&(q=i.RGBA8I),O===i.SHORT&&(q=i.RGBA16I),O===i.INT&&(q=i.RGBA32I)),y===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),y===i.RGBA){let be=J?Xo:Je.getTransfer(X);O===i.FLOAT&&(q=i.RGBA32F),O===i.HALF_FLOAT&&(q=i.RGBA16F),O===i.UNSIGNED_BYTE&&(q=be===st?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function A(S,y){let O;return S?y===null||y===Ii||y===dr?O=i.DEPTH24_STENCIL8:y===mn?O=i.DEPTH32F_STENCIL8:y===Yr&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Ii||y===dr?O=i.DEPTH_COMPONENT24:y===mn?O=i.DEPTH_COMPONENT32F:y===Yr&&(O=i.DEPTH_COMPONENT16),O}function L(S,y){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==zt&&S.minFilter!==Ft?Math.log2(Math.max(y.width,y.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?y.mipmaps.length:1}function E(S){let y=S.target;y.removeEventListener("dispose",E),P(y),y.isVideoTexture&&h.delete(y)}function I(S){let y=S.target;y.removeEventListener("dispose",I),v(y)}function P(S){let y=n.get(S);if(y.__webglInit===void 0)return;let O=S.source,X=d.get(O);if(X){let J=X[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&b(S),Object.keys(X).length===0&&d.delete(O)}n.remove(S)}function b(S){let y=n.get(S);i.deleteTexture(y.__webglTexture);let O=S.source,X=d.get(O);delete X[y.__cacheKey],o.memory.textures--}function v(S){let y=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(y.__webglFramebuffer[X]))for(let J=0;J<y.__webglFramebuffer[X].length;J++)i.deleteFramebuffer(y.__webglFramebuffer[X][J]);else i.deleteFramebuffer(y.__webglFramebuffer[X]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[X])}else{if(Array.isArray(y.__webglFramebuffer))for(let X=0;X<y.__webglFramebuffer.length;X++)i.deleteFramebuffer(y.__webglFramebuffer[X]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let X=0;X<y.__webglColorRenderbuffer.length;X++)y.__webglColorRenderbuffer[X]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[X]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let O=S.textures;for(let X=0,J=O.length;X<J;X++){let q=n.get(O[X]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(O[X])}n.remove(S)}let R=0;function k(){R=0}function U(){let S=R;return S>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+r.maxTextures),R+=1,S}function B(S){let y=[];return y.push(S.wrapS),y.push(S.wrapT),y.push(S.wrapR||0),y.push(S.magFilter),y.push(S.minFilter),y.push(S.anisotropy),y.push(S.internalFormat),y.push(S.format),y.push(S.type),y.push(S.generateMipmaps),y.push(S.premultiplyAlpha),y.push(S.flipY),y.push(S.unpackAlignment),y.push(S.colorSpace),y.join()}function W(S,y){let O=n.get(S);if(S.isVideoTexture&&ae(S),S.isRenderTargetTexture===!1&&S.version>0&&O.__version!==S.version){let X=S.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(O,S,y);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+y)}function F(S,y){let O=n.get(S);if(S.version>0&&O.__version!==S.version){j(O,S,y);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+y)}function Q(S,y){let O=n.get(S);if(S.version>0&&O.__version!==S.version){j(O,S,y);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+y)}function $(S,y){let O=n.get(S);if(S.version>0&&O.__version!==S.version){ie(O,S,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+y)}let ce={[Ci]:i.REPEAT,[Un]:i.CLAMP_TO_EDGE,[Jr]:i.MIRRORED_REPEAT},me={[zt]:i.NEAREST,[hc]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[Ft]:i.LINEAR,[qr]:i.LINEAR_MIPMAP_NEAREST,[yn]:i.LINEAR_MIPMAP_LINEAR},_e={[Gp]:i.NEVER,[Zp]:i.ALWAYS,[$p]:i.LESS,[td]:i.LEQUAL,[qp]:i.EQUAL,[jp]:i.GEQUAL,[Wp]:i.GREATER,[Xp]:i.NOTEQUAL};function Oe(S,y){if(y.type===mn&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===Ft||y.magFilter===qr||y.magFilter===tr||y.magFilter===yn||y.minFilter===Ft||y.minFilter===qr||y.minFilter===tr||y.minFilter===yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,ce[y.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,ce[y.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,ce[y.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,me[y.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,me[y.minFilter]),y.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,_e[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===zt||y.minFilter!==tr&&y.minFilter!==yn||y.type===mn&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(S,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,r.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function je(S,y){let O=!1;S.__webglInit===void 0&&(S.__webglInit=!0,y.addEventListener("dispose",E));let X=y.source,J=d.get(X);J===void 0&&(J={},d.set(X,J));let q=B(y);if(q!==S.__cacheKey){J[q]===void 0&&(J[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),J[q].usedTimes++;let be=J[S.__cacheKey];be!==void 0&&(J[S.__cacheKey].usedTimes--,be.usedTimes===0&&b(y)),S.__cacheKey=q,S.__webglTexture=J[q].texture}return O}function j(S,y,O){let X=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(X=i.TEXTURE_3D);let J=je(S,y),q=y.source;t.bindTexture(X,S.__webglTexture,i.TEXTURE0+O);let be=n.get(q);if(q.version!==be.__version||J===!0){t.activeTexture(i.TEXTURE0+O);let de=Je.getPrimaries(Je.workingColorSpace),ge=y.colorSpace===ii?null:Je.getPrimaries(y.colorSpace),He=y.colorSpace===ii||de===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,He);let ne=x(y.image,!1,r.maxTextureSize);ne=ze(y,ne);let pe=s.convert(y.format,y.colorSpace),Le=s.convert(y.type),ee=_(y.internalFormat,pe,Le,y.colorSpace,y.isVideoTexture);Oe(X,y);let re,De=y.mipmaps,Re=y.isVideoTexture!==!0,Xe=be.__version===void 0||J===!0,z=q.dataReady,le=L(y,ne);if(y.isDepthTexture)ee=A(y.format===pr,y.type),Xe&&(Re?t.texStorage2D(i.TEXTURE_2D,1,ee,ne.width,ne.height):t.texImage2D(i.TEXTURE_2D,0,ee,ne.width,ne.height,0,pe,Le,null));else if(y.isDataTexture)if(De.length>0){Re&&Xe&&t.texStorage2D(i.TEXTURE_2D,le,ee,De[0].width,De[0].height);for(let G=0,Z=De.length;G<Z;G++)re=De[G],Re?z&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,re.width,re.height,pe,Le,re.data):t.texImage2D(i.TEXTURE_2D,G,ee,re.width,re.height,0,pe,Le,re.data);y.generateMipmaps=!1}else Re?(Xe&&t.texStorage2D(i.TEXTURE_2D,le,ee,ne.width,ne.height),z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ne.width,ne.height,pe,Le,ne.data)):t.texImage2D(i.TEXTURE_2D,0,ee,ne.width,ne.height,0,pe,Le,ne.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Re&&Xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,ee,De[0].width,De[0].height,ne.depth);for(let G=0,Z=De.length;G<Z;G++)if(re=De[G],y.format!==Jt)if(pe!==null)if(Re){if(z)if(y.layerUpdates.size>0){let xe=xu(re.width,re.height,y.format,y.type);for(let ye of y.layerUpdates){let Ve=re.data.subarray(ye*xe/re.data.BYTES_PER_ELEMENT,(ye+1)*xe/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,ye,re.width,re.height,1,pe,Ve)}y.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,re.width,re.height,ne.depth,pe,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,ee,re.width,re.height,ne.depth,0,re.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?z&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,re.width,re.height,ne.depth,pe,Le,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,G,ee,re.width,re.height,ne.depth,0,pe,Le,re.data)}else{Re&&Xe&&t.texStorage2D(i.TEXTURE_2D,le,ee,De[0].width,De[0].height);for(let G=0,Z=De.length;G<Z;G++)re=De[G],y.format!==Jt?pe!==null?Re?z&&t.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,re.width,re.height,pe,re.data):t.compressedTexImage2D(i.TEXTURE_2D,G,ee,re.width,re.height,0,re.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?z&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,re.width,re.height,pe,Le,re.data):t.texImage2D(i.TEXTURE_2D,G,ee,re.width,re.height,0,pe,Le,re.data)}else if(y.isDataArrayTexture)if(Re){if(Xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,le,ee,ne.width,ne.height,ne.depth),z)if(y.layerUpdates.size>0){let G=xu(ne.width,ne.height,y.format,y.type);for(let Z of y.layerUpdates){let xe=ne.data.subarray(Z*G/ne.data.BYTES_PER_ELEMENT,(Z+1)*G/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,ne.width,ne.height,1,pe,Le,xe)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,pe,Le,ne.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,ne.width,ne.height,ne.depth,0,pe,Le,ne.data);else if(y.isData3DTexture)Re?(Xe&&t.texStorage3D(i.TEXTURE_3D,le,ee,ne.width,ne.height,ne.depth),z&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,pe,Le,ne.data)):t.texImage3D(i.TEXTURE_3D,0,ee,ne.width,ne.height,ne.depth,0,pe,Le,ne.data);else if(y.isFramebufferTexture){if(Xe)if(Re)t.texStorage2D(i.TEXTURE_2D,le,ee,ne.width,ne.height);else{let G=ne.width,Z=ne.height;for(let xe=0;xe<le;xe++)t.texImage2D(i.TEXTURE_2D,xe,ee,G,Z,0,pe,Le,null),G>>=1,Z>>=1}}else if(De.length>0){if(Re&&Xe){let G=Ae(De[0]);t.texStorage2D(i.TEXTURE_2D,le,ee,G.width,G.height)}for(let G=0,Z=De.length;G<Z;G++)re=De[G],Re?z&&t.texSubImage2D(i.TEXTURE_2D,G,0,0,pe,Le,re):t.texImage2D(i.TEXTURE_2D,G,ee,pe,Le,re);y.generateMipmaps=!1}else if(Re){if(Xe){let G=Ae(ne);t.texStorage2D(i.TEXTURE_2D,le,ee,G.width,G.height)}z&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,pe,Le,ne)}else t.texImage2D(i.TEXTURE_2D,0,ee,pe,Le,ne);m(y)&&f(X),be.__version=q.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function ie(S,y,O){if(y.image.length!==6)return;let X=je(S,y),J=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+O);let q=n.get(J);if(J.version!==q.__version||X===!0){t.activeTexture(i.TEXTURE0+O);let be=Je.getPrimaries(Je.workingColorSpace),de=y.colorSpace===ii?null:Je.getPrimaries(y.colorSpace),ge=y.colorSpace===ii||be===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);let He=y.isCompressedTexture||y.image[0].isCompressedTexture,ne=y.image[0]&&y.image[0].isDataTexture,pe=[];for(let Z=0;Z<6;Z++)!He&&!ne?pe[Z]=x(y.image[Z],!0,r.maxCubemapSize):pe[Z]=ne?y.image[Z].image:y.image[Z],pe[Z]=ze(y,pe[Z]);let Le=pe[0],ee=s.convert(y.format,y.colorSpace),re=s.convert(y.type),De=_(y.internalFormat,ee,re,y.colorSpace),Re=y.isVideoTexture!==!0,Xe=q.__version===void 0||X===!0,z=J.dataReady,le=L(y,Le);Oe(i.TEXTURE_CUBE_MAP,y);let G;if(He){Re&&Xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,le,De,Le.width,Le.height);for(let Z=0;Z<6;Z++){G=pe[Z].mipmaps;for(let xe=0;xe<G.length;xe++){let ye=G[xe];y.format!==Jt?ee!==null?Re?z&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe,0,0,ye.width,ye.height,ee,ye.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe,De,ye.width,ye.height,0,ye.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe,0,0,ye.width,ye.height,ee,re,ye.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe,De,ye.width,ye.height,0,ee,re,ye.data)}}}else{if(G=y.mipmaps,Re&&Xe){G.length>0&&le++;let Z=Ae(pe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,le,De,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(ne){Re?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,pe[Z].width,pe[Z].height,ee,re,pe[Z].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,De,pe[Z].width,pe[Z].height,0,ee,re,pe[Z].data);for(let xe=0;xe<G.length;xe++){let Ve=G[xe].image[Z].image;Re?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe+1,0,0,Ve.width,Ve.height,ee,re,Ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe+1,De,Ve.width,Ve.height,0,ee,re,Ve.data)}}else{Re?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ee,re,pe[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,De,ee,re,pe[Z]);for(let xe=0;xe<G.length;xe++){let ye=G[xe];Re?z&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe+1,0,0,ee,re,ye.image[Z]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,xe+1,De,ee,re,ye.image[Z])}}}m(y)&&f(i.TEXTURE_CUBE_MAP),q.__version=J.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function we(S,y,O,X,J,q){let be=s.convert(O.format,O.colorSpace),de=s.convert(O.type),ge=_(O.internalFormat,be,de,O.colorSpace),He=n.get(y),ne=n.get(O);if(ne.__renderTarget=y,!He.__hasExternalTextures){let pe=Math.max(1,y.width>>q),Le=Math.max(1,y.height>>q);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,q,ge,pe,Le,y.depth,0,be,de,null):t.texImage2D(J,q,ge,pe,Le,0,be,de,null)}t.bindFramebuffer(i.FRAMEBUFFER,S),ue(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,J,ne.__webglTexture,0,Y(y)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,J,ne.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(S,y,O){if(i.bindRenderbuffer(i.RENDERBUFFER,S),y.depthBuffer){let X=y.depthTexture,J=X&&X.isDepthTexture?X.type:null,q=A(y.stencilBuffer,J),be=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,de=Y(y);ue(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,q,y.width,y.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,q,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,q,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,be,i.RENDERBUFFER,S)}else{let X=y.textures;for(let J=0;J<X.length;J++){let q=X[J],be=s.convert(q.format,q.colorSpace),de=s.convert(q.type),ge=_(q.internalFormat,be,de,q.colorSpace),He=Y(y);O&&ue(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,He,ge,y.width,y.height):ue(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He,ge,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ge,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Pe(S,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,S),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=n.get(y.depthTexture);X.__renderTarget=y,(!X.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),W(y.depthTexture,0);let J=X.__webglTexture,q=Y(y);if(y.depthTexture.format===sr)ue(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(y.depthTexture.format===pr)ue(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ne(S){let y=n.get(S),O=S.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==S.depthTexture){let X=S.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),X){let J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,X.removeEventListener("dispose",J)};X.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=X}if(S.depthTexture&&!y.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Pe(y.__webglFramebuffer,S)}else if(O){y.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[X]),y.__webglDepthbuffer[X]===void 0)y.__webglDepthbuffer[X]=i.createRenderbuffer(),oe(y.__webglDepthbuffer[X],S,!1);else{let J=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),oe(y.__webglDepthbuffer,S,!1);else{let X=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,J)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Be(S,y,O){let X=n.get(S);y!==void 0&&we(X.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ne(S)}function Ze(S){let y=S.texture,O=n.get(S),X=n.get(y);S.addEventListener("dispose",I);let J=S.textures,q=S.isWebGLCubeRenderTarget===!0,be=J.length>1;if(be||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=y.version,o.memory.textures++),q){O.__webglFramebuffer=[];for(let de=0;de<6;de++)if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer[de]=[];for(let ge=0;ge<y.mipmaps.length;ge++)O.__webglFramebuffer[de][ge]=i.createFramebuffer()}else O.__webglFramebuffer[de]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){O.__webglFramebuffer=[];for(let de=0;de<y.mipmaps.length;de++)O.__webglFramebuffer[de]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(be)for(let de=0,ge=J.length;de<ge;de++){let He=n.get(J[de]);He.__webglTexture===void 0&&(He.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&ue(S)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let de=0;de<J.length;de++){let ge=J[de];O.__webglColorRenderbuffer[de]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[de]);let He=s.convert(ge.format,ge.colorSpace),ne=s.convert(ge.type),pe=_(ge.internalFormat,He,ne,ge.colorSpace,S.isXRRenderTarget===!0),Le=Y(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Le,pe,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,O.__webglColorRenderbuffer[de])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(O.__webglDepthRenderbuffer,S,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,y);for(let de=0;de<6;de++)if(y.mipmaps&&y.mipmaps.length>0)for(let ge=0;ge<y.mipmaps.length;ge++)we(O.__webglFramebuffer[de][ge],S,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,ge);else we(O.__webglFramebuffer[de],S,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(y)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(be){for(let de=0,ge=J.length;de<ge;de++){let He=J[de],ne=n.get(He);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture),Oe(i.TEXTURE_2D,He),we(O.__webglFramebuffer,S,He,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,0),m(He)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let de=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(de=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(de,X.__webglTexture),Oe(de,y),y.mipmaps&&y.mipmaps.length>0)for(let ge=0;ge<y.mipmaps.length;ge++)we(O.__webglFramebuffer[ge],S,y,i.COLOR_ATTACHMENT0,de,ge);else we(O.__webglFramebuffer,S,y,i.COLOR_ATTACHMENT0,de,0);m(y)&&f(de),t.unbindTexture()}S.depthBuffer&&Ne(S)}function K(S){let y=S.textures;for(let O=0,X=y.length;O<X;O++){let J=y[O];if(m(J)){let q=M(S),be=n.get(J).__webglTexture;t.bindTexture(q,be),f(q),t.unbindTexture()}}}let te=[],C=[];function Me(S){if(S.samples>0){if(ue(S)===!1){let y=S.textures,O=S.width,X=S.height,J=i.COLOR_BUFFER_BIT,q=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,be=n.get(S),de=y.length>1;if(de)for(let ge=0;ge<y.length;ge++)t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,be.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglFramebuffer);for(let ge=0;ge<y.length;ge++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),de){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,be.__webglColorRenderbuffer[ge]);let He=n.get(y[ge]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,He,0)}i.blitFramebuffer(0,0,O,X,0,0,O,X,J,i.NEAREST),l===!0&&(te.length=0,C.length=0,te.push(i.COLOR_ATTACHMENT0+ge),S.depthBuffer&&S.resolveDepthBuffer===!1&&(te.push(q),C.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,C)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),de)for(let ge=0;ge<y.length;ge++){t.bindFramebuffer(i.FRAMEBUFFER,be.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.RENDERBUFFER,be.__webglColorRenderbuffer[ge]);let He=n.get(y[ge]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,be.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ge,i.TEXTURE_2D,He,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,be.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Y(S){return Math.min(r.maxSamples,S.samples)}function ue(S){let y=n.get(S);return S.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ae(S){let y=o.render.frame;h.get(S)!==y&&(h.set(S,y),S.update())}function ze(S,y){let O=S.colorSpace,X=S.format,J=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||O!==Lt&&O!==ii&&(Je.getTransfer(O)===st?(X!==Jt||J!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),y}function Ae(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=k,this.setTexture2D=W,this.setTexture2DArray=F,this.setTexture3D=Q,this.setTextureCube=$,this.rebindTextures=Be,this.setupRenderTarget=Ze,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=we,this.useMultisampledRTT=ue}function ig(i,e){function t(n,r=ii){let s,o=Je.getTransfer(r);if(n===Fn)return i.UNSIGNED_BYTE;if(n===dc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===pc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Wu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===$u)return i.BYTE;if(n===qu)return i.SHORT;if(n===Yr)return i.UNSIGNED_SHORT;if(n===uc)return i.INT;if(n===Ii)return i.UNSIGNED_INT;if(n===mn)return i.FLOAT;if(n===ps)return i.HALF_FLOAT;if(n===Xu)return i.ALPHA;if(n===ju)return i.RGB;if(n===Jt)return i.RGBA;if(n===Zu)return i.LUMINANCE;if(n===Ku)return i.LUMINANCE_ALPHA;if(n===sr)return i.DEPTH_COMPONENT;if(n===pr)return i.DEPTH_STENCIL;if(n===fc)return i.RED;if(n===mc)return i.RED_INTEGER;if(n===Ju)return i.RG;if(n===gc)return i.RG_INTEGER;if(n===xc)return i.RGBA_INTEGER;if(n===io||n===ro||n===so||n===oo)if(o===st)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===io)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ro)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===so)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===oo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===io)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ro)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===so)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===oo)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===nl||n===il||n===rl||n===sl)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===nl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===il)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rl)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===sl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ol||n===al||n===ll)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ol||n===al)return o===st?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ll)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===cl||n===hl||n===ul||n===dl||n===pl||n===fl||n===ml||n===gl||n===xl||n===Al||n===yl||n===vl||n===_l||n===bl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===cl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===hl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ul)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===pl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ml)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bl)return o===st?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ao||n===wl||n===Ml)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ao)return o===st?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ml)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yu||n===Sl||n===Tl||n===El)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ao)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Sl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Tl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===dr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function lg(i,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,rd(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,M,_,A){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),u(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,A)):f.isMeshMatcapMaterial?(s(m,f),g(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),x(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,M,_):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===St&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===St&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let M=e.get(f),_=M.envMap,A=M.envMapRotation;_&&(m.envMap.value=_,Si.copy(A),Si.x*=-1,Si.y*=-1,Si.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),m.envMapRotation.value.setFromMatrix4(ag.makeRotationFromEuler(Si)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=_*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===St&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){let M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function cg(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){let A=_.program;n.uniformBlockBinding(M,A)}function c(M,_){let A=r[M.id];A===void 0&&(g(M),A=h(M),r[M.id]=A,M.addEventListener("dispose",m));let L=_.program;n.updateUBOMapping(M,L);let E=e.render.frame;s[M.id]!==E&&(d(M),s[M.id]=E)}function h(M){let _=u();M.__bindingPointIndex=_;let A=i.createBuffer(),L=M.__size,E=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,L,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,A),A}function u(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let _=r[M.id],A=M.uniforms,L=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,I=A.length;E<I;E++){let P=Array.isArray(A[E])?A[E]:[A[E]];for(let b=0,v=P.length;b<v;b++){let R=P[b];if(p(R,E,b,L)===!0){let k=R.__offset,U=Array.isArray(R.value)?R.value:[R.value],B=0;for(let W=0;W<U.length;W++){let F=U[W],Q=x(F);typeof F=="number"||typeof F=="boolean"?(R.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,k+B,R.__data)):F.isMatrix3?(R.__data[0]=F.elements[0],R.__data[1]=F.elements[1],R.__data[2]=F.elements[2],R.__data[3]=0,R.__data[4]=F.elements[3],R.__data[5]=F.elements[4],R.__data[6]=F.elements[5],R.__data[7]=0,R.__data[8]=F.elements[6],R.__data[9]=F.elements[7],R.__data[10]=F.elements[8],R.__data[11]=0):(F.toArray(R.__data,B),B+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,k,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(M,_,A,L){let E=M.value,I=_+"_"+A;if(L[I]===void 0)return typeof E=="number"||typeof E=="boolean"?L[I]=E:L[I]=E.clone(),!0;{let P=L[I];if(typeof E=="number"||typeof E=="boolean"){if(P!==E)return L[I]=E,!0}else if(P.equals(E)===!1)return P.copy(E),!0}return!1}function g(M){let _=M.uniforms,A=0,L=16;for(let I=0,P=_.length;I<P;I++){let b=Array.isArray(_[I])?_[I]:[_[I]];for(let v=0,R=b.length;v<R;v++){let k=b[v],U=Array.isArray(k.value)?k.value:[k.value];for(let B=0,W=U.length;B<W;B++){let F=U[B],Q=x(F),$=A%L,ce=$%Q.boundary,me=$+ce;A+=ce,me!==0&&L-me<Q.storage&&(A+=L-me),k.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=A,A+=Q.storage}}}let E=A%L;return E>0&&(A+=L-E),M.__size=A,M.__cache={},this}function x(M){let _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){let _=M.target;_.removeEventListener("dispose",m);let A=o.indexOf(_.__bindingPointIndex);o.splice(A,1),i.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function f(){for(let M in r)i.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:l,update:c,dispose:f}}function Xs(i,e,t,n,r,s){let o=i.geometry.attributes.position;if(Mo.fromBufferAttribute(o,r),So.fromBufferAttribute(o,s),t.distanceSqToSegment(Mo,So,Oa,Eu)>n)return;Oa.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Oa);if(!(l<e.near||l>e.far))return{distance:l,point:Eu.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}function Pu(i,e,t,n,r,s,o){let a=ql.distanceSqToPoint(i);if(a<t){let l=new T;ql.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function vc(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,h,u){let d=(o-s)/c-(a-s)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,r(o,a,d,p)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}function zu(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function pg(i,e){let t=1-i;return t*t*e}function fg(i,e){return 2*(1-i)*i*e}function mg(i,e){return i*i*e}function jr(i,e,t,n){return pg(i,e)+fg(i,t)+mg(i,n)}function gg(i,e){let t=1-i;return t*t*t*e}function xg(i,e){let t=1-i;return 3*t*t*i*e}function Ag(i,e){return 3*(1-i)*i*i*e}function yg(i,e){return i*i*i*e}function Zr(i,e,t,n,r){return gg(i,e)+xg(i,t)+Ag(i,n)+yg(i,r)}function hd(i,e,t,n,r){let s,o;if(r===Bg(i,e,t,n)>0)for(s=e;s<t;s+=n)o=Lu(s,i[s],i[s+1],o);else for(s=t-n;s>=e;s-=n)o=Lu(s,i[s],i[s+1],o);return o&&Zo(o,o.next)&&(cs(o),o=o.next),o}function Ni(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Zo(t,t.next)||ut(t.prev,t,t.next)===0)){if(cs(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function as(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Ig(i,n,r,s);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,s?bg(i,n,r,s):_g(i)){e.push(l.i/t|0),e.push(i.i/t|0),e.push(c.i/t|0),cs(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=wg(Ni(i),e,t),as(i,e,t,n,r,s,2)):o===2&&Mg(i,e,t,n,r,s):as(Ni(i),e,t,n,r,s,1);break}}}function _g(i){let e=i.prev,t=i,n=i.next;if(ut(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=r<s?r<o?r:o:s<o?s:o,u=a<l?a<c?a:c:l<c?l:c,d=r>s?r>o?r:o:s>o?s:o,p=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&ir(r,a,s,l,o,c,g.x,g.y)&&ut(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function bg(i,e,t,n){let r=i.prev,s=i,o=i.next;if(ut(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,h=r.y,u=s.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,f=jl(p,g,e,t,n),M=jl(x,m,e,t,n),_=i.prevZ,A=i.nextZ;for(;_&&_.z>=f&&A&&A.z<=M;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&ir(a,h,l,u,c,d,_.x,_.y)&&ut(_.prev,_,_.next)>=0||(_=_.prevZ,A.x>=p&&A.x<=x&&A.y>=g&&A.y<=m&&A!==r&&A!==o&&ir(a,h,l,u,c,d,A.x,A.y)&&ut(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;_&&_.z>=f;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&ir(a,h,l,u,c,d,_.x,_.y)&&ut(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;A&&A.z<=M;){if(A.x>=p&&A.x<=x&&A.y>=g&&A.y<=m&&A!==r&&A!==o&&ir(a,h,l,u,c,d,A.x,A.y)&&ut(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function wg(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!Zo(r,s)&&ud(r,n,n.next,s)&&ls(r,s)&&ls(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),cs(n),cs(n.next),n=i=s),n=n.next}while(n!==i);return Ni(n)}function Mg(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Lg(o,a)){let l=dd(o,a);o=Ni(o,o.next),l=Ni(l,l.next),as(o,e,t,n,r,s,0),as(l,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Sg(i,e,t,n){let r=[],s,o,a,l,c;for(s=0,o=e.length;s<o;s++)a=e[s]*n,l=s<o-1?e[s+1]*n:i.length,c=hd(i,a,l,n,!1),c===c.next&&(c.steiner=!0),r.push(zg(c));for(r.sort(Tg),s=0;s<r.length;s++)t=Eg(r[s],t);return t}function Tg(i,e){return i.x-e.x}function Eg(i,e){let t=Rg(i,e);if(!t)return e;let n=dd(t,i);return Ni(n,n.next),Ni(t,t.next)}function Rg(i,e){let t=e,n=-1/0,r,s=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=s&&d>n&&(n=d,r=t.x<t.next.x?t:t.next,d===s))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,l=r.x,c=r.y,h=1/0,u;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&ir(o<c?s:n,o,l,c,o<c?n:s,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(s-t.x),ls(t,i)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&Cg(r,t)))&&(r=t,h=u)),t=t.next;while(t!==a);return r}function Cg(i,e){return ut(i.prev,i,e.prev)<0&&ut(e.next,i,i.next)<0}function Ig(i,e,t,n){let r=i;do r.z===0&&(r.z=jl(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Pg(r)}function Pg(i){let e,t,n,r,s,o,a,l,c=1;do{for(t=i,i=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,a--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,c*=2}while(o>1);return i}function jl(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function zg(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function ir(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Lg(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Dg(i,e)&&(ls(i,e)&&ls(e,i)&&Ng(i,e)&&(ut(i.prev,i,e.prev)||ut(i,e.prev,e))||Zo(i,e)&&ut(i.prev,i,i.next)>0&&ut(e.prev,e,e.next)>0)}function ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Zo(i,e){return i.x===e.x&&i.y===e.y}function ud(i,e,t,n){let r=to(ut(i,e,t)),s=to(ut(i,e,n)),o=to(ut(t,n,i)),a=to(ut(t,n,e));return!!(r!==s&&o!==a||r===0&&eo(i,t,e)||s===0&&eo(i,n,e)||o===0&&eo(t,i,n)||a===0&&eo(t,e,n))}function eo(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function to(i){return i>0?1:i<0?-1:0}function Dg(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ud(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ls(i,e){return ut(i.prev,i,i.next)<0?ut(i,e,i.next)>=0&&ut(i,i.prev,e)>=0:ut(i,e,i.prev)<0||ut(i,i.next,e)<0}function Ng(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function dd(i,e){let t=new Zl(i.i,i.x,i.y),n=new Zl(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function Lu(i,e,t,n){let r=new Zl(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function cs(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zl(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Bg(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}function Du(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Nu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}function Og(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}function Bu(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,r=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)===!0||t.has(r)===!0?!1:(t.add(n),t.add(r),!0)}function no(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function kg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fg(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function Uu(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let l=0;l!==e;++l)r[o++]=i[a+l]}return r}function pd(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}function Hg(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Vn;case"vector":case"vector2":case"vector3":case"vector4":return $n;case"color":return ko;case"quaternion":return Gn;case"bool":case"boolean":return hi;case"string":return ui}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Vg(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Hg(i.type);if(i.times===void 0){let t=[],n=[];pd(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var ac,hp,Ah,up,Hu,lc,Nn,Qt,St,Kt,oi,rr,lo,yh,vh,dp,Ei,pp,fp,mp,gp,xp,Ap,yp,vp,qa,Wa,_p,bp,wp,Mp,Sp,Tp,Ep,Rp,Cp,Xa,ja,Za,cr,Ka,Ja,Ya,Qa,Vu,Ip,Pp,ai,zp,Lp,Dp,cc,Np,Bp,Up,_h,Op,Gu,hr,ur,el,tl,qo,Ci,Un,Jr,zt,hc,tr,Ft,qr,yn,Fn,$u,qu,Yr,uc,Ii,mn,ps,dc,pc,dr,Wu,Xu,ju,Jt,Zu,Ku,sr,pr,fc,mc,Ju,gc,xc,io,ro,so,oo,nl,il,rl,sl,ol,al,ll,cl,hl,ul,dl,pl,fl,ml,gl,xl,Al,yl,vl,_l,bl,ao,wl,Ml,Yu,Sl,Tl,El,fr,mr,ca,bh,wh,Mh,kp,Qu,Wo,fs,Fp,Hp,ed,Vp,ii,xt,Lt,Xo,st,Fi,Sh,Gp,$p,qp,td,Wp,Xp,jp,Zp,Rl,Th,On,co,li,It,Eh,or,gr,Ot,he,$e,ha,Rh,Je,Ch,Ih,Ph,zh,Lh,Hi,Cl,g0,ho,x0,Tt,et,Il,Hn,uo,Pl,en,T,da,Dh,tn,Cn,un,Ms,Vi,Gi,$i,Jn,Yn,vi,Nr,Ss,Ts,_i,A0,Br,fa,Wt,In,ma,Es,Qn,ga,Rs,xa,xr,Fe,qi,dn,y0,v0,ei,Cs,$t,Nh,Bh,vn,po,_0,Uh,Wi,Pn,Is,Ur,b0,w0,Oh,kh,Fh,Hh,M0,Xi,Aa,dt,pn,zn,ya,Ln,ji,Zi,Vh,va,_a,ba,wa,Ma,Sa,ri,id,ti,Ps,Ue,Pt,S0,Ht,mt,gt,zs,vt,fo,mo,Ye,T0,Zt,Ea,Ki,qt,Or,wt,ft,Gh,bi,Ls,$h,Ds,Ns,Bs,Ra,Us,qh,Os,Ie,Ut,C0,I0,P0,_n,go,ni,Wh,Xh,At,Ji,Yi,zl,xo,Ll,Ca,z0,L0,Bn,wi,Fs,es,yr,N0,B0,U0,O0,k0,F0,H0,V0,G0,$0,q0,W0,X0,j0,Z0,K0,J0,Y0,Q0,ef,tf,nf,rf,sf,of,af,lf,cf,hf,uf,df,pf,ff,mf,gf,xf,Af,yf,vf,_f,bf,wf,Mf,Sf,Tf,Ef,Rf,Cf,If,Pf,zf,Lf,Df,Nf,Bf,Uf,Of,kf,Ff,Hf,Vf,Gf,$f,qf,Wf,Xf,jf,Zf,Kf,Jf,Yf,Qf,e1,t1,n1,i1,r1,s1,o1,a1,l1,c1,h1,u1,d1,p1,f1,m1,g1,x1,A1,y1,v1,_1,b1,w1,M1,S1,T1,E1,R1,C1,I1,P1,z1,L1,D1,N1,B1,U1,O1,k1,F1,H1,V1,G1,$1,q1,W1,X1,j1,Z1,K1,J1,Y1,Q1,em,tm,nm,im,rm,sm,om,am,lm,cm,hm,um,dm,pm,fm,qe,fe,An,Hs,Mi,mm,vr,nr,jh,Ri,Ia,Zh,Pa,za,La,Da,Ti,Qi,Kh,_r,Ao,od,eu,ad,ld,cd,tu,nu,iu,ru,su,Dl,Nl,Bl,Na,lr,A2,y2,lu,Gs,R2,C2,P2,k2,Ol,kl,W2,Fl,Hl,K2,J2,Q2,Vl,yt,rg,Xr,sg,og,Gl,$l,Si,ag,yo,br,ts,Nt,ns,Au,yu,vu,hg,_u,$s,Ba,bu,Ua,vo,is,_o,wu,ug,bo,Pi,er,Mu,qs,Su,dg,kr,Fr,wo,bn,Mo,So,Tu,Hr,Ws,Oa,Eu,wr,Ru,Cu,wn,To,rs,Iu,ql,js,Zs,Eo,ss,nn,os,Wl,Ks,ka,Fa,Ha,zi,Ro,Li,Co,Xl,Io,Po,zo,Lo,Do,Di,Mn,No,Js,Ys,Va,Qs,Mr,Sr,vg,Kr,hs,Ug,Bo,Tr,Bi,Er,Uo,Oo,ot,Xt,ci,Kl,Jl,Yl,rn,hi,ko,Vn,Ql,Gn,ui,$n,Fo,si,ec,Gg,qn,Dn,tc,us,nc,Ho,Rr,Vo,Ga,Ou,ku,ds,ic,Go,Fu,Vr,$a,rc,di,sc,pi,fi,$o,_c,$g,bc,qg,Wg,Xg,jg,Zg,Kg,Jg,oc,lt,R3,Sn=Ct(()=>{ac="170",hp=0,Ah=1,up=2,Hu=1,lc=2,Nn=3,Qt=0,St=1,Kt=2,oi=0,rr=1,lo=2,yh=3,vh=4,dp=5,Ei=100,pp=101,fp=102,mp=103,gp=104,xp=200,Ap=201,yp=202,vp=203,qa=204,Wa=205,_p=206,bp=207,wp=208,Mp=209,Sp=210,Tp=211,Ep=212,Rp=213,Cp=214,Xa=0,ja=1,Za=2,cr=3,Ka=4,Ja=5,Ya=6,Qa=7,Vu=0,Ip=1,Pp=2,ai=0,zp=1,Lp=2,Dp=3,cc=4,Np=5,Bp=6,Up=7,_h="attached",Op="detached",Gu=300,hr=301,ur=302,el=303,tl=304,qo=306,Ci=1e3,Un=1001,Jr=1002,zt=1003,hc=1004,tr=1005,Ft=1006,qr=1007,yn=1008,Fn=1009,$u=1010,qu=1011,Yr=1012,uc=1013,Ii=1014,mn=1015,ps=1016,dc=1017,pc=1018,dr=1020,Wu=35902,Xu=1021,ju=1022,Jt=1023,Zu=1024,Ku=1025,sr=1026,pr=1027,fc=1028,mc=1029,Ju=1030,gc=1031,xc=1033,io=33776,ro=33777,so=33778,oo=33779,nl=35840,il=35841,rl=35842,sl=35843,ol=36196,al=37492,ll=37496,cl=37808,hl=37809,ul=37810,dl=37811,pl=37812,fl=37813,ml=37814,gl=37815,xl=37816,Al=37817,yl=37818,vl=37819,_l=37820,bl=37821,ao=36492,wl=36494,Ml=36495,Yu=36283,Sl=36284,Tl=36285,El=36286,fr=2300,mr=2301,ca=2302,bh=2400,wh=2401,Mh=2402,kp=2500,Qu=0,Wo=1,fs=2,Fp=3200,Hp=3201,ed=0,Vp=1,ii="",xt="srgb",Lt="srgb-linear",Xo="linear",st="srgb",Fi=7680,Sh=519,Gp=512,$p=513,qp=514,td=515,Wp=516,Xp=517,jp=518,Zp=519,Rl=35044,Th="300 es",On=2e3,co=2001,li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Eh=1234567,or=Math.PI/180,gr=180/Math.PI;Ot={DEG2RAD:or,RAD2DEG:gr,generateUUID:Yt,clamp:Mt,euclideanModulo:Ac,mapLinear:Kp,inverseLerp:Jp,lerp:Wr,damp:Yp,pingpong:Qp,smoothstep:e0,smootherstep:t0,randInt:n0,randFloat:i0,randFloatSpread:r0,seededRandom:s0,degToRad:o0,radToDeg:a0,isPowerOfTwo:l0,ceilPowerOfTwo:c0,floorPowerOfTwo:h0,setQuaternionFromProperEuler:u0,normalize:rt,denormalize:fn},he=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$e=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=r[0],m=r[3],f=r[6],M=r[1],_=r[4],A=r[7],L=r[2],E=r[5],I=r[8];return s[0]=o*x+a*M+l*L,s[3]=o*m+a*_+l*E,s[6]=o*f+a*A+l*I,s[1]=c*x+h*M+u*L,s[4]=c*m+h*_+u*E,s[7]=c*f+h*A+u*I,s[2]=d*x+p*M+g*L,s[5]=d*m+p*_+g*E,s[8]=d*f+p*A+g*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*s*h+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*s,p=c*s-o*l,g=t*u+n*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=u*x,e[1]=(r*c-h*n)*x,e[2]=(a*n-r*o)*x,e[3]=d*x,e[4]=(h*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(ha.makeScale(e,t)),this}rotate(e){return this.premultiply(ha.makeRotation(-e)),this}translate(e,t){return this.premultiply(ha.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ha=new $e;Rh={};Je={enabled:!0,workingColorSpace:Lt,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===st&&(i.r=kn(i.r),i.g=kn(i.g),i.b=kn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===st&&(i.r=ar(i.r),i.g=ar(i.g),i.b=ar(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ii?Xo:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};Ch=[.64,.33,.3,.6,.15,.06],Ih=[.2126,.7152,.0722],Ph=[.3127,.329],zh=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lh=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Je.define({[Lt]:{primaries:Ch,whitePoint:Ph,transfer:Xo,toXYZ:zh,fromXYZ:Lh,luminanceCoefficients:Ih,workingColorSpaceConfig:{unpackColorSpace:xt},outputColorSpaceConfig:{drawingBufferColorSpace:xt}},[xt]:{primaries:Ch,whitePoint:Ph,transfer:st,toXYZ:zh,fromXYZ:Lh,luminanceCoefficients:Ih,outputColorSpaceConfig:{drawingBufferColorSpace:xt}}});Cl=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Hi===void 0&&(Hi=Qr("canvas")),Hi.width=e.width,Hi.height=e.height;let n=Hi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Hi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=kn(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(kn(t[n]/255)*255):t[n]=kn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},g0=0,ho=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=Yt(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ua(r[o].image)):s.push(ua(r[o]))}else s=ua(r);n.url=s}return t||(e.images[this.uuid]=n),n}};x0=0,Tt=class i extends li{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Un,r=Un,s=Ft,o=yn,a=Jt,l=Fn,c=i.DEFAULT_ANISOTROPY,h=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Yt(),this.name="",this.source=new ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Gu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ci:e.x=e.x-Math.floor(e.x);break;case Un:e.x=e.x<0?0:1;break;case Jr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ci:e.y=e.y-Math.floor(e.y);break;case Un:e.y=e.y<0?0:1;break;case Jr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=Gu;Tt.DEFAULT_ANISOTROPY=1;et=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,A=(p+1)/2,L=(f+1)/2,E=(h+d)/4,I=(u+x)/4,P=(g+m)/4;return _>A&&_>L?_<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(_),r=E/n,s=I/n):A>L?A<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(A),n=E/r,s=P/r):L<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),n=I/s,r=P/s),this.set(n,r,s,t),this}let M=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-x)/M,this.z=(d-h)/M,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Il=class extends li{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ft,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new Tt(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ho(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hn=class extends Il{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},uo=class extends Tt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=zt,this.minFilter=zt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Pl=class extends Tt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=zt,this.minFilter=zt,this.wrapR=Un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},en=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],h=n[r+2],u=n[r+3],d=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let m=1-a,f=l*d+c*p+h*g+u*x,M=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){let L=Math.sqrt(_),E=Math.atan2(L,f*M);m=Math.sin(m*E)/L,a=Math.sin(a*E)/L}let A=a*M;if(l=l*m+d*A,c=c*m+p*A,h=h*m+g*A,u=u*m+x*A,m===1-a){let L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],h=n[r+3],u=s[o],d=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+h*u+l*p-c*d,e[t+1]=l*g+h*d+c*u-a*p,e[t+2]=c*g+h*p+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(r/2),u=a(s/2),d=l(n/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+r*c-s*l,this._y=r*h+o*l+s*a-n*c,this._z=s*h+o*c+n*l-r*a,this._w=o*h-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},T=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-s*u,this.z=r+l*u+s*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return da.copy(this).projectOnVector(e),this.sub(da)}reflect(e){return this.sub(da.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Mt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},da=new T,Dh=new en,tn=class{constructor(e=new T(1/0,1/0,1/0),t=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,un):un.fromBufferAttribute(s,o),un.applyMatrix4(e.matrixWorld),this.expandByPoint(un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ms.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ms.copy(n.boundingBox)),Ms.applyMatrix4(e.matrixWorld),this.union(Ms)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,un),un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Nr),Ss.subVectors(this.max,Nr),Vi.subVectors(e.a,Nr),Gi.subVectors(e.b,Nr),$i.subVectors(e.c,Nr),Jn.subVectors(Gi,Vi),Yn.subVectors($i,Gi),vi.subVectors(Vi,$i);let t=[0,-Jn.z,Jn.y,0,-Yn.z,Yn.y,0,-vi.z,vi.y,Jn.z,0,-Jn.x,Yn.z,0,-Yn.x,vi.z,0,-vi.x,-Jn.y,Jn.x,0,-Yn.y,Yn.x,0,-vi.y,vi.x,0];return!pa(t,Vi,Gi,$i,Ss)||(t=[1,0,0,0,1,0,0,0,1],!pa(t,Vi,Gi,$i,Ss))?!1:(Ts.crossVectors(Jn,Yn),t=[Ts.x,Ts.y,Ts.z],pa(t,Vi,Gi,$i,Ss))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Cn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Cn=[new T,new T,new T,new T,new T,new T,new T,new T],un=new T,Ms=new tn,Vi=new T,Gi=new T,$i=new T,Jn=new T,Yn=new T,vi=new T,Nr=new T,Ss=new T,Ts=new T,_i=new T;A0=new tn,Br=new T,fa=new T,Wt=class{constructor(e=new T,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):A0.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Br.subVectors(e,this.center);let t=Br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(Br,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Br.copy(e.center).add(fa)),this.expandByPoint(Br.copy(e.center).sub(fa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},In=new T,ma=new T,Es=new T,Qn=new T,ga=new T,Rs=new T,xa=new T,xr=class{constructor(e=new T,t=new T(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,In)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=In.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(In.copy(this.origin).addScaledVector(this.direction,t),In.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ma.copy(e).add(t).multiplyScalar(.5),Es.copy(t).sub(e).normalize(),Qn.copy(this.origin).sub(ma);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Es),a=Qn.dot(this.direction),l=-Qn.dot(Es),c=Qn.lengthSq(),h=Math.abs(1-o*o),u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=s*h,u>=0)if(d>=-g)if(d<=g){let x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-l),s),p=-u*u+d*(d+2*l)+c);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ma).addScaledVector(Es,d),p}intersectSphere(e,t){In.subVectors(e.center,this.origin);let n=In.dot(this.direction),r=In.dot(In)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,In)!==null}intersectTriangle(e,t,n,r,s){ga.subVectors(t,e),Rs.subVectors(n,e),xa.crossVectors(ga,Rs);let o=this.direction.dot(xa),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Qn.subVectors(this.origin,e);let l=a*this.direction.dot(Rs.crossVectors(Qn,Rs));if(l<0)return null;let c=a*this.direction.dot(ga.cross(Qn));if(c<0||l+c>o)return null;let h=-a*Qn.dot(xa);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fe=class i{constructor(e,t,n,r,s,o,a,l,c,h,u,d,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,h,u,d,p,g,x,m)}set(e,t,n,r,s,o,a,l,c,h,u,d,p,g,x,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/qi.setFromMatrixColumn(e,0).length(),s=1/qi.setFromMatrixColumn(e,1).length(),o=1/qi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,p=l*u,g=c*h,x=c*u;t[0]=d-x*a,t[4]=-o*u,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*h,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,p=o*u,g=a*h,x=a*u;t[0]=l*h,t[4]=g*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+g,t[10]=d-x*u}else if(e.order==="XZY"){let d=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=o*h,t[9]=p*u-g,t[2]=g*u-p,t[6]=a*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(y0,e,v0)}lookAt(e,t,n){let r=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),ei.crossVectors(n,$t),ei.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),ei.crossVectors(n,$t)),ei.normalize(),Cs.crossVectors($t,ei),r[0]=ei.x,r[4]=Cs.x,r[8]=$t.x,r[1]=ei.y,r[5]=Cs.y,r[9]=$t.y,r[2]=ei.z,r[6]=Cs.z,r[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],M=n[3],_=n[7],A=n[11],L=n[15],E=r[0],I=r[4],P=r[8],b=r[12],v=r[1],R=r[5],k=r[9],U=r[13],B=r[2],W=r[6],F=r[10],Q=r[14],$=r[3],ce=r[7],me=r[11],_e=r[15];return s[0]=o*E+a*v+l*B+c*$,s[4]=o*I+a*R+l*W+c*ce,s[8]=o*P+a*k+l*F+c*me,s[12]=o*b+a*U+l*Q+c*_e,s[1]=h*E+u*v+d*B+p*$,s[5]=h*I+u*R+d*W+p*ce,s[9]=h*P+u*k+d*F+p*me,s[13]=h*b+u*U+d*Q+p*_e,s[2]=g*E+x*v+m*B+f*$,s[6]=g*I+x*R+m*W+f*ce,s[10]=g*P+x*k+m*F+f*me,s[14]=g*b+x*U+m*Q+f*_e,s[3]=M*E+_*v+A*B+L*$,s[7]=M*I+_*R+A*W+L*ce,s[11]=M*P+_*k+A*F+L*me,s[15]=M*b+_*U+A*Q+L*_e,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],g=e[3],x=e[7],m=e[11],f=e[15];return g*(+s*l*u-r*c*u-s*a*d+n*c*d+r*a*p-n*l*p)+x*(+t*l*p-t*c*d+s*o*d-r*o*p+r*c*h-s*l*h)+m*(+t*c*u-t*a*p-s*o*u+n*o*p+s*a*h-n*c*h)+f*(-r*a*h-t*l*u+t*a*d+r*o*u-n*o*d+n*l*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],g=e[12],x=e[13],m=e[14],f=e[15],M=u*m*c-x*d*c+x*l*p-a*m*p-u*l*f+a*d*f,_=g*d*c-h*m*c-g*l*p+o*m*p+h*l*f-o*d*f,A=h*x*c-g*u*c+g*a*p-o*x*p-h*a*f+o*u*f,L=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,E=t*M+n*_+r*A+s*L;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/E;return e[0]=M*I,e[1]=(x*d*s-u*m*s-x*r*p+n*m*p+u*r*f-n*d*f)*I,e[2]=(a*m*s-x*l*s+x*r*c-n*m*c-a*r*f+n*l*f)*I,e[3]=(u*l*s-a*d*s-u*r*c+n*d*c+a*r*p-n*l*p)*I,e[4]=_*I,e[5]=(h*m*s-g*d*s+g*r*p-t*m*p-h*r*f+t*d*f)*I,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*f-t*l*f)*I,e[7]=(o*d*s-h*l*s+h*r*c-t*d*c-o*r*p+t*l*p)*I,e[8]=A*I,e[9]=(g*u*s-h*x*s-g*n*p+t*x*p+h*n*f-t*u*f)*I,e[10]=(o*x*s-g*a*s+g*n*c-t*x*c-o*n*f+t*a*f)*I,e[11]=(h*a*s-o*u*s-h*n*c+t*u*c+o*n*p-t*a*p)*I,e[12]=L*I,e[13]=(h*x*r-g*u*r+g*n*d-t*x*d-h*n*m+t*u*m)*I,e[14]=(g*a*r-o*x*r-g*n*l+t*x*l+o*n*m-t*a*m)*I,e[15]=(o*u*r-h*a*r+h*n*l-t*u*l-o*n*d+t*a*d)*I,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,h=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+n,h*l-r*o,0,c*l-r*a,h*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,h=o+o,u=a+a,d=s*c,p=s*h,g=s*u,x=o*h,m=o*u,f=a*u,M=l*c,_=l*h,A=l*u,L=n.x,E=n.y,I=n.z;return r[0]=(1-(x+f))*L,r[1]=(p+A)*L,r[2]=(g-_)*L,r[3]=0,r[4]=(p-A)*E,r[5]=(1-(d+f))*E,r[6]=(m+M)*E,r[7]=0,r[8]=(g+_)*I,r[9]=(m-M)*I,r[10]=(1-(d+x))*I,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=qi.set(r[0],r[1],r[2]).length(),o=qi.set(r[4],r[5],r[6]).length(),a=qi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],dn.copy(this);let c=1/s,h=1/o,u=1/a;return dn.elements[0]*=c,dn.elements[1]*=c,dn.elements[2]*=c,dn.elements[4]*=h,dn.elements[5]*=h,dn.elements[6]*=h,dn.elements[8]*=u,dn.elements[9]*=u,dn.elements[10]*=u,t.setFromRotationMatrix(dn),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=On){let l=this.elements,c=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),p,g;if(a===On)p=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===co)p=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=On){let l=this.elements,c=1/(t-e),h=1/(n-r),u=1/(o-s),d=(t+e)*c,p=(n+r)*h,g,x;if(a===On)g=(o+s)*u,x=-2*u;else if(a===co)g=s*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},qi=new T,dn=new Fe,y0=new T(0,0,0),v0=new T(1,1,1),ei=new T,Cs=new T,$t=new T,Nh=new Fe,Bh=new en,vn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Nh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Nh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bh.setFromEuler(this),this.setFromQuaternion(Bh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";po=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_0=0,Uh=new T,Wi=new en,Pn=new Fe,Is=new T,Ur=new T,b0=new T,w0=new en,Oh=new T(1,0,0),kh=new T(0,1,0),Fh=new T(0,0,1),Hh={type:"added"},M0={type:"removed"},Xi={type:"childadded",child:null},Aa={type:"childremoved",child:null},dt=class i extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Yt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new T,t=new vn,n=new en,r=new T(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Fe},normalMatrix:{value:new $e}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(Oh,e)}rotateY(e){return this.rotateOnAxis(kh,e)}rotateZ(e){return this.rotateOnAxis(Fh,e)}translateOnAxis(e,t){return Uh.copy(e).applyQuaternion(this.quaternion),this.position.add(Uh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Oh,e)}translateY(e){return this.translateOnAxis(kh,e)}translateZ(e){return this.translateOnAxis(Fh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Is.copy(e):Is.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(Ur,Is,this.up):Pn.lookAt(Is,Ur,this.up),this.quaternion.setFromRotationMatrix(Pn),r&&(Pn.extractRotation(r.matrixWorld),Wi.setFromRotationMatrix(Pn),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Hh),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(M0),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Pn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Pn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Hh),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,e,b0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,w0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];s(e.shapes,u)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=r,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};dt.DEFAULT_UP=new T(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;pn=new T,zn=new T,ya=new T,Ln=new T,ji=new T,Zi=new T,Vh=new T,va=new T,_a=new T,ba=new T,wa=new et,Ma=new et,Sa=new et,ri=class i{constructor(e=new T,t=new T,n=new T){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),pn.subVectors(e,t),r.cross(pn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){pn.subVectors(r,t),zn.subVectors(n,t),ya.subVectors(e,t);let o=pn.dot(pn),a=pn.dot(zn),l=pn.dot(ya),c=zn.dot(zn),h=zn.dot(ya),u=o*c-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return s.set(1-p-g,g,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ln)===null?!1:Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,Ln)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ln.x),l.addScaledVector(o,Ln.y),l.addScaledVector(a,Ln.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return wa.setScalar(0),Ma.setScalar(0),Sa.setScalar(0),wa.fromBufferAttribute(e,t),Ma.fromBufferAttribute(e,n),Sa.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(wa,s.x),o.addScaledVector(Ma,s.y),o.addScaledVector(Sa,s.z),o}static isFrontFacing(e,t,n,r){return pn.subVectors(n,t),zn.subVectors(e,t),pn.cross(zn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pn.subVectors(this.c,this.b),zn.subVectors(this.a,this.b),pn.cross(zn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;ji.subVectors(r,n),Zi.subVectors(s,n),va.subVectors(e,n);let l=ji.dot(va),c=Zi.dot(va);if(l<=0&&c<=0)return t.copy(n);_a.subVectors(e,r);let h=ji.dot(_a),u=Zi.dot(_a);if(h>=0&&u<=h)return t.copy(r);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),t.copy(n).addScaledVector(ji,o);ba.subVectors(e,s);let p=ji.dot(ba),g=Zi.dot(ba);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Zi,a);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Vh.subVectors(s,r),a=(u-h)/(u-h+(p-g)),t.copy(r).addScaledVector(Vh,a);let f=1/(m+x+d);return o=x*f,a=d*f,t.copy(n).addScaledVector(ji,o).addScaledVector(Zi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},Ps={h:0,s:0,l:0};Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=xt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Je.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=Je.workingColorSpace){return this.r=e,this.g=t,this.b=n,Je.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=Je.workingColorSpace){if(e=Ac(e,1),t=Mt(t,0,1),n=Mt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Ta(o,s,e+1/3),this.g=Ta(o,s,e),this.b=Ta(o,s,e-1/3)}return Je.toWorkingColorSpace(this,r),this}setStyle(e,t=xt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=xt){let n=id[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=kn(e.r),this.g=kn(e.g),this.b=kn(e.b),this}copyLinearToSRGB(e){return this.r=ar(e.r),this.g=ar(e.g),this.b=ar(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=xt){return Je.fromWorkingColorSpace(Pt.copy(this),e),Math.round(Mt(Pt.r*255,0,255))*65536+Math.round(Mt(Pt.g*255,0,255))*256+Math.round(Mt(Pt.b*255,0,255))}getHexString(e=xt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Je.workingColorSpace){Je.fromWorkingColorSpace(Pt.copy(this),t);let n=Pt.r,r=Pt.g,s=Pt.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(r-s)/u+(r<s?6:0);break;case r:l=(s-n)/u+2;break;case s:l=(n-r)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Je.workingColorSpace){return Je.fromWorkingColorSpace(Pt.copy(this),t),e.r=Pt.r,e.g=Pt.g,e.b=Pt.b,e}getStyle(e=xt){Je.fromWorkingColorSpace(Pt.copy(this),e);let t=Pt.r,n=Pt.g,r=Pt.b;return e!==xt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(ti),this.setHSL(ti.h+e,ti.s+t,ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ti),e.getHSL(Ps);let n=Wr(ti.h,Ps.h,t),r=Wr(ti.s,Ps.s,t),s=Wr(ti.l,Ps.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pt=new Ue;Ue.NAMES=id;S0=0,Ht=class extends li{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:S0++}),this.uuid=Yt(),this.name="",this.blending=rr,this.side=Qt,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qa,this.blendDst=Wa,this.blendEquation=Ei,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fi,this.stencilZFail=Fi,this.stencilZPass=Fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(n.blending=this.blending),this.side!==Qt&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qa&&(n.blendSrc=this.blendSrc),this.blendDst!==Wa&&(n.blendDst=this.blendDst),this.blendEquation!==Ei&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==cr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Sh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},mt=class extends Ht{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=Vu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},gt=new T,zs=new he,vt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Rl,this.updateRanges=[],this.gpuType=mn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zs.fromBufferAttribute(this,t),zs.applyMatrix3(e),this.setXY(t,zs.x,zs.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix3(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyMatrix4(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.applyNormalMatrix(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)gt.fromBufferAttribute(this,t),gt.transformDirection(e),this.setXYZ(t,gt.x,gt.y,gt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fn(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fn(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fn(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),r=rt(r,this.array),s=rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Rl&&(e.usage=this.usage),e}},fo=class extends vt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},mo=class extends vt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ye=class extends vt{constructor(e,t,n){super(new Float32Array(e),t,n)}},T0=0,Zt=new Fe,Ea=new dt,Ki=new T,qt=new tn,Or=new tn,wt=new T,ft=class i extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T0++}),this.uuid=Yt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nd(e)?mo:fo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new $e().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,n){return Zt.makeTranslation(e,t,n),this.applyMatrix4(Zt),this}scale(e,t,n){return Zt.makeScale(e,t,n),this.applyMatrix4(Zt),this}lookAt(e){return Ea.lookAt(e),Ea.updateMatrix(),this.applyMatrix4(Ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ki).negate(),this.translate(Ki.x,Ki.y,Ki.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];qt.setFromBufferAttribute(s),this.morphTargetsRelative?(wt.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(wt),wt.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(wt)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(e){let n=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Or.setFromBufferAttribute(a),this.morphTargetsRelative?(wt.addVectors(qt.min,Or.min),qt.expandByPoint(wt),wt.addVectors(qt.max,Or.max),qt.expandByPoint(wt)):(qt.expandByPoint(Or.min),qt.expandByPoint(Or.max))}qt.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)wt.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(wt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)wt.fromBufferAttribute(a,c),l&&(Ki.fromBufferAttribute(e,c),wt.add(Ki)),r=Math.max(r,n.distanceToSquared(wt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new vt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let P=0;P<n.count;P++)a[P]=new T,l[P]=new T;let c=new T,h=new T,u=new T,d=new he,p=new he,g=new he,x=new T,m=new T;function f(P,b,v){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,v),d.fromBufferAttribute(s,P),p.fromBufferAttribute(s,b),g.fromBufferAttribute(s,v),h.sub(c),u.sub(c),p.sub(d),g.sub(d);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),a[P].add(x),a[b].add(x),a[v].add(x),l[P].add(m),l[b].add(m),l[v].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,b=M.length;P<b;++P){let v=M[P],R=v.start,k=v.count;for(let U=R,B=R+k;U<B;U+=3)f(e.getX(U+0),e.getX(U+1),e.getX(U+2))}let _=new T,A=new T,L=new T,E=new T;function I(P){L.fromBufferAttribute(r,P),E.copy(L);let b=a[P];_.copy(b),_.sub(L.multiplyScalar(L.dot(b))).normalize(),A.crossVectors(E,b);let R=A.dot(l[P])<0?-1:1;o.setXYZW(P,_.x,_.y,_.z,R)}for(let P=0,b=M.length;P<b;++P){let v=M[P],R=v.start,k=v.count;for(let U=R,B=R+k;U<B;U+=3)I(e.getX(U+0)),I(e.getX(U+1)),I(e.getX(U+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new vt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new T,s=new T,o=new T,a=new T,l=new T,c=new T,h=new T,u=new T;if(e)for(let d=0,p=e.count;d<p;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)wt.fromBufferAttribute(e,t),wt.normalize(),e.setXYZ(t,wt.x,wt.y,wt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new vt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let c in r){let h=r[c];this.setAttribute(c,h.clone(t))}let s=e.morphAttributes;for(let c in s){let h=[],u=s[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gh=new Fe,bi=new xr,Ls=new Wt,$h=new T,Ds=new T,Ns=new T,Bs=new T,Ra=new T,Us=new T,qh=new T,Os=new T,Ie=class extends dt{constructor(e=new ft,t=new mt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Us.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let h=a[l],u=s[l];h!==0&&(Ra.fromBufferAttribute(u,e),o?Us.addScaledVector(Ra,h):Us.addScaledVector(Ra.sub(t),h))}t.add(Us)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ls.copy(n.boundingSphere),Ls.applyMatrix4(s),bi.copy(e.ray).recast(e.near),!(Ls.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Ls,$h)===null||bi.origin.distanceToSquared($h)>(e.far-e.near)**2))&&(Gh.copy(s).invert(),bi.copy(e.ray).applyMatrix4(Gh),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],M=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let A=M,L=_;A<L;A+=3){let E=a.getX(A),I=a.getX(A+1),P=a.getX(A+2);r=ks(this,f,e,n,c,h,u,E,I,P),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let M=a.getX(m),_=a.getX(m+1),A=a.getX(m+2);r=ks(this,o,e,n,c,h,u,M,_,A),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],f=o[m.materialIndex],M=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let A=M,L=_;A<L;A+=3){let E=A,I=A+1,P=A+2;r=ks(this,f,e,n,c,h,u,E,I,P),r&&(r.faceIndex=Math.floor(A/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){let M=m,_=m+1,A=m+2;r=ks(this,o,e,n,c,h,u,M,_,A),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};Ut=class i extends ft{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,p=0;g("z","y","x",-1,-1,n,t,e,o,s,0),g("z","y","x",1,-1,n,t,-e,o,s,1),g("x","z","y",1,1,e,n,t,r,o,2),g("x","z","y",1,-1,e,n,-t,r,o,3),g("x","y","z",1,-1,e,t,n,r,s,4),g("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(u,2));function g(x,m,f,M,_,A,L,E,I,P,b){let v=A/I,R=L/P,k=A/2,U=L/2,B=E/2,W=I+1,F=P+1,Q=0,$=0,ce=new T;for(let me=0;me<F;me++){let _e=me*R-U;for(let Oe=0;Oe<W;Oe++){let je=Oe*v-k;ce[x]=je*M,ce[m]=_e*_,ce[f]=B,c.push(ce.x,ce.y,ce.z),ce[x]=0,ce[m]=0,ce[f]=E>0?1:-1,h.push(ce.x,ce.y,ce.z),u.push(Oe/I),u.push(1-me/P),Q+=1}}for(let me=0;me<P;me++)for(let _e=0;_e<I;_e++){let Oe=d+_e+W*me,je=d+_e+W*(me+1),j=d+(_e+1)+W*(me+1),ie=d+(_e+1)+W*me;l.push(Oe,je,ie),l.push(je,j,ie),$+=6}a.addGroup(p,$,b),p+=$,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};C0={clone:Ar,merge:Bt},I0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,P0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends Ht{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=I0,this.fragmentShader=P0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=R0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},go=class extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=On}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ni=new T,Wh=new he,Xh=new he,At=class extends go{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=gr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ni.x,ni.y).multiplyScalar(-e/ni.z),ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ni.x,ni.y).multiplyScalar(-e/ni.z)}getViewSize(e,t){return this.getViewBounds(e,Wh,Xh),t.subVectors(Xh,Wh)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(or*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ji=-90,Yi=1,zl=class extends dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new At(Ji,Yi,e,t);r.layers=this.layers,this.add(r);let s=new At(Ji,Yi,e,t);s.layers=this.layers,this.add(s);let o=new At(Ji,Yi,e,t);o.layers=this.layers,this.add(o);let a=new At(Ji,Yi,e,t);a.layers=this.layers,this.add(a);let l=new At(Ji,Yi,e,t);l.layers=this.layers,this.add(l);let c=new At(Ji,Yi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===On)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===co)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},xo=class extends Tt{constructor(e,t,n,r,s,o,a,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:hr,super(e,t,n,r,s,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ll=class extends Hn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new xo(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Ft}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ut(5,5,5),s=new _n({name:"CubemapFromEquirect",uniforms:Ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:St,blending:oi});s.uniforms.tEquirect.value=t;let o=new Ie(r,s),a=t.minFilter;return t.minFilter===yn&&(t.minFilter=Ft),new zl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Ca=new T,z0=new T,L0=new $e,Bn=class{constructor(e=new T(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ca.subVectors(n,t).cross(z0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ca),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||L0.getNormalMatrix(e),r=this.coplanarPoint(Ca).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},wi=new Wt,Fs=new T,es=class{constructor(e=new Bn,t=new Bn,n=new Bn,r=new Bn,s=new Bn,o=new Bn){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=On){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],l=r[3],c=r[4],h=r[5],u=r[6],d=r[7],p=r[8],g=r[9],x=r[10],m=r[11],f=r[12],M=r[13],_=r[14],A=r[15];if(n[0].setComponents(l-s,d-c,m-p,A-f).normalize(),n[1].setComponents(l+s,d+c,m+p,A+f).normalize(),n[2].setComponents(l+o,d+h,m+g,A+M).normalize(),n[3].setComponents(l-o,d-h,m-g,A-M).normalize(),n[4].setComponents(l-a,d-u,m-x,A-_).normalize(),t===On)n[5].setComponents(l+a,d+u,m+x,A+_).normalize();else if(t===co)n[5].setComponents(a,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){return wi.center.set(0,0,0),wi.radius=.7071067811865476,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Fs.x=r.normal.x>0?e.max.x:e.min.x,Fs.y=r.normal.y>0?e.max.y:e.min.y,Fs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};yr=class i extends ft{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,h=l+1,u=e/a,d=t/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){let M=f*d-o;for(let _=0;_<c;_++){let A=_*u-s;g.push(A,-M,0),x.push(0,0,1),m.push(_/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<a;M++){let _=M+c*f,A=M+c*(f+1),L=M+1+c*(f+1),E=M+1+c*f;p.push(_,A,E),p.push(A,L,E)}this.setIndex(p),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},N0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,B0=`#ifdef USE_ALPHAHASH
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
#endif`,U0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,O0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,k0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,H0=`#ifdef USE_AOMAP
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
#endif`,V0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,G0=`#ifdef USE_BATCHING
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
#endif`,$0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,q0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,j0=`#ifdef USE_IRIDESCENCE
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
#endif`,Z0=`#ifdef USE_BUMPMAP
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
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Q0=`#if NUM_CLIPPING_PLANES > 0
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
} // validated`,of=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,af=`vec3 transformedNormal = objectNormal;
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
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,df="gl_FragColor = linearToOutputTexel( gl_FragColor );",pf=`vec4 LinearTransferOETF( in vec4 value ) {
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
#endif`,xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Af=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_f=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,bf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wf=`#ifdef USE_GRADIENTMAP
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
}`,Mf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sf=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ef=`uniform bool receiveShadow;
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
#endif`,Rf=`#ifdef USE_ENVMAP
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
material.specularStrength = specularStrength;`,zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Lf=`PhysicalMaterial material;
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
#endif`,Df=`struct PhysicalMaterial {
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
}`,Nf=`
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
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Uf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Of=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ff=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$f=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qf=`#if defined( USE_POINTS_UV )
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
#endif`,Wf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jf=`#ifdef USE_INSTANCING_MORPH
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
#endif`,Jf=`#ifdef USE_MORPHTARGETS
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
#endif`,Yf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Qf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
#endif`,o1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,a1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c1=`#ifdef OPAQUE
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
}`,u1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d1=`vec4 mvPosition = vec4( transformed, 1.0 );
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
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v1=`float getShadowMask() {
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
}`,_1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b1=`#ifdef USE_SKINNING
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
#endif`,w1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M1=`#ifdef USE_SKINNING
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
#endif`,S1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,R1=`#ifndef saturate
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
#endif`,z1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,N1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,B1=`uniform sampler2D t2D;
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
}`,U1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`#include <common>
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
}`,V1=`#if DEPTH_PACKING == 3200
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
}`,G1=`#define DISTANCE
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
}`,$1=`#define DISTANCE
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X1=`uniform float scale;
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
}`,j1=`uniform vec3 diffuse;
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
}`,J1=`#define LAMBERT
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
}`,Y1=`#define LAMBERT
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
}`,Q1=`#define MATCAP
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
}`,em=`#define MATCAP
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
}`,tm=`#define NORMAL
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
}`,nm=`#define NORMAL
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
}`,im=`#define PHONG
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
}`,rm=`#define PHONG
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
}`,sm=`#define STANDARD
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
}`,om=`#define STANDARD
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
}`,am=`#define TOON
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
}`,lm=`#define TOON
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
}`,cm=`uniform float size;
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
}`,hm=`uniform vec3 diffuse;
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
}`,um=`#include <common>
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
}`,dm=`uniform vec3 color;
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
}`,pm=`uniform float rotation;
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
}`,fm=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:N0,alphahash_pars_fragment:B0,alphamap_fragment:U0,alphamap_pars_fragment:O0,alphatest_fragment:k0,alphatest_pars_fragment:F0,aomap_fragment:H0,aomap_pars_fragment:V0,batching_pars_vertex:G0,batching_vertex:$0,begin_vertex:q0,beginnormal_vertex:W0,bsdfs:X0,iridescence_fragment:j0,bumpmap_pars_fragment:Z0,clipping_planes_fragment:K0,clipping_planes_pars_fragment:J0,clipping_planes_pars_vertex:Y0,clipping_planes_vertex:Q0,color_fragment:ef,color_pars_fragment:tf,color_pars_vertex:nf,color_vertex:rf,common:sf,cube_uv_reflection_fragment:of,defaultnormal_vertex:af,displacementmap_pars_vertex:lf,displacementmap_vertex:cf,emissivemap_fragment:hf,emissivemap_pars_fragment:uf,colorspace_fragment:df,colorspace_pars_fragment:pf,envmap_fragment:ff,envmap_common_pars_fragment:mf,envmap_pars_fragment:gf,envmap_pars_vertex:xf,envmap_physical_pars_fragment:Rf,envmap_vertex:Af,fog_vertex:yf,fog_pars_vertex:vf,fog_fragment:_f,fog_pars_fragment:bf,gradientmap_pars_fragment:wf,lightmap_pars_fragment:Mf,lights_lambert_fragment:Sf,lights_lambert_pars_fragment:Tf,lights_pars_begin:Ef,lights_toon_fragment:Cf,lights_toon_pars_fragment:If,lights_phong_fragment:Pf,lights_phong_pars_fragment:zf,lights_physical_fragment:Lf,lights_physical_pars_fragment:Df,lights_fragment_begin:Nf,lights_fragment_maps:Bf,lights_fragment_end:Uf,logdepthbuf_fragment:Of,logdepthbuf_pars_fragment:kf,logdepthbuf_pars_vertex:Ff,logdepthbuf_vertex:Hf,map_fragment:Vf,map_pars_fragment:Gf,map_particle_fragment:$f,map_particle_pars_fragment:qf,metalnessmap_fragment:Wf,metalnessmap_pars_fragment:Xf,morphinstance_vertex:jf,morphcolor_vertex:Zf,morphnormal_vertex:Kf,morphtarget_pars_vertex:Jf,morphtarget_vertex:Yf,normal_fragment_begin:Qf,normal_fragment_maps:e1,normal_pars_fragment:t1,normal_pars_vertex:n1,normal_vertex:i1,normalmap_pars_fragment:r1,clearcoat_normal_fragment_begin:s1,clearcoat_normal_fragment_maps:o1,clearcoat_pars_fragment:a1,iridescence_pars_fragment:l1,opaque_fragment:c1,packing:h1,premultiplied_alpha_fragment:u1,project_vertex:d1,dithering_fragment:p1,dithering_pars_fragment:f1,roughnessmap_fragment:m1,roughnessmap_pars_fragment:g1,shadowmap_pars_fragment:x1,shadowmap_pars_vertex:A1,shadowmap_vertex:y1,shadowmask_pars_fragment:v1,skinbase_vertex:_1,skinning_pars_vertex:b1,skinning_vertex:w1,skinnormal_vertex:M1,specularmap_fragment:S1,specularmap_pars_fragment:T1,tonemapping_fragment:E1,tonemapping_pars_fragment:R1,transmission_fragment:C1,transmission_pars_fragment:I1,uv_pars_fragment:P1,uv_pars_vertex:z1,uv_vertex:L1,worldpos_vertex:D1,background_vert:N1,background_frag:B1,backgroundCube_vert:U1,backgroundCube_frag:O1,cube_vert:k1,cube_frag:F1,depth_vert:H1,depth_frag:V1,distanceRGBA_vert:G1,distanceRGBA_frag:$1,equirect_vert:q1,equirect_frag:W1,linedashed_vert:X1,linedashed_frag:j1,meshbasic_vert:Z1,meshbasic_frag:K1,meshlambert_vert:J1,meshlambert_frag:Y1,meshmatcap_vert:Q1,meshmatcap_frag:em,meshnormal_vert:tm,meshnormal_frag:nm,meshphong_vert:im,meshphong_frag:rm,meshphysical_vert:sm,meshphysical_frag:om,meshtoon_vert:am,meshtoon_frag:lm,points_vert:cm,points_frag:hm,shadow_vert:um,shadow_frag:dm,sprite_vert:pm,sprite_frag:fm},fe={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},An={basic:{uniforms:Bt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Bt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Bt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Bt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Bt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Bt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Bt([fe.points,fe.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Bt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Bt([fe.common,fe.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Bt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Bt([fe.sprite,fe.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Bt([fe.common,fe.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Bt([fe.lights,fe.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};An.physical={uniforms:Bt([An.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};Hs={r:0,b:0,g:0},Mi=new vn,mm=new Fe;vr=class extends go{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},nr=4,jh=[.125,.215,.35,.446,.526,.582],Ri=20,Ia=new vr,Zh=new Ue,Pa=null,za=0,La=0,Da=!1,Ti=(1+Math.sqrt(5))/2,Qi=1/Ti,Kh=[new T(-Ti,Qi,0),new T(Ti,Qi,0),new T(-Qi,0,Ti),new T(Qi,0,Ti),new T(0,Ti,-Qi),new T(0,Ti,Qi),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)],_r=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){Pa=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),Da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Pa,za,La),this._renderer.xr.enabled=Da,e.scissorTest=!1,Vs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===hr||e.mapping===ur?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Pa=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),La=this._renderer.getActiveMipmapLevel(),Da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Ft,minFilter:Ft,generateMipmaps:!1,type:ps,format:Jt,colorSpace:Lt,depthBuffer:!1},r=Jh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Jh(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bm(s)),this._blurMaterial=wm(s,e,t)}return r}_compileMaterial(e){let t=new Ie(this._lodPlanes[0],e);this._renderer.compile(t,Ia)}_sceneToCubeUV(e,t,n,r){let a=new At(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Zh),h.toneMapping=ai,h.autoClear=!1;let p=new mt({name:"PMREM.Background",side:St,depthWrite:!1,depthTest:!1}),g=new Ie(new Ut,p),x=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,x=!0):(p.color.copy(Zh),x=!0);for(let f=0;f<6;f++){let M=f%3;M===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):M===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));let _=this._cubeSize;Vs(r,M*_,f>2?_:0,_,_),h.setRenderTarget(r),x&&h.render(g,a),h.render(e,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===hr||e.mapping===ur;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yh());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ie(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Vs(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ia)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Kh[(r-s-1)%Kh.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ie(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ri-1),x=s/g,m=isFinite(s)?1+Math.floor(h*x):Ri;m>Ri&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ri}`);let f=[],M=0;for(let I=0;I<Ri;++I){let P=I/x,b=Math.exp(-P*P/2);f.push(b),I===0?M+=b:I<m&&(M+=2*b)}for(let I=0;I<f.length;I++)f[I]=f[I]/M;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let A=this._sizeLods[r],L=3*A*(r>_-nr?r-_+nr:0),E=4*(this._cubeSize-A);Vs(t,L,E,3*A,2*A),l.setRenderTarget(t),l.render(u,Ia)}};Ao=class extends Tt{constructor(e,t,n,r,s,o,a,l,c,h=sr){if(h!==sr&&h!==pr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===sr&&(n=Ii),n===void 0&&h===pr&&(n=dr),super(null,r,s,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:zt,this.minFilter=l!==void 0?l:zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},od=new Tt,eu=new Ao(1,1),ad=new uo,ld=new Pl,cd=new xo,tu=[],nu=[],iu=new Float32Array(16),ru=new Float32Array(9),su=new Float32Array(4);Dl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Km(t.type)}},Nl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=g2(t.type)}},Bl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Na=/(\w+)(\])?(\[|\.)?/g;lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);x2(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};A2=37297,y2=0;lu=new $e;Gs=new T;R2=/^[ \t]*#include +<([\w\d./]+)>/gm;C2=new Map;P2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;k2=0,Ol=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new kl(e),t.set(e,n)),n}},kl=class{constructor(e){this.id=k2++,this.code=e,this.usedTimes=0}};W2=0;Fl=class extends Ht{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Fp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Hl=class extends Ht{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},K2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,J2=`uniform sampler2D shadow_pass;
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
}`;Q2={[Xa]:ja,[Za]:Ya,[Ka]:Qa,[cr]:Ja,[ja]:Xa,[Ya]:Za,[Qa]:Ka,[Ja]:cr};Vl=class extends At{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},yt=class extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}},rg={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rg)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},sg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,og=`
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

}`,Gl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new Tt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _n({vertexShader:sg,fragmentShader:og,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ie(new yr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$l=class extends li{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null,x=new Gl,m=t.getContextAttributes(),f=null,M=null,_=[],A=[],L=new he,E=null,I=new At;I.viewport=new et;let P=new At;P.viewport=new et;let b=[I,P],v=new Vl,R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ie=_[j];return ie===void 0&&(ie=new Xr,_[j]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(j){let ie=_[j];return ie===void 0&&(ie=new Xr,_[j]=ie),ie.getGripSpace()},this.getHand=function(j){let ie=_[j];return ie===void 0&&(ie=new Xr,_[j]=ie),ie.getHandSpace()};function U(j){let ie=A.indexOf(j.inputSource);if(ie===-1)return;let we=_[ie];we!==void 0&&(we.update(j.inputSource,j.frame,c||o),we.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",W);for(let j=0;j<_.length;j++){let ie=A[j];ie!==null&&(A[j]=null,_[j].disconnect(ie))}R=null,k=null,x.reset(),e.setRenderTarget(f),p=null,d=null,u=null,r=null,M=null,je.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",B),r.addEventListener("inputsourceschange",W),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(L),r.renderState.layers===void 0){let ie={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ie),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new Hn(p.framebufferWidth,p.framebufferHeight,{format:Jt,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ie=null,we=null,oe=null;m.depth&&(oe=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ie=m.stencil?pr:sr,we=m.stencil?dr:Ii);let Pe={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(Pe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new Hn(d.textureWidth,d.textureHeight,{format:Jt,type:Fn,depthTexture:new Ao(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ie),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),je.setContext(r),je.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function W(j){for(let ie=0;ie<j.removed.length;ie++){let we=j.removed[ie],oe=A.indexOf(we);oe>=0&&(A[oe]=null,_[oe].disconnect(we))}for(let ie=0;ie<j.added.length;ie++){let we=j.added[ie],oe=A.indexOf(we);if(oe===-1){for(let Ne=0;Ne<_.length;Ne++)if(Ne>=A.length){A.push(we),oe=Ne;break}else if(A[Ne]===null){A[Ne]=we,oe=Ne;break}if(oe===-1)break}let Pe=_[oe];Pe&&Pe.connect(we)}}let F=new T,Q=new T;function $(j,ie,we){F.setFromMatrixPosition(ie.matrixWorld),Q.setFromMatrixPosition(we.matrixWorld);let oe=F.distanceTo(Q),Pe=ie.projectionMatrix.elements,Ne=we.projectionMatrix.elements,Be=Pe[14]/(Pe[10]-1),Ze=Pe[14]/(Pe[10]+1),K=(Pe[9]+1)/Pe[5],te=(Pe[9]-1)/Pe[5],C=(Pe[8]-1)/Pe[0],Me=(Ne[8]+1)/Ne[0],Y=Be*C,ue=Be*Me,ae=oe/(-C+Me),ze=ae*-C;if(ie.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(ze),j.translateZ(ae),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Pe[10]===-1)j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{let Ae=Be+ae,S=Ze+ae,y=Y-ze,O=ue+(oe-ze),X=K*Ze/S*Ae,J=te*Ze/S*Ae;j.projectionMatrix.makePerspective(y,O,X,J,Ae,S),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ce(j,ie){ie===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ie.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let ie=j.near,we=j.far;x.texture!==null&&(x.depthNear>0&&(ie=x.depthNear),x.depthFar>0&&(we=x.depthFar)),v.near=P.near=I.near=ie,v.far=P.far=I.far=we,(R!==v.near||k!==v.far)&&(r.updateRenderState({depthNear:v.near,depthFar:v.far}),R=v.near,k=v.far),I.layers.mask=j.layers.mask|2,P.layers.mask=j.layers.mask|4,v.layers.mask=I.layers.mask|P.layers.mask;let oe=j.parent,Pe=v.cameras;ce(v,oe);for(let Ne=0;Ne<Pe.length;Ne++)ce(Pe[Ne],oe);Pe.length===2?$(v,I,P):v.projectionMatrix.copy(I.projectionMatrix),me(j,v,oe)};function me(j,ie,we){we===null?j.matrix.copy(ie.matrixWorld):(j.matrix.copy(we.matrixWorld),j.matrix.invert(),j.matrix.multiply(ie.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ie.projectionMatrix),j.projectionMatrixInverse.copy(ie.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=gr*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(j){l=j,d!==null&&(d.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let _e=null;function Oe(j,ie){if(h=ie.getViewerPose(c||o),g=ie,h!==null){let we=h.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let oe=!1;we.length!==v.cameras.length&&(v.cameras.length=0,oe=!0);for(let Ne=0;Ne<we.length;Ne++){let Be=we[Ne],Ze=null;if(p!==null)Ze=p.getViewport(Be);else{let te=u.getViewSubImage(d,Be);Ze=te.viewport,Ne===0&&(e.setRenderTargetTextures(M,te.colorTexture,d.ignoreDepthValues?void 0:te.depthStencilTexture),e.setRenderTarget(M))}let K=b[Ne];K===void 0&&(K=new At,K.layers.enable(Ne),K.viewport=new et,b[Ne]=K),K.matrix.fromArray(Be.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Be.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),Ne===0&&(v.matrix.copy(K.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),oe===!0&&v.cameras.push(K)}let Pe=r.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")){let Ne=u.getDepthInformation(we[0]);Ne&&Ne.isValid&&Ne.texture&&x.init(e,Ne,r.renderState)}}for(let we=0;we<_.length;we++){let oe=A[we],Pe=_[we];oe!==null&&Pe!==void 0&&Pe.update(oe,ie,c||o)}_e&&_e(j,ie),ie.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ie}),g=null}let je=new sd;je.setAnimationLoop(Oe),this.setAnimationLoop=function(j){_e=j},this.dispose=function(){}}},Si=new vn,ag=new Fe;yo=class{constructor(e={}){let{canvas:t=d0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,f=null,M=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xt,this.toneMapping=ai,this.toneMappingExposure=1;let A=this,L=!1,E=0,I=0,P=null,b=-1,v=null,R=new et,k=new et,U=null,B=new Ue(0),W=0,F=t.width,Q=t.height,$=1,ce=null,me=null,_e=new et(0,0,F,Q),Oe=new et(0,0,F,Q),je=!1,j=new es,ie=!1,we=!1,oe=new Fe,Pe=new Fe,Ne=new T,Be=new et,Ze={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},K=!1;function te(){return P===null?$:1}let C=n;function Me(w,D){return t.getContext(w,D)}try{let w={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ac}`),t.addEventListener("webglcontextlost",Z,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ye,!1),C===null){let D="webgl2";if(C=Me(D,w),C===null)throw Me(D)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Y,ue,ae,ze,Ae,S,y,O,X,J,q,be,de,ge,He,ne,pe,Le,ee,re,De,Re,Xe,z;function le(){Y=new Sm(C),Y.init(),Re=new ig(C,Y),ue=new ym(C,Y,e,Re),ae=new eg(C,Y),ue.reverseDepthBuffer&&d&&ae.buffers.depth.setReversed(!0),ze=new Rm(C),Ae=new H2,S=new ng(C,Y,ae,Ae,ue,Re,ze),y=new _m(A),O=new Mm(A),X=new D0(C),Xe=new xm(C,X),J=new Tm(C,X,ze,Xe),q=new Im(C,J,X,ze),ee=new Cm(C,ue,S),ne=new vm(Ae),be=new F2(A,y,O,Y,ue,Xe,ne),de=new lg(A,Ae),ge=new G2,He=new Z2(Y),Le=new gm(A,y,O,ae,q,p,l),pe=new Y2(A,q,ue),z=new cg(C,ze,ue,ae),re=new Am(C,Y,ze),De=new Em(C,Y,ze),ze.programs=be.programs,A.capabilities=ue,A.extensions=Y,A.properties=Ae,A.renderLists=ge,A.shadowMap=pe,A.state=ae,A.info=ze}le();let G=new $l(A,C);this.xr=G,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let w=Y.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Y.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(w){w!==void 0&&($=w,this.setSize(F,Q,!1))},this.getSize=function(w){return w.set(F,Q)},this.setSize=function(w,D,H=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=w,Q=D,t.width=Math.floor(w*$),t.height=Math.floor(D*$),H===!0&&(t.style.width=w+"px",t.style.height=D+"px"),this.setViewport(0,0,w,D)},this.getDrawingBufferSize=function(w){return w.set(F*$,Q*$).floor()},this.setDrawingBufferSize=function(w,D,H){F=w,Q=D,$=H,t.width=Math.floor(w*H),t.height=Math.floor(D*H),this.setViewport(0,0,w,D)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(_e)},this.setViewport=function(w,D,H,V){w.isVector4?_e.set(w.x,w.y,w.z,w.w):_e.set(w,D,H,V),ae.viewport(R.copy(_e).multiplyScalar($).round())},this.getScissor=function(w){return w.copy(Oe)},this.setScissor=function(w,D,H,V){w.isVector4?Oe.set(w.x,w.y,w.z,w.w):Oe.set(w,D,H,V),ae.scissor(k.copy(Oe).multiplyScalar($).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(w){ae.setScissorTest(je=w)},this.setOpaqueSort=function(w){ce=w},this.setTransparentSort=function(w){me=w},this.getClearColor=function(w){return w.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(w=!0,D=!0,H=!0){let V=0;if(w){let N=!1;if(P!==null){let se=P.texture.format;N=se===xc||se===gc||se===mc}if(N){let se=P.texture.type,ve=se===Fn||se===Ii||se===Yr||se===dr||se===dc||se===pc,Se=Le.getClearColor(),Te=Le.getClearAlpha(),ke=Se.r,Ge=Se.g,Ee=Se.b;ve?(g[0]=ke,g[1]=Ge,g[2]=Ee,g[3]=Te,C.clearBufferuiv(C.COLOR,0,g)):(x[0]=ke,x[1]=Ge,x[2]=Ee,x[3]=Te,C.clearBufferiv(C.COLOR,0,x))}else V|=C.COLOR_BUFFER_BIT}D&&(V|=C.DEPTH_BUFFER_BIT),H&&(V|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Z,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),ge.dispose(),He.dispose(),Ae.dispose(),y.dispose(),O.dispose(),q.dispose(),Xe.dispose(),z.dispose(),be.dispose(),G.dispose(),G.removeEventListener("sessionstart",lh),G.removeEventListener("sessionend",ch),yi.stop()};function Z(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;let w=ze.autoReset,D=pe.enabled,H=pe.autoUpdate,V=pe.needsUpdate,N=pe.type;le(),ze.autoReset=w,pe.enabled=D,pe.autoUpdate=H,pe.needsUpdate=V,pe.type=N}function ye(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ve(w){let D=w.target;D.removeEventListener("dispose",Ve),pt(D)}function pt(w){Rt(w),Ae.remove(w)}function Rt(w){let D=Ae.get(w).programs;D!==void 0&&(D.forEach(function(H){be.releaseProgram(H)}),w.isShaderMaterial&&be.releaseShaderCache(w))}this.renderBufferDirect=function(w,D,H,V,N,se){D===null&&(D=Ze);let ve=N.isMesh&&N.matrixWorld.determinant()<0,Se=sp(w,D,H,V,N);ae.setMaterial(V,ve);let Te=H.index,ke=1;if(V.wireframe===!0){if(Te=J.getWireframeAttribute(H),Te===void 0)return;ke=2}let Ge=H.drawRange,Ee=H.attributes.position,Qe=Ge.start*ke,at=(Ge.start+Ge.count)*ke;se!==null&&(Qe=Math.max(Qe,se.start*ke),at=Math.min(at,(se.start+se.count)*ke)),Te!==null?(Qe=Math.max(Qe,0),at=Math.min(at,Te.count)):Ee!=null&&(Qe=Math.max(Qe,0),at=Math.min(at,Ee.count));let ct=at-Qe;if(ct<0||ct===1/0)return;Xe.setup(N,V,Se,H,Te);let kt,tt=re;if(Te!==null&&(kt=X.get(Te),tt=De,tt.setIndex(kt)),N.isMesh)V.wireframe===!0?(ae.setLineWidth(V.wireframeLinewidth*te()),tt.setMode(C.LINES)):tt.setMode(C.TRIANGLES);else if(N.isLine){let Ce=V.linewidth;Ce===void 0&&(Ce=1),ae.setLineWidth(Ce*te()),N.isLineSegments?tt.setMode(C.LINES):N.isLineLoop?tt.setMode(C.LINE_LOOP):tt.setMode(C.LINE_STRIP)}else N.isPoints?tt.setMode(C.POINTS):N.isSprite&&tt.setMode(C.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)tt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Y.get("WEBGL_multi_draw"))tt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Ce=N._multiDrawStarts,Rn=N._multiDrawCounts,nt=N._multiDrawCount,hn=Te?X.get(Te).bytesPerElement:1,ki=Ae.get(V).currentProgram.getUniforms();for(let Gt=0;Gt<nt;Gt++)ki.setValue(C,"_gl_DrawID",Gt),tt.render(Ce[Gt]/hn,Rn[Gt])}else if(N.isInstancedMesh)tt.renderInstances(Qe,ct,N.count);else if(H.isInstancedBufferGeometry){let Ce=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Rn=Math.min(H.instanceCount,Ce);tt.renderInstances(Qe,ct,Rn)}else tt.render(Qe,ct)};function it(w,D,H){w.transparent===!0&&w.side===Kt&&w.forceSinglePass===!1?(w.side=St,w.needsUpdate=!0,ws(w,D,H),w.side=Qt,w.needsUpdate=!0,ws(w,D,H),w.side=Kt):ws(w,D,H)}this.compile=function(w,D,H=null){H===null&&(H=w),f=He.get(H),f.init(D),_.push(f),H.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),w!==H&&w.traverseVisible(function(N){N.isLight&&N.layers.test(D.layers)&&(f.pushLight(N),N.castShadow&&f.pushShadow(N))}),f.setupLights();let V=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let se=N.material;if(se)if(Array.isArray(se))for(let ve=0;ve<se.length;ve++){let Se=se[ve];it(Se,H,N),V.add(Se)}else it(se,H,N),V.add(se)}),_.pop(),f=null,V},this.compileAsync=function(w,D,H=null){let V=this.compile(w,D,H);return new Promise(N=>{function se(){if(V.forEach(function(ve){Ae.get(ve).currentProgram.isReady()&&V.delete(ve)}),V.size===0){N(w);return}setTimeout(se,10)}Y.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let cn=null;function En(w){cn&&cn(w)}function lh(){yi.stop()}function ch(){yi.start()}let yi=new sd;yi.setAnimationLoop(En),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(w){cn=w,G.setAnimationLoop(w),w===null?yi.stop():yi.start()},G.addEventListener("sessionstart",lh),G.addEventListener("sessionend",ch),this.render=function(w,D){if(D!==void 0&&D.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(D),D=G.getCamera()),w.isScene===!0&&w.onBeforeRender(A,w,D,P),f=He.get(w,_.length),f.init(D),_.push(f),Pe.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),j.setFromProjectionMatrix(Pe),we=this.localClippingEnabled,ie=ne.init(this.clippingPlanes,we),m=ge.get(w,M.length),m.init(),M.push(m),G.enabled===!0&&G.isPresenting===!0){let se=A.xr.getDepthSensingMesh();se!==null&&aa(se,D,-1/0,A.sortObjects)}aa(w,D,0,A.sortObjects),m.finish(),A.sortObjects===!0&&m.sort(ce,me),K=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,K&&Le.addToRenderList(m,w),this.info.render.frame++,ie===!0&&ne.beginShadows();let H=f.state.shadowsArray;pe.render(H,w,D),ie===!0&&ne.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,N=m.transmissive;if(f.setupLights(),D.isArrayCamera){let se=D.cameras;if(N.length>0)for(let ve=0,Se=se.length;ve<Se;ve++){let Te=se[ve];uh(V,N,w,Te)}K&&Le.render(w);for(let ve=0,Se=se.length;ve<Se;ve++){let Te=se[ve];hh(m,w,Te,Te.viewport)}}else N.length>0&&uh(V,N,w,D),K&&Le.render(w),hh(m,w,D);P!==null&&(S.updateMultisampleRenderTarget(P),S.updateRenderTargetMipmap(P)),w.isScene===!0&&w.onAfterRender(A,w,D),Xe.resetDefaultState(),b=-1,v=null,_.pop(),_.length>0?(f=_[_.length-1],ie===!0&&ne.setGlobalState(A.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function aa(w,D,H,V){if(w.visible===!1)return;if(w.layers.test(D.layers)){if(w.isGroup)H=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(D);else if(w.isLight)f.pushLight(w),w.castShadow&&f.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||j.intersectsSprite(w)){V&&Be.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Pe);let ve=q.update(w),Se=w.material;Se.visible&&m.push(w,ve,Se,H,Be.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||j.intersectsObject(w))){let ve=q.update(w),Se=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Be.copy(w.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Be.copy(ve.boundingSphere.center)),Be.applyMatrix4(w.matrixWorld).applyMatrix4(Pe)),Array.isArray(Se)){let Te=ve.groups;for(let ke=0,Ge=Te.length;ke<Ge;ke++){let Ee=Te[ke],Qe=Se[Ee.materialIndex];Qe&&Qe.visible&&m.push(w,ve,Qe,H,Be.z,Ee)}}else Se.visible&&m.push(w,ve,Se,H,Be.z,null)}}let se=w.children;for(let ve=0,Se=se.length;ve<Se;ve++)aa(se[ve],D,H,V)}function hh(w,D,H,V){let N=w.opaque,se=w.transmissive,ve=w.transparent;f.setupLightsView(H),ie===!0&&ne.setGlobalState(A.clippingPlanes,H),V&&ae.viewport(R.copy(V)),N.length>0&&bs(N,D,H),se.length>0&&bs(se,D,H),ve.length>0&&bs(ve,D,H),ae.buffers.depth.setTest(!0),ae.buffers.depth.setMask(!0),ae.buffers.color.setMask(!0),ae.setPolygonOffset(!1)}function uh(w,D,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new Hn(1,1,{generateMipmaps:!0,type:Y.has("EXT_color_buffer_half_float")||Y.has("EXT_color_buffer_float")?ps:Fn,minFilter:yn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Je.workingColorSpace}));let se=f.state.transmissionRenderTarget[V.id],ve=V.viewport||R;se.setSize(ve.z,ve.w);let Se=A.getRenderTarget();A.setRenderTarget(se),A.getClearColor(B),W=A.getClearAlpha(),W<1&&A.setClearColor(16777215,.5),A.clear(),K&&Le.render(H);let Te=A.toneMapping;A.toneMapping=ai;let ke=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),ie===!0&&ne.setGlobalState(A.clippingPlanes,V),bs(w,H,V),S.updateMultisampleRenderTarget(se),S.updateRenderTargetMipmap(se),Y.has("WEBGL_multisampled_render_to_texture")===!1){let Ge=!1;for(let Ee=0,Qe=D.length;Ee<Qe;Ee++){let at=D[Ee],ct=at.object,kt=at.geometry,tt=at.material,Ce=at.group;if(tt.side===Kt&&ct.layers.test(V.layers)){let Rn=tt.side;tt.side=St,tt.needsUpdate=!0,dh(ct,H,V,kt,tt,Ce),tt.side=Rn,tt.needsUpdate=!0,Ge=!0}}Ge===!0&&(S.updateMultisampleRenderTarget(se),S.updateRenderTargetMipmap(se))}A.setRenderTarget(Se),A.setClearColor(B,W),ke!==void 0&&(V.viewport=ke),A.toneMapping=Te}function bs(w,D,H){let V=D.isScene===!0?D.overrideMaterial:null;for(let N=0,se=w.length;N<se;N++){let ve=w[N],Se=ve.object,Te=ve.geometry,ke=V===null?ve.material:V,Ge=ve.group;Se.layers.test(H.layers)&&dh(Se,D,H,Te,ke,Ge)}}function dh(w,D,H,V,N,se){w.onBeforeRender(A,D,H,V,N,se),w.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(A,D,H,V,w,se),N.transparent===!0&&N.side===Kt&&N.forceSinglePass===!1?(N.side=St,N.needsUpdate=!0,A.renderBufferDirect(H,D,V,N,w,se),N.side=Qt,N.needsUpdate=!0,A.renderBufferDirect(H,D,V,N,w,se),N.side=Kt):A.renderBufferDirect(H,D,V,N,w,se),w.onAfterRender(A,D,H,V,N,se)}function ws(w,D,H){D.isScene!==!0&&(D=Ze);let V=Ae.get(w),N=f.state.lights,se=f.state.shadowsArray,ve=N.state.version,Se=be.getParameters(w,N.state,se,D,H),Te=be.getProgramCacheKey(Se),ke=V.programs;V.environment=w.isMeshStandardMaterial?D.environment:null,V.fog=D.fog,V.envMap=(w.isMeshStandardMaterial?O:y).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?D.environmentRotation:w.envMapRotation,ke===void 0&&(w.addEventListener("dispose",Ve),ke=new Map,V.programs=ke);let Ge=ke.get(Te);if(Ge!==void 0){if(V.currentProgram===Ge&&V.lightsStateVersion===ve)return fh(w,Se),Ge}else Se.uniforms=be.getUniforms(w),w.onBeforeCompile(Se,A),Ge=be.acquireProgram(Se,Te),ke.set(Te,Ge),V.uniforms=Se.uniforms;let Ee=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ee.clippingPlanes=ne.uniform),fh(w,Se),V.needsLights=ap(w),V.lightsStateVersion=ve,V.needsLights&&(Ee.ambientLightColor.value=N.state.ambient,Ee.lightProbe.value=N.state.probe,Ee.directionalLights.value=N.state.directional,Ee.directionalLightShadows.value=N.state.directionalShadow,Ee.spotLights.value=N.state.spot,Ee.spotLightShadows.value=N.state.spotShadow,Ee.rectAreaLights.value=N.state.rectArea,Ee.ltc_1.value=N.state.rectAreaLTC1,Ee.ltc_2.value=N.state.rectAreaLTC2,Ee.pointLights.value=N.state.point,Ee.pointLightShadows.value=N.state.pointShadow,Ee.hemisphereLights.value=N.state.hemi,Ee.directionalShadowMap.value=N.state.directionalShadowMap,Ee.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ee.spotShadowMap.value=N.state.spotShadowMap,Ee.spotLightMatrix.value=N.state.spotLightMatrix,Ee.spotLightMap.value=N.state.spotLightMap,Ee.pointShadowMap.value=N.state.pointShadowMap,Ee.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Ge,V.uniformsList=null,Ge}function ph(w){if(w.uniformsList===null){let D=w.currentProgram.getUniforms();w.uniformsList=lr.seqWithValue(D.seq,w.uniforms)}return w.uniformsList}function fh(w,D){let H=Ae.get(w);H.outputColorSpace=D.outputColorSpace,H.batching=D.batching,H.batchingColor=D.batchingColor,H.instancing=D.instancing,H.instancingColor=D.instancingColor,H.instancingMorph=D.instancingMorph,H.skinning=D.skinning,H.morphTargets=D.morphTargets,H.morphNormals=D.morphNormals,H.morphColors=D.morphColors,H.morphTargetsCount=D.morphTargetsCount,H.numClippingPlanes=D.numClippingPlanes,H.numIntersection=D.numClipIntersection,H.vertexAlphas=D.vertexAlphas,H.vertexTangents=D.vertexTangents,H.toneMapping=D.toneMapping}function sp(w,D,H,V,N){D.isScene!==!0&&(D=Ze),S.resetTextureUnits();let se=D.fog,ve=V.isMeshStandardMaterial?D.environment:null,Se=P===null?A.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Lt,Te=(V.isMeshStandardMaterial?O:y).get(V.envMap||ve),ke=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ge=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ee=!!H.morphAttributes.position,Qe=!!H.morphAttributes.normal,at=!!H.morphAttributes.color,ct=ai;V.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ct=A.toneMapping);let kt=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,tt=kt!==void 0?kt.length:0,Ce=Ae.get(V),Rn=f.state.lights;if(ie===!0&&(we===!0||w!==v)){let jt=w===v&&V.id===b;ne.setState(V,w,jt)}let nt=!1;V.version===Ce.__version?(Ce.needsLights&&Ce.lightsStateVersion!==Rn.state.version||Ce.outputColorSpace!==Se||N.isBatchedMesh&&Ce.batching===!1||!N.isBatchedMesh&&Ce.batching===!0||N.isBatchedMesh&&Ce.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ce.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ce.instancing===!1||!N.isInstancedMesh&&Ce.instancing===!0||N.isSkinnedMesh&&Ce.skinning===!1||!N.isSkinnedMesh&&Ce.skinning===!0||N.isInstancedMesh&&Ce.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ce.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ce.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ce.instancingMorph===!1&&N.morphTexture!==null||Ce.envMap!==Te||V.fog===!0&&Ce.fog!==se||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ne.numPlanes||Ce.numIntersection!==ne.numIntersection)||Ce.vertexAlphas!==ke||Ce.vertexTangents!==Ge||Ce.morphTargets!==Ee||Ce.morphNormals!==Qe||Ce.morphColors!==at||Ce.toneMapping!==ct||Ce.morphTargetsCount!==tt)&&(nt=!0):(nt=!0,Ce.__version=V.version);let hn=Ce.currentProgram;nt===!0&&(hn=ws(V,D,N));let ki=!1,Gt=!1,zr=!1,ht=hn.getUniforms(),xn=Ce.uniforms;if(ae.useProgram(hn.program)&&(ki=!0,Gt=!0,zr=!0),V.id!==b&&(b=V.id,Gt=!0),ki||v!==w){ae.buffers.depth.getReversed()?(oe.copy(w.projectionMatrix),f0(oe),m0(oe),ht.setValue(C,"projectionMatrix",oe)):ht.setValue(C,"projectionMatrix",w.projectionMatrix),ht.setValue(C,"viewMatrix",w.matrixWorldInverse);let Zn=ht.map.cameraPosition;Zn!==void 0&&Zn.setValue(C,Ne.setFromMatrixPosition(w.matrixWorld)),ue.logarithmicDepthBuffer&&ht.setValue(C,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ht.setValue(C,"isOrthographic",w.isOrthographicCamera===!0),v!==w&&(v=w,Gt=!0,zr=!0)}if(N.isSkinnedMesh){ht.setOptional(C,N,"bindMatrix"),ht.setOptional(C,N,"bindMatrixInverse");let jt=N.skeleton;jt&&(jt.boneTexture===null&&jt.computeBoneTexture(),ht.setValue(C,"boneTexture",jt.boneTexture,S))}N.isBatchedMesh&&(ht.setOptional(C,N,"batchingTexture"),ht.setValue(C,"batchingTexture",N._matricesTexture,S),ht.setOptional(C,N,"batchingIdTexture"),ht.setValue(C,"batchingIdTexture",N._indirectTexture,S),ht.setOptional(C,N,"batchingColorTexture"),N._colorsTexture!==null&&ht.setValue(C,"batchingColorTexture",N._colorsTexture,S));let Lr=H.morphAttributes;if((Lr.position!==void 0||Lr.normal!==void 0||Lr.color!==void 0)&&ee.update(N,H,hn),(Gt||Ce.receiveShadow!==N.receiveShadow)&&(Ce.receiveShadow=N.receiveShadow,ht.setValue(C,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(xn.envMap.value=Te,xn.flipEnvMap.value=Te.isCubeTexture&&Te.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&D.environment!==null&&(xn.envMapIntensity.value=D.environmentIntensity),Gt&&(ht.setValue(C,"toneMappingExposure",A.toneMappingExposure),Ce.needsLights&&op(xn,zr),se&&V.fog===!0&&de.refreshFogUniforms(xn,se),de.refreshMaterialUniforms(xn,V,$,Q,f.state.transmissionRenderTarget[w.id]),lr.upload(C,ph(Ce),xn,S)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(lr.upload(C,ph(Ce),xn,S),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ht.setValue(C,"center",N.center),ht.setValue(C,"modelViewMatrix",N.modelViewMatrix),ht.setValue(C,"normalMatrix",N.normalMatrix),ht.setValue(C,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let jt=V.uniformsGroups;for(let Zn=0,Kn=jt.length;Zn<Kn;Zn++){let mh=jt[Zn];z.update(mh,hn),z.bind(mh,hn)}}return hn}function op(w,D){w.ambientLightColor.needsUpdate=D,w.lightProbe.needsUpdate=D,w.directionalLights.needsUpdate=D,w.directionalLightShadows.needsUpdate=D,w.pointLights.needsUpdate=D,w.pointLightShadows.needsUpdate=D,w.spotLights.needsUpdate=D,w.spotLightShadows.needsUpdate=D,w.rectAreaLights.needsUpdate=D,w.hemisphereLights.needsUpdate=D}function ap(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(w,D,H){Ae.get(w.texture).__webglTexture=D,Ae.get(w.depthTexture).__webglTexture=H;let V=Ae.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||Y.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,D){let H=Ae.get(w);H.__webglFramebuffer=D,H.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(w,D=0,H=0){P=w,E=D,I=H;let V=!0,N=null,se=!1,ve=!1;if(w){let Te=Ae.get(w);if(Te.__useDefaultFramebuffer!==void 0)ae.bindFramebuffer(C.FRAMEBUFFER,null),V=!1;else if(Te.__webglFramebuffer===void 0)S.setupRenderTarget(w);else if(Te.__hasExternalTextures)S.rebindTextures(w,Ae.get(w.texture).__webglTexture,Ae.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ee=w.depthTexture;if(Te.__boundDepthTexture!==Ee){if(Ee!==null&&Ae.has(Ee)&&(w.width!==Ee.image.width||w.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(w)}}let ke=w.texture;(ke.isData3DTexture||ke.isDataArrayTexture||ke.isCompressedArrayTexture)&&(ve=!0);let Ge=Ae.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ge[D])?N=Ge[D][H]:N=Ge[D],se=!0):w.samples>0&&S.useMultisampledRTT(w)===!1?N=Ae.get(w).__webglMultisampledFramebuffer:Array.isArray(Ge)?N=Ge[H]:N=Ge,R.copy(w.viewport),k.copy(w.scissor),U=w.scissorTest}else R.copy(_e).multiplyScalar($).floor(),k.copy(Oe).multiplyScalar($).floor(),U=je;if(ae.bindFramebuffer(C.FRAMEBUFFER,N)&&V&&ae.drawBuffers(w,N),ae.viewport(R),ae.scissor(k),ae.setScissorTest(U),se){let Te=Ae.get(w.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+D,Te.__webglTexture,H)}else if(ve){let Te=Ae.get(w.texture),ke=D||0;C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,Te.__webglTexture,H||0,ke)}b=-1},this.readRenderTargetPixels=function(w,D,H,V,N,se,ve){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se){ae.bindFramebuffer(C.FRAMEBUFFER,Se);try{let Te=w.texture,ke=Te.format,Ge=Te.type;if(!ue.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ue.textureTypeReadable(Ge)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=w.width-V&&H>=0&&H<=w.height-N&&C.readPixels(D,H,V,N,Re.convert(ke),Re.convert(Ge),se)}finally{let Te=P!==null?Ae.get(P).__webglFramebuffer:null;ae.bindFramebuffer(C.FRAMEBUFFER,Te)}}},this.readRenderTargetPixelsAsync=async function(w,D,H,V,N,se,ve){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ae.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&ve!==void 0&&(Se=Se[ve]),Se){let Te=w.texture,ke=Te.format,Ge=Te.type;if(!ue.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(Ge))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(D>=0&&D<=w.width-V&&H>=0&&H<=w.height-N){ae.bindFramebuffer(C.FRAMEBUFFER,Se);let Ee=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ee),C.bufferData(C.PIXEL_PACK_BUFFER,se.byteLength,C.STREAM_READ),C.readPixels(D,H,V,N,Re.convert(ke),Re.convert(Ge),0);let Qe=P!==null?Ae.get(P).__webglFramebuffer:null;ae.bindFramebuffer(C.FRAMEBUFFER,Qe);let at=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await p0(C,at,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ee),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,se),C.deleteBuffer(Ee),C.deleteSync(at),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,D=null,H=0){w.isTexture!==!0&&(Gr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),D=arguments[0]||null,w=arguments[1]);let V=Math.pow(2,-H),N=Math.floor(w.image.width*V),se=Math.floor(w.image.height*V),ve=D!==null?D.x:0,Se=D!==null?D.y:0;S.setTexture2D(w,0),C.copyTexSubImage2D(C.TEXTURE_2D,H,0,0,ve,Se,N,se),ae.unbindTexture()},this.copyTextureToTexture=function(w,D,H=null,V=null,N=0){w.isTexture!==!0&&(Gr("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],D=arguments[2],N=arguments[3]||0,H=null);let se,ve,Se,Te,ke,Ge,Ee,Qe,at,ct=w.isCompressedTexture?w.mipmaps[N]:w.image;H!==null?(se=H.max.x-H.min.x,ve=H.max.y-H.min.y,Se=H.isBox3?H.max.z-H.min.z:1,Te=H.min.x,ke=H.min.y,Ge=H.isBox3?H.min.z:0):(se=ct.width,ve=ct.height,Se=ct.depth||1,Te=0,ke=0,Ge=0),V!==null?(Ee=V.x,Qe=V.y,at=V.z):(Ee=0,Qe=0,at=0);let kt=Re.convert(D.format),tt=Re.convert(D.type),Ce;D.isData3DTexture?(S.setTexture3D(D,0),Ce=C.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(S.setTexture2DArray(D,0),Ce=C.TEXTURE_2D_ARRAY):(S.setTexture2D(D,0),Ce=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,D.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,D.unpackAlignment);let Rn=C.getParameter(C.UNPACK_ROW_LENGTH),nt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),hn=C.getParameter(C.UNPACK_SKIP_PIXELS),ki=C.getParameter(C.UNPACK_SKIP_ROWS),Gt=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ct.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ct.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Te),C.pixelStorei(C.UNPACK_SKIP_ROWS,ke),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ge);let zr=w.isDataArrayTexture||w.isData3DTexture,ht=D.isDataArrayTexture||D.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let xn=Ae.get(w),Lr=Ae.get(D),jt=Ae.get(xn.__renderTarget),Zn=Ae.get(Lr.__renderTarget);ae.bindFramebuffer(C.READ_FRAMEBUFFER,jt.__webglFramebuffer),ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,Zn.__webglFramebuffer);for(let Kn=0;Kn<Se;Kn++)zr&&C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ae.get(w).__webglTexture,N,Ge+Kn),w.isDepthTexture?(ht&&C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Ae.get(D).__webglTexture,N,at+Kn),C.blitFramebuffer(Te,ke,se,ve,Ee,Qe,se,ve,C.DEPTH_BUFFER_BIT,C.NEAREST)):ht?C.copyTexSubImage3D(Ce,N,Ee,Qe,at+Kn,Te,ke,se,ve):C.copyTexSubImage2D(Ce,N,Ee,Qe,at+Kn,Te,ke,se,ve);ae.bindFramebuffer(C.READ_FRAMEBUFFER,null),ae.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else ht?w.isDataTexture||w.isData3DTexture?C.texSubImage3D(Ce,N,Ee,Qe,at,se,ve,Se,kt,tt,ct.data):D.isCompressedArrayTexture?C.compressedTexSubImage3D(Ce,N,Ee,Qe,at,se,ve,Se,kt,ct.data):C.texSubImage3D(Ce,N,Ee,Qe,at,se,ve,Se,kt,tt,ct):w.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,N,Ee,Qe,se,ve,kt,tt,ct.data):w.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,N,Ee,Qe,ct.width,ct.height,kt,ct.data):C.texSubImage2D(C.TEXTURE_2D,N,Ee,Qe,se,ve,kt,tt,ct);C.pixelStorei(C.UNPACK_ROW_LENGTH,Rn),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,nt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,hn),C.pixelStorei(C.UNPACK_SKIP_ROWS,ki),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Gt),N===0&&D.generateMipmaps&&C.generateMipmap(Ce),ae.unbindTexture()},this.copyTextureToTexture3D=function(w,D,H=null,V=null,N=0){return w.isTexture!==!0&&(Gr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,w=arguments[2],D=arguments[3],N=arguments[4]||0),Gr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,D,H,V,N)},this.initRenderTarget=function(w){Ae.get(w).__webglFramebuffer===void 0&&S.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?S.setTextureCube(w,0):w.isData3DTexture?S.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?S.setTexture2DArray(w,0):S.setTexture2D(w,0),ae.unbindTexture()},this.resetState=function(){E=0,I=0,P=null,ae.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Je._getDrawingBufferColorSpace(e),t.unpackColorSpace=Je._getUnpackColorSpace()}},br=class extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ts=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Rl,this.updateRanges=[],this.version=0,this.uuid=Yt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Nt=new T,ns=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=fn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=rt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=fn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=fn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=fn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=fn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),n=rt(n,this.array),r=rt(r,this.array),s=rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new vt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Au=new T,yu=new et,vu=new et,hg=new T,_u=new Fe,$s=new T,Ba=new Wt,bu=new Fe,Ua=new xr,vo=class extends Ie{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=_h,this.bindMatrix=new Fe,this.bindMatrixInverse=new Fe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$s),this.boundingBox.expandByPoint($s)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Wt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$s),this.boundingSphere.expandByPoint($s)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ba.copy(this.boundingSphere),Ba.applyMatrix4(r),e.ray.intersectsSphere(Ba)!==!1&&(bu.copy(r).invert(),Ua.copy(e.ray).applyMatrix4(bu),!(this.boundingBox!==null&&Ua.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ua)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new et,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===_h?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Op?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;yu.fromBufferAttribute(r.attributes.skinIndex,e),vu.fromBufferAttribute(r.attributes.skinWeight,e),Au.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=vu.getComponent(s);if(o!==0){let a=yu.getComponent(s);_u.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(hg.copy(Au).applyMatrix4(_u),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},is=class extends dt{constructor(){super(),this.isBone=!0,this.type="Bone"}},_o=class extends Tt{constructor(e=null,t=1,n=1,r,s,o,a,l,c=zt,h=zt,u,d){super(null,o,a,l,c,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},wu=new Fe,ug=new Fe,bo=class i{constructor(e=[],t=[]){this.uuid=Yt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Fe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Fe;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:ug;wu.multiplyMatrices(a,t[s]),wu.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new _o(t,e,e,Jt,mn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new is),this.bones.push(o),this.boneInverses.push(new Fe().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Pi=class extends vt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},er=new Fe,Mu=new Fe,qs=[],Su=new tn,dg=new Fe,kr=new Ie,Fr=new Wt,wo=class extends Ie{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Pi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,dg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Su.copy(e.boundingBox).applyMatrix4(er),this.boundingBox.union(Su)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,er),Fr.copy(e.boundingSphere).applyMatrix4(er),this.boundingSphere.union(Fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),e.ray.intersectsSphere(Fr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,er),Mu.multiplyMatrices(n,er),kr.matrixWorld=Mu,kr.raycast(e,qs);for(let o=0,a=qs.length;o<a;o++){let l=qs[o];l.instanceId=s,l.object=this,t.push(l)}qs.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _o(new Float32Array(r*this.count),r,this.count,fc,mn));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}},bn=class extends Ht{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mo=new T,So=new T,Tu=new Fe,Hr=new xr,Ws=new Wt,Oa=new T,Eu=new T,wr=class extends dt{constructor(e=new ft,t=new bn){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Mo.fromBufferAttribute(t,r-1),So.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Mo.distanceTo(So);e.setAttribute("lineDistance",new Ye(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(r),Ws.radius+=s,e.ray.intersectsSphere(Ws)===!1)return;Tu.copy(r).invert(),Hr.copy(e.ray).applyMatrix4(Tu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=h.getX(x),M=h.getX(x+1),_=Xs(this,e,Hr,l,f,M);_&&t.push(_)}if(this.isLineLoop){let x=h.getX(g-1),m=h.getX(p),f=Xs(this,e,Hr,l,x,m);f&&t.push(f)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let f=Xs(this,e,Hr,l,x,x+1);f&&t.push(f)}if(this.isLineLoop){let x=Xs(this,e,Hr,l,g-1,p);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};Ru=new T,Cu=new T,wn=class extends wr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Ru.fromBufferAttribute(t,r),Cu.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Ru.distanceTo(Cu);e.setAttribute("lineDistance",new Ye(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},To=class extends wr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},rs=class extends Ht{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Iu=new Fe,ql=new xr,js=new Wt,Zs=new T,Eo=class extends dt{constructor(e=new ft,t=new rs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),js.copy(n.boundingSphere),js.applyMatrix4(r),js.radius+=s,e.ray.intersectsSphere(js)===!1)return;Iu.copy(r).invert(),ql.copy(e.ray).applyMatrix4(Iu);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,x=p;g<x;g++){let m=c.getX(g);Zs.fromBufferAttribute(u,m),Pu(Zs,m,l,r,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,x=p;g<x;g++)Zs.fromBufferAttribute(u,g),Pu(Zs,g,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};ss=class extends Tt{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},nn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let h=n[r],d=n[r+1]-h,p=(o-h)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new he:new T);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new T,r=[],s=[],o=[],a=new T,l=new Fe;for(let p=0;p<=e;p++){let g=p/e;r[p]=this.getTangentAt(g,new T)}s[0]=new T,o[0]=new T;let c=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Mt(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(Mt(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let g=1;g<=e;g++)s[g].applyMatrix4(l.makeRotationAxis(r[g],p*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},os=class extends nn{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new he){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Wl=class extends os{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};Ks=new T,ka=new vc,Fa=new vc,Ha=new vc,zi=class extends nn{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new T){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,h;this.closed||a>0?c=r[(a-1)%s]:(Ks.subVectors(r[0],r[1]).add(r[0]),c=Ks);let u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Ks.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Ks),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),ka.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Fa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Ha.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(ka.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Fa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Ha.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ka.calc(l),Fa.calc(l),Ha.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new T().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};Ro=class extends nn{constructor(e=new he,t=new he,n=new he,r=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new he){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Zr(e,r.x,s.x,o.x,a.x),Zr(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Li=class extends nn{constructor(e=new T,t=new T,n=new T,r=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new T){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Zr(e,r.x,s.x,o.x,a.x),Zr(e,r.y,s.y,o.y,a.y),Zr(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Co=class extends nn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xl=class extends nn{constructor(e=new T,t=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new T){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new T){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Io=class extends nn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(jr(e,r.x,s.x,o.x),jr(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends nn{constructor(e=new T,t=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new T){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(jr(e,r.x,s.x,o.x),jr(e,r.y,s.y,o.y),jr(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},zo=class extends nn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(zu(a,l.x,c.x,h.x,u.x),zu(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new he().fromArray(r))}return this}},Lo=Object.freeze({__proto__:null,ArcCurve:Wl,CatmullRomCurve3:zi,CubicBezierCurve:Ro,CubicBezierCurve3:Li,EllipseCurve:os,LineCurve:Co,LineCurve3:Xl,QuadraticBezierCurve:Io,QuadraticBezierCurve3:Po,SplineCurve:zo}),Do=class extends nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lo[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Lo[r.type]().fromJSON(r))}return this}},Di=class extends Do{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Co(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Io(this.currentPoint.clone(),new he(e,t),new he(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new Ro(this.currentPoint.clone(),new he(e,t),new he(n,r),new he(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new zo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,r,s,o,a,l),this}absellipse(e,t,n,r,s,o,a,l){let c=new os(e,t,n,r,s,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mn=class i extends ft{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],p=[],g=0,x=[],m=n/2,f=0;M(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(p,2));function M(){let A=new T,L=new T,E=0,I=(t-e)/n;for(let P=0;P<=s;P++){let b=[],v=P/s,R=v*(t-e)+e;for(let k=0;k<=r;k++){let U=k/r,B=U*l+a,W=Math.sin(B),F=Math.cos(B);L.x=R*W,L.y=-v*n+m,L.z=R*F,u.push(L.x,L.y,L.z),A.set(W,I,F).normalize(),d.push(A.x,A.y,A.z),p.push(U,1-v),b.push(g++)}x.push(b)}for(let P=0;P<r;P++)for(let b=0;b<s;b++){let v=x[b][P],R=x[b+1][P],k=x[b+1][P+1],U=x[b][P+1];(e>0||b!==0)&&(h.push(v,R,U),E+=3),(t>0||b!==s-1)&&(h.push(R,k,U),E+=3)}c.addGroup(f,E,0),f+=E}function _(A){let L=g,E=new he,I=new T,P=0,b=A===!0?e:t,v=A===!0?1:-1;for(let k=1;k<=r;k++)u.push(0,m*v,0),d.push(0,v,0),p.push(.5,.5),g++;let R=g;for(let k=0;k<=r;k++){let B=k/r*l+a,W=Math.cos(B),F=Math.sin(B);I.x=b*F,I.y=m*v,I.z=b*W,u.push(I.x,I.y,I.z),d.push(0,v,0),E.x=W*.5+.5,E.y=F*.5*v+.5,p.push(E.x,E.y),g++}for(let k=0;k<r;k++){let U=L+k,B=R+k;A===!0?h.push(B,B+1,U):h.push(B+1,B,U),P+=3}c.addGroup(f,P,A===!0?1:2),f+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},No=class i extends Mn{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Js=new T,Ys=new T,Va=new T,Qs=new ri,Mr=class extends ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(or*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:f}=Qs;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),f.fromBufferAttribute(a,c[2]),Qs.getNormal(Va),u[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,u[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,u[2]=`${Math.round(f.x*r)},${Math.round(f.y*r)},${Math.round(f.z*r)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){let _=(M+1)%3,A=u[M],L=u[_],E=Qs[h[M]],I=Qs[h[_]],P=`${A}_${L}`,b=`${L}_${A}`;b in d&&d[b]?(Va.dot(d[b].normal)<=s&&(p.push(E.x,E.y,E.z),p.push(I.x,I.y,I.z)),d[b]=null):P in d||(d[P]={index0:c[M],index1:c[_],normal:Va.clone()})}}for(let g in d)if(d[g]){let{index0:x,index1:m}=d[g];Js.fromBufferAttribute(a,x),Ys.fromBufferAttribute(a,m),p.push(Js.x,Js.y,Js.z),p.push(Ys.x,Ys.y,Ys.z)}this.setAttribute("position",new Ye(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Sr=class extends Di{constructor(e){super(e),this.uuid=Yt(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Di().fromJSON(r))}return this}},vg={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=hd(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c,h,u,d,p;if(n&&(s=Sg(i,e,s,t)),i.length>80*t){a=c=i[0],l=h=i[1];for(let g=t;g<r;g+=t)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return as(s,o,t,a,l,p,0),o}};Kr=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];Du(e),Nu(n,e);let o=e.length;t.forEach(Du);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,Nu(n,t[l]);let a=vg.triangulate(n,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};hs=class i extends ft{constructor(e=new Sr([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ye(r,3)),this.setAttribute("uv",new Ye(s,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Ug,_,A=!1,L,E,I,P;f&&(_=f.getSpacedPoints(h),A=!0,d=!1,L=f.computeFrenetFrames(h,!1),E=new T,I=new T,P=new T),d||(m=0,p=0,g=0,x=0);let b=a.extractPoints(c),v=b.shape,R=b.holes;if(!Kr.isClockWise(v)){v=v.reverse();for(let K=0,te=R.length;K<te;K++){let C=R[K];Kr.isClockWise(C)&&(R[K]=C.reverse())}}let U=Kr.triangulateShape(v,R),B=v;for(let K=0,te=R.length;K<te;K++){let C=R[K];v=v.concat(C)}function W(K,te,C){return te||console.error("THREE.ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(te,C)}let F=v.length,Q=U.length;function $(K,te,C){let Me,Y,ue,ae=K.x-te.x,ze=K.y-te.y,Ae=C.x-K.x,S=C.y-K.y,y=ae*ae+ze*ze,O=ae*S-ze*Ae;if(Math.abs(O)>Number.EPSILON){let X=Math.sqrt(y),J=Math.sqrt(Ae*Ae+S*S),q=te.x-ze/X,be=te.y+ae/X,de=C.x-S/J,ge=C.y+Ae/J,He=((de-q)*S-(ge-be)*Ae)/(ae*S-ze*Ae);Me=q+ae*He-K.x,Y=be+ze*He-K.y;let ne=Me*Me+Y*Y;if(ne<=2)return new he(Me,Y);ue=Math.sqrt(ne/2)}else{let X=!1;ae>Number.EPSILON?Ae>Number.EPSILON&&(X=!0):ae<-Number.EPSILON?Ae<-Number.EPSILON&&(X=!0):Math.sign(ze)===Math.sign(S)&&(X=!0),X?(Me=-ze,Y=ae,ue=Math.sqrt(y)):(Me=ae,Y=ze,ue=Math.sqrt(y/2))}return new he(Me/ue,Y/ue)}let ce=[];for(let K=0,te=B.length,C=te-1,Me=K+1;K<te;K++,C++,Me++)C===te&&(C=0),Me===te&&(Me=0),ce[K]=$(B[K],B[C],B[Me]);let me=[],_e,Oe=ce.concat();for(let K=0,te=R.length;K<te;K++){let C=R[K];_e=[];for(let Me=0,Y=C.length,ue=Y-1,ae=Me+1;Me<Y;Me++,ue++,ae++)ue===Y&&(ue=0),ae===Y&&(ae=0),_e[Me]=$(C[Me],C[ue],C[ae]);me.push(_e),Oe=Oe.concat(_e)}for(let K=0;K<m;K++){let te=K/m,C=p*Math.cos(te*Math.PI/2),Me=g*Math.sin(te*Math.PI/2)+x;for(let Y=0,ue=B.length;Y<ue;Y++){let ae=W(B[Y],ce[Y],Me);oe(ae.x,ae.y,-C)}for(let Y=0,ue=R.length;Y<ue;Y++){let ae=R[Y];_e=me[Y];for(let ze=0,Ae=ae.length;ze<Ae;ze++){let S=W(ae[ze],_e[ze],Me);oe(S.x,S.y,-C)}}}let je=g+x;for(let K=0;K<F;K++){let te=d?W(v[K],Oe[K],je):v[K];A?(I.copy(L.normals[0]).multiplyScalar(te.x),E.copy(L.binormals[0]).multiplyScalar(te.y),P.copy(_[0]).add(I).add(E),oe(P.x,P.y,P.z)):oe(te.x,te.y,0)}for(let K=1;K<=h;K++)for(let te=0;te<F;te++){let C=d?W(v[te],Oe[te],je):v[te];A?(I.copy(L.normals[K]).multiplyScalar(C.x),E.copy(L.binormals[K]).multiplyScalar(C.y),P.copy(_[K]).add(I).add(E),oe(P.x,P.y,P.z)):oe(C.x,C.y,u/h*K)}for(let K=m-1;K>=0;K--){let te=K/m,C=p*Math.cos(te*Math.PI/2),Me=g*Math.sin(te*Math.PI/2)+x;for(let Y=0,ue=B.length;Y<ue;Y++){let ae=W(B[Y],ce[Y],Me);oe(ae.x,ae.y,u+C)}for(let Y=0,ue=R.length;Y<ue;Y++){let ae=R[Y];_e=me[Y];for(let ze=0,Ae=ae.length;ze<Ae;ze++){let S=W(ae[ze],_e[ze],Me);A?oe(S.x,S.y+_[h-1].y,_[h-1].x+C):oe(S.x,S.y,u+C)}}}j(),ie();function j(){let K=r.length/3;if(d){let te=0,C=F*te;for(let Me=0;Me<Q;Me++){let Y=U[Me];Pe(Y[2]+C,Y[1]+C,Y[0]+C)}te=h+m*2,C=F*te;for(let Me=0;Me<Q;Me++){let Y=U[Me];Pe(Y[0]+C,Y[1]+C,Y[2]+C)}}else{for(let te=0;te<Q;te++){let C=U[te];Pe(C[2],C[1],C[0])}for(let te=0;te<Q;te++){let C=U[te];Pe(C[0]+F*h,C[1]+F*h,C[2]+F*h)}}n.addGroup(K,r.length/3-K,0)}function ie(){let K=r.length/3,te=0;we(B,te),te+=B.length;for(let C=0,Me=R.length;C<Me;C++){let Y=R[C];we(Y,te),te+=Y.length}n.addGroup(K,r.length/3-K,1)}function we(K,te){let C=K.length;for(;--C>=0;){let Me=C,Y=C-1;Y<0&&(Y=K.length-1);for(let ue=0,ae=h+m*2;ue<ae;ue++){let ze=F*ue,Ae=F*(ue+1),S=te+Me+ze,y=te+Y+ze,O=te+Y+Ae,X=te+Me+Ae;Ne(S,y,O,X)}}}function oe(K,te,C){l.push(K),l.push(te),l.push(C)}function Pe(K,te,C){Be(K),Be(te),Be(C);let Me=r.length/3,Y=M.generateTopUV(n,r,Me-3,Me-2,Me-1);Ze(Y[0]),Ze(Y[1]),Ze(Y[2])}function Ne(K,te,C,Me){Be(K),Be(te),Be(Me),Be(te),Be(C),Be(Me);let Y=r.length/3,ue=M.generateSideWallUV(n,r,Y-6,Y-3,Y-2,Y-1);Ze(ue[0]),Ze(ue[1]),Ze(ue[3]),Ze(ue[1]),Ze(ue[2]),Ze(ue[3])}function Be(K){r.push(l[K*3+0]),r.push(l[K*3+1]),r.push(l[K*3+2])}function Ze(K){s.push(K.x),s.push(K.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Og(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Lo[r.type]().fromJSON(r)),new i(n,e.options)}},Ug={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[r*3],h=e[r*3+1];return[new he(s,o),new he(a,l),new he(c,h)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],d=e[r*3],p=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],f=e[s*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new he(o,1-l),new he(c,1-u),new he(d,1-g),new he(x,1-f)]:[new he(a,1-l),new he(h,1-u),new he(p,1-g),new he(m,1-f)]}};Bo=class i extends ft{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],h=[],u=e,d=(t-e)/r,p=new T,g=new he;for(let x=0;x<=r;x++){for(let m=0;m<=n;m++){let f=s+m/n*o;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/t+1)/2,g.y=(p.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<r;x++){let m=x*(n+1);for(let f=0;f<n;f++){let M=f+m,_=M,A=M+n+1,L=M+n+2,E=M+1;a.push(_,A,E),a.push(A,L,E)}}this.setIndex(a),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Tr=class i extends ft{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new T,d=new T,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){let M=[],_=f/n,A=0;f===0&&o===0?A=.5/t:f===n&&l===Math.PI&&(A=-.5/t);for(let L=0;L<=t;L++){let E=L/t;u.x=-e*Math.cos(r+E*s)*Math.sin(o+_*a),u.y=e*Math.cos(o+_*a),u.z=e*Math.sin(r+E*s)*Math.sin(o+_*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(E+A,1-_),M.push(c++)}h.push(M)}for(let f=0;f<n;f++)for(let M=0;M<t;M++){let _=h[f][M+1],A=h[f][M],L=h[f+1][M],E=h[f+1][M+1];(f!==0||o>0)&&p.push(_,A,E),(f!==n-1||l<Math.PI)&&p.push(A,L,E)}this.setIndex(p),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(x,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Bi=class i extends ft{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],h=new T,u=new T,d=new T;for(let p=0;p<=n;p++)for(let g=0;g<=r;g++){let x=g/r*s,m=p/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=r;g++){let x=(r+1)*p+g-1,m=(r+1)*(p-1)+g-1,f=(r+1)*(p-1)+g,M=(r+1)*p+g;o.push(x,m,M),o.push(m,f,M)}this.setIndex(o),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}},Er=class i extends ft{constructor(e=new Po(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new T,l=new T,c=new he,h=new T,u=[],d=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(p,2));function x(){for(let _=0;_<t;_++)m(_);m(s===!1?t:0),M(),f()}function m(_){h=e.getPointAt(_/t,h);let A=o.normals[_],L=o.binormals[_];for(let E=0;E<=r;E++){let I=E/r*Math.PI*2,P=Math.sin(I),b=-Math.cos(I);l.x=b*A.x+P*L.x,l.y=b*A.y+P*L.y,l.z=b*A.z+P*L.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let _=1;_<=t;_++)for(let A=1;A<=r;A++){let L=(r+1)*(_-1)+(A-1),E=(r+1)*_+(A-1),I=(r+1)*_+A,P=(r+1)*(_-1)+A;g.push(L,E,P),g.push(E,I,P)}}function M(){for(let _=0;_<=t;_++)for(let A=0;A<=r;A++)c.x=_/t,c.y=A/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Lo[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Uo=class extends ft{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new T,s=new T;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start,p=u.count;for(let g=d,x=d+p;g<x;g+=3)for(let m=0;m<3;m++){let f=a.getX(g+m),M=a.getX(g+(m+1)%3);r.fromBufferAttribute(o,f),s.fromBufferAttribute(o,M),Bu(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;r.fromBufferAttribute(o,h),s.fromBufferAttribute(o,u),Bu(r,s,n)===!0&&(t.push(r.x,r.y,r.z),t.push(s.x,s.y,s.z))}}this.setAttribute("position",new Ye(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};Oo=class extends Ht{static get type(){return"ShadowMaterial"}constructor(e){super(),this.isShadowMaterial=!0,this.color=new Ue(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}},ot=class extends Ht{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ed,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xt=class extends ot{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new he(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Mt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};ci=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Kl=class extends ci{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:bh,endingEnd:bh}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case wh:s=e,a=2*t-n;break;case Mh:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case wh:o=e,l=2*n-t;break;case Mh:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-t)/(r-t),x=g*g,m=x*g,f=-d*m+2*d*x-d*g,M=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,_=(-1-p)*m+(1.5+p)*x+.5*g,A=p*m-p*x;for(let L=0;L!==a;++L)s[L]=f*o[h+L]+M*o[c+L]+_*o[l+L]+A*o[u+L];return s}},Jl=class extends ci{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(r-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[c+d]*u+o[l+d]*h;return s}},Yl=class extends ci{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},rn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=no(t,this.TimeBufferType),this.values=no(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:no(e.times,Array),values:no(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Kl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fr:t=this.InterpolantFactoryMethodDiscrete;break;case mr:t=this.InterpolantFactoryMethodLinear;break;case ca:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fr;case this.InterpolantFactoryMethodLinear:return mr;case this.InterpolantFactoryMethodSmooth:return ca}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&kg(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ca,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(r)l=!0;else{let u=a*n,d=u-n,p=u+n;for(let g=0;g!==n;++g){let x=t[u+g];if(x!==t[d+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[u+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=mr;hi=class extends rn{constructor(e,t,n){super(e,t,n)}};hi.prototype.ValueTypeName="bool";hi.prototype.ValueBufferType=Array;hi.prototype.DefaultInterpolation=fr;hi.prototype.InterpolantFactoryMethodLinear=void 0;hi.prototype.InterpolantFactoryMethodSmooth=void 0;ko=class extends rn{};ko.prototype.ValueTypeName="color";Vn=class extends rn{};Vn.prototype.ValueTypeName="number";Ql=class extends ci{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let h=c+a;c!==h;c+=4)en.slerpFlat(s,0,o,c-a,o,c,l);return s}},Gn=class extends rn{InterpolantFactoryMethodLinear(e){return new Ql(this.times,this.values,this.getValueSize(),e)}};Gn.prototype.ValueTypeName="quaternion";Gn.prototype.InterpolantFactoryMethodSmooth=void 0;ui=class extends rn{constructor(e,t,n){super(e,t,n)}};ui.prototype.ValueTypeName="string";ui.prototype.ValueBufferType=Array;ui.prototype.DefaultInterpolation=fr;ui.prototype.InterpolantFactoryMethodLinear=void 0;ui.prototype.InterpolantFactoryMethodSmooth=void 0;$n=class extends rn{};$n.prototype.ValueTypeName="vector";Fo=class{constructor(e="",t=-1,n=[],r=kp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Yt(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Vg(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(rn.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let l=[],c=[];l.push((a+s-1)%s,a,(a+1)%s),c.push(0,1,0);let h=Fg(l);l=Uu(l,1,h),c=Uu(c,1,h),!r&&l[0]===0&&(l.push(s),c.push(c[0])),o.push(new Vn(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(s);if(h&&h.length>1){let u=h[1],d=r[u];d||(r[u]=d=[]),d.push(c)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,d,p,g,x){if(p.length!==0){let m=[],f=[];pd(p,m,f,g),m.length!==0&&x.push(new u(d,m,f))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let u=0;u<c.length;u++){let d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let p={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)p[d[g].morphTargets[x]]=-1;for(let x in p){let m=[],f=[];for(let M=0;M!==d[g].morphTargets.length;++M){let _=d[g];m.push(_.time),f.push(_.morphTarget===x?1:0)}r.push(new Vn(".morphTargetInfluence["+x+"]",m,f))}l=p.length*o}else{let p=".bones["+t[u].name+"]";n($n,p+".position",d,"pos",r),n(Gn,p+".quaternion",d,"rot",r),n($n,p+".scale",d,"scl",r)}}return r.length===0?null:new this(s,l,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};si={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},ec=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Gg=new ec,qn=class{constructor(e){this.manager=e!==void 0?e:Gg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};qn.DEFAULT_MATERIAL_NAME="__DEFAULT";Dn={},tc=class extends Error{constructor(e,t){super(e),this.response=t}},us=class extends qn{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=si.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Dn[e]!==void 0){Dn[e].push({onLoad:t,onProgress:n,onError:r});return}Dn[e]=[],Dn[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Dn[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),p=d?parseInt(d):0,g=p!==0,x=0,m=new ReadableStream({start(f){M();function M(){u.read().then(({done:_,value:A})=>{if(_)f.close();else{x+=A.byteLength;let L=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:p});for(let E=0,I=h.length;E<I;E++){let P=h[E];P.onProgress&&P.onProgress(L)}f.enqueue(A),M()}},_=>{f.error(_)})}}});return new Response(m)}else throw new tc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a===void 0)return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,p=new TextDecoder(d);return c.arrayBuffer().then(g=>p.decode(g))}}}).then(c=>{si.add(e,c);let h=Dn[e];delete Dn[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onLoad&&p.onLoad(c)}}).catch(c=>{let h=Dn[e];if(h===void 0)throw this.manager.itemError(e),c;delete Dn[e];for(let u=0,d=h.length;u<d;u++){let p=h[u];p.onError&&p.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}},nc=class extends qn{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=si.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Qr("img");function l(){h(),si.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}},Ho=class extends qn{constructor(e){super(e)}load(e,t,n,r){let s=new Tt,o=new nc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Rr=class extends dt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vo=class extends Rr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Ga=new Fe,Ou=new T,ku=new T,ds=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new he(512,512),this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new es,this._frameExtents=new he(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Ou.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ou),ku.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ku),t.updateMatrixWorld(),Ga.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ga),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ga)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ic=class extends ds{constructor(){super(new At(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=gr*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Go=class extends Rr{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new ic}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Fu=new Fe,Vr=new T,$a=new T,rc=class extends ds{constructor(){super(new At(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new he(4,2),this._viewportCount=6,this._viewports=[new et(2,1,1,1),new et(0,1,1,1),new et(3,1,1,1),new et(1,1,1,1),new et(3,0,1,1),new et(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Vr.setFromMatrixPosition(e.matrixWorld),n.position.copy(Vr),$a.copy(n.position),$a.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt($a),n.updateMatrixWorld(),r.makeTranslation(-Vr.x,-Vr.y,-Vr.z),Fu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fu)}},di=class extends Rr{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new rc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},sc=class extends ds{constructor(){super(new vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pi=class extends Rr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new sc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},fi=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},$o=class extends qn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=si.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),s.manager.itemEnd(e)}).catch(c=>{r&&r(c)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(c){return si.add(e,c),t&&t(c),s.manager.itemEnd(e),c}).catch(function(c){r&&r(c),si.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});si.add(e,l),s.manager.itemStart(e)}},_c="\\[\\]\\.:\\/",$g=new RegExp("["+_c+"]","g"),bc="[^"+_c+"]",qg="[^"+_c.replace("\\.","")+"]",Wg=/((?:WC+[\/:])*)/.source.replace("WC",bc),Xg=/(WCOD+)?/.source.replace("WCOD",qg),jg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bc),Zg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bc),Kg=new RegExp("^"+Wg+Xg+jg+Zg+"$"),Jg=["material","materials","bones","map"],oc=class{constructor(e,t,n){let r=n||lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($g,"")}static parseTrackName(e){let t=Kg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Jg.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lt.Composite=oc;lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};lt.prototype.GetterByBindingType=[lt.prototype._getValue_direct,lt.prototype._getValue_array,lt.prototype._getValue_arrayElement,lt.prototype._getValue_toArray];lt.prototype.SetterByBindingTypeAndVersioning=[[lt.prototype._setValue_direct,lt.prototype._setValue_direct_setNeedsUpdate,lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_array,lt.prototype._setValue_array_setNeedsUpdate,lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_arrayElement,lt.prototype._setValue_arrayElement_setNeedsUpdate,lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lt.prototype._setValue_fromArray,lt.prototype._setValue_fromArray_setNeedsUpdate,lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];R3=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ac}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ac)});function sn(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;gs.copy(e),gs[n]=0,gs.normalize();let c=.5*o/(o+a),h=1-gs.angleTo(i)/l;return Math.sign(gs[t])===1?h*c:a/(o+a)+c+c*(1-h)}var gs,Ko,fd=Ct(()=>{Sn();gs=new T;Ko=class extends Ut{constructor(e=1,t=1,n=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,n/2,s),super(1,1,1,r,r,r),r===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let a=new T,l=new T,c=new T(e,t,n).divideScalar(2).subScalar(s),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,g=new T,x=.5/r;for(let m=0,f=0;m<h.length;m+=3,f+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*s,h[m+1]=c.y*Math.sign(a.y)+l.y*s,h[m+2]=c.z*Math.sign(a.z)+l.z*s,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),d[f+0]=sn(g,l,"z","y",s,n),d[f+1]=1-sn(g,l,"y","z",s,t);break;case 1:g.set(-1,0,0),d[f+0]=1-sn(g,l,"z","y",s,n),d[f+1]=1-sn(g,l,"y","z",s,t);break;case 2:g.set(0,1,0),d[f+0]=1-sn(g,l,"x","z",s,e),d[f+1]=sn(g,l,"z","x",s,n);break;case 3:g.set(0,-1,0),d[f+0]=1-sn(g,l,"x","z",s,e),d[f+1]=1-sn(g,l,"z","x",s,n);break;case 4:g.set(0,0,1),d[f+0]=1-sn(g,l,"x","y",s,e),d[f+1]=1-sn(g,l,"y","x",s,t);break;case 5:g.set(0,0,-1),d[f+0]=sn(g,l,"x","y",s,e),d[f+1]=1-sn(g,l,"y","x",s,t);break}}}});function Ir(i){let e=new mt;return e.color.setScalar(i),e}var Jo,md=Ct(()=>{Sn();Jo=class extends br{constructor(){super();let e=new Ut;e.deleteAttribute("uv");let t=new ot({side:St}),n=new ot,r=new di(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Ie(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Ie(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);let a=new Ie(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);let l=new Ie(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);let c=new Ie(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);let h=new Ie(e,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);let u=new Ie(e,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);let d=new Ie(e,Ir(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);let p=new Ie(e,Ir(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);let g=new Ie(e,Ir(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let x=new Ie(e,Ir(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new Ie(e,Ir(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let f=new Ie(e,Ir(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}}});var xd,gd=Ct(()=>{xd=[{outline:[[-.05738,.20759],[-.05738,-.427],[.11477,-.427],[.11477,.0827],[.11814,.08608],[.12489,.07595],[.12489,.0692],[.15865,-.00844],[.16203,-.02532],[.16878,-.03544],[.16878,-.04219],[.20253,-.11983],[.20591,-.13671],[.21266,-.14684],[.21266,-.15359],[.21941,-.16371],[.21941,-.17046],[.25316,-.2481],[.25654,-.26498],[.26329,-.27511],[.26329,-.28186],[.27004,-.29198],[.27004,-.29873],[.3038,-.37637],[.32068,-.427],[.50295,-.427],[.50295,-.42025],[.5097,-.41013],[.5097,-.40338],[.51646,-.39325],[.51646,-.3865],[.55021,-.30886],[.55359,-.29198],[.56034,-.28186],[.56034,-.27511],[.59409,-.19747],[.59747,-.18059],[.60422,-.17046],[.60422,-.16371],[.61097,-.15359],[.61097,-.14684],[.64473,-.0692],[.6481,-.05232],[.65485,-.04219],[.65485,-.03544],[.68861,.04219],[.69198,.05907],[.70549,.08608],[.70886,.0827],[.70886,-.427],[.88101,-.427],[.88101,.20759],[.58397,.20759],[.57384,.17722],[.56709,.16709],[.56709,.16034],[.55696,.14346],[.55696,.13671],[.53671,.09283],[.53671,.08608],[.51308,.03544],[.51308,.02869],[.50295,.01181],[.50295,.00506],[.4962,-.00506],[.4827,-.04557],[.47257,-.06245],[.45907,-.10295],[.44895,-.11983],[.44895,-.12658],[.44219,-.13671],[.42869,-.17722],[.41857,-.19409],[.41857,-.20084],[.41181,-.20759],[.40506,-.20084],[.40506,-.19409],[.39831,-.18397],[.38481,-.14346],[.37468,-.12658],[.36118,-.08608],[.35105,-.0692],[.35105,-.06245],[.3443,-.05232],[.3308,-.01181],[.32068,.00506],[.32068,.01181],[.29705,.06245],[.29705,.0692],[.2903,.07932],[.2903,.08608],[.28354,.0962],[.28354,.10295],[.26667,.13671],[.26667,.14346],[.25992,.15359],[.25992,.16034],[.25316,.17046],[.25316,.17722],[.24304,.19409],[.23966,.20759]],holes:[]},{outline:[[-.76287,.20759],[-.76287,.0557],[-.52996,.0557],[-.52658,.05232],[-.52658,-.427],[-.35781,-.427],[-.35781,.05232],[-.35443,.0557],[-.11477,.0557],[-.11477,.20759]],holes:[]},{outline:[[-1.6,.20759],[-1.6,-.427],[-1.24557,-.427],[-1.24557,-.42025],[-1.21857,-.35949],[-1.21519,-.34262],[-1.20844,-.33249],[-1.20844,-.32574],[-1.17468,-.2481],[-1.17131,-.23122],[-1.16456,-.2211],[-1.16456,-.21435],[-1.15781,-.20422],[-1.15781,-.19747],[-1.12405,-.11983],[-1.12068,-.10295],[-1.11392,-.09283],[-1.11392,-.08608],[-1.10717,-.07595],[-1.10717,-.0692],[-1.10042,-.05907],[-1.10042,-.05232],[-1.07342,.00844],[-1.07004,.02532],[-1.06329,.03544],[-1.06329,.04219],[-1.05654,.05232],[-1.05654,.05907],[-1.04979,.0692],[-1.04979,.07595],[-1.02954,.11983],[-1.02616,.13671],[-1.01941,.14684],[-1.01941,.15359],[-.99578,.20759],[-.99241,.20422],[-.99241,-.427],[-.82025,-.427],[-.82025,.20759],[-1.16456,.20759],[-1.17468,.17722],[-1.19831,.12658],[-1.19831,.11983],[-1.22194,.0692],[-1.22194,.06245],[-1.22869,.05232],[-1.22869,.04557],[-1.23882,.02869],[-1.25232,-.01181],[-1.26245,-.02869],[-1.26245,-.03544],[-1.2692,-.04557],[-1.2827,-.08608],[-1.29283,-.10295],[-1.30633,-.14346],[-1.31646,-.16034],[-1.31646,-.16709],[-1.32321,-.17722],[-1.33671,-.21772],[-1.34684,-.2346],[-1.36034,-.27511],[-1.37046,-.29198],[-1.37046,-.29873],[-1.37722,-.30886],[-1.39072,-.34937],[-1.40084,-.36624],[-1.41435,-.40675],[-1.42447,-.42363],[-1.42785,-.42025],[-1.42785,.20759]],holes:[]},{outline:[[1.15105,.20084],[1.08692,.17384],[1.03291,.13671],[.98565,.08608],[.94852,.01857],[.94177,-.00169],[.94177,-.01181],[.9384,-.01519],[.9384,-.02532],[.93502,-.02869],[.93165,-.07257],[.92827,-.07595],[.92827,-.14346],[.93165,-.14684],[.93502,-.19072],[.9384,-.19409],[.9384,-.20422],[.94177,-.20759],[.94177,-.21772],[.94852,-.23797],[.98565,-.30549],[1.03291,-.35612],[1.07004,-.38312],[1.1308,-.4135],[1.15105,-.42025],[1.16118,-.42025],[1.16456,-.42363],[1.17468,-.42363],[1.17806,-.427],[1.21519,-.43038],[1.21857,-.43376],[1.30633,-.43376],[1.3097,-.43038],[1.32996,-.43038],[1.33333,-.427],[1.34684,-.427],[1.35021,-.42363],[1.36034,-.42363],[1.36371,-.42025],[1.37384,-.42025],[1.39409,-.4135],[1.45485,-.38312],[1.49198,-.35612],[1.53924,-.30549],[1.57637,-.23797],[1.58312,-.21772],[1.58312,-.20759],[1.5865,-.20422],[1.5865,-.19409],[1.58987,-.19072],[1.59325,-.14684],[1.59662,-.14346],[1.59662,-.07595],[1.59325,-.07257],[1.59325,-.04557],[1.58987,-.04219],[1.58987,-.02869],[1.5865,-.02532],[1.5865,-.01519],[1.58312,-.01181],[1.58312,-.00169],[1.57637,.01857],[1.56624,.03544],[1.56287,.04895],[1.52911,.09958],[1.47511,.15021],[1.41097,.18734],[1.40422,.18734],[1.37384,.20084],[1.36371,.20084],[1.34684,.20759],[1.33333,.20759],[1.32996,.21097],[1.3097,.21097],[1.30633,.21435],[1.21857,.21435],[1.21519,.21097],[1.19494,.21097],[1.19156,.20759],[1.17806,.20759],[1.17468,.20422]],holes:[[[1.19494,.05232],[1.21519,.05907],[1.22869,.05907],[1.23207,.06245],[1.29283,.06245],[1.2962,.05907],[1.3097,.05907],[1.32996,.05232],[1.36709,.03207],[1.39747,.00169],[1.4211,-.04219],[1.4211,-.05232],[1.42785,-.06582],[1.42785,-.08608],[1.43122,-.08945],[1.43122,-.12996],[1.42785,-.13333],[1.42785,-.15021],[1.42447,-.15359],[1.42447,-.16371],[1.41772,-.18397],[1.39409,-.22447],[1.35696,-.25823],[1.32996,-.27173],[1.3097,-.27511],[1.30633,-.27848],[1.29283,-.27848],[1.28945,-.28186],[1.23544,-.28186],[1.23207,-.27848],[1.21857,-.27848],[1.21519,-.27511],[1.19494,-.27173],[1.15443,-.2481],[1.12068,-.21097],[1.10717,-.18397],[1.10042,-.16371],[1.10042,-.15359],[1.09705,-.15021],[1.09705,-.13333],[1.09367,-.12996],[1.09367,-.08945],[1.09705,-.08608],[1.09705,-.0692],[1.10042,-.06582],[1.10042,-.0557],[1.10717,-.03544],[1.12743,.00169],[1.15781,.03207]]]},{outline:[[-.92827,.43713],[-.96203,.42025],[-.98228,.39662],[-.99241,.36962],[-.99241,.33586],[-.9789,.30549],[-.95865,.28523],[-.92827,.27173],[-.88439,.27173],[-.85063,.28861],[-.83038,.31224],[-.82025,.34262],[-.82363,.37975],[-.84051,.41013],[-.86076,.427],[-.88776,.43713]],holes:[]}]});function wc(i,e){if(e===Qu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===fs||e===Wo){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===fs)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Ad=Ct(()=>{Sn()});function Qg(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function n3(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new ot({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Qt})),i.DefaultMaterial}function Ui(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Wn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function i3(i,e,t){let n=!1,r=!1,s=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(r){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(s){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=u),s&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function r3(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function s3(i){let e,t=i.extensions&&i.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Tc(t.attributes):e=i.indices+":"+Tc(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+Tc(i.targets[n]);return e}function Tc(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Jc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function o3(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function l3(i,e,t){let n=e.attributes,r=new tn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(r.set(new T(l[0],l[1],l[2]),new T(c[0],c[1],c[2])),a.normalized){let h=Jc(Pr[a.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new T,l=new T;for(let c=0,h=s.length;c<h;c++){let u=s[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],p=d.min,g=d.max;if(p!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),d.normalized){let x=Jc(Pr[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new Wt;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function bd(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Kc[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return Je.workingColorSpace!==Lt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Je.workingColorSpace}" not supported.`),Wn(i,e),l3(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?i3(i,e.targets,t):i})}var Yo,Ke,Ec,Rc,Cc,Ic,Pc,zc,Lc,Dc,Nc,Bc,Uc,Oc,kc,Fc,Hc,Vc,Gc,$c,wd,xs,yd,qc,Wc,Xc,jc,Qo,e3,Zc,on,Pr,vd,_d,Mc,Kc,mi,t3,Sc,a3,Yc,Md=Ct(()=>{Sn();Ad();Yo=class extends qn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Ic(t)}),this.register(function(t){return new Pc(t)}),this.register(function(t){return new Fc(t)}),this.register(function(t){return new Hc(t)}),this.register(function(t){return new Vc(t)}),this.register(function(t){return new Lc(t)}),this.register(function(t){return new Dc(t)}),this.register(function(t){return new Nc(t)}),this.register(function(t){return new Bc(t)}),this.register(function(t){return new Cc(t)}),this.register(function(t){return new Uc(t)}),this.register(function(t){return new zc(t)}),this.register(function(t){return new kc(t)}),this.register(function(t){return new Oc(t)}),this.register(function(t){return new Ec(t)}),this.register(function(t){return new Gc(t)}),this.register(function(t){return new $c(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=fi.extractUrlBase(e);o=fi.resolveURL(c,this.path)}else o=fi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){r?r(c):console.error(c),s.manager.itemError(e),s.manager.itemEnd(e)},l=new us(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{s.parse(c,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},l=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===wd){try{o[Ke.KHR_BINARY_GLTF]=new qc(e)}catch(u){r&&r(u);return}s=JSON.parse(o[Ke.KHR_BINARY_GLTF].content)}else s=JSON.parse(l.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Yc(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],d=s.extensionsRequired||[];switch(u){case Ke.KHR_MATERIALS_UNLIT:o[u]=new Rc;break;case Ke.KHR_DRACO_MESH_COMPRESSION:o[u]=new Wc(s,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:o[u]=new Xc;break;case Ke.KHR_MESH_QUANTIZATION:o[u]=new jc;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Ec=class{constructor(e){this.parser=e,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,l=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],c,h=new Ue(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],Lt);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new pi(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new di(h),c.distance=u;break;case"spot":c=new Go(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Wn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),r=Promise.resolve(c),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},Rc=class{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return mt}extendParams(e,t,n){let r=[];e.color=new Ue(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Lt),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,xt))}return Promise.all(r)}},Cc=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},Ic=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new he(a,a)}return Promise.all(s)}},Pc=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},zc=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Lc=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Lt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,xt)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Dc=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Nc=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(a[0],a[1],a[2],Lt),Promise.all(s)}},Bc=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Uc=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(a[0],a[1],a[2],Lt),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,xt)),Promise.all(s)}},Oc=class{constructor(e){this.parser=e,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},kc=class{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Xt}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Fc=class{constructor(e){this.parser=e,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Hc=class{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Vc=class{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Gc=class{constructor(e){this.name=Ke.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let l=r.byteOffset||0,c=r.byteLength||0,h=r.count,u=r.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,r.mode,r.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(p),h,u,d,r.mode,r.filter),p})})}else return null}},$c=class{constructor(e){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let c of r.primitives)if(c.mode!==on.TRIANGLES&&c.mode!==on.TRIANGLE_STRIP&&c.mode!==on.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,p=[];for(let g of u){let x=new Fe,m=new T,f=new en,M=new T(1,1,1),_=new wo(g.geometry,g.material,d);for(let A=0;A<d;A++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,A),l.ROTATION&&f.fromBufferAttribute(l.ROTATION,A),l.SCALE&&M.fromBufferAttribute(l.SCALE,A),_.setMatrixAt(A,x.compose(m,f,M));for(let A in l)if(A==="_COLOR_0"){let L=l[A];_.instanceColor=new Pi(L.array,L.itemSize,L.normalized)}else A!=="TRANSLATION"&&A!=="ROTATION"&&A!=="SCALE"&&g.geometry.setAttribute(A,l[A]);dt.prototype.copy.call(_,g),this.parser.assignFinalMaterial(_),p.push(_)}return h.isGroup?(h.clear(),h.add(...p),h):p[0]}))}},wd="glTF",xs=12,yd={JSON:1313821514,BIN:5130562},qc=class{constructor(e){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,xs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==wd)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-xs,s=new DataView(e,xs),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let l=s.getUint32(o,!0);if(o+=4,l===yd.JSON){let c=new Uint8Array(e,xs+o,a);this.content=n.decode(c)}else if(l===yd.BIN){let c=xs+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Wc=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Kc[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Kc[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],p=Pr[d.componentType];c[u]=p.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,d){r.decodeDracoFile(h,function(p){for(let g in p.attributes){let x=p.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}u(p)},a,c,Lt,d)})})}},Xc=class{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},jc=class{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}},Qo=class extends ci{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=r-t,u=(n-t)/h,d=u*u,p=d*u,g=e*c,x=g-c,m=-2*p+3*d,f=p-d,M=1-m,_=f-d+u;for(let A=0;A!==a;A++){let L=o[x+A+a],E=o[x+A+l]*h,I=o[g+A+a],P=o[g+A]*h;s[A]=M*L+_*E+m*I+f*P}return s}},e3=new en,Zc=class extends Qo{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return e3.fromArray(s).normalize().toArray(s),s}},on={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Pr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vd={9728:zt,9729:Ft,9984:hc,9985:qr,9986:tr,9987:yn},_d={33071:Un,33648:Jr,10497:Ci},Mc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Kc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},mi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},t3={CUBICSPLINE:void 0,LINEAR:mr,STEP:fr},Sc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};a3=new Fe,Yc=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Qg,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);r=n&&l?parseInt(l[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new Ho(this.options.manager):this.textureLoader=new $o(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new us(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Ui(s,a,r),Wn(a,r),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())s(h,a.children[c])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(fi.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=Mc[r.type],a=Pr[r.componentType],l=r.normalized===!0,c=new a(r.count*o);return Promise.resolve(new vt(c,o,l))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],l=Mc[r.type],c=Pr[r.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=r.byteOffset||0,p=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,g=r.normalized===!0,x,m;if(p&&p!==u){let f=Math.floor(d/p),M="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+f+":"+r.count,_=t.cache.get(M);_||(x=new c(a,f*p,r.count*p/h),_=new ts(x,p/h),t.cache.add(M,_)),m=new ns(_,l,d%p/h,g)}else a===null?x=new c(r.count*l):x=new c(a,d,r.count*l),m=new vt(x,l,g);if(r.sparse!==void 0){let f=Mc.SCALAR,M=Pr[r.sparse.indices.componentType],_=r.sparse.indices.byteOffset||0,A=r.sparse.values.byteOffset||0,L=new M(o[1],_,r.sparse.count*f),E=new c(o[2],A,r.sparse.count*l);a!==null&&(m=new vt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let I=0,P=L.length;I<P;I++){let b=L[I];if(m.setX(b,E[I*l]),l>=2&&m.setY(b,E[I*l+1]),l>=3&&m.setZ(b,E[I*l+2]),l>=4&&m.setW(b,E[I*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(s.samplers||{})[o.sampler]||{};return h.magFilter=vd[d.magFilter]||Ft,h.minFilter=vd[d.minFilter]||yn,h.wrapS=_d[d.wrapS]||Ci,h.wrapT=_d[d.wrapT]||Ci,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==zt&&h.minFilter!==Ft,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=r.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(u){c=!0;let d=new Blob([u],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(l).then(function(u){return new Promise(function(d,p){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new Tt(x);m.needsUpdate=!0,d(m)}),t.load(fi.resolveURL(u,s.path),g,void 0,p)})}).then(function(u){return c===!0&&a.revokeObjectURL(l),Wn(u,o),u.userData.mimeType=o.mimeType||o3(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[Ke.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=s.associations.get(o);o=s.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,l)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new rs,Ht.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new bn,Ht.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),s&&(l.vertexColors=!0),o&&(l.flatShading=!0),r&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return ot}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},l=s.extensions||{},c=[];if(l[Ke.KHR_MATERIALS_UNLIT]){let u=r[Ke.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Lt),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,xt)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Kt);let h=s.alphaMode||Sc.OPAQUE;if(h===Sc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===Sc.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==mt&&(c.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new he(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==mt&&(c.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==mt){let u=s.emissiveFactor;a.emissive=new Ue().setRGB(u[0],u[1],u[2],Lt)}return s.emissiveTexture!==void 0&&o!==mt&&c.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,xt)),Promise.all(c).then(function(){let u=new o(a);return s.name&&(u.name=s.name),Wn(u,s),t.associations.set(u,{materials:e}),s.extensions&&Ui(r,u,s),u})}createUniqueName(e){let t=lt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return bd(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=s3(c),u=r[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?d=s(c):d=bd(new ft,c,t),r[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?n3(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let p=0,g=h.length;p<g;p++){let x=h[p],m=o[p],f,M=c[p];if(m.mode===on.TRIANGLES||m.mode===on.TRIANGLE_STRIP||m.mode===on.TRIANGLE_FAN||m.mode===void 0)f=s.isSkinnedMesh===!0?new vo(x,M):new Ie(x,M),f.isSkinnedMesh===!0&&f.normalizeSkinWeights(),m.mode===on.TRIANGLE_STRIP?f.geometry=wc(f.geometry,Wo):m.mode===on.TRIANGLE_FAN&&(f.geometry=wc(f.geometry,fs));else if(m.mode===on.LINES)f=new wn(x,M);else if(m.mode===on.LINE_STRIP)f=new wr(x,M);else if(m.mode===on.LINE_LOOP)f=new To(x,M);else if(m.mode===on.POINTS)f=new Eo(x,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(f.geometry.morphAttributes).length>0&&r3(f,s),f.name=t.createUniqueName(s.name||"mesh_"+e),Wn(f,s),m.extensions&&Ui(r,f,m),t.assignFinalMaterial(f),u.push(f)}for(let p=0,g=u.length;p<g;p++)t.associations.set(u[p],{meshes:e,primitives:p});if(u.length===1)return s.extensions&&Ui(r,u[0],s),u[0];let d=new yt;s.extensions&&Ui(r,d,s),t.associations.set(d,{meshes:e});for(let p=0,g=u.length;p<g;p++)d.add(u[p]);return d})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new At(Ot.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new vr(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Wn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new Fe;s!==null&&d.fromArray(s.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new bo(a,l)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=r.channels.length;u<d;u++){let p=r.channels[u],g=r.samplers[p.sampler],x=p.target,m=x.node,f=r.parameters!==void 0?r.parameters[g.input]:g.input,M=r.parameters!==void 0?r.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",f)),l.push(this.getDependency("accessor",M)),c.push(g),h.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],p=u[1],g=u[2],x=u[3],m=u[4],f=[];for(let M=0,_=d.length;M<_;M++){let A=d[M],L=p[M],E=g[M],I=x[M],P=m[M];if(A===void 0)continue;A.updateMatrix&&A.updateMatrix();let b=n._createAnimationTracks(A,L,E,I,P);if(b)for(let v=0;v<b.length;v++)f.push(b[v])}return new Fo(s,void 0,f)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=r.weights.length;l<c;l++)a.morphTargetInfluences[l]=r.weights[l]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(p){p.isSkinnedMesh&&p.bind(d,a3)});for(let p=0,g=u.length;p<g;p++)h.add(u[p]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],l=r._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(c){return r._getNodeRef(r.cameraCache,s.camera,c)})),r._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(s.isBone===!0?h=new is:c.length>1?h=new yt:c.length===1?h=c[0]:h=new dt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(s.name&&(h.userData.name=s.name,h.name=o),Wn(h,s),s.extensions&&Ui(n,h,s),s.matrix!==void 0){let u=new Fe;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return r.associations.has(h)||r.associations.set(h,{}),r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new yt;n.name&&(s.name=r.createUniqueName(n.name)),Wn(s,n),n.extensions&&Ui(t,s,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(r.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++)s.add(l[h]);let c=h=>{let u=new Map;for(let[d,p]of r.associations)(d instanceof Ht||d instanceof Tt)&&u.set(d,p);return h.traverse(d=>{let p=r.associations.get(d);p!=null&&u.set(d,p)}),u};return r.associations=c(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,l=[];mi[s.path]===mi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(mi[s.path]){case mi.weights:c=Vn;break;case mi.rotation:c=Gn;break;case mi.position:case mi.scale:c=$n;break;default:switch(n.itemSize){case 1:c=Vn;break;case 2:case 3:default:c=$n;break}break}let h=r.interpolation!==void 0?t3[r.interpolation]:mr,u=this._getArrayFromAccessor(n);for(let d=0,p=l.length;d<p;d++){let g=new c(l[d]+"."+mi[s.path],t.array,u,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Jc(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof Gn?Zc:Qo;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var Td,Sd=Ct(()=>{Td="./hand-pointing-v1-TFH47I3R.glb"});var Rd,Ed=Ct(()=>{Rd="./hand-wire-v1-YCUCXBNS.glb"});function u3(i,e,t,n){let r=i.computeFrenetFrames(e,!1),s=[],o=[],a=[],l=[],c=8;for(let u=0;u<=e;u++){let d=u/e,p=i.getPointAt(d),g=Ot.lerp(t,n,d*d*(3-2*d));for(let x=0;x<=c;x++){let m=x/c*Math.PI*2,f=r.normals[u].clone().multiplyScalar(Math.cos(m)).addScaledVector(r.binormals[u],Math.sin(m)),M=p.clone().addScaledVector(f,g);if(s.push(M.x,M.y,M.z),o.push(f.x,f.y,f.z),a.push(d,x/c),u>0&&x>0){let _=(u-1)*(c+1)+x-1,A=u*(c+1)+x-1,L=u*(c+1)+x,E=(u-1)*(c+1)+x;l.push(_,E,A,A,E,L)}}}let h=new ft;return h.setAttribute("position",new Ye(s,3)),h.setAttribute("normal",new Ye(o,3)),h.setAttribute("uv",new Ye(a,2)),h.setIndex(l),h}function Cd(i){let e=new yt,t=new ot({color:13015968,emissive:3478299,emissiveIntensity:.025,roughness:.7,transparent:!0,opacity:.45,depthWrite:!1}),n=new ot({color:9614023,emissive:1059900,emissiveIntensity:.025,roughness:.65,transparent:!0,opacity:.62,depthWrite:!1}),r=t.clone();r.opacity=.15,r.emissiveIntensity=.012;for(let s of i.paths){let o=new zi(s.points.map(c=>new T().fromArray(c)),!1,"centripetal"),a=s.kind==="vein"?n:s.layer==="deep"?r:t,l=new Ie(u3(o,Math.max(48,Math.min(140,s.points.length*2)),s.r0,s.r1),a);l.name=s.name,l.renderOrder=s.kind==="vein"?2:1,e.add(l)}return{group:e,arterial:t,venous:n,deep:r}}var Id=Ct(()=>{Sn()});var zd,Pd=Ct(()=>{zd={illustration:!0,description:"Selected major palmar arterial and dorsal venous routes, fitted to a generic posed hand. Not patient-specific anatomy.",sources:["https://anatomy.ttuhscep.edu/musculoskeletal_system/hand_tables.html","https://medicine.uams.edu/neuroscience/education/medical-school-courses/human-structure-module/anatomy-tables/vein-tables/selected-veins-of-the-upper-limb/"],nodes:{"radial-in":[-.4,-1.2842479795678643,8.18],"ulnar-in":[1.8,-1.6186690690255932,8.18],"superficial-ulnar":[2.62,-1.0798118049037444,7.12],"superficial-radial":[-.43,-1.3617511804173752,6.78],"deep-radial":[-.56,-1.1254077086711516,7.6],"deep-ulnar":[2.25,-.8060677171349253,7.55],"radial-superficial-origin":[-.6218866808776514,-1.3178879988426233,7.930726605384599],"ulnar-deep-origin":[2.3985536383041413,-1.395302651572013,7.70529696853267],"web-0":[.7021983215749739,-.18549664507440883,4.8937586203932915],"common-origin-0":[.5287535315417797,-.9806445780749493,6.253505207440591],"web-1":[1.880220282646205,.06295371172455942,5.494991988718133],"common-origin-1":[1.570729290086771,-.8405680460059785,6.269656567437486],"web-2":[2.893521753064967,-.21062469206184325,6.228245094150577],"common-origin-2":[2.4911360284759154,-.9189832966712987,6.7261032004450545],"thumb-fork":[-1.5641453781498942,-1.57533022576435,6.9546633970768825],"dorsal-radial":[-.55,-.6158779687635965,7.55],"dorsal-ulnar":[2.5,-.533694986102422,7.65],"index-venous-drain":[-.08537601574137038,-.4298619160251151,7.2846819765574695],"middle-venous-drain":[.6564858680222159,-.2923627253209502,7.138053505682589],"ring-venous-drain":[1.5239724341064187,-.2685714441507744,7.1848534282936445],"pinky-venous-drain":[2.2643685271261353,-.4057555339647725,7.450820123742458]},paths:[{id:"ulnar",name:"Ulnar artery",kind:"artery",layer:"superficial",from:"ulnar-in",to:"superficial-ulnar",parent:null,parentAt:null,r0:.047,r1:.039,points:[[1.8,-1.6186691,8.18],[1.8128095,-1.6162826,8.1723127],[1.8256028,-1.6138028,8.1646259],[1.8383772,-1.6112329,8.1569329],[1.8511299,-1.6085758,8.1492279],[1.8638495,-1.605836,8.141511],[1.876543,-1.6030138,8.1337716],[1.8892028,-1.6001123,8.1260086],[1.901827,-1.5971333,8.1182178],[1.9144145,-1.5940783,8.110395],[1.9269612,-1.590949,8.102538],[1.9394658,-1.5877468,8.0946431],[1.9519276,-1.5844723,8.0867067],[1.9643398,-1.5811279,8.078729],[1.9767066,-1.5777131,8.0707037],[1.9890211,-1.5742298,8.0626313],[2.0012824,-1.5706787,8.054509],[2.013491,-1.5670598,8.0463331],[2.0256426,-1.5633744,8.038103],[2.0377336,-1.5596236,8.0298179],[2.0497653,-1.5558069,8.0214737],[2.0617353,-1.551925,8.013069],[2.0736404,-1.5479786,8.0046029],[2.085477,-1.5439687,7.9960749],[2.0972456,-1.5398948,7.9874817],[2.1089439,-1.5357575,7.9788221],[2.1205697,-1.531557,7.9700946],[2.1321208,-1.5272936,7.9612979],[2.143594,-1.5229681,7.9524316],[2.1549873,-1.5185806,7.9434945],[2.1662993,-1.5141312,7.9344845],[2.1775279,-1.50962,7.9254006],[2.1886706,-1.5050474,7.9162419],[2.1997252,-1.5004135,7.9070072],[2.2106893,-1.4957187,7.8976956],[2.2215607,-1.4909631,7.8883063],[2.2323368,-1.486147,7.8788384],[2.2430153,-1.4812707,7.8692911],[2.2535938,-1.4763344,7.8596636],[2.2640698,-1.4713384,7.8499553],[2.2744408,-1.4662828,7.8401654],[2.2847044,-1.4611681,7.8302935],[2.294858,-1.4559945,7.8203389],[2.3048991,-1.4507624,7.8103013],[2.3148251,-1.4454719,7.8001801],[2.3246335,-1.4401236,7.7899751],[2.3343217,-1.4347178,7.779686],[2.343887,-1.4292548,7.7693125],[2.3533269,-1.4237351,7.7588545],[2.3626388,-1.4181591,7.748312],[2.37182,-1.4125274,7.7376849],[2.380868,-1.4068404,7.7269732],[2.38978,-1.4010986,7.7161772],[2.3985536,-1.3953027,7.705297],[2.4071862,-1.3894531,7.6943329],[2.4156752,-1.3835507,7.6832853],[2.424018,-1.3775959,7.6721546],[2.4322122,-1.3715896,7.6609414],[2.4402552,-1.3655325,7.6496461],[2.4481447,-1.3594253,7.6382697],[2.4558782,-1.3532688,7.6268126],[2.4634527,-1.3470646,7.6152771],[2.4708665,-1.340813,7.603663],[2.4781174,-1.3345149,7.5919714],[2.4852033,-1.3281711,7.5802031],[2.4921222,-1.3217828,7.5683593],[2.4988719,-1.3153509,7.5564414],[2.5054506,-1.3088764,7.5444504],[2.5118557,-1.3023613,7.5323893],[2.5180856,-1.2958064,7.5202591],[2.5241393,-1.2892124,7.5080604],[2.530015,-1.2825804,7.4957946],[2.5357115,-1.2759116,7.4834635],[2.541227,-1.2692075,7.4710693],[2.5465594,-1.2624708,7.458616],[2.5517088,-1.255701,7.4461027],[2.5566741,-1.2488995,7.433531],[2.5614546,-1.2420674,7.4209027],[2.5660482,-1.2352079,7.4082233],[2.570455,-1.2283214,7.3954927],[2.574675,-1.2214083,7.3827113],[2.5787079,-1.2144698,7.369881],[2.5825517,-1.2075104,7.3570094],[2.5862077,-1.2005286,7.3440938],[2.5896761,-1.1935255,7.3311352],[2.5929561,-1.1865041,7.3181392],[2.5960479,-1.1794661,7.3051085],[2.5989529,-1.1724104,7.2920406],[2.6016706,-1.1653401,7.278941],[2.6042013,-1.1582578,7.265814],[2.6065469,-1.1511613,7.2526553],[2.608707,-1.1440553,7.2394732],[2.6106829,-1.13694,7.226268],[2.6124763,-1.1298137,7.2130363],[2.6140867,-1.1226844,7.1997923],[2.6155168,-1.1155466,7.1865259],[2.616767,-1.1084048,7.173245],[2.6178389,-1.1012601,7.1599516],[2.6187342,-1.0941108,7.1466424],[2.6194538,-1.0869636,7.1333293],[2.62,-1.0798118,7.12]]},{id:"radial",name:"Radial artery",kind:"artery",layer:"deep",from:"radial-in",to:"deep-radial",parent:null,parentAt:null,r0:.044,r1:.035,points:[[-.4,-1.284248,8.18],[-.4054638,-1.2872504,8.1756049],[-.4109353,-1.2901549,8.1711547],[-.4164128,-1.2929612,8.1666494],[-.4218944,-1.2956689,8.1620894],[-.4273781,-1.2982775,8.1574749],[-.4328619,-1.3007867,8.152806],[-.4383446,-1.3031964,8.1480824],[-.4438236,-1.305506,8.1433049],[-.4492968,-1.3077152,8.1384736],[-.454762,-1.3098235,8.1335888],[-.4602174,-1.3118307,8.1286507],[-.4656606,-1.3137365,8.1236596],[-.4710896,-1.3155407,8.1186156],[-.4765023,-1.3172428,8.1135188],[-.4818964,-1.3188426,8.1083696],[-.4872698,-1.32034,8.1031678],[-.4926202,-1.3217345,8.0979137],[-.4979452,-1.3230259,8.0926077],[-.5032423,-1.3242139,8.08725],[-.5085092,-1.3252983,8.0818407],[-.5137432,-1.3262786,8.07638],[-.518942,-1.3271547,8.0708682],[-.5241029,-1.3279262,8.0653055],[-.5292233,-1.328593,8.059692],[-.5343005,-1.3291546,8.054028],[-.5393317,-1.3296108,8.0483137],[-.5443141,-1.3299613,8.0425494],[-.5492447,-1.3302058,8.0367353],[-.5541205,-1.330344,8.0308718],[-.5589385,-1.3303757,8.0249591],[-.5636954,-1.3303004,8.0189977],[-.5683881,-1.330118,8.0129879],[-.5730132,-1.3298281,8.0069301],[-.5775671,-1.3294305,8.0008248],[-.5820465,-1.3289249,7.9946726],[-.5864478,-1.328311,7.9884737],[-.5907672,-1.3275886,7.9822289],[-.5950008,-1.3267576,7.975939],[-.5991446,-1.3258176,7.9696048],[-.6031945,-1.3247687,7.9632273],[-.6071463,-1.3236108,7.9568074],[-.6109959,-1.3223437,7.9503462],[-.6147387,-1.3209675,7.9438449],[-.6183703,-1.3194822,7.9373048],[-.6218867,-1.317888,7.9307266],[-.6252826,-1.3161851,7.9241127],[-.6285535,-1.314374,7.9174647],[-.6316945,-1.3124551,7.9107846],[-.6347009,-1.310429,7.9040745],[-.6375678,-1.3082963,7.8973364],[-.6402906,-1.3060577,7.8905723],[-.6428641,-1.3037146,7.8837855],[-.6452835,-1.301268,7.8769788],[-.6475442,-1.2987193,7.8701551],[-.6496416,-1.2960701,7.8633174],[-.651571,-1.293322,7.8564691],[-.6533281,-1.2904772,7.8496141],[-.6549087,-1.2875378,7.842756],[-.6563088,-1.2845062,7.8358988],[-.6575247,-1.2813851,7.8290467],[-.6585531,-1.2781775,7.8222039],[-.659391,-1.2748863,7.8153748],[-.6600356,-1.2715148,7.8085637],[-.6604846,-1.2680667,7.8017753],[-.6607363,-1.2645459,7.7950146],[-.6607893,-1.2609559,7.7882858],[-.6606426,-1.2573007,7.7815932],[-.6602958,-1.2535846,7.7749415],[-.6597489,-1.2498117,7.7683349],[-.6590028,-1.2459871,7.7617791],[-.6580582,-1.2421146,7.7552771],[-.6569167,-1.2381986,7.7488328],[-.6555803,-1.2342435,7.74245],[-.6540513,-1.2302536,7.7361321],[-.6523327,-1.2262333,7.7298825],[-.6504274,-1.2221869,7.7237043],[-.6483391,-1.2181184,7.7176001],[-.6460716,-1.2140319,7.7115724],[-.6436289,-1.2099313,7.7056234],[-.6410154,-1.2058202,7.699755],[-.6382355,-1.2017021,7.6939687],[-.6352938,-1.1975803,7.6882657],[-.6321951,-1.1934579,7.682647],[-.6289439,-1.1893377,7.6771133],[-.6255452,-1.1852225,7.671665],[-.6220035,-1.1811145,7.6663021],[-.6183235,-1.177016,7.6610246],[-.6145106,-1.1729299,7.6558332],[-.6105708,-1.1688593,7.6507293],[-.6065067,-1.164804,7.6457096],[-.6023225,-1.1607652,7.6407731],[-.5980227,-1.1567447,7.6359196],[-.5936157,-1.1527474,7.6311524],[-.5891009,-1.1487701,7.6264653],[-.5844816,-1.1448134,7.6218568],[-.579769,-1.1408842,7.6173328],[-.5749594,-1.1369771,7.6128849],[-.5700587,-1.1330946,7.6085139],[-.5650735,-1.1292399,7.6042215],[-.56,-1.1254077,7.6]]},{id:"superficial-arch",name:"Superficial palmar arch",kind:"artery",layer:"superficial",from:"superficial-ulnar",to:"superficial-radial",parent:null,parentAt:null,r0:.037,r1:.03,points:[[2.62,-1.0798118,7.12],[2.6200294,-1.0642092,7.0856286],[2.6182212,-1.0488363,7.0512008],[2.6144973,-1.0337446,7.0168057],[2.6087939,-1.0189879,6.9825424],[2.6010651,-1.0046213,6.9485176],[2.5912855,-.9906976,6.9148401],[2.5794492,-.9772642,6.8816119],[2.565586,-.9643767,6.8489644],[2.5497435,-.9520755,6.8170009],[2.5319908,-.9403931,6.7858142],[2.5124205,-.9293572,6.755493],[2.491136,-.9189833,6.7261032],[2.4682574,-.9092818,6.6977041],[2.4439025,-.9002511,6.6703282],[2.4181905,-.8918835,6.6439949],[2.3912453,-.8841679,6.6187173],[2.3631878,-.8770884,6.5944974],[2.3341176,-.8706222,6.5713155],[2.3041359,-.864747,6.5491534],[2.2733359,-.8594395,6.5279879],[2.2418028,-.8546754,6.5077917],[2.2096229,-.8504316,6.4885404],[2.1768551,-.846683,6.4701963],[2.1435611,-.8434063,6.4527273],[2.1097961,-.8405795,6.4361016],[2.0756095,-.8381817,6.4202882],[2.0410451,-.836193,6.4052566],[2.0061421,-.8345947,6.3909777],[1.9709352,-.8333693,6.3774236],[1.9354554,-.8325005,6.3645677],[1.8997367,-.8319733,6.3523872],[1.8638024,-.8317733,6.3408576],[1.8276709,-.8318875,6.3299557],[1.7913621,-.8323036,6.3196606],[1.7548937,-.8330105,6.3099532],[1.7182822,-.8339978,6.3008154],[1.681544,-.8352559,6.2922313],[1.6447047,-.8367754,6.2841877],[1.6077626,-.8385486,6.2766671],[1.5707293,-.840568,6.2696566],[1.5336155,-.8428268,6.263144],[1.4964406,-.8453178,6.2571198],[1.4592084,-.8480356,6.2515727],[1.4219226,-.850975,6.2464928],[1.3845918,-.8541312,6.2418717],[1.347233,-.8574989,6.2377029],[1.3098449,-.8610747,6.2339784],[1.2724332,-.8648551,6.2306919],[1.2350072,-.8688364,6.2278385],[1.1975755,-.8730156,6.2254135],[1.1601388,-.8773904,6.2234124],[1.1227044,-.8819586,6.221832],[1.0852804,-.8867178,6.2206697],[1.0478694,-.8916668,6.2199233],[1.0104781,-.8968041,6.2195912],[.9731116,-.9021286,6.2196728],[.9357745,-.9076397,6.2201678],[.8984742,-.9133368,6.2210766],[.8612165,-.9192195,6.2224003],[.8240019,-.9252888,6.2241408],[.7868421,-.9315441,6.2263004],[.7497444,-.937986,6.228882],[.7127078,-.9446165,6.2318898],[.6757421,-.9514366,6.2353283],[.6388587,-.958447,6.2392024],[.6020657,-.9656492,6.2435178],[.5653574,-.9730483,6.2482832],[.5287535,-.9806446,6.2535052],[.4922649,-.9884405,6.2591921],[.4559015,-.9964393,6.2653534],[.4196652,-1.0046464,6.2720015],[.383568,-1.013066,6.2791483],[.3476296,-1.0217008,6.2868057],[.3118637,-1.0305556,6.294988],[.2762851,-1.0396359,6.3037109],[.2409099,-1.0489477,6.3129918],[.2057543,-1.0584978,6.3228504],[.1708325,-1.068295,6.3333092],[.1361762,-1.0783444,6.3443884],[.1018111,-1.088654,6.3561127],[.067766,-1.0992323,6.3685087],[.0340737,-1.1100885,6.3816055],[7712e-7,-1.1212321,6.3954343],[-.0320988,-1.132673,6.410029],[-.0644879,-1.1444216,6.4254257],[-.0963508,-1.1564922,6.4416683],[-.1276212,-1.1688946,6.4587974],[-.1582216,-1.1816372,6.4768537],[-.1880681,-1.1947293,6.4958817],[-.2170651,-1.2081789,6.5159264],[-.245132,-1.222006,6.5370548],[-.2721197,-1.2362024,6.5592931],[-.2978936,-1.2507699,6.5826849],[-.3223184,-1.265715,6.6072836],[-.3451988,-1.2810106,6.6330895],[-.3663753,-1.2966527,6.660141],[-.3856329,-1.312595,6.6884028],[-.4027844,-1.3288019,6.717854],[-.4176317,-1.3452111,6.7484198],[-.43,-1.3617512,6.78]]},{id:"deep-arch",name:"Deep palmar arch",kind:"artery",layer:"deep",from:"deep-radial",to:"deep-ulnar",parent:null,parentAt:null,r0:.031,r1:.024,points:[[-.56,-1.1254077,7.6],[-.5401514,-1.1123136,7.5798484],[-.5196058,-1.099408,7.5602816],[-.4984037,-1.086696,7.5412959],[-.4765843,-1.0741819,7.5228862],[-.4541851,-1.0618685,7.5050453],[-.431242,-1.049758,7.4877652],[-.4077888,-1.0378517,7.4710364],[-.3838576,-1.0261499,7.4548488],[-.3594785,-1.0146525,7.4391918],[-.3346799,-1.0033589,7.424054],[-.3094881,-.992268,7.409424],[-.283928,-.9813782,7.3952903],[-.2580226,-.9706879,7.3816413],[-.2317933,-.960195,7.3684654],[-.2052601,-.9498974,7.3557511],[-.1784418,-.9397928,7.3434875],[-.1513555,-.929879,7.3316636],[-.1240175,-.9201534,7.3202687],[-.0964427,-.9106138,7.3092928],[-.0686497,-.9012592,7.2987275],[-.0406483,-.8920862,7.2885621],[-.0124494,-.8830922,7.278787],[.0159355,-.8742748,7.2693934],[.0444959,-.865632,7.2603731],[.0732218,-.8571617,7.251718],[.1021017,-.8488627,7.2434213],[.1311247,-.8407336,7.2354763],[.1602874,-.8327713,7.2278748],[.1895819,-.8249743,7.2206104],[.2190009,-.8173411,7.2136771],[.2485353,-.8098708,7.2070696],[.2781772,-.8025625,7.2007827],[.3079247,-.795414,7.1948104],[.3377717,-.7884243,7.1891481],[.3677126,-.7815926,7.1837914],[.3977378,-.7749191,7.1787368],[.4278471,-.7684019,7.1739796],[.4580357,-.7620407,7.1695165],[.4882987,-.755835,7.165344],[.5186298,-.749785,7.1614596],[.5490269,-.7438901,7.1578602],[.5794863,-.7381502,7.1545435],[.6100038,-.7325656,7.1515072],[.6405754,-.7271364,7.1487495],[.6711982,-.721863,7.1462687],[.7018684,-.716746,7.1440636],[.7325823,-.7117861,7.1421329],[.7633384,-.7069839,7.1404759],[.7941323,-.7023404,7.1390919],[.8249603,-.6978569,7.1379808],[.8558187,-.6935349,7.1371425],[.8867079,-.6893752,7.1365772],[.9176228,-.6853799,7.1362855],[.9485589,-.681551,7.1362683],[.9795128,-.6778905,7.1365266],[1.0104841,-.6744004,7.1370619],[1.0414707,-.6710831,7.137876],[1.0724657,-.6679417,7.138971],[1.1034654,-.6649791,7.1403491],[1.1344661,-.6621986,7.1420131],[1.165469,-.6596033,7.1439664],[1.1964695,-.657197,7.1462126],[1.2274601,-.6549842,7.1487553],[1.2584368,-.6529692,7.1515989],[1.2893951,-.6511568,7.1547481],[1.3203306,-.6495523,7.1582082],[1.3512394,-.648161,7.1619851],[1.3821213,-.646989,7.1660858],[1.4129645,-.646043,7.1705165],[1.4437629,-.6453301,7.1752847],[1.4745099,-.6448578,7.1803987],[1.5051983,-.6446345,7.1858673],[1.5358201,-.644669,7.1917002],[1.5663665,-.644971,7.1979078],[1.5968278,-.6455509,7.2045015],[1.6271931,-.64642,7.2114935],[1.6574504,-.6475906,7.2188971],[1.6875858,-.6490759,7.2267266],[1.7175839,-.6508903,7.2349972],[1.7474273,-.6530492,7.2437255],[1.7770989,-.6555699,7.25293],[1.806586,-.6584714,7.2626331],[1.8358531,-.6617729,7.2728523],[1.8648713,-.6654957,7.2836091],[1.8936071,-.6696626,7.2949264],[1.9220434,-.6743018,7.3068371],[1.9501245,-.6794384,7.3193624],[1.9777951,-.6850996,7.332526],[2.0050316,-.691323,7.3463718],[2.0317405,-.6981344,7.3609136],[2.0578765,-.7055747,7.3761949],[2.0833377,-.7136731,7.3922319],[2.1080592,-.7224742,7.4090685],[2.1319161,-.7320059,7.4267136],[2.1548026,-.7423044,7.445191],[2.1765996,-.7534028,7.4645171],[2.1971612,-.7653197,7.4846831],[2.2163456,-.77807,7.5056758],[2.2340066,-.7916567,7.5274648],[2.25,-.8060677,7.55]]},{id:"radial-superficial",name:"Superficial radial contribution",kind:"artery",layer:"deep",from:"radial-superficial-origin",to:"superficial-radial",parent:"radial",parentAt:.45,r0:.021,r1:.021,points:[[-.6218867,-1.317888,7.9307266],[-.6242085,-1.3283777,7.9235593],[-.6264098,-1.3387048,7.9161229],[-.6284872,-1.3488594,7.9084181],[-.6304379,-1.3588313,7.9004465],[-.6322588,-1.3686106,7.8922105],[-.6339477,-1.3781877,7.8837134],[-.6355021,-1.3875532,7.8749592],[-.6369204,-1.3966982,7.8659529],[-.638201,-1.4056143,7.8567],[-.6393429,-1.4142947,7.8472056],[-.6403453,-1.4227306,7.8374786],[-.6412077,-1.4309153,7.8275267],[-.6419304,-1.4388429,7.8173584],[-.6425137,-1.4465085,7.8069823],[-.6429586,-1.4539081,7.7964073],[-.6432662,-1.4610375,7.7856438],[-.6434382,-1.4678941,7.7747016],[-.6434764,-1.4744761,7.7635907],[-.643383,-1.4807822,7.7523213],[-.6431606,-1.4868121,7.7409036],[-.6428118,-1.492566,7.7293475],[-.6423394,-1.4980452,7.7176627],[-.6417466,-1.5032513,7.7058586],[-.6410366,-1.5081859,7.6939458],[-.6402127,-1.512852,7.6819327],[-.6392782,-1.517253,7.6698276],[-.6382365,-1.5213922,7.6576388],[-.637091,-1.5252736,7.6453744],[-.6358454,-1.528901,7.6330423],[-.634503,-1.5322786,7.6206507],[-.6330673,-1.5354113,7.608205],[-.6315414,-1.5383037,7.5957117],[-.6299289,-1.5409605,7.5831769],[-.6282327,-1.5433865,7.5706061],[-.6264562,-1.5455865,7.5580047],[-.6246024,-1.5475654,7.5453777],[-.6226743,-1.549328,7.5327298],[-.6206749,-1.5508789,7.5200657],[-.618607,-1.5522229,7.5073894],[-.6164731,-1.5533647,7.494704],[-.614276,-1.5543088,7.4820131],[-.612018,-1.5550597,7.4693199],[-.6097018,-1.5556216,7.4566273],[-.6073295,-1.5559989,7.4439382],[-.6049035,-1.5561955,7.4312552],[-.6024259,-1.5562156,7.4185806],[-.5998988,-1.5560629,7.4059166],[-.5973242,-1.5557411,7.3932654],[-.594704,-1.5552539,7.3806287],[-.5920401,-1.5546047,7.3680085],[-.5893341,-1.5537969,7.3554063],[-.5865879,-1.5528337,7.3428237],[-.583803,-1.5517182,7.3302621],[-.5809811,-1.5504534,7.3177234],[-.5781238,-1.5490422,7.3052086],[-.5752323,-1.5474872,7.2927187],[-.5723081,-1.5457912,7.2802547],[-.5693526,-1.5439566,7.2678176],[-.566367,-1.5419857,7.2554085],[-.5633525,-1.5398811,7.2430283],[-.5603105,-1.5376447,7.2306778],[-.557242,-1.5352787,7.218358],[-.5541482,-1.5327851,7.2060696],[-.5510302,-1.5301659,7.1938136],[-.5478893,-1.5274229,7.1815912],[-.5447262,-1.5245578,7.1694025],[-.5415419,-1.5215722,7.1572481],[-.5383374,-1.5184675,7.1451288],[-.5351137,-1.5152454,7.1330451],[-.5318716,-1.5119071,7.1209979],[-.5286121,-1.5084541,7.1089877],[-.5253362,-1.5048875,7.0970157],[-.5220445,-1.5012086,7.085082],[-.5187379,-1.4974182,7.0731873],[-.5154172,-1.4935176,7.0613322],[-.5120831,-1.4895075,7.0495173],[-.5087366,-1.4853889,7.0377433],[-.5053783,-1.4811626,7.026011],[-.5020091,-1.4768293,7.014321],[-.4986296,-1.4723897,7.0026739],[-.4952406,-1.4678444,6.9910704],[-.4918428,-1.4631939,6.9795112],[-.4884369,-1.4584387,6.9679971],[-.4850237,-1.4535793,6.9565289],[-.4816039,-1.4486159,6.9451072],[-.4781781,-1.4435489,6.9337327],[-.474747,-1.4383784,6.9224065],[-.4713115,-1.4331048,6.9111294],[-.4678723,-1.427728,6.8999023],[-.4644299,-1.4222483,6.8887262],[-.4609853,-1.4166656,6.8776021],[-.457539,-1.4109796,6.8665306],[-.4540916,-1.4051902,6.8555127],[-.4506442,-1.3992974,6.8445499],[-.4471973,-1.3933009,6.8336434],[-.4437519,-1.3872005,6.8227945],[-.4403086,-1.3809958,6.8120042],[-.4368684,-1.3746863,6.8012742],[-.4334319,-1.3682717,6.7906056],[-.43,-1.3617512,6.78]]},{id:"ulnar-deep",name:"Deep ulnar contribution",kind:"artery",layer:"deep",from:"ulnar-deep-origin",to:"deep-ulnar",parent:"ulnar",parentAt:.53,r0:.022,r1:.022,points:[[2.3985536,-1.3953027,7.705297],[2.3970682,-1.3894108,7.7037441],[2.3955827,-1.3835187,7.7021912],[2.3940972,-1.3776265,7.7006383],[2.3926117,-1.3717341,7.6990853],[2.3911262,-1.3658418,7.6975323],[2.3896406,-1.3599493,7.6959793],[2.388155,-1.3540568,7.6944263],[2.3866694,-1.3481642,7.6928733],[2.3851838,-1.3422715,7.6913203],[2.3836984,-1.3363795,7.6897674],[2.3822129,-1.3304875,7.6882145],[2.3807274,-1.3245954,7.6866616],[2.3792419,-1.3187032,7.6851086],[2.3777564,-1.3128109,7.6835557],[2.3762708,-1.3069184,7.6820027],[2.3747852,-1.3010258,7.6804496],[2.3732996,-1.295133,7.6788966],[2.371814,-1.2892406,7.6773436],[2.3703286,-1.2833486,7.6757907],[2.3688431,-1.2774565,7.6742378],[2.3673576,-1.2715641,7.6726848],[2.365872,-1.2656715,7.6711318],[2.3643863,-1.2597787,7.6695787],[2.3629009,-1.2538866,7.6680258],[2.3614154,-1.2479945,7.6664729],[2.3599298,-1.2421021,7.6649199],[2.3584442,-1.2362096,7.6633669],[2.3569586,-1.2303169,7.6618138],[2.3554732,-1.2244248,7.6602609],[2.3539876,-1.2185326,7.658708],[2.3525021,-1.2126401,7.657155],[2.3510165,-1.2067476,7.655602],[2.349531,-1.2008552,7.654049],[2.3480455,-1.194963,7.6524961],[2.3465599,-1.1890706,7.6509431],[2.3450743,-1.1831782,7.6493901],[2.3435888,-1.1772857,7.6478371],[2.3421033,-1.1713934,7.6462841],[2.3406177,-1.165501,7.6447312],[2.3391322,-1.1596086,7.6431782],[2.3376466,-1.1537163,7.6416252],[2.3361611,-1.1478239,7.6400722],[2.3346755,-1.1419315,7.6385192],[2.33319,-1.1360391,7.6369663],[2.3317045,-1.1301469,7.6354133],[2.3302189,-1.1242544,7.6338603],[2.3287333,-1.1183619,7.6323073],[2.3272478,-1.1124695,7.6307543],[2.3257623,-1.1065773,7.6292014],[2.3242768,-1.1006851,7.6276485],[2.3227912,-1.0947924,7.6260954],[2.3213056,-1.0888999,7.6245424],[2.3198201,-1.0830076,7.6229894],[2.3183346,-1.0771156,7.6214365],[2.3168491,-1.0712232,7.6198836],[2.3153634,-1.0653305,7.6183305],[2.3138779,-1.059438,7.6167775],[2.3123923,-1.0535457,7.6152245],[2.3109069,-1.0476536,7.6136716],[2.3094215,-1.0417617,7.6121188],[2.3079358,-1.0358688,7.6105657],[2.3064502,-1.0299761,7.6090126],[2.3049646,-1.0240836,7.6074596],[2.303479,-1.0181912,7.6059066],[2.3019935,-1.012299,7.6043537],[2.3005081,-1.0064069,7.6028008],[2.2990226,-1.0005149,7.6012479],[2.2975371,-.9946228,7.599695],[2.2960515,-.9887301,7.5981419],[2.2945659,-.9828375,7.5965889],[2.2930803,-.9769449,7.5950359],[2.2915947,-.9710524,7.5934829],[2.2901092,-.96516,7.5919299],[2.2886236,-.9592675,7.5903769],[2.2871381,-.9533752,7.5888239],[2.2856526,-.9474829,7.587271],[2.2841671,-.9415907,7.585718],[2.2826816,-.9356986,7.5841651],[2.2811962,-.9298068,7.5826123],[2.2797106,-.9239142,7.5810593],[2.2782249,-.9180211,7.5795061],[2.2767392,-.9121282,7.577953],[2.2752536,-.9062357,7.5764],[2.2737682,-.9003438,7.5748471],[2.272283,-.8944528,7.5732945],[2.270797,-.8885588,7.5717411],[2.2693114,-.8826662,7.5701881],[2.2678264,-.8767757,7.5686356],[2.2663403,-.8708814,7.5670821],[2.264855,-.8649898,7.5655293],[2.2633693,-.8590967,7.5639762],[2.261884,-.8532053,7.5624234],[2.2603981,-.8473116,7.5608701],[2.2589129,-.8414206,7.5593175],[2.2574274,-.8355283,7.5577645],[2.2559415,-.8296347,7.5562113],[2.2544559,-.823742,7.5546582],[2.2529704,-.8178496,7.5531052],[2.251485,-.8119578,7.5515524],[2.25,-.8060677,7.55]]},{id:"common-0",name:"Common palmar digital artery 1",kind:"artery",layer:"superficial",from:"common-origin-0",to:"web-0",parent:"superficial-arch",parentAt:.68,r0:.027,r1:.022,points:[[.5287535,-.9806446,6.2535052],[.52887,-.9801105,6.2374732],[.5292002,-.9785969,6.2215083],[.5297171,-.9762272,6.2056543],[.530397,-.97311,6.189934],[.5312198,-.9693379,6.1743567],[.5321669,-.9649963,6.1589458],[.5332241,-.9601495,6.1436851],[.5343777,-.9548607,6.1285863],[.5356182,-.9491741,6.113628],[.5369342,-.9431407,6.0988255],[.538319,-.9367922,6.0841585],[.5397657,-.9301598,6.0696196],[.5412682,-.9232719,6.0552038],[.542821,-.9161531,6.0409058],[.5444191,-.9088268,6.0267237],[.5460589,-.9013092,6.0126464],[.5477369,-.8936162,5.9986675],[.54945,-.8857626,5.9847816],[.5511954,-.8777613,5.9709836],[.5529703,-.8696242,5.9572692],[.5547722,-.8613636,5.9436364],[.5565994,-.8529869,5.9300775],[.5584501,-.8445025,5.9165881],[.5603227,-.8359177,5.903164],[.5622156,-.8272396,5.889801],[.5641275,-.8184745,5.8764956],[.5660564,-.8096317,5.8632496],[.5680014,-.8007149,5.8500567],[.5699619,-.7917271,5.8369113],[.5719368,-.7826732,5.8238106],[.5739245,-.7735607,5.8107565],[.5759244,-.7643926,5.7977448],[.577936,-.7551704,5.7847697],[.5799585,-.7458985,5.7718299],[.5819902,-.7365841,5.7589286],[.5840315,-.7272258,5.7460569],[.5860817,-.7178267,5.7332132],[.5881392,-.7083945,5.7204017],[.5902043,-.698927,5.7076139],[.5922764,-.6894276,5.6948489],[.5943542,-.679902,5.682109],[.596438,-.670349,5.6693877],[.5985269,-.6607723,5.6566848],[.6006204,-.6511751,5.644],[.6027181,-.6415579,5.6313293],[.6048195,-.6319242,5.6186727],[.6069242,-.6222755,5.6060279],[.6090317,-.6126137,5.5933931],[.6111415,-.6029415,5.5807673],[.6132533,-.5932603,5.5681484],[.6153664,-.5835725,5.5555351],[.6174808,-.5738796,5.5429252],[.6195956,-.5641842,5.5303182],[.6217107,-.5544878,5.5177115],[.6238255,-.5447923,5.5051036],[.6259395,-.5351009,5.4924944],[.6280526,-.5254134,5.4798793],[.630164,-.5157338,5.4672589],[.6322731,-.5060649,5.4546327],[.6343802,-.4964051,5.441994],[.6364839,-.4867606,5.429346],[.6385839,-.4771333,5.4166866],[.6406805,-.4675219,5.4040089],[.6427721,-.4579331,5.3913167],[.6448581,-.4483696,5.378608],[.6469393,-.4388287,5.3658737],[.6490137,-.4293187,5.3531186],[.6510807,-.4198426,5.3403409],[.6531404,-.4104,5.3275332],[.6551918,-.4009954,5.3146944],[.6572337,-.3916346,5.3018252],[.6592651,-.3823216,5.2889229],[.6612859,-.3730573,5.2759803],[.6632951,-.3638464,5.2629946],[.665291,-.3546962,5.249966],[.6672725,-.345612,5.2368911],[.6692385,-.3365992,5.2237659],[.6711875,-.3276638,5.2105861],[.6731182,-.3188126,5.1973472],[.6750294,-.3100508,5.1840411],[.6769187,-.3013898,5.170667],[.6787839,-.2928389,5.1572198],[.6806227,-.2844091,5.1436937],[.6824324,-.2761123,5.1300831],[.6842105,-.2679606,5.1163782],[.6859537,-.2599693,5.1025711],[.6876574,-.2521585,5.0886572],[.6893171,-.2445498,5.0746298],[.6909271,-.2371689,5.0604822],[.6924828,-.230037,5.04619],[.6939754,-.2231942,5.0317542],[.6953961,-.2166812,5.0171643],[.6967349,-.2105432,5.0023993],[.6979785,-.2048422,4.9874523],[.6991102,-.1996538,4.9723177],[.7001108,-.1950668,4.956981],[.7009554,-.1911948,4.9414354],[.7016126,-.188182,4.9256885],[.7020429,-.1862093,4.9097727],[.7021983,-.1854966,4.8937586]]},{id:"digital-index-ulnar",name:"index ulnar proper digital artery",kind:"artery",layer:"superficial",from:"web-0",to:null,parent:null,parentAt:null,r0:.021,r1:.0095,points:[[.7021983,-.1854966,4.8937586],[.6693033,-.201859,4.8653369],[.6340687,-.2194196,4.8360025],[.5970287,-.2379047,4.8059639],[.5588348,-.2569822,4.7755224],[.5223172,-.275231,4.7466924],[.485591,-.2935866,4.7177811],[.4490939,-.3118249,4.6889591],[.4132633,-.3297219,4.6603971],[.3749484,-.3488432,4.6293243],[.3378437,-.3673344,4.5983882],[.3033911,-.3844674,4.5684866],[.2711539,-.4004473,4.5388493],[.2328704,-.4193026,4.499734],[.2050679,-.4327904,4.464707],[.1871603,-.440945,4.4243647],[.1900042,-.4380222,4.3760007],[.1912727,-.4354445,4.3263514],[.190543,-.4334985,4.2766167],[.1898475,-.4312576,4.2268945],[.1891826,-.4287519,4.1771805],[.1885417,-.4260454,4.1274847],[.18792,-.4231758,4.0777938],[.187315,-.4201671,4.0281098],[.1867219,-.4170594,3.9784328],[.1861399,-.4138599,3.9287618],[.1855667,-.4105861,3.8790951],[.1850012,-.4072485,3.8294339],[.1844398,-.4038764,3.7797724],[.1838815,-.4004789,3.7301138],[.1833246,-.3970676,3.6804563],[.182768,-.3936534,3.6307989],[.1822114,-.3902389,3.5811414],[.1816502,-.3868593,3.5314817],[.181084,-.3835185,3.4818198],[.180511,-.3802309,3.4321537],[.1799297,-.3770081,3.3824831],[.1793386,-.373863,3.332809],[.1787328,-.3708319,3.2831276],[.1781105,-.3679305,3.2334381],[.1774663,-.3651985,3.1837396],[.176799,-.362646,3.1340319],[.1760979,-.3603258,3.0843132],[.1753635,-.3583028,3.0345811],[.1746511,-.3568446,2.9848309],[.1737581,-.3556786,2.9350751],[.1724377,-.3546876,2.8853248],[.1710389,-.3534392,2.8355827],[.1696414,-.3517894,2.7858517],[.1683426,-.3497792,2.7361318],[.167136,-.3474339,2.686424],[.1659714,-.3448925,2.6367249],[.1648483,-.3421672,2.5870347],[.163758,-.339301,2.5373512],[.1626936,-.3363263,2.4876738],[.1616507,-.3332638,2.4380014],[.1606238,-.3301385,2.3883324],[.1596118,-.326956,2.3386669],[.1586098,-.3237389,2.2890033],[.157616,-.3204959,2.2393412],[.1566246,-.3172541,2.189679],[.1556332,-.3140248,2.1400159],[.1546392,-.3108204,2.0903515],[.1536387,-.3076594,2.0406843],[.1526307,-.3045467,1.9910137],[.1516082,-.301516,1.941339],[.1505692,-.2985769,1.8916593],[.149505,-.2957706,1.8419721],[.1484107,-.2931206,1.7922763],[.1472795,-.2906512,1.7425734],[.1460995,-.288462,1.6928581],[.1448742,-.2866239,1.643129],[.1435357,-.2851691,1.5933913],[.1420645,-.2840355,1.5436485],[.1401522,-.2814322,1.4939779],[.1379905,-.2775183,1.4444017],[.136114,-.2723094,1.3949346],[.1343639,-.2661407,1.3455717],[.1326934,-.2592933,1.2962958],[.1310914,-.2519127,1.2470945],[.1295512,-.2440631,1.1979637],[.1280574,-.2358798,1.1488861],[.1266075,-.227385,1.0998599],[.1251905,-.2186729,1.050871],[.1238019,-.2097802,1.0019135],[.1224329,-.2007809,.9529754],[.1210781,-.1917174,.9040485],[.1197342,-.1826171,.8551282],[.1183947,-.173535,.8062044],[.1170578,-.1644842,.7572743],[.1157149,-.1555386,.7083256],[.1143626,-.1467258,.6593535],[.1129914,-.1381267,.6103427],[.1115948,-.1297957,.561287],[.1101681,-.1217753,.5121804],[.1086959,-.1141965,.4630051],[.107175,-.1070899,.4137616],[.1055778,-.1006917,.3644226],[.1038938,-.095089,.3149839],[.1020335,-.0910463,.2654136],[.100078,-.0878506,.2157779]]},{id:"digital-middle-radial",name:"middle radial proper digital artery",kind:"artery",layer:"superficial",from:"web-0",to:null,parent:null,parentAt:null,r0:.021,r1:.0095,points:[[.7021983,-.1854966,4.8937586],[.7392529,-.1591824,4.8979631],[.7789343,-.129982,4.903373],[.8205471,-.0986595,4.9096691],[.861599,-.0673547,4.9162399],[.9012792,-.0369288,4.9227397],[.9409042,-.0065635,4.9292142],[.9799417,.0231562,4.935419],[1.0221297,.0548208,4.9417214],[1.0643477,.0856976,4.947308],[1.1033216,.1130101,4.951406],[1.1476974,.1416108,4.9538523],[1.1935537,.1645203,4.9504731],[1.2228504,.1561485,4.9280148],[1.2241312,.1184192,4.8939674],[1.2302834,.0840496,4.8589122],[1.2386657,.0510706,4.822398],[1.2473749,.0191853,4.7850028],[1.2563192,-.0118899,4.7469822],[1.2653366,-.042711,4.7087745],[1.2744534,-.0731834,4.6703098],[1.2836702,-.1032962,4.6315883],[1.292929,-.1332671,4.5927661],[1.30221,-.1631701,4.5538958],[1.3115178,-.1929854,4.5149656],[1.3208496,-.2227246,4.4759829],[1.3301569,-.2525747,4.437079],[1.3394435,-.2825197,4.3982436],[1.3487188,-.3125237,4.3594502],[1.3579574,-.3426819,4.320768],[1.3671234,-.3731275,4.2822948],[1.3762287,-.4038136,4.2439985],[1.3852845,-.434698,4.2058497],[1.3942292,-.4659933,4.1680118],[1.4030491,-.4977415,4.1305228],[1.4117572,-.5298914,4.0933517],[1.4203406,-.5624789,4.0565335],[1.4287041,-.5957834,4.0203133],[1.4368495,-.6297819,3.9846927],[1.4447863,-.6644328,3.9496567],[1.4524086,-.699992,3.915477],[1.4596349,-.7366339,3.882366],[1.4663609,-.7745535,3.8506228],[1.4725676,-.8137237,3.8203203],[1.477942,-.8546652,3.7923128],[1.4824148,-.8973575,3.7668329],[1.4852295,-.9427101,3.7462646],[1.4860771,-.9904434,3.731867],[1.4829023,-1.0400619,3.730866],[1.4770511,-1.0885913,3.740943],[1.4697994,-1.1329564,3.7622985],[1.4617757,-1.1753009,3.787471],[1.4533644,-1.2178887,3.8121042],[1.4446381,-1.2600929,3.8372786],[1.4356406,-1.3019655,3.8629098],[1.4264425,-1.3434946,3.8890224],[1.4170526,-1.3846746,3.9156151],[1.4075128,-1.4254973,3.9427006],[1.3978287,-1.4659498,3.9702863],[1.388024,-1.5060117,3.9983939],[1.3781066,-1.5456571,4.0270464],[1.3680883,-1.5848677,4.0562587],[1.3579813,-1.6235802,4.0860961],[1.3477927,-1.6617726,4.1165704],[1.3375355,-1.6993349,4.1477939],[1.3272151,-1.7362379,4.1797761],[1.3168476,-1.7723187,4.2126647],[1.3064417,-1.8075108,4.2464919],[1.2960202,-1.8415824,4.2814432],[1.2856091,-1.874311,4.3176518],[1.2752377,-1.9054752,4.3552353],[1.2650153,-1.9340599,4.3948318],[1.2551004,-1.9586144,4.4371274],[1.2454271,-1.9811369,4.4805968],[1.2360017,-2.0017384,4.5250813],[1.2265416,-2.0254049,4.5679669],[1.2170801,-2.0523283,4.608914],[1.2078453,-2.0815667,4.6482801],[1.1988128,-2.1128226,4.686135],[1.1898942,-2.1452622,4.7229962],[1.1810882,-2.1787642,4.7589292],[1.1723669,-2.2130291,4.7941563],[1.1637161,-2.2478957,4.8288062],[1.1551251,-2.2832576,4.862966],[1.1465767,-2.3189629,4.8967773],[1.1380674,-2.3549764,4.9302702],[1.12958,-2.3911626,4.963582],[1.1211113,-2.4274962,4.9967383],[1.1126428,-2.4638319,5.029892],[1.10417,-2.5001342,5.0630805],[1.0956804,-2.5363047,5.0964095],[1.0871651,-2.5722653,5.129958],[1.0786176,-2.6079571,5.1637833],[1.0700207,-2.6432169,5.1980445],[1.0613711,-2.6780109,5.2327722],[1.0526433,-2.7120332,5.2682301],[1.0438354,-2.7452147,5.3044568],[1.0349141,-2.7770519,5.3418447],[1.0258758,-2.8072442,5.3805457],[1.016664,-2.8339133,5.4216875],[1.0073836,-2.8587796,5.4639604]]},{id:"common-1",name:"Common palmar digital artery 2",kind:"artery",layer:"superficial",from:"common-origin-1",to:"web-1",parent:"superficial-arch",parentAt:.4,r0:.027,r1:.022,points:[[1.5707293,-.840568,6.2696566],[1.5708693,-.8401594,6.2568121],[1.5712906,-.8389292,6.244032],[1.5719919,-.8368819,6.2313666],[1.5729661,-.834038,6.2188749],[1.5742015,-.8304315,6.2066061],[1.5756832,-.8261057,6.1945965],[1.5773926,-.8211153,6.1828834],[1.5793119,-.8155121,6.1714782],[1.5814203,-.8093568,6.1604003],[1.5837,-.8027015,6.1496478],[1.5861339,-.7955962,6.139216],[1.5887028,-.7880966,6.1291084],[1.5913943,-.780239,6.1193045],[1.5941949,-.772063,6.1097928],[1.5970926,-.7636035,6.1005601],[1.6000761,-.7548936,6.0915942],[1.603136,-.7459606,6.0828807],[1.606265,-.7368258,6.0744026],[1.6094559,-.7275104,6.066146],[1.6127023,-.7180328,6.0580977],[1.6159988,-.7084091,6.0502447],[1.6193405,-.6986535,6.0425748],[1.622723,-.6887786,6.0350764],[1.6261421,-.6787969,6.0277399],[1.629594,-.6687195,6.0205556],[1.6330766,-.6585526,6.0135121],[1.6365872,-.6483038,6.0066005],[1.6401235,-.6379801,5.9998121],[1.6436833,-.6275875,5.9931389],[1.6472634,-.6171359,5.9865761],[1.6508625,-.6066287,5.9801155],[1.65448,-.5960679,5.9737489],[1.6581144,-.5854578,5.9674699],[1.6617626,-.5748071,5.9612757],[1.6654245,-.5641166,5.9551587],[1.6690997,-.5533874,5.9491126],[1.6727862,-.5426251,5.9431336],[1.6764825,-.5318342,5.9372178],[1.6801891,-.5210132,5.9313583],[1.6839045,-.5101666,5.9255519],[1.6876272,-.4992986,5.9197951],[1.6913578,-.4884077,5.914082],[1.6950946,-.4774985,5.9084098],[1.698837,-.4665728,5.9027747],[1.7025851,-.4556307,5.8971719],[1.7063374,-.4446764,5.891599],[1.7100938,-.43371,5.8860516],[1.7138538,-.4227332,5.8805261],[1.7176164,-.4117487,5.8750196],[1.7213815,-.400757,5.8695282],[1.7251484,-.3897601,5.8640486],[1.7289166,-.3787593,5.8585773],[1.7326854,-.3677567,5.8531111],[1.7364546,-.356753,5.8476463],[1.7402235,-.3457501,5.8421797],[1.7439912,-.3347507,5.8367083],[1.7477583,-.3237532,5.831227],[1.751523,-.3127625,5.8257339],[1.7552851,-.3017797,5.8202251],[1.7590448,-.2908036,5.8146955],[1.7628002,-.2798401,5.8091432],[1.7665513,-.2688892,5.8035635],[1.7702982,-.2579507,5.7979509],[1.7740387,-.2470308,5.7923036],[1.7777725,-.2361304,5.7866164],[1.7815002,-.2252476,5.7808824],[1.7852192,-.2143904,5.7750998],[1.7889285,-.2035618,5.7692635],[1.7926288,-.1927591,5.7633652],[1.7963182,-.1819884,5.7574008],[1.7999946,-.1712555,5.7513654],[1.8036569,-.1605639,5.7452526],[1.8073044,-.1499154,5.739054],[1.8109363,-.1393126,5.7327609],[1.8145493,-.1287649,5.7263679],[1.8181415,-.1182778,5.7198662],[1.8217108,-.1078577,5.7132466],[1.8252547,-.0975118,5.7064987],[1.8287703,-.0872483,5.6996117],[1.8322545,-.0770767,5.6925735],[1.8357034,-.067008,5.6853712],[1.8391127,-.0570549,5.6779906],[1.8424772,-.0472326,5.6704166],[1.8457909,-.0375588,5.6626328],[1.8490465,-.0280544,5.6546215],[1.8522356,-.0187441,5.6463641],[1.8553508,-.0096497,5.6378334],[1.8583794,-8082e-7,5.6290096],[1.861306,.0077356,5.6198748],[1.8641182,.0159457,5.6103928],[1.8667938,.0237566,5.6005509],[1.8693131,.0311116,5.5903161],[1.8716478,.0379273,5.5796812],[1.8737702,.0441235,5.5686263],[1.8756469,.0496023,5.5571559],[1.8772429,.0542617,5.5452904],[1.8785244,.0580027,5.5330682],[1.879461,.060737,5.5205518],[1.8800301,.0623986,5.5078262],[1.8802203,.0629537,5.494992]]},{id:"digital-middle-ulnar",name:"middle ulnar proper digital artery",kind:"artery",layer:"superficial",from:"web-1",to:null,parent:null,parentAt:null,r0:.021,r1:.0095,points:[[1.8802203,.0629537,5.494992],[1.8538194,.0705357,5.4575012],[1.825013,.0797662,5.4179786],[1.794565,.0901215,5.3770696],[1.7652396,.1003748,5.3380732],[1.7358752,.1106895,5.299094],[1.7069905,.1206754,5.2605199],[1.6767448,.1306981,5.2195013],[1.6475785,.1395655,5.1787934],[1.6216024,.1462468,5.1407801],[1.5925937,.1507335,5.0940287],[1.5729763,.1477228,5.0536738],[1.5693128,.1244127,5.0136618],[1.5825075,.087102,4.9838285],[1.5907452,.0541034,4.9479637],[1.5990471,.0221705,4.9111007],[1.6076787,-.0086554,4.873378],[1.616487,-.0388682,4.8352017],[1.6253772,-.0687933,4.79682],[1.6343623,-.0983812,4.758199],[1.6434424,-.1276257,4.7193407],[1.6525555,-.1567551,4.6804027],[1.6616954,-.1857936,4.641401],[1.6708605,-.2147411,4.6023401],[1.6800438,-.2436268,4.5632374],[1.6892032,-.2726088,4.5242001],[1.6983437,-.3016664,4.4852151],[1.7074712,-.3307783,4.4462667],[1.7165579,-.360045,4.4074254],[1.7255741,-.3895744,4.368767],[1.7345284,-.4193313,4.3302694],[1.743431,-.4492799,4.2919077],[1.7522199,-.4796295,4.253837],[1.7608814,-.5104212,4.2160934],[1.7694261,-.5416129,4.1786528],[1.7778451,-.5732268,4.1415384],[1.7860364,-.6055691,4.1050076],[1.794,-.6386217,4.0690656],[1.8017381,-.6723578,4.0337145],[1.8091661,-.7069893,3.9991739],[1.8161698,-.7427825,3.9657452],[1.822656,-.7798991,3.9336959],[1.828587,-.8183642,3.903148],[1.8336737,-.8586588,3.8749183],[1.8378823,-.9006805,3.8491337],[1.8404773,-.9452875,3.8280416],[1.8413464,-.9921447,3.8121067],[1.8393905,-1.0410763,3.8061712],[1.8345995,-1.0901257,3.8102306],[1.8258051,-1.1362509,3.8251435],[1.8144442,-1.1790128,3.8474358],[1.8025825,-1.2209109,3.8708263],[1.7902722,-1.2619594,3.8955553],[1.7780945,-1.3030509,3.9202723],[1.7658457,-1.3438389,3.9454519],[1.7535042,-1.3842799,3.9711415],[1.7410836,-1.4243834,3.9973168],[1.7285866,-1.4641463,4.0239719],[1.7160137,-1.5035471,4.0511239],[1.7033664,-1.5425763,4.0787733],[1.6906418,-1.5811928,4.1069611],[1.67784,-1.6193768,4.1356991],[1.6649567,-1.6570669,4.1650449],[1.6519903,-1.6942208,4.1950298],[1.6389376,-1.7307781,4.2257051],[1.6257929,-1.7666383,4.2571514],[1.6125572,-1.8017463,4.2893997],[1.5992167,-1.8358866,4.3226261],[1.5857792,-1.8690098,4.3568321],[1.5722245,-1.9006703,4.3923399],[1.5585673,-1.9307932,4.4291418],[1.544651,-1.9579046,4.4680933],[1.530611,-1.9819804,4.508968],[1.5169978,-2.0028887,4.5516611],[1.5039112,-2.0225958,4.5951091],[1.4918975,-2.0469093,4.6364724],[1.4804543,-2.0739955,4.6762584],[1.4690194,-2.1034145,4.7143495],[1.4577729,-2.1344705,4.7511811],[1.4467255,-2.1667676,4.7869942],[1.4358255,-2.1999577,4.8220266],[1.4250632,-2.2339256,4.85635],[1.4144011,-2.2684272,4.890168],[1.4038359,-2.3034267,4.9235025],[1.3933356,-2.3387439,4.95652],[1.3828966,-2.3743559,4.9892395],[1.3724935,-2.410135,5.0217877],[1.3621162,-2.4460337,5.0542129],[1.3517402,-2.481936,5.0866333],[1.3413516,-2.5177805,5.1191137],[1.3309374,-2.5535084,5.1517149],[1.3204738,-2.589008,5.1845485],[1.3099551,-2.6242471,5.2176429],[1.2993444,-2.6590445,5.2511712],[1.2886379,-2.6933766,5.2851526],[1.277782,-2.7269353,5.3198442],[1.266768,-2.7596404,5.3552926],[1.2555237,-2.791022,5.3918505],[1.2440159,-2.8207381,5.4296943],[1.232039,-2.8469411,5.4698866],[1.2198621,-2.8714267,5.51112]]},{id:"digital-ring-radial",name:"ring radial proper digital artery",kind:"artery",layer:"superficial",from:"web-1",to:null,parent:null,parentAt:null,r0:.021,r1:.0095,points:[[1.8802203,.0629537,5.494992],[1.9210012,.06647,5.502616],[1.9651629,.0718208,5.5120659],[2.0075923,.0775046,5.5215651],[2.0496138,.0829698,5.5308461],[2.0943731,.0877696,5.5399416],[2.135109,.0899529,5.5465288],[2.1806548,.0852846,5.5483933],[2.2052753,.0597185,5.5318],[2.2088682,.0247218,5.5051893],[2.2188831,-.0084022,5.4791892],[2.2302333,-.040858,5.4524643],[2.2419553,-.0725575,5.4250047],[2.2539608,-.1036552,5.396982],[2.2660548,-.1345443,5.368768],[2.2782605,-.1651777,5.3403212],[2.2905485,-.1956123,5.3117032],[2.3028965,-.2258963,5.2829567],[2.3152791,-.2561057,5.2541295],[2.3276728,-.2862765,5.2252698],[2.3400546,-.3164548,5.1964236],[2.352417,-.3466712,5.1676049],[2.3647571,-.3769317,5.1388206],[2.3770402,-.4073098,5.1101369],[2.389253,-.437834,5.0815791],[2.4013839,-.468531,5.0531717],[2.4134346,-.499396,5.0249132],[2.4253549,-.5305279,4.9968939],[2.437137,-.561941,4.9691274],[2.4487605,-.5936701,4.9416578],[2.460226,-.625711,4.914486],[2.4714416,-.6582176,4.8877665],[2.4824005,-.6911889,4.8615133],[2.4930717,-.724668,4.8357908],[2.5034369,-.7586686,4.8106306],[2.5132976,-.7934519,4.7863595],[2.5226327,-.8290138,4.7630211],[2.5313078,-.8654804,4.7408615],[2.5391982,-.9029394,4.7201065],[2.5459456,-.9416426,4.7013276],[2.5511327,-.9818289,4.6854636],[2.5537132,-1.0239659,4.6746863],[2.5528911,-1.06725,4.6711097],[2.5455002,-1.1082129,4.6828353],[2.5345738,-1.1455129,4.7026821],[2.5219146,-1.179874,4.7260813],[2.5081507,-1.2126674,4.7512422],[2.4941893,-1.2461494,4.7753229],[2.4798474,-1.2793958,4.7995181],[2.465185,-1.3122716,4.8240257],[2.4502589,-1.3448129,4.8488185],[2.4351005,-1.3770182,4.8739082],[2.4197465,-1.408862,4.8993369],[2.4042105,-1.4403415,4.925108],[2.3885222,-1.4714053,4.9512862],[2.3726895,-1.5020459,4.9778743],[2.3567335,-1.5321919,5.0049487],[2.3406601,-1.5618334,5.0325069],[2.3244901,-1.5908648,5.0606507],[2.3082301,-1.6192709,5.0893762],[2.2919058,-1.6468896,5.1188211],[2.2755272,-1.6736915,5.148985],[2.2591347,-1.6994135,5.1800623],[2.2427482,-1.7239854,5.2120678],[2.2264486,-1.7469603,5.2452705],[2.2102962,-1.7681098,5.2797337],[2.1945442,-1.7862857,5.3160273],[2.1792509,-1.8014408,5.3538784],[2.1647588,-1.8120138,5.3935115],[2.1506274,-1.8205202,5.4338182],[2.1356908,-1.8318467,5.4731235],[2.1205575,-1.8450173,5.5117755],[2.1057477,-1.860629,5.5496246],[2.0910837,-1.8778853,5.5868232],[2.0765026,-1.8961924,5.6235449],[2.0620163,-1.9154667,5.6598082],[2.0476165,-1.9355493,5.6956657],[2.0332926,-1.956292,5.7311763],[2.0190403,-1.9776239,5.7663644],[2.0048404,-1.9993688,5.8013198],[1.9906857,-2.0214671,5.8360741],[1.9765648,-2.0438137,5.8706819],[1.962475,-2.066384,5.905156],[1.9484063,-2.0891063,5.9395393],[1.9343587,-2.1119773,5.9738327],[1.920313,-2.1348586,6.0081198],[1.9062679,-2.157741,6.0424064],[1.8922104,-2.1805303,6.07675],[1.8781401,-2.2032211,6.1111533],[1.8640466,-2.2257368,6.1456621],[1.8499281,-2.2480611,6.1802854],[1.8357647,-2.27003,6.2151162],[1.8215551,-2.2916207,6.2501637],[1.8072821,-2.3126701,6.2855141],[1.7929434,-2.3331226,6.3211869],[1.7785243,-2.3527827,6.357269],[1.76402,-2.3714983,6.3938103],[1.7494133,-2.3889941,6.4309231],[1.7347001,-2.404875,6.4687165],[1.7198673,-2.4177438,6.5075634],[1.704997,-2.4293261,6.5468215]]},{id:"common-2",name:"Common palmar digital artery 3",kind:"artery",layer:"superficial",from:"common-origin-2",to:"web-2",parent:"superficial-arch",parentAt:.12,r0:.027,r1:.022,points:[[2.491136,-.9189833,6.7261032],[2.4912556,-.9187728,6.7157682],[2.4916241,-.9181241,6.7054563],[2.4922553,-.917013,6.6951961],[2.493161,-.9154186,6.6850213],[2.49435,-.9133255,6.6749683],[2.4958277,-.910724,6.6650754],[2.4975955,-.9076121,6.6553805],[2.499651,-.9039935,6.6459167],[2.5019854,-.899884,6.636724],[2.5045871,-.8953041,6.6278303],[2.5074406,-.8902808,6.6192589],[2.510528,-.8848457,6.6110266],[2.5138304,-.8790322,6.6031418],[2.5173272,-.8728765,6.5956089],[2.5209981,-.8664142,6.5884261],[2.5248255,-.8596764,6.581584],[2.5287917,-.8526943,6.5750719],[2.5328806,-.8454964,6.5688768],[2.5370762,-.8381103,6.5629854],[2.5413663,-.8305582,6.557381],[2.5457398,-.822859,6.5520465],[2.5501866,-.8150308,6.5469658],[2.554698,-.807089,6.5421231],[2.5592662,-.7990472,6.5375031],[2.5638844,-.7909173,6.5330912],[2.5685468,-.7827095,6.5288735],[2.5732485,-.7744328,6.5248368],[2.5779845,-.7660954,6.5209691],[2.5827499,-.7577065,6.5172596],[2.5875428,-.7492692,6.5136963],[2.5923602,-.7407886,6.5102688],[2.5971996,-.7322693,6.5069678],[2.6020588,-.7237152,6.5037841],[2.6069342,-.7151325,6.5007104],[2.6118243,-.706524,6.4977385],[2.6167288,-.6978901,6.4948601],[2.6216464,-.6892333,6.4920684],[2.626574,-.6805587,6.4893574],[2.631511,-.6718676,6.4867207],[2.6364576,-.6631597,6.4841516],[2.6414123,-.6544374,6.4816448],[2.6463726,-.6457053,6.4791954],[2.6513399,-.6369609,6.4767974],[2.6563131,-.628206,6.4744457],[2.66129,-.6194448,6.4721364],[2.6662716,-.6106752,6.4698638],[2.6712571,-.6018987,6.4676235],[2.676245,-.593118,6.4654115],[2.6812358,-.5843323,6.463223],[2.6862287,-.5755428,6.4610537],[2.691223,-.5667508,6.4588995],[2.6962186,-.5579566,6.456756],[2.7012146,-.5491616,6.4546191],[2.7062113,-.5403655,6.4524844],[2.7112075,-.5315702,6.4503479],[2.7162028,-.5227764,6.4482052],[2.7211977,-.5139834,6.4460517],[2.7261905,-.5051941,6.4438834],[2.7311808,-.4964092,6.4416957],[2.7361697,-.4876268,6.4394833],[2.7411547,-.4788511,6.4372422],[2.7461351,-.4700837,6.4349675],[2.7511128,-.4613209,6.4326529],[2.7560849,-.4525681,6.4302938],[2.7610503,-.4438271,6.4278849],[2.7660089,-.435098,6.4254198],[2.7709613,-.4263798,6.4228913],[2.7759042,-.4176782,6.4202939],[2.7808365,-.4089954,6.4176203],[2.7857569,-.4003336,6.414863],[2.7906658,-.3916919,6.4120125],[2.7955606,-.3830753,6.4090606],[2.8004383,-.3744886,6.4059983],[2.8052967,-.3659357,6.4028151],[2.8101334,-.3574213,6.3994998],[2.8149453,-.3489504,6.3960402],[2.8197288,-.3405295,6.3924229],[2.8244798,-.3321659,6.3886333],[2.8291933,-.3238683,6.3846558],[2.8338632,-.3156474,6.3804729],[2.8384824,-.3075158,6.3760662],[2.8430424,-.2994884,6.3714155],[2.8475328,-.2915835,6.3664991],[2.8519441,-.2838179,6.3612911],[2.8562616,-.2762174,6.355767],[2.8604662,-.2688157,6.3499041],[2.8645402,-.2616437,6.3436742],[2.8684615,-.2547407,6.3370509],[2.8722011,-.2481576,6.3300168],[2.8757325,-.2419408,6.3225489],[2.8790209,-.2361519,6.3146435],[2.882034,-.2308477,6.3062995],[2.8847384,-.2260869,6.2975333],[2.8871046,-.2219215,6.2883747],[2.8891087,-.2183934,6.2788702],[2.8907364,-.215528,6.2690741],[2.8919824,-.2133346,6.2590512],[2.8928517,-.2118043,6.248867],[2.893358,-.2109129,6.2385832],[2.8935218,-.2106247,6.2282451]]},{id:"digital-ring-ulnar",name:"ring ulnar proper digital artery",kind:"artery",layer:"superficial",from:"web-2",to:null,parent:null,parentAt:null,r0:.021,r1:.0095,points:[[2.8935218,-.2106247,6.2282451],[2.8724144,-.1926232,6.194941],[2.8495182,-.1724245,6.1598655],[2.8252762,-.1505726,6.1234574],[2.8007095,-.1281418,6.0870096],[2.7770789,-.1064336,6.0521578],[2.7533962,-.0846612,6.0172543],[2.73001,-.0632531,5.9826444],[2.7062719,-.0417401,5.9471735],[2.681291,-.0195201,5.9091895],[2.6582003,378e-6,5.8730772],[2.6375395,.0172915,5.8393711],[2.6121964,.0356715,5.7943223],[2.594577,.0436109,5.7554299],[2.5904179,.0275096,5.7185572],[2.6035498,-.011834,5.6954753],[2.6139886,-.0470567,5.6665594],[2.6244518,-.0810225,5.6357824],[2.6354643,-.1141164,5.6042562],[2.6468354,-.1466338,5.5722572],[2.658391,-.1788609,5.5400353],[2.670111,-.2108297,5.5076143],[2.6819747,-.2425719,5.4750233],[2.6939269,-.2741835,5.4423379],[2.7059569,-.3056831,5.4095728],[2.7179949,-.3371955,5.3768231],[2.7300405,-.368719,5.3440898],[2.7420893,-.4002685,5.3113769],[2.7540979,-.4319152,5.2787457],[2.7660222,-.4637387,5.2462567],[2.7778637,-.4957366,5.2139087],[2.7896274,-.5278989,5.1816954],[2.8012166,-.5603913,5.1497516],[2.8126206,-.5932277,5.1180934],[2.8238418,-.6263994,5.0867219],[2.834831,-.659982,5.0557076],[2.845445,-.6941934,5.0252551],[2.8556784,-.7290227,4.9953808],[2.8655596,-.7644166,4.9660503],[2.8747972,-.800758,4.9376956],[2.8832937,-.8381375,4.9104724],[2.8908292,-.876749,4.8847376],[2.8973219,-.9165962,4.8606431],[2.9021323,-.9581628,4.8392345],[2.9048644,-1.0014781,4.8212425],[2.9043483,-1.0467909,4.8086834],[2.8997146,-1.0931663,4.8037754],[2.8894784,-1.1384386,4.8107182],[2.8747065,-1.1801223,4.8263212],[2.8554496,-1.2156676,4.8503313],[2.8356859,-1.2503677,4.8751296],[2.8157355,-1.284901,4.9000289],[2.7956354,-1.3191478,4.9252004],[2.775372,-1.3530681,4.950684],[2.754967,-1.3866372,4.9765126],[2.7344217,-1.4198386,5.0027045],[2.7137472,-1.452658,5.029274],[2.6929452,-1.4850554,5.0562575],[2.6720201,-1.517017,5.0836635],[2.6509707,-1.5484769,5.1115497],[2.6298003,-1.5794166,5.1399229],[2.6085048,-1.6097351,5.1688658],[2.5870858,-1.6393842,5.1984057],[2.5655396,-1.6682287,5.2286413],[2.5438661,-1.6961319,5.2596549],[2.5220705,-1.7229787,5.2915104],[2.5001483,-1.7483904,5.3244313],[2.4781312,-1.7722795,5.358417],[2.4559898,-1.793627,5.3939541],[2.4337948,-1.8121745,5.4310237],[2.4117759,-1.8246435,5.4705665],[2.3906313,-1.8329737,5.5117184],[2.372468,-1.8446322,5.5534773],[2.3556342,-1.8584791,5.5951375],[2.3382864,-1.8750962,5.6355409],[2.3210535,-1.8934723,5.6752348],[2.3040051,-1.9132266,5.714345],[2.287093,-1.9340429,5.752959],[2.2703173,-1.9558397,5.7910898],[2.2536484,-1.9783419,5.8288547],[2.2370822,-2.0014933,5.8662726],[2.2205831,-2.0250457,5.9034681],[2.2041471,-2.0489671,5.9404559],[2.1877597,-2.0731672,5.9772838],[2.1714098,-2.0975783,6.013989],[2.1550931,-2.1221731,6.0505862],[2.1387812,-2.1467964,6.0871663],[2.1224687,-2.1714191,6.1237466],[2.1061376,-2.1959444,6.1603839],[2.089784,-2.2203514,6.1970899],[2.0733943,-2.2445638,6.233909],[2.0569525,-2.2684924,6.2708909],[2.0404398,-2.2920156,6.308098],[2.0238333,-2.314994,6.3456031],[2.0071268,-2.3373681,6.3834292],[1.9902839,-2.3588651,6.4216985],[1.9733041,-2.379426,6.4604197],[1.9561348,-2.3985654,6.4997803],[1.9387689,-2.4160613,6.5398231],[1.9211028,-2.43023,6.5809981],[1.9033043,-2.442643,6.6227079]]},{id:"digital-pinky-radial",name:"pinky radial proper digital artery",kind:"artery",layer:"superficial",from:"web-2",to:null,parent:null,parentAt:null,r0:.021,r1:.0095,points:[[2.8935218,-.2106247,6.2282451],[2.9179524,-.222508,6.2355992],[2.9441919,-.2345998,6.2439419],[2.971697,-.2468376,6.2529766],[2.9983846,-.2584893,6.2618897],[3.0249144,-.2700127,6.2707896],[3.0511845,-.2815061,6.2795476],[3.0781082,-.2935329,6.2883596],[3.1055829,-.3062899,6.2970316],[3.130917,-.3188002,6.3045335],[3.1573849,-.3332632,6.3114494],[3.1831393,-.3504039,6.3161487],[3.2014434,-.3703585,6.3143696],[3.2059668,-.3952584,6.3009084],[3.2094071,-.4207316,6.2856154],[3.2156575,-.4462159,6.2710752],[3.2223578,-.4712394,6.2559506],[3.229479,-.4958122,6.240284],[3.2367106,-.5202662,6.2244845],[3.2440805,-.5445687,6.2085158],[3.2516004,-.5687027,6.1923621],[3.2592165,-.59273,6.1760943],[3.2668506,-.6167431,6.159815],[3.274528,-.6407119,6.1434903],[3.2822648,-.6646163,6.1270992],[3.2899872,-.6885462,6.1107388],[3.2976751,-.7125263,6.0944358],[3.3053522,-.7365275,6.0781587],[3.3130149,-.7605542,6.0619122],[3.3205917,-.784692,6.0457909],[3.328089,-.8089323,6.0297869],[3.3355222,-.8332572,6.0138812],[3.3428576,-.8577033,5.9981173],[3.3500473,-.8823235,5.9825569],[3.3570906,-.9071166,5.9672039],[3.3639904,-.9320737,5.9520591],[3.3706766,-.9572651,5.9372072],[3.3771303,-.9827021,5.922672],[3.3833101,-1.0084179,5.9085152],[3.3892045,-1.0344146,5.8947536],[3.3946606,-1.0608013,5.8815694],[3.3996533,-1.0875775,5.8689993],[3.4041175,-1.1147681,5.8571388],[3.4078476,-1.1424624,5.8462433],[3.4106245,-1.1707281,5.8365738],[3.4118142,-1.1996819,5.8290213],[3.4114202,-1.2291744,5.8234373],[3.4065802,-1.2584693,5.8248449],[3.3959881,-1.2842158,5.8360005],[3.3836374,-1.3062616,5.8519938],[3.3701774,-1.3242148,5.8719321],[3.3566302,-1.3426771,5.8913067],[3.3429433,-1.361299,5.9104332],[3.3291213,-1.3796487,5.9297252],[3.3151696,-1.3977502,5.949158],[3.30111,-1.4155969,5.9687474],[3.2869474,-1.4331692,5.9885095],[3.2726901,-1.4504567,6.0084554],[3.2583428,-1.4674206,6.0286124],[3.2439095,-1.4840503,6.0489855],[3.2293925,-1.5002879,6.0696136],[3.2147953,-1.5161214,6.0904982],[3.20012,-1.5314656,6.1116898],[3.1853704,-1.5462937,6.1331958],[3.1705505,-1.5604904,6.1550756],[3.1556679,-1.5739737,6.1773593],[3.1407324,-1.5866052,6.2001039],[3.1257695,-1.5981299,6.2234029],[3.1108043,-1.6084648,6.2472623],[3.0959258,-1.6166553,6.2719731],[3.0811938,-1.6220673,6.2975363],[3.0672125,-1.625341,6.323857],[3.0541519,-1.6264713,6.3508454],[3.041275,-1.6287274,6.3778412],[3.0285513,-1.6320499,6.4048046],[3.0156578,-1.6362092,6.4315677],[3.0026551,-1.6410879,6.458159],[2.989563,-1.6464042,6.4846208],[2.9763717,-1.6521218,6.5109501],[2.9630714,-1.6581418,6.537157],[2.949657,-1.6644186,6.5632451],[2.9361258,-1.6709228,6.589217],[2.9224691,-1.6775985,6.6150794],[2.9086862,-1.6844351,6.6408328],[2.8947564,-1.6913581,6.6664837],[2.8806773,-1.6983602,6.6920315],[2.8664302,-1.7053982,6.717476],[2.8520113,-1.7124639,6.7428159],[2.837408,-1.7195294,6.7680501],[2.8226016,-1.7265646,6.7931739],[2.8075731,-1.7335347,6.818184],[2.7922893,-1.7403977,6.8430685],[2.7767384,-1.7471344,6.8678217],[2.7608684,-1.7536805,6.8924228],[2.7446745,-1.7600253,6.9168651],[2.7280701,-1.7660613,6.9411091],[2.7110421,-1.7717643,6.9651403],[2.6934556,-1.7769578,6.9888811],[2.6752504,-1.7815221,7.0122814],[2.6560034,-1.7847801,7.0350525],[2.6362647,-1.7874053,7.0574909]]},{id:"radialis-indicis",name:"Radialis indicis and radial index digital artery",kind:"artery",layer:"superficial",from:"deep-radial",to:null,parent:null,parentAt:null,r0:.023,r1:.0095,points:[[-.56,-1.1254077,7.6],[-.5527006,-1.1110493,7.5348246],[-.5451718,-1.0962353,7.4678985],[-.5374285,-1.0809954,7.3993355],[-.5294856,-1.0653591,7.3292496],[-.521358,-1.0493562,7.2577547],[-.5130607,-1.0330162,7.1849646],[-.5046086,-1.0163688,7.1109932],[-.4960166,-.9994436,7.0359544],[-.4872997,-.9822703,6.9599621],[-.4784727,-.9648784,6.8831303],[-.4695506,-.9472978,6.8055727],[-.4605484,-.9295579,6.7274032],[-.4521507,-.9130086,6.6545458],[-.4437324,-.8964178,6.5815544],[-.4352819,-.8797633,6.5083179],[-.4268111,-.8630683,6.4349261],[-.4183317,-.8463562,6.3614688],[-.4098554,-.8296505,6.2880356],[-.4013941,-.8129744,6.2147164],[-.3929595,-.7963513,6.141601],[-.3845634,-.7798047,6.0687792],[-.3762175,-.7633578,5.9963406],[-.3679336,-.747034,5.9243752],[-.3597234,-.7308566,5.8529726],[-.3515988,-.7148492,5.7822227],[-.3424011,-.6967293,5.7019984],[-.3332754,-.6787536,5.6222409],[-.3243161,-.6611082,5.5437525],[-.3155412,-.6438292,5.4666722],[-.3069691,-.6269527,5.3911387],[-.2986178,-.6105149,5.3172909],[-.2905057,-.5945519,5.2452674],[-.2826509,-.5790997,5.1752072],[-.2750715,-.5641946,5.1072491],[-.2677858,-.5498727,5.0415318],[-.2608119,-.53617,4.9781941],[-.2512875,-.5174681,4.8908329],[-.2412643,-.4978076,4.7974624],[-.2323176,-.4802846,4.7123058],[-.2245318,-.4650668,4.6360075],[-.2179913,-.452322,4.5692119],[-.2127807,-.4422179,4.5125636],[-.2089843,-.4349222,4.466707],[-.205572,-.4288963,4.3947243],[-.2052506,-.428753,4.3198862],[-.2040703,-.4256882,4.2449567],[-.2029425,-.4219911,4.1700526],[-.2018536,-.4178399,4.0951801],[-.2007926,-.4133637,4.0203155],[-.199752,-.4086551,3.9454698],[-.1987274,-.4037616,3.8706352],[-.1977139,-.3987411,3.7958087],[-.1967061,-.3936546,3.7209865],[-.1957003,-.3885418,3.6461665],[-.1946941,-.3834303,3.571346],[-.1936807,-.3783938,3.4965208],[-.1926567,-.3734676,3.421688],[-.1916181,-.3686973,3.3468455],[-.1905577,-.3641558,3.2719894],[-.1894665,-.3599374,3.1971146],[-.1883359,-.356131,3.1222188],[-.1871477,-.3528653,3.0472973],[-.1859833,-.3506725,2.972338],[-.18425,-.3491076,2.8973736],[-.1820771,-.3472892,2.8224261],[-.1799487,-.3445959,2.7475036],[-.1780137,-.3411322,2.6726072],[-.1761651,-.3372047,2.5977317],[-.1743834,-.3329381,2.5228727],[-.1726497,-.3284386,2.4480264],[-.1709513,-.3237763,2.3731892],[-.1692788,-.3190034,2.2983584],[-.1676228,-.3141716,2.2235309],[-.1659719,-.3093449,2.1487031],[-.164317,-.3045747,2.073872],[-.1626502,-.2999055,1.9990343],[-.1609603,-.2954014,1.9241872],[-.1592328,-.291146,1.8493266],[-.1574495,-.2872392,1.7744481],[-.1555891,-.2838167,1.6995488],[-.1536302,-.2811562,1.6246186],[-.1514424,-.2794402,1.5496698],[-.1483542,-.2753802,1.4748489],[-.1451264,-.2683454,1.4002534],[-.1421993,-.2590003,1.3258947],[-.1393996,-.2482188,1.2517257],[-.136703,-.2363981,1.1777109],[-.134086,-.22383,1.1038165],[-.1315311,-.2107243,1.0300132],[-.1290198,-.1972917,.9562672],[-.1265376,-.183697,.8825498],[-.1240728,-.1700724,.8088376],[-.1216141,-.1565445,.735106],[-.1191481,-.1432719,.6613309],[-.1166564,-.1304667,.5874722],[-.1141223,-.1183317,.5135026],[-.1115233,-.1071372,.4393877],[-.1088264,-.0972805,.3650869],[-.1059725,-.0894608,.2905512],[-.1028867,-.0845441,.2157779]]},{id:"fifth-ulnar",name:"Ulnar border digital artery of fifth digit",kind:"artery",layer:"superficial",from:"superficial-ulnar",to:null,parent:null,parentAt:null,r0:.021,r1:.009,points:[[2.62,-1.0798118,7.12],[2.6433501,-1.0604528,7.1021903],[2.6675891,-1.0400497,7.0837942],[2.6926373,-1.0186962,7.0648644],[2.7184148,-.9964862,7.0454536],[2.7448417,-.9735135,7.0256144],[2.7718381,-.9498719,7.0053996],[2.7993241,-.9256552,6.9848617],[2.82722,-.9009572,6.9640536],[2.8552394,-.8760554,6.9431815],[2.8812308,-.8528932,6.9238388],[2.9073704,-.8295569,6.9043985],[2.9335973,-.806118,6.8849005],[2.9598508,-.7826479,6.8653849],[2.98607,-.759218,6.845892],[3.0121942,-.7358998,6.8264617],[3.0381626,-.7127645,6.8071342],[3.0639144,-.6898836,6.7879496],[3.0893888,-.6673286,6.768948],[3.1159711,-.6438995,6.7490881],[3.145133,-.6183538,6.727254],[3.1736322,-.5935866,6.705857],[3.2013681,-.5697158,6.6849635],[3.2282404,-.5468593,6.6646397],[3.2541486,-.5251351,6.6449517],[3.2789924,-.504661,6.6259659],[3.3026713,-.4855551,6.6077484],[3.3261345,-.4671233,6.5895477],[3.3636885,-.4390718,6.5599837],[3.39595,-.4172364,6.5339107],[3.4222889,-.4023569,6.5117443],[3.4420753,-.3951733,6.4939],[3.4604097,-.4053251,6.4723745],[3.4638194,-.4423678,6.4578589],[3.4726141,-.4759589,6.4384744],[3.4821487,-.5087526,6.4180972],[3.492252,-.540882,6.3969443],[3.5025456,-.5727782,6.3755325],[3.5130701,-.6043865,6.3538085],[3.523742,-.6358082,6.331886],[3.534465,-.6671649,6.3098959],[3.5452663,-.6984213,6.2878011],[3.5560665,-.7296803,6.2657095],[3.5668206,-.7609995,6.2436815],[3.5775604,-.7923392,6.2216743],[3.5881839,-.8238275,6.1998244],[3.5986722,-.8554872,6.1781576],[3.609054,-.8872813,6.1566363],[3.6191819,-.9193826,6.1354535],[3.6290565,-.951784,6.1146109],[3.6386796,-.984477,6.0941081],[3.6478208,-1.0176952,6.0742407],[3.6564817,-1.0514153,6.0550139],[3.6645606,-1.0857053,6.0365635],[3.6716874,-1.1208521,6.0193684],[3.6776364,-1.1569355,6.0037467],[3.681926,-1.1941163,5.9903653],[3.6839405,-1.2324744,5.9800856],[3.6815984,-1.2719386,5.9760856],[3.6727922,-1.3097827,5.9822327],[3.6565127,-1.3408565,6.001006],[3.6361463,-1.3656533,6.0242797],[3.6149797,-1.3888423,6.0486824],[3.5941725,-1.4125618,6.0728947],[3.5732513,-1.4358368,6.0974379],[3.552234,-1.4586873,6.1222956],[3.5311136,-1.4810782,6.1474818],[3.5098827,-1.5029684,6.1730135],[3.4885266,-1.5242754,6.1989305],[3.467035,-1.5449186,6.2252688],[3.4453997,-1.5648122,6.2520623],[3.423605,-1.5838066,6.2793742],[3.4016343,-1.6016941,6.3072843],[3.379479,-1.6182322,6.3358679],[3.3571326,-1.6330926,6.3652215],[3.3346001,-1.6455009,6.3955495],[3.3118715,-1.6538508,6.4270339],[3.2891543,-1.6558304,6.459615],[3.2660919,-1.6578549,6.491954],[3.2430656,-1.6609395,6.5242288],[3.2203257,-1.6657742,6.5564978],[3.1976789,-1.6715222,6.5886814],[3.1750801,-1.6779927,6.6207624],[3.1524905,-1.6850373,6.6527298],[3.1298719,-1.6925215,6.6845752],[3.1071655,-1.7003006,6.7162883],[3.0843367,-1.7082998,6.7478585],[3.0613497,-1.7164482,6.7792747],[3.0381731,-1.7246875,6.810528],[3.0147634,-1.732948,6.8416012],[2.9910796,-1.7411678,6.8724768],[2.9670569,-1.7492618,6.903123],[2.9426503,-1.757174,6.9335123],[2.9178087,-1.7648391,6.9636107],[2.8924677,-1.7721732,6.9933732],[2.8664906,-1.7790142,7.0227012],[2.8397774,-1.7852335,7.0514995],[2.8122278,-1.7906933,7.0796593],[2.7836332,-1.7951066,7.1069445],[2.7536519,-1.7979799,7.132899],[2.7224678,-1.7994014,7.1575442]]},{id:"princeps-pollicis",name:"Princeps pollicis stem",kind:"artery",layer:"superficial",from:"deep-radial",to:"thumb-fork",parent:null,parentAt:null,r0:.025,r1:.021,points:[[-.56,-1.1254077,7.6],[-.5657576,-1.1356191,7.5940589],[-.5716633,-1.1457116,7.588077],[-.5777221,-1.1556893,7.5820506],[-.5839337,-1.1655479,7.575981],[-.5902952,-1.1752788,7.5698723],[-.5968122,-1.1848876,7.56372],[-.6034801,-1.1943639,7.5575295],[-.6102977,-1.2037038,7.5513025],[-.6172693,-1.2129107,7.5450358],[-.6243901,-1.2219761,7.5387345],[-.6316585,-1.2308964,7.5324003],[-.6390758,-1.2396718,7.5260325],[-.6466405,-1.2482995,7.5196328],[-.6543488,-1.2567745,7.5132045],[-.6621992,-1.2650948,7.506749],[-.6701918,-1.2732605,7.5002663],[-.6783236,-1.2812687,7.4937587],[-.686591,-1.2891164,7.4872288],[-.6949916,-1.2968024,7.4806783],[-.703523,-1.3043254,7.4741089],[-.7121844,-1.3116862,7.4675207],[-.7209708,-1.3188822,7.4609169],[-.7298791,-1.3259128,7.4542995],[-.7389062,-1.3327776,7.4476699],[-.748049,-1.3394768,7.4410299],[-.7573042,-1.3460105,7.434381],[-.7666697,-1.3523799,7.427724],[-.7761406,-1.3585846,7.4210614],[-.7857136,-1.3646257,7.4143948],[-.7953851,-1.3705041,7.4077255],[-.8051519,-1.3762211,7.401055],[-.8150103,-1.3817784,7.3943845],[-.824957,-1.3871776,7.3877153],[-.8349889,-1.3924208,7.3810484],[-.8451025,-1.39751,7.3743849],[-.855294,-1.4024472,7.3677262],[-.8655603,-1.4072348,7.3610733],[-.875898,-1.4118755,7.3544269],[-.8863041,-1.4163717,7.3477881],[-.8967753,-1.4207264,7.3411575],[-.9073087,-1.4249425,7.3345358],[-.9179014,-1.4290229,7.3279237],[-.9285504,-1.4329708,7.3213217],[-.9392529,-1.4367894,7.3147303],[-.9500066,-1.4404822,7.3081497],[-.9608086,-1.4440522,7.3015805],[-.9716562,-1.447503,7.2950229],[-.9825472,-1.450838,7.2884772],[-.993479,-1.4540608,7.2819436],[-1.0044495,-1.457175,7.275422],[-1.0154564,-1.4601843,7.2689127],[-1.0264977,-1.4630922,7.2624156],[-1.0375714,-1.4659025,7.2559306],[-1.0486754,-1.4686191,7.2494575],[-1.0598079,-1.4712457,7.2429964],[-1.0709671,-1.4737861,7.2365469],[-1.0821513,-1.4762442,7.2301088],[-1.0933588,-1.4786239,7.2236818],[-1.1045881,-1.4809292,7.2172655],[-1.1158374,-1.4831641,7.2108597],[-1.1271055,-1.4853326,7.2044638],[-1.1383907,-1.4874387,7.1980774],[-1.1496918,-1.4894867,7.1917],[-1.1610073,-1.4914807,7.185331],[-1.1723359,-1.4934249,7.17897],[-1.1836764,-1.4953237,7.1726162],[-1.1950274,-1.4971815,7.1662691],[-1.2063878,-1.4990027,7.159928],[-1.2177561,-1.500792,7.1535922],[-1.2291313,-1.5025539,7.1472609],[-1.240512,-1.5042932,7.1409334],[-1.2518971,-1.5060149,7.1346089],[-1.2632851,-1.507724,7.1282865],[-1.2746748,-1.5094257,7.1219655],[-1.2860647,-1.5111253,7.1156449],[-1.2974536,-1.5128285,7.1093239],[-1.3088402,-1.5145409,7.1030014],[-1.3202246,-1.5162689,7.0966753],[-1.3316034,-1.5180183,7.0903458],[-1.3429749,-1.5197957,7.0840119],[-1.354337,-1.5216079,7.0776725],[-1.3656876,-1.5234619,7.0713267],[-1.3770272,-1.5253658,7.0649719],[-1.3883525,-1.5273273,7.0586075],[-1.399659,-1.5293544,7.0522335],[-1.4109435,-1.5314559,7.0458488],[-1.4222084,-1.5336422,7.0394493],[-1.4334453,-1.5359225,7.0330365],[-1.444649,-1.5383069,7.02661],[-1.4558226,-1.5408085,7.0201646],[-1.4669536,-1.5434376,7.0137035],[-1.4780402,-1.5462081,7.0072235],[-1.4890759,-1.5491337,7.000724],[-1.5000525,-1.5522289,6.994205],[-1.5109633,-1.5555099,6.987665],[-1.5217986,-1.5589936,6.981104],[-1.5325457,-1.5626971,6.9745237],[-1.5431984,-1.5666418,6.9679208],[-1.5537365,-1.5708456,6.9613002],[-1.5641454,-1.5753302,6.9546634]]},{id:"thumb-radial",name:"Thumb radial digital branch",kind:"artery",layer:"superficial",from:"thumb-fork",to:null,parent:null,parentAt:null,r0:.018,r1:.0095,points:[[-1.5641454,-1.5753302,6.9546634],[-1.5955789,-1.5750225,6.9302118],[-1.6278106,-1.5752521,6.9061594],[-1.6598382,-1.5750668,6.8814856],[-1.6901502,-1.5731657,6.854904],[-1.7142712,-1.5668996,6.8248616],[-1.7308332,-1.5552657,6.7905209],[-1.7485535,-1.5442504,6.7563933],[-1.7671844,-1.5338148,6.722595],[-1.7861381,-1.5236283,6.6889009],[-1.8053987,-1.5136809,6.6553082],[-1.8247772,-1.5038381,6.6217535],[-1.8442784,-1.4941047,6.5882405],[-1.8638716,-1.4844539,6.5547545],[-1.8835566,-1.4748864,6.5212962],[-1.9033113,-1.465393,6.4878608],[-1.9231336,-1.4559713,6.4544452],[-1.9429623,-1.4465841,6.4210231],[-1.9628027,-1.4372348,6.3875975],[-1.9826796,-1.4279358,6.3541794],[-2.0025854,-1.4186833,6.3207656],[-2.0224581,-1.409445,6.2873282],[-2.0423033,-1.4002238,6.2538699],[-2.062131,-1.391023,6.2203955],[-2.0819384,-1.3818412,6.1869034],[-2.10171,-1.3726717,6.1533874],[-2.121442,-1.3635125,6.1198453],[-2.1410891,-1.3543423,6.0862562],[-2.1606589,-1.3451647,6.052624],[-2.1801797,-1.3359917,6.0189621],[-2.1996418,-1.3268193,5.985266],[-2.219003,-1.3176299,5.9515166],[-2.2382647,-1.3084241,5.9177146],[-2.2574035,-1.2991922,5.8838501],[-2.2764246,-1.2899365,5.8499258],[-2.2953486,-1.2806654,5.8159515],[-2.3141612,-1.2713737,5.781921],[-2.3327982,-1.2620374,5.7478061],[-2.3512695,-1.2526605,5.7136121],[-2.3695841,-1.2432464,5.6793445],[-2.3877357,-1.2337932,5.645001],[-2.4057115,-1.2242973,5.6105767],[-2.4234964,-1.2147542,5.5760666],[-2.4410121,-1.205138,5.5414392],[-2.458277,-1.1954558,5.5067045],[-2.4753335,-1.1857212,5.4718816],[-2.4921524,-1.1759261,5.4369601],[-2.5086531,-1.1660483,5.4019105],[-2.5248339,-1.1560879,5.366735],[-2.5406388,-1.146029,5.3314175],[-2.5560762,-1.1358759,5.2959642],[-2.5711718,-1.1256378,5.2603888],[-2.5858678,-1.1153018,5.2246744],[-2.5999767,-1.1048273,5.1887648],[-2.6135424,-1.0942253,5.1526826],[-2.6266374,-1.083508,5.1164619],[-2.639169,-1.0726639,5.0800798],[-2.6509144,-1.0616944,5.043474],[-2.6618776,-1.0505443,5.006679],[-2.6719542,-1.038985,4.9697597],[-2.6811246,-1.0271838,4.9326801],[-2.689524,-1.0152994,4.895444],[-2.6966413,-1.0036436,4.8578744],[-2.7008548,-.9933266,4.8194918],[-2.7030962,-.9838408,4.7807174],[-2.7046263,-.9745079,4.7418761],[-2.7056523,-.9652812,4.7029891],[-2.7074381,-.9556258,4.6642356],[-2.7095459,-.9457442,4.625555],[-2.7116742,-.9357942,4.5868916],[-2.7138837,-.9257517,4.5482567],[-2.7161571,-.9156417,4.5096446],[-2.7184949,-.9054632,4.4710538],[-2.7208901,-.8952247,4.4324821],[-2.7233373,-.8849337,4.3939277],[-2.7258229,-.8746078,4.3553852],[-2.7283475,-.8642464,4.3168548],[-2.7309069,-.8538554,4.2783346],[-2.7334988,-.8434377,4.2398238],[-2.7361183,-.8329997,4.2013203],[-2.7387627,-.8225456,4.1628229],[-2.7414254,-.8120855,4.1243284],[-2.7441068,-.8016184,4.0858372],[-2.7468067,-.7911448,4.0473489],[-2.7495205,-.7806718,4.0088614],[-2.7522413,-.7702109,3.9703713],[-2.7549697,-.7597612,3.9318789],[-2.7577058,-.7493229,3.8933833],[-2.7604451,-.7389038,3.8548824],[-2.7631826,-.7285129,3.8163751],[-2.7659161,-.7181546,3.7778585],[-2.7686418,-.7078368,3.7393296],[-2.7713572,-.6975645,3.7007884],[-2.7740611,-.6873402,3.6622333],[-2.7767451,-.6771814,3.6236594],[-2.7794017,-.6671026,3.5850632],[-2.7820219,-.6571238,3.5464384],[-2.7845955,-.6472669,3.5077789],[-2.787114,-.6375488,3.4690805],[-2.7895472,-.6280378,3.4303258],[-2.7919476,-.6186073,3.3915491]]},{id:"thumb-ulnar",name:"Thumb ulnar digital branch",kind:"artery",layer:"superficial",from:"thumb-fork",to:null,parent:null,parentAt:null,r0:.018,r1:.0095,points:[[-1.5641454,-1.5753302,6.9546634],[-1.5442817,-1.5762588,6.9214126],[-1.5218426,-1.5777117,6.8867839],[-1.4995618,-1.5792778,6.8532961],[-1.4775961,-1.5807467,6.8197368],[-1.45606,-1.5818665,6.7845074],[-1.4375762,-1.5820561,6.7486673],[-1.4264534,-1.5800787,6.711909],[-1.4357057,-1.5723658,6.6746556],[-1.4576062,-1.5619261,6.6428384],[-1.4748937,-1.5524369,6.6080272],[-1.4923496,-1.5430687,6.5732752],[-1.5102789,-1.5339002,6.5386912],[-1.5284948,-1.5248633,6.5042257],[-1.5469082,-1.5159243,6.4698531],[-1.5654755,-1.5070628,6.4355374],[-1.5841318,-1.4982567,6.4012545],[-1.6029106,-1.4895178,6.3670218],[-1.6218356,-1.4808546,6.3328506],[-1.6408232,-1.4722361,6.2987027],[-1.6598421,-1.4636508,6.2645638],[-1.6789136,-1.4551058,6.2304443],[-1.6980442,-1.446603,6.1963471],[-1.7172005,-1.4381305,6.162257],[-1.7363811,-1.4296877,6.1281731],[-1.7555407,-1.4212581,6.0940741],[-1.7746743,-1.4128401,6.0599578],[-1.7938122,-1.4044437,6.0258385],[-1.8129534,-1.3960684,5.9917157],[-1.8320426,-1.3876959,5.9575633],[-1.8510807,-1.3793265,5.9233819],[-1.8700582,-1.3709566,5.8891665],[-1.8889766,-1.3625866,5.8549181],[-1.907846,-1.3542203,5.8206424],[-1.9266511,-1.3458527,5.7863316],[-1.9453346,-1.3374666,5.7519588],[-1.9639111,-1.3290664,5.7175316],[-1.9823992,-1.3206575,5.6830589],[-2.0007826,-1.3122356,5.6485334],[-2.0190464,-1.3037967,5.6139486],[-2.037167,-1.2953344,5.5792941],[-2.0550973,-1.2868362,5.54455],[-2.0728645,-1.2783099,5.5097289],[-2.0904992,-1.2697639,5.4748453],[-2.1079418,-1.2611834,5.4398747],[-2.1251606,-1.2525598,5.4048018],[-2.1421383,-1.2438906,5.3696239],[-2.15886,-1.2351724,5.3343358],[-2.1753246,-1.226406,5.2989391],[-2.1915519,-1.2175966,5.2634428],[-2.2074184,-1.2087161,5.2278024],[-2.2228862,-1.1997563,5.1920062],[-2.2379931,-1.1907293,5.1560733],[-2.2527588,-1.1816413,5.1200146],[-2.2669951,-1.1724485,5.0837702],[-2.2806847,-1.1631487,5.0473416],[-2.2937923,-1.1537441,5.010727],[-2.306307,-1.1442363,4.9739349],[-2.3180376,-1.1345668,4.9369251],[-2.3289339,-1.1247348,4.8996973],[-2.3380338,-1.114677,4.8620649],[-2.345636,-1.1044042,4.8241512],[-2.3533495,-1.0938776,4.786328],[-2.3611729,-1.0830862,4.7486017],[-2.3701307,-1.0719081,4.7112452],[-2.37965,-1.0604629,4.6741096],[-2.3885457,-1.0490261,4.6368116],[-2.3971471,-1.0375402,4.5994588],[-2.405627,-1.0260003,4.5621012],[-2.4139648,-1.014412,4.5247244],[-2.4221805,-1.0027837,4.4873318],[-2.4302907,-.9911228,4.4499267],[-2.4383193,-.9794385,4.4125115],[-2.4462711,-.967733,4.3750864],[-2.4541537,-.9560091,4.3376524],[-2.4619756,-.9442704,4.3002104],[-2.4697402,-.932518,4.2627607],[-2.4774624,-.9207583,4.2253045],[-2.4851488,-.9089945,4.1878423],[-2.4928004,-.8972266,4.1503743],[-2.5004158,-.8854539,4.1129003],[-2.5080121,-.8736846,4.0754214],[-2.5155928,-.8619202,4.0379378],[-2.5231583,-.850161,4.0004496],[-2.5307078,-.8384066,3.9629565],[-2.5382569,-.8266649,3.9254594],[-2.545806,-.8149363,3.8879584],[-2.5533612,-.8032242,3.8504533],[-2.560923,-.7915289,3.812944],[-2.5685005,-.7798557,3.7754313],[-2.5760955,-.7682058,3.7379151],[-2.5837252,-.7565892,3.7003953],[-2.5913896,-.7450063,3.6628722],[-2.5990938,-.7334607,3.6253459],[-2.6068462,-.7219575,3.5878166],[-2.6146697,-.7105109,3.5502843],[-2.6225761,-.699129,3.5127498],[-2.630598,-.6878337,3.4752139],[-2.6387428,-.6766292,3.437677],[-2.6470685,-.6655556,3.4001414],[-2.655472,-.6545385,3.3626062]]},{id:"dorsal-network",name:"Selected dorsal venous network",kind:"vein",layer:"dorsal",from:"dorsal-radial",to:"dorsal-ulnar",parent:null,parentAt:null,r0:.031,r1:.034,points:[[-.55,-.615878,7.55],[-.5270351,-.6025552,7.5294994],[-.5033171,-.5895375,7.5096642],[-.4788957,-.5768263,7.4904875],[-.4538236,-.5644244,7.4719644],[-.4281462,-.5523309,7.4540843],[-.4019005,-.5405412,7.4368316],[-.3751263,-.5290527,7.4201938],[-.3478608,-.5178621,7.4041579],[-.3201438,-.5069678,7.3887133],[-.2920045,-.4963641,7.373844],[-.26347,-.4860457,7.3595346],[-.2345679,-.4760078,7.3457714],[-.2053238,-.4662459,7.3325408],[-.1757615,-.456755,7.3198294],[-.1459028,-.4475306,7.3076241],[-.1157681,-.4385677,7.2959124],[-.085376,-.4298619,7.284682],[-.054744,-.4214086,7.273921],[-.0238879,-.4132034,7.2636183],[.0071772,-.405242,7.2537628],[.0384377,-.3975204,7.2443444],[.0698808,-.3900348,7.2353531],[.1014945,-.3827813,7.2267796],[.1332679,-.3757566,7.218615],[.1651905,-.3689572,7.2108509],[.1972527,-.3623801,7.2034794],[.2294455,-.3560224,7.196493],[.2617604,-.3498813,7.1898845],[.2941893,-.3439544,7.1836475],[.3267246,-.3382393,7.1777757],[.3593566,-.3327343,7.1722638],[.3920799,-.3274372,7.167106],[.4248895,-.322346,7.1622971],[.4577794,-.3174591,7.1578323],[.4907438,-.312775,7.1537074],[.5237769,-.3082927,7.1499184],[.5568735,-.304011,7.1464616],[.5900264,-.2999293,7.1433339],[.6232317,-.2960468,7.1405322],[.6564859,-.2923627,7.1380535],[.6897843,-.2888767,7.1358955],[.7231222,-.2855886,7.1340562],[.7564952,-.2824984,7.1325336],[.7898979,-.2796063,7.1313262],[.823327,-.2769125,7.1304328],[.8567788,-.2744174,7.1298524],[.890249,-.2721217,7.1295841],[.9237332,-.2700263,7.1296276],[.9572272,-.268132,7.1299827],[.9907278,-.26644,7.1306494],[1.0242305,-.2649516,7.1316283],[1.057731,-.2636685,7.1329197],[1.0912249,-.2625922,7.1345248],[1.1247077,-.2617248,7.1364446],[1.1581758,-.2610681,7.1386805],[1.1916262,-.2606246,7.1412346],[1.2250525,-.2603968,7.1441086],[1.2584499,-.2603872,7.1473048],[1.2918133,-.260599,7.1508259],[1.3251376,-.2610351,7.1546747],[1.3584175,-.261699,7.1588544],[1.3916512,-.2625944,7.1633689],[1.4248301,-.2637251,7.1682218],[1.4579476,-.2650952,7.1734171],[1.4909973,-.2667091,7.1789594],[1.5239724,-.2685714,7.1848534],[1.556866,-.2706872,7.1911043],[1.5896705,-.2730617,7.1977177],[1.6223779,-.2757004,7.2046994],[1.6549799,-.2786092,7.2120557],[1.6874694,-.2817947,7.2197938],[1.7198356,-.2852632,7.2279205],[1.7520671,-.2890216,7.2364431],[1.7841527,-.2930772,7.2453692],[1.8160805,-.2974377,7.2547072],[1.8478375,-.302111,7.2644656],[1.8794101,-.3071057,7.2746535],[1.9107831,-.3124304,7.2852801],[1.9419406,-.3180944,7.2963553],[1.972865,-.3241072,7.3078891],[2.0035376,-.3304788,7.3198918],[2.033938,-.3372193,7.3323739],[2.0640486,-.3443405,7.3453482],[2.0938422,-.3518523,7.3588242],[2.1232931,-.3597659,7.3728129],[2.1523734,-.3680925,7.387325],[2.1810536,-.3768433,7.4023713],[2.2093016,-.3860296,7.4179622],[2.2370833,-.3956626,7.4341074],[2.2643685,-.4057555,7.4508201],[2.2911139,-.4163175,7.4681063],[2.317276,-.4273576,7.4859716],[2.342811,-.4388846,7.5044216],[2.3676774,-.4509084,7.5234631],[2.3918268,-.4634356,7.5430979],[2.4152053,-.4764689,7.5633218],[2.4377626,-.4900114,7.5841315],[2.4594516,-.5040669,7.6055248],[2.4802144,-.5186296,7.6274855],[2.5,-.533695,7.65]]},{id:"dorsal-index",name:"index dorsal digital and metacarpal venous tributary",kind:"vein",layer:"dorsal",from:null,to:"index-venous-drain",parent:"dorsal-network",parentAt:.17,r0:.0085,r1:.024,points:[[.0048086,.0355439,.215778],[.0049461,.0373135,.2866796],[.00503,.0361794,.3575893],[.0050704,.0327018,.4284266],[.0050812,.0276195,.4991677],[.0050702,.021368,.5698153],[.0050435,.0142556,.6403815],[.0050058,.0065358,.710884],[.0049613,-.0015762,.7813425],[.0049132,-.0099153,.8517746],[.0048641,-.0183531,.9221949],[.0048166,-.0267574,.9926192],[.0047749,-.0349171,1.0630722],[.0047427,-.0426619,1.133572],[.0047237,-.0498002,1.2041357],[.004723,-.0560971,1.274779],[.0047473,-.0612366,1.3455157],[.0048076,-.0646813,1.4163547],[.0049499,-.0646473,1.4872664],[.0051059,-.0630091,1.5581691],[.0051884,-.0627039,1.6290919],[.005248,-.0635238,1.7000108],[.0052929,-.0650534,1.7709182],[.0053266,-.0671078,1.8418123],[.0053518,-.0695555,1.9126941],[.0053707,-.0722948,1.9835651],[.0053855,-.0752303,2.0544284],[.0053977,-.0782949,2.1252862],[.0054083,-.0814445,2.1961402],[.0054185,-.0846276,2.2669928],[.0054296,-.0877883,2.3378464],[.0054428,-.0908677,2.4087035],[.0054596,-.0938169,2.4795662],[.0054811,-.0965752,2.5504365],[.0055097,-.0990522,2.6213172],[.005548,-.1011375,2.6922105],[.0055992,-.1027005,2.763117],[.0056749,-.1033904,2.8340374],[.0057672,-.103107,2.9049601],[.0058411,-.1026083,2.9758822],[.0058796,-.1027384,3.0468055],[.0059026,-.1040109,3.1177178],[.0059141,-.105855,3.1886177],[.0059166,-.1081598,3.2595042],[.0059118,-.110831,3.3303779],[.0059017,-.1137777,3.4012407],[.0058879,-.1169089,3.4720955],[.0058712,-.1201854,3.5429438],[.0058526,-.123562,3.6137874],[.0058333,-.1269781,3.6846291],[.0058141,-.1303911,3.755471],[.0057955,-.1337769,3.8263142],[.0057788,-.1370709,3.8971617],[.0057652,-.1402157,3.9680159],[.0057554,-.1431715,4.0388783],[.0057511,-.1458677,4.109751],[.0057541,-.1482005,4.1806366],[.005767,-.1500558,4.2515362],[.0057935,-.1512532,4.32245],[.0058421,-.1513837,4.3933728],[.0058639,-.1509505,4.4642952],[.0052774,-.1525378,4.5351967],[.0041348,-.1558742,4.6060322],[.0026122,-.1604071,4.6767942],[8115e-7,-.1658155,4.7474886],[-.0012015,-.1718932,4.8181229],[-.0033818,-.1784986,4.8887049],[-.0056967,-.1855286,4.9592416],[-.0081214,-.1929058,5.0297392],[-.0106367,-.2005696,5.100203],[-.0132272,-.2084715,5.1706378],[-.01588,-.2165715,5.2410478],[-.0185845,-.2248361,5.3114367],[-.0213316,-.2332365,5.3818079],[-.0241132,-.2417476,5.4521645],[-.0269222,-.250347,5.5225092],[-.0297521,-.2590145,5.5928447],[-.032597,-.2677314,5.6631735],[-.0354512,-.2764802,5.7334979],[-.0383093,-.2852443,5.8038203],[-.0411663,-.2940074,5.8741429],[-.0440169,-.3027535,5.9444679],[-.046856,-.3114665,6.0147974],[-.0496782,-.3201301,6.0851337],[-.0524782,-.3287272,6.155479],[-.0552501,-.3372398,6.2258358],[-.0579876,-.3456487,6.2962063],[-.0606839,-.3539327,6.3665933],[-.0633316,-.3620685,6.4369993],[-.0659221,-.3700301,6.5074274],[-.0684457,-.3777874,6.5778808],[-.0708911,-.3853054,6.6483628],[-.073245,-.3925431,6.7188772],[-.0754911,-.3994504,6.7894283],[-.0776095,-.4059659,6.8600205],[-.079575,-.412012,6.9306589],[-.0813548,-.4174875,7.0013487],[-.0829047,-.4222563,7.0720949],[-.0841625,-.4261269,7.1429015],[-.0850358,-.4288147,7.2137684],[-.085376,-.4298619,7.284682]]},{id:"dorsal-middle",name:"middle dorsal digital and metacarpal venous tributary",kind:"vein",layer:"dorsal",from:null,to:"middle-venous-drain",parent:"dorsal-network",parentAt:.4,r0:.0085,r1:.024,points:[[1.1214356,-2.9915242,5.439434],[1.1376489,-2.9669169,5.3733155],[1.1536501,-2.9362509,5.3097673],[1.1693454,-2.9000997,5.2490554],[1.1847701,-2.8604578,5.1904891],[1.1999784,-2.8184749,5.133518],[1.2150108,-2.7747893,5.0777913],[1.2299053,-2.7298728,5.0230127],[1.2447011,-2.6841229,4.9689009],[1.2594416,-2.6379193,4.9151607],[1.2741668,-2.5915871,4.8615269],[1.288914,-2.5454232,4.8077544],[1.303721,-2.4997363,4.7535926],[1.3186388,-2.4549697,4.6986978],[1.3337202,-2.4116583,4.6426938],[1.3490255,-2.3705529,4.585117],[1.3646076,-2.3326306,4.5254741],[1.3807354,-2.3053426,4.4605328],[1.3969931,-2.2777182,4.3957527],[1.4130942,-2.240707,4.3356864],[1.4294279,-2.1980347,4.279566],[1.4457649,-2.1510753,4.2269713],[1.4620124,-2.1007933,4.1775037],[1.4781153,-2.0479674,4.1307109],[1.494066,-1.9932026,4.0861472],[1.5098609,-1.9368552,4.0435417],[1.5254981,-1.8791878,4.0026781],[1.5409775,-1.8204157,3.9633576],[1.5562938,-1.7606839,3.925444],[1.5714376,-1.7000838,3.8888622],[1.5863981,-1.6386866,3.8535558],[1.6011619,-1.5765512,3.8194798],[1.6157023,-1.5137114,3.7866209],[1.6299818,-1.450168,3.7550253],[1.6439533,-1.3859078,3.7247708],[1.6575376,-1.3208724,3.6960345],[1.6708093,-1.2552921,3.6684092],[1.6830609,-1.188294,3.6439408],[1.6935092,-1.1192352,3.6250298],[1.7017543,-1.0482778,3.6135418],[1.7052831,-.9763244,3.6181817],[1.704592,-.9064307,3.6368697],[1.701131,-.8397367,3.6646982],[1.6952002,-.7771279,3.7004721],[1.6876961,-.7178919,3.7413771],[1.6790325,-.661592,3.7860355],[1.6694056,-.6079516,3.8336726],[1.6590557,-.5565014,3.8835241],[1.6481562,-.5067742,3.9349855],[1.6368069,-.4584964,3.9877143],[1.6250337,-.4116384,4.0416184],[1.6129899,-.3656746,4.0962288],[1.6006814,-.3206049,4.1515209],[1.5881354,-.2763483,4.2074139],[1.5754554,-.232535,4.2636249],[1.5626191,-.1892502,4.3202085],[1.5496862,-.1462818,4.3770113],[1.5367127,-.103427,4.4338905],[1.5236767,-.0607636,4.4908992],[1.5106812,-.0179207,4.5477822],[1.497752,.0251948,4.6044742],[1.4849031,.0686315,4.6609384],[1.4722733,.1128704,4.7168261],[1.4600005,.1583603,4.7717803],[1.4482853,.2057003,4.8252677],[1.4374257,.2556992,4.8764744],[1.4241224,.3005289,4.9315395],[1.4050488,.3305446,4.9944576],[1.3822379,.3473592,5.0609992],[1.3573119,.3540523,5.1285944],[1.3312315,.35328,5.1960983],[1.3045329,.3469626,5.2630748],[1.2775189,.3364373,5.3293974],[1.2503689,.322643,5.3950642],[1.2231943,.3062554,5.4601237],[1.1960681,.2877739,5.524641],[1.1690409,.267578,5.5886846],[1.1421499,.2459635,5.6523215],[1.1154241,.2231665,5.7156148],[1.0888878,.1993802,5.7786232],[1.0625628,.1747658,5.841402],[1.0364697,.1494612,5.904003],[1.0106292,.123587,5.966476],[.9850631,.0972512,6.0288689],[.9597947,.0705529,6.0912291],[.9348503,.0435855,6.1536039],[.9102595,.0164396,6.2160417],[.8860569,-.010794,6.2785928],[.8622831,-.0380221,6.3413105],[.8389864,-.0651451,6.4042524],[.8162258,-.0920533,6.4674819],[.7940739,-.1186219,6.53107],[.7726219,-.1447038,6.5950978],[.7519867,-.1701194,6.6596596],[.7323218,-.1946416,6.724866],[.7138348,-.2179715,6.7908492],[.6968155,-.2396986,6.8577665],[.6816865,-.2592319,6.925802],[.6690949,-.2756709,6.9951545],[.6600916,-.287555,7.0659684],[.6564859,-.2923627,7.1380535]]},{id:"dorsal-ring",name:"ring dorsal digital and metacarpal venous tributary",kind:"vein",layer:"dorsal",from:null,to:"ring-venous-drain",parent:"dorsal-network",parentAt:.66,r0:.0085,r1:.024,points:[[1.8074356,-2.5556702,6.5676032],[1.830824,-2.5475811,6.5080251],[1.8542033,-2.5349634,6.4492615],[1.8774583,-2.5175981,6.3916505],[1.9005474,-2.4970534,6.3350268],[1.9234814,-2.4742804,6.2791962],[1.9462675,-2.4497255,6.2240624],[1.9689234,-2.4237933,6.1695084],[1.9914852,-2.3969442,6.1153603],[2.0139778,-2.3694569,6.0615038],[2.0364225,-2.3415419,6.0078476],[2.0588409,-2.3133963,5.954301],[2.0812582,-2.2852402,5.9007595],[2.1036998,-2.2572916,5.8471196],[2.1261944,-2.2298086,5.7932619],[2.1487735,-2.2031019,5.7390503],[2.171465,-2.1775004,5.6843555],[2.1942922,-2.1533695,5.6290536],[2.2172891,-2.1313376,5.5729517],[2.2405,-2.1133337,5.5155317],[2.2638981,-2.0997089,5.4569809],[2.2874667,-2.0907831,5.3975938],[2.3116741,-2.0732777,5.3404935],[2.3364299,-2.0478692,5.2866315],[2.3618457,-2.0168591,5.2361093],[2.3872934,-1.981987,5.1881836],[2.4126622,-1.9440272,5.142611],[2.4378799,-1.9036027,5.09912],[2.4629195,-1.8612546,5.0573921],[2.4877648,-1.8173177,5.0172177],[2.5124031,-1.7720176,4.9784532],[2.5368288,-1.7255611,4.9409432],[2.561033,-1.6781118,4.9045484],[2.5849982,-1.6297639,4.8691924],[2.6087072,-1.5806006,4.8348011],[2.6321265,-1.5306782,4.8013168],[2.6552105,-1.4800153,4.7687237],[2.6779076,-1.4286195,4.7370185],[2.7001243,-1.3764477,4.7062546],[2.7218912,-1.3237908,4.6759982],[2.7426716,-1.2699246,4.6472391],[2.761504,-1.2137221,4.6218075],[2.7778803,-1.1547867,4.6013381],[2.789303,-1.0923211,4.5910812],[2.7934321,-1.028153,4.5954668],[2.7931153,-.9650755,4.6087419],[2.7887968,-.9043141,4.629871],[2.7812408,-.8464288,4.6573059],[2.771793,-.7908288,4.6886087],[2.7608011,-.7373031,4.7228908],[2.748531,-.6856879,4.7595907],[2.7352259,-.6357673,4.7982246],[2.721244,-.5869585,4.8380243],[2.7066201,-.5392564,4.8789202],[2.6914155,-.492592,4.9207912],[2.6758465,-.4465549,4.9632193],[2.659913,-.4011728,5.0062137],[2.6436713,-.3563498,5.0496774],[2.6272328,-.3118671,5.0934159],[2.6106226,-.2676876,5.1373962],[2.5938923,-.2237125,5.1815356],[2.577099,-.1798295,5.2257426],[2.5603336,-.1358674,5.2698817],[2.5436284,-.0917633,5.3139018],[2.5270475,-.0473963,5.3577036],[2.5107785,-.0024216,5.4009998],[2.4949769,.0434261,5.4435465],[2.4799448,.0906298,5.484864],[2.466331,.1401517,5.5239025],[2.4508066,.1873859,5.5649011],[2.4284004,.2246897,5.612394],[2.4002164,.2504725,5.664285],[2.3681848,.2655359,5.718159],[2.3339208,.2717775,5.7724273],[2.2984791,.2711396,5.8263083],[2.2624824,.2651984,5.8795019],[2.2262897,.2551368,5.9319422],[2.1901105,.2418265,5.983666],[2.1540709,.2259146,6.0347502],[2.11825,.2078895,6.0852845],[2.0827002,.1881278,6.1353597],[2.0474592,.1669267,6.1850634],[2.0125564,.1445256,6.234479],[1.9780177,.1211224,6.2836858],[1.9438681,.0968847,6.3327601],[1.9101339,.0719581,6.3817768],[1.8768451,.0464727,6.4308107],[1.8440361,.0205491,6.4799382],[1.8117489,-.0056976,6.5292396],[1.7800348,-.0321526,6.5788009],[1.7489578,-.0586963,6.6287169],[1.7185994,-.0851986,6.6790949],[1.6890654,-.1115107,6.7300591],[1.6604957,-.1374535,6.7817565],[1.6330805,-.1628005,6.8343658],[1.6070868,-.1872493,6.8881084],[1.5829047,-.2103728,6.9432621],[1.5611308,-.2315296,7.0001761],[1.5427322,-.2496898,7.0592645],[1.5293694,-.2630848,7.1209002],[1.5239724,-.2685714,7.1848534]]},{id:"dorsal-pinky",name:"pinky dorsal digital and metacarpal venous tributary",kind:"vein",layer:"dorsal",from:null,to:"pinky-venous-drain",parent:"dorsal-network",parentAt:.9,r0:.0085,r1:.024,points:[[2.672053,-1.8884797,7.1060807],[2.7062336,-1.8933783,7.0730306],[2.7386573,-1.8955358,7.0380006],[2.7693665,-1.8952782,7.0013779],[2.7988071,-1.8934168,6.9637718],[2.8272397,-1.8904195,6.9254693],[2.8548442,-1.8866075,6.8866365],[2.881738,-1.8821942,6.8473703],[2.9080241,-1.8773661,6.8077428],[2.9337942,-1.872294,6.7678081],[2.9591385,-1.8671779,6.7276073],[2.9841065,-1.8621571,6.6871596],[3.0087427,-1.8573781,6.64648],[3.0330896,-1.8530045,6.6055813],[3.057192,-1.8492775,6.5644743],[3.0810848,-1.8465092,6.5231701],[3.1047911,-1.8451806,6.4816903],[3.1283111,-1.8459552,6.4400907],[3.1515714,-1.8504505,6.3985861],[3.1757485,-1.8492647,6.357466],[3.2006305,-1.8407797,6.3175647],[3.2257553,-1.827555,6.2791283],[3.2508169,-1.8107825,6.2420566],[3.2757073,-1.7912144,6.2062563],[3.3003745,-1.7694075,6.17161],[3.3248023,-1.7458071,6.1379836],[3.3489971,-1.7207721,6.1052374],[3.3729656,-1.6945372,6.0732726],[3.3967125,-1.6672654,6.0420174],[3.4202434,-1.639089,6.0114077],[3.443563,-1.6101185,5.9813833],[3.4666676,-1.5804221,5.9519065],[3.4895458,-1.5500366,5.92296],[3.5121789,-1.5189804,5.8945377],[3.5345298,-1.487232,5.8666618],[3.5567627,-1.4553046,5.8388957],[3.5778347,-1.4209611,5.8132319],[3.5968439,-1.383029,5.7912701],[3.6135319,-1.3420329,5.7733447],[3.6242981,-1.2963136,5.7650891],[3.6304187,-1.2489461,5.7642203],[3.6327144,-1.201512,5.7693491],[3.6312117,-1.1550354,5.7803241],[3.62761,-1.1095817,5.7946258],[3.6220395,-1.065405,5.8119763],[3.6149103,-1.0224534,5.8316931],[3.606784,-.9803926,5.8528886],[3.5977087,-.939248,5.8754534],[3.5879215,-.89882,5.8989974],[3.577556,-.8589969,5.923313],[3.5667003,-.8197056,5.9482718],[3.5554483,-.7808441,5.9737232],[3.5438922,-.7423196,5.9995482],[3.5320835,-.7040762,6.0256751],[3.5200684,-.6660605,6.0520393],[3.5079412,-.6281643,6.0785239],[3.4957194,-.5903653,6.1051039],[3.4834902,-.5525595,6.1316707],[3.4713342,-.5146504,6.1581236],[3.4592575,-.4766302,6.1844532],[3.4474787,-.4382447,6.2103842],[3.4361442,-.3993383,6.2357297],[3.4255321,-.3596376,6.2601321],[3.4163588,-.3184927,6.2826582],[3.4053585,-.2783782,6.3061409],[3.3884851,-.2422689,6.3324466],[3.3659448,-.211349,6.3610227],[3.3386467,-.1861747,6.3910632],[3.3077513,-.1666334,6.4218176],[3.2743322,-.1521665,6.4527505],[3.2392229,-.1420536,6.4835496],[3.2030148,-.1355939,6.514064],[3.1661116,-.1321804,6.5442407],[3.1287866,-.1313133,6.5740797],[3.091226,-.132589,6.6036086],[3.0535591,-.1356829,6.6328675],[3.0158778,-.1403331,6.6619019],[2.9782494,-.1463261,6.6907588],[2.9407248,-.1534862,6.719485],[2.9033444,-.1616673,6.7481267],[2.8661416,-.1707461,6.7767293],[2.8291457,-.1806174,6.805338],[2.7923841,-.19119,6.8339982],[2.7558838,-.2023839,6.8627562],[2.7196724,-.2141272,6.8916601],[2.6837803,-.2263549,6.9207608],[2.6482414,-.2390058,6.950113],[2.6130952,-.2520219,6.9797767],[2.5783888,-.2653457,7.0098189],[2.5441793,-.2789185,7.0403164],[2.5105384,-.292678,7.0713574],[2.4775569,-.3065549,7.1030469],[2.4453536,-.3204681,7.1355109],[2.4140874,-.3343185,7.1689039],[2.3839779,-.3479772,7.2034186],[2.3553378,-.3612684,7.2392993],[2.3286337,-.3739365,7.2768556],[2.30459,-.3855894,7.3164748],[2.2843838,-.3955903,7.3585967],[2.2699693,-.402873,7.4035346],[2.2643685,-.4057555,7.4508201]]},{id:"dorsal-thumb",name:"Thumb dorsal venous tributary",kind:"vein",layer:"dorsal",from:null,to:"dorsal-radial",parent:null,parentAt:null,r0:.0085,r1:.024,points:[[-2.6609586,-.4449664,3.4201616],[-2.6541696,-.4590229,3.4688021],[-2.6474267,-.4732079,3.5174116],[-2.6407432,-.4875583,3.5659808],[-2.6341064,-.5020388,3.6145178],[-2.6275046,-.516617,3.6630304],[-2.6209312,-.5312745,3.7115228],[-2.6143766,-.5459855,3.7600017],[-2.6078396,-.5607469,3.8084676],[-2.6013184,-.5755534,3.8569218],[-2.5948073,-.5903897,3.9053683],[-2.5883042,-.6052507,3.9538083],[-2.5818074,-.6201317,4.002243],[-2.5753153,-.6350283,4.0506736],[-2.5688251,-.6499332,4.0991018],[-2.5623338,-.6648391,4.1475296],[-2.5558417,-.6797465,4.1959568],[-2.549346,-.6946481,4.2443853],[-2.5428432,-.7095351,4.2928174],[-2.5363328,-.7244066,4.3412532],[-2.5298124,-.7392563,4.3896943],[-2.5232787,-.7540762,4.4381428],[-2.5167276,-.768856,4.4866012],[-2.5101568,-.7835902,4.5350707],[-2.5035646,-.7982744,4.5835526],[-2.4969375,-.8128798,4.6320535],[-2.4902793,-.8274027,4.6805748],[-2.4836134,-.841858,4.7291154],[-2.4770395,-.8563583,4.7776547],[-2.4701832,-.8704056,4.8262842],[-2.4613662,-.8815104,4.8753547],[-2.4510712,-.8914527,4.9243915],[-2.4392973,-.9008535,4.9732017],[-2.4255207,-.9104903,5.0214364],[-2.4103238,-.9200486,5.0692609],[-2.3939731,-.9294441,5.1167362],[-2.3767172,-.9387333,5.1639108],[-2.3585781,-.9479138,5.2107746],[-2.3395995,-.9569869,5.2573259],[-2.320069,-.9659884,5.3036626],[-2.2999405,-.9749104,5.349758],[-2.2791902,-.9837473,5.3955935],[-2.2580227,-.9925267,5.4412488],[-2.236445,-1.0012486,5.486723],[-2.21447,-1.0099138,5.5320172],[-2.1921205,-1.0185251,5.5771383],[-2.1694563,-1.0270908,5.6221109],[-2.1465663,-1.0356244,5.666975],[-2.1233888,-1.0441155,5.7116994],[-2.0999535,-1.0525686,5.7562965],[-2.0763145,-1.0609922,5.8007916],[-2.0525222,-1.0693943,5.8452089],[-2.0285746,-1.0777745,5.8895469],[-2.0044308,-1.0861257,5.9337838],[-1.9801782,-1.0944628,5.9779639],[-1.9558354,-1.1027891,6.0220963],[-1.9314041,-1.1111046,6.0661819],[-1.906883,-1.1194092,6.1102197],[-1.8822883,-1.1277059,6.1542177],[-1.857708,-1.1360109,6.1982224],[-1.833102,-1.1443167,6.2422126],[-1.808467,-1.1526227,6.2861864],[-1.7838623,-1.1609404,6.3301751],[-1.7593278,-1.1692773,6.3741992],[-1.7348892,-1.1776383,6.4182721],[-1.7105014,-1.186015,6.4623702],[-1.6862641,-1.1944268,6.5065444],[-1.6622509,-1.2028881,6.5508315],[-1.6383992,-1.2113861,6.5951987],[-1.6148131,-1.2199417,6.6396969],[-1.5915802,-1.2285717,6.6843661],[-1.5690489,-1.2373448,6.7293643],[-1.5470048,-1.2462162,6.7745852],[-1.5251823,-1.2551317,6.8199046],[-1.4925238,-1.2415023,6.8540743],[-1.4562731,-1.21744,6.8808406],[-1.4200225,-1.1933777,6.9076067],[-1.3837718,-1.1693153,6.9343729],[-1.3475205,-1.1452526,6.9611396],[-1.3112698,-1.1211903,6.9879058],[-1.2750187,-1.0971277,7.0146723],[-1.2387677,-1.0730652,7.0414387],[-1.2025169,-1.0490028,7.068205],[-1.1662659,-1.0249403,7.0949714],[-1.130015,-1.0008778,7.1217378],[-1.093764,-.9768153,7.1485042],[-1.0575132,-.9527528,7.1752706],[-1.0212621,-.9286902,7.2020371],[-.9850113,-.9046279,7.2288033],[-.9487602,-.8805653,7.2555698],[-.9125092,-.8565027,7.2823363],[-.8762586,-.8324405,7.3091024],[-.8400073,-.8083777,7.335869],[-.8037565,-.7843154,7.3626353],[-.7675054,-.7602528,7.3894018],[-.7312545,-.7361903,7.4161682],[-.6950038,-.712128,7.4429344],[-.658753,-.6880655,7.4697007],[-.6225017,-.6640029,7.4964673],[-.586251,-.6399405,7.5232336],[-.55,-.615878,7.55]]},{id:"cephalic",name:"Cephalic radial outflow",kind:"vein",layer:"dorsal",from:"dorsal-radial",to:null,parent:null,parentAt:null,r0:.034,r1:.039,points:[[-.55,-.615878,7.55],[-.5499563,-.6185618,7.5583475],[-.5498246,-.6212021,7.5667035],[-.549604,-.6237994,7.5750721],[-.5492934,-.6263529,7.5834526],[-.5488922,-.6288601,7.59184],[-.5483993,-.6313219,7.6002394],[-.547814,-.633736,7.6086459],[-.5471357,-.636101,7.6170569],[-.5463634,-.6384172,7.6254763],[-.5454965,-.6406827,7.6339],[-.5445348,-.6428962,7.6423255],[-.5434774,-.6450571,7.6507534],[-.5423236,-.6471649,7.6591844],[-.5410735,-.6492176,7.6676138],[-.5397268,-.6512144,7.6760406],[-.5382828,-.6531547,7.6844651],[-.5367413,-.6550377,7.692887],[-.5351025,-.656862,7.7013025],[-.5333664,-.6586268,7.7097105],[-.5315329,-.6603311,7.7181098],[-.5296021,-.6619744,7.7265003],[-.5275739,-.6635559,7.7348806],[-.525449,-.6650745,7.7432481],[-.5232278,-.6665295,7.7516015],[-.5209107,-.6679203,7.7599395],[-.5184983,-.6692461,7.7682608],[-.5159911,-.6705064,7.7765642],[-.5133895,-.6717007,7.784849],[-.5106946,-.6728283,7.7931136],[-.5079073,-.6738887,7.8013563],[-.5050286,-.6748815,7.8095757],[-.5020594,-.6758062,7.8177708],[-.4990008,-.6766625,7.8259404],[-.4958542,-.6774501,7.8340834],[-.4926205,-.6781686,7.8421985],[-.4893013,-.6788179,7.8502849],[-.4858978,-.6793977,7.8583415],[-.4824114,-.679908,7.8663673],[-.4788437,-.6803485,7.8743615],[-.4751962,-.6807193,7.8823231],[-.4714705,-.6810204,7.8902514],[-.4676682,-.6812517,7.8981456],[-.463791,-.6814133,7.9060051],[-.4598406,-.6815052,7.9138292],[-.4558187,-.6815278,7.9216173],[-.4517272,-.681481,7.9293689],[-.4475678,-.681365,7.9370836],[-.4433424,-.6811802,7.9447611],[-.4390528,-.6809267,7.9524009],[-.4347009,-.6806048,7.9600028],[-.4302887,-.6802148,7.9675665],[-.4258179,-.679757,7.9750921],[-.4212904,-.6792317,7.9825792],[-.4167083,-.6786393,7.990028],[-.4120734,-.6779802,7.9974385],[-.4073877,-.6772547,8.0048106],[-.4026531,-.6764631,8.0121446],[-.3978714,-.675606,8.0194406],[-.3930446,-.6746836,8.0266988],[-.3881747,-.6736964,8.0339196],[-.3832636,-.6726448,8.0411032],[-.3783131,-.6715291,8.0482501],[-.3733252,-.6703499,8.0553606],[-.3683017,-.6691074,8.0624351],[-.3632445,-.6678021,8.0694746],[-.3581554,-.6664343,8.0764792],[-.3530366,-.6650045,8.0834495],[-.3478897,-.663513,8.0903862],[-.3427167,-.6619602,8.0972899],[-.3375195,-.6603465,8.1041612],[-.3322999,-.6586721,8.111001],[-.3270598,-.6569375,8.1178099],[-.3218011,-.655143,8.1245888],[-.3165255,-.6532887,8.1313387],[-.3112348,-.651375,8.1380605],[-.3059312,-.6494022,8.1447547],[-.3006164,-.6473706,8.1514224],[-.2952924,-.6452803,8.1580645],[-.2899612,-.6431317,8.1646818],[-.2846246,-.6409249,8.1712755],[-.2792842,-.6386599,8.177847],[-.2739423,-.636337,8.1843971],[-.2686008,-.6339564,8.1909267],[-.263262,-.6315182,8.1974368],[-.2579279,-.6290225,8.2039286],[-.2526002,-.6264692,8.2104036],[-.2472809,-.6238583,8.2168633],[-.2419726,-.62119,8.2233082],[-.2366777,-.6184644,8.2297396],[-.2313984,-.6156815,8.2361586],[-.2261361,-.6128406,8.242568],[-.2208941,-.6099422,8.2489678],[-.215675,-.6069864,8.2553591],[-.2104811,-.6039727,8.2617439],[-.2053144,-.6009007,8.2681244],[-.2001786,-.5977707,8.2745008],[-.1950766,-.5945827,8.2808744],[-.1900101,-.5913356,8.2872487],[-.1849834,-.5880299,8.2936235],[-.18,-.5846656,8.3]]},{id:"basilic",name:"Basilic ulnar outflow",kind:"vein",layer:"dorsal",from:"dorsal-ulnar",to:null,parent:null,parentAt:null,r0:.034,r1:.039,points:[[2.5,-.533695,7.65],[2.4943193,-.5357702,7.6568099],[2.4886348,-.5378479,7.6636107],[2.4829418,-.5399299,7.6704078],[2.4772444,-.5420145,7.6771964],[2.4715391,-.544103,7.6839803],[2.4658286,-.5461944,7.6907567],[2.4601113,-.5482893,7.6975274],[2.4543876,-.5503875,7.7042916],[2.4486582,-.5524887,7.7110486],[2.4429212,-.5545937,7.7178006],[2.4371795,-.5567011,7.7245442],[2.4314294,-.5588125,7.7312836],[2.4256741,-.5609266,7.7380151],[2.4199123,-.5630438,7.7447402],[2.4141433,-.5651644,7.7514597],[2.4083692,-.5672875,7.7581709],[2.402587,-.5694142,7.7648775],[2.396799,-.5715437,7.7715767],[2.3910055,-.5736757,7.7782682],[2.3852035,-.5758114,7.7849554],[2.3793961,-.5779496,7.7916345],[2.3735827,-.5800904,7.7983065],[2.3677611,-.5822345,7.8049737],[2.3619341,-.5843811,7.811633],[2.3561011,-.5865301,7.8182849],[2.3502597,-.5886825,7.8249321],[2.3444126,-.5908371,7.8315717],[2.3385596,-.592994,7.8382037],[2.3326989,-.5951539,7.8448302],[2.3268315,-.5973163,7.8514502],[2.320958,-.5994809,7.8580626],[2.3150786,-.6016475,7.8646677],[2.3091908,-.6038171,7.8712679],[2.3032968,-.6059889,7.8778609],[2.2973966,-.6081626,7.8844466],[2.2914901,-.6103382,7.8910251],[2.2855762,-.6125162,7.8975976],[2.2796552,-.6146964,7.904164],[2.2737278,-.6168783,7.9107232],[2.2677939,-.619062,7.9172754],[2.2618537,-.6212473,7.9238205],[2.2559068,-.6234343,7.9303589],[2.249952,-.6256233,7.9368918],[2.2439907,-.6278138,7.9434178],[2.2380228,-.6300057,7.9499369],[2.2320484,-.6321989,7.9564492],[2.2260673,-.6343933,7.9629547],[2.2200795,-.6365888,7.9694535],[2.2140851,-.6387854,7.9759457],[2.2080839,-.6409829,7.9824313],[2.202076,-.6431813,7.9889104],[2.1960609,-.6453806,7.9953833],[2.1900391,-.6475806,8.0018499],[2.1840106,-.6497811,8.0083099],[2.1779754,-.6519819,8.0147634],[2.1719335,-.654183,8.0212106],[2.165885,-.6563842,8.0276513],[2.1598298,-.6585854,8.0340857],[2.153768,-.6607865,8.0405139],[2.1476996,-.6629872,8.0469357],[2.1416245,-.6651876,8.0533516],[2.1355423,-.6673875,8.0597617],[2.1294536,-.6695866,8.0661658],[2.1233583,-.6717848,8.0725639],[2.1172565,-.6739818,8.078956],[2.1111483,-.6761775,8.0853423],[2.1050337,-.6783717,8.0917226],[2.0989128,-.6805642,8.0980971],[2.0927858,-.6827547,8.1044658],[2.0866515,-.6849434,8.1108299],[2.0805106,-.6871298,8.1171888],[2.0743638,-.6893136,8.1235421],[2.0682111,-.6914945,8.1298899],[2.0620526,-.6936722,8.1362322],[2.0558864,-.6958471,8.1425712],[2.0497146,-.6980183,8.1489048],[2.0435375,-.7001855,8.1552331],[2.0373539,-.7023487,8.1615574],[2.0311638,-.7045076,8.167878],[2.0249689,-.7066615,8.1741934],[2.0187676,-.7088105,8.1805054],[2.0125603,-.7109542,8.186814],[2.0063487,-.7130917,8.1931177],[2.0001298,-.7152238,8.1994198],[1.9939067,-.7173488,8.2057175],[1.9876777,-.7194672,8.2120128],[1.9814438,-.7215782,8.2183052],[1.9752047,-.7236814,8.2245953],[1.9689608,-.7257764,8.2308831],[1.9627119,-.7278627,8.2371693],[1.9564589,-.7299396,8.2434533],[1.9502005,-.7320072,8.2497371],[1.943939,-.734064,8.2560186],[1.937672,-.7361105,8.2623009],[1.9314017,-.7381453,8.2685824],[1.9251285,-.7401678,8.2748633],[1.9188503,-.7421781,8.2811462],[1.9125693,-.7441748,8.2874296],[1.9062858,-.7461571,8.293714],[1.9,-.7481245,8.3]]}]}});var Qc=Ct(()=>{});async function Ld(){let i=new Yo,[e,t]=await Promise.all([i.loadAsync(new URL(Td,import.meta.url).href),i.loadAsync(new URL(Rd,import.meta.url).href)]),n=new yt;n.name="Volumetric mesh hand with illustrative vasculature";let r={uContactLight:{value:0},uFingerOffset:{value:0}},s=new ot({color:5021331,emissive:731429,emissiveIntensity:.2,transparent:!0,opacity:.19,roughness:.52,metalness:.08,depthWrite:!1,side:Qt});s.onBeforeCompile=c=>{Object.assign(c.uniforms,r),c.vertexShader=`varying vec3 vHandPosition;
`+c.vertexShader,c.vertexShader=c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vHandPosition=transformed;`),c.fragmentShader=`varying vec3 vHandPosition;
uniform float uContactLight;
uniform float uFingerOffset;
`+c.fragmentShader,c.fragmentShader=c.fragmentShader.replace("#include <opaque_fragment>",`
      float edge=pow(1.0-abs(dot(normalize(normal),normalize(vViewPosition))),2.2);
      diffuseColor.a*=.28+edge*.72;
      float contact=1.0-smoothstep(.03,.22,abs(vHandPosition.z*${.96}+uFingerOffset-2.34));
      outgoingLight+=vec3(.2,.5,.4)*contact*uContactLight*.4;
      #include <opaque_fragment>
    `)},e.scene.traverse(c=>{c.isMesh&&(c.material=s,c.castShadow=!1,c.receiveShadow=!1,c.renderOrder=3)}),n.add(e.scene);let o;t.scene.traverse(c=>{c.isMesh&&(o=c)}),o.updateMatrixWorld(!0);let a=new wn(new Uo(o.geometry),new bn({color:8638397,transparent:!0,opacity:.13,depthWrite:!1,depthTest:!0}));a.name="Anatomical hand mesh",a.renderOrder=4,n.add(a);let l=Cd(zd);return n.add(l.group),{finger:n,fingerLight:r,updateAnatomy:c=>{l.arterial.emissiveIntensity=.025+(c.contact?.018:0)*(1+Math.sin(c.elapsed*Math.PI*2*1.2))}}}var Dd=Ct(()=>{Sn();Md();Sd();Ed();Id();Pd();Qc()});function Nd(){let i=new T().fromArray(ea.emitter),e=new T().fromArray(ea.detector);return[[-.045,-.115,1.36],[0,-.005,1.58],[.045,.075,1.8]].map((n,r)=>{let s=new T().fromArray(n),o=new Li(i.clone(),new T(-.205,-.2,1.48+(r-1)*.09),s.clone().add(new T(-.1,-.025,-.075)),s.clone()),a=new Li(s.clone(),s.clone().add(new T(.105,-.035,.075)),new T(.205,-.2,1.66+(r-1)*.09),e.clone());return{outgoing:o,returned:a,scatter:s,primary:r===1}})}var Tn,ea,Bd=Ct(()=>{Sn();Tn=Object.freeze({outgoing:16765579,returned:9035758,scatter:14213852}),ea=Object.freeze({emitter:[-.23,-.363,1.57],detector:[.24,-.363,1.57],scatter:[0,-.005,1.58]})});function Ud(i,e){let t=new Set(e),n=[],r=new bn({color:9099463,transparent:!0,opacity:0,depthWrite:!1});i.traverse(b=>{b.isMesh&&t.has(b.material)&&n.push(b)});let s=[...t].map(b=>({material:b,opacity:b.opacity,depthWrite:b.depthWrite}));for(let{material:b}of s)b.transparent=!0;for(let b of n){let v=new wn(new Mr(b.geometry,5),r);if(v.name="Case inspection mesh",v.renderOrder=5,b.add(v),b.geometry.type==="BoxGeometry"){b.geometry.computeBoundingBox();let R=b.geometry.boundingBox,k=R.getSize(new T),U=R.getCenter(new T),B=new wn(new Mr(new Ut(k.x,k.y,k.z)),r);B.position.copy(U),B.renderOrder=5,b.add(B)}}let o=new yt;o.name="Reflective PPG optical chamber",i.add(o);let a=Object.fromEntries(Object.entries(ea).map(([b,v])=>[b,new T().fromArray(v)])),l=new Ie(new Ut(1.02,.038,1.05),new ot({color:1059880,metalness:.08,roughness:.65}));l.position.set(0,-.478,1.57),l.name="Optical sensor board",o.add(l);let c=new ot({color:3293759,metalness:.18,roughness:.45}),h=new Ie(new Mn(.091,.091,.081,24),c);h.position.set(-.23,-.4185,1.57),o.add(h);let u=new ot({color:Tn.outgoing,emissive:Tn.outgoing,emissiveIntensity:1.05,roughness:.3,metalness:0}),d=new Ie(new Tr(.065,24,12,0,Math.PI*2,0,Math.PI/2),u);d.position.set(-.23,-.394,1.57),d.scale.y=.48,d.name="Light emitter",o.add(d);let p=new Ie(new Bi(.078,.009,6,28),new mt({color:Tn.outgoing,toneMapped:!1}));p.rotation.x=-Math.PI/2,p.position.set(-.23,-.377,1.57),o.add(p);let g=new Ie(new Ut(.232,.081,.216),c);g.position.set(.24,-.4185,1.57),o.add(g);let x=new ot({color:3307400,emissive:Tn.returned,emissiveIntensity:.33,roughness:.28,metalness:.1}),m=new Ie(new Ut(.166,.014,.15),x);m.position.set(.24,-.371,1.57),m.name="Photodetector on same underside plane",o.add(m);let f=new wn(new Mr(new Ut(.19,.014,.174)),new bn({color:Tn.returned}));f.position.copy(m.position),f.renderOrder=7,o.add(f);let M=Nd(),_=[],A=[],L=new Tr(.022,10,8),E={outgoing:new mt({color:Tn.outgoing,toneMapped:!1}),returned:new mt({color:Tn.returned,toneMapped:!1})},I=new T(0,1,0);for(let[b,v]of M.entries()){for(let R of["outgoing","returned"]){let k=Tn[R],U=v[R],B=new mt({color:k,transparent:!0,opacity:0,depthWrite:!1,toneMapped:!1}),W=new Ie(new Er(U,40,v.primary?.013:.0075,6,!1),B);if(W.name=(R==="outgoing"?"Emitted light into tissue":"Backscattered light to detector")+" "+b,W.renderOrder=7,o.add(W),_.push({material:B,primary:v.primary,name:R}),v.primary){let F=new Ie(new No(.027,.078,8),E[R]),Q=R==="outgoing"?.54:.61;F.position.copy(U.getPointAt(Q)),F.quaternion.setFromUnitVectors(I,U.getTangentAt(Q).normalize()),F.name=R+" direction",o.add(F)}}for(let R=0;R<2;R++){let k=new Ie(L,E.outgoing);k.name="Light packet "+b+" "+R,o.add(k),A.push({mesh:k,route:v,offset:(R*.5+b*.11)%1})}for(let R=0;R<4;R++){let k=v.scatter.clone().add(new T(Math.sin(R*2.3+b)*.035,Math.cos(R*1.7)*.025,Math.sin(R*1.9)*.028)),U=new mt({color:Tn.scatter,transparent:!0,opacity:0,depthWrite:!1}),B=new Ie(new Tr(.009,6,4),U);B.position.copy(k),B.renderOrder=7,B.name="Illustrative tissue scattering site",o.add(B),_.push({material:U,primary:!1,name:"scatter"})}}let P=0;return o.visible=!1,{anchors:a,group:o,update(b,v){let R=b.phase==="record"||b.phase==="analyse",k=R?1:0;P=Ot.lerp(P,k,1-Math.exp(-Math.min(v||1/60,.1)*7));for(let{material:B,opacity:W,depthWrite:F}of s)B.opacity=W*(1-P*.98),B.depthWrite=P<.15&&F;r.opacity=P*.115,o.visible=P>.02;let U=.92+.08*Math.sin(b.elapsed*Math.PI*2*1.2);u.emissiveIntensity=.85+U*.35,x.emissiveIntensity=.22+.18*U;for(let B of _)B.material.opacity=P*(B.name==="scatter"?.42:B.primary?.82:.31)*(B.name==="returned"?U:1);for(let B of A){let W=(b.elapsed*.43+B.offset)%1,F=W<.5?"outgoing":"returned",Q=B.route[F];B.mesh.position.copy(Q.getPointAt(W<.5?W*2:(W-.5)*2)),B.mesh.material=E[F],B.mesh.scale.setScalar(B.route.primary?1:.72)}return P}}}var Od=Ct(()=>{Sn();Bd()});var kd={};cp(kd,{createDevice:()=>x3});function g3(i){let e=new yt,t=(n,r)=>{let s=new r;return n.forEach(([o,a],l)=>l?s.lineTo(o,a):s.moveTo(o,a)),s.closePath(),s};for(let n of xd){let r=t(n.outline,Sr);for(let o of n.holes)r.holes.push(t(o,Di));let s=new Ie(new hs(r,{depth:.026,bevelEnabled:!0,bevelSegments:2,steps:1,bevelSize:.004,bevelThickness:.004,curveSegments:12}),i);s.rotation.z=Math.PI/2,s.castShadow=!0,s.receiveShadow=!0,e.add(s)}return e.rotation.x=-Math.PI/2,e.position.y=.77,e}async function x3(i,e,t,n=()=>{}){let r=matchMedia("(prefers-reduced-motion: reduce)"),s=!r.matches,o=new yo({alpha:!0,antialias:!0,powerPreference:"low-power"});o.setPixelRatio(Math.min(devicePixelRatio,1.7)),o.toneMapping=cc,o.toneMappingExposure=.95,o.shadowMap.enabled=!0,o.shadowMap.type=lc,o.setClearColor(0,0),o.domElement.setAttribute("aria-hidden","true"),i.append(o.domElement);let a=new br,l=new At(34,1,.1,80),c=new _r(o),h=new Jo;a.environment=c.fromScene(h,.04).texture,h.dispose(),c.dispose(),a.environmentIntensity=.35,a.add(new Vo(16054261,2108710,.85));let u=new pi(16777215,2.3);u.position.set(-3,7,5),u.castShadow=!0,u.shadow.mapSize.set(1024,1024),Object.assign(u.shadow.camera,{left:-7,right:7,top:7,bottom:-7}),u.shadow.normalBias=.025,a.add(u);let d=new pi(14348004,3);d.position.set(5,3,-3),a.add(d);let p=new pi(16777215,1);p.position.set(1,1,7),a.add(p);let g=new yt;a.add(g);let x=3481,m=()=>(x=1664525*x+1013904223>>>0,x/4294967296),f=document.createElement("canvas");f.width=1024,f.height=1536;let M=f.getContext("2d"),_=M.createImageData(1024,1536);for(let ee=0;ee<_.data.length;ee+=4){let re=155+m()*90;_.data[ee]=re,_.data[ee+1]=re,_.data[ee+2]=re,_.data[ee+3]=255}M.putImageData(_,0,0);let A=new ss(f);A.colorSpace=xt,A.anisotropy=8;let L=new ot({color:329222,roughness:.82,metalness:0,map:A,bumpMap:A,bumpScale:.027}),E=L.clone();E.color.set(526601),E.bumpScale=.037;let I=L.clone();I.color.set(1053201),I.roughness=.72;let P=new ot({color:197892,roughness:.86,side:St}),b=new ot({color:131843,roughness:.9}),v=(ee,re,De,Re,Xe,z,le=L,G=.035)=>{let Z=new Ie(new Ko(ee,re,De,3,G),le);return Z.position.set(Re,Xe,z),Z.castShadow=!0,Z.receiveShadow=!0,g.add(Z),Z};v(2.7,.17,4.5,0,-.59,0),v(.18,1.12,4.5,-1.26,-.015,0),v(.18,1.12,4.5,1.26,-.015,0),v(2.44,1.12,.18,0,-.015,-2.16),v(2.7,.045,4.5,0,.56,0,b,.012),v(2.73,.18,4.53,0,.675,0,E,.035),g.add(g3(I));let R=new Sr;R.moveTo(-1.3,-.64),R.lineTo(1.3,-.64),R.quadraticCurveTo(1.35,-.64,1.35,-.59),R.lineTo(1.35,.51),R.quadraticCurveTo(1.35,.56,1.3,.56),R.lineTo(-1.3,.56),R.quadraticCurveTo(-1.35,.56,-1.35,.51),R.lineTo(-1.35,-.59),R.quadraticCurveTo(-1.35,-.64,-1.3,-.64);let k=new Di;k.absarc(0,-.015,.505,0,Math.PI*2,!0),R.holes.push(k);let U=new Ie(new hs(R,{depth:.19,bevelEnabled:!0,bevelSegments:2,bevelSize:.009,bevelThickness:.009,curveSegments:64}),L);U.position.z=2.14,U.castShadow=!0,U.receiveShadow=!0,g.add(U);let B=new Ie(new Mn(.505,.505,2.3,64,1,!0),P);B.rotation.x=Math.PI/2,B.position.set(0,-.015,.99),B.receiveShadow=!0,g.add(B);let W=new Ie(new Bi(.515,.025,12,64),I);W.position.set(0,-.015,2.34),g.add(W);let F=new ot({color:3422518,metalness:.88,roughness:.32}),Q=new ot({color:131843,roughness:.7});for(let ee of[-1.05,1.05])for(let re of[-1.86,1.86]){let De=new Ie(new Mn(.155,.155,.012,32),b);De.position.set(ee,.77,re),g.add(De);let Re=new Ie(new Mn(.12,.135,.027,32),F);Re.position.set(ee,.785,re),Re.castShadow=!0,g.add(Re);let Xe=new Ie(new Mn(.054,.054,.005,6),Q);Xe.position.set(ee,.801,re),Xe.rotation.y=.25,g.add(Xe)}let $=new ot({color:527113,emissive:16777215,emissiveIntensity:.02,roughness:.6}),ce=new Ie(new Bi(.486,.008,8,96),$);ce.position.set(0,-.015,2.352),g.add(ce);let me=new di(16775920,2.5,2.8,1.5);me.position.set(0,.2,1.72),g.add(me);let _e=document.createElement("canvas");_e.width=256,_e.height=256;let Oe=_e.getContext("2d"),je=Oe.createRadialGradient(128,128,0,128,128,128);je.addColorStop(0,"rgba(255,255,255,0)"),je.addColorStop(.83,"rgba(255,255,255,0)"),je.addColorStop(.9,"rgba(255,255,255,.8)"),je.addColorStop(.96,"rgba(255,255,255,.15)"),je.addColorStop(1,"rgba(255,255,255,0)"),Oe.fillStyle=je,Oe.fillRect(0,0,256,256);let j=new Ie(new Bo(.443,.545,96),new mt({map:new ss(_e),color:15990775,transparent:!0,opacity:.025,depthWrite:!1,depthTest:!0,blending:lo,toneMapped:!1}));j.position.set(0,-.015,2.369),j.renderOrder=6,g.add(j);let ie=new ot({color:12107193,roughness:.85});v(.47,.22,.32,0,-.16,-2.31,b),v(.38,.18,.35,0,-.16,-2.45,ie);let we=new zi([new T(0,-.16,-2.6),new T(.06,-.1,-3.2),new T(.4,0,-3.7),new T(.4,.13,-4.5),new T(.13,.19,-5)]),oe=new Ie(new Er(we,48,.06,10,!1),ie);oe.castShadow=!0,g.add(oe);let Pe=Ud(g,[L,E,I,P,b,F,Q]),Ne=i.querySelector(".optical-labels"),Be=["source","detector"].map(ee=>({name:ee,node:Ne.querySelector("."+ee+"-part"),line:Ne.querySelector("."+ee+"-leader"),point:Ne.querySelector("."+ee+"-point")})),Ze=new T,K=ee=>{if(Ne.classList.toggle("visible",ee>.55),ee<=.02)return;g.updateMatrixWorld(!0);let re=i.clientWidth,De=i.clientHeight;for(let Re of Be){Ze.copy(Pe.anchors[Re.name==="source"?"emitter":"detector"]).applyMatrix4(g.matrixWorld).project(l);let Xe=(Ze.x*.5+.5)*re,z=(-Ze.y*.5+.5)*De,le=Ot.clamp(Xe+(Re.name==="source"?-116:24),12,re-108),G=Ot.clamp(z+(Re.name==="source"?34:66),12,De-40);Re.node.style.transform=`translate(${le}px,${G}px)`;for(let[Z,xe]of Object.entries({x1:Xe,y1:z,x2:le+48,y2:G}))Re.line.setAttribute(Z,String(xe));Re.point.setAttribute("cx",String(Xe)),Re.point.setAttribute("cy",String(z))}},{finger:te,fingerLight:C,updateAnatomy:Me}=await Ld();te.scale.setScalar(.96),te.position.y=-.015+.16,g.add(te);let Y=new Ie(new yr(20,20),new Oo({opacity:.1,depthWrite:!1}));Y.rotation.x=-Math.PI/2,Y.position.y=-1.8,Y.receiveShadow=!0,a.add(Y);let ue=0,ae=!0,ze=!1,Ae=0,S=0,y=0,O=0,X=0,J=0,q=r.matches?12:0,be=0,de=0,ge=-1,He=()=>{e.setAttribute("aria-pressed",String(s)),t(s)},ne=ee=>{if(ue=0,!ae||document.hidden)return;let re=be?Math.max(0,(ee-be)/1e3):0;be=ee,s&&(q+=re);let De=xh(q);te.position.z=Ot.lerp(3.28,1.22,De.insertion);let Re=-.12+y+X+(s?Math.sin(q*.16)*.06:0),Xe=.01+O+J;g.rotation.y=Ot.lerp(g.rotation.y,Re,.075),g.rotation.x=Ot.lerp(g.rotation.x,Xe,.075),g.rotation.z=-.025,g.position.y=s?Math.sin(q*.45)*.035:0;let z=De.contact?Ot.smoothstep(De.elapsed,2.6,4):De.phase==="withdraw"?Math.pow(De.insertion,2):0;$.emissiveIntensity=.02+z*3.8,me.intensity=.15+z*4,j.material.opacity=.025+z*.95,C.uContactLight.value=z,C.uFingerOffset.value=te.position.z,Me(De);let le=Pe.update(De,re);i.dataset.cutaway=String(le>.5),i.dataset.opticalMode="reflective",K(le),(ee-ge>80||ge<0)&&(n(De),ge=ee),o.render(a,l),(s||ze||de-- >0)&&(ue=requestAnimationFrame(ne))},pe=()=>{de=35,!ue&&ae&&!document.hidden&&(ue=requestAnimationFrame(ne))},Le=()=>{let ee=i.clientWidth,re=i.clientHeight;!ee||!re||(l.aspect=ee/re,l.position.set(2.8,10,l.aspect<.85?19:18),l.lookAt(.9,-.5,2),l.updateProjectionMatrix(),o.setSize(ee,re),pe())};new ResizeObserver(Le).observe(i),new IntersectionObserver(([ee])=>{ae=ee.isIntersecting,be=0,ae?pe():ue&&(cancelAnimationFrame(ue),ue=0)},{rootMargin:"100px"}).observe(i),document.addEventListener("visibilitychange",()=>{be=0,document.hidden&&ue?(cancelAnimationFrame(ue),ue=0):pe()}),i.addEventListener("pointerdown",ee=>{ze=!0,Ae=ee.clientX,S=ee.clientY,i.setPointerCapture(ee.pointerId),pe()}),i.addEventListener("pointermove",ee=>{if(ze)y=Ot.clamp(y+(ee.clientX-Ae)*.006,-.65,.65),O=Ot.clamp(O+(ee.clientY-S)*.003,-.16,.2),Ae=ee.clientX,S=ee.clientY;else if(s&&ee.pointerType!=="touch"){let re=i.getBoundingClientRect();X=((ee.clientX-re.left)/re.width-.5)*.07,J=((ee.clientY-re.top)/re.height-.5)*.04}pe()});for(let ee of["pointerup","pointercancel"])i.addEventListener(ee,()=>{ze=!1,pe()});return i.addEventListener("pointerleave",()=>{X=0,J=0,pe()}),e.addEventListener("click",()=>{s=!s,be=0,He(),pe()}),r.addEventListener("change",ee=>{s=!ee.matches,ee.matches&&(q=12),ge=-1,He(),pe()}),document.getElementById("demo-replay").addEventListener("click",()=>{q=r.matches?12:0,y=0,O=0,be=0,ge=-1,r.matches||(s=!0),He(),pe()}),o.domElement.addEventListener("webglcontextlost",ee=>{ee.preventDefault(),i.classList.remove("ready"),cancelAnimationFrame(ue),ue=0}),o.domElement.addEventListener("webglcontextrestored",()=>{i.classList.add("ready"),pe()}),g.rotation.set(.01,-.12,-.025),Le(),He(),i.classList.add("ready"),{request:pe}}var Fd=Ct(()=>{Sn();fd();md();gd();la();Dd();Qc();Od()});la();var A3={emitterLabel:"Emitter",detectorLabel:"Detector",fingerTissue:"Finger tissue",opticalDetailLabel:"Enlarged reflective PPG illustration. Emitter and detector are on the same side; light scatters in tissue and returns to the detector.",arteryKey:"Arteries",veinKey:"Veins",opticalKey:"Light",opticalTitle:"Reflective PPG",opticalDescription:"Emitter and detector sit together. Light scatters in tissue and returns to the detector.",anatomyNote:"Illustration, not an image of a patient\u2019s vessels.",sensorOne:"Sensor 1",sensorTwo:"Sensor 2",appDevice:"Device",appConnected:"Connected",appRest:"Adult at rest",appMeasurement:"Measurement window",appRespiratoryFeatures:"Respiratory features in PPG",appRespiratoryText:"Slow changes in baseline and pulse amplitude",appSpO2:"SpO\u2082 estimate",appHbA1c:"HbA1c estimate",appWaveforms:"Waveforms",appFullTrace:"Full trace \xB7 60 s",appAmplitude:"Relative amplitude (counts)",appElapsed:"Elapsed",appPulseWave:"Pulse waveform",itmoLabel:"ITMO University",navSoftware:"Software",calcProcessing:"Processing",softwareEyebrow:"Our own Perolab software",softwareMeta:"From recording to result",softwareTitle:"The signal on screen.<br><span>The whole process in view.</span>",softwareIntro:"We have developed our own software for Windows and Android. It displays optical channels, processes recordings and shows research estimates. Versions for iOS and macOS are in development.",platformsLabel:"Software platforms",developed:"Developed",interfacePreview:"Software interface demo",appAcquisition:"Acquisition",appSensor:"Sensor",appSensorValue:"Multi-wavelength PPG",appProtocol:"Protocol",appProtocolValue:"Breathing study \xB7 60 s",appDuration:"Recording duration",appDemo:"Start demo recording",appAccelerated:"An accelerated demonstration of a 60-second recording.",appRecording:"Last completed recording",appComplete:"Ready",appResearchValues:"Demonstration data. SpO\u2082 and HbA1c are research estimates.",appStep1:"Acquire the signal",appStep1Text:"Software receives the optical channels and builds a multi-wavelength recording.",appStep2:"Check the quality",appStep2Text:"Assess signal stability and identify usable portions of the recording.",appStep3:"Extract features",appStep3Text:"Analyse waveform shape, amplitude, spectrum and relationships between channels.",appStep4:"Display estimates",appStep4Text:"Pulse, breathing and experimental SpO\u2082 and HbA1c estimates appear in the interface.",connectionsTitle:"Connectivity",wiredConnection:"Wired connection",wirelessStatus:"Wireless connection",bluetoothConnection:"Wireless data transfer",wifiStatus:"Wireless connection",wifiConnection:"For a compatible hardware version",connectionNote:"USB-C, Wi-Fi and Bluetooth LE. Wireless transfer is enabled with the corresponding firmware on compatible hardware.",appRecordingStatus:"Recording the signal",appQualityStatus:"Checking signal quality",appFeatureStatus:"Extracting features",appEstimateStatus:"Preparing estimates",appTimeAxis:"Time, s",aiDataTitle:"What goes in",aiDataText:"Pulse shape, channel relationships, spectral features and recording quality.",aiCompareTitle:"How we choose the model",aiCompareText:"Compare XGBoost with LightGBM and a simple baseline using the same data.",aiValidationTitle:"How we test results",aiValidationText:"Test on unseen participants with reference HbA1c. Keep each person\u2019s recordings within one training or evaluation group.",aiBPPlan:"Blood pressure is planned as a separate model with its own evaluation. This feature is still in development.",aiDiagramLabel:"Candidate HbA1c architecture: multi-wavelength PPG, processing and features, an XGBoost decision-tree ensemble and an HbA1c estimate. A separate blood pressure model is planned.",aiArchitecture:"Candidate model architecture",aiFeatureTitle:"Processing and features",aiFeatureWave:"Wave shape",aiFeatureChannels:"Channels",aiFeatureSpectrum:"Spectrum",aiEnsemble:"Decision-tree ensemble",aiEnsembleText:"Trees learn sequentially and their predictions are combined.",aiSeparateBP:"Separate model \xB7 planned",skip:"Skip to content",navigation:"Main navigation",navApproach:"Technology",navSignals:"Research",navDoctors:"For clinicians",contact:"Get in touch",heroEyebrow:"Developed in Russia",heroTitle:"A new approach<br><span>to noninvasive<br>health monitoring.</span>",heroDescription:"Exploring what a pulse waveform can tell us about the human body. Through light, a compact device and signal analysis.",heroCta:"A conversation with clinicians",heroMore:"The technology",heroNote:"A research prototype. Open to new questions.",deviceLabel:"Animated black device with a relief ITMO logo and a circular opening. A volumetric mesh hand with illustrative vessels inserts its index finger. A cutaway shows reflective PPG during calculation.",lightTitle:"Optical signal. Data analysis.",lightDescription:"Anatomical illustration and reflective PPG",dragHint:"Drag to explore",pauseMotion:"Pause animation",playMotion:"Resume animation",heroBottom:"Multi-wavelength photoplethysmography",prototype:"PEROLAB prototype",navAI:"AI model",heroAI:"Our own AI model",heroAIDetail:"HbA1c and blood pressure \xB7 in development",aiEyebrow:"Developed by Perolab",inDevelopment:"In development",aiTitle:"Our own AI model.<br><span>Exploring more from PPG.</span>",aiIntro:"We are developing our own artificial intelligence model to estimate HbA1c and blood pressure from multi-wavelength optical signals.",aiContext:"For HbA1c, our lead candidate is XGBoost, a gradient-boosted tree model. It combines optical and temporal PPG features and captures nonlinear relationships between them.",aiInput:"Multi-wavelength PPG",aiCore:"Perolab model",aiCoreStatus:"Development and training",aiHbOutput:"Research estimate",aiBPOutput:"Blood pressure",aiNote:"Simplified architecture under development. Algorithm choice and accuracy still need to be established on our own data.",demoBadge:"Demo",monitorTitle:"From signal to estimate",calcOptics:"Channels",calcFeatures:"Features",monitorPulse:"Pulse",monitorBreathing:"Breathing",pulseUnit:"bpm",breathingUnit:"br/min",estimateTag:"Estimate",experimentalTag:"Experimental",bpTitle:"Blood pressure",planned:"Planned",demoProgress:"Calculation demonstration progress",monitorNote:`Illustrative interface.
Example values.`,replay:"Replay",phaseInsert:"Finger approaching",phaseRecord:"Recording optical signals",phaseAnalyse:"Analysing signal features",phaseResult:"Example results",phaseWithdraw:"Recording complete",phaseReady:"Ready for a new recording",bpDescription:"We plan to investigate blood pressure estimation from PPG characteristics. This feature has not been implemented yet.",hbaTab:"HbA1c",signalTagHb:"Experimental model",signalTitleHb:"HbA1c estimate",signalTextHb:"We study waveform shape, spectral characteristics and relationships between optical channels to develop our own AI model for HbA1c.",signalDetailHb:"Wave shape, spectrum and relationships between channels",hbaCaption:"Multi-wavelength signals: features for the HbA1c model",hbaExample:"Illustrative estimate",hbaNote:"Example values, not a real measurement. Reference validation is still required.",hbaAILink:"Our AI model is in development",approachEyebrow:"From light to signal",approachTitle:"A small device.<br><span>A big research question.</span>",approachIntro:"How much useful information can we extract from light interacting with tissue? We are building a tool to investigate that question.",processLabel:"How it works",process1Title:"Illuminate",process1Text:"Light illuminates the finger inside an enclosed chamber.",process2Title:"Record",process2Text:"Optical channels capture changes in the reflected light.",process3Title:"Analyse",process3Text:"Software extracts the pulse waveform and estimates its characteristics.",noninvasive:"No skin puncture",approachFooter:"We measure an optical signal. Then investigate what we can learn from it.",signalsEyebrow:"Behind the waveform",signalsMeta:"Signal \u2192 features \u2192 hypotheses",signalsTitle:"One waveform.<br><span>Several lines of enquiry.</span>",signalsIntro:"The pulse waveform changes with every heartbeat. Its slower variations may also carry information about breathing.",illustration:"Illustrative signal",signalTabs:"Choose a signal",pulseTab:"Pulse",breathingTab:"Breathing",pulseCaption:"Fast variations: cardiac rhythm",breathingCaption:"Slower variations: respiratory modulation",amplitude:"Relative amplitude",demoNote:"A schematic illustration, not a patient recording.",signalTagPulse:"PPG-derived estimate",signalTitlePulse:"Pulse rate",signalTextPulse:"The recurring pulse waveform helps estimate heart rate. The result depends on signal quality and recording conditions.",signalDetailLabel:"What we analyse",signalDetailPulse:"Intervals between pulse waves",signalTagBreathing:"PPG-derived estimate",signalTitleBreathing:"Breathing rate",signalTextBreathing:"Breathing can modulate the baseline and amplitude of the pulse waveform. We analyse these slower changes to estimate respiratory rate.",signalDetailBreathing:"Slow variations in baseline and pulse amplitude",researchLabel:"The next stage",researchTitle:"Clinical data and AI training",researchText:"Our next stage is clinical data collection and training AI models to estimate HbA1c and blood pressure.",researchStatus:"HbA1c and blood pressure",doctorsEyebrow:"A conversation comes first",doctorsMeta:"For clinicians and researchers",doctorsTitle:"Good questions<br>move <span>research forward.</span>",doctorsIntro:"Before taking the next step, we want to hear from clinicians. Where might this approach be useful, and which limitations should we address from the outset?",doctorsCta:"Share your perspective",question1Title:"Practical relevance",question1Text:"In which research or clinical settings could the optical signal be useful?",question2Title:"Trust in the data",question2Text:"What comparisons and measurement conditions are needed to assess the method?",question3Title:"The user experience",question3Text:"What matters for comfortable recording, understandable results and everyday use?",partnersEyebrow:"Open to collaboration",partnersTitle:"The next step<br>can be taken <span>together.</span>",partnersText:"We are looking for research partners, grant opportunities and support for further investigation. Our priority now is feedback from clinicians and testing our research hypotheses.",partnersCta:"Discuss collaboration",footerTagline:"Study the signal. Find the meaning.",backToTop:"Back to top",researchNote:"Research prototype. Not intended for diagnosis or medical decisions. SpO\u2082 and HbA1c estimates have not been validated against reference measurements.",close:"Close",feedbackEyebrow:"Your perspective matters",feedbackTitle:"Let\u2019s talk.",feedbackIntro:"Ask a question, suggest a use case or tell us what we should investigate.",nameLabel:"Your name (optional)",messageLabel:"Your question or feedback",emailNote:"Your email app will open a draft addressed to a.denisova@metalab.ifmo.ru. This site does not store your text.",openEmail:"Open email draft",copyText:"Copy text",copied:"Text copied. You can email it to a.denisova@metalab.ifmo.ru.",copyFailed:"Please select and copy your message manually.",draftOpened:"If your email app did not open, copy the text and email a.denisova@metalab.ifmo.ru.",feedbackSubject:"Perolab: clinical feedback",namePrefix:"Name: "},an={appRecordingStatus:"\u0417\u0430\u043F\u0438\u0441\u044C \u0441\u0438\u0433\u043D\u0430\u043B\u0430",appQualityStatus:"\u041F\u0440\u043E\u0432\u0435\u0440\u043A\u0430 \u043A\u0430\u0447\u0435\u0441\u0442\u0432\u0430 \u0441\u0438\u0433\u043D\u0430\u043B\u0430",appFeatureStatus:"\u0412\u044B\u0434\u0435\u043B\u0435\u043D\u0438\u0435 \u043F\u0440\u0438\u0437\u043D\u0430\u043A\u043E\u0432",appEstimateStatus:"\u041F\u043E\u0434\u0433\u043E\u0442\u043E\u0432\u043A\u0430 \u043E\u0446\u0435\u043D\u043E\u043A",appTimeAxis:"\u0412\u0440\u0435\u043C\u044F, \u0441",playMotion:"\u0412\u043E\u0437\u043E\u0431\u043D\u043E\u0432\u0438\u0442\u044C \u0430\u043D\u0438\u043C\u0430\u0446\u0438\u044E",signalTagBreathing:"\u041E\u0446\u0435\u043D\u043A\u0430 \u043F\u043E PPG",signalTitleBreathing:"\u0427\u0430\u0441\u0442\u043E\u0442\u0430 \u0434\u044B\u0445\u0430\u043D\u0438\u044F",signalTextBreathing:"\u0414\u044B\u0445\u0430\u043D\u0438\u0435 \u043C\u043E\u0436\u0435\u0442 \u043C\u0435\u043D\u044F\u0442\u044C \u0431\u0430\u0437\u043E\u0432\u0443\u044E \u043B\u0438\u043D\u0438\u044E \u0438 \u0430\u043C\u043F\u043B\u0438\u0442\u0443\u0434\u0443 \u043F\u0443\u043B\u044C\u0441\u043E\u0432\u043E\u0439 \u0432\u043E\u043B\u043D\u044B. \u0410\u043D\u0430\u043B\u0438\u0437 \u044D\u0442\u0438\u0445 \u043C\u0435\u0434\u043B\u0435\u043D\u043D\u044B\u0445 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u0439 \u043F\u043E\u0437\u0432\u043E\u043B\u044F\u0435\u0442 \u043E\u0446\u0435\u043D\u0438\u0442\u044C \u0447\u0430\u0441\u0442\u043E\u0442\u0443 \u0434\u044B\u0445\u0430\u043D\u0438\u044F.",signalDetailBreathing:"\u041C\u0435\u0434\u043B\u0435\u043D\u043D\u044B\u0435 \u0438\u0437\u043C\u0435\u043D\u0435\u043D\u0438\u044F \u0431\u0430\u0437\u043E\u0432\u043E\u0439 \u043B\u0438\u043D\u0438\u0438 \u0438 \u0430\u043C\u043F\u043B\u0438\u0442\u0443\u0434\u044B",breathingCaption:"\u041C\u0435\u0434\u043B\u0435\u043D\u043D\u044B\u0435 \u043A\u043E\u043B\u0435\u0431\u0430\u043D\u0438\u044F: \u0434\u044B\u0445\u0430\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u043C\u043E\u0434\u0443\u043B\u044F\u0446\u0438\u044F",copied:"\u0422\u0435\u043A\u0441\u0442 \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D. \u0415\u0433\u043E \u043C\u043E\u0436\u043D\u043E \u043E\u0442\u043F\u0440\u0430\u0432\u0438\u0442\u044C \u043D\u0430 a.denisova@metalab.ifmo.ru.",copyFailed:"\u0412\u044B\u0434\u0435\u043B\u0438\u0442\u0435 \u0438 \u0441\u043A\u043E\u043F\u0438\u0440\u0443\u0439\u0442\u0435 \u0442\u0435\u043A\u0441\u0442 \u0441\u043E\u043E\u0431\u0449\u0435\u043D\u0438\u044F \u0432\u0440\u0443\u0447\u043D\u0443\u044E.",draftOpened:"\u0415\u0441\u043B\u0438 \u043F\u043E\u0447\u0442\u043E\u0432\u0430\u044F \u043F\u0440\u043E\u0433\u0440\u0430\u043C\u043C\u0430 \u043D\u0435 \u043E\u0442\u043A\u0440\u044B\u043B\u0430\u0441\u044C, \u0441\u043A\u043E\u043F\u0438\u0440\u0443\u0439\u0442\u0435 \u0442\u0435\u043A\u0441\u0442 \u0438 \u043E\u0442\u043F\u0440\u0430\u0432\u044C\u0442\u0435 \u0435\u0433\u043E \u043D\u0430 a.denisova@metalab.ifmo.ru.",feedbackSubject:"Perolab: \u043E\u0431\u0440\u0430\u0442\u043D\u0430\u044F \u0441\u0432\u044F\u0437\u044C \u043E\u0442 \u0432\u0440\u0430\u0447\u0430",namePrefix:"\u0418\u043C\u044F: "},qd;for(let i of document.querySelectorAll("[data-i18n]"))an[qd=i.dataset.i18n]??(an[qd]=i.textContent);var Wd;for(let i of document.querySelectorAll("[data-i18n-html]"))an[Wd=i.dataset.i18nHtml]??(an[Wd]=i.innerHTML);var Xd;for(let i of document.querySelectorAll("[data-i18n-aria]"))an[Xd=i.dataset.i18nAria]??(an[Xd]=i.getAttribute("aria-label"));var nh="ru",gn="pulse",vs=!matchMedia("(prefers-reduced-motion: reduce)").matches,Vt=i=>(nh==="en"?A3:an)[i]??an[i]??i,As=document.querySelector("#motion-toggle");function jd(){As.setAttribute("aria-label",Vt(As.getAttribute("aria-pressed")==="true"?"pauseMotion":"playMotion")),document.documentElement.dataset.motion=As.getAttribute("aria-pressed")}function Zd(){let i=gn==="pulse"?"Pulse":gn==="breathing"?"Breathing":"Hb";for(let[e,t]of[["signal-tag","signalTag"],["signal-title","signalTitle"],["signal-description","signalText"],["signal-detail","signalDetail"]])document.getElementById(e).textContent=Vt(t+i);document.getElementById("wave-caption").textContent=Vt(gn==="pulse"?"pulseCaption":gn==="breathing"?"breathingCaption":"hbaCaption"),document.getElementById("hba-model").hidden=gn!=="hba1c",document.getElementById("wave-panel").setAttribute("aria-labelledby","tab-"+gn),_s()}function Kd(i){nh=i,document.documentElement.lang=i,document.querySelectorAll("[data-i18n]").forEach(e=>e.textContent=Vt(e.dataset.i18n)),document.querySelectorAll("[data-i18n-html]").forEach(e=>e.innerHTML=Vt(e.dataset.i18nHtml)),document.querySelectorAll("[data-i18n-aria]").forEach(e=>e.setAttribute("aria-label",Vt(e.dataset.i18nAria))),document.querySelectorAll("[data-lang]").forEach(e=>e.setAttribute("aria-pressed",String(e.dataset.lang===i))),document.title=i==="ru"?"Perolab Multiwavelength-PPG \xB7 \u041D\u043E\u0432\u044B\u0439 \u043F\u043E\u0434\u0445\u043E\u0434 \u043A \u043D\u0435\u0438\u043D\u0432\u0430\u0437\u0438\u0432\u043D\u043E\u043C\u0443 \u043C\u043E\u043D\u0438\u0442\u043E\u0440\u0438\u043D\u0433\u0443 \u0437\u0434\u043E\u0440\u043E\u0432\u044C\u044F.":"Perolab Multiwavelength-PPG \xB7 A new approach to noninvasive health monitoring.",document.querySelector('meta[name="description"]').content=i==="ru"?"Perolab: \u0438\u0441\u0441\u043B\u0435\u0434\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u0441\u043A\u0438\u0439 \u043F\u0440\u043E\u0442\u043E\u0442\u0438\u043F \u0434\u043B\u044F \u043C\u043D\u043E\u0433\u043E\u0432\u043E\u043B\u043D\u043E\u0432\u043E\u0439 \u0444\u043E\u0442\u043E\u043F\u043B\u0435\u0442\u0438\u0437\u043C\u043E\u0433\u0440\u0430\u0444\u0438\u0438. \u041E\u043F\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0441\u0438\u0433\u043D\u0430\u043B, \u043F\u0443\u043B\u044C\u0441, \u0434\u044B\u0445\u0430\u043D\u0438\u0435 \u0438 \u0434\u0438\u0430\u043B\u043E\u0433 \u0441 \u0432\u0440\u0430\u0447\u0430\u043C\u0438.":"Perolab: a multi-wavelength PPG research prototype. Optical signals, pulse, breathing and a conversation with clinicians.",document.getElementById("form-status").textContent="",jd(),Zd(),ep(rh),sh()}document.querySelectorAll("[data-lang]").forEach(i=>i.addEventListener("click",()=>Kd(i.dataset.lang)));document.getElementById("year").textContent=String(new Date().getFullYear());var Xn=document.getElementById("signal-canvas"),We=Xn.getContext("2d"),ih=0,na=!1,ln=0,ys=0;function Hd(i){let e=gn==="breathing"?22:7,t=i*e+ih,n=(t*1.16%1+1)%1,r=.9*Math.exp(-Math.pow(Math.log((n+.001)/.19)/.36,2)/2)+.15*Math.exp(-Math.pow((n-.46)/.075,2))-.055*Math.exp(-Math.pow((n-.36)/.035,2)),s=Math.sin(t*2*Math.PI*.2);return gn==="breathing"?s*.22+r*(.22+s*.08):r*.68+s*.05}function _s(){if(!We)return;let i=Xn.clientWidth,e=Xn.clientHeight,t=Math.min(devicePixelRatio,2);(Xn.width!==Math.round(i*t)||Xn.height!==Math.round(e*t))&&(Xn.width=Math.round(i*t),Xn.height=Math.round(e*t)),We.setTransform(t,0,0,t,0,0),We.clearRect(0,0,i,e),We.strokeStyle="rgba(159,198,172,.08)",We.lineWidth=1,We.beginPath();for(let s=0;s<i;s+=i/10)We.moveTo(s,0),We.lineTo(s,e);for(let s=0;s<e;s+=e/4)We.moveTo(0,s),We.lineTo(i,s);if(We.stroke(),gn==="hba1c"){["#ec9c96","#b7edcf","#9bbfe5"].forEach((s,o)=>{We.beginPath();for(let a=0;a<=i;a+=1.5)We.lineTo(a,e*(.25+o*.28)-Hd(a/i)*e*.26*(1-o*.11));We.strokeStyle=s,We.lineWidth=1.5,We.stroke()});return}let n=[];for(let s=0;s<=i;s+=1.5)n.push([s,e*.66-Hd(s/i)*e*.78]);let r=We.createLinearGradient(0,15,0,e);r.addColorStop(0,"rgba(183,237,207,.16)"),r.addColorStop(1,"rgba(183,237,207,0)"),We.beginPath(),We.moveTo(0,e);for(let[s,o]of n)We.lineTo(s,o);We.lineTo(i,e),We.closePath(),We.fillStyle=r,We.fill(),We.beginPath();for(let[s,o]of n)We.lineTo(s,o);if(We.strokeStyle="#b7edcf",We.lineWidth=1.6,We.shadowColor="#b7edcf55",We.shadowBlur=9,We.stroke(),We.shadowBlur=0,gn==="breathing"){We.beginPath();for(let s=0;s<=i;s+=2){let o=e*.66-(Math.sin((s/i*22+ih)*Math.PI*.4)*.3+.16)*e*.78;We.lineTo(s,o)}We.setLineDash([4,6]),We.strokeStyle="#c7d6a45c",We.lineWidth=1,We.stroke(),We.setLineDash([])}}function Jd(i){ln=0,!(!na||document.hidden)&&(ys&&vs&&(ih+=Math.min((i-ys)/1e3,.05)*.25),ys=i,_s(),vs&&(ln=requestAnimationFrame(Jd)))}function sa(){!ln&&na&&!document.hidden?ln=requestAnimationFrame(Jd):_s()}new ResizeObserver(_s).observe(Xn);new IntersectionObserver(([i])=>{na=i.isIntersecting,ys=0,na?sa():ln&&(cancelAnimationFrame(ln),ln=0)}).observe(Xn);document.addEventListener("visibilitychange",()=>{ys=0,document.hidden?(cancelAnimationFrame(ln),ln=0):sa()});var Oi=[...document.querySelectorAll("[data-signal]")];function Vd(i,e=!1){gn=i.dataset.signal,Oi.forEach(t=>{t.setAttribute("aria-selected",String(t===i)),t.tabIndex=t===i?0:-1}),e&&i.focus(),Zd(),sa()}Oi.forEach((i,e)=>{i.addEventListener("click",()=>Vd(i)),i.addEventListener("keydown",t=>{let n;t.key==="ArrowRight"?n=(e+1)%Oi.length:t.key==="ArrowLeft"?n=(e-1+Oi.length)%Oi.length:t.key==="Home"?n=0:t.key==="End"&&(n=Oi.length-1),n!==void 0&&(t.preventDefault(),Vd(Oi[n],!0))})});var Ai=document.getElementById("feedback-dialog"),y3=document.getElementById("feedback-form"),jn=document.getElementById("feedback-message"),Gd=document.getElementById("feedback-name"),ia=document.getElementById("form-status"),Yd;document.querySelectorAll("[data-open-feedback]").forEach(i=>i.addEventListener("click",()=>{Yd=i,ia.textContent="",Ai.showModal()}));Ai.querySelector(".dialog-close").addEventListener("click",()=>Ai.close());Ai.addEventListener("click",i=>{let e=Ai.getBoundingClientRect();i.target===Ai&&(i.clientX<e.left||i.clientX>e.right||i.clientY<e.top||i.clientY>e.bottom)&&Ai.close()});Ai.addEventListener("close",()=>Yd?.focus());function Qd(){return(Gd.value.trim()?Vt("namePrefix")+Gd.value.trim()+`

`:"")+jn.value.trim()}y3.addEventListener("submit",i=>{if(i.preventDefault(),!jn.value.trim()){jn.value="",jn.reportValidity();return}let e="mailto:a.denisova@metalab.ifmo.ru?subject="+encodeURIComponent(Vt("feedbackSubject"))+"&body="+encodeURIComponent(Qd());window.location.href=e,ia.textContent=Vt("draftOpened")});document.getElementById("copy-feedback").addEventListener("click",async()=>{if(!jn.value.trim()){jn.value="",jn.reportValidity();return}try{await navigator.clipboard.writeText(Qd()),ia.textContent=Vt("copied")}catch{jn.focus(),jn.select(),ia.textContent=Vt("copyFailed")}});Object.assign(an,{signalTagHb:"\u042D\u043A\u0441\u043F\u0435\u0440\u0438\u043C\u0435\u043D\u0442\u0430\u043B\u044C\u043D\u0430\u044F \u043C\u043E\u0434\u0435\u043B\u044C",signalTitleHb:"\u041E\u0446\u0435\u043D\u043A\u0430 HbA1c",signalTextHb:"\u0418\u0441\u0441\u043B\u0435\u0434\u0443\u0435\u043C \u0444\u043E\u0440\u043C\u0443 \u0432\u043E\u043B\u043D, \u0441\u043F\u0435\u043A\u0442\u0440\u0430\u043B\u044C\u043D\u044B\u0435 \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0438 \u0438 \u0441\u043E\u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u044F \u043E\u043F\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u043A\u0430\u043D\u0430\u043B\u043E\u0432 \u0434\u043B\u044F \u0440\u0430\u0437\u0440\u0430\u0431\u043E\u0442\u043A\u0438 \u0441\u043E\u0431\u0441\u0442\u0432\u0435\u043D\u043D\u043E\u0439 AI-\u043C\u043E\u0434\u0435\u043B\u0438 HbA1c.",signalDetailHb:"\u0424\u043E\u0440\u043C\u0430 \u0432\u043E\u043B\u043D, \u0441\u043F\u0435\u043A\u0442\u0440 \u0438 \u0441\u043E\u043E\u0442\u043D\u043E\u0448\u0435\u043D\u0438\u044F \u043E\u043F\u0442\u0438\u0447\u0435\u0441\u043A\u0438\u0445 \u043A\u0430\u043D\u0430\u043B\u043E\u0432",hbaCaption:"\u041C\u043D\u043E\u0433\u043E\u0432\u043E\u043B\u043D\u043E\u0432\u043E\u0439 \u0441\u0438\u0433\u043D\u0430\u043B: \u043F\u0440\u0438\u0437\u043D\u0430\u043A\u0438 \u0434\u043B\u044F \u043C\u043E\u0434\u0435\u043B\u0438 HbA1c",monitorNote:`\u041F\u0440\u0438\u043C\u0435\u0440 \u0438\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441\u0430.
\u0423\u0441\u043B\u043E\u0432\u043D\u044B\u0435 \u0437\u043D\u0430\u0447\u0435\u043D\u0438\u044F.`,phaseInsert:"\u041F\u0430\u043B\u0435\u0446 \u043F\u0440\u0438\u0431\u043B\u0438\u0436\u0430\u0435\u0442\u0441\u044F",phaseRecord:"\u0417\u0430\u043F\u0438\u0441\u044C \u043E\u043F\u0442\u0438\u0447\u0435\u0441\u043A\u043E\u0433\u043E \u0441\u0438\u0433\u043D\u0430\u043B\u0430",phaseAnalyse:"\u0410\u043D\u0430\u043B\u0438\u0437 \u043F\u0440\u0438\u0437\u043D\u0430\u043A\u043E\u0432 \u0441\u0438\u0433\u043D\u0430\u043B\u0430",phaseResult:"\u041F\u0440\u0438\u043C\u0435\u0440 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442\u043E\u0432",phaseWithdraw:"\u0417\u0430\u043F\u0438\u0441\u044C \u0437\u0430\u0432\u0435\u0440\u0448\u0435\u043D\u0430",phaseReady:"\u0413\u043E\u0442\u043E\u0432 \u043A \u043D\u043E\u0432\u043E\u0439 \u0437\u0430\u043F\u0438\u0441\u0438"});var rh={phase:"insert",progress:0,hasResults:!1,contact:!1,elapsed:0},gi=document.getElementById("monitor-wave"),Dt=gi.getContext("2d"),v3=Object.fromEntries(Object.keys(Dr).map(i=>[i,document.getElementById("demo-"+i)]));function ep(i){rh=i;let e="phase"+i.phase[0].toUpperCase()+i.phase.slice(1);document.getElementById("monitor-phase").textContent=Vt(e);let t=document.querySelector(".software-overlay");t.dataset.phase=i.phase,document.querySelector(".optical-caption").dataset.active=String(["record","analyse"].includes(i.phase));for(let[s,o]of Object.entries(v3)){let a=i.hasResults?Dr[s]:"\xB7\xB7\xB7";o.textContent!==a&&(o.textContent=a)}let n=Math.round(i.progress*100),r=document.querySelector(".monitor-progress");r.style.setProperty("--progress",n+"%"),r.setAttribute("aria-valuenow",String(n)),document.getElementById("calc-optics").classList.toggle("active",i.progress>.01),document.getElementById("calc-acdc").classList.toggle("active",i.progress>.38),document.getElementById("calc-features").classList.toggle("active",i.progress>.72),tp(i)}function tp(i){if(!Dt)return;let e=gi.clientWidth,t=gi.clientHeight;if(!e||!t)return;let n=Math.min(devicePixelRatio,2);(gi.width!==Math.round(e*n)||gi.height!==Math.round(t*n))&&(gi.width=Math.round(e*n),gi.height=Math.round(t*n)),Dt.setTransform(n,0,0,n,0,0),Dt.clearRect(0,0,e,t),Dt.lineWidth=1,Dt.strokeStyle="#b7edcf12",Dt.beginPath();for(let r=0;r<e;r+=25)Dt.moveTo(r,0),Dt.lineTo(r,t);for(let r=0;r<t;r+=18)Dt.moveTo(0,r),Dt.lineTo(e,r);Dt.stroke(),["#ec9c96","#b7edcf","#9bbfe5"].forEach((r,s)=>{Dt.beginPath();for(let o=0;o<=e;o+=1.5){let a=o/e*4+i.elapsed*.32,l=(a*1.2+s*.025)%1,c=Math.exp(-Math.pow(Math.log((l+.001)/.19)/.36,2)/2),h=i.contact||i.hasResults?1:.07,u=22+s*22-c*17*h+Math.sin(a*1.3)*2*h;Dt.lineTo(o,u)}Dt.strokeStyle=r,Dt.lineWidth=1.2,Dt.stroke()})}new ResizeObserver(()=>tp(rh)).observe(gi);var xi=document.getElementById("software-wave"),$d=xi.getContext("2d"),np=document.getElementById("software-demo"),Et=1,th=0,ta=0;function _3(){return Et<.58?0:Et<.74?1:Et<.9?2:3}function sh(){let i=_3(),e=["appRecordingStatus","appQualityStatus","appFeatureStatus","appEstimateStatus"];document.getElementById("software-status").textContent=Vt(Et===1?"appComplete":e[i]);let t=Math.min(60,Math.round(Et*60));document.getElementById("software-timer").textContent=String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0");for(let[n,r]of Object.entries(Dr))document.getElementById("software-"+n).textContent=Et>=.94?r:"\xB7\xB7\xB7";document.querySelectorAll("[data-app-step]").forEach(n=>n.classList.toggle("active",Number(n.dataset.appStep)===i)),np.disabled=Et<1,document.getElementById("measurement-timer").textContent=document.getElementById("software-timer").textContent,document.querySelector(".app-capture-progress i").style.width=Et*100+"%";for(let[n,r]of Object.entries(Dr))document.getElementById("measurement-"+n).textContent=Et>=.94?r:"\xB7\xB7\xB7";oh(),ah()}function oh(){if(!$d)return;let i=xi.clientWidth,e=xi.clientHeight;if(!i||!e)return;let t=Math.min(devicePixelRatio,2);(xi.width!==Math.round(i*t)||xi.height!==Math.round(e*t))&&(xi.width=Math.round(i*t),xi.height=Math.round(e*t));let n=$d;n.setTransform(t,0,0,t,0,0),n.clearRect(0,0,i,e);let r=document.getElementById("software-sensor").value==="1"?3:6,s=42,o=i-12,a=10,l=e-30,c=(l-a)/r;n.strokeStyle="#b3d7c315",n.lineWidth=1,n.beginPath();for(let h=0;h<=12;h++){let u=s+(o-s)*h/12;n.moveTo(u,a),n.lineTo(u,l)}for(let h=0;h<=r;h++){let u=a+h*c;n.moveTo(s,u),n.lineTo(o,u)}n.stroke(),["#ef9a94","#9edbbb","#9ebee7","#ce9fdf","#ddd0a1","#a6a6de"].slice(0,r).forEach((h,u)=>{n.fillStyle=h,n.font="12px Arial",n.fillText(["Red","Green","Blue","F8","Clear","NIR"][u],0,a+c*(u+.5)+4),n.beginPath();let d=s+(o-s)*Math.min(1,Et/.58);for(let p=s;p<=d;p+=1){let g=(p-s)/(o-s)*60,x=((g*1.2+u*.012)%1+1)%1,m=Math.exp(-Math.pow(Math.log((x+.001)/.19)/.36,2)/2)+.13*Math.exp(-Math.pow((x-.45)/.07,2)),f=Math.sin(g*Math.PI*.42+u*.1)*.11,M=a+c*(u+.7)-(m+f)*c*.49;n.lineTo(p,M)}n.strokeStyle=h,n.lineWidth=1.1,n.stroke()}),n.fillStyle="#819b8d",n.font="12px Arial";for(let h=0;h<=4;h++){let u=s+(o-s)*h/4;n.textAlign=h===4?"right":h===0?"left":"center",n.fillText(String(h*15),u,e-14)}n.textAlign="center",n.fillText(Vt("appTimeAxis"),(s+o)/2,e-1),n.textAlign="left"}function ip(i){th=0,vs?ta&&(Et=Math.min(1,Et+Math.min((i-ta)/1e3,.08)/12)):Et=1,ta=i,sh(),Et<1&&(th=requestAnimationFrame(ip))}np.addEventListener("click",()=>{Et=vs?0:1,ta=0,sh(),Et<1&&(th=requestAnimationFrame(ip))});new ResizeObserver(oh).observe(xi);document.getElementById("software-sensor").addEventListener("change",oh);var oa=document.getElementById("app-measurement"),ra=document.getElementById("software-measurement");function ah(){if(oa.hidden)return;let i=document.getElementById("measurement-wave"),e=i.getContext("2d"),t=i.clientWidth,n=i.clientHeight;if(!t||!n||!e)return;let r=Math.min(devicePixelRatio,2);i.width=Math.round(t*r),i.height=Math.round(n*r),e.setTransform(r,0,0,r,0,0),e.clearRect(0,0,t,n);let s=25,o=t-10,a=n-25;e.strokeStyle="#a0b9a51a",e.lineWidth=1;for(let l=0;l<=12;l++){let c=s+(o-s)*l/12;e.beginPath(),e.moveTo(c,10),e.lineTo(c,a),e.stroke()}for(let l=0;l<4;l++){let c=15+(a-15)*l/3;e.beginPath(),e.moveTo(s,c),e.lineTo(o,c),e.stroke()}e.beginPath();for(let l=s;l<=s+(o-s)*Math.min(1,Et/.58);l++){let c=(l-s)/(o-s)*60,h=c*1.2%1,u=Math.exp(-Math.pow(Math.log((h+.001)/.19)/.36,2)/2),d=Math.sin(c*Math.PI*2*14/60);e.lineTo(l,a*.64-u*a*.35-d*a*.1)}e.strokeStyle="#96e8bd",e.lineWidth=1.3,e.stroke(),e.fillStyle="#b9ccd3",e.font="12px Segoe UI";for(let l=0;l<=6;l++)e.textAlign=l===6?"right":l===0?"left":"center",e.fillText(String(l*10),s+(o-s)*l/6,n-8)}ra.addEventListener("click",()=>{oa.hidden=!1,ra.setAttribute("aria-expanded","true"),ah(),document.getElementById("app-measurement-close").focus({preventScroll:!0})});function rp(){oa.hidden=!0,ra.setAttribute("aria-expanded","false"),ra.focus({preventScroll:!0})}document.getElementById("app-measurement-close").addEventListener("click",rp);oa.addEventListener("keydown",i=>{i.key==="Escape"&&rp()});new ResizeObserver(ah).observe(document.getElementById("measurement-wave"));Kd("ru");Promise.resolve().then(()=>(Fd(),kd)).then(({createDevice:i})=>i(document.getElementById("device-stage"),As,e=>{vs=e,jd(),!e&&ln?(cancelAnimationFrame(ln),ln=0,_s()):sa()},ep)).catch(i=>{console.warn("3D rendering unavailable; showing the device illustration.",i),As.hidden=!0,document.querySelector(".device-controls>span").textContent=nh==="ru"?"\u0418\u043B\u043B\u044E\u0441\u0442\u0440\u0430\u0446\u0438\u044F \u043F\u0440\u043E\u0442\u043E\u0442\u0438\u043F\u0430":"Prototype illustration"});
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
