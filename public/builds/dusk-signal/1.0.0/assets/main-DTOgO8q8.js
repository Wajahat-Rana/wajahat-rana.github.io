var Kd=Object.defineProperty;var Jd=(n,e,t)=>e in n?Kd(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var E=(n,e,t)=>Jd(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const jd="modulepreload",Qd=function(n,e){return new URL(n,e).href},Mh={},Sf=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));s=Promise.allSettled(t.map(c=>{if(c=Qd(c,i),c in Mh)return;Mh[c]=!0;const h=c.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(!!i)for(let g=a.length-1;g>=0;g--){const x=a[g];if(x.href===c&&(!h||x.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${u}`))return;const f=document.createElement("link");if(f.rel=h?"stylesheet":jd,h||(f.as="script"),f.crossOrigin="",f.href=c,l&&f.setAttribute("nonce",l),document.head.appendChild(f),h)return new Promise((g,x)=>{f.addEventListener("load",g),f.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ar="170",ep=0,yh=1,tp=2,bf=1,np=2,di=3,Ei=0,Ft=1,nn=2,ln=0,cs=1,ii=2,Sh=3,bh=4,ip=5,ns=100,sp=101,rp=102,ap=103,op=104,lp=200,cp=201,hp=202,up=203,El=204,Tl=205,fp=206,dp=207,pp=208,mp=209,gp=210,vp=211,xp=212,_p=213,Mp=214,wl=0,Al=1,Rl=2,Ks=3,Cl=4,Pl=5,Ll=6,Dl=7,Ef=0,yp=1,Sp=2,Si=0,bp=1,Ep=2,Tp=3,wp=4,Ap=5,Rp=6,Tf=7,wf=300,Js=301,js=302,Il=303,Ul=304,ho=306,Qs=1e3,rs=1001,Nl=1002,cn=1003,Cp=1004,Qr=1005,gn=1006,To=1007,Bi=1008,rn=1009,Af=1010,Rf=1011,Or=1012,Tc=1013,Hi=1014,ei=1015,or=1016,wc=1017,Ac=1018,fs=1020,Cf=35902,Pf=1021,Lf=1022,Gn=1023,Df=1024,If=1025,$s=1026,ds=1027,Rc=1028,Cc=1029,Uf=1030,Pc=1031,Lc=1033,Ga=33776,Ha=33777,Va=33778,Wa=33779,Fl=35840,Ol=35841,Bl=35842,zl=35843,kl=36196,Gl=37492,Hl=37496,Vl=37808,Wl=37809,Xl=37810,ql=37811,Yl=37812,$l=37813,Zl=37814,Kl=37815,Jl=37816,jl=37817,Ql=37818,ec=37819,tc=37820,nc=37821,Xa=36492,ic=36494,sc=36495,Nf=36283,rc=36284,ac=36285,oc=36286,qr=3200,Pp=3201,Ff=0,Lp=1,Jn="",vt="srgb",Vi="srgb-linear",uo="linear",_t="srgb",_s=7680,Eh=519,Dp=512,Ip=513,Up=514,Of=515,Np=516,Fp=517,Op=518,Bp=519,Th=35044,ti=35048,wh="300 es",vi=2e3,ja=2001;class wi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wo=Math.PI/180,lc=180/Math.PI;function lr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Qt[n&255]+Qt[n>>8&255]+Qt[n>>16&255]+Qt[n>>24&255]+"-"+Qt[e&255]+Qt[e>>8&255]+"-"+Qt[e>>16&15|64]+Qt[e>>24&255]+"-"+Qt[t&63|128]+Qt[t>>8&255]+"-"+Qt[t>>16&255]+Qt[t>>24&255]+Qt[i&255]+Qt[i>>8&255]+Qt[i>>16&255]+Qt[i>>24&255]).toLowerCase()}function Yt(n,e,t){return Math.max(e,Math.min(t,n))}function zp(n,e){return(n%e+e)%e}function Ao(n,e,t){return(1-t)*n+t*e}function pr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function un(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class ee{constructor(e=0,t=0){ee.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ze{constructor(e,t,i,s,r,a,o,l,c){Ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],x=s[0],m=s[3],p=s[6],y=s[1],S=s[4],M=s[7],I=s[2],w=s[5],R=s[8];return r[0]=a*x+o*y+l*I,r[3]=a*m+o*S+l*w,r[6]=a*p+o*M+l*R,r[1]=c*x+h*y+u*I,r[4]=c*m+h*S+u*w,r[7]=c*p+h*M+u*R,r[2]=d*x+f*y+g*I,r[5]=d*m+f*S+g*w,r[8]=d*p+f*M+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=t*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=f*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ro.makeScale(e,t)),this}rotate(e){return this.premultiply(Ro.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ro.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ro=new Ze;function Bf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function kp(){const n=Qa("canvas");return n.style.display="block",n}const Ah={};function Cr(n){n in Ah||(Ah[n]=!0,console.warn(n))}function Gp(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function Hp(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Vp(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const at={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===_t&&(n.r=bi(n.r),n.g=bi(n.g),n.b=bi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===_t&&(n.r=Zs(n.r),n.g=Zs(n.g),n.b=Zs(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Jn?uo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function bi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Zs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Rh=[.64,.33,.3,.6,.15,.06],Ch=[.2126,.7152,.0722],Ph=[.3127,.329],Lh=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dh=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);at.define({[Vi]:{primaries:Rh,whitePoint:Ph,transfer:uo,toXYZ:Lh,fromXYZ:Dh,luminanceCoefficients:Ch,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:Rh,whitePoint:Ph,transfer:_t,toXYZ:Lh,fromXYZ:Dh,luminanceCoefficients:Ch,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}});let Ms;class Wp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ms===void 0&&(Ms=Qa("canvas")),Ms.width=e.width,Ms.height=e.height;const i=Ms.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ms}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Qa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=bi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(bi(t[i]/255)*255):t[i]=bi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Xp=0;class zf{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=lr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Co(s[a].image)):r.push(Co(s[a]))}else r=Co(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function Co(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Wp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let qp=0;class Wt extends wi{constructor(e=Wt.DEFAULT_IMAGE,t=Wt.DEFAULT_MAPPING,i=rs,s=rs,r=gn,a=Bi,o=Gn,l=rn,c=Wt.DEFAULT_ANISOTROPY,h=Jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=lr(),this.name="",this.source=new zf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ee(0,0),this.repeat=new ee(1,1),this.center=new ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==wf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qs:e.x=e.x-Math.floor(e.x);break;case rs:e.x=e.x<0?0:1;break;case Nl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qs:e.y=e.y-Math.floor(e.y);break;case rs:e.y=e.y<0?0:1;break;case Nl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Wt.DEFAULT_IMAGE=null;Wt.DEFAULT_MAPPING=wf;Wt.DEFAULT_ANISOTROPY=1;class wt{constructor(e=0,t=0,i=0,s=1){wt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(c+1)/2,M=(f+1)/2,I=(p+1)/2,w=(h+d)/4,R=(u+x)/4,L=(g+m)/4;return S>M&&S>I?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=w/i,r=R/i):M>I?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=w/s,r=L/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=R/r,s=L/r),this.set(i,s,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Yp extends wi{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new wt(0,0,e,t),this.scissorTest=!1,this.viewport=new wt(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Wt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new zf(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jt extends Yp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class kf extends Wt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $p extends Wt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cr{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[a+0],f=r[a+1],g=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(u!==x||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*x,y=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const I=Math.sqrt(S),w=Math.atan2(I,p*y);m=Math.sin(m*w)/I,o=Math.sin(o*w)/I}const M=o*y;if(l=l*m+d*M,c=c*m+f*M,h=h*m+g*M,u=u*m+x*M,m===1-o){const I=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=I,c*=I,h*=I,u*=I}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-o*f,e[t+2]=c*g+h*f+o*d-l*u,e[t+3]=h*g-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Yt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*s+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(e=0,t=0,i=0){D.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ih.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ih.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Po.copy(this).projectOnVector(e),this.sub(Po)}reflect(e){return this.sub(Po.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Yt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Po=new D,Ih=new cr;class ms{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Un):Un.fromBufferAttribute(r,a),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ea.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ea.copy(i.boundingBox)),ea.applyMatrix4(e.matrixWorld),this.union(ea)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(mr),ta.subVectors(this.max,mr),ys.subVectors(e.a,mr),Ss.subVectors(e.b,mr),bs.subVectors(e.c,mr),Pi.subVectors(Ss,ys),Li.subVectors(bs,Ss),Yi.subVectors(ys,bs);let t=[0,-Pi.z,Pi.y,0,-Li.z,Li.y,0,-Yi.z,Yi.y,Pi.z,0,-Pi.x,Li.z,0,-Li.x,Yi.z,0,-Yi.x,-Pi.y,Pi.x,0,-Li.y,Li.x,0,-Yi.y,Yi.x,0];return!Lo(t,ys,Ss,bs,ta)||(t=[1,0,0,0,1,0,0,0,1],!Lo(t,ys,Ss,bs,ta))?!1:(na.crossVectors(Pi,Li),t=[na.x,na.y,na.z],Lo(t,ys,Ss,bs,ta))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(li),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const li=[new D,new D,new D,new D,new D,new D,new D,new D],Un=new D,ea=new ms,ys=new D,Ss=new D,bs=new D,Pi=new D,Li=new D,Yi=new D,mr=new D,ta=new D,na=new D,$i=new D;function Lo(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){$i.fromArray(n,r);const o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=e.dot($i),c=t.dot($i),h=i.dot($i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Zp=new ms,gr=new D,Do=new D;class gs{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Zp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;gr.subVectors(e,this.center);const t=gr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(gr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Do.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(gr.copy(e.center).add(Do)),this.expandByPoint(gr.copy(e.center).sub(Do))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ci=new D,Io=new D,ia=new D,Di=new D,Uo=new D,sa=new D,No=new D;class Dc{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ci.copy(this.origin).addScaledVector(this.direction,t),ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Io.copy(e).add(t).multiplyScalar(.5),ia.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(Io);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ia),o=Di.dot(this.direction),l=-Di.dot(ia),c=Di.lengthSq(),h=Math.abs(1-a*a);let u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Io).addScaledVector(ia,d),f}intersectSphere(e,t){ci.subVectors(e.center,this.origin);const i=ci.dot(this.direction),s=ci.dot(ci)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,ci)!==null}intersectTriangle(e,t,i,s,r){Uo.subVectors(t,e),sa.subVectors(i,e),No.crossVectors(Uo,sa);let a=this.direction.dot(No),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Di.subVectors(this.origin,e);const l=o*this.direction.dot(sa.crossVectors(Di,sa));if(l<0)return null;const c=o*this.direction.dot(Uo.cross(Di));if(c<0||l+c>a)return null;const h=-o*Di.dot(No);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(e,t,i,s,r,a,o,l,c,h,u,d,f,g,x,m){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,f,g,x,m)}set(e,t,i,s,r,a,o,l,c,h,u,d,f,g,x,m){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/Es.setFromMatrixColumn(e,0).length(),r=1/Es.setFromMatrixColumn(e,1).length(),a=1/Es.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d+x*o,t[4]=g*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-g,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,g=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,g=o*h,x=o*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=g*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-x*u}else if(e.order==="XZY"){const d=a*l,f=a*c,g=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kp,e,Jp)}lookAt(e,t,i){const s=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),Ii.crossVectors(i,xn),Ii.lengthSq()===0&&(Math.abs(i.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),Ii.crossVectors(i,xn)),Ii.normalize(),ra.crossVectors(xn,Ii),s[0]=Ii.x,s[4]=ra.x,s[8]=xn.x,s[1]=Ii.y,s[5]=ra.y,s[9]=xn.y,s[2]=Ii.z,s[6]=ra.z,s[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],x=i[6],m=i[10],p=i[14],y=i[3],S=i[7],M=i[11],I=i[15],w=s[0],R=s[4],L=s[8],v=s[12],_=s[1],C=s[5],B=s[9],N=s[13],V=s[2],q=s[6],H=s[10],se=s[14],W=s[3],ue=s[7],xe=s[11],Ae=s[15];return r[0]=a*w+o*_+l*V+c*W,r[4]=a*R+o*C+l*q+c*ue,r[8]=a*L+o*B+l*H+c*xe,r[12]=a*v+o*N+l*se+c*Ae,r[1]=h*w+u*_+d*V+f*W,r[5]=h*R+u*C+d*q+f*ue,r[9]=h*L+u*B+d*H+f*xe,r[13]=h*v+u*N+d*se+f*Ae,r[2]=g*w+x*_+m*V+p*W,r[6]=g*R+x*C+m*q+p*ue,r[10]=g*L+x*B+m*H+p*xe,r[14]=g*v+x*N+m*se+p*Ae,r[3]=y*w+S*_+M*V+I*W,r[7]=y*R+S*C+M*q+I*ue,r[11]=y*L+S*B+M*H+I*xe,r[15]=y*v+S*N+M*se+I*Ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*f-i*l*f)+x*(+t*l*f-t*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+t*c*u-t*o*f-r*a*u+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-t*l*u+t*o*d+s*a*u-i*a*d+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=u*m*c-x*d*c+x*l*f-o*m*f-u*l*p+o*d*p,S=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,M=h*x*c-g*u*c+g*o*f-a*x*f-h*o*p+a*u*p,I=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,w=t*y+i*S+s*M+r*I;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/w;return e[0]=y*R,e[1]=(x*d*r-u*m*r-x*s*f+i*m*f+u*s*p-i*d*p)*R,e[2]=(o*m*r-x*l*r+x*s*c-i*m*c-o*s*p+i*l*p)*R,e[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*f-i*l*f)*R,e[4]=S*R,e[5]=(h*m*r-g*d*r+g*s*f-t*m*f-h*s*p+t*d*p)*R,e[6]=(g*l*r-a*m*r-g*s*c+t*m*c+a*s*p-t*l*p)*R,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*f+t*l*f)*R,e[8]=M*R,e[9]=(g*u*r-h*x*r-g*i*f+t*x*f+h*i*p-t*u*p)*R,e[10]=(a*x*r-g*o*r+g*i*c-t*x*c-a*i*p+t*o*p)*R,e[11]=(h*o*r-a*u*r-h*i*c+t*u*c+a*i*f-t*o*f)*R,e[12]=I*R,e[13]=(h*x*s-g*u*s+g*i*d-t*x*d-h*i*m+t*u*m)*R,e[14]=(g*o*s-a*x*s-g*i*l+t*x*l+a*i*m-t*o*m)*R,e[15]=(a*u*s-h*o*s+h*i*l-t*u*l-a*i*d+t*o*d)*R,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,x=a*h,m=a*u,p=o*u,y=l*c,S=l*h,M=l*u,I=i.x,w=i.y,R=i.z;return s[0]=(1-(x+p))*I,s[1]=(f+M)*I,s[2]=(g-S)*I,s[3]=0,s[4]=(f-M)*w,s[5]=(1-(d+p))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+S)*R,s[9]=(m-y)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=Es.set(s[0],s[1],s[2]).length();const a=Es.set(s[4],s[5],s[6]).length(),o=Es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Nn.copy(this);const c=1/r,h=1/a,u=1/o;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,t.setFromRotationMatrix(Nn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=vi){const l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s);let f,g;if(o===vi)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===ja)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=vi){const l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(a-r),d=(t+e)*c,f=(i+s)*h;let g,x;if(o===vi)g=(a+r)*u,x=-2*u;else if(o===ja)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Es=new D,Nn=new ht,Kp=new D(0,0,0),Jp=new D(1,1,1),Ii=new D,ra=new D,xn=new D,Uh=new ht,Nh=new cr;class Vn{constructor(e=0,t=0,i=0,s=Vn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Yt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Yt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Yt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Uh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Uh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nh.setFromEuler(this),this.setFromQuaternion(Nh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Vn.DEFAULT_ORDER="XYZ";class Gf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let jp=0;const Fh=new D,Ts=new cr,hi=new ht,aa=new D,vr=new D,Qp=new D,em=new cr,Oh=new D(1,0,0),Bh=new D(0,1,0),zh=new D(0,0,1),kh={type:"added"},tm={type:"removed"},ws={type:"childadded",child:null},Fo={type:"childremoved",child:null};class It extends wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=It.DEFAULT_UP.clone();const e=new D,t=new Vn,i=new cr,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ze}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=It.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.multiply(Ts),this}rotateOnWorldAxis(e,t){return Ts.setFromAxisAngle(e,t),this.quaternion.premultiply(Ts),this}rotateX(e){return this.rotateOnAxis(Oh,e)}rotateY(e){return this.rotateOnAxis(Bh,e)}rotateZ(e){return this.rotateOnAxis(zh,e)}translateOnAxis(e,t){return Fh.copy(e).applyQuaternion(this.quaternion),this.position.add(Fh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Oh,e)}translateY(e){return this.translateOnAxis(Bh,e)}translateZ(e){return this.translateOnAxis(zh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?aa.copy(e):aa.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),vr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(vr,aa,this.up):hi.lookAt(aa,vr,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),Ts.setFromRotationMatrix(hi),this.quaternion.premultiply(Ts.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kh),ws.child=e,this.dispatchEvent(ws),ws.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tm),Fo.child=e,this.dispatchEvent(Fo),Fo.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kh),ws.child=e,this.dispatchEvent(ws),ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,e,Qp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vr,em,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}It.DEFAULT_UP=new D(0,1,0);It.DEFAULT_MATRIX_AUTO_UPDATE=!0;It.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Fn=new D,ui=new D,Oo=new D,fi=new D,As=new D,Rs=new D,Gh=new D,Bo=new D,zo=new D,ko=new D,Go=new wt,Ho=new wt,Vo=new wt;class kn{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Fn.subVectors(e,t),s.cross(Fn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Fn.subVectors(s,t),ui.subVectors(i,t),Oo.subVectors(e,t);const a=Fn.dot(Fn),o=Fn.dot(ui),l=Fn.dot(Oo),c=ui.dot(ui),h=ui.dot(Oo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Go.setScalar(0),Ho.setScalar(0),Vo.setScalar(0),Go.fromBufferAttribute(e,t),Ho.fromBufferAttribute(e,i),Vo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Go,r.x),a.addScaledVector(Ho,r.y),a.addScaledVector(Vo,r.z),a}static isFrontFacing(e,t,i,s){return Fn.subVectors(i,t),ui.subVectors(e,t),Fn.cross(ui).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Fn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return kn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return kn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return kn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return kn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return kn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;As.subVectors(s,i),Rs.subVectors(r,i),Bo.subVectors(e,i);const l=As.dot(Bo),c=Rs.dot(Bo);if(l<=0&&c<=0)return t.copy(i);zo.subVectors(e,s);const h=As.dot(zo),u=Rs.dot(zo);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(As,a);ko.subVectors(e,r);const f=As.dot(ko),g=Rs.dot(ko);if(g>=0&&f<=g)return t.copy(r);const x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(i).addScaledVector(Rs,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Gh.subVectors(r,s),o=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(Gh,o);const p=1/(m+x+d);return a=x*p,o=d*p,t.copy(i).addScaledVector(As,a).addScaledVector(Rs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Hf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},oa={h:0,s:0,l:0};function Wo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Le{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=at.workingColorSpace){if(e=zp(e,1),t=Yt(t,0,1),i=Yt(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Wo(a,r,e+1/3),this.g=Wo(a,r,e),this.b=Wo(a,r,e-1/3)}return at.toWorkingColorSpace(this,s),this}setStyle(e,t=vt){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){const i=Hf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=Zs(e.r),this.g=Zs(e.g),this.b=Zs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return at.fromWorkingColorSpace(en.copy(this),e),Math.round(Yt(en.r*255,0,255))*65536+Math.round(Yt(en.g*255,0,255))*256+Math.round(Yt(en.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(en.copy(this),t);const i=en.r,s=en.g,r=en.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=vt){at.fromWorkingColorSpace(en.copy(this),e);const t=en.r,i=en.g,s=en.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ui),this.setHSL(Ui.h+e,Ui.s+t,Ui.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ui),e.getHSL(oa);const i=Ao(Ui.h,oa.h,t),s=Ao(Ui.s,oa.s,t),r=Ao(Ui.l,oa.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new Le;Le.NAMES=Hf;let nm=0;class Ai extends wi{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=lr(),this.name="",this.blending=cs,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=El,this.blendDst=Tl,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==cs&&(i.blending=this.blending),this.side!==Ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==El&&(i.blendSrc=this.blendSrc),this.blendDst!==Tl&&(i.blendDst=this.blendDst),this.blendEquation!==ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ks&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Eh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ht extends Ai{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.combine=Ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Nt=new D,la=new ee;class At{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Th,this.updateRanges=[],this.gpuType=ei,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)la.fromBufferAttribute(this,t),la.applyMatrix3(e),this.setXY(t,la.x,la.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix3(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyMatrix4(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.applyNormalMatrix(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Nt.fromBufferAttribute(this,t),Nt.transformDirection(e),this.setXYZ(t,Nt.x,Nt.y,Nt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=pr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=un(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=pr(t,this.array)),t}setX(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=pr(t,this.array)),t}setY(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=pr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=pr(t,this.array)),t}setW(e,t){return this.normalized&&(t=un(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array),s=un(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=un(t,this.array),i=un(i,this.array),s=un(s,this.array),r=un(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Th&&(e.usage=this.usage),e}}class Vf extends At{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Wf extends At{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ut extends At{constructor(e,t,i){super(new Float32Array(e),t,i)}}let im=0;const En=new ht,Xo=new It,Cs=new D,_n=new ms,xr=new ms,kt=new D;class Ct extends wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Bf(e)?Wf:Vf)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return En.makeRotationFromQuaternion(e),this.applyMatrix4(En),this}rotateX(e){return En.makeRotationX(e),this.applyMatrix4(En),this}rotateY(e){return En.makeRotationY(e),this.applyMatrix4(En),this}rotateZ(e){return En.makeRotationZ(e),this.applyMatrix4(En),this}translate(e,t,i){return En.makeTranslation(e,t,i),this.applyMatrix4(En),this}scale(e,t,i){return En.makeScale(e,t,i),this.applyMatrix4(En),this}lookAt(e){return Xo.lookAt(e),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cs).negate(),this.translate(Cs.x,Cs.y,Cs.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(i,3))}else{for(let i=0,s=t.count;i<s;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];_n.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,_n.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,_n.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(_n.min),this.boundingBox.expandByPoint(_n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new gs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){const i=this.boundingSphere.center;if(_n.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];xr.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(_n.min,xr.min),_n.expandByPoint(kt),kt.addVectors(_n.max,xr.max),_n.expandByPoint(kt)):(_n.expandByPoint(xr.min),_n.expandByPoint(xr.max))}_n.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)kt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(kt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)kt.fromBufferAttribute(o,c),l&&(Cs.fromBufferAttribute(e,c),kt.add(Cs)),s=Math.max(s,i.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new D,l[L]=new D;const c=new D,h=new D,u=new D,d=new ee,f=new ee,g=new ee,x=new D,m=new D;function p(L,v,_){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,v),u.fromBufferAttribute(i,_),d.fromBufferAttribute(r,L),f.fromBufferAttribute(r,v),g.fromBufferAttribute(r,_),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(C),o[L].add(x),o[v].add(x),o[_].add(x),l[L].add(m),l[v].add(m),l[_].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,v=y.length;L<v;++L){const _=y[L],C=_.start,B=_.count;for(let N=C,V=C+B;N<V;N+=3)p(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const S=new D,M=new D,I=new D,w=new D;function R(L){I.fromBufferAttribute(s,L),w.copy(I);const v=o[L];S.copy(v),S.sub(I.multiplyScalar(I.dot(v))).normalize(),M.crossVectors(w,v);const C=M.dot(l[L])<0?-1:1;a.setXYZW(L,S.x,S.y,S.z,C)}for(let L=0,v=y.length;L<v;++L){const _=y[L],C=_.start,B=_.count;for(let N=C,V=C+B;N<V;N+=3)R(e.getX(N+0)),R(e.getX(N+1)),R(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(e)for(let d=0,f=e.count;d<f;d+=3){const g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?f=l[x]*o.data.stride+o.offset:f=l[x]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new At(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ct,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hh=new ht,Zi=new Dc,ca=new gs,Vh=new D,ha=new D,ua=new D,fa=new D,qo=new D,da=new D,Wh=new D,pa=new D;class it extends It{constructor(e=new Ct,t=new Ht){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){da.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(qo.fromBufferAttribute(u,e),a?da.addScaledVector(qo,h):da.addScaledVector(qo.sub(t),h))}t.add(da)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(r),Zi.copy(e.ray).recast(e.near),!(ca.containsPoint(Zi.origin)===!1&&(Zi.intersectSphere(ca,Vh)===null||Zi.origin.distanceToSquared(Vh)>(e.far-e.near)**2))&&(Hh.copy(r).invert(),Zi.copy(e.ray).applyMatrix4(Hh),!(i.boundingBox!==null&&Zi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Zi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,I=S;M<I;M+=3){const w=o.getX(M),R=o.getX(M+1),L=o.getX(M+2);s=ma(this,p,e,i,c,h,u,w,R,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(o.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const y=o.getX(m),S=o.getX(m+1),M=o.getX(m+2);s=ma(this,a,e,i,c,h,u,y,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let M=y,I=S;M<I;M+=3){const w=M,R=M+1,L=M+2;s=ma(this,p,e,i,c,h,u,w,R,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){const y=m,S=m+1,M=m+2;s=ma(this,a,e,i,c,h,u,y,S,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function sm(n,e,t,i,s,r,a,o){let l;if(e.side===Ft?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Ei,o),l===null)return null;pa.copy(o),pa.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(pa);return c<t.near||c>t.far?null:{distance:c,point:pa.clone(),object:n}}function ma(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,ha),n.getVertexPosition(l,ua),n.getVertexPosition(c,fa);const h=sm(n,e,t,i,ha,ua,fa,Wh);if(h){const u=new D;kn.getBarycoord(Wh,ha,ua,fa,u),s&&(h.uv=kn.getInterpolatedAttribute(s,o,l,c,u,new ee)),r&&(h.uv1=kn.getInterpolatedAttribute(r,o,l,c,u,new ee)),a&&(h.normal=kn.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new D,materialIndex:0};kn.getNormal(ha,ua,fa,d.normal),h.face=d,h.barycoord=u}return h}class Zt extends Ct{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,t,e,a,r,0),g("z","y","x",1,-1,i,t,-e,a,r,1),g("x","z","y",1,1,e,i,t,s,a,2),g("x","z","y",1,-1,e,i,-t,s,a,3),g("x","y","z",1,-1,e,t,i,s,r,4),g("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(h,3)),this.setAttribute("uv",new ut(u,2));function g(x,m,p,y,S,M,I,w,R,L,v){const _=M/R,C=I/L,B=M/2,N=I/2,V=w/2,q=R+1,H=L+1;let se=0,W=0;const ue=new D;for(let xe=0;xe<H;xe++){const Ae=xe*C-N;for(let Xe=0;Xe<q;Xe++){const dt=Xe*_-B;ue[x]=dt*y,ue[m]=Ae*S,ue[p]=V,c.push(ue.x,ue.y,ue.z),ue[x]=0,ue[m]=0,ue[p]=w>0?1:-1,h.push(ue.x,ue.y,ue.z),u.push(Xe/R),u.push(1-xe/L),se+=1}}for(let xe=0;xe<L;xe++)for(let Ae=0;Ae<R;Ae++){const Xe=d+Ae+q*xe,dt=d+Ae+q*(xe+1),Z=d+(Ae+1)+q*(xe+1),oe=d+(Ae+1)+q*xe;l.push(Xe,dt,oe),l.push(dt,Z,oe),W+=6}o.addGroup(f,W,v),f+=W,d+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function er(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function an(n){const e={};for(let t=0;t<n.length;t++){const i=er(n[t]);for(const s in i)e[s]=i[s]}return e}function rm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xf(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}const qf={clone:er,merge:an};var am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ut extends Ai{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=am,this.fragmentShader=om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=rm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Ic extends It{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=vi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ni=new D,Xh=new ee,qh=new ee;class Mn extends Ic{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=lc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lc*2*Math.atan(Math.tan(wo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ni.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z),Ni.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ni.x,Ni.y).multiplyScalar(-e/Ni.z)}getViewSize(e,t){return this.getViewBounds(e,Xh,qh),t.subVectors(qh,Xh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(wo*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ps=-90,Ls=1;class lm extends It{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Mn(Ps,Ls,e,t);s.layers=this.layers,this.add(s);const r=new Mn(Ps,Ls,e,t);r.layers=this.layers,this.add(r);const a=new Mn(Ps,Ls,e,t);a.layers=this.layers,this.add(a);const o=new Mn(Ps,Ls,e,t);o.layers=this.layers,this.add(o);const l=new Mn(Ps,Ls,e,t);l.layers=this.layers,this.add(l);const c=new Mn(Ps,Ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ja)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Yf extends Wt{constructor(e,t,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:Js,super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class cm extends Jt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Yf(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zt(5,5,5),r=new Ut({name:"CubemapFromEquirect",uniforms:er(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ft,blending:ln});r.uniforms.tEquirect.value=t;const a=new it(s,r),o=t.minFilter;return t.minFilter===Bi&&(t.minFilter=gn),new lm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const Yo=new D,hm=new D,um=new Ze;class es{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Yo.subVectors(i,t).cross(hm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Yo),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||um.getNormalMatrix(e),s=this.coplanarPoint(Yo).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ki=new gs,ga=new D;class Uc{constructor(e=new es,t=new es,i=new es,s=new es,r=new es,a=new es){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=vi){const i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],f=s[8],g=s[9],x=s[10],m=s[11],p=s[12],y=s[13],S=s[14],M=s[15];if(i[0].setComponents(l-r,d-c,m-f,M-p).normalize(),i[1].setComponents(l+r,d+c,m+f,M+p).normalize(),i[2].setComponents(l+a,d+h,m+g,M+y).normalize(),i[3].setComponents(l-a,d-h,m-g,M-y).normalize(),i[4].setComponents(l-o,d-u,m-x,M-S).normalize(),t===vi)i[5].setComponents(l+o,d+u,m+x,M+S).normalize();else if(t===ja)i[5].setComponents(o,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){return Ki.center.set(0,0,0),Ki.radius=.7071067811865476,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(ga.x=s.normal.x>0?e.max.x:e.min.x,ga.y=s.normal.y>0?e.max.y:e.min.y,ga.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ga)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function $f(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function fm(n){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],x=u[f];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const x=u[f];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Wi extends Ct{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<h;p++){const y=p*d-a;for(let S=0;S<c;S++){const M=S*u-r;g.push(M,-y,0),x.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){const S=y+c*p,M=y+c*(p+1),I=y+1+c*(p+1),w=y+1+c*p;f.push(S,M,w),f.push(M,I,w)}this.setIndex(f),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wi(e.width,e.height,e.widthSegments,e.heightSegments)}}var dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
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
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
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
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ym=`#ifdef USE_BATCHING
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
#endif`,Sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wm=`#ifdef USE_IRIDESCENCE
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
#endif`,Am=`#ifdef USE_BUMPMAP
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
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Dm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Im=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Um=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fm=`#define PI 3.141592653589793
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
} // validated`,Om=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bm=`vec3 transformedNormal = objectNormal;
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
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ym=`#ifdef USE_ENVMAP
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
#endif`,$m=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eg=`#ifdef USE_GRADIENTMAP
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
}`,tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sg=`uniform bool receiveShadow;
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
#endif`,rg=`#ifdef USE_ENVMAP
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
#endif`,ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hg=`PhysicalMaterial material;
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
#endif`,ug=`struct PhysicalMaterial {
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
}`,fg=`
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
#endif`,dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,pg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_g=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Sg=`#if defined( USE_POINTS_UV )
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
#endif`,bg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Eg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Tg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rg=`#ifdef USE_MORPHTARGETS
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
#endif`,Cg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Lg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ug=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ng=`#ifdef USE_NORMALMAP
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
#endif`,Fg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Og=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,zg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Gg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,$g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jg=`float getShadowMask() {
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
}`,jg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,e0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,t0=`#ifdef USE_SKINNING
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
#endif`,n0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,o0=`#ifdef USE_TRANSMISSION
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
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const f0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d0=`uniform sampler2D t2D;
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`#include <common>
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
}`,_0=`#if DEPTH_PACKING == 3200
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
}`,M0=`#define DISTANCE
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
}`,y0=`#define DISTANCE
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`uniform float scale;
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
}`,T0=`uniform vec3 diffuse;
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
}`,w0=`#include <common>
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
}`,A0=`uniform vec3 diffuse;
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
}`,R0=`#define LAMBERT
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
}`,C0=`#define LAMBERT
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
}`,P0=`#define MATCAP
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
}`,L0=`#define MATCAP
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
}`,D0=`#define NORMAL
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
}`,I0=`#define NORMAL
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
}`,U0=`#define PHONG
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
}`,N0=`#define PHONG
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
}`,F0=`#define STANDARD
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
}`,O0=`#define STANDARD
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
}`,B0=`#define TOON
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
}`,z0=`#define TOON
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
}`,k0=`uniform float size;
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
}`,G0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,V0=`uniform vec3 color;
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
}`,W0=`uniform float rotation;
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
}`,X0=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:dm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:vm,alphatest_pars_fragment:xm,aomap_fragment:_m,aomap_pars_fragment:Mm,batching_pars_vertex:ym,batching_vertex:Sm,begin_vertex:bm,beginnormal_vertex:Em,bsdfs:Tm,iridescence_fragment:wm,bumpmap_pars_fragment:Am,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Lm,color_fragment:Dm,color_pars_fragment:Im,color_pars_vertex:Um,color_vertex:Nm,common:Fm,cube_uv_reflection_fragment:Om,defaultnormal_vertex:Bm,displacementmap_pars_vertex:zm,displacementmap_vertex:km,emissivemap_fragment:Gm,emissivemap_pars_fragment:Hm,colorspace_fragment:Vm,colorspace_pars_fragment:Wm,envmap_fragment:Xm,envmap_common_pars_fragment:qm,envmap_pars_fragment:Ym,envmap_pars_vertex:$m,envmap_physical_pars_fragment:rg,envmap_vertex:Zm,fog_vertex:Km,fog_pars_vertex:Jm,fog_fragment:jm,fog_pars_fragment:Qm,gradientmap_pars_fragment:eg,lightmap_pars_fragment:tg,lights_lambert_fragment:ng,lights_lambert_pars_fragment:ig,lights_pars_begin:sg,lights_toon_fragment:ag,lights_toon_pars_fragment:og,lights_phong_fragment:lg,lights_phong_pars_fragment:cg,lights_physical_fragment:hg,lights_physical_pars_fragment:ug,lights_fragment_begin:fg,lights_fragment_maps:dg,lights_fragment_end:pg,logdepthbuf_fragment:mg,logdepthbuf_pars_fragment:gg,logdepthbuf_pars_vertex:vg,logdepthbuf_vertex:xg,map_fragment:_g,map_pars_fragment:Mg,map_particle_fragment:yg,map_particle_pars_fragment:Sg,metalnessmap_fragment:bg,metalnessmap_pars_fragment:Eg,morphinstance_vertex:Tg,morphcolor_vertex:wg,morphnormal_vertex:Ag,morphtarget_pars_vertex:Rg,morphtarget_vertex:Cg,normal_fragment_begin:Pg,normal_fragment_maps:Lg,normal_pars_fragment:Dg,normal_pars_vertex:Ig,normal_vertex:Ug,normalmap_pars_fragment:Ng,clearcoat_normal_fragment_begin:Fg,clearcoat_normal_fragment_maps:Og,clearcoat_pars_fragment:Bg,iridescence_pars_fragment:zg,opaque_fragment:kg,packing:Gg,premultiplied_alpha_fragment:Hg,project_vertex:Vg,dithering_fragment:Wg,dithering_pars_fragment:Xg,roughnessmap_fragment:qg,roughnessmap_pars_fragment:Yg,shadowmap_pars_fragment:$g,shadowmap_pars_vertex:Zg,shadowmap_vertex:Kg,shadowmask_pars_fragment:Jg,skinbase_vertex:jg,skinning_pars_vertex:Qg,skinning_vertex:e0,skinnormal_vertex:t0,specularmap_fragment:n0,specularmap_pars_fragment:i0,tonemapping_fragment:s0,tonemapping_pars_fragment:r0,transmission_fragment:a0,transmission_pars_fragment:o0,uv_pars_fragment:l0,uv_pars_vertex:c0,uv_vertex:h0,worldpos_vertex:u0,background_vert:f0,background_frag:d0,backgroundCube_vert:p0,backgroundCube_frag:m0,cube_vert:g0,cube_frag:v0,depth_vert:x0,depth_frag:_0,distanceRGBA_vert:M0,distanceRGBA_frag:y0,equirect_vert:S0,equirect_frag:b0,linedashed_vert:E0,linedashed_frag:T0,meshbasic_vert:w0,meshbasic_frag:A0,meshlambert_vert:R0,meshlambert_frag:C0,meshmatcap_vert:P0,meshmatcap_frag:L0,meshnormal_vert:D0,meshnormal_frag:I0,meshphong_vert:U0,meshphong_frag:N0,meshphysical_vert:F0,meshphysical_frag:O0,meshtoon_vert:B0,meshtoon_frag:z0,points_vert:k0,points_frag:G0,shadow_vert:H0,shadow_frag:V0,sprite_vert:W0,sprite_frag:X0},fe={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},On={basic:{uniforms:an([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:an([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Le(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:an([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:an([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:an([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new Le(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:an([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:an([fe.points,fe.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:an([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:an([fe.common,fe.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:an([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:an([fe.sprite,fe.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:an([fe.common,fe.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:an([fe.lights,fe.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};On.physical={uniforms:an([On.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const va={r:0,b:0,g:0},Ji=new Vn,q0=new ht;function Y0(n,e,t,i,s,r,a){const o=new Le(0);let l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?t:e).get(S)),S}function x(y){let S=!1;const M=g(y);M===null?p(o,l):M&&M.isColor&&(p(M,1),S=!0);const I=n.xr.getEnvironmentBlendMode();I==="additive"?i.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,S){const M=g(S);M&&(M.isCubeTexture||M.mapping===ho)?(h===void 0&&(h=new it(new Zt(1,1,1),new Ut({name:"BackgroundCubeMaterial",uniforms:er(On.backgroundCube.uniforms),vertexShader:On.backgroundCube.vertexShader,fragmentShader:On.backgroundCube.fragmentShader,side:Ft,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ji.copy(S.backgroundRotation),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(q0.makeRotationFromEuler(Ji)),h.material.toneMapped=at.getTransfer(M.colorSpace)!==_t,(u!==M||d!==M.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new it(new Wi(2,2),new Ut({name:"BackgroundMaterial",uniforms:er(On.background.uniforms),vertexShader:On.background.vertexShader,fragmentShader:On.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=at.getTransfer(M.colorSpace)!==_t,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,S){y.getRGB(va,Xf(n)),i.buffers.color.setClear(va.r,va.g,va.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(y,S=1){o.set(y),l=S,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:x,addToRenderList:m}}function $0(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(_,C,B,N,V){let q=!1;const H=u(N,B,C);r!==H&&(r=H,c(r.object)),q=f(_,N,B,V),q&&g(_,N,B,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,M(_,C,B,N),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function h(_){return n.deleteVertexArray(_)}function u(_,C,B){const N=B.wireframe===!0;let V=i[_.id];V===void 0&&(V={},i[_.id]=V);let q=V[C.id];q===void 0&&(q={},V[C.id]=q);let H=q[N];return H===void 0&&(H=d(l()),q[N]=H),H}function d(_){const C=[],B=[],N=[];for(let V=0;V<t;V++)C[V]=0,B[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:B,attributeDivisors:N,object:_,attributes:{},index:null}}function f(_,C,B,N){const V=r.attributes,q=C.attributes;let H=0;const se=B.getAttributes();for(const W in se)if(se[W].location>=0){const xe=V[W];let Ae=q[W];if(Ae===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(Ae=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(Ae=_.instanceColor)),xe===void 0||xe.attribute!==Ae||Ae&&xe.data!==Ae.data)return!0;H++}return r.attributesNum!==H||r.index!==N}function g(_,C,B,N){const V={},q=C.attributes;let H=0;const se=B.getAttributes();for(const W in se)if(se[W].location>=0){let xe=q[W];xe===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(xe=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(xe=_.instanceColor));const Ae={};Ae.attribute=xe,xe&&xe.data&&(Ae.data=xe.data),V[W]=Ae,H++}r.attributes=V,r.attributesNum=H,r.index=N}function x(){const _=r.newAttributes;for(let C=0,B=_.length;C<B;C++)_[C]=0}function m(_){p(_,0)}function p(_,C){const B=r.newAttributes,N=r.enabledAttributes,V=r.attributeDivisors;B[_]=1,N[_]===0&&(n.enableVertexAttribArray(_),N[_]=1),V[_]!==C&&(n.vertexAttribDivisor(_,C),V[_]=C)}function y(){const _=r.newAttributes,C=r.enabledAttributes;for(let B=0,N=C.length;B<N;B++)C[B]!==_[B]&&(n.disableVertexAttribArray(B),C[B]=0)}function S(_,C,B,N,V,q,H){H===!0?n.vertexAttribIPointer(_,C,B,V,q):n.vertexAttribPointer(_,C,B,N,V,q)}function M(_,C,B,N){x();const V=N.attributes,q=B.getAttributes(),H=C.defaultAttributeValues;for(const se in q){const W=q[se];if(W.location>=0){let ue=V[se];if(ue===void 0&&(se==="instanceMatrix"&&_.instanceMatrix&&(ue=_.instanceMatrix),se==="instanceColor"&&_.instanceColor&&(ue=_.instanceColor)),ue!==void 0){const xe=ue.normalized,Ae=ue.itemSize,Xe=e.get(ue);if(Xe===void 0)continue;const dt=Xe.buffer,Z=Xe.type,oe=Xe.bytesPerElement,Ce=Z===n.INT||Z===n.UNSIGNED_INT||ue.gpuType===Tc;if(ue.isInterleavedBufferAttribute){const ce=ue.data,Oe=ce.stride,He=ue.offset;if(ce.isInstancedInterleavedBuffer){for(let ke=0;ke<W.locationSize;ke++)p(W.location+ke,ce.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let ke=0;ke<W.locationSize;ke++)m(W.location+ke);n.bindBuffer(n.ARRAY_BUFFER,dt);for(let ke=0;ke<W.locationSize;ke++)S(W.location+ke,Ae/W.locationSize,Z,xe,Oe*oe,(He+Ae/W.locationSize*ke)*oe,Ce)}else{if(ue.isInstancedBufferAttribute){for(let ce=0;ce<W.locationSize;ce++)p(W.location+ce,ue.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let ce=0;ce<W.locationSize;ce++)m(W.location+ce);n.bindBuffer(n.ARRAY_BUFFER,dt);for(let ce=0;ce<W.locationSize;ce++)S(W.location+ce,Ae/W.locationSize,Z,xe,Ae*oe,Ae/W.locationSize*ce*oe,Ce)}}else if(H!==void 0){const xe=H[se];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv(W.location,xe);break;case 3:n.vertexAttrib3fv(W.location,xe);break;case 4:n.vertexAttrib4fv(W.location,xe);break;default:n.vertexAttrib1fv(W.location,xe)}}}}y()}function I(){L();for(const _ in i){const C=i[_];for(const B in C){const N=C[B];for(const V in N)h(N[V].object),delete N[V];delete C[B]}delete i[_]}}function w(_){if(i[_.id]===void 0)return;const C=i[_.id];for(const B in C){const N=C[B];for(const V in N)h(N[V].object),delete N[V];delete C[B]}delete i[_.id]}function R(_){for(const C in i){const B=i[C];if(B[_.id]===void 0)continue;const N=B[_.id];for(const V in N)h(N[V].object),delete N[V];delete B[_.id]}}function L(){v(),a=!0,r!==s&&(r=s,c(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:v,dispose:I,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Z0(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];t.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function K0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Gn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const L=R===or&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==rn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==ei&&!L)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:M,vertexTextures:I,maxSamples:w}}function J0(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new es,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const y=r?0:i,S=y*4;let M=p.clippingState||null;l.value=M,M=h(g,d,S,f);for(let I=0;I!==S;++I)M[I]=t[I];p.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const p=f+x*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,M=f;S!==x;++S,M+=4)a.copy(u[S]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function j0(n){let e=new WeakMap;function t(a,o){return o===Il?a.mapping=Js:o===Ul&&(a.mapping=js),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Il||o===Ul)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new cm(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class Zf extends Ic{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Xs=4,Yh=[.125,.215,.35,.446,.526,.582],is=20,$o=new Zf,$h=new Le;let Zo=null,Ko=0,Jo=0,jo=!1;const ts=(1+Math.sqrt(5))/2,Ds=1/ts,Zh=[new D(-ts,Ds,0),new D(ts,Ds,0),new D(-Ds,0,ts),new D(Ds,0,ts),new D(0,ts,-Ds),new D(0,ts,Ds),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class cc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Zo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zo,Ko,Jo),this._renderer.xr.enabled=jo,e.scissorTest=!1,xa(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Js||e.mapping===js?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zo=this._renderer.getRenderTarget(),Ko=this._renderer.getActiveCubeFace(),Jo=this._renderer.getActiveMipmapLevel(),jo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:or,format:Gn,colorSpace:Vi,depthBuffer:!1},s=Kh(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Kh(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q0(r)),this._blurMaterial=ev(r,e,t)}return s}_compileMaterial(e){const t=new it(this._lodPlanes[0],e);this._renderer.compile(t,$o)}_sceneToCubeUV(e,t,i,s){const o=new Mn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor($h),h.toneMapping=Si,h.autoClear=!1;const f=new Ht({name:"PMREM.Background",side:Ft,depthWrite:!1,depthTest:!1}),g=new it(new Zt,f);let x=!1;const m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,x=!0):(f.color.copy($h),x=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):y===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const S=this._cubeSize;xa(s,y*S,p>2?S:0,S,S),h.setRenderTarget(s),x&&h.render(g,o),h.render(e,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===Js||e.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new it(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;xa(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,$o)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Zh[(s-r-1)%Zh.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new it(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*is-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):is;m>is&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${is}`);const p=[];let y=0;for(let R=0;R<is;++R){const L=R/x,v=Math.exp(-L*L/2);p.push(v),R===0?y+=v:R<m&&(y+=2*v)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:S}=this;d.dTheta.value=g,d.mipInt.value=S-i;const M=this._sizeLods[s],I=3*M*(s>S-Xs?s-S+Xs:0),w=4*(this._cubeSize-M);xa(t,I,w,3*M,2*M),l.setRenderTarget(t),l.render(u,$o)}}function Q0(n){const e=[],t=[],i=[];let s=n;const r=n-Xs+1+Yh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-Xs?l=Yh[a-n+Xs-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),S=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let w=0;w<f;w++){const R=w%3*2/3-1,L=w>2?0:-1,v=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];y.set(v,x*g*w),S.set(d,m*g*w);const _=[w,w,w,w,w,w];M.set(_,p*g*w)}const I=new Ct;I.setAttribute("position",new At(y,x)),I.setAttribute("uv",new At(S,m)),I.setAttribute("faceIndex",new At(M,p)),e.push(I),s>Xs&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Kh(n,e,t){const i=new Jt(n,e,t);return i.texture.mapping=ho,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xa(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function ev(n,e,t){const i=new Float32Array(is),s=new D(0,1,0);return new Ut({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:ln,depthTest:!1,depthWrite:!1})}function Jh(){return new Ut({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:ln,depthTest:!1,depthWrite:!1})}function jh(){return new Ut({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ln,depthTest:!1,depthWrite:!1})}function Nc(){return`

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
	`}function tv(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Il||l===Ul,h=l===Js||l===js;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new cc(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(t===null&&(t=new cc(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function nv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Cr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function iv(n,e,t,i){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);for(const g in d.morphAttributes){const x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];const f=r.get(d);f&&(e.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)e.update(d[g],n.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const x=f[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],n.ARRAY_BUFFER)}}function c(u){const d=[],f=u.index,g=u.attributes.position;let x=0;if(f!==null){const y=f.array;x=f.version;for(let S=0,M=y.length;S<M;S+=3){const I=y[S+0],w=y[S+1],R=y[S+2];d.push(I,w,w,R,R,I)}}else if(g!==void 0){const y=g.array;x=g.version;for(let S=0,M=y.length/3-1;S<M;S+=3){const I=S+0,w=S+1,R=S+2;d.push(I,w,w,R,R,I)}}else return;const m=new(Bf(d)?Wf:Vf)(d,1);m.version=x;const p=r.get(u);p&&e.remove(p),r.set(u,m)}function h(u){const d=r.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function sv(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){n.drawElements(i,f,r,d*a),t.update(f,i,1)}function c(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,d*a,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,x){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,x,0,g);let p=0;for(let y=0;y<g;y++)p+=f[y]*x[y];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function rv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function av(n,e,t){const i=new WeakMap,s=new wt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let v=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",v)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let S=0;f===!0&&(S=1),g===!0&&(S=2),x===!0&&(S=3);let M=o.attributes.position.count*S,I=1;M>e.maxTextureSize&&(I=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const w=new Float32Array(M*I*4*u),R=new kf(w,M,I,u);R.type=ei,R.needsUpdate=!0;const L=S*4;for(let _=0;_<u;_++){const C=m[_],B=p[_],N=y[_],V=M*I*4*_;for(let q=0;q<C.count;q++){const H=q*L;f===!0&&(s.fromBufferAttribute(C,q),w[V+H+0]=s.x,w[V+H+1]=s.y,w[V+H+2]=s.z,w[V+H+3]=0),g===!0&&(s.fromBufferAttribute(B,q),w[V+H+4]=s.x,w[V+H+5]=s.y,w[V+H+6]=s.z,w[V+H+7]=0),x===!0&&(s.fromBufferAttribute(N,q),w[V+H+8]=s.x,w[V+H+9]=s.y,w[V+H+10]=s.z,w[V+H+11]=N.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new ee(M,I)},i.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let x=0;x<c.length;x++)f+=c[x];const g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function ov(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}class Fc extends Wt{constructor(e,t,i,s,r,a,o,l,c,h=$s){if(h!==$s&&h!==ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===$s&&(i=Hi),i===void 0&&h===ds&&(i=fs),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:cn,this.minFilter=l!==void 0?l:cn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Kf=new Wt,Qh=new Fc(1,1),Jf=new kf,jf=new $p,Qf=new Yf,eu=[],tu=[],nu=new Float32Array(16),iu=new Float32Array(9),su=new Float32Array(4);function hr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=eu[s];if(r===void 0&&(r=new Float32Array(s),eu[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Bt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function fo(n,e){let t=tu[e];t===void 0&&(t=new Int32Array(e),tu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function lv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function cv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function hv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function uv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function fv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;su.set(i),n.uniformMatrix2fv(this.addr,!1,su),zt(t,i)}}function dv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;iu.set(i),n.uniformMatrix3fv(this.addr,!1,iu),zt(t,i)}}function pv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Bt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Bt(t,i))return;nu.set(i),n.uniformMatrix4fv(this.addr,!1,nu),zt(t,i)}}function mv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function gv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function vv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function xv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function _v(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Mv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function yv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function Sv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function bv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Qh.compareFunction=Of,r=Qh):r=Kf,t.setTexture2D(e||r,s)}function Ev(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||jf,s)}function Tv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||Qf,s)}function wv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||Jf,s)}function Av(n){switch(n){case 5126:return lv;case 35664:return cv;case 35665:return hv;case 35666:return uv;case 35674:return fv;case 35675:return dv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return vv;case 35669:case 35673:return xv;case 5125:return _v;case 36294:return Mv;case 36295:return yv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return bv;case 35679:case 36299:case 36307:return Ev;case 35680:case 36300:case 36308:case 36293:return Tv;case 36289:case 36303:case 36311:case 36292:return wv}}function Rv(n,e){n.uniform1fv(this.addr,e)}function Cv(n,e){const t=hr(e,this.size,2);n.uniform2fv(this.addr,t)}function Pv(n,e){const t=hr(e,this.size,3);n.uniform3fv(this.addr,t)}function Lv(n,e){const t=hr(e,this.size,4);n.uniform4fv(this.addr,t)}function Dv(n,e){const t=hr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Iv(n,e){const t=hr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Uv(n,e){const t=hr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Nv(n,e){n.uniform1iv(this.addr,e)}function Fv(n,e){n.uniform2iv(this.addr,e)}function Ov(n,e){n.uniform3iv(this.addr,e)}function Bv(n,e){n.uniform4iv(this.addr,e)}function zv(n,e){n.uniform1uiv(this.addr,e)}function kv(n,e){n.uniform2uiv(this.addr,e)}function Gv(n,e){n.uniform3uiv(this.addr,e)}function Hv(n,e){n.uniform4uiv(this.addr,e)}function Vv(n,e,t){const i=this.cache,s=e.length,r=fo(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||Kf,r[a])}function Wv(n,e,t){const i=this.cache,s=e.length,r=fo(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jf,r[a])}function Xv(n,e,t){const i=this.cache,s=e.length,r=fo(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||Qf,r[a])}function qv(n,e,t){const i=this.cache,s=e.length,r=fo(t,s);Bt(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Jf,r[a])}function Yv(n){switch(n){case 5126:return Rv;case 35664:return Cv;case 35665:return Pv;case 35666:return Lv;case 35674:return Dv;case 35675:return Iv;case 35676:return Uv;case 5124:case 35670:return Nv;case 35667:case 35671:return Fv;case 35668:case 35672:return Ov;case 35669:case 35673:return Bv;case 5125:return zv;case 36294:return kv;case 36295:return Gv;case 36296:return Hv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}class $v{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Av(t.type)}}class Zv{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Yv(t.type)}}class Kv{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Qo=/(\w+)(\])?(\[|\.)?/g;function ru(n,e){n.seq.push(e),n.map[e.id]=e}function Jv(n,e,t){const i=n.name,s=i.length;for(Qo.lastIndex=0;;){const r=Qo.exec(i),a=Qo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ru(t,c===void 0?new $v(o,n,e):new Zv(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Kv(o),ru(t,u)),t=u}}}class qa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Jv(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function au(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const jv=37297;let Qv=0;function ex(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const ou=new Ze;function tx(n){at._getMatrix(ou,at.workingColorSpace,n);const e=`mat3( ${ou.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case uo:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function lu(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+ex(n.getShaderSource(e),a)}else return s}function nx(n,e){const t=tx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function ix(n,e){let t;switch(e){case bp:t="Linear";break;case Ep:t="Reinhard";break;case Tp:t="Cineon";break;case wp:t="ACESFilmic";break;case Rp:t="AgX";break;case Tf:t="Neutral";break;case Ap:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _a=new D;function sx(){at.getLuminanceCoefficients(_a);const n=_a.x.toFixed(4),e=_a.y.toFixed(4),t=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function rx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pr).join(`
`)}function ax(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function ox(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Pr(n){return n!==""}function cu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const lx=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(n){return n.replace(lx,hx)}const cx=new Map;function hx(n,e){let t=We[e];if(t===void 0){const i=cx.get(e);if(i!==void 0)t=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return hc(t)}const ux=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uu(n){return n.replace(ux,fx)}function fx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fu(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function dx(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===bf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===np?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===di&&(e="SHADOWMAP_TYPE_VSM"),e}function px(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Js:case js:e="ENVMAP_TYPE_CUBE";break;case ho:e="ENVMAP_TYPE_CUBE_UV";break}return e}function mx(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case js:e="ENVMAP_MODE_REFRACTION";break}return e}function gx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ef:e="ENVMAP_BLENDING_MULTIPLY";break;case yp:e="ENVMAP_BLENDING_MIX";break;case Sp:e="ENVMAP_BLENDING_ADD";break}return e}function vx(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function xx(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=dx(t),c=px(t),h=mx(t),u=gx(t),d=vx(t),f=rx(t),g=ax(r),x=s.createProgram();let m,p,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Pr).join(`
`),p.length>0&&(p+=`
`)):(m=[fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pr).join(`
`),p=[fu(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Si?"#define TONE_MAPPING":"",t.toneMapping!==Si?We.tonemapping_pars_fragment:"",t.toneMapping!==Si?ix("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,nx("linearToOutputTexel",t.outputColorSpace),sx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pr).join(`
`)),a=hc(a),a=cu(a,t),a=hu(a,t),o=hc(o),o=cu(o,t),o=hu(o,t),a=uu(a),o=uu(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===wh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=y+m+a,M=y+p+o,I=au(s,s.VERTEX_SHADER,S),w=au(s,s.FRAGMENT_SHADER,M);s.attachShader(x,I),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(C){if(n.debug.checkShaderErrors){const B=s.getProgramInfoLog(x).trim(),N=s.getShaderInfoLog(I).trim(),V=s.getShaderInfoLog(w).trim();let q=!0,H=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,I,w);else{const se=lu(s,I,"vertex"),W=lu(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+se+`
`+W)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(N===""||V==="")&&(H=!1);H&&(C.diagnostics={runnable:q,programLog:B,vertexShader:{log:N,prefix:m},fragmentShader:{log:V,prefix:p}})}s.deleteShader(I),s.deleteShader(w),L=new qa(s,x),v=ox(s,x)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let v;this.getAttributes=function(){return v===void 0&&R(this),v};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(x,jv)),_},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qv++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=I,this.fragmentShader=w,this}let _x=0;class Mx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new yx(e),t.set(e,i)),i}}class yx{constructor(e){this.id=_x++,this.code=e,this.usedTimes=0}}function Sx(n,e,t,i,s,r,a){const o=new Gf,l=new Mx,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(v){return c.add(v),v===0?"uv":`uv${v}`}function m(v,_,C,B,N){const V=B.fog,q=N.geometry,H=v.isMeshStandardMaterial?B.environment:null,se=(v.isMeshStandardMaterial?t:e).get(v.envMap||H),W=se&&se.mapping===ho?se.image.height:null,ue=g[v.type];v.precision!==null&&(f=s.getMaxPrecision(v.precision),f!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",f,"instead."));const xe=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ae=xe!==void 0?xe.length:0;let Xe=0;q.morphAttributes.position!==void 0&&(Xe=1),q.morphAttributes.normal!==void 0&&(Xe=2),q.morphAttributes.color!==void 0&&(Xe=3);let dt,Z,oe,Ce;if(ue){const xt=On[ue];dt=xt.vertexShader,Z=xt.fragmentShader}else dt=v.vertexShader,Z=v.fragmentShader,l.update(v),oe=l.getVertexShaderID(v),Ce=l.getFragmentShaderID(v);const ce=n.getRenderTarget(),Oe=n.state.buffers.depth.getReversed(),He=N.isInstancedMesh===!0,ke=N.isBatchedMesh===!0,rt=!!v.map,j=!!v.matcap,ae=!!se,P=!!v.aoMap,Ne=!!v.lightMap,ne=!!v.bumpMap,Ee=!!v.normalMap,he=!!v.displacementMap,Be=!!v.emissiveMap,ye=!!v.metalnessMap,A=!!v.roughnessMap,b=v.anisotropy>0,z=v.clearcoat>0,Y=v.dispersion>0,Q=v.iridescence>0,$=v.sheen>0,Pe=v.transmission>0,de=b&&!!v.anisotropyMap,Se=z&&!!v.clearcoatMap,nt=z&&!!v.clearcoatNormalMap,ie=z&&!!v.clearcoatRoughnessMap,Te=Q&&!!v.iridescenceMap,ze=Q&&!!v.iridescenceThicknessMap,Ge=$&&!!v.sheenColorMap,we=$&&!!v.sheenRoughnessMap,st=!!v.specularMap,Je=!!v.specularColorMap,yt=!!v.specularIntensityMap,U=Pe&&!!v.transmissionMap,pe=Pe&&!!v.thicknessMap,X=!!v.gradientMap,K=!!v.alphaMap,ve=v.alphaTest>0,me=!!v.alphaHash,Ye=!!v.extensions;let Pt=Si;v.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(Pt=n.toneMapping);const jt={shaderID:ue,shaderType:v.type,shaderName:v.name,vertexShader:dt,fragmentShader:Z,defines:v.defines,customVertexShaderID:oe,customFragmentShaderID:Ce,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:f,batching:ke,batchingColor:ke&&N._colorsTexture!==null,instancing:He,instancingColor:He&&N.instanceColor!==null,instancingMorph:He&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Vi,alphaToCoverage:!!v.alphaToCoverage,map:rt,matcap:j,envMap:ae,envMapMode:ae&&se.mapping,envMapCubeUVHeight:W,aoMap:P,lightMap:Ne,bumpMap:ne,normalMap:Ee,displacementMap:d&&he,emissiveMap:Be,normalMapObjectSpace:Ee&&v.normalMapType===Lp,normalMapTangentSpace:Ee&&v.normalMapType===Ff,metalnessMap:ye,roughnessMap:A,anisotropy:b,anisotropyMap:de,clearcoat:z,clearcoatMap:Se,clearcoatNormalMap:nt,clearcoatRoughnessMap:ie,dispersion:Y,iridescence:Q,iridescenceMap:Te,iridescenceThicknessMap:ze,sheen:$,sheenColorMap:Ge,sheenRoughnessMap:we,specularMap:st,specularColorMap:Je,specularIntensityMap:yt,transmission:Pe,transmissionMap:U,thicknessMap:pe,gradientMap:X,opaque:v.transparent===!1&&v.blending===cs&&v.alphaToCoverage===!1,alphaMap:K,alphaTest:ve,alphaHash:me,combine:v.combine,mapUv:rt&&x(v.map.channel),aoMapUv:P&&x(v.aoMap.channel),lightMapUv:Ne&&x(v.lightMap.channel),bumpMapUv:ne&&x(v.bumpMap.channel),normalMapUv:Ee&&x(v.normalMap.channel),displacementMapUv:he&&x(v.displacementMap.channel),emissiveMapUv:Be&&x(v.emissiveMap.channel),metalnessMapUv:ye&&x(v.metalnessMap.channel),roughnessMapUv:A&&x(v.roughnessMap.channel),anisotropyMapUv:de&&x(v.anisotropyMap.channel),clearcoatMapUv:Se&&x(v.clearcoatMap.channel),clearcoatNormalMapUv:nt&&x(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&x(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Te&&x(v.iridescenceMap.channel),iridescenceThicknessMapUv:ze&&x(v.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&x(v.sheenColorMap.channel),sheenRoughnessMapUv:we&&x(v.sheenRoughnessMap.channel),specularMapUv:st&&x(v.specularMap.channel),specularColorMapUv:Je&&x(v.specularColorMap.channel),specularIntensityMapUv:yt&&x(v.specularIntensityMap.channel),transmissionMapUv:U&&x(v.transmissionMap.channel),thicknessMapUv:pe&&x(v.thicknessMap.channel),alphaMapUv:K&&x(v.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ee||b),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!q.attributes.uv&&(rt||K),fog:!!V,useFog:v.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Oe,skinning:N.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:Ae,morphTextureStride:Xe,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&C.length>0,shadowMapType:n.shadowMap.type,toneMapping:Pt,decodeVideoTexture:rt&&v.map.isVideoTexture===!0&&at.getTransfer(v.map.colorSpace)===_t,decodeVideoTextureEmissive:Be&&v.emissiveMap.isVideoTexture===!0&&at.getTransfer(v.emissiveMap.colorSpace)===_t,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===nn,flipSided:v.side===Ft,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ye&&v.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ye&&v.extensions.multiDraw===!0||ke)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return jt.vertexUv1s=c.has(1),jt.vertexUv2s=c.has(2),jt.vertexUv3s=c.has(3),c.clear(),jt}function p(v){const _=[];if(v.shaderID?_.push(v.shaderID):(_.push(v.customVertexShaderID),_.push(v.customFragmentShaderID)),v.defines!==void 0)for(const C in v.defines)_.push(C),_.push(v.defines[C]);return v.isRawShaderMaterial===!1&&(y(_,v),S(_,v),_.push(n.outputColorSpace)),_.push(v.customProgramCacheKey),_.join()}function y(v,_){v.push(_.precision),v.push(_.outputColorSpace),v.push(_.envMapMode),v.push(_.envMapCubeUVHeight),v.push(_.mapUv),v.push(_.alphaMapUv),v.push(_.lightMapUv),v.push(_.aoMapUv),v.push(_.bumpMapUv),v.push(_.normalMapUv),v.push(_.displacementMapUv),v.push(_.emissiveMapUv),v.push(_.metalnessMapUv),v.push(_.roughnessMapUv),v.push(_.anisotropyMapUv),v.push(_.clearcoatMapUv),v.push(_.clearcoatNormalMapUv),v.push(_.clearcoatRoughnessMapUv),v.push(_.iridescenceMapUv),v.push(_.iridescenceThicknessMapUv),v.push(_.sheenColorMapUv),v.push(_.sheenRoughnessMapUv),v.push(_.specularMapUv),v.push(_.specularColorMapUv),v.push(_.specularIntensityMapUv),v.push(_.transmissionMapUv),v.push(_.thicknessMapUv),v.push(_.combine),v.push(_.fogExp2),v.push(_.sizeAttenuation),v.push(_.morphTargetsCount),v.push(_.morphAttributeCount),v.push(_.numDirLights),v.push(_.numPointLights),v.push(_.numSpotLights),v.push(_.numSpotLightMaps),v.push(_.numHemiLights),v.push(_.numRectAreaLights),v.push(_.numDirLightShadows),v.push(_.numPointLightShadows),v.push(_.numSpotLightShadows),v.push(_.numSpotLightShadowsWithMaps),v.push(_.numLightProbes),v.push(_.shadowMapType),v.push(_.toneMapping),v.push(_.numClippingPlanes),v.push(_.numClipIntersection),v.push(_.depthPacking)}function S(v,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),v.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),v.push(o.mask)}function M(v){const _=g[v.type];let C;if(_){const B=On[_];C=qf.clone(B.uniforms)}else C=v.uniforms;return C}function I(v,_){let C;for(let B=0,N=h.length;B<N;B++){const V=h[B];if(V.cacheKey===_){C=V,++C.usedTimes;break}}return C===void 0&&(C=new xx(n,_,v,r),h.push(C)),C}function w(v){if(--v.usedTimes===0){const _=h.indexOf(v);h[_]=h[h.length-1],h.pop(),v.destroy()}}function R(v){l.remove(v)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:I,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:L}}function bx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Ex(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function du(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function pu(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,f,g,x,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=x,p.group=m),e++,p}function o(u,d,f,g,x,m){const p=a(u,d,f,g,x,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):t.push(p)}function l(u,d,f,g,x,m){const p=a(u,d,f,g,x,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):t.unshift(p)}function c(u,d){t.length>1&&t.sort(u||Ex),i.length>1&&i.sort(d||du),s.length>1&&s.sort(d||du)}function h(){for(let u=e,d=n.length;u<d;u++){const f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Tx(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new pu,n.set(i,[a])):s>=r.length?(a=new pu,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function wx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Le};break;case"SpotLight":t={position:new D,direction:new D,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function Ax(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Rx=0;function Cx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Px(n){const e=new wx,t=Ax(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const s=new D,r=new ht,a=new ht;function o(c){let h=0,u=0,d=0;for(let v=0;v<9;v++)i.probe[v].set(0,0,0);let f=0,g=0,x=0,m=0,p=0,y=0,S=0,M=0,I=0,w=0,R=0;c.sort(Cx);for(let v=0,_=c.length;v<_;v++){const C=c[v],B=C.color,N=C.intensity,V=C.distance,q=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=B.r*N,u+=B.g*N,d+=B.b*N;else if(C.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(C.sh.coefficients[H],N);R++}else if(C.isDirectionalLight){const H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const se=C.shadow,W=t.get(C);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=q,i.directionalShadowMatrix[f]=C.shadow.matrix,y++}i.directional[f]=H,f++}else if(C.isSpotLight){const H=e.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(B).multiplyScalar(N),H.distance=V,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,i.spot[x]=H;const se=C.shadow;if(C.map&&(i.spotLightMap[I]=C.map,I++,se.updateMatrices(C),C.castShadow&&w++),i.spotLightMatrix[x]=se.matrix,C.castShadow){const W=t.get(C);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,i.spotShadow[x]=W,i.spotShadowMap[x]=q,M++}x++}else if(C.isRectAreaLight){const H=e.get(C);H.color.copy(B).multiplyScalar(N),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),i.rectArea[m]=H,m++}else if(C.isPointLight){const H=e.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){const se=C.shadow,W=t.get(C);W.shadowIntensity=se.intensity,W.shadowBias=se.bias,W.shadowNormalBias=se.normalBias,W.shadowRadius=se.radius,W.shadowMapSize=se.mapSize,W.shadowCameraNear=se.camera.near,W.shadowCameraFar=se.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=C.shadow.matrix,S++}i.point[g]=H,g++}else if(C.isHemisphereLight){const H=e.get(C);H.skyColor.copy(C.color).multiplyScalar(N),H.groundColor.copy(C.groundColor).multiplyScalar(N),i.hemi[p]=H,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=fe.LTC_FLOAT_1,i.rectAreaLTC2=fe.LTC_FLOAT_2):(i.rectAreaLTC1=fe.LTC_HALF_1,i.rectAreaLTC2=fe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const L=i.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==x||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==y||L.numPointShadows!==S||L.numSpotShadows!==M||L.numSpotMaps!==I||L.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=M+I-w,i.spotLightMap.length=I,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,L.directionalLength=f,L.pointLength=g,L.spotLength=x,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=y,L.numPointShadows=S,L.numSpotShadows=M,L.numSpotMaps=I,L.numLightProbes=R,i.version=Rx++)}function l(c,h){let u=0,d=0,f=0,g=0,x=0;const m=h.matrixWorldInverse;for(let p=0,y=c.length;p<y;p++){const S=c[p];if(S.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(S.isSpotLight){const M=i.spot[f];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(S.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(S.width*.5,0,0),M.halfHeight.set(0,S.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const M=i.point[d];M.position.setFromMatrixPosition(S.matrixWorld),M.position.applyMatrix4(m),d++}else if(S.isHemisphereLight){const M=i.hemi[x];M.direction.setFromMatrixPosition(S.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:i}}function mu(n){const e=new Px(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Lx(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new mu(n),e.set(s,[o])):r>=a.length?(o=new mu(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class Dx extends Ai{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=qr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Ix extends Ai{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ux=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nx=`uniform sampler2D shadow_pass;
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
}`;function Fx(n,e,t){let i=new Uc;const s=new ee,r=new ee,a=new wt,o=new Dx({depthPacking:Pp}),l=new Ix,c={},h=t.maxTextureSize,u={[Ei]:Ft,[Ft]:Ei,[nn]:nn},d=new Ut({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ee},radius:{value:4}},vertexShader:Ux,fragmentShader:Nx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new Ct;g.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new it(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bf;let p=this.type;this.render=function(w,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const v=n.getRenderTarget(),_=n.getActiveCubeFace(),C=n.getActiveMipmapLevel(),B=n.state;B.setBlending(ln),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const N=p!==di&&this.type===di,V=p===di&&this.type!==di;for(let q=0,H=w.length;q<H;q++){const se=w[q],W=se.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const ue=W.getFrameExtents();if(s.multiply(ue),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ue.x),s.x=r.x*ue.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ue.y),s.y=r.y*ue.y,W.mapSize.y=r.y)),W.map===null||N===!0||V===!0){const Ae=this.type!==di?{minFilter:cn,magFilter:cn}:{};W.map!==null&&W.map.dispose(),W.map=new Jt(s.x,s.y,Ae),W.map.texture.name=se.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const xe=W.getViewportCount();for(let Ae=0;Ae<xe;Ae++){const Xe=W.getViewport(Ae);a.set(r.x*Xe.x,r.y*Xe.y,r.x*Xe.z,r.y*Xe.w),B.viewport(a),W.updateMatrices(se,Ae),i=W.getFrustum(),M(R,L,W.camera,se,this.type)}W.isPointLightShadow!==!0&&this.type===di&&y(W,L),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(v,_,C)};function y(w,R){const L=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Jt(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,L,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,L,f,x,null)}function S(w,R,L,v){let _=null;const C=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(C!==void 0)_=C;else if(_=L.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const B=_.uuid,N=R.uuid;let V=c[B];V===void 0&&(V={},c[B]=V);let q=V[N];q===void 0&&(q=_.clone(),V[N]=q,R.addEventListener("dispose",I)),_=q}if(_.visible=R.visible,_.wireframe=R.wireframe,v===di?_.side=R.shadowSide!==null?R.shadowSide:R.side:_.side=R.shadowSide!==null?R.shadowSide:u[R.side],_.alphaMap=R.alphaMap,_.alphaTest=R.alphaTest,_.map=R.map,_.clipShadows=R.clipShadows,_.clippingPlanes=R.clippingPlanes,_.clipIntersection=R.clipIntersection,_.displacementMap=R.displacementMap,_.displacementScale=R.displacementScale,_.displacementBias=R.displacementBias,_.wireframeLinewidth=R.wireframeLinewidth,_.linewidth=R.linewidth,L.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const B=n.properties.get(_);B.light=L}return _}function M(w,R,L,v,_){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===di)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);const N=e.update(w),V=w.material;if(Array.isArray(V)){const q=N.groups;for(let H=0,se=q.length;H<se;H++){const W=q[H],ue=V[W.materialIndex];if(ue&&ue.visible){const xe=S(w,ue,v,_);w.onBeforeShadow(n,w,R,L,N,xe,W),n.renderBufferDirect(L,null,N,xe,w,W),w.onAfterShadow(n,w,R,L,N,xe,W)}}}else if(V.visible){const q=S(w,V,v,_);w.onBeforeShadow(n,w,R,L,N,q,null),n.renderBufferDirect(L,null,N,q,w,null),w.onAfterShadow(n,w,R,L,N,q,null)}}const B=w.children;for(let N=0,V=B.length;N<V;N++)M(B[N],R,L,v,_)}function I(w){w.target.removeEventListener("dispose",I);for(const L in c){const v=c[L],_=w.target.uuid;_ in v&&(v[_].dispose(),delete v[_])}}}const Ox={[wl]:Al,[Rl]:Ll,[Cl]:Dl,[Ks]:Pl,[Al]:wl,[Ll]:Rl,[Dl]:Cl,[Pl]:Ks};function Bx(n,e){function t(){let U=!1;const pe=new wt;let X=null;const K=new wt(0,0,0,0);return{setMask:function(ve){X!==ve&&!U&&(n.colorMask(ve,ve,ve,ve),X=ve)},setLocked:function(ve){U=ve},setClear:function(ve,me,Ye,Pt,jt){jt===!0&&(ve*=Pt,me*=Pt,Ye*=Pt),pe.set(ve,me,Ye,Pt),K.equals(pe)===!1&&(n.clearColor(ve,me,Ye,Pt),K.copy(pe))},reset:function(){U=!1,X=null,K.set(-1,0,0,0)}}}function i(){let U=!1,pe=!1,X=null,K=null,ve=null;return{setReversed:function(me){if(pe!==me){const Ye=e.get("EXT_clip_control");pe?Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.ZERO_TO_ONE_EXT):Ye.clipControlEXT(Ye.LOWER_LEFT_EXT,Ye.NEGATIVE_ONE_TO_ONE_EXT);const Pt=ve;ve=null,this.setClear(Pt)}pe=me},getReversed:function(){return pe},setTest:function(me){me?ce(n.DEPTH_TEST):Oe(n.DEPTH_TEST)},setMask:function(me){X!==me&&!U&&(n.depthMask(me),X=me)},setFunc:function(me){if(pe&&(me=Ox[me]),K!==me){switch(me){case wl:n.depthFunc(n.NEVER);break;case Al:n.depthFunc(n.ALWAYS);break;case Rl:n.depthFunc(n.LESS);break;case Ks:n.depthFunc(n.LEQUAL);break;case Cl:n.depthFunc(n.EQUAL);break;case Pl:n.depthFunc(n.GEQUAL);break;case Ll:n.depthFunc(n.GREATER);break;case Dl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=me}},setLocked:function(me){U=me},setClear:function(me){ve!==me&&(pe&&(me=1-me),n.clearDepth(me),ve=me)},reset:function(){U=!1,X=null,K=null,ve=null,pe=!1}}}function s(){let U=!1,pe=null,X=null,K=null,ve=null,me=null,Ye=null,Pt=null,jt=null;return{setTest:function(xt){U||(xt?ce(n.STENCIL_TEST):Oe(n.STENCIL_TEST))},setMask:function(xt){pe!==xt&&!U&&(n.stencilMask(xt),pe=xt)},setFunc:function(xt,Dn,ai){(X!==xt||K!==Dn||ve!==ai)&&(n.stencilFunc(xt,Dn,ai),X=xt,K=Dn,ve=ai)},setOp:function(xt,Dn,ai){(me!==xt||Ye!==Dn||Pt!==ai)&&(n.stencilOp(xt,Dn,ai),me=xt,Ye=Dn,Pt=ai)},setLocked:function(xt){U=xt},setClear:function(xt){jt!==xt&&(n.clearStencil(xt),jt=xt)},reset:function(){U=!1,pe=null,X=null,K=null,ve=null,me=null,Ye=null,Pt=null,jt=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,S=null,M=null,I=null,w=null,R=new Le(0,0,0),L=0,v=!1,_=null,C=null,B=null,N=null,V=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,se=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(W)[1]),H=se>=1):W.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),H=se>=2);let ue=null,xe={};const Ae=n.getParameter(n.SCISSOR_BOX),Xe=n.getParameter(n.VIEWPORT),dt=new wt().fromArray(Ae),Z=new wt().fromArray(Xe);function oe(U,pe,X,K){const ve=new Uint8Array(4),me=n.createTexture();n.bindTexture(U,me),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ye=0;Ye<X;Ye++)U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY?n.texImage3D(pe,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(pe+Ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return me}const Ce={};Ce[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ce[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ce[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(n.DEPTH_TEST),a.setFunc(Ks),ne(!1),Ee(yh),ce(n.CULL_FACE),P(ln);function ce(U){h[U]!==!0&&(n.enable(U),h[U]=!0)}function Oe(U){h[U]!==!1&&(n.disable(U),h[U]=!1)}function He(U,pe){return u[U]!==pe?(n.bindFramebuffer(U,pe),u[U]=pe,U===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=pe),U===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=pe),!0):!1}function ke(U,pe){let X=f,K=!1;if(U){X=d.get(pe),X===void 0&&(X=[],d.set(pe,X));const ve=U.textures;if(X.length!==ve.length||X[0]!==n.COLOR_ATTACHMENT0){for(let me=0,Ye=ve.length;me<Ye;me++)X[me]=n.COLOR_ATTACHMENT0+me;X.length=ve.length,K=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,K=!0);K&&n.drawBuffers(X)}function rt(U){return g!==U?(n.useProgram(U),g=U,!0):!1}const j={[ns]:n.FUNC_ADD,[sp]:n.FUNC_SUBTRACT,[rp]:n.FUNC_REVERSE_SUBTRACT};j[ap]=n.MIN,j[op]=n.MAX;const ae={[lp]:n.ZERO,[cp]:n.ONE,[hp]:n.SRC_COLOR,[El]:n.SRC_ALPHA,[gp]:n.SRC_ALPHA_SATURATE,[pp]:n.DST_COLOR,[fp]:n.DST_ALPHA,[up]:n.ONE_MINUS_SRC_COLOR,[Tl]:n.ONE_MINUS_SRC_ALPHA,[mp]:n.ONE_MINUS_DST_COLOR,[dp]:n.ONE_MINUS_DST_ALPHA,[vp]:n.CONSTANT_COLOR,[xp]:n.ONE_MINUS_CONSTANT_COLOR,[_p]:n.CONSTANT_ALPHA,[Mp]:n.ONE_MINUS_CONSTANT_ALPHA};function P(U,pe,X,K,ve,me,Ye,Pt,jt,xt){if(U===ln){x===!0&&(Oe(n.BLEND),x=!1);return}if(x===!1&&(ce(n.BLEND),x=!0),U!==ip){if(U!==m||xt!==v){if((p!==ns||M!==ns)&&(n.blendEquation(n.FUNC_ADD),p=ns,M=ns),xt)switch(U){case cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ii:n.blendFunc(n.ONE,n.ONE);break;case Sh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bh:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ii:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Sh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case bh:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,S=null,I=null,w=null,R.set(0,0,0),L=0,m=U,v=xt}return}ve=ve||pe,me=me||X,Ye=Ye||K,(pe!==p||ve!==M)&&(n.blendEquationSeparate(j[pe],j[ve]),p=pe,M=ve),(X!==y||K!==S||me!==I||Ye!==w)&&(n.blendFuncSeparate(ae[X],ae[K],ae[me],ae[Ye]),y=X,S=K,I=me,w=Ye),(Pt.equals(R)===!1||jt!==L)&&(n.blendColor(Pt.r,Pt.g,Pt.b,jt),R.copy(Pt),L=jt),m=U,v=!1}function Ne(U,pe){U.side===nn?Oe(n.CULL_FACE):ce(n.CULL_FACE);let X=U.side===Ft;pe&&(X=!X),ne(X),U.blending===cs&&U.transparent===!1?P(ln):P(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const K=U.stencilWrite;o.setTest(K),K&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Be(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):Oe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ne(U){_!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),_=U)}function Ee(U){U!==ep?(ce(n.CULL_FACE),U!==C&&(U===yh?n.cullFace(n.BACK):U===tp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Oe(n.CULL_FACE),C=U}function he(U){U!==B&&(H&&n.lineWidth(U),B=U)}function Be(U,pe,X){U?(ce(n.POLYGON_OFFSET_FILL),(N!==pe||V!==X)&&(n.polygonOffset(pe,X),N=pe,V=X)):Oe(n.POLYGON_OFFSET_FILL)}function ye(U){U?ce(n.SCISSOR_TEST):Oe(n.SCISSOR_TEST)}function A(U){U===void 0&&(U=n.TEXTURE0+q-1),ue!==U&&(n.activeTexture(U),ue=U)}function b(U,pe,X){X===void 0&&(ue===null?X=n.TEXTURE0+q-1:X=ue);let K=xe[X];K===void 0&&(K={type:void 0,texture:void 0},xe[X]=K),(K.type!==U||K.texture!==pe)&&(ue!==X&&(n.activeTexture(X),ue=X),n.bindTexture(U,pe||Ce[U]),K.type=U,K.texture=pe)}function z(){const U=xe[ue];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Y(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pe(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Se(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function nt(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Te(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ze(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ge(U){dt.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),dt.copy(U))}function we(U){Z.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Z.copy(U))}function st(U,pe){let X=c.get(pe);X===void 0&&(X=new WeakMap,c.set(pe,X));let K=X.get(U);K===void 0&&(K=n.getUniformBlockIndex(pe,U.name),X.set(U,K))}function Je(U,pe){const K=c.get(pe).get(U);l.get(pe)!==K&&(n.uniformBlockBinding(pe,K,U.__bindingPointIndex),l.set(pe,K))}function yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ue=null,xe={},u={},d=new WeakMap,f=[],g=null,x=!1,m=null,p=null,y=null,S=null,M=null,I=null,w=null,R=new Le(0,0,0),L=0,v=!1,_=null,C=null,B=null,N=null,V=null,dt.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ce,disable:Oe,bindFramebuffer:He,drawBuffers:ke,useProgram:rt,setBlending:P,setMaterial:Ne,setFlipSided:ne,setCullFace:Ee,setLineWidth:he,setPolygonOffset:Be,setScissorTest:ye,activeTexture:A,bindTexture:b,unbindTexture:z,compressedTexImage2D:Y,compressedTexImage3D:Q,texImage2D:Te,texImage3D:ze,updateUBOMapping:st,uniformBlockBinding:Je,texStorage2D:nt,texStorage3D:ie,texSubImage2D:$,texSubImage3D:Pe,compressedTexSubImage2D:de,compressedTexSubImage3D:Se,scissor:Ge,viewport:we,reset:yt}}function gu(n,e,t,i){const s=zx(i);switch(t){case Pf:return n*e;case Df:return n*e;case If:return n*e*2;case Rc:return n*e/s.components*s.byteLength;case Cc:return n*e/s.components*s.byteLength;case Uf:return n*e*2/s.components*s.byteLength;case Pc:return n*e*2/s.components*s.byteLength;case Lf:return n*e*3/s.components*s.byteLength;case Gn:return n*e*4/s.components*s.byteLength;case Lc:return n*e*4/s.components*s.byteLength;case Ga:case Ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Va:case Wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ol:case zl:return Math.max(n,16)*Math.max(e,8)/4;case Fl:case Bl:return Math.max(n,8)*Math.max(e,8)/2;case kl:case Gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Vl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Wl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Xl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ql:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Yl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case $l:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Zl:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Jl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case jl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case tc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case nc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Xa:case ic:case sc:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Nf:case rc:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ac:case oc:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function zx(n){switch(n){case rn:case Af:return{byteLength:1,components:1};case Or:case Rf:case or:return{byteLength:2,components:1};case wc:case Ac:return{byteLength:2,components:4};case Hi:case Tc:case ei:return{byteLength:4,components:1};case Cf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function kx(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ee,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,b){return f?new OffscreenCanvas(A,b):Qa("canvas")}function x(A,b,z){let Y=1;const Q=ye(A);if((Q.width>z||Q.height>z)&&(Y=z/Math.max(Q.width,Q.height)),Y<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const $=Math.floor(Y*Q.width),Pe=Math.floor(Y*Q.height);u===void 0&&(u=g($,Pe));const de=b?g($,Pe):u;return de.width=$,de.height=Pe,de.getContext("2d").drawImage(A,0,0,$,Pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+$+"x"+Pe+")."),de}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){n.generateMipmap(A)}function y(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(A,b,z,Y,Q=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let $=b;if(b===n.RED&&(z===n.FLOAT&&($=n.R32F),z===n.HALF_FLOAT&&($=n.R16F),z===n.UNSIGNED_BYTE&&($=n.R8)),b===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.R8UI),z===n.UNSIGNED_SHORT&&($=n.R16UI),z===n.UNSIGNED_INT&&($=n.R32UI),z===n.BYTE&&($=n.R8I),z===n.SHORT&&($=n.R16I),z===n.INT&&($=n.R32I)),b===n.RG&&(z===n.FLOAT&&($=n.RG32F),z===n.HALF_FLOAT&&($=n.RG16F),z===n.UNSIGNED_BYTE&&($=n.RG8)),b===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RG8UI),z===n.UNSIGNED_SHORT&&($=n.RG16UI),z===n.UNSIGNED_INT&&($=n.RG32UI),z===n.BYTE&&($=n.RG8I),z===n.SHORT&&($=n.RG16I),z===n.INT&&($=n.RG32I)),b===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGB8UI),z===n.UNSIGNED_SHORT&&($=n.RGB16UI),z===n.UNSIGNED_INT&&($=n.RGB32UI),z===n.BYTE&&($=n.RGB8I),z===n.SHORT&&($=n.RGB16I),z===n.INT&&($=n.RGB32I)),b===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&($=n.RGBA8UI),z===n.UNSIGNED_SHORT&&($=n.RGBA16UI),z===n.UNSIGNED_INT&&($=n.RGBA32UI),z===n.BYTE&&($=n.RGBA8I),z===n.SHORT&&($=n.RGBA16I),z===n.INT&&($=n.RGBA32I)),b===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),b===n.RGBA){const Pe=Q?uo:at.getTransfer(Y);z===n.FLOAT&&($=n.RGBA32F),z===n.HALF_FLOAT&&($=n.RGBA16F),z===n.UNSIGNED_BYTE&&($=Pe===_t?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function M(A,b){let z;return A?b===null||b===Hi||b===fs?z=n.DEPTH24_STENCIL8:b===ei?z=n.DEPTH32F_STENCIL8:b===Or&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Hi||b===fs?z=n.DEPTH_COMPONENT24:b===ei?z=n.DEPTH_COMPONENT32F:b===Or&&(z=n.DEPTH_COMPONENT16),z}function I(A,b){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==cn&&A.minFilter!==gn?Math.log2(Math.max(b.width,b.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?b.mipmaps.length:1}function w(A){const b=A.target;b.removeEventListener("dispose",w),L(b),b.isVideoTexture&&h.delete(b)}function R(A){const b=A.target;b.removeEventListener("dispose",R),_(b)}function L(A){const b=i.get(A);if(b.__webglInit===void 0)return;const z=A.source,Y=d.get(z);if(Y){const Q=Y[b.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&v(A),Object.keys(Y).length===0&&d.delete(z)}i.remove(A)}function v(A){const b=i.get(A);n.deleteTexture(b.__webglTexture);const z=A.source,Y=d.get(z);delete Y[b.__cacheKey],a.memory.textures--}function _(A){const b=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let Q=0;Q<b.__webglFramebuffer[Y].length;Q++)n.deleteFramebuffer(b.__webglFramebuffer[Y][Q]);else n.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)n.deleteFramebuffer(b.__webglFramebuffer[Y]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const z=A.textures;for(let Y=0,Q=z.length;Y<Q;Y++){const $=i.get(z[Y]);$.__webglTexture&&(n.deleteTexture($.__webglTexture),a.memory.textures--),i.remove(z[Y])}i.remove(A)}let C=0;function B(){C=0}function N(){const A=C;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),C+=1,A}function V(A){const b=[];return b.push(A.wrapS),b.push(A.wrapT),b.push(A.wrapR||0),b.push(A.magFilter),b.push(A.minFilter),b.push(A.anisotropy),b.push(A.internalFormat),b.push(A.format),b.push(A.type),b.push(A.generateMipmaps),b.push(A.premultiplyAlpha),b.push(A.flipY),b.push(A.unpackAlignment),b.push(A.colorSpace),b.join()}function q(A,b){const z=i.get(A);if(A.isVideoTexture&&he(A),A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){const Y=A.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(z,A,b);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+b)}function H(A,b){const z=i.get(A);if(A.version>0&&z.__version!==A.version){Z(z,A,b);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+b)}function se(A,b){const z=i.get(A);if(A.version>0&&z.__version!==A.version){Z(z,A,b);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+b)}function W(A,b){const z=i.get(A);if(A.version>0&&z.__version!==A.version){oe(z,A,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+b)}const ue={[Qs]:n.REPEAT,[rs]:n.CLAMP_TO_EDGE,[Nl]:n.MIRRORED_REPEAT},xe={[cn]:n.NEAREST,[Cp]:n.NEAREST_MIPMAP_NEAREST,[Qr]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[To]:n.LINEAR_MIPMAP_NEAREST,[Bi]:n.LINEAR_MIPMAP_LINEAR},Ae={[Dp]:n.NEVER,[Bp]:n.ALWAYS,[Ip]:n.LESS,[Of]:n.LEQUAL,[Up]:n.EQUAL,[Op]:n.GEQUAL,[Np]:n.GREATER,[Fp]:n.NOTEQUAL};function Xe(A,b){if(b.type===ei&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===gn||b.magFilter===To||b.magFilter===Qr||b.magFilter===Bi||b.minFilter===gn||b.minFilter===To||b.minFilter===Qr||b.minFilter===Bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,ue[b.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,ue[b.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,ue[b.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,xe[b.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,xe[b.minFilter]),b.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Ae[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===cn||b.minFilter!==Qr&&b.minFilter!==Bi||b.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function dt(A,b){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,b.addEventListener("dispose",w));const Y=b.source;let Q=d.get(Y);Q===void 0&&(Q={},d.set(Y,Q));const $=V(b);if($!==A.__cacheKey){Q[$]===void 0&&(Q[$]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),Q[$].usedTimes++;const Pe=Q[A.__cacheKey];Pe!==void 0&&(Q[A.__cacheKey].usedTimes--,Pe.usedTimes===0&&v(b)),A.__cacheKey=$,A.__webglTexture=Q[$].texture}return z}function Z(A,b,z){let Y=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Y=n.TEXTURE_3D);const Q=dt(A,b),$=b.source;t.bindTexture(Y,A.__webglTexture,n.TEXTURE0+z);const Pe=i.get($);if($.version!==Pe.__version||Q===!0){t.activeTexture(n.TEXTURE0+z);const de=at.getPrimaries(at.workingColorSpace),Se=b.colorSpace===Jn?null:at.getPrimaries(b.colorSpace),nt=b.colorSpace===Jn||de===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let ie=x(b.image,!1,s.maxTextureSize);ie=Be(b,ie);const Te=r.convert(b.format,b.colorSpace),ze=r.convert(b.type);let Ge=S(b.internalFormat,Te,ze,b.colorSpace,b.isVideoTexture);Xe(Y,b);let we;const st=b.mipmaps,Je=b.isVideoTexture!==!0,yt=Pe.__version===void 0||Q===!0,U=$.dataReady,pe=I(b,ie);if(b.isDepthTexture)Ge=M(b.format===ds,b.type),yt&&(Je?t.texStorage2D(n.TEXTURE_2D,1,Ge,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,Ge,ie.width,ie.height,0,Te,ze,null));else if(b.isDataTexture)if(st.length>0){Je&&yt&&t.texStorage2D(n.TEXTURE_2D,pe,Ge,st[0].width,st[0].height);for(let X=0,K=st.length;X<K;X++)we=st[X],Je?U&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,we.width,we.height,Te,ze,we.data):t.texImage2D(n.TEXTURE_2D,X,Ge,we.width,we.height,0,Te,ze,we.data);b.generateMipmaps=!1}else Je?(yt&&t.texStorage2D(n.TEXTURE_2D,pe,Ge,ie.width,ie.height),U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ie.width,ie.height,Te,ze,ie.data)):t.texImage2D(n.TEXTURE_2D,0,Ge,ie.width,ie.height,0,Te,ze,ie.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Je&&yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,Ge,st[0].width,st[0].height,ie.depth);for(let X=0,K=st.length;X<K;X++)if(we=st[X],b.format!==Gn)if(Te!==null)if(Je){if(U)if(b.layerUpdates.size>0){const ve=gu(we.width,we.height,b.format,b.type);for(const me of b.layerUpdates){const Ye=we.data.subarray(me*ve/we.data.BYTES_PER_ELEMENT,(me+1)*ve/we.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,me,we.width,we.height,1,Te,Ye)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,we.width,we.height,ie.depth,Te,we.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Ge,we.width,we.height,ie.depth,0,we.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?U&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,we.width,we.height,ie.depth,Te,ze,we.data):t.texImage3D(n.TEXTURE_2D_ARRAY,X,Ge,we.width,we.height,ie.depth,0,Te,ze,we.data)}else{Je&&yt&&t.texStorage2D(n.TEXTURE_2D,pe,Ge,st[0].width,st[0].height);for(let X=0,K=st.length;X<K;X++)we=st[X],b.format!==Gn?Te!==null?Je?U&&t.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,we.width,we.height,Te,we.data):t.compressedTexImage2D(n.TEXTURE_2D,X,Ge,we.width,we.height,0,we.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?U&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,we.width,we.height,Te,ze,we.data):t.texImage2D(n.TEXTURE_2D,X,Ge,we.width,we.height,0,Te,ze,we.data)}else if(b.isDataArrayTexture)if(Je){if(yt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,pe,Ge,ie.width,ie.height,ie.depth),U)if(b.layerUpdates.size>0){const X=gu(ie.width,ie.height,b.format,b.type);for(const K of b.layerUpdates){const ve=ie.data.subarray(K*X/ie.data.BYTES_PER_ELEMENT,(K+1)*X/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,ie.width,ie.height,1,Te,ze,ve)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,Te,ze,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ge,ie.width,ie.height,ie.depth,0,Te,ze,ie.data);else if(b.isData3DTexture)Je?(yt&&t.texStorage3D(n.TEXTURE_3D,pe,Ge,ie.width,ie.height,ie.depth),U&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,Te,ze,ie.data)):t.texImage3D(n.TEXTURE_3D,0,Ge,ie.width,ie.height,ie.depth,0,Te,ze,ie.data);else if(b.isFramebufferTexture){if(yt)if(Je)t.texStorage2D(n.TEXTURE_2D,pe,Ge,ie.width,ie.height);else{let X=ie.width,K=ie.height;for(let ve=0;ve<pe;ve++)t.texImage2D(n.TEXTURE_2D,ve,Ge,X,K,0,Te,ze,null),X>>=1,K>>=1}}else if(st.length>0){if(Je&&yt){const X=ye(st[0]);t.texStorage2D(n.TEXTURE_2D,pe,Ge,X.width,X.height)}for(let X=0,K=st.length;X<K;X++)we=st[X],Je?U&&t.texSubImage2D(n.TEXTURE_2D,X,0,0,Te,ze,we):t.texImage2D(n.TEXTURE_2D,X,Ge,Te,ze,we);b.generateMipmaps=!1}else if(Je){if(yt){const X=ye(ie);t.texStorage2D(n.TEXTURE_2D,pe,Ge,X.width,X.height)}U&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Te,ze,ie)}else t.texImage2D(n.TEXTURE_2D,0,Ge,Te,ze,ie);m(b)&&p(Y),Pe.__version=$.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function oe(A,b,z){if(b.image.length!==6)return;const Y=dt(A,b),Q=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+z);const $=i.get(Q);if(Q.version!==$.__version||Y===!0){t.activeTexture(n.TEXTURE0+z);const Pe=at.getPrimaries(at.workingColorSpace),de=b.colorSpace===Jn?null:at.getPrimaries(b.colorSpace),Se=b.colorSpace===Jn||Pe===de?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);const nt=b.isCompressedTexture||b.image[0].isCompressedTexture,ie=b.image[0]&&b.image[0].isDataTexture,Te=[];for(let K=0;K<6;K++)!nt&&!ie?Te[K]=x(b.image[K],!0,s.maxCubemapSize):Te[K]=ie?b.image[K].image:b.image[K],Te[K]=Be(b,Te[K]);const ze=Te[0],Ge=r.convert(b.format,b.colorSpace),we=r.convert(b.type),st=S(b.internalFormat,Ge,we,b.colorSpace),Je=b.isVideoTexture!==!0,yt=$.__version===void 0||Y===!0,U=Q.dataReady;let pe=I(b,ze);Xe(n.TEXTURE_CUBE_MAP,b);let X;if(nt){Je&&yt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,st,ze.width,ze.height);for(let K=0;K<6;K++){X=Te[K].mipmaps;for(let ve=0;ve<X.length;ve++){const me=X[ve];b.format!==Gn?Ge!==null?Je?U&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,0,0,me.width,me.height,Ge,me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,st,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,0,0,me.width,me.height,Ge,we,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,st,me.width,me.height,0,Ge,we,me.data)}}}else{if(X=b.mipmaps,Je&&yt){X.length>0&&pe++;const K=ye(Te[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,pe,st,K.width,K.height)}for(let K=0;K<6;K++)if(ie){Je?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Te[K].width,Te[K].height,Ge,we,Te[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,st,Te[K].width,Te[K].height,0,Ge,we,Te[K].data);for(let ve=0;ve<X.length;ve++){const Ye=X[ve].image[K].image;Je?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,0,0,Ye.width,Ye.height,Ge,we,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,st,Ye.width,Ye.height,0,Ge,we,Ye.data)}}else{Je?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ge,we,Te[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,st,Ge,we,Te[K]);for(let ve=0;ve<X.length;ve++){const me=X[ve];Je?U&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,0,0,Ge,we,me.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,st,Ge,we,me.image[K])}}}m(b)&&p(n.TEXTURE_CUBE_MAP),$.__version=Q.version,b.onUpdate&&b.onUpdate(b)}A.__version=b.version}function Ce(A,b,z,Y,Q,$){const Pe=r.convert(z.format,z.colorSpace),de=r.convert(z.type),Se=S(z.internalFormat,Pe,de,z.colorSpace),nt=i.get(b),ie=i.get(z);if(ie.__renderTarget=b,!nt.__hasExternalTextures){const Te=Math.max(1,b.width>>$),ze=Math.max(1,b.height>>$);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,$,Se,Te,ze,b.depth,0,Pe,de,null):t.texImage2D(Q,$,Se,Te,ze,0,Pe,de,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),Ee(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,Q,ie.__webglTexture,0,ne(b)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,Q,ie.__webglTexture,$),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ce(A,b,z){if(n.bindRenderbuffer(n.RENDERBUFFER,A),b.depthBuffer){const Y=b.depthTexture,Q=Y&&Y.isDepthTexture?Y.type:null,$=M(b.stencilBuffer,Q),Pe=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=ne(b);Ee(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,de,$,b.width,b.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,de,$,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,$,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pe,n.RENDERBUFFER,A)}else{const Y=b.textures;for(let Q=0;Q<Y.length;Q++){const $=Y[Q],Pe=r.convert($.format,$.colorSpace),de=r.convert($.type),Se=S($.internalFormat,Pe,de,$.colorSpace),nt=ne(b);z&&Ee(b)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,Se,b.width,b.height):Ee(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,Se,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Se,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Oe(A,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(b.depthTexture);Y.__renderTarget=b,(!Y.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);const Q=Y.__webglTexture,$=ne(b);if(b.depthTexture.format===$s)Ee(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(b.depthTexture.format===ds)Ee(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function He(A){const b=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==A.depthTexture){const Y=A.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Y){const Q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Y.removeEventListener("dispose",Q)};Y.addEventListener("dispose",Q),b.__depthDisposeCallback=Q}b.__boundDepthTexture=Y}if(A.depthTexture&&!b.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Oe(b.__webglFramebuffer,A)}else if(z){b.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[Y]),b.__webglDepthbuffer[Y]===void 0)b.__webglDepthbuffer[Y]=n.createRenderbuffer(),ce(b.__webglDepthbuffer[Y],A,!1);else{const Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,$=b.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,$),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,$)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),ce(b.__webglDepthbuffer,A,!1);else{const Y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,Q)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(A,b,z){const Y=i.get(A);b!==void 0&&Ce(Y.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&He(A)}function rt(A){const b=A.texture,z=i.get(A),Y=i.get(b);A.addEventListener("dispose",R);const Q=A.textures,$=A.isWebGLCubeRenderTarget===!0,Pe=Q.length>1;if(Pe||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=b.version,a.memory.textures++),$){z.__webglFramebuffer=[];for(let de=0;de<6;de++)if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer[de]=[];for(let Se=0;Se<b.mipmaps.length;Se++)z.__webglFramebuffer[de][Se]=n.createFramebuffer()}else z.__webglFramebuffer[de]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){z.__webglFramebuffer=[];for(let de=0;de<b.mipmaps.length;de++)z.__webglFramebuffer[de]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Pe)for(let de=0,Se=Q.length;de<Se;de++){const nt=i.get(Q[de]);nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&Ee(A)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let de=0;de<Q.length;de++){const Se=Q[de];z.__webglColorRenderbuffer[de]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[de]);const nt=r.convert(Se.format,Se.colorSpace),ie=r.convert(Se.type),Te=S(Se.internalFormat,nt,ie,Se.colorSpace,A.isXRRenderTarget===!0),ze=ne(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,ze,Te,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+de,n.RENDERBUFFER,z.__webglColorRenderbuffer[de])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),ce(z.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if($){t.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Xe(n.TEXTURE_CUBE_MAP,b);for(let de=0;de<6;de++)if(b.mipmaps&&b.mipmaps.length>0)for(let Se=0;Se<b.mipmaps.length;Se++)Ce(z.__webglFramebuffer[de][Se],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,Se);else Ce(z.__webglFramebuffer[de],A,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0);m(b)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Pe){for(let de=0,Se=Q.length;de<Se;de++){const nt=Q[de],ie=i.get(nt);t.bindTexture(n.TEXTURE_2D,ie.__webglTexture),Xe(n.TEXTURE_2D,nt),Ce(z.__webglFramebuffer,A,nt,n.COLOR_ATTACHMENT0+de,n.TEXTURE_2D,0),m(nt)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let de=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(de=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,Y.__webglTexture),Xe(de,b),b.mipmaps&&b.mipmaps.length>0)for(let Se=0;Se<b.mipmaps.length;Se++)Ce(z.__webglFramebuffer[Se],A,b,n.COLOR_ATTACHMENT0,de,Se);else Ce(z.__webglFramebuffer,A,b,n.COLOR_ATTACHMENT0,de,0);m(b)&&p(de),t.unbindTexture()}A.depthBuffer&&He(A)}function j(A){const b=A.textures;for(let z=0,Y=b.length;z<Y;z++){const Q=b[z];if(m(Q)){const $=y(A),Pe=i.get(Q).__webglTexture;t.bindTexture($,Pe),p($),t.unbindTexture()}}}const ae=[],P=[];function Ne(A){if(A.samples>0){if(Ee(A)===!1){const b=A.textures,z=A.width,Y=A.height;let Q=n.COLOR_BUFFER_BIT;const $=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=i.get(A),de=b.length>1;if(de)for(let Se=0;Se<b.length;Se++)t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglFramebuffer);for(let Se=0;Se<b.length;Se++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),de){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Se]);const nt=i.get(b[Se]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,nt,0)}n.blitFramebuffer(0,0,z,Y,0,0,z,Y,Q,n.NEAREST),l===!0&&(ae.length=0,P.length=0,ae.push(n.COLOR_ATTACHMENT0+Se),A.depthBuffer&&A.resolveDepthBuffer===!1&&(ae.push($),P.push($),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),de)for(let Se=0;Se<b.length;Se++){t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.RENDERBUFFER,Pe.__webglColorRenderbuffer[Se]);const nt=i.get(b[Se]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Se,n.TEXTURE_2D,nt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pe.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const b=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function ne(A){return Math.min(s.maxSamples,A.samples)}function Ee(A){const b=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function he(A){const b=a.render.frame;h.get(A)!==b&&(h.set(A,b),A.update())}function Be(A,b){const z=A.colorSpace,Y=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Vi&&z!==Jn&&(at.getTransfer(z)===_t?(Y!==Gn||Q!==rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),b}function ye(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=N,this.resetTextureUnits=B,this.setTexture2D=q,this.setTexture2DArray=H,this.setTexture3D=se,this.setTextureCube=W,this.rebindTextures=ke,this.setupRenderTarget=rt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=Ee}function Gx(n,e){function t(i,s=Jn){let r;const a=at.getTransfer(s);if(i===rn)return n.UNSIGNED_BYTE;if(i===wc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ac)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Cf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Af)return n.BYTE;if(i===Rf)return n.SHORT;if(i===Or)return n.UNSIGNED_SHORT;if(i===Tc)return n.INT;if(i===Hi)return n.UNSIGNED_INT;if(i===ei)return n.FLOAT;if(i===or)return n.HALF_FLOAT;if(i===Pf)return n.ALPHA;if(i===Lf)return n.RGB;if(i===Gn)return n.RGBA;if(i===Df)return n.LUMINANCE;if(i===If)return n.LUMINANCE_ALPHA;if(i===$s)return n.DEPTH_COMPONENT;if(i===ds)return n.DEPTH_STENCIL;if(i===Rc)return n.RED;if(i===Cc)return n.RED_INTEGER;if(i===Uf)return n.RG;if(i===Pc)return n.RG_INTEGER;if(i===Lc)return n.RGBA_INTEGER;if(i===Ga||i===Ha||i===Va||i===Wa)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Ga)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Wa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Ga)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Va)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Wa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Fl||i===Ol||i===Bl||i===zl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Bl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===zl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===kl||i===Gl||i===Hl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===kl||i===Gl)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Hl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Vl||i===Wl||i===Xl||i===ql||i===Yl||i===$l||i===Zl||i===Kl||i===Jl||i===jl||i===Ql||i===ec||i===tc||i===nc)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Vl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ql)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===$l)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Zl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Jl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===jl)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ql)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ec)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===tc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nc)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xa||i===ic||i===sc)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Xa)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ic)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===sc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Nf||i===rc||i===ac||i===oc)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xa)return r.COMPRESSED_RED_RGTC1_EXT;if(i===rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===fs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class Hx extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Cn extends It{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Vx={type:"move"};class el{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const m=t.getJointPose(x,i),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Cn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xx=`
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

}`;class qx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new Wt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Ut({vertexShader:Wx,fragmentShader:Xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new it(new Wi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Yx extends wi{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const x=new qx,m=t.getContextAttributes();let p=null,y=null;const S=[],M=[],I=new ee;let w=null;const R=new Mn;R.viewport=new wt;const L=new Mn;L.viewport=new wt;const v=[R,L],_=new Hx;let C=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let oe=S[Z];return oe===void 0&&(oe=new el,S[Z]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(Z){let oe=S[Z];return oe===void 0&&(oe=new el,S[Z]=oe),oe.getGripSpace()},this.getHand=function(Z){let oe=S[Z];return oe===void 0&&(oe=new el,S[Z]=oe),oe.getHandSpace()};function N(Z){const oe=M.indexOf(Z.inputSource);if(oe===-1)return;const Ce=S[oe];Ce!==void 0&&(Ce.update(Z.inputSource,Z.frame,c||a),Ce.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",q);for(let Z=0;Z<S.length;Z++){const oe=M[Z];oe!==null&&(M[Z]=null,S[Z].disconnect(oe))}C=null,B=null,x.reset(),e.setRenderTarget(p),f=null,d=null,u=null,s=null,y=null,dt.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(I.width,I.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",V),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(I),s.renderState.layers===void 0){const oe={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Jt(f.framebufferWidth,f.framebufferHeight,{format:Gn,type:rn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let oe=null,Ce=null,ce=null;m.depth&&(ce=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=m.stencil?ds:$s,Ce=m.stencil?fs:Hi);const Oe={colorFormat:t.RGBA8,depthFormat:ce,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(Oe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Jt(d.textureWidth,d.textureHeight,{format:Gn,type:rn,depthTexture:new Fc(d.textureWidth,d.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),dt.setContext(s),dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function q(Z){for(let oe=0;oe<Z.removed.length;oe++){const Ce=Z.removed[oe],ce=M.indexOf(Ce);ce>=0&&(M[ce]=null,S[ce].disconnect(Ce))}for(let oe=0;oe<Z.added.length;oe++){const Ce=Z.added[oe];let ce=M.indexOf(Ce);if(ce===-1){for(let He=0;He<S.length;He++)if(He>=M.length){M.push(Ce),ce=He;break}else if(M[He]===null){M[He]=Ce,ce=He;break}if(ce===-1)break}const Oe=S[ce];Oe&&Oe.connect(Ce)}}const H=new D,se=new D;function W(Z,oe,Ce){H.setFromMatrixPosition(oe.matrixWorld),se.setFromMatrixPosition(Ce.matrixWorld);const ce=H.distanceTo(se),Oe=oe.projectionMatrix.elements,He=Ce.projectionMatrix.elements,ke=Oe[14]/(Oe[10]-1),rt=Oe[14]/(Oe[10]+1),j=(Oe[9]+1)/Oe[5],ae=(Oe[9]-1)/Oe[5],P=(Oe[8]-1)/Oe[0],Ne=(He[8]+1)/He[0],ne=ke*P,Ee=ke*Ne,he=ce/(-P+Ne),Be=he*-P;if(oe.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Be),Z.translateZ(he),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Oe[10]===-1)Z.projectionMatrix.copy(oe.projectionMatrix),Z.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{const ye=ke+he,A=rt+he,b=ne-Be,z=Ee+(ce-Be),Y=j*rt/A*ye,Q=ae*rt/A*ye;Z.projectionMatrix.makePerspective(b,z,Y,Q,ye,A),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ue(Z,oe){oe===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(oe.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let oe=Z.near,Ce=Z.far;x.texture!==null&&(x.depthNear>0&&(oe=x.depthNear),x.depthFar>0&&(Ce=x.depthFar)),_.near=L.near=R.near=oe,_.far=L.far=R.far=Ce,(C!==_.near||B!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),C=_.near,B=_.far),R.layers.mask=Z.layers.mask|2,L.layers.mask=Z.layers.mask|4,_.layers.mask=R.layers.mask|L.layers.mask;const ce=Z.parent,Oe=_.cameras;ue(_,ce);for(let He=0;He<Oe.length;He++)ue(Oe[He],ce);Oe.length===2?W(_,R,L):_.projectionMatrix.copy(R.projectionMatrix),xe(Z,_,ce)};function xe(Z,oe,Ce){Ce===null?Z.matrix.copy(oe.matrixWorld):(Z.matrix.copy(Ce.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(oe.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(oe.projectionMatrix),Z.projectionMatrixInverse.copy(oe.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=lc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(_)};let Ae=null;function Xe(Z,oe){if(h=oe.getViewerPose(c||a),g=oe,h!==null){const Ce=h.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let ce=!1;Ce.length!==_.cameras.length&&(_.cameras.length=0,ce=!0);for(let He=0;He<Ce.length;He++){const ke=Ce[He];let rt=null;if(f!==null)rt=f.getViewport(ke);else{const ae=u.getViewSubImage(d,ke);rt=ae.viewport,He===0&&(e.setRenderTargetTextures(y,ae.colorTexture,d.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(y))}let j=v[He];j===void 0&&(j=new Mn,j.layers.enable(He),j.viewport=new wt,v[He]=j),j.matrix.fromArray(ke.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(ke.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(rt.x,rt.y,rt.width,rt.height),He===0&&(_.matrix.copy(j.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),ce===!0&&_.cameras.push(j)}const Oe=s.enabledFeatures;if(Oe&&Oe.includes("depth-sensing")){const He=u.getDepthInformation(Ce[0]);He&&He.isValid&&He.texture&&x.init(e,He,s.renderState)}}for(let Ce=0;Ce<S.length;Ce++){const ce=M[Ce],Oe=S[Ce];ce!==null&&Oe!==void 0&&Oe.update(ce,oe,c||a)}Ae&&Ae(Z,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),g=null}const dt=new $f;dt.setAnimationLoop(Xe),this.setAnimationLoop=function(Z){Ae=Z},this.dispose=function(){}}}const ji=new Vn,$x=new ht;function Zx(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Xf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,S,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ft&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ft&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const y=e.get(p),S=y.envMap,M=y.envMapRotation;S&&(m.envMap.value=S,ji.copy(M),ji.x*=-1,ji.y*=-1,ji.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ji.y*=-1,ji.z*=-1),m.envMapRotation.value.setFromMatrix4($x.makeRotationFromEuler(ji)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=S*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ft&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){const y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Kx(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,S){const M=S.program;i.uniformBlockBinding(y,M)}function c(y,S){let M=s[y.id];M===void 0&&(g(y),M=h(y),s[y.id]=M,y.addEventListener("dispose",m));const I=S.program;i.updateUBOMapping(y,I);const w=e.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function h(y){const S=u();y.__bindingPointIndex=S;const M=n.createBuffer(),I=y.__size,w=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,I,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,M),M}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const S=s[y.id],M=y.uniforms,I=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,R=M.length;w<R;w++){const L=Array.isArray(M[w])?M[w]:[M[w]];for(let v=0,_=L.length;v<_;v++){const C=L[v];if(f(C,w,v,I)===!0){const B=C.__offset,N=Array.isArray(C.value)?C.value:[C.value];let V=0;for(let q=0;q<N.length;q++){const H=N[q],se=x(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,n.bufferSubData(n.UNIFORM_BUFFER,B+V,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,V),V+=se.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,C.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(y,S,M,I){const w=y.value,R=S+"_"+M;if(I[R]===void 0)return typeof w=="number"||typeof w=="boolean"?I[R]=w:I[R]=w.clone(),!0;{const L=I[R];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return I[R]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(y){const S=y.uniforms;let M=0;const I=16;for(let R=0,L=S.length;R<L;R++){const v=Array.isArray(S[R])?S[R]:[S[R]];for(let _=0,C=v.length;_<C;_++){const B=v[_],N=Array.isArray(B.value)?B.value:[B.value];for(let V=0,q=N.length;V<q;V++){const H=N[V],se=x(H),W=M%I,ue=W%se.boundary,xe=W+ue;M+=ue,xe!==0&&I-xe<se.storage&&(M+=I-xe),B.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=M,M+=se.storage}}}const w=M%I;return w>0&&(M+=I-w),y.__size=M,y.__cache={},this}function x(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function m(y){const S=y.target;S.removeEventListener("dispose",m);const M=a.indexOf(S.__bindingPointIndex);a.splice(M,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(const y in s)n.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class Jx{constructor(e={}){const{canvas:t=kp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,p=null;const y=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=vt,this.toneMapping=Si,this.toneMappingExposure=1;const M=this;let I=!1,w=0,R=0,L=null,v=-1,_=null;const C=new wt,B=new wt;let N=null;const V=new Le(0);let q=0,H=t.width,se=t.height,W=1,ue=null,xe=null;const Ae=new wt(0,0,H,se),Xe=new wt(0,0,H,se);let dt=!1;const Z=new Uc;let oe=!1,Ce=!1;const ce=new ht,Oe=new ht,He=new D,ke=new wt,rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let j=!1;function ae(){return L===null?W:1}let P=i;function Ne(T,F){return t.getContext(T,F)}try{const T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ar}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",me,!1),P===null){const F="webgl2";if(P=Ne(F,T),P===null)throw Ne(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ne,Ee,he,Be,ye,A,b,z,Y,Q,$,Pe,de,Se,nt,ie,Te,ze,Ge,we,st,Je,yt,U;function pe(){ne=new nv(P),ne.init(),Je=new Gx(P,ne),Ee=new K0(P,ne,e,Je),he=new Bx(P,ne),Ee.reverseDepthBuffer&&d&&he.buffers.depth.setReversed(!0),Be=new rv(P),ye=new bx,A=new kx(P,ne,he,ye,Ee,Je,Be),b=new j0(M),z=new tv(M),Y=new fm(P),yt=new $0(P,Y),Q=new iv(P,Y,Be,yt),$=new ov(P,Q,Y,Be),Ge=new av(P,Ee,A),ie=new J0(ye),Pe=new Sx(M,b,z,ne,Ee,yt,ie),de=new Zx(M,ye),Se=new Tx,nt=new Lx(ne),ze=new Y0(M,b,z,he,$,f,l),Te=new Fx(M,$,Ee),U=new Kx(P,Be,Ee,he),we=new Z0(P,ne,Be),st=new sv(P,ne,Be),Be.programs=Pe.programs,M.capabilities=Ee,M.extensions=ne,M.properties=ye,M.renderLists=Se,M.shadowMap=Te,M.state=he,M.info=Be}pe();const X=new Yx(M,P);this.xr=X,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const T=ne.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ne.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(H,se,!1))},this.getSize=function(T){return T.set(H,se)},this.setSize=function(T,F,k=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=T,se=F,t.width=Math.floor(T*W),t.height=Math.floor(F*W),k===!0&&(t.style.width=T+"px",t.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(H*W,se*W).floor()},this.setDrawingBufferSize=function(T,F,k){H=T,se=F,W=k,t.width=Math.floor(T*k),t.height=Math.floor(F*k),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(Ae)},this.setViewport=function(T,F,k,G){T.isVector4?Ae.set(T.x,T.y,T.z,T.w):Ae.set(T,F,k,G),he.viewport(C.copy(Ae).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(Xe)},this.setScissor=function(T,F,k,G){T.isVector4?Xe.set(T.x,T.y,T.z,T.w):Xe.set(T,F,k,G),he.scissor(B.copy(Xe).multiplyScalar(W).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(T){he.setScissorTest(dt=T)},this.setOpaqueSort=function(T){ue=T},this.setTransparentSort=function(T){xe=T},this.getClearColor=function(T){return T.copy(ze.getClearColor())},this.setClearColor=function(){ze.setClearColor.apply(ze,arguments)},this.getClearAlpha=function(){return ze.getClearAlpha()},this.setClearAlpha=function(){ze.setClearAlpha.apply(ze,arguments)},this.clear=function(T=!0,F=!0,k=!0){let G=0;if(T){let O=!1;if(L!==null){const le=L.texture.format;O=le===Lc||le===Pc||le===Cc}if(O){const le=L.texture.type,ge=le===rn||le===Hi||le===Or||le===fs||le===wc||le===Ac,De=ze.getClearColor(),Ie=ze.getClearAlpha(),Ve=De.r,$e=De.g,Ue=De.b;ge?(g[0]=Ve,g[1]=$e,g[2]=Ue,g[3]=Ie,P.clearBufferuiv(P.COLOR,0,g)):(x[0]=Ve,x[1]=$e,x[2]=Ue,x[3]=Ie,P.clearBufferiv(P.COLOR,0,x))}else G|=P.COLOR_BUFFER_BIT}F&&(G|=P.DEPTH_BUFFER_BIT),k&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Se.dispose(),nt.dispose(),ye.dispose(),b.dispose(),z.dispose(),$.dispose(),yt.dispose(),U.dispose(),Pe.dispose(),X.dispose(),X.removeEventListener("sessionstart",fh),X.removeEventListener("sessionend",dh),qi.stop()};function K(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const T=Be.autoReset,F=Te.enabled,k=Te.autoUpdate,G=Te.needsUpdate,O=Te.type;pe(),Be.autoReset=T,Te.enabled=F,Te.autoUpdate=k,Te.needsUpdate=G,Te.type=O}function me(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ye(T){const F=T.target;F.removeEventListener("dispose",Ye),Pt(F)}function Pt(T){jt(T),ye.remove(T)}function jt(T){const F=ye.get(T).programs;F!==void 0&&(F.forEach(function(k){Pe.releaseProgram(k)}),T.isShaderMaterial&&Pe.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,k,G,O,le){F===null&&(F=rt);const ge=O.isMesh&&O.matrixWorld.determinant()<0,De=Yd(T,F,k,G,O);he.setMaterial(G,ge);let Ie=k.index,Ve=1;if(G.wireframe===!0){if(Ie=Q.getWireframeAttribute(k),Ie===void 0)return;Ve=2}const $e=k.drawRange,Ue=k.attributes.position;let ot=$e.start*Ve,St=($e.start+$e.count)*Ve;le!==null&&(ot=Math.max(ot,le.start*Ve),St=Math.min(St,(le.start+le.count)*Ve)),Ie!==null?(ot=Math.max(ot,0),St=Math.min(St,Ie.count)):Ue!=null&&(ot=Math.max(ot,0),St=Math.min(St,Ue.count));const Et=St-ot;if(Et<0||Et===1/0)return;yt.setup(O,G,De,k,Ie);let hn,pt=we;if(Ie!==null&&(hn=Y.get(Ie),pt=st,pt.setIndex(hn)),O.isMesh)G.wireframe===!0?(he.setLineWidth(G.wireframeLinewidth*ae()),pt.setMode(P.LINES)):pt.setMode(P.TRIANGLES);else if(O.isLine){let Fe=G.linewidth;Fe===void 0&&(Fe=1),he.setLineWidth(Fe*ae()),O.isLineSegments?pt.setMode(P.LINES):O.isLineLoop?pt.setMode(P.LINE_LOOP):pt.setMode(P.LINE_STRIP)}else O.isPoints?pt.setMode(P.POINTS):O.isSprite&&pt.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)pt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(ne.get("WEBGL_multi_draw"))pt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Fe=O._multiDrawStarts,oi=O._multiDrawCounts,mt=O._multiDrawCount,In=Ie?Y.get(Ie).bytesPerElement:1,xs=ye.get(G).currentProgram.getUniforms();for(let vn=0;vn<mt;vn++)xs.setValue(P,"_gl_DrawID",vn),pt.render(Fe[vn]/In,oi[vn])}else if(O.isInstancedMesh)pt.renderInstances(ot,Et,O.count);else if(k.isInstancedBufferGeometry){const Fe=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,oi=Math.min(k.instanceCount,Fe);pt.renderInstances(ot,Et,oi)}else pt.render(ot,Et)};function xt(T,F,k){T.transparent===!0&&T.side===nn&&T.forceSinglePass===!1?(T.side=Ft,T.needsUpdate=!0,jr(T,F,k),T.side=Ei,T.needsUpdate=!0,jr(T,F,k),T.side=nn):jr(T,F,k)}this.compile=function(T,F,k=null){k===null&&(k=T),p=nt.get(k),p.init(F),S.push(p),k.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),T!==k&&T.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const G=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const le=O.material;if(le)if(Array.isArray(le))for(let ge=0;ge<le.length;ge++){const De=le[ge];xt(De,k,O),G.add(De)}else xt(le,k,O),G.add(le)}),S.pop(),p=null,G},this.compileAsync=function(T,F,k=null){const G=this.compile(T,F,k);return new Promise(O=>{function le(){if(G.forEach(function(ge){ye.get(ge).currentProgram.isReady()&&G.delete(ge)}),G.size===0){O(T);return}setTimeout(le,10)}ne.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let Dn=null;function ai(T){Dn&&Dn(T)}function fh(){qi.stop()}function dh(){qi.start()}const qi=new $f;qi.setAnimationLoop(ai),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(T){Dn=T,X.setAnimationLoop(T),T===null?qi.stop():qi.start()},X.addEventListener("sessionstart",fh),X.addEventListener("sessionend",dh),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(F),F=X.getCamera()),T.isScene===!0&&T.onBeforeRender(M,T,F,L),p=nt.get(T,S.length),p.init(F),S.push(p),Oe.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Z.setFromProjectionMatrix(Oe),Ce=this.localClippingEnabled,oe=ie.init(this.clippingPlanes,Ce),m=Se.get(T,y.length),m.init(),y.push(m),X.enabled===!0&&X.isPresenting===!0){const le=M.xr.getDepthSensingMesh();le!==null&&Eo(le,F,-1/0,M.sortObjects)}Eo(T,F,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(ue,xe),j=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,j&&ze.addToRenderList(m,T),this.info.render.frame++,oe===!0&&ie.beginShadows();const k=p.state.shadowsArray;Te.render(k,T,F),oe===!0&&ie.endShadows(),this.info.autoReset===!0&&this.info.reset();const G=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const le=F.cameras;if(O.length>0)for(let ge=0,De=le.length;ge<De;ge++){const Ie=le[ge];mh(G,O,T,Ie)}j&&ze.render(T);for(let ge=0,De=le.length;ge<De;ge++){const Ie=le[ge];ph(m,T,Ie,Ie.viewport)}}else O.length>0&&mh(G,O,T,F),j&&ze.render(T),ph(m,T,F);L!==null&&(A.updateMultisampleRenderTarget(L),A.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(M,T,F),yt.resetDefaultState(),v=-1,_=null,S.pop(),S.length>0?(p=S[S.length-1],oe===!0&&ie.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Eo(T,F,k,G){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)k=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Z.intersectsSprite(T)){G&&ke.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Oe);const ge=$.update(T),De=T.material;De.visible&&m.push(T,ge,De,k,ke.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Z.intersectsObject(T))){const ge=$.update(T),De=T.material;if(G&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ke.copy(T.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),ke.copy(ge.boundingSphere.center)),ke.applyMatrix4(T.matrixWorld).applyMatrix4(Oe)),Array.isArray(De)){const Ie=ge.groups;for(let Ve=0,$e=Ie.length;Ve<$e;Ve++){const Ue=Ie[Ve],ot=De[Ue.materialIndex];ot&&ot.visible&&m.push(T,ge,ot,k,ke.z,Ue)}}else De.visible&&m.push(T,ge,De,k,ke.z,null)}}const le=T.children;for(let ge=0,De=le.length;ge<De;ge++)Eo(le[ge],F,k,G)}function ph(T,F,k,G){const O=T.opaque,le=T.transmissive,ge=T.transparent;p.setupLightsView(k),oe===!0&&ie.setGlobalState(M.clippingPlanes,k),G&&he.viewport(C.copy(G)),O.length>0&&Jr(O,F,k),le.length>0&&Jr(le,F,k),ge.length>0&&Jr(ge,F,k),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function mh(T,F,k,G){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[G.id]===void 0&&(p.state.transmissionRenderTarget[G.id]=new Jt(1,1,{generateMipmaps:!0,type:ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float")?or:rn,minFilter:Bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));const le=p.state.transmissionRenderTarget[G.id],ge=G.viewport||C;le.setSize(ge.z,ge.w);const De=M.getRenderTarget();M.setRenderTarget(le),M.getClearColor(V),q=M.getClearAlpha(),q<1&&M.setClearColor(16777215,.5),M.clear(),j&&ze.render(k);const Ie=M.toneMapping;M.toneMapping=Si;const Ve=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),p.setupLightsView(G),oe===!0&&ie.setGlobalState(M.clippingPlanes,G),Jr(T,k,G),A.updateMultisampleRenderTarget(le),A.updateRenderTargetMipmap(le),ne.has("WEBGL_multisampled_render_to_texture")===!1){let $e=!1;for(let Ue=0,ot=F.length;Ue<ot;Ue++){const St=F[Ue],Et=St.object,hn=St.geometry,pt=St.material,Fe=St.group;if(pt.side===nn&&Et.layers.test(G.layers)){const oi=pt.side;pt.side=Ft,pt.needsUpdate=!0,gh(Et,k,G,hn,pt,Fe),pt.side=oi,pt.needsUpdate=!0,$e=!0}}$e===!0&&(A.updateMultisampleRenderTarget(le),A.updateRenderTargetMipmap(le))}M.setRenderTarget(De),M.setClearColor(V,q),Ve!==void 0&&(G.viewport=Ve),M.toneMapping=Ie}function Jr(T,F,k){const G=F.isScene===!0?F.overrideMaterial:null;for(let O=0,le=T.length;O<le;O++){const ge=T[O],De=ge.object,Ie=ge.geometry,Ve=G===null?ge.material:G,$e=ge.group;De.layers.test(k.layers)&&gh(De,F,k,Ie,Ve,$e)}}function gh(T,F,k,G,O,le){T.onBeforeRender(M,F,k,G,O,le),T.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(M,F,k,G,T,le),O.transparent===!0&&O.side===nn&&O.forceSinglePass===!1?(O.side=Ft,O.needsUpdate=!0,M.renderBufferDirect(k,F,G,O,T,le),O.side=Ei,O.needsUpdate=!0,M.renderBufferDirect(k,F,G,O,T,le),O.side=nn):M.renderBufferDirect(k,F,G,O,T,le),T.onAfterRender(M,F,k,G,O,le)}function jr(T,F,k){F.isScene!==!0&&(F=rt);const G=ye.get(T),O=p.state.lights,le=p.state.shadowsArray,ge=O.state.version,De=Pe.getParameters(T,O.state,le,F,k),Ie=Pe.getProgramCacheKey(De);let Ve=G.programs;G.environment=T.isMeshStandardMaterial?F.environment:null,G.fog=F.fog,G.envMap=(T.isMeshStandardMaterial?z:b).get(T.envMap||G.environment),G.envMapRotation=G.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,Ve===void 0&&(T.addEventListener("dispose",Ye),Ve=new Map,G.programs=Ve);let $e=Ve.get(Ie);if($e!==void 0){if(G.currentProgram===$e&&G.lightsStateVersion===ge)return xh(T,De),$e}else De.uniforms=Pe.getUniforms(T),T.onBeforeCompile(De,M),$e=Pe.acquireProgram(De,Ie),Ve.set(Ie,$e),G.uniforms=De.uniforms;const Ue=G.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ue.clippingPlanes=ie.uniform),xh(T,De),G.needsLights=Zd(T),G.lightsStateVersion=ge,G.needsLights&&(Ue.ambientLightColor.value=O.state.ambient,Ue.lightProbe.value=O.state.probe,Ue.directionalLights.value=O.state.directional,Ue.directionalLightShadows.value=O.state.directionalShadow,Ue.spotLights.value=O.state.spot,Ue.spotLightShadows.value=O.state.spotShadow,Ue.rectAreaLights.value=O.state.rectArea,Ue.ltc_1.value=O.state.rectAreaLTC1,Ue.ltc_2.value=O.state.rectAreaLTC2,Ue.pointLights.value=O.state.point,Ue.pointLightShadows.value=O.state.pointShadow,Ue.hemisphereLights.value=O.state.hemi,Ue.directionalShadowMap.value=O.state.directionalShadowMap,Ue.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ue.spotShadowMap.value=O.state.spotShadowMap,Ue.spotLightMatrix.value=O.state.spotLightMatrix,Ue.spotLightMap.value=O.state.spotLightMap,Ue.pointShadowMap.value=O.state.pointShadowMap,Ue.pointShadowMatrix.value=O.state.pointShadowMatrix),G.currentProgram=$e,G.uniformsList=null,$e}function vh(T){if(T.uniformsList===null){const F=T.currentProgram.getUniforms();T.uniformsList=qa.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function xh(T,F){const k=ye.get(T);k.outputColorSpace=F.outputColorSpace,k.batching=F.batching,k.batchingColor=F.batchingColor,k.instancing=F.instancing,k.instancingColor=F.instancingColor,k.instancingMorph=F.instancingMorph,k.skinning=F.skinning,k.morphTargets=F.morphTargets,k.morphNormals=F.morphNormals,k.morphColors=F.morphColors,k.morphTargetsCount=F.morphTargetsCount,k.numClippingPlanes=F.numClippingPlanes,k.numIntersection=F.numClipIntersection,k.vertexAlphas=F.vertexAlphas,k.vertexTangents=F.vertexTangents,k.toneMapping=F.toneMapping}function Yd(T,F,k,G,O){F.isScene!==!0&&(F=rt),A.resetTextureUnits();const le=F.fog,ge=G.isMeshStandardMaterial?F.environment:null,De=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Vi,Ie=(G.isMeshStandardMaterial?z:b).get(G.envMap||ge),Ve=G.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,$e=!!k.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),Ue=!!k.morphAttributes.position,ot=!!k.morphAttributes.normal,St=!!k.morphAttributes.color;let Et=Si;G.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Et=M.toneMapping);const hn=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,pt=hn!==void 0?hn.length:0,Fe=ye.get(G),oi=p.state.lights;if(oe===!0&&(Ce===!0||T!==_)){const bn=T===_&&G.id===v;ie.setState(G,T,bn)}let mt=!1;G.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==oi.state.version||Fe.outputColorSpace!==De||O.isBatchedMesh&&Fe.batching===!1||!O.isBatchedMesh&&Fe.batching===!0||O.isBatchedMesh&&Fe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Fe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Fe.instancing===!1||!O.isInstancedMesh&&Fe.instancing===!0||O.isSkinnedMesh&&Fe.skinning===!1||!O.isSkinnedMesh&&Fe.skinning===!0||O.isInstancedMesh&&Fe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Fe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Fe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Fe.instancingMorph===!1&&O.morphTexture!==null||Fe.envMap!==Ie||G.fog===!0&&Fe.fog!==le||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==ie.numPlanes||Fe.numIntersection!==ie.numIntersection)||Fe.vertexAlphas!==Ve||Fe.vertexTangents!==$e||Fe.morphTargets!==Ue||Fe.morphNormals!==ot||Fe.morphColors!==St||Fe.toneMapping!==Et||Fe.morphTargetsCount!==pt)&&(mt=!0):(mt=!0,Fe.__version=G.version);let In=Fe.currentProgram;mt===!0&&(In=jr(G,F,O));let xs=!1,vn=!1,fr=!1;const Tt=In.getUniforms(),qn=Fe.uniforms;if(he.useProgram(In.program)&&(xs=!0,vn=!0,fr=!0),G.id!==v&&(v=G.id,vn=!0),xs||_!==T){he.buffers.depth.getReversed()?(ce.copy(T.projectionMatrix),Hp(ce),Vp(ce),Tt.setValue(P,"projectionMatrix",ce)):Tt.setValue(P,"projectionMatrix",T.projectionMatrix),Tt.setValue(P,"viewMatrix",T.matrixWorldInverse);const Ri=Tt.map.cameraPosition;Ri!==void 0&&Ri.setValue(P,He.setFromMatrixPosition(T.matrixWorld)),Ee.logarithmicDepthBuffer&&Tt.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&Tt.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),_!==T&&(_=T,vn=!0,fr=!0)}if(O.isSkinnedMesh){Tt.setOptional(P,O,"bindMatrix"),Tt.setOptional(P,O,"bindMatrixInverse");const bn=O.skeleton;bn&&(bn.boneTexture===null&&bn.computeBoneTexture(),Tt.setValue(P,"boneTexture",bn.boneTexture,A))}O.isBatchedMesh&&(Tt.setOptional(P,O,"batchingTexture"),Tt.setValue(P,"batchingTexture",O._matricesTexture,A),Tt.setOptional(P,O,"batchingIdTexture"),Tt.setValue(P,"batchingIdTexture",O._indirectTexture,A),Tt.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&Tt.setValue(P,"batchingColorTexture",O._colorsTexture,A));const dr=k.morphAttributes;if((dr.position!==void 0||dr.normal!==void 0||dr.color!==void 0)&&Ge.update(O,k,In),(vn||Fe.receiveShadow!==O.receiveShadow)&&(Fe.receiveShadow=O.receiveShadow,Tt.setValue(P,"receiveShadow",O.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(qn.envMap.value=Ie,qn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),G.isMeshStandardMaterial&&G.envMap===null&&F.environment!==null&&(qn.envMapIntensity.value=F.environmentIntensity),vn&&(Tt.setValue(P,"toneMappingExposure",M.toneMappingExposure),Fe.needsLights&&$d(qn,fr),le&&G.fog===!0&&de.refreshFogUniforms(qn,le),de.refreshMaterialUniforms(qn,G,W,se,p.state.transmissionRenderTarget[T.id]),qa.upload(P,vh(Fe),qn,A)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(qa.upload(P,vh(Fe),qn,A),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&Tt.setValue(P,"center",O.center),Tt.setValue(P,"modelViewMatrix",O.modelViewMatrix),Tt.setValue(P,"normalMatrix",O.normalMatrix),Tt.setValue(P,"modelMatrix",O.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){const bn=G.uniformsGroups;for(let Ri=0,Ci=bn.length;Ri<Ci;Ri++){const _h=bn[Ri];U.update(_h,In),U.bind(_h,In)}}return In}function $d(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function Zd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,F,k){ye.get(T.texture).__webglTexture=F,ye.get(T.depthTexture).__webglTexture=k;const G=ye.get(T);G.__hasExternalTextures=!0,G.__autoAllocateDepthBuffer=k===void 0,G.__autoAllocateDepthBuffer||ne.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){const k=ye.get(T);k.__webglFramebuffer=F,k.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,k=0){L=T,w=F,R=k;let G=!0,O=null,le=!1,ge=!1;if(T){const Ie=ye.get(T);if(Ie.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(P.FRAMEBUFFER,null),G=!1;else if(Ie.__webglFramebuffer===void 0)A.setupRenderTarget(T);else if(Ie.__hasExternalTextures)A.rebindTextures(T,ye.get(T.texture).__webglTexture,ye.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ue=T.depthTexture;if(Ie.__boundDepthTexture!==Ue){if(Ue!==null&&ye.has(Ue)&&(T.width!==Ue.image.width||T.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(T)}}const Ve=T.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(ge=!0);const $e=ye.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray($e[F])?O=$e[F][k]:O=$e[F],le=!0):T.samples>0&&A.useMultisampledRTT(T)===!1?O=ye.get(T).__webglMultisampledFramebuffer:Array.isArray($e)?O=$e[k]:O=$e,C.copy(T.viewport),B.copy(T.scissor),N=T.scissorTest}else C.copy(Ae).multiplyScalar(W).floor(),B.copy(Xe).multiplyScalar(W).floor(),N=dt;if(he.bindFramebuffer(P.FRAMEBUFFER,O)&&G&&he.drawBuffers(T,O),he.viewport(C),he.scissor(B),he.setScissorTest(N),le){const Ie=ye.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ie.__webglTexture,k)}else if(ge){const Ie=ye.get(T.texture),Ve=F||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ie.__webglTexture,k||0,Ve)}v=-1},this.readRenderTargetPixels=function(T,F,k,G,O,le,ge){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let De=ye.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ge!==void 0&&(De=De[ge]),De){he.bindFramebuffer(P.FRAMEBUFFER,De);try{const Ie=T.texture,Ve=Ie.format,$e=Ie.type;if(!Ee.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-G&&k>=0&&k<=T.height-O&&P.readPixels(F,k,G,O,Je.convert(Ve),Je.convert($e),le)}finally{const Ie=L!==null?ye.get(L).__webglFramebuffer:null;he.bindFramebuffer(P.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(T,F,k,G,O,le,ge){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let De=ye.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ge!==void 0&&(De=De[ge]),De){const Ie=T.texture,Ve=Ie.format,$e=Ie.type;if(!Ee.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-G&&k>=0&&k<=T.height-O){he.bindFramebuffer(P.FRAMEBUFFER,De);const Ue=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ue),P.bufferData(P.PIXEL_PACK_BUFFER,le.byteLength,P.STREAM_READ),P.readPixels(F,k,G,O,Je.convert(Ve),Je.convert($e),0);const ot=L!==null?ye.get(L).__webglFramebuffer:null;he.bindFramebuffer(P.FRAMEBUFFER,ot);const St=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Gp(P,St,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ue),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,le),P.deleteBuffer(Ue),P.deleteSync(St),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,k=0){T.isTexture!==!0&&(Cr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);const G=Math.pow(2,-k),O=Math.floor(T.image.width*G),le=Math.floor(T.image.height*G),ge=F!==null?F.x:0,De=F!==null?F.y:0;A.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,k,0,0,ge,De,O,le),he.unbindTexture()},this.copyTextureToTexture=function(T,F,k=null,G=null,O=0){T.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture function signature has changed."),G=arguments[0]||null,T=arguments[1],F=arguments[2],O=arguments[3]||0,k=null);let le,ge,De,Ie,Ve,$e,Ue,ot,St;const Et=T.isCompressedTexture?T.mipmaps[O]:T.image;k!==null?(le=k.max.x-k.min.x,ge=k.max.y-k.min.y,De=k.isBox3?k.max.z-k.min.z:1,Ie=k.min.x,Ve=k.min.y,$e=k.isBox3?k.min.z:0):(le=Et.width,ge=Et.height,De=Et.depth||1,Ie=0,Ve=0,$e=0),G!==null?(Ue=G.x,ot=G.y,St=G.z):(Ue=0,ot=0,St=0);const hn=Je.convert(F.format),pt=Je.convert(F.type);let Fe;F.isData3DTexture?(A.setTexture3D(F,0),Fe=P.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(A.setTexture2DArray(F,0),Fe=P.TEXTURE_2D_ARRAY):(A.setTexture2D(F,0),Fe=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);const oi=P.getParameter(P.UNPACK_ROW_LENGTH),mt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),In=P.getParameter(P.UNPACK_SKIP_PIXELS),xs=P.getParameter(P.UNPACK_SKIP_ROWS),vn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Et.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Et.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ie),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ve),P.pixelStorei(P.UNPACK_SKIP_IMAGES,$e);const fr=T.isDataArrayTexture||T.isData3DTexture,Tt=F.isDataArrayTexture||F.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const qn=ye.get(T),dr=ye.get(F),bn=ye.get(qn.__renderTarget),Ri=ye.get(dr.__renderTarget);he.bindFramebuffer(P.READ_FRAMEBUFFER,bn.__webglFramebuffer),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ri.__webglFramebuffer);for(let Ci=0;Ci<De;Ci++)fr&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.get(T).__webglTexture,O,$e+Ci),T.isDepthTexture?(Tt&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,ye.get(F).__webglTexture,O,St+Ci),P.blitFramebuffer(Ie,Ve,le,ge,Ue,ot,le,ge,P.DEPTH_BUFFER_BIT,P.NEAREST)):Tt?P.copyTexSubImage3D(Fe,O,Ue,ot,St+Ci,Ie,Ve,le,ge):P.copyTexSubImage2D(Fe,O,Ue,ot,St+Ci,Ie,Ve,le,ge);he.bindFramebuffer(P.READ_FRAMEBUFFER,null),he.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Tt?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(Fe,O,Ue,ot,St,le,ge,De,hn,pt,Et.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Fe,O,Ue,ot,St,le,ge,De,hn,Et.data):P.texSubImage3D(Fe,O,Ue,ot,St,le,ge,De,hn,pt,Et):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,O,Ue,ot,le,ge,hn,pt,Et.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,O,Ue,ot,Et.width,Et.height,hn,Et.data):P.texSubImage2D(P.TEXTURE_2D,O,Ue,ot,le,ge,hn,pt,Et);P.pixelStorei(P.UNPACK_ROW_LENGTH,oi),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,mt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,In),P.pixelStorei(P.UNPACK_SKIP_ROWS,xs),P.pixelStorei(P.UNPACK_SKIP_IMAGES,vn),O===0&&F.generateMipmaps&&P.generateMipmap(Fe),he.unbindTexture()},this.copyTextureToTexture3D=function(T,F,k=null,G=null,O=0){return T.isTexture!==!0&&(Cr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,G=arguments[1]||null,T=arguments[2],F=arguments[3],O=arguments[4]||0),Cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,k,G,O)},this.initRenderTarget=function(T){ye.get(T).__webglFramebuffer===void 0&&A.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?A.setTextureCube(T,0):T.isData3DTexture?A.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?A.setTexture2DArray(T,0):A.setTexture2D(T,0),he.unbindTexture()},this.resetState=function(){w=0,R=0,L=null,he.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}}class Oc{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Le(e),this.near=t,this.far=i}clone(){return new Oc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class eo extends It{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vn,this.environmentIntensity=1,this.environmentRotation=new Vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class jx extends Wt{constructor(e=null,t=1,i=1,s,r,a,o,l,c=cn,h=cn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vu extends At{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Is=new ht,xu=new ht,Ma=[],_u=new ms,Qx=new ht,_r=new it,Mr=new gs;class wn extends it{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vu(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Qx)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ms),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Is),_u.copy(e.boundingBox).applyMatrix4(Is),this.boundingBox.union(_u)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new gs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Is),Mr.copy(e.boundingSphere).applyMatrix4(Is),this.boundingSphere.union(Mr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(_r.geometry=this.geometry,_r.material=this.material,_r.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(i),e.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Is),xu.multiplyMatrices(i,Is),_r.matrixWorld=xu,_r.raycast(e,Ma);for(let a=0,o=Ma.length;a<o;a++){const l=Ma[a];l.instanceId=r,l.object=this,t.push(l)}Ma.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new vu(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new jx(new Float32Array(s*this.count),s,this.count,Rc,ei));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ed extends Ai{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Le(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const to=new D,no=new D,Mu=new ht,yr=new Dc,ya=new gs,tl=new D,yu=new D;class e_ extends It{constructor(e=new Ct,t=new ed){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)to.fromBufferAttribute(t,s-1),no.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=to.distanceTo(no);e.setAttribute("lineDistance",new ut(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ya.copy(i.boundingSphere),ya.applyMatrix4(s),ya.radius+=r,e.ray.intersectsSphere(ya)===!1)return;Mu.copy(s).invert(),yr.copy(e.ray).applyMatrix4(Mu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){const p=h.getX(x),y=h.getX(x+1),S=Sa(this,e,yr,l,p,y);S&&t.push(S)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(f),p=Sa(this,e,yr,l,x,m);p&&t.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=f,m=g-1;x<m;x+=c){const p=Sa(this,e,yr,l,x,x+1);p&&t.push(p)}if(this.isLineLoop){const x=Sa(this,e,yr,l,g-1,f);x&&t.push(x)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Sa(n,e,t,i,s,r){const a=n.geometry.attributes.position;if(to.fromBufferAttribute(a,s),no.fromBufferAttribute(a,r),t.distanceSqToSegment(to,no,tl,yu)>i)return;tl.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(tl);if(!(l<e.near||l>e.far))return{distance:l,point:yu.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const Su=new D,bu=new D;class t_ extends e_{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Su.fromBufferAttribute(t,s),bu.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Su.distanceTo(bu);e.setAttribute("lineDistance",new ut(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class n_ extends Ai{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Le(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Eu=new ht,uc=new Dc,ba=new gs,Ea=new D;class i_ extends It{constructor(e=new Ct,t=new n_){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ba.copy(i.boundingSphere),ba.applyMatrix4(s),ba.radius+=r,e.ray.intersectsSphere(ba)===!1)return;Eu.copy(s).invert(),uc.copy(e.ray).applyMatrix4(Eu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,x=f;g<x;g++){const m=c.getX(g);Ea.fromBufferAttribute(u,m),Tu(Ea,m,l,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,x=f;g<x;g++)Ea.fromBufferAttribute(u,g),Tu(Ea,g,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Tu(n,e,t,i,s,r,a){const o=uc.distanceSqToPoint(n);if(o<t){const l=new D;uc.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Yr extends Wt{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ri{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ee:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new D,s=[],r=[],a=[],o=new D,l=new ht;for(let f=0;f<=e;f++){const g=f/e;s[f]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Yt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(Yt(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Bc extends ri{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ee){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class s_ extends Bc{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function zc(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const Ta=new D,nl=new zc,il=new zc,sl=new zc;class r_ extends ri{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Ta.subVectors(s[0],s[1]).add(s[0]),c=Ta);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Ta.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ta),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),f),x=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),nl.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),il.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),sl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(nl.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),il.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),sl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(nl.calc(l),il.calc(l),sl.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function wu(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function a_(n,e){const t=1-n;return t*t*e}function o_(n,e){return 2*(1-n)*n*e}function l_(n,e){return n*n*e}function Ir(n,e,t,i){return a_(n,e)+o_(n,t)+l_(n,i)}function c_(n,e){const t=1-n;return t*t*t*e}function h_(n,e){const t=1-n;return 3*t*t*n*e}function u_(n,e){return 3*(1-n)*n*n*e}function f_(n,e){return n*n*n*e}function Ur(n,e,t,i,s){return c_(n,e)+h_(n,t)+u_(n,i)+f_(n,s)}class td extends ri{constructor(e=new ee,t=new ee,i=new ee,s=new ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new ee){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ur(e,s.x,r.x,a.x,o.x),Ur(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class d_ extends ri{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Ur(e,s.x,r.x,a.x,o.x),Ur(e,s.y,r.y,a.y,o.y),Ur(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class nd extends ri{constructor(e=new ee,t=new ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ee){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class p_ extends ri{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class id extends ri{constructor(e=new ee,t=new ee,i=new ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ee){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ir(e,s.x,r.x,a.x),Ir(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class m_ extends ri{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ir(e,s.x,r.x,a.x),Ir(e,s.y,r.y,a.y),Ir(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sd extends ri{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ee){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(wu(o,l.x,c.x,h.x,u.x),wu(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new ee().fromArray(s))}return this}}var fc=Object.freeze({__proto__:null,ArcCurve:s_,CatmullRomCurve3:r_,CubicBezierCurve:td,CubicBezierCurve3:d_,EllipseCurve:Bc,LineCurve:nd,LineCurve3:p_,QuadraticBezierCurve:id,QuadraticBezierCurve3:m_,SplineCurve:sd});class g_ extends ri{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fc[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new fc[s.type]().fromJSON(s))}return this}}class dc extends g_{constructor(e){super(),this.type="Path",this.currentPoint=new ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new nd(this.currentPoint.clone(),new ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new id(this.currentPoint.clone(),new ee(e,t),new ee(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new td(this.currentPoint.clone(),new ee(e,t),new ee(i,s),new ee(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new sd(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){const c=new Bc(e,t,i,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class kc extends Ct{constructor(e=[new ee(0,-.5),new ee(.5,0),new ee(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Yt(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,u=new D,d=new ee,f=new D,g=new D,x=new D;let m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=t;y++){const S=i+y*h*s,M=Math.sin(S),I=Math.cos(S);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*M,u.y=e[w].y,u.z=e[w].x*I,a.push(u.x,u.y,u.z),d.x=y/t,d.y=w/(e.length-1),o.push(d.x,d.y);const R=l[3*w+0]*M,L=l[3*w+1],v=l[3*w+0]*I;c.push(R,L,v)}}for(let y=0;y<t;y++)for(let S=0;S<e.length-1;S++){const M=S+y*e.length,I=M,w=M+e.length,R=M+e.length+1,L=M+1;r.push(I,w,L),r.push(R,L,w)}this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("uv",new ut(o,2)),this.setAttribute("normal",new ut(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new kc(e.points,e.segments,e.phiStart,e.phiLength)}}class Gc extends kc{constructor(e=1,t=1,i=4,s=8){const r=new dc;r.absarc(0,-t/2,e,Math.PI*1.5,0),r.absarc(0,t/2,e,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:e,length:t,capSegments:i,radialSegments:s}}static fromJSON(e){return new Gc(e.radius,e.length,e.capSegments,e.radialSegments)}}class Hc extends Ct{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new D,h=new ee;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const f=i+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ut(a,3)),this.setAttribute("normal",new ut(o,3)),this.setAttribute("uv",new ut(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hc(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Vc extends Ct{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],f=[];let g=0;const x=[],m=i/2;let p=0;y(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(f,2));function y(){const M=new D,I=new D;let w=0;const R=(t-e)/i;for(let L=0;L<=r;L++){const v=[],_=L/r,C=_*(t-e)+e;for(let B=0;B<=s;B++){const N=B/s,V=N*l+o,q=Math.sin(V),H=Math.cos(V);I.x=C*q,I.y=-_*i+m,I.z=C*H,u.push(I.x,I.y,I.z),M.set(q,R,H).normalize(),d.push(M.x,M.y,M.z),f.push(N,1-_),v.push(g++)}x.push(v)}for(let L=0;L<s;L++)for(let v=0;v<r;v++){const _=x[v][L],C=x[v+1][L],B=x[v+1][L+1],N=x[v][L+1];(e>0||v!==0)&&(h.push(_,C,N),w+=3),(t>0||v!==r-1)&&(h.push(C,B,N),w+=3)}c.addGroup(p,w,0),p+=w}function S(M){const I=g,w=new ee,R=new D;let L=0;const v=M===!0?e:t,_=M===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,m*_,0),d.push(0,_,0),f.push(.5,.5),g++;const C=g;for(let B=0;B<=s;B++){const V=B/s*l+o,q=Math.cos(V),H=Math.sin(V);R.x=v*H,R.y=m*_,R.z=v*q,u.push(R.x,R.y,R.z),d.push(0,_,0),w.x=q*.5+.5,w.y=H*.5*_+.5,f.push(w.x,w.y),g++}for(let B=0;B<s;B++){const N=I+B,V=C+B;M===!0?h.push(V,V+1,N):h.push(V+1,V,N),L+=3}c.addGroup(p,L,M===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vc(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Wc extends Vc{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Wc(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Xc extends Ct{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new ut(r,3)),this.setAttribute("normal",new ut(r.slice(),3)),this.setAttribute("uv",new ut(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const S=new D,M=new D,I=new D;for(let w=0;w<t.length;w+=3)f(t[w+0],S),f(t[w+1],M),f(t[w+2],I),l(S,M,I,y)}function l(y,S,M,I){const w=I+1,R=[];for(let L=0;L<=w;L++){R[L]=[];const v=y.clone().lerp(M,L/w),_=S.clone().lerp(M,L/w),C=w-L;for(let B=0;B<=C;B++)B===0&&L===w?R[L][B]=v:R[L][B]=v.clone().lerp(_,B/C)}for(let L=0;L<w;L++)for(let v=0;v<2*(w-L)-1;v++){const _=Math.floor(v/2);v%2===0?(d(R[L][_+1]),d(R[L+1][_]),d(R[L][_])):(d(R[L][_+1]),d(R[L+1][_+1]),d(R[L+1][_]))}}function c(y){const S=new D;for(let M=0;M<r.length;M+=3)S.x=r[M+0],S.y=r[M+1],S.z=r[M+2],S.normalize().multiplyScalar(y),r[M+0]=S.x,r[M+1]=S.y,r[M+2]=S.z}function h(){const y=new D;for(let S=0;S<r.length;S+=3){y.x=r[S+0],y.y=r[S+1],y.z=r[S+2];const M=m(y)/2/Math.PI+.5,I=p(y)/Math.PI+.5;a.push(M,1-I)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){const S=a[y+0],M=a[y+2],I=a[y+4],w=Math.max(S,M,I),R=Math.min(S,M,I);w>.9&&R<.1&&(S<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),I<.2&&(a[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,S){const M=y*3;S.x=e[M+0],S.y=e[M+1],S.z=e[M+2]}function g(){const y=new D,S=new D,M=new D,I=new D,w=new ee,R=new ee,L=new ee;for(let v=0,_=0;v<r.length;v+=9,_+=6){y.set(r[v+0],r[v+1],r[v+2]),S.set(r[v+3],r[v+4],r[v+5]),M.set(r[v+6],r[v+7],r[v+8]),w.set(a[_+0],a[_+1]),R.set(a[_+2],a[_+3]),L.set(a[_+4],a[_+5]),I.copy(y).add(S).add(M).divideScalar(3);const C=m(I);x(w,_+0,y,C),x(R,_+2,S,C),x(L,_+4,M,C)}}function x(y,S,M,I){I<0&&y.x===1&&(a[S]=y.x-1),M.x===0&&M.z===0&&(a[S]=I/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xc(e.vertices,e.indices,e.radius,e.details)}}class pc extends dc{constructor(e){super(e),this.uuid=lr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new dc().fromJSON(s))}return this}}const v_={triangulate:function(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=rd(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,f;if(i&&(r=S_(n,e,r,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let g=t;g<s;g+=t)u=n[g],d=n[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);f=Math.max(c-o,h-l),f=f!==0?32767/f:0}return Br(r,a,t,o,l,f,0),a}};function rd(n,e,t,i,s){let r,a;if(s===I_(n,e,t,i)>0)for(r=e;r<t;r+=i)a=Au(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=Au(r,n[r],n[r+1],a);return a&&po(a,a.next)&&(kr(a),a=a.next),a}function ps(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(po(t,t.next)||Rt(t.prev,t,t.next)===0)){if(kr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Br(n,e,t,i,s,r,a){if(!n)return;!a&&r&&A_(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?__(n,i,s,r):x_(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),kr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=M_(ps(n),e,t),Br(n,e,t,i,s,r,2)):a===2&&y_(n,e,t,i,s,r):Br(ps(n),e,t,i,s,r,1);break}}}function x_(n){const e=n.prev,t=n,i=n.next;if(Rt(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,f=o>l?o>c?o:c:l>c?l:c;let g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&qs(s,o,r,l,a,c,g.x,g.y)&&Rt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function __(n,e,t,i){const s=n.prev,r=n,a=n.next;if(Rt(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,p=mc(f,g,e,t,i),y=mc(x,m,e,t,i);let S=n.prevZ,M=n.nextZ;for(;S&&S.z>=p&&M&&M.z<=y;){if(S.x>=f&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&qs(o,h,l,u,c,d,S.x,S.y)&&Rt(S.prev,S,S.next)>=0||(S=S.prevZ,M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&qs(o,h,l,u,c,d,M.x,M.y)&&Rt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;S&&S.z>=p;){if(S.x>=f&&S.x<=x&&S.y>=g&&S.y<=m&&S!==s&&S!==a&&qs(o,h,l,u,c,d,S.x,S.y)&&Rt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;M&&M.z<=y;){if(M.x>=f&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&qs(o,h,l,u,c,d,M.x,M.y)&&Rt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function M_(n,e,t){let i=n;do{const s=i.prev,r=i.next.next;!po(s,r)&&ad(s,i,i.next,r)&&zr(s,r)&&zr(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),kr(i),kr(i.next),i=n=r),i=i.next}while(i!==n);return ps(i)}function y_(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&P_(a,o)){let l=od(a,o);a=ps(a,a.next),l=ps(l,l.next),Br(a,e,t,i,s,r,0),Br(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function S_(n,e,t,i){const s=[];let r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=rd(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(C_(c));for(s.sort(b_),r=0;r<s.length;r++)t=E_(s[r],t);return t}function b_(n,e){return n.x-e.x}function E_(n,e){const t=T_(n,e);if(!t)return e;const i=od(t,n);return ps(i,i.next),ps(t,t.next)}function T_(n,e){let t=e,i=-1/0,s;const r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&qs(a<c?r:i,a,l,c,a<c?i:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),zr(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&w_(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function w_(n,e){return Rt(n.prev,n,e.prev)<0&&Rt(e.next,n,n.next)<0}function A_(n,e,t,i){let s=n;do s.z===0&&(s.z=mc(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,R_(s)}function R_(n){let e,t,i,s,r,a,o,l,c=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(a>1);return n}function mc(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function C_(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function qs(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function P_(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!L_(n,e)&&(zr(n,e)&&zr(e,n)&&D_(n,e)&&(Rt(n.prev,n,e.prev)||Rt(n,e.prev,e))||po(n,e)&&Rt(n.prev,n,n.next)>0&&Rt(e.prev,e,e.next)>0)}function Rt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function po(n,e){return n.x===e.x&&n.y===e.y}function ad(n,e,t,i){const s=Aa(Rt(n,e,t)),r=Aa(Rt(n,e,i)),a=Aa(Rt(t,i,n)),o=Aa(Rt(t,i,e));return!!(s!==r&&a!==o||s===0&&wa(n,t,e)||r===0&&wa(n,i,e)||a===0&&wa(t,n,i)||o===0&&wa(t,e,i))}function wa(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Aa(n){return n>0?1:n<0?-1:0}function L_(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&ad(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function zr(n,e){return Rt(n.prev,n,n.next)<0?Rt(n,e,n.next)>=0&&Rt(n,n.prev,e)>=0:Rt(n,e,n.prev)<0||Rt(n,n.next,e)<0}function D_(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function od(n,e){const t=new gc(n.i,n.x,n.y),i=new gc(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Au(n,e,t,i){const s=new gc(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function kr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function gc(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function I_(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class Nr{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return Nr.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];Ru(e),Cu(i,e);let a=e.length;t.forEach(Ru);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Cu(i,t[l]);const o=v_.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Ru(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Cu(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class io extends Ct{constructor(e=new pc([new ee(.5,.5),new ee(-.5,.5),new ee(-.5,-.5),new ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new ut(s,3)),this.setAttribute("uv",new ut(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:U_;let S,M=!1,I,w,R,L;p&&(S=p.getSpacedPoints(h),M=!0,d=!1,I=p.computeFrenetFrames(h,!1),w=new D,R=new D,L=new D),d||(m=0,f=0,g=0,x=0);const v=o.extractPoints(c);let _=v.shape;const C=v.holes;if(!Nr.isClockWise(_)){_=_.reverse();for(let j=0,ae=C.length;j<ae;j++){const P=C[j];Nr.isClockWise(P)&&(C[j]=P.reverse())}}const N=Nr.triangulateShape(_,C),V=_;for(let j=0,ae=C.length;j<ae;j++){const P=C[j];_=_.concat(P)}function q(j,ae,P){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ae,P)}const H=_.length,se=N.length;function W(j,ae,P){let Ne,ne,Ee;const he=j.x-ae.x,Be=j.y-ae.y,ye=P.x-j.x,A=P.y-j.y,b=he*he+Be*Be,z=he*A-Be*ye;if(Math.abs(z)>Number.EPSILON){const Y=Math.sqrt(b),Q=Math.sqrt(ye*ye+A*A),$=ae.x-Be/Y,Pe=ae.y+he/Y,de=P.x-A/Q,Se=P.y+ye/Q,nt=((de-$)*A-(Se-Pe)*ye)/(he*A-Be*ye);Ne=$+he*nt-j.x,ne=Pe+Be*nt-j.y;const ie=Ne*Ne+ne*ne;if(ie<=2)return new ee(Ne,ne);Ee=Math.sqrt(ie/2)}else{let Y=!1;he>Number.EPSILON?ye>Number.EPSILON&&(Y=!0):he<-Number.EPSILON?ye<-Number.EPSILON&&(Y=!0):Math.sign(Be)===Math.sign(A)&&(Y=!0),Y?(Ne=-Be,ne=he,Ee=Math.sqrt(b)):(Ne=he,ne=Be,Ee=Math.sqrt(b/2))}return new ee(Ne/Ee,ne/Ee)}const ue=[];for(let j=0,ae=V.length,P=ae-1,Ne=j+1;j<ae;j++,P++,Ne++)P===ae&&(P=0),Ne===ae&&(Ne=0),ue[j]=W(V[j],V[P],V[Ne]);const xe=[];let Ae,Xe=ue.concat();for(let j=0,ae=C.length;j<ae;j++){const P=C[j];Ae=[];for(let Ne=0,ne=P.length,Ee=ne-1,he=Ne+1;Ne<ne;Ne++,Ee++,he++)Ee===ne&&(Ee=0),he===ne&&(he=0),Ae[Ne]=W(P[Ne],P[Ee],P[he]);xe.push(Ae),Xe=Xe.concat(Ae)}for(let j=0;j<m;j++){const ae=j/m,P=f*Math.cos(ae*Math.PI/2),Ne=g*Math.sin(ae*Math.PI/2)+x;for(let ne=0,Ee=V.length;ne<Ee;ne++){const he=q(V[ne],ue[ne],Ne);ce(he.x,he.y,-P)}for(let ne=0,Ee=C.length;ne<Ee;ne++){const he=C[ne];Ae=xe[ne];for(let Be=0,ye=he.length;Be<ye;Be++){const A=q(he[Be],Ae[Be],Ne);ce(A.x,A.y,-P)}}}const dt=g+x;for(let j=0;j<H;j++){const ae=d?q(_[j],Xe[j],dt):_[j];M?(R.copy(I.normals[0]).multiplyScalar(ae.x),w.copy(I.binormals[0]).multiplyScalar(ae.y),L.copy(S[0]).add(R).add(w),ce(L.x,L.y,L.z)):ce(ae.x,ae.y,0)}for(let j=1;j<=h;j++)for(let ae=0;ae<H;ae++){const P=d?q(_[ae],Xe[ae],dt):_[ae];M?(R.copy(I.normals[j]).multiplyScalar(P.x),w.copy(I.binormals[j]).multiplyScalar(P.y),L.copy(S[j]).add(R).add(w),ce(L.x,L.y,L.z)):ce(P.x,P.y,u/h*j)}for(let j=m-1;j>=0;j--){const ae=j/m,P=f*Math.cos(ae*Math.PI/2),Ne=g*Math.sin(ae*Math.PI/2)+x;for(let ne=0,Ee=V.length;ne<Ee;ne++){const he=q(V[ne],ue[ne],Ne);ce(he.x,he.y,u+P)}for(let ne=0,Ee=C.length;ne<Ee;ne++){const he=C[ne];Ae=xe[ne];for(let Be=0,ye=he.length;Be<ye;Be++){const A=q(he[Be],Ae[Be],Ne);M?ce(A.x,A.y+S[h-1].y,S[h-1].x+P):ce(A.x,A.y,u+P)}}}Z(),oe();function Z(){const j=s.length/3;if(d){let ae=0,P=H*ae;for(let Ne=0;Ne<se;Ne++){const ne=N[Ne];Oe(ne[2]+P,ne[1]+P,ne[0]+P)}ae=h+m*2,P=H*ae;for(let Ne=0;Ne<se;Ne++){const ne=N[Ne];Oe(ne[0]+P,ne[1]+P,ne[2]+P)}}else{for(let ae=0;ae<se;ae++){const P=N[ae];Oe(P[2],P[1],P[0])}for(let ae=0;ae<se;ae++){const P=N[ae];Oe(P[0]+H*h,P[1]+H*h,P[2]+H*h)}}i.addGroup(j,s.length/3-j,0)}function oe(){const j=s.length/3;let ae=0;Ce(V,ae),ae+=V.length;for(let P=0,Ne=C.length;P<Ne;P++){const ne=C[P];Ce(ne,ae),ae+=ne.length}i.addGroup(j,s.length/3-j,1)}function Ce(j,ae){let P=j.length;for(;--P>=0;){const Ne=P;let ne=P-1;ne<0&&(ne=j.length-1);for(let Ee=0,he=h+m*2;Ee<he;Ee++){const Be=H*Ee,ye=H*(Ee+1),A=ae+Ne+Be,b=ae+ne+Be,z=ae+ne+ye,Y=ae+Ne+ye;He(A,b,z,Y)}}}function ce(j,ae,P){l.push(j),l.push(ae),l.push(P)}function Oe(j,ae,P){ke(j),ke(ae),ke(P);const Ne=s.length/3,ne=y.generateTopUV(i,s,Ne-3,Ne-2,Ne-1);rt(ne[0]),rt(ne[1]),rt(ne[2])}function He(j,ae,P,Ne){ke(j),ke(ae),ke(Ne),ke(ae),ke(P),ke(Ne);const ne=s.length/3,Ee=y.generateSideWallUV(i,s,ne-6,ne-3,ne-2,ne-1);rt(Ee[0]),rt(Ee[1]),rt(Ee[3]),rt(Ee[1]),rt(Ee[2]),rt(Ee[3])}function ke(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function rt(j){r.push(j.x),r.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return N_(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new fc[s.type]().fromJSON(s)),new io(i,e.options)}}const U_={generateTopUV:function(n,e,t,i,s){const r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new ee(r,a),new ee(o,l),new ee(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],f=e[s*3+1],g=e[s*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ee(a,1-l),new ee(c,1-u),new ee(d,1-g),new ee(x,1-p)]:[new ee(o,1-l),new ee(h,1-u),new ee(f,1-g),new ee(m,1-p)]}};function N_(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class qc extends Xc{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new qc(e.radius,e.detail)}}class Yc extends Ct{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=e;const d=(t-e)/s,f=new D,g=new ee;for(let x=0;x<=s;x++){for(let m=0;m<=i;m++){const p=r+m/i*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let x=0;x<s;x++){const m=x*(i+1);for(let p=0;p<i;p++){const y=p+m,S=y,M=y+i+1,I=y+i+2,w=y+1;o.push(S,M,w),o.push(M,I,w)}}this.setIndex(o),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Yc(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class $r extends Ct{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new D,d=new D,f=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){const y=[],S=p/i;let M=0;p===0&&a===0?M=.5/t:p===i&&l===Math.PI&&(M=-.5/t);for(let I=0;I<=t;I++){const w=I/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+S*o),u.y=e*Math.cos(a+S*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+S*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(w+M,1-S),y.push(c++)}h.push(y)}for(let p=0;p<i;p++)for(let y=0;y<t;y++){const S=h[p][y+1],M=h[p][y],I=h[p+1][y],w=h[p+1][y+1];(p!==0||a>0)&&f.push(S,M,w),(p!==i-1||l<Math.PI)&&f.push(M,I,w)}this.setIndex(f),this.setAttribute("position",new ut(g,3)),this.setAttribute("normal",new ut(x,3)),this.setAttribute("uv",new ut(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $r(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class $c extends Ct{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new D,u=new D,d=new D;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const x=g/s*r,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(x),u.y=(e+t*Math.cos(m))*Math.sin(x),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const x=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,y=(s+1)*f+g;a.push(x,m,y),a.push(m,p,y)}this.setIndex(a),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(l,3)),this.setAttribute("uv",new ut(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $c(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Bn extends Ai{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ff,this.normalScale=new ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class ld extends It{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class F_ extends ld{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const rl=new ht,Pu=new D,Lu=new D;class O_{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ee(512,512),this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uc,this._frameExtents=new ee(1,1),this._viewportCount=1,this._viewports=[new wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Pu.setFromMatrixPosition(e.matrixWorld),t.position.copy(Pu),Lu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lu),t.updateMatrixWorld(),rl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(rl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class B_ extends O_{constructor(){super(new Zf(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class z_ extends ld{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(It.DEFAULT_UP),this.updateMatrix(),this.target=new It,this.shadow=new B_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Ke{constructor(e){this.value=e}clone(){return new Ke(this.value.clone===void 0?this.value:this.value.clone())}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ar}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ar);const je=9,k_={lateralAccel:75,lateralMaxSpeed:15,lateralSpeedScale:.5,lateralDrag:7,reverseBoost:2,inputRamp:12,dragSensitivity:24,dragStiffness:200,dragDamping:27,dragMaxSpeedMult:1.7,maxBank:30,bankResponse:10,maxYaw:7,hoverAmp:.05,hoverFreq:3.1,startSpeed:38,maxSpeed:82,sectorSpeedStep:5,boostMult:1.45,overdriveRealMult:1.1,boostTime:2.5,camHeight:3.1,camDistance:7.2,camFollowX:.55,lookFollowX:.75,camLead:.1,camStiffness:6,lookHeight:.9,lookAhead:16,camRoll:.28,fovBase:62,fovSpeed:8,fovBoost:16,fovPortraitAdd:14,portraitPullback:3.2,shakeAmount:.35,rollEnabled:!0,twistBeats:4,bankAngle:35,flipOnDrop:!0,corkscrews:!0,hazardsInTwists:!1,camRollStiffness:5,camRollLead:6,chainWindow:4,maxMult:8,fluxPerGraze:.2,freeOverdrive:!1,shardPoints:25,shardChainSeconds:1.5,distancePoints:.5,shardFlux:.04,barrierPoints:400,reduceFlashing:!1,audioOffsetMs:0,visibilitySeconds:2.6,patternGapSeconds:.45,grazeDistance:1.6,glanceDepth:.6,sliderSpeed:1.4,invincible:!1,huntOverdrive:!0,huntPoints:250,huntExtend:.35,overdriveGrace:.3,precisionGraze:!0,razorDistance:.35,closeDistance:.8,razorSlowmo:.12,edgeRide:!0,edgeRideDelay:.12,edgeRideFlux:.12,edgeRideSpeed:1.06,chainHeat:!0,curves:1,hills:1,tunnels:!0,tunnelChance:.5,tunnelBars:6,tunnelRideFlux:2,tunnelRideChainSeconds:1.5},cd="p25.tuning.v1";function G_(){const n={...k_};try{const e=localStorage.getItem(cd);if(e){const t=JSON.parse(e);for(const i of Object.keys(n))typeof t[i]==typeof n[i]&&(n[i]=t[i])}}catch{}return n}function f1(n){try{localStorage.setItem(cd,JSON.stringify(n))}catch{}}function Zc(n){return n.overdriveRealMult}function vc(n,e){return Math.min(n.maxSpeed,n.startSpeed+n.sectorSpeedStep*Math.max(0,e))}const hd="p25.settings.v1",Gr={left:"a",right:"d",overdrive:" ",pause:"p"},Du={musicVolume:.8,effectsVolume:.8,screenShake:!0,keys:{...Gr},reduceFlashing:!1,quality:"auto",sensitivity:1,audioOffsetMs:0};function H_(){try{const n=localStorage.getItem(hd);if(n){const e=JSON.parse(n);return{...Du,...e,keys:{...Gr,...e.keys??{}}}}}catch{}return{...Du,keys:{...Gr}}}function V_(n){try{localStorage.setItem(hd,JSON.stringify(n))}catch{}}const al=.2,W_=220,X_=14,q_=300;class Iu{constructor(e,t={}){E(this,"axis",0);E(this,"boostHeld",!1);E(this,"bindings",{...Gr});E(this,"keyL",!1);E(this,"keyR",!1);E(this,"keyBoost",!1);E(this,"keyAxis",0);E(this,"padBoost",!1);E(this,"padPause",!1);E(this,"dragAccum",0);E(this,"pointers",new Map);E(this,"steerPointer",null);E(this,"listeners",{});E(this,"boostLatch",!1);E(this,"downAt",new Map);E(this,"lastTapUp",-1/0);E(this,"opts");this.surface=e,this.opts={pointer:!0,extraKeys:!0,metaKeys:!0,gamepad:0,...t},addEventListener("keydown",i=>this.onKey(i,!0)),addEventListener("keyup",i=>this.onKey(i,!1)),addEventListener("blur",()=>{this.keyL=this.keyR=this.keyBoost=!1,this.refresh()}),e.addEventListener("pointerdown",i=>this.onDown(i)),e.addEventListener("pointermove",i=>this.onMove(i)),e.addEventListener("pointerup",i=>this.onUp(i)),e.addEventListener("pointercancel",i=>this.onUp(i)),e.addEventListener("contextmenu",i=>i.preventDefault())}on(e,t){this.listeners[e]=t}pressBoost(){this.boostLatch=!0}consumeBoost(){const e=this.boostLatch;return this.boostLatch=!1,e}consumeDrag(){const e=this.dragAccum;return this.dragAccum=0,e}get hasGamepad(){return this.pad()!==null}poll(){var i,s,r,a,o,l;const e=this.pad();let t=0;if(e){const c=e.axes[0]??0;t=Math.abs(c)>al?(c-Math.sign(c)*al)/(1-al):0,(i=e.buttons[14])!=null&&i.pressed&&(t=-1),(s=e.buttons[15])!=null&&s.pressed&&(t=1);const h=!!((r=e.buttons[0])!=null&&r.pressed||(a=e.buttons[7])!=null&&a.pressed||(o=e.buttons[5])!=null&&o.pressed);h&&!this.padBoost&&(this.boostLatch=!0,this.emit("gesture")),this.padBoost=h;const u=!!((l=e.buttons[9])!=null&&l.pressed);u&&!this.padPause&&this.emit("pause"),this.padPause=u}this.axis=this.keyAxis!==0?this.keyAxis:t,this.boostHeld=this.keyBoost||this.padBoost}pad(){return this.opts.gamepad===null||!navigator.getGamepads?null:Array.from(navigator.getGamepads()).filter(t=>!!t&&t.connected)[this.opts.gamepad]??null}emit(e){var t,i;(i=(t=this.listeners)[e])==null||i.call(t)}onKey(e,t){if(e.target instanceof HTMLInputElement)return;const i=e.key.toLowerCase(),s=this.bindings,r=this.opts.extraKeys,a=this.opts.metaKeys;if(i===s.left||r&&i==="arrowleft")this.keyL=t;else if(i===s.right||r&&i==="arrowright")this.keyR=t;else if(i===s.overdrive||r&&(i==="shift"||i==="arrowup"))t&&!e.repeat&&(this.boostLatch=!0),this.keyBoost=t;else if(t&&!e.repeat&&(i===s.pause||r&&i==="escape"))this.emit("pause");else if(a&&t&&!e.repeat&&i==="r")this.emit("restart");else if(a&&t&&!e.repeat&&i==="m")this.emit("mute");else if(a&&t&&!e.repeat&&i==="h")this.emit("panel");else if(a&&t&&!e.repeat&&i==="f")this.emit("flip");else return;e.preventDefault(),t&&this.emit("gesture"),this.refresh()}onDown(e){if(this.emit("gesture"),this.emit("tap"),!this.opts.pointer)return;this.pointers.set(e.pointerId,e.clientX);try{this.surface.setPointerCapture(e.pointerId)}catch{}this.steerPointer===null&&(this.steerPointer=e.pointerId);const t=performance.now();t-this.lastTapUp<q_&&(this.boostLatch=!0,this.lastTapUp=-1/0),this.downAt.set(e.pointerId,{t,x:e.clientX,y:e.clientY,moved:!1}),this.refresh()}onMove(e){const t=this.pointers.get(e.pointerId);if(t===void 0)return;this.pointers.set(e.pointerId,e.clientX);const i=this.downAt.get(e.pointerId);i&&!i.moved&&Math.hypot(e.clientX-i.x,e.clientY-i.y)>X_&&(i.moved=!0),e.pointerId===this.steerPointer&&(this.dragAccum+=(e.clientX-t)/Math.max(1,this.surface.clientWidth))}onUp(e){this.pointers.delete(e.pointerId);const t=this.downAt.get(e.pointerId);if(this.downAt.delete(e.pointerId),t&&e.type==="pointerup"&&!t.moved&&performance.now()-t.t<W_&&(this.lastTapUp=performance.now()),e.pointerId===this.steerPointer){const i=this.pointers.keys().next();this.steerPointer=i.done?null:i.value}this.refresh()}refresh(){this.keyAxis=(this.keyR?1:0)-(this.keyL?1:0),this.axis=this.keyAxis,this.boostHeld=this.keyBoost}}function so(n,e=!1){const t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Ct;let c=0;for(let h=0;h<n.length;++h){const u=n[h];let d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(t){let h=0;const u=[];for(let d=0;d<n.length;++d){const f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Uu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let x=0;x<a[h].length;++x)f.push(a[h][x][d]);const g=Uu(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Uu(n){let e,t,i,s=-1,r=0;for(let c=0;c<n.length;++c){const h=n[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new At(a,t,i);let l=0;for(let c=0;c<n.length;++c){const h=n[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){const x=h.getComponent(d,g);o.setComponent(d+u,g,x)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}const bt={hazard:16730670,reward:16767370,accent:4190944,graphite:1316379,graphiteLight:2764599,titanium:10134189,fog:1192765},xc=[4190944,5809919,4190944,10257663].map(n=>new Le(n));function ct(n,e){return new Le(n).multiplyScalar(e)}const Us=Math.PI/180,Y_=new Le(16765562),$_=new Le,Ns=(n,e,t)=>Math.max(e,Math.min(t,n));class Kc{constructor(e=!1){E(this,"halfW",1.15);E(this,"halfL",1.6);E(this,"x",0);E(this,"prevX",0);E(this,"vx",0);E(this,"bank",0);E(this,"yaw",0);E(this,"scraping",!1);E(this,"mode","keys");E(this,"edgeHold",0);E(this,"riding",0);E(this,"rideStarted",!1);E(this,"rideVis",0);E(this,"rideSide",1);E(this,"heat",0);E(this,"axis",0);E(this,"target",0);E(this,"mesh");E(this,"shadow");E(this,"glow");E(this,"flames",[]);E(this,"nozzles",[]);E(this,"frame",new Cn);E(this,"mats");E(this,"engineColor",new Le(bt.accent));const t=Z_(this.flames,this.nozzles);this.mesh=t.group,this.mats=t.mats,e&&K_(this.mesh),this.shadow=Nu("rgba(0,0,0,0.75)",3.4,4.6,!1),this.glow=Nu("rgba(255,255,255,1)",3.2,5.2,!0),this.glow.material.color=ct(bt.accent,.12),this.frame.add(this.mesh,this.shadow,this.glow)}applySkin(e){const t=this.mats;t.titanium.color.setHex(e.body),t.titanium.metalness=e.metalness,t.titanium.roughness=e.roughness,t.trim.color.copy(ct(e.trim,1.1)),t.engine.color.copy(ct(e.engine,2.2)),t.flame.color.copy(ct(e.engine,1.6)),this.glow.material.color.copy(ct(e.engine,.12)),this.engineColor.setHex(e.engine),this.heat=0}setTranslucent(e){for(const t of this.mats.all)t.transparent!==e&&(t.transparent=e,t.needsUpdate=!0)}setOpacity(e){for(const t of this.mats.all)t.opacity=e;this.shadow.material.opacity=.8*e,this.glow.material.opacity=e;for(const t of this.flames)t.material.opacity=.55*e}reset(){this.x=this.prevX=this.vx=this.bank=this.yaw=this.axis=this.target=0,this.mode="keys",this.edgeHold=this.riding=this.rideVis=this.heat=0,this.rideStarted=!1,this.frame.visible=!0,this.mesh.rotation.order="XYZ",this.glow.visible=!0,this.shadow.scale.setScalar(1),this.mats.engine.color.copy(this.engineColor).multiplyScalar(2.2)}step(e,t,i,s,r=1){this.prevX=this.x;const a=je-this.halfW,o=t.consumeDrag();o!==0&&(this.mode!=="drag"&&(this.target=this.x),this.mode="drag",this.target=Ns(this.target+o*i.dragSensitivity*r,-a,a)),t.axis!==0&&(this.mode="keys");const l=i.lateralMaxSpeed*Math.pow(Math.max(1,s),i.lateralSpeedScale);let c=0;this.mode==="keys"?(this.axis+=(t.axis-this.axis)*Math.min(1,i.inputRamp*e),t.axis!==0?(c=this.axis*i.lateralAccel*r,this.vx!==0&&Math.sign(c)!==Math.sign(this.vx)&&(c*=i.reverseBoost)):c=-this.vx*i.lateralDrag,this.target=this.x):(this.axis=0,c=(this.target-this.x)*i.dragStiffness-this.vx*i.dragDamping,c=Ns(c,-i.lateralAccel*3,i.lateralAccel*3));const h=this.mode==="drag"?l*i.dragMaxSpeedMult:l;this.vx=Ns(this.vx+c*e,-h,h),this.x+=this.vx*e,this.scraping=!1,Math.abs(this.x)>a&&(this.x=Math.sign(this.x)*a,Math.sign(this.vx)===Math.sign(this.x)&&(this.vx*=-.2),this.scraping=!0);const u=Math.sign(this.x)||1,d=Math.abs(this.x)>=a-.05,f=this.mode==="keys"?t.axis!==0&&Math.sign(t.axis)===u:Math.abs(this.target)>=a-.05&&Math.sign(this.target)===u;this.rideStarted=!1,i.edgeRide&&d&&f?(this.edgeHold+=e,this.edgeHold>=i.edgeRideDelay&&(this.riding||(this.rideStarted=!0),this.riding=u,this.rideSide=u,this.x=u*a,this.vx=0,this.scraping=!1)):(this.edgeHold=0,this.riding=0),this.updateLean(e,i)}updateLean(e,t){const i=Ns(this.vx/t.lateralMaxSpeed,-1,1),s=Math.min(1,t.bankResponse*e);this.bank+=(-i*t.maxBank*Us-this.bank)*s,this.yaw+=(-i*t.maxYaw*Us-this.yaw)*s,this.rideVis+=((this.riding?1:0)-this.rideVis)*Math.min(1,e*10)}setHeat(e){if(Math.abs(e-this.heat)<.01)return;this.heat=e;const t=$_.copy(this.engineColor).lerp(Y_,e*.6);this.mats.engine.color.copy(t).multiplyScalar(2.2+e*2.2),this.mats.flame.color.copy(t).multiplyScalar(1.6+e*1.4)}get rideAmount(){return this.rideVis}cruise(e,t,i){this.prevX=this.x;const s=Math.sin(t*.45)*1.8;this.vx=(s-this.x)/Math.max(e,1e-4),this.x=s;const r=Ns(this.vx/i.lateralMaxSpeed,-1,1),a=Math.min(1,i.bankResponse*e);this.bank+=(-r*i.maxBank*Us*2.5-this.bank)*a,this.yaw+=(-r*i.maxYaw*Us*2.5-this.yaw)*a}follow(e,t,i,s){this.prevX=this.x,this.x=t,this.vx=i;const r=Ns(i/s.lateralMaxSpeed,-1,1),a=Math.min(1,s.bankResponse*e);this.bank+=(-r*s.maxBank*Us-this.bank)*a,this.yaw+=(-r*s.maxYaw*Us-this.yaw)*a}pushOut(e){this.x=e,this.vx=-this.vx*.35,this.mode==="drag"&&(this.target=e)}crashPose(e,t,i,s,r){this.frame.position.set(0,0,e),this.frame.rotation.z=t,this.mesh.position.copy(i),this.mesh.rotation.set(s.x,s.y,s.z,"YXZ"),this.shadow.position.set(i.x,.02,i.z-.2),this.shadow.scale.setScalar(Math.max(.3,1-(i.y-.42)*.12)),this.glow.visible=!1;for(const a of this.flames)a.scale.set(r,r,Math.max(.01,r*(.6+Math.random()*.8)));this.mats.engine.color.copy(this.engineColor).multiplyScalar(.15+2.05*r)}render(e,t,i,s,r,a){const o=this.prevX+(this.x-this.prevX)*e;this.frame.position.set(0,0,t),this.frame.rotation.z=a;const l=this.rideVis,c=this.rideSide*.35*l;this.mesh.position.set(o+c,.62+.55*l+Math.sin(i*s.hoverFreq)*s.hoverAmp,0),this.mesh.rotation.set(0,this.yaw,this.bank-this.rideSide*.75*l),this.shadow.position.set(o,.02,-.2),this.glow.position.set(o,.03,.2);const h=1+r*1.8+Math.sin(i*47)*.08;for(const u of this.flames)u.scale.set(1+r*.3,1+r*.3,h)}get renderX(){return this.mesh.position.x}}function Z_(n,e){const t=new Cn,i=new Bn({color:bt.titanium,roughness:.36,metalness:.75,envMapIntensity:.8,flatShading:!0}),s=new Bn({color:1711653,roughness:.5,metalness:.6}),r=new Bn({color:659478,roughness:.06,metalness:1}),a=new Ht({color:ct(15660287,1.1)}),o=new Ht({color:ct(bt.accent,2.2)}),l=new pc;l.moveTo(0,2.2),l.lineTo(.5,.75),l.lineTo(1.2,-.5),l.lineTo(1.1,-1.1),l.lineTo(.38,-.95),l.lineTo(-.38,-.95),l.lineTo(-1.1,-1.1),l.lineTo(-1.2,-.5),l.lineTo(-.5,.75),l.closePath();const c=new io(l,{depth:.26,bevelEnabled:!0,bevelThickness:.08,bevelSize:.08,bevelSegments:2});c.rotateX(-Math.PI/2),t.add(new it(c,i));const h=new it(c.clone().scale(.92,.6,.92),s);h.position.y=-.1,t.add(h);const u=new it(new Zt(.22,.14,1.6),s);u.position.set(0,.36,.3),t.add(u);const d=new it(new $r(.4,20,12),r);d.scale.set(1,.48,2.1),d.position.set(0,.34,-.45),t.add(d);const f=Math.atan2(.7,1.25);for(const p of[1,-1]){const y=new it(new Zt(.05,.04,1.4),a);y.position.set(.86*p,.4,.1),y.rotation.y=f*p,t.add(y)}const g=new Gc(.2,1.15,4,10);g.rotateX(Math.PI/2);const x=new Wc(.15,1,12,1,!0);x.rotateX(Math.PI/2),x.translate(0,0,.5);const m=new Ht({color:ct(bt.accent,1.6),transparent:!0,opacity:.55,blending:ii,depthWrite:!1});for(const p of[1,-1]){const y=new it(g,i);y.position.set(1.05*p,.16,.45),t.add(y);const S=new it(new $c(.18,.05,6,16),s);S.position.set(1.05*p,.16,1.18),t.add(S);const M=new it(new Hc(.15,16),o);M.position.set(1.05*p,.16,1.2),t.add(M);const I=new it(x,m);I.userData.fx=!0,I.position.set(1.05*p,.16,1.22),t.add(I),n.push(I);const w=new It;w.position.set(1.05*p,.16,1.3),t.add(w),e.push(w);const R=new pc;R.moveTo(0,0),R.lineTo(.9,0),R.lineTo(.95,.5),R.lineTo(.6,.55),R.closePath();const L=new io(R,{depth:.05,bevelEnabled:!1});L.rotateY(-Math.PI/2);const v=new it(L,i);v.position.set(.42*p,.3,.15),v.rotation.z=-.25*p,t.add(v);const _=new it(new Zt(.06,.06,.32),a);_.position.set(.42*p+.13*p,.84,.97),t.add(_)}for(const p of[.16,-.16]){const y=new it(new Zt(.08,.04,.12),a);y.position.set(p,.3,-1.85),t.add(y)}return{group:t,mats:{all:[i,s,r,a,o],titanium:i,trim:a,engine:o,flame:m}}}function Nu(n,e,t,i){const s=document.createElement("canvas");s.width=s.height=64;const r=s.getContext("2d"),a=r.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,n),a.addColorStop(1,n.replace(/[\d.]+\)$/,"0)")),r.fillStyle=a,r.fillRect(0,0,64,64);const o=new it(new Wi(e,t),new Ht({map:new Yr(s),transparent:!0,depthWrite:!1,blending:i?ii:cs}));return o.rotation.x=-Math.PI/2,o}function K_(n){const e=new Map;for(const t of[...n.children]){const i=t;if(!i.isMesh||i.userData.fx)continue;i.updateMatrix();const s=(i.geometry.index?i.geometry.toNonIndexed():i.geometry.clone()).applyMatrix4(i.matrix);for(const a of Object.keys(s.attributes))["position","normal","uv"].includes(a)||s.deleteAttribute(a);s.clearGroups();const r=i.material;e.has(r)||e.set(r,[]),e.get(r).push(s),n.remove(i)}for(const[t,i]of e){const s=so(i);s&&n.add(new it(s,t))}}let Ya=1;function J_(n){Ya=n>>>0||1}function xi(){Ya=Ya+1831565813>>>0;let n=Ya;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}function Hr(...n){let e=2166136261;for(const t of n){const i=String(t);for(let s=0;s<i.length;s++)e=Math.imul(e^i.charCodeAt(s),16777619);e=Math.imul(e^40503,16777619)}return e>>>0}function _i(){return new Date().toISOString().slice(0,10)}const mi=64,Ys=16,Hs=8,j_=240,Fs=4,Q_=.0026,eM=.0011,Tn=new Float32Array((mi+1)*2),ud={value:Tn},fd=`
uniform vec2 uBend[${mi+1}];
vec2 bendAt(float z) {
  float f = clamp((uBend[${mi}].x + ${(Hs*Ys).toFixed(1)} - z) / ${Ys.toFixed(1)}, 0.0, ${(mi-1).toFixed(1)} - 0.001);
  int i = int(f);
  return mix(uBend[i], uBend[i + 1], f - float(i));
}`,Jc=fd,jc={uBend:ud};let Fu=!1;function tM(){if(Fu)return;Fu=!0,We.common+=`
#ifdef attribute
${fd}
#endif
`;const n="mvPosition = modelViewMatrix * mvPosition;";if(!We.project_vertex.includes(n))throw new Error("bend: three.js project_vertex changed");We.project_vertex=We.project_vertex.replace(n,`mvPosition = modelMatrix * mvPosition;
mvPosition.xy += bendAt(mvPosition.z);
mvPosition = viewMatrix * mvPosition;`);for(const e of Object.values(On))e.uniforms.uBend=ud}const nM=n=>n*n*(3-2*n);class iM{constructor(){E(this,"curves",1);E(this,"hills",1);E(this,"seedValue",1);E(this,"cache",new Map);E(this,"kOut",[0,0])}setSeed(e){e!==this.seedValue&&(this.seedValue=e,this.cache.clear())}target(e){let t=this.cache.get(e);if(!t){const i=Hr(this.seedValue,"bend",e),s=(i&65535)/65535,r=(i>>>16)/65535,a=s<.25?0:(s<.625?-1:1)*(.55+.45*(s*7.31%1)),o=r<.3?0:r<.55?-.55:.6+.4*(r*5.17%1);t=[a,o],this.cache.size>512&&this.cache.clear(),this.cache.set(e,t)}return t}k(e){const t=-e/j_,i=Math.floor(t),s=nM(t-i),r=this.target(i),a=this.target(i+1);return this.kOut[0]=(r[0]+(a[0]-r[0])*s)*Q_*this.curves,this.kOut[1]=(r[1]+(a[1]-r[1])*s)*eM*this.hills,this.kOut}setOrigin(e){Tn[mi*2]=e,Tn[mi*2+1]=0;for(const t of[-1,1]){let i=0,s=0,r=0,a=0,o=0;const l=t<0?mi-Hs:Hs;for(let c=0;c<l;c++){const h=t<0?Hs+c:Hs-1-c,u=t<0?c*Ys:(c+1)*Ys;for(;o<u-1e-6;){const d=this.k(e+t*(o+Fs/2));r+=d[0]*Fs,a+=d[1]*Fs,i+=r*Fs,s+=a*Fs,o+=Fs}Tn[h*2]=i,Tn[h*2+1]=s}}}offset(e,t){const i=Math.min(Math.max((Tn[mi*2]+Hs*Ys-e)/Ys,0),mi-1-.001),s=Math.floor(i),r=i-s;return t.set(Tn[s*2]+(Tn[s*2+2]-Tn[s*2])*r,Tn[s*2+1]+(Tn[s*2+3]-Tn[s*2+1])*r)}}const zi=new iM,ol=70,Ou=.6;class sM{constructor(e){E(this,"camera");E(this,"roll",0);E(this,"camX",0);E(this,"lookX",0);E(this,"shake",0);E(this,"menu",1);E(this,"menuTarget",1);E(this,"orbit",.9);E(this,"pos",new D);E(this,"look",new D);E(this,"up",new D);E(this,"menuPos",new D);E(this,"menuLook",new D);E(this,"upWorld",new D(0,1,0));E(this,"bendV",new ee);E(this,"menuShift",.2);E(this,"menuRadius",7.6);E(this,"crashShot",null);E(this,"shakeScale",1);E(this,"heat",0);this.camera=new Mn(62,e,.1,4e3)}reset(){this.camX=this.lookX=this.shake=this.roll=this.heat=0,this.crashShot=null}setCrashShot(e){this.crashShot=e}addShake(e){this.shake=Math.max(this.shake,e*this.shakeScale)}update(e,t,i,s,r,a,o,l=0){var V;const c=this.camera;this.heat+=(l-this.heat)*Math.min(1,e*2);const h=c.aspect<1,u=Math.sign(this.menuTarget-this.menu);this.menu=u>0?Math.min(this.menuTarget,this.menu+e/1.2):Math.max(this.menuTarget,this.menu-e/1.2);const d=t.renderX,f=1-Math.exp(-a.camStiffness*e);this.camX+=(d*a.camFollowX+t.vx*a.camLead-this.camX)*f,this.lookX+=(d*a.lookFollowX+t.vx*a.camLead-this.lookX)*f;const g=o(i-a.camRollLead);this.roll+=(g-this.roll)*(1-Math.exp(-a.camRollStiffness*e));const x=h?a.portraitPullback:0,m=i+a.camDistance+x+r*1.2-this.heat*.9,p=o(m);this.roll=p+Math.max(-Ou,Math.min(Ou,this.roll-p)),this.shake=Math.max(0,this.shake-e*2.2);const y=this.shake*this.shake*a.shakeAmount,S=this.camX+(Math.random()-.5)*y,M=a.camHeight+x*.4+(Math.random()-.5)*y*.7,I=Math.cos(this.roll),w=Math.sin(this.roll);this.pos.set(S*I-M*w,S*w+M*I,m);const R=this.lookX,L=a.lookHeight;this.look.set(R*I-L*w,R*w+L*I,i-a.lookAhead),this.up.set(-w,I,0),zi.setOrigin(m),zi.offset(m-ol,this.bendV);const v=m-this.look.z;if(this.look.x+=this.bendV.x*v/ol,this.look.y+=this.bendV.y*v/ol,this.crashShot){const q=this.crashShot,H=this.shake*this.shake*a.shakeAmount*.15;this.pos.copy(q.pos).add(this.upWorld.set((Math.random()-.5)*H,(Math.random()-.5)*H,0)),this.upWorld.set(0,1,0),h&&this.pos.sub(q.look).multiplyScalar(1.7).add(q.look),this.look.copy(q.look),this.up.copy(q.up)}const _=this.menu*this.menu*(3-2*this.menu);if(_>0){this.orbit+=e*.16;const q=h?8.5:this.menuRadius;this.menuPos.set(d+Math.sin(this.orbit)*q,h?2.6:1.7,i+Math.cos(this.orbit)*q),this.menuLook.set(d,.7,i),this.pos.lerp(this.menuPos,_),this.look.lerp(this.menuLook,_),this.up.lerp(this.upWorld,_).normalize()}c.position.copy(this.pos),c.up.copy(this.up),c.lookAt(this.look),this.crashShot||c.rotateZ(t.bank*a.camRoll*(1-_));const C=h?0:this.menuShift*_;if(C>.001){const H=1e3*c.aspect;c.setViewOffset(H,1e3,-H*C,0,H,1e3)}else(V=c.view)!=null&&V.enabled&&c.clearViewOffset();let B=a.fovBase+(h?a.fovPortraitAdd:0)+(s-1)*a.fovSpeed+r*a.fovBoost+this.heat*4;B+=(48+(h?14:0)-B)*_,this.crashShot&&(B=this.crashShot.fov+(h?24:0));const N=this.crashShot?B:c.fov+(B-c.fov)*Math.min(1,e*6);Math.abs(N-c.fov)>.001&&(c.fov=N,c.updateProjectionMatrix())}}class Ra{constructor(e,t,i,s=0){E(this,"mesh");E(this,"pos");E(this,"nor");E(this,"uv");E(this,"normals");this.strips=e,this.stations=t,this.uvTile=s;const r=e.length*2,a=t*r;this.pos=new Float32Array(a*3),this.nor=new Float32Array(a*3),this.uv=new Float32Array(a*2),this.normals=e.map(({a:c,b:h})=>{const u=h[0]-c[0],d=h[1]-c[1],f=Math.hypot(u,d)||1;return[-d/f,u/f]});const o=[];for(let c=0;c<t-1;c++)for(let h=0;h<e.length;h++){const u=c*r+h*2,d=u+1,f=u+r,g=f+1;o.push(u,d,f,d,g,f)}const l=new Ct;l.setAttribute("position",new At(this.pos,3).setUsage(ti)),l.setAttribute("normal",new At(this.nor,3).setUsage(ti)),l.setAttribute("uv",new At(this.uv,2).setUsage(ti)),l.setIndex(o),this.mesh=new it(l,i),this.mesh.frustumCulled=!1}update(e,t,i){const s=this.strips.length*2;for(let a=0;a<this.stations;a++){const o=e[a],l=t[a],c=i[a],h=this.uvTile>0?-o/this.uvTile:0;for(let u=0;u<this.strips.length;u++){const{a:d,b:f}=this.strips[u],[g,x]=this.normals[u],m=g*l-x*c,p=g*c+x*l;for(let y=0;y<2;y++){const S=y===0?d:f,M=a*s+u*2+y;this.pos[M*3]=S[0]*l-S[1]*c,this.pos[M*3+1]=S[0]*c+S[1]*l,this.pos[M*3+2]=o,this.nor[M*3]=m,this.nor[M*3+1]=p,this.nor[M*3+2]=0,this.uv[M*2]=y,this.uv[M*2+1]=h}}}const r=this.mesh.geometry;r.attributes.position.needsUpdate=!0,r.attributes.normal.needsUpdate=!0,r.attributes.uv.needsUpdate=!0}}const Bu=18,Ca=3,tn=300,Pa=12,ll=80,rM=4,Sr=n=>Array.from({length:rM},()=>n),La=12,zu=110,ku=90,Gu=16,as=1.15,Rn=je+1.8,Zn=je-.2,An=5.4,Kn=7.2,ro=-1.2,cl=10,Da=140,os=je-as-.2,dn=(n,e)=>n+xi()*(e-n),aM=n=>{const e=Math.sin(n*127.1)*43758.5453;return e-Math.floor(e)},Fr=(n,e,t)=>Math.max(e,Math.min(t,n)),pn=3.4,Ia=.5;class oM{constructor(){E(this,"root",new Cn);E(this,"floor");E(this,"skirt");E(this,"rails");E(this,"railMat");E(this,"fins");E(this,"tunnelMat");E(this,"tunnelShells",[]);E(this,"tz",[new Float32Array(tn),new Float32Array(tn)]);E(this,"tc",[new Float32Array(tn),new Float32Array(tn)]);E(this,"ts",[new Float32Array(tn),new Float32Array(tn)]);E(this,"ribs");E(this,"ribLights");E(this,"ribColor",new Le);E(this,"finStrips");E(this,"finStripMat");E(this,"floorMat");E(this,"pulseMesh");E(this,"pulses",[]);E(this,"pulseColor",new Le);E(this,"pool",[]);E(this,"shards",[]);E(this,"markers",[]);E(this,"barrierMat");E(this,"solidMesh");E(this,"barrierMesh");E(this,"shardMesh");E(this,"markerMesh");E(this,"ringMesh");E(this,"tmp",new ht);E(this,"m1",new ht);E(this,"m2",new ht);E(this,"v3",new D);E(this,"zs",new Float32Array(tn));E(this,"cos",new Float32Array(tn));E(this,"sin",new Float32Array(tn));E(this,"time",0);E(this,"reactive",1);E(this,"lastCrash","");E(this,"currentPattern","");E(this,"hunt",!0);E(this,"safeX",0);E(this,"maxShift",99);this.floorMat=new Bn({map:cM(),roughness:.72,metalness:.25,envMapIntensity:.12,emissive:new Le(bt.accent),emissiveMap:Wu(),emissiveIntensity:0}),this.floor=new Ra([{a:[-je,0],b:[je,0]}],tn,this.floorMat,Bu);const e=je+.3;this.skirt=new Ra([{a:[-e,-1.2],b:[-e,0]},{a:[e,-1.2],b:[-e,-1.2]},{a:[e,0],b:[e,-1.2]}],tn,new Bn({color:bt.graphite,roughness:.7,metalness:.4,envMapIntensity:.15})),this.railMat=new Ht({color:4190944});const t=[je,-je].flatMap(h=>[{a:[h-.12,.3],b:[h+.12,.3]},{a:[h-.12,0],b:[h-.12,.3]},{a:[h+.12,.3],b:[h+.12,0]}]);this.rails=new Ra(t,tn,this.railMat),this.root.add(this.floor.mesh,this.skirt.mesh,this.rails.mesh);const i=new Zt(1,1,1);this.fins=new wn(i,new Bn({color:bt.graphiteLight,roughness:.6,metalness:.4,envMapIntensity:.2}),ll*2),this.finStripMat=new Ht({color:ct(bt.accent,1)}),this.finStrips=new wn(i,this.finStripMat,ll*2),this.fins.frustumCulled=this.finStrips.frustumCulled=!1,this.root.add(this.fins,this.finStrips),this.tunnelMat=new Bn({map:hM(),roughness:.8,metalness:.3,envMapIntensity:.1,side:nn,emissive:new Le(bt.accent),emissiveMap:Wu(),emissiveIntensity:0});const s=[{a:[Rn,ro],b:[Rn,An]},{a:[Rn,An],b:[Zn,Kn]},{a:[Zn,Kn],b:[-Zn,Kn]},{a:[-Zn,Kn],b:[-Rn,An]},{a:[-Rn,An],b:[-Rn,ro]}];for(let h=0;h<2;h++){const u=new Ra(s,tn,this.tunnelMat,Bu);u.mesh.visible=!1,this.tunnelShells.push(u),this.root.add(u.mesh)}this.ribs=new wn(Vu(!1),new Bn({color:bt.graphiteLight,roughness:.55,metalness:.5,envMapIntensity:.25}),Da),this.ribLights=new wn(Vu(!0),new Ht({color:16777215}),Da);for(let h=0;h<Da;h++)this.ribLights.setColorAt(h,this.ribColor.setRGB(0,0,0));for(const h of[this.ribs,this.ribLights])h.count=0,h.frustumCulled=!1,this.root.add(h);this.pulseMesh=new wn(new Zt(.34,.36,7),new Ht({blending:ii,depthWrite:!1,transparent:!0}),La*2),this.pulseMesh.frustumCulled=!1;for(let h=0;h<La*2;h++)this.pulseMesh.setColorAt(h,new Le(0,0,0));for(let h=0;h<La;h++)this.pulses.push({z:0,on:!1});this.root.add(this.pulseMesh),this.barrierMat=uM(),this.solidMesh=new wn(i,pM(),zu+40),this.barrierMesh=new wn(i,this.barrierMat,40);for(let h=0;h<zu;h++)this.pool.push({active:!1,shown:Sr(!1),h:1,kind:"solid",x:0,baseX:0,amp:0,phase:0,z:0,hw:1,hl:1,minClear:Sr(1/0),hit:Sr(!1),done:Sr(!1),marker:null,pattern:""});const r=new qc(.38,0);r.scale(1,1.45,1);const a=new Bn({color:bt.reward,emissive:new Le(bt.reward),emissiveIntensity:1.7,roughness:.25,metalness:.3,flatShading:!0});this.shardMesh=new wn(r,a,ku);for(let h=0;h<ku;h++)this.shards.push({active:!1,taken:Sr(!1),x:0,z:0});const o=new Ht({color:ct(bt.hazard,.55),transparent:!0,opacity:.6,depthWrite:!1}),l=new Wi(1,1);l.rotateX(-Math.PI/2),this.markerMesh=new wn(l,o,Gu);for(let h=0;h<Gu;h++)this.markers.push({active:!1,x:0,z:0,w:1,len:1});const c=new Yc(pn+.05,pn+.3,48);c.rotateX(-Math.PI/2),this.ringMesh=new wn(c,o,16);for(const h of[this.solidMesh,this.barrierMesh,this.shardMesh,this.markerMesh,this.ringMesh])h.count=0,h.frustumCulled=!1,this.root.add(h)}reset(){for(const e of this.pool)e.active=!1;for(const e of this.shards)e.active=!1;for(const e of this.markers)e.active=!1;this.time=0;for(const e of this.pulses)e.on=!1;this.safeX=0,this.maxShift=99}pulse(e){const t=this.pulses.find(i=>!i.on)??this.pulses[0];t.on=!0,t.z=e-2}update(e,t,i,s,r,a,o,l,c=e){this.setLook(r,a,o,l);const h=Math.ceil((e+30)/Ca)*Ca;for(let f=0;f<tn;f++){const g=h-f*Ca,x=i.rollAt(g);this.zs[f]=g,this.cos[f]=Math.cos(x),this.sin[f]=Math.sin(x)}this.floor.update(this.zs,this.cos,this.sin),this.skirt.update(this.zs,this.cos,this.sin),this.rails.update(this.zs,this.cos,this.sin),this.updateTunnels(i,h,r,a,o,l);const u=Math.ceil(e/Pa)+2,d=Math.min(ll,Math.ceil((e-t+480)/Pa));for(let f=0;f<d;f++){const g=u-f;for(let x=0;x<2;x++){const m=g*Pa-(x?Pa/2:0),p=.9+aM(g*2+x)*1.6,y=x===0?je+.75:-je-.75,S=i.rollAt(m);this.placeMatrix(y,p/2-.4,m,S,.45,p+.4,3.2),this.fins.setMatrixAt(f*2+x,this.tmp),this.placeMatrix(y,p-.2,m,S,.47,.09,3.22),this.finStrips.setMatrixAt(f*2+x,this.tmp)}}this.fins.count=this.finStrips.count=d*2,this.fins.instanceMatrix.needsUpdate=!0,this.finStrips.instanceMatrix.needsUpdate=!0;for(let f=0;f<La;f++){const g=this.pulses[f];let x=0;g.on&&(g.z-=160*s,x=Math.max(0,1-(t-g.z)/320),x<=0&&(g.on=!1)),this.pulseColor.copy(r).multiplyScalar(2.6*x*(.4+.6*this.reactive));const m=i.rollAt(g.z);for(let p=0;p<2;p++)this.placeMatrix(p?-je:je,.16,g.z,m),this.pulseMesh.setMatrixAt(f*2+p,this.tmp),this.pulseMesh.setColorAt(f*2+p,this.pulseColor)}this.pulseMesh.instanceMatrix.needsUpdate=!0,this.pulseMesh.instanceColor&&(this.pulseMesh.instanceColor.needsUpdate=!0);for(const f of this.pool)f.active&&f.z>c+20&&this.release(f);for(const f of this.shards)f.active&&f.z>c+10&&(f.active=!1)}updateTunnels(e,t,i,s,r,a){const o=t-(tn-1)*Ca;let l=0,c=0;const h=(u,d)=>{if(c>=Da)return;const f=d?1.05:1;this.placeMatrix(0,0,u,e.rollAt(u),f,f,d?2.6:1),this.ribs.setMatrixAt(c,this.tmp),this.ribLights.setMatrixAt(c,this.tmp);const g=.5+.5*Math.sin(u*.11+a*7),x=d?2.4:.55+(.5+1.3*g)*s*this.reactive+1.1*r;this.ribLights.setColorAt(c,this.ribColor.copy(i).multiplyScalar(x)),c++};for(const[u,d]of e.tunnels){if(d>t||u<o)continue;if(l<this.tunnelShells.length){const g=this.tz[l],x=this.tc[l],m=this.ts[l];for(let p=0;p<tn;p++){const y=Fr(this.zs[p],d,u),S=e.rollAt(y);g[p]=y,x[p]=Math.cos(S),m[p]=Math.sin(S)}this.tunnelShells[l].update(g,x,m),this.tunnelShells[l].mesh.visible=!0,l++}u<=t+1&&h(u-1.3,!0),d>=o&&h(d+1.3,!0);const f=Math.max(d,o);for(let g=Math.floor(Math.min(u,t)/cl)*cl;g>=f;g-=cl)u-g>4&&g-d>4&&h(g,!1)}for(let u=l;u<this.tunnelShells.length;u++)this.tunnelShells[u].mesh.visible=!1;this.ribs.count=this.ribLights.count=c,this.ribs.instanceMatrix.needsUpdate=this.ribLights.instanceMatrix.needsUpdate=!0,this.ribLights.instanceColor&&(this.ribLights.instanceColor.needsUpdate=!0)}setLook(e,t,i,s){dd.copy(fM).lerp(dM,this.hunt?i*i:0),this.railMat.color.copy(e).multiplyScalar(.32+.12*t+.6*i),this.finStripMat.color.copy(e).multiplyScalar(.9+.5*t+1.2*i),this.floorMat.emissiveIntensity=i*1.4,this.floorMat.emissive.copy(e),this.tunnelMat.emissiveIntensity=i*.9,this.tunnelMat.emissive.copy(e),this.barrierMat.uniforms.uTime.value=s,this.barrierMat.uniforms.uOD.value=i}buildInstances(e,t,i){let s=0,r=0,a=0;for(const c of this.pool){if(!c.active||!c.shown[e])continue;const h=t.rollAt(c.z);if(c.kind==="blade"){this.placeMatrix(c.x,.7,c.z,h,Ia*2,1.4,Ia*2),this.solidMesh.setMatrixAt(s++,this.tmp),this.m1.makeRotationY(-(c.phase+this.time*c.amp)),this.m1.scale(this.v3.set(pn*2,.32,.5)).setPosition(c.x,.75,0),this.m2.makeRotationZ(h).multiply(this.m1),this.m2.elements[14]=c.z,this.solidMesh.setMatrixAt(s++,this.m2),a<16&&(this.placeMatrix(c.x,.02,c.z,h),this.ringMesh.setMatrixAt(a++,this.tmp));continue}this.placeMatrix(c.x,c.h/2,c.z,h,c.hw*2,c.h,c.hl*2),c.kind==="barrier"?r<this.barrierMesh.instanceMatrix.count&&this.barrierMesh.setMatrixAt(r++,this.tmp):this.solidMesh.setMatrixAt(s++,this.tmp)}this.solidMesh.count=s,this.barrierMesh.count=r,this.ringMesh.count=a,this.ringMesh.instanceMatrix.needsUpdate=!0,this.solidMesh.instanceMatrix.needsUpdate=this.barrierMesh.instanceMatrix.needsUpdate=!0;let o=0;for(const c of this.shards)!c.active||c.taken[e]||(this.m1.makeRotationY(i*2.5+c.z).setPosition(c.x,1+Math.sin(i*3+c.z)*.1,0),this.m2.makeRotationZ(t.rollAt(c.z)).multiply(this.m1),this.m2.elements[14]=c.z,this.shardMesh.setMatrixAt(o++,this.m2));this.shardMesh.count=o,this.shardMesh.instanceMatrix.needsUpdate=!0;let l=0;for(const c of this.markers)c.active&&(this.placeMatrix(c.x,.015,c.z,t.rollAt(c.z),c.w,1,c.len),this.markerMesh.setMatrixAt(l++,this.tmp));this.markerMesh.count=l,this.markerMesh.instanceMatrix.needsUpdate=!0}advance(e,t){this.time+=e;for(const i of this.pool)i.active&&i.kind==="slider"&&(i.x=i.baseX+i.amp*Math.sin(this.time*t.sliderSpeed+i.phase))}collide(e,t,i,s,r,a){for(const o of this.pool){if(!o.active||o.done[e])continue;if(o.kind==="blade"){this.collideBlade(e,o,t,i,r,a,s&&r.huntOverdrive);continue}if(Math.abs(o.z-i)<o.hl+t.halfL){const c=Math.abs(t.x-o.x)-(o.hw+t.halfW);if(c<0&&!o.hit[e]){if(o.hit[e]=!0,o.kind==="barrier"){o.shown[e]=!1,o.done[e]=!0,s?a.push({kind:"smash",x:o.x,z:o.z,hw:o.hw,solid:!1}):a.push({kind:"barrier",x:o.x,z:o.z,hw:o.hw});continue}if(s&&r.huntOverdrive){o.shown[e]=!1,o.done[e]=!0,a.push({kind:"smash",x:o.x,z:o.z,hw:o.hw,solid:!0});continue}if(-c<r.glanceDepth){const h=Math.sign(t.x-o.x)||1;t.pushOut(o.x+h*(o.hw+t.halfW+.01)),a.push({kind:"glance",x:o.x})}else this.lastCrash=`${o.pattern}:${o.kind}`,a.push({kind:"crash",x:o.x})}o.minClear[e]=Math.min(o.minClear[e],c)}else o.z-o.hl>i+t.halfL&&(o.done[e]=!0,!o.hit[e]&&o.kind!=="barrier"&&o.minClear[e]<r.grazeDistance&&a.push({kind:"graze",clearance:o.minClear[e],x:o.x}))}for(const o of this.shards)!o.active||o.taken[e]||Math.abs(o.z-i)<1.6&&Math.abs(o.x-t.x)<t.halfW+.45&&(o.taken[e]=!0,a.push({kind:"shard",x:o.x,z:o.z}))}collideBlade(e,t,i,s,r,a,o){if(Math.abs(t.z-s)<pn+i.halfL+.5){if(!t.hit[e]&&Math.abs(t.x-i.x)<Ia+i.halfW&&Math.abs(t.z-s)<Ia+i.halfL){if(t.hit[e]=!0,o){t.shown[e]=!1,t.done[e]=!0,a.push({kind:"smash",x:t.x,z:t.z,hw:pn,solid:!0});return}this.lastCrash=`${t.pattern}:hub`,a.push({kind:"crash",x:t.x});return}const l=t.phase+this.time*t.amp,c=Math.cos(l),h=Math.sin(l);let u=1/0;for(let d=-4;d<=4;d++){const f=d/4*pn,g=Math.abs(t.x+c*f-i.x)-i.halfW-.18,x=Math.abs(t.z+h*f-s)-i.halfL-.18;u=Math.min(u,g>0&&x>0?Math.hypot(g,x):Math.max(g,x))}if(u<0&&!t.hit[e]){if(t.hit[e]=!0,o){t.shown[e]=!1,t.done[e]=!0,a.push({kind:"smash",x:t.x,z:t.z,hw:pn,solid:!0});return}a.push({kind:"blade",x:t.x})}t.minClear[e]=Math.min(t.minClear[e],u)}else t.z-pn>s+i.halfL&&(t.done[e]=!0,!t.hit[e]&&t.minClear[e]<r.grazeDistance&&a.push({kind:"graze",clearance:t.minClear[e],x:t.x}))}spawnPattern(e,t){const i=lM.filter(r=>r.minTier<=t);let s=xi()*i.reduce((r,a)=>r+a.weight,0);for(const r of i)if(s-=r.weight,s<=0)return this.currentPattern=r.name,r.place(this,e,t);return this.currentPattern=i[0].name,i[0].place(this,e,t)}get obstacles(){return this.pool}get shardList(){return this.shards}get hazardTime(){return this.time}gapCenter(e,t){const i=Math.max(e,this.safeX-this.maxShift),s=Math.min(t,this.safeX+this.maxShift);return i<=s?dn(i,s):Fr(this.safeX,e,t)}wall(e,t,i,s){const r=e-t/2+je,a=je-(e+t/2);r>.3&&(s?this.barrier(-je+r/2,i,r/2):this.solid(-je+r/2,i,r/2,.6,1.6)),a>.3&&(s?this.barrier(je-a/2,i,a/2):this.solid(je-a/2,i,a/2,.6,1.6)),this.safeX=e}leaveLanes(e,t,i){if(Math.abs(this.safeX-t)>i+as+.4)return;const s=e.filter(r=>Math.abs(r)<=os);s.sort((r,a)=>Math.abs(r-this.safeX)-Math.abs(a-this.safeX)),s.length&&(this.safeX=s[0])}solid(e,t,i,s,r){return this.add("solid",e,t,i,s,r)}barrier(e,t,i){return this.add("barrier",e,t,i,.25,2.6)}blade(e,t){const i=this.add("blade",e,t,pn,pn,1.4);return i?(i.amp=(xi()<.5?-1:1)*dn(1.3,1.9),i.phase=xi()*Math.PI*2,i):null}slider(e,t,i,s){const r=this.add("slider",e,i,s,.9,1.6);if(!r)return null;r.amp=t,r.phase=xi()*Math.PI*2;const a=this.markers.find(o=>!o.active);return a&&(a.active=!0,a.x=e,a.z=r.z,a.w=(t+s)*2,a.len=r.hl*2+.6,r.marker=a),r}shardLine(e,t,i,s=3){const r=Fr(e,-os,os);for(let a=0;a<i;a++){const o=this.shards.find(l=>!l.active);if(!o)return;o.active=!0,o.taken.fill(!1),o.x=r,o.z=t-a*s}}add(e,t,i,s,r,a){const o=this.pool.find(l=>!l.active);return o?(o.active=!0,o.shown.fill(!0),o.kind=e,o.hit.fill(!1),o.done.fill(!1),o.minClear.fill(1/0),o.x=o.baseX=t,o.amp=0,o.phase=0,o.z=i-r,o.hw=s,o.hl=r,o.h=a,o.marker=null,o.pattern=this.currentPattern,o):null}release(e){e.active=!1,e.marker&&(e.marker.active=!1,e.marker=null)}placeMatrix(e,t,i,s,r=1,a=1,o=1){const l=Math.cos(s),c=Math.sin(s),h=this.tmp.elements;h[0]=l*r,h[1]=c*r,h[2]=0,h[3]=0,h[4]=-c*a,h[5]=l*a,h[6]=0,h[7]=0,h[8]=0,h[9]=0,h[10]=o,h[11]=0,h[12]=e*l-t*c,h[13]=e*c+t*l,h[14]=i,h[15]=1}}const br=n=>5.2-Math.min(1,n/4)*1.2,Hu=()=>xi()<.5?1:-1,Er=(n,e,t)=>n+t*(e+as+.35),lM=[{name:"block",minTier:0,weight:3,place:(n,e)=>{const t=dn(1,2),i=dn(-je+t,je-t);n.solid(i,e,t,1.2,2.2),n.leaveLanes([i-t-as-.6,i+t+as+.6],i,t);const s=Math.abs(Er(i,t,1))<os?1:-1;return xi()<.6&&n.shardLine(Er(i,t,s),e+4,4),2.4}},{name:"pair",minTier:0,weight:2,place:(n,e,t)=>{const i=br(t)+dn(0,1.5),s=n.gapCenter(-je+i/2+1,je-i/2-1),r=dn(.8,2.2),a=dn(.8,2.2),o=s-i/2-r,l=s+i/2+a;return o-r>-je&&n.solid(o,e,r,1.2,2.2),l+a<je&&n.solid(l,e,a,1.2,2.2),xi()<.5&&n.shardLine(Hu()>0?Er(o,r,1):Er(l,a,-1),e+3,3),n.safeX=s,2.4}},{name:"gate",minTier:0,weight:2,place:(n,e,t)=>{const i=br(t)+dn(0,1),s=n.gapCenter(-je+i/2+.5,je-i/2-.5);return n.wall(s,i,e,!1),n.shardLine(s,e+7,3),1.2}},{name:"slalom",minTier:1,weight:2,place:(n,e)=>{let t=n.safeX>=0?-1:1,i=0;for(let s=0;s<3;s++)i=t*dn(1.5,5),n.solid(i,e-s*10,.7,.7,4),n.shardLine(Er(i,.7,-t),e-s*10+1,1),t=-t;return n.safeX=i-Math.sign(i)*3,21.4}},{name:"pinch",minTier:1,weight:1,place:(n,e,t)=>{const i=br(t)+dn(.5,2),s=n.gapCenter(-2,2),r=s-i/2+je,a=je-(s+i/2);return n.solid(-je+r/2,e,r/2,3,1.8),n.solid(je-a/2,e,a/2,3,1.8),n.shardLine(s+Hu()*(i/2-as-.3),e+1,3),n.safeX=s,6}},{name:"slider",minTier:1,weight:2,place:(n,e)=>{const t=dn(1.2,1.8),i=dn(2.5,je-t-1.5);return n.slider(dn(-1,1),i,e,t),2}},{name:"barrier",minTier:2,weight:2,place:(n,e,t)=>{const i=Math.max(3.4,br(t)-.8),s=n.gapCenter(-je+i/2+1,je-i/2-1),r=s-i/2+je,a=je-(s+i/2);n.wall(s,i,e,!0);const o=r>a?-je+r/2:je-a/2;return n.shardLine(o,e+6,4),.5}},{name:"blade",minTier:2,weight:1.5,place:(n,e)=>{const t=pn+as+.9;let i=dn(-4,4);const r=[i-t,i+t].filter(o=>Math.abs(o)<=os).sort((o,l)=>Math.abs(o-n.safeX)-Math.abs(l-n.safeX))[0];let a=r??0;if(r===void 0||Math.abs(r-n.safeX)>n.maxShift){const o=n.safeX>=0?-1:1;i=Fr(n.safeX+o*t,-4,4),a=i-o*t}return n.blade(i,e),n.shardLine(a+Math.sign(i-a)*.7,e+3,3),n.safeX=Fr(a,-os,os),pn*2}},{name:"double-slider",minTier:3,weight:1,place:(n,e)=>(n.slider(-2.5,3,e,1.2),n.slider(2.5,3,e-20,1.2),22)},{name:"gate+slider",minTier:3,weight:1,place:(n,e,t)=>{const i=br(t)+.5,s=n.gapCenter(-3,3);return n.wall(s,i,e,!1),n.slider(0,3.5,e-24,1.3),n.shardLine(s,e+6,3),26}}];function cM(){const n=document.createElement("canvas");n.width=512,n.height=512;const e=n.getContext("2d");e.fillStyle="#23272e",e.fillRect(0,0,512,512);for(let i=0;i<512;i+=128)for(let s=0;s<512;s+=128){const r=30+Math.floor(Math.random()*8);e.fillStyle=`rgb(${r},${r+4},${r+10})`,e.fillRect(s+3,i+3,122,122)}e.fillStyle="#15181d";for(let i=0;i<=512;i+=128)e.fillRect(i-2,0,4,512);for(let i=0;i<=512;i+=128)e.fillRect(0,i-2,512,4);e.fillStyle="#3a404a",e.fillRect(0,0,10,512),e.fillRect(502,0,10,512);for(let i=0;i<160;i++)e.fillStyle=`rgba(255,255,255,${.015+Math.random()*.035})`,e.fillRect(Math.random()*512,Math.random()*512,1+Math.random()*2,6+Math.random()*40);const t=new Yr(n);return t.colorSpace=vt,t.wrapS=t.wrapT=Qs,t.anisotropy=8,t}function hM(){const n=document.createElement("canvas");n.width=256,n.height=256;const e=n.getContext("2d");e.fillStyle="#1c2027",e.fillRect(0,0,256,256);for(let i=0;i<256;i+=85)for(let s=0;s<256;s+=128){const r=26+Math.floor(Math.random()*7);e.fillStyle=`rgb(${r},${r+3},${r+8})`,e.fillRect(s+3,i+3,122,79)}e.fillStyle="#121519";for(let i=0;i<=256;i+=85)e.fillRect(0,i-2,256,4);e.fillRect(126,0,4,256);for(let i=0;i<90;i++)e.fillStyle=`rgba(255,255,255,${.012+Math.random()*.03})`,e.fillRect(Math.random()*256,Math.random()*256,1+Math.random()*2,4+Math.random()*24);const t=new Yr(n);return t.colorSpace=vt,t.wrapS=t.wrapT=Qs,t.anisotropy=4,t}function Vu(n){const e=[],t=(r,a,o,l,c,h=0)=>e.push(new Zt(r,a,o).rotateZ(h).translate(l,c,0)),i=Math.hypot(Rn-Zn,Kn-An);for(const r of[1,-1]){const a=Math.atan2(Kn-An,r*(Zn-Rn)),o=-r*(Kn-An)/i,l=r*r*(Zn-Rn)/i,c=r*(Rn+Zn)/2,h=(An+Kn)/2;n?(t(.08,An-.2,.34,r*(Rn-.54),(An+.2)/2),t(i,.08,.34,c+o*.45,h+l*.45,a)):(t(.8,An+.4-ro,.6,r*(Rn-.1),(An+.4+ro)/2),t(i+.6,.8,.6,c,h,a))}n?t(2*Zn,.08,.34,0,Kn-.74):t(2*Zn+.4,.8,.6,0,Kn-.3);const s=so(e);for(const r of e)r.dispose();return s}function Wu(){const n=document.createElement("canvas");n.width=256,n.height=256;const e=n.getContext("2d");e.fillStyle="#000",e.fillRect(0,0,256,256),e.fillStyle="#fff";for(let i=0;i<=256;i+=64)e.fillRect(i-1,0,2,256);for(let i=0;i<=256;i+=64)e.fillRect(0,i-1,256,2);const t=new Yr(n);return t.wrapS=t.wrapT=Qs,t}function uM(){return new Ut({uniforms:qf.merge([fe.fog,{uTime:{value:0},uOD:{value:0},uColor:{value:new Le(bt.hazard)}},jc]),vertexShader:`
      #include <fog_pars_vertex>
      ${Jc}
      varying vec2 vUv;
      void main() {
        vUv = uv;
        #ifdef USE_INSTANCING
          vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0);
        #else
          vec4 w = modelMatrix * vec4(position, 1.0);
        #endif
        w.xy += bendAt(w.z);
        vec4 mvPosition = viewMatrix * w;
        gl_Position = projectionMatrix * mvPosition;
        #include <fog_vertex>
      }`,fragmentShader:`
      #include <fog_pars_fragment>
      uniform float uTime; uniform float uOD; uniform vec3 uColor;
      varying vec2 vUv;
      void main() {
        float scan = 0.5 + 0.5 * sin(vUv.y * 46.0 - uTime * (7.0 + uOD * 14.0));
        vec2 e = abs(vUv - 0.5);
        float edge = smoothstep(0.43, 0.5, max(e.x, e.y));
        float a = 0.16 + 0.14 * scan + 0.7 * edge;
        vec3 col = uColor * (0.9 + edge * 2.2 + scan * 0.3);
        gl_FragColor = vec4(col, a);
        #include <fog_fragment>
      }`,fog:!0,transparent:!0,depthWrite:!1,side:nn})}const dd=ct(bt.hazard,1),fM=new Le(bt.hazard),dM=new Le(bt.reward).multiplyScalar(1.3);function pM(){const n=new Bn({color:bt.graphite,roughness:.5,metalness:.45,envMapIntensity:.25}),e=dd;return n.onBeforeCompile=t=>{t.uniforms.uHazard={value:e},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLocal;
varying vec3 vScale;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vLocal = position;
        #ifdef USE_INSTANCING
          vScale = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        #else
          vScale = vec3(1.0);
        #endif`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uHazard;
varying vec3 vLocal;
varying vec3 vScale;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 dEdge = (0.5 - abs(vLocal)) * vScale;           // world distance to each pair of faces
        float lo = min(dEdge.x, min(dEdge.y, dEdge.z));
        float hi = max(dEdge.x, max(dEdge.y, dEdge.z));
        float mid = dEdge.x + dEdge.y + dEdge.z - lo - hi;   // distance to the nearest edge on this face
        float aa = fwidth(mid) + 1e-4;
        float edge = 1.0 - smoothstep(0.035, 0.035 + aa * 1.5, mid);
        float y = (vLocal.y + 0.5) * vScale.y;               // height above the base
        float bandH = min(0.24, vScale.y * 0.15);
        float band = 1.0 - smoothstep(bandH * 0.5, bandH * 0.5 + fwidth(y) * 1.5, abs(y - vScale.y * 0.12));
        // hazard-tape stripes in the band: readable by pattern, not just by color
        float stripe = step(0.5, fract((vLocal.x * vScale.x + vLocal.z * vScale.z + y) * 1.6));
        totalEmissiveRadiance += uHazard * (band * 1.5 * mix(0.2, 1.0, stripe) + edge * 0.55);`)},n}const hl=Math.PI*2,mM=Math.PI/180,gM=22,vM=n=>n*n*(3-2*n);class xM{constructor(){E(this,"keys",[{z:100,roll:0}]);E(this,"nextBar",0);E(this,"lastBarZ",0);E(this,"lastPatternEnd",0);E(this,"lastPatternBeat",0);E(this,"lastPatternLen",0);E(this,"bankSign",1);E(this,"flipQueued",!1);E(this,"spans",[]);E(this,"tunnels",[]);E(this,"tunnelEndBar",-1);E(this,"startSection",0);E(this,"tierBoost",0);E(this,"runSeed",1)}sectorOf(e){return Math.max(0,e-this.startSection)}reset(e,t,i,s){this.startSection=i,this.runSeed=s,this.bankSign=1,this.keys=[{z:t+100,roll:0}],this.nextBar=Math.floor(e/4)+1,this.lastBarZ=t,this.lastPatternEnd=t-40,this.lastPatternBeat=e,this.lastPatternLen=0,this.spans=[],this.tunnels=[],this.tunnelEndBar=-1,this.flipQueued=!1}inTunnel(e){for(const[t,i]of this.tunnels)if(e<=t&&e>=i)return!0;return!1}queueFlip(){this.flipQueued=!0}rollAt(e){const t=this.keys;if(e>=t[0].z)return t[0].roll;for(let i=0;i<t.length-1;i++){const s=t[i],r=t[i+1];if(e>=r.z)return s.roll===r.roll?s.roll:s.roll+(r.roll-s.roll)*vM((s.z-e)/(s.z-r.z))}return t[t.length-1].roll}inTwist(e){return this.spans.some(([t,i])=>e>=i&&e-gM<=t)}plannedDistance(e,t,i,s){let r=0,a=i;for(let o=0;a<s&&o<64;o++){const l=e.sectionAtBeat(e.timeToBeat(a)+1e-6),c=Math.min(s,e.beatToTime(l.end));r+=Math.max(0,c-a)*vc(t,this.sectorOf(l.index)),a=Math.max(c,a+1e-4)}return r}update(e,t,i,s,r,a=()=>{},o=null){const l=Math.min(e,(o==null?void 0:o.leadZ)??e),c=Math.max(e,(o==null?void 0:o.trailZ)??e),h=i.time(),u=f=>{const g=i.beatToTime(f);return g>=h?e-this.plannedDistance(i,s,h,g):e+(h-g)*t},d=l-t*s.visibilitySeconds-40;for(let f=0;f<32;f++){const g=this.nextBar*4,x=u(g);if(x>e+10){this.nextBar++;continue}const m=Math.min(x,this.lastBarZ-1);if(m<d)break;this.generateBar(g,m,u,l,t,i,s,r,a),this.lastBarZ=m,this.nextBar++}for(;this.keys.length>2&&this.keys[1].z>c+60;)this.keys.shift();for(let f=this.spans.length-1;f>=0;f--)this.spans[f][1]>=c+60&&this.spans.splice(f,1);for(let f=this.tunnels.length-1;f>=0;f--)this.tunnels[f][1]>=c+60&&this.tunnels.splice(f,1)}generateBar(e,t,i,s,r,a,o,l,c){J_(Hr(this.runSeed,e));const h=a.sectionAtBeat(e+.01),u=this.sectorOf(h.index)+this.tierBoost,d=h.intensity,f=this.keys[this.keys.length-1].roll,g=Math.round(f/hl)*hl,x=Math.abs(f-g)>Math.PI/2;let m=null;const p=e/4;if(this.tunnelEndBar>=0&&p>=this.tunnelEndBar&&(this.tunnels[this.tunnels.length-1][1]=t,this.tunnelEndBar=-1),o.tunnels&&h.barInSection===0&&this.tunnelEndBar<0){const I=this.sectorOf(h.index),w=Hr(this.runSeed,"tunnel",h.index)%1e3/1e3;(I===1||I>1&&w<o.tunnelChance)&&(this.tunnels.push([t,-1/0]),this.tunnelEndBar=p+Math.max(2,Math.min(h.bars,o.tunnelBars)))}const y=h.twist;if(o.rollEnabled&&(h.barInSection===0?(y==="flip"||y==="corkscrew")&&o.flipOnDrop?m=x?f:f+this.sign()*Math.PI:y==="bank"?m=g+this.nextBank(o):m=g:y==="corkscrew"&&o.corkscrews&&h.barInSection===Math.floor(h.bars/2)?m=f+this.sign()*hl:y==="bank"&&h.barInSection%2===0&&(m=g+this.nextBank(o))),this.flipQueued&&(m=f+this.sign()*Math.PI,this.flipQueued=!1),m!==null&&Math.abs(m-f)>.001){const I=Math.min(i(e+o.twistBeats),t-10);this.keys.push({z:t,roll:f},{z:I,roll:m}),this.spans.push([t+6,I-6])}const S=d<.3?[0]:d<.7?[0,2]:[0,1,2,3],M=r*o.patternGapSeconds;for(const I of S){const w=Math.min(i(e+I),t);if(w>s-45||w>this.lastPatternEnd-M||!o.hazardsInTwists&&this.inTwist(w))continue;const R=vc(o,this.sectorOf(h.index)),L=(e+I-this.lastPatternBeat)*60/a.map.bpm-this.lastPatternLen/R,v=o.lateralMaxSpeed*Math.pow(R/o.startSpeed,o.lateralSpeedScale);c(Math.round(Math.max(1.5,v*Math.max(0,L-.15)*.7)*4)/4);const _=l(w,u);this.lastPatternEnd=w-_,this.lastPatternBeat=e+I,this.lastPatternLen=_}}sign(){return xi()<.5?1:-1}nextBank(e){return this.bankSign=-this.bankSign,this.bankSign*e.bankAngle*mM}}class _M{constructor(){E(this,"group",new Cn);E(this,"mat");E(this,"stripMat");E(this,"baseHor",new Le(1130572));this.mat=new Ut({side:Ft,depthWrite:!1,fog:!1,uniforms:{top:{value:new Le(395538)},hor:{value:new Le(1130572)},bot:{value:new Le(329483)},band:{value:new Le(4190944)},bandI:{value:.5}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"uniform vec3 top, hor, bot, band; uniform float bandI; varying vec3 vD;void main(){ float h = vD.y; vec3 c = h > 0.0 ? mix(hor, top, smoothstep(0.0, 0.45, h)) : mix(hor, bot, smoothstep(0.0, 0.1, -h));c += band * bandI * exp(-abs(h - 0.01) * 26.0) * 0.8; gl_FragColor = vec4(c, 1.0); }"});const e=new it(new $r(1500,32,16),this.mat);e.renderOrder=-1,this.group.add(e);const t=new Ht({color:461328,fog:!1}),i=new Ht({color:4190944,fog:!1});this.stripMat=i;const s=-260,r=[],a=[],o=new It;for(let l=0;l<36;l++){const c=Math.random()*Math.PI*2,h=650+Math.random()*700,u=110+Math.random()*360,d=20+Math.random()*55,f=Math.cos(c)*h,g=Math.sin(c)*h;o.position.set(f,u/2+s,g),o.rotation.y=Math.random()*Math.PI,o.updateMatrix(),r.push(new Zt(d,u,d*(.6+Math.random())).applyMatrix4(o.matrix)),Math.random()<.3&&(o.position.y=u+s,o.updateMatrix(),a.push(new Zt(d*1.02,2.5,d*1.02).applyMatrix4(o.matrix)))}this.group.add(new it(so(r),t)),a.length&&this.group.add(new it(so(a),i))}update(e,t,i,s){this.group.position.copy(e);const r=this.mat.uniforms;r.bandI.value=.45+.3*t+1.3*s,r.band.value.copy(i),r.hor.value.copy(this.baseHor).lerp(i,.15+.35*s),this.stripMat.color.copy(i).multiplyScalar(1.2)}}class pd{constructor(){E(this,"score",0);E(this,"mult",1);E(this,"flux",0);E(this,"sinceChain",0);E(this,"bestMult",1);E(this,"shards",0);E(this,"smashes",0);E(this,"points",{distance:0,graze:0,shard:0,smash:0});E(this,"samples",[]);E(this,"sectorMarks",[]);E(this,"sampleClock",0);E(this,"lastTier","graze");E(this,"rideClock",0)}markSector(){this.sectorMarks.push(this.samples.length)}reset(){this.points={distance:0,graze:0,shard:0,smash:0},this.samples=[],this.sectorMarks=[],this.sampleClock=0,this.score=0,this.mult=1,this.flux=0,this.sinceChain=0,this.bestMult=1,this.shards=0,this.smashes=0,this.rideClock=0}bump(){this.bestMult=Math.max(this.bestMult,this.mult)}shard(e){this.shards++,this.sinceChain=Math.max(0,this.sinceChain-e.shardChainSeconds),this.flux=Math.min(1,this.flux+e.shardFlux);const t=e.shardPoints*this.mult;return this.score+=t,this.points.shard+=t,t}smash(e,t=!1){this.smashes++,this.mult=Math.min(e.maxMult,this.mult+1),this.sinceChain=0,this.bump();const i=(t?e.huntPoints:e.barrierPoints)*this.mult;return this.score+=i,this.points.smash+=i,i}tick(e,t,i,s){const r=t*s.distancePoints*this.mult*(i?2:1);this.score+=r,this.points.distance+=r,this.sinceChain+=e,this.sampleClock+=e,this.sampleClock>=.25&&(this.sampleClock-=.25,this.samples.push(this.mult)),this.mult>1&&this.sinceChain>s.chainWindow&&(this.mult--,this.sinceChain=s.chainWindow-1)}graze(e,t){const i=1-Math.min(1,Math.max(0,e/t.grazeDistance)),s=t.precisionGraze?e<=t.razorDistance?"razor":e<=t.closeDistance?"close":"graze":"graze";this.lastTier=s;const r=s==="razor"?2:1;this.mult=Math.min(t.maxMult,this.mult+r),this.sinceChain=0;const a=s==="razor"?1.4:s==="close"?1.1:t.precisionGraze?.8:1;this.flux=Math.min(1,this.flux+t.fluxPerGraze*(.5+i)*a),this.bump();const o=s==="razor"?1.6:s==="close"?1.2:1,l=Math.round(100*(1+i)*o)*this.mult;return this.score+=l,this.points.graze+=l,l}heatTier(){return Math.min(3,Math.floor((this.mult-1)/2))}heat(e){return e.chainHeat?Math.min(1,(this.mult-1)/Math.max(1,e.maxMult-1)):0}glance(e){const t=this.mult;return this.mult=e.chainHeat?Math.max(1,(this.heatTier()-1)*2+1):1,this.sinceChain=0,this.flux=Math.max(0,this.flux-.25),t}edge(e,t,i=!1){return this.flux=Math.min(1,this.flux+t.edgeRideFlux*e*(i?t.tunnelRideFlux:1)),i?(this.sinceChain=0,this.rideClock+=e,this.rideClock<t.tunnelRideChainSeconds||(this.rideClock-=t.tunnelRideChainSeconds,this.mult>=t.maxMult)?!1:(this.mult++,this.bump(),!0)):(this.rideClock=0,!1)}endRide(){this.rideClock=0}crash(){this.mult=1,this.flux=0}chainLeft(e){return this.mult>1?Math.max(0,1-this.sinceChain/e.chainWindow):0}}const _c={version:2,title:"Fallback clock",audio:null,synth:{preset:"pulse"},bpm:120,offset:0,loopBeats:128,sections:[{start:0,name:"loop",intensity:.6}]};function MM(n){return n>=.9?"corkscrew":n>=.5?"bank":"straight"}function yM(n){var s;const e=n;if(!e||!Array.isArray(e.sections)||typeof e.bpm!="number")return _c;if(e.version===2){const r=e,a=[...r.sections].sort((c,h)=>c.start-h.start),o=((s=a[a.length-1])==null?void 0:s.start)??0,l=Math.max(r.loopBeats||0,Math.ceil((o+4)/4)*4);return{...r,offset:r.offset??0,sections:a,loopBeats:l}}const t=e.beatsPerSection??32,i=e.sections;return{version:2,title:e.title??"Untitled",audio:null,synth:{preset:"pulse"},bpm:e.bpm,offset:e.offset??0,loopBeats:t*i.length,sections:i.map((r,a)=>({start:a*t,name:r.name,intensity:r.intensity}))}}function ul(n,e){const t=Math.max(0,e),i=Math.floor(t/n.loopBeats),s=t-i*n.loopBeats,r=n.sections;let a=0;for(let u=0;u<r.length;u++)r[u].start<=s+1e-6&&(a=u);const o=r[a],l=i*n.loopBeats,c=a+1<r.length?r[a+1].start:n.loopBeats,h=l+o.start;return{index:i*r.length+a,local:a,start:h,end:l+c,bars:Math.max(1,Math.round((c-o.start)/4)),barInSection:Math.floor((t-h)/4),name:o.name,intensity:o.intensity,twist:o.twist??MM(o.intensity),accent:o.accent}}function SM(n,e){const t=n.offset,i=n.loopBeats*60/n.bpm;return e<t+i?Math.max(0,e):t+(e-t)%i}const Xu={pulse:{chords:[{bass:40,pad:[59,64,67,71]},{bass:36,pad:[60,64,67,72]},{bass:43,pad:[59,62,67,71]},{bass:38,pad:[57,62,66,69]}],hook:[[[0,71,2],[2,76,2],[4,79,2],[6,78,2],[8,76,3],[11,74,2],[13,76,3]],[[0,76,2],[2,79,2],[4,81,2],[6,79,2],[8,76,4],[12,74,4]],[[0,74,2],[2,79,2],[4,83,2],[6,81,2],[8,79,3],[11,78,2],[13,79,3]],[[0,78,4],[4,81,4],[8,78,2],[10,76,2],[12,74,4]]],gate:[1,0,1,1,0,1,1,0,1,0,1,1,0,1,1,1]},drive:{chords:[{bass:45,pad:[57,60,64,69]},{bass:41,pad:[57,60,65,69]},{bass:48,pad:[55,60,64,67]},{bass:43,pad:[55,59,62,67]}],hook:[[[0,72,2],[2,76,2],[4,81,4],[8,79,2],[10,76,2],[12,74,4]],[[0,72,2],[2,77,2],[4,81,4],[8,79,4],[12,77,4]],[[0,76,2],[2,79,2],[4,84,4],[8,83,2],[10,79,2],[12,76,4]],[[0,74,4],[4,79,4],[8,83,4],[12,81,4]]],gate:[1,0,1,0,1,1,0,1,1,0,1,0,1,1,0,1]},night:{chords:[{bass:38,pad:[57,62,65,69]},{bass:34,pad:[58,62,65,70]},{bass:43,pad:[58,62,67,70]},{bass:45,pad:[57,61,64,69]}],hook:[[[0,74,2],[2,77,2],[4,81,2],[6,79,2],[8,77,4],[12,76,2],[14,74,2]],[[0,74,2],[2,77,2],[4,82,2],[6,81,2],[8,77,8]],[[0,79,2],[2,82,2],[4,86,2],[6,84,2],[8,82,4],[12,79,4]],[[0,81,4],[4,85,4],[8,81,2],[10,79,2],[12,76,4]]],gate:[1,0,1,1,0,1,1,0,1,1,0,1,1,0,1,1]}},Os=n=>440*2**((n-69)/12);function bM(n){const t=new Float32Array(2048),i=Math.tanh(n);for(let s=0;s<2048;s++)t[s]=Math.tanh((s/2047*2-1)*n)/i;return t}function EM(n,e){const t=n.sampleRate,i=Math.floor(t*e),s=n.createBuffer(2,i,t);for(let r=0;r<2;r++){const a=s.getChannelData(r);let o=0;for(let l=0;l<i;l++){const c=l/i;o+=(Math.random()*2-1-o)*(1-(.1+.8*c)),a[l]=l<t*.014?0:o*Math.exp(-6.9*c)}}return s}class qu{constructor(e,t,i,s=138,r=!1){E(this,"p");E(this,"noise");E(this,"bus");E(this,"drums");E(this,"duck");E(this,"chorus");E(this,"verb");E(this,"echo");E(this,"seed",7);E(this,"voices");this.ctx=e,this.p=Xu[i]??Xu.pulse,this.voices=r?[-12,12]:[-17,-6,6,17];const a=e.sampleRate;this.noise=e.createBuffer(1,a*2,a);const o=this.noise.getChannelData(0);for(let S=0;S<o.length;S++)o[S]=Math.random()*2-1;this.bus=e.createGain(),this.bus.connect(t),this.drums=e.createGain(),this.drums.gain.value=.9;const l=e.createWaveShaper();l.curve=bM(1.4),l.oversample="2x",this.drums.connect(l).connect(this.bus),this.duck=e.createGain(),this.duck.connect(this.bus),this.verb=e.createGain();const c=e.createConvolver();c.buffer=EM(e,r?2:2.8);const h=e.createGain();h.gain.value=.6,this.verb.connect(this.filt("highpass",260)).connect(c).connect(h).connect(this.bus),this.echo=e.createGain();const u=60/s*.75,d=e.createDelay(2),f=e.createDelay(2);d.delayTime.value=f.delayTime.value=u;const g=e.createGain();g.gain.value=.4;const x=this.filt("lowpass",3400),m=e.createStereoPanner(),p=e.createStereoPanner();m.pan.value=-.75,p.pan.value=.75;const y=e.createGain();if(y.gain.value=.5,this.echo.connect(this.filt("highpass",300)).connect(x).connect(d),d.connect(m).connect(y),d.connect(f),f.connect(p).connect(y),f.connect(g).connect(x),y.connect(this.bus),this.chorus=e.createGain(),this.chorus.connect(this.duck),!r)for(const[S,M,I]of[[.011,.53,-.65],[.017,.71,.65]]){const w=e.createDelay(.06);w.delayTime.value=S;const R=e.createOscillator();R.frequency.value=M;const L=e.createGain();L.gain.value=.0035,R.connect(L).connect(w.delayTime),R.start();const v=e.createStereoPanner();v.pan.value=I;const _=e.createGain();_.gain.value=.75,this.chorus.connect(w).connect(_).connect(v).connect(this.duck)}}play(e,t,i,s){const r=this.p,a=(e%16+16)%16,o=Math.floor(e/16),l=s/4,c=i.intensity,h=c<.3?0:c<.6?1:c<.9?2:3,u=(o%r.chords.length+r.chords.length)%r.chords.length,d=r.chords[u],f=r.hook[u%r.hook.length],g=(i.barInSection+a/16)/Math.max(1,i.bars),x=i.barInSection===i.bars-1,m=i.nextIntensity>=c+.2&&i.nextIntensity>=.6,p=m&&x&&a>=12,y=()=>.9+.2*this.rand(),S=I=>{for(const[w,R,L]of f)w===a&&I(R,L)};if(i.barInSection===0&&a===0&&(h===3?(this.crash(t,.6),this.impact(t,.8)):h>=1&&this.crash(t,.3)),m&&i.bars>=2&&i.barInSection===i.bars-2&&a===0&&this.riser(t,s*8),m&&x&&(a===0&&this.reverseCymbal(t,s*4),h>=1&&(a>=8||a%2===0)&&this.clap(t,.1+.55*(a/16),.15)),h===0){a===0&&(this.superPad(t,d.pad,s*4,.045,1100),this.sub(t,d.bass,s*4,.18)),S((I,w)=>this.bell(t,I-12,l*w,.045));return}const M=h===3;if(a%4===0&&!p&&this.kick(t,y(),M?.22:.28),h>=2&&(a===4||a===12)&&this.clap(t,.7*y(),.3),a%4===2&&this.hat(t,(h===1?.2:.3)*y(),!0),a%2===1&&h>=2&&this.hat(t,.12*y(),!1),h===1&&a%4===3&&this.hat(t,.08*y(),!1),M&&a%2===0&&this.ride(t,.07),a%4!==0&&this.bassPluck(t,d.bass,l*.9,.38*y(),M?1900:h===1?650:600+1200*g),r.gate[a]&&h>=1){const I=M?.02:h===1?.016:.028,w=M?3600:h===1?900:600+2800*g;this.stab(t,d.pad.map(R=>R+12),l*.8,I,w)}a===0&&(M||h===1)&&this.superPad(t,d.pad,s*4,M?.035:.03,M?3e3:1300),M&&S((I,w)=>this.superLead(t,I,l*w*.95,.05))}rand(){return this.seed=Math.imul(this.seed,1664525)+1013904223>>>0,this.seed/4294967296}filt(e,t,i=.7){const s=this.ctx.createBiquadFilter();return s.type=e,s.frequency.value=t,s.Q.value=i,s}g(e,t,i,s,r,a){const o=this.ctx.createGain();return o.gain.setValueAtTime(1e-4,e),o.gain.linearRampToValueAtTime(Math.max(2e-4,t),e+i),s>0&&o.gain.setValueAtTime(Math.max(2e-4,t),e+i+s),o.gain.exponentialRampToValueAtTime(1e-4,e+i+s+Math.max(.005,r)),o.connect(a),o}osc(e,t,i,s,r,a=0){const o=this.ctx.createOscillator();return o.type=e,o.frequency.setValueAtTime(t,i),a&&(o.detune.value=a),o.connect(r),o.start(i),o.stop(s),o}noiseAt(e,t,i){const s=this.ctx.createBufferSource();s.buffer=this.noise,s.connect(i),s.start(e,this.rand()*1.5),s.stop(t)}send(e,t,i){if(i<=0)return;const s=this.ctx.createGain();s.gain.value=i,e.connect(s).connect(t)}pump(e,t){const i=this.duck.gain;i.cancelScheduledValues(e),i.setValueAtTime(1,e),i.linearRampToValueAtTime(t,e+.012),i.setTargetAtTime(1,e+.03,.08)}kick(e,t,i){this.pump(e,i);const s=this.g(e,1.05*t,.002,.02,.5,this.drums),r=this.osc("sine",180,e,e+.62,s);r.frequency.exponentialRampToValueAtTime(48*1.3,e+.045),r.frequency.exponentialRampToValueAtTime(48,e+.5);const a=this.g(e,.32*t,5e-4,0,.014,this.drums),o=this.filt("highpass",3200);o.connect(a),this.noiseAt(e,e+.03,o)}clap(e,t,i){const s=this.filt("bandpass",1350,.9),r=this.ctx.createGain();r.gain.setValueAtTime(1e-4,e);for(let a=0;a<3;a++)r.gain.setValueAtTime(.8*t,e+a*.011),r.gain.exponentialRampToValueAtTime(.06,e+a*.011+.009);r.gain.setValueAtTime(.62*t,e+.034),r.gain.exponentialRampToValueAtTime(1e-4,e+.24),s.connect(r).connect(this.drums),this.noiseAt(e,e+.26,s),this.send(r,this.verb,i)}hat(e,t,i){const s=this.filt("bandpass",1e4,.9),r=this.g(e,.42*t,8e-4,0,i?.32:.05,this.drums);s.connect(this.filt("highpass",7200)).connect(r);for(const a of[2,3,4.16,5.43,6.79,8.21])this.osc("square",82*a,e,e+(i?.36:.07),s);i&&this.send(r,this.verb,.1)}ride(e,t){const i=this.filt("bandpass",7600,1.4),s=this.g(e,.3*t,.001,0,.7,this.drums);i.connect(s);for(const r of[2,3.11,4.33,5.97])this.osc("square",126*r,e,e+.75,i);this.send(s,this.verb,.15)}crash(e,t){const i=this.filt("highpass",4800),s=this.g(e,.36*t,.002,0,2.2,this.drums);i.connect(s),this.noiseAt(e,e+2.3,i);const r=this.filt("bandpass",6e3,.8),a=this.g(e,.18*t,.001,0,1.6,this.drums);r.connect(a);for(const o of[2,3,4.16,5.43,6.79,8.21])this.osc("square",94*o,e,e+1.7,r);this.send(s,this.verb,.4)}impact(e,t){const i=this.g(e,.75*t,.003,0,1.4,this.bus);this.osc("sine",82,e,e+1.5,i).frequency.exponentialRampToValueAtTime(28,e+1.2);const r=this.filt("lowpass",800),a=this.g(e,.34*t,.002,0,.9,this.bus);r.connect(a),this.noiseAt(e,e+1,r),this.send(a,this.verb,.7)}riser(e,t){const i=this.filt("bandpass",350,2.4);i.frequency.setValueAtTime(350,e),i.frequency.exponentialRampToValueAtTime(9e3,e+t);const s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.3,e+t*.97),s.gain.linearRampToValueAtTime(1e-4,e+t),i.connect(s).connect(this.bus),this.noiseAt(e,e+t+.02,i),this.send(s,this.verb,.5),this.send(s,this.echo,.2)}reverseCymbal(e,t){const i=this.filt("highpass",3800),s=this.ctx.createGain();s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.22,e+t*.98),s.gain.linearRampToValueAtTime(1e-4,e+t),i.connect(s).connect(this.drums),this.noiseAt(e,e+t+.02,i),this.send(s,this.verb,.3)}bassPluck(e,t,i,s,r){const a=this.filt("lowpass",r,2);a.frequency.setValueAtTime(r,e),a.frequency.exponentialRampToValueAtTime(Math.max(110,r*.2),e+i*.9);const o=this.g(e,s,.003,i*.45,i*.55,this.duck);a.connect(o);const l=Os(t);this.osc("sawtooth",l,e,e+i+.06,a,-6),this.osc("sawtooth",l,e,e+i+.06,a,6);const c=this.g(e,s*.75,.003,i*.5,i*.5,this.duck);this.osc("sine",l/2,e,e+i+.06,c)}sub(e,t,i,s){const r=this.g(e,s,.012,i*.7,i*.3,this.duck);this.osc("sine",Os(t),e,e+i+.05,r)}superPad(e,t,i,s,r){const a=this.filt("lowpass",r,.7);a.frequency.setValueAtTime(r*.55,e),a.frequency.linearRampToValueAtTime(r,e+i*.5);const o=this.g(e,s,Math.min(.9,i*.3),i*.4,i*.5,this.chorus);a.connect(o);const l=this.voices.length>2?[-11,0,11]:[-9,9];for(const c of t)for(const h of l)this.osc("sawtooth",Os(c),e,e+i*1.25,a,h);this.send(o,this.verb,.55)}stab(e,t,i,s,r){const a=this.filt("lowpass",r,1.1);a.frequency.setValueAtTime(r,e),a.frequency.exponentialRampToValueAtTime(Math.max(300,r*.25),e+i);const o=this.g(e,s*(4/this.voices.length),.003,i*.35,i*.65,this.duck);a.connect(o);for(const l of t)for(const c of this.voices)this.osc("sawtooth",Os(l),e,e+i+.06,a,c);this.send(o,this.verb,.3),this.send(o,this.echo,.12)}superLead(e,t,i,s){const r=this.filt("lowpass",6500,.8),a=this.g(e,s,.006,i*.7,Math.max(.1,i*.5),this.duck);r.connect(a);const o=e+i*1.4+.12,l=Os(t),c=this.voices.length>2?[-22,-10,0,10,22]:[-14,0,14];for(const u of c)this.osc("sawtooth",l,e,o,r,u);const h=this.ctx.createGain();h.gain.value=.3,h.connect(r),this.osc("sawtooth",l*2,e,o,h,4),this.send(a,this.verb,.38),this.send(a,this.echo,.3)}bell(e,t,i,s){const r=Os(t),a=e+i*1.7+.6,o=this.g(e,s,.002,0,Math.max(.6,i*1.6),this.duck),l=this.osc("sine",r,e,a,o),c=this.ctx.createOscillator();c.frequency.value=r*3.5;const h=this.ctx.createGain();h.gain.setValueAtTime(r*1.8,e),h.gain.exponentialRampToValueAtTime(r*.08,e+.7),c.connect(h).connect(l.frequency),c.start(e),c.stop(a),this.send(o,this.verb,.42),this.send(o,this.echo,.3)}}class TM{constructor(e,t){E(this,"map",_c);E(this,"muted");E(this,"volume",.8);E(this,"rate",1);E(this,"userOffset",0);E(this,"analyser",null);E(this,"ctx",null);E(this,"bus",null);E(this,"master",null);E(this,"sfxBus",null);E(this,"muffleFilter",null);E(this,"effectsVolume",.8);E(this,"buffer",null);E(this,"source",null);E(this,"synth",null);E(this,"playing",!1);E(this,"audioZero",0);E(this,"perfZero",performance.now()/1e3);E(this,"pausedAt",null);E(this,"nextStep",0);E(this,"musicSec",{intensity:0,barInSection:0,bars:1,nextIntensity:0});E(this,"timer",0);E(this,"loadId",0);E(this,"lowMemory",!1);E(this,"ready",Promise.resolve());this.audioAllowed=e,this.muted=t}get audioStarted(){return this.playing&&this.ctx!==null&&this.ctx.state==="running"}get title(){return this.map.title}async load(e,t){const i=++this.loadId;let s=_c;try{const r=await fetch(e);r.ok&&(s=yM(await r.json()))}catch{}i===this.loadId&&await this.setMap(s,i,t)}async setMap(e,t=++this.loadId,i){var r;if(this.stopSound(),this.map=e,this.ready=Promise.resolve(),this.buffer=null,this.synth=null,!this.audioAllowed)return;this.ensureContext();const s=this.ctx;if(!i&&!e.audio){this.synth=new qu(s,this.bus,((r=e.synth)==null?void 0:r.preset)??"pulse",e.bpm,this.lowMemory),this.playing&&this.pausedAt===null&&this.startSoundAt(s.currentTime);return}this.ready=(async()=>{var a;try{const o=i??await(await fetch(`./${e.audio}`)).arrayBuffer();let l=await s.decodeAudioData(o.slice(0));if(this.lowMemory&&(l.numberOfChannels>1||l.sampleRate>32e3)&&(l=await wM(l)),t!==this.loadId)return;this.buffer=l}catch(o){if(t!==this.loadId)return;console.warn("Audio failed to load; using the synth instead.",o),this.synth=new qu(s,this.bus,((a=e.synth)==null?void 0:a.preset)??"pulse",e.bpm,this.lowMemory)}this.playing&&this.pausedAt===null&&this.startSoundAt(s.currentTime)})()}ensureContext(){if(this.ctx)return;const e=navigator.audioSession;e&&(e.type="playback");const t=new AudioContext;this.ctx=t,this.bus=t.createGain(),this.analyser=t.createAnalyser(),this.analyser.fftSize=1024,this.analyser.smoothingTimeConstant=.55,this.master=t.createGain(),this.master.gain.value=this.gain,this.muffleFilter=t.createBiquadFilter(),this.muffleFilter.type="lowpass",this.muffleFilter.frequency.value=2e4;const i=t.createDynamicsCompressor();i.threshold.value=-12,i.knee.value=8,i.ratio.value=4,i.attack.value=.004,i.release.value=.22;const s=t.createWaveShaper(),r=2048,a=new Float32Array(r);for(let o=0;o<r;o++)a[o]=Math.tanh((o/(r-1)*2-1)*1.1)/Math.tanh(1.1);s.curve=a,this.bus.connect(this.muffleFilter).connect(this.analyser).connect(this.master).connect(i).connect(s).connect(t.destination),this.sfxBus=t.createGain(),this.sfxBus.gain.value=this.effectsVolume,this.sfxBus.connect(this.master)}get latency(){const e=this.ctx;return((e==null?void 0:e.outputLatency)||(e==null?void 0:e.baseLatency)||0)+this.userOffset}time(){return this.pausedAt!==null?this.pausedAt:this.audioStarted?this.ctx.currentTime-this.audioZero-this.latency:(performance.now()/1e3-this.perfZero)*this.rate}beat(){return this.timeToBeat(this.time())}timeToBeat(e){return(e-this.map.offset)*this.map.bpm/60}beatToTime(e){return this.map.offset+e*60/this.map.bpm}sectionAtBeat(e){return ul(this.map,e)}section(){return this.sectionAtBeat(this.beat())}sectionStartBeat(e){var t;return((t=this.map.sections.find(i=>i.name===e))==null?void 0:t.start)??0}startAudio(){if(!this.audioAllowed||this.playing||this.pausedAt!==null)return;this.ensureContext();const e=this.ctx,t=this.time();e.resume().then(()=>{this.playing||this.pausedAt!==null||(this.playing=!0,this.audioZero=e.currentTime-this.latency-t,this.startSoundAt(e.currentTime))})}startSoundAt(e){const t=this.ctx,i=e-this.audioZero;if(this.buffer){const s=t.createBufferSource();s.buffer=this.buffer,s.loop=!0,s.loopStart=this.map.offset,s.loopEnd=Math.min(this.buffer.duration,this.map.offset+this.map.loopBeats*60/this.map.bpm),s.connect(this.bus),s.start(e,SM(this.map,i)),this.source=s}else this.nextStep=Math.ceil(this.timeToBeat(i)*4),clearInterval(this.timer),this.timer=window.setInterval(()=>this.schedule(),25)}stopSound(){var e,t;clearInterval(this.timer);try{(e=this.source)==null||e.stop()}catch{}(t=this.source)==null||t.disconnect(),this.source=null}get gain(){return this.muted?0:this.volume*.6}setMuted(e){this.muted=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.gain,this.ctx.currentTime,.02)}sfxOutput(){return this.audioStarted&&this.sfxBus?{ctx:this.ctx,out:this.sfxBus}:null}muffle(e){if(!this.muffleFilter||!this.ctx)return;const t=this.muffleFilter.frequency;t.cancelScheduledValues(this.ctx.currentTime),t.setTargetAtTime(e?380:2e4,this.ctx.currentTime,e?.12:.05)}setEffectsVolume(e){this.effectsVolume=e,this.sfxBus&&this.ctx&&this.sfxBus.gain.setTargetAtTime(e,this.ctx.currentTime,.02)}setVolume(e){this.volume=e,this.master&&this.ctx&&this.master.gain.setTargetAtTime(this.gain,this.ctx.currentTime,.02)}pause(){var e;this.pausedAt===null&&(this.pausedAt=this.time(),(e=this.ctx)==null||e.suspend())}resume(){var t;if(this.pausedAt===null)return;const e=this.pausedAt;this.pausedAt=null,this.perfZero=performance.now()/1e3-e/this.rate,(t=this.ctx)==null||t.resume()}restart(e=0){const t=this.beatToTime(e);if(this.pausedAt=null,this.perfZero=performance.now()/1e3-t/this.rate,!this.ctx||!this.playing)return;const i=this.ctx;this.stopSound();const s=()=>{const r=i.currentTime+.05;this.audioZero=r-t,this.startSoundAt(r)};i.state==="running"?s():i.resume().then(s)}schedule(){const e=this.ctx;if(!this.synth||e.state!=="running")return;const t=60/this.map.bpm,i=e.currentTime+.12;for(let s=0;s<64;s++){const r=this.audioZero+this.beatToTime(this.nextStep/4);if(r>i)break;if(r>=e.currentTime-.01){const a=ul(this.map,this.nextStep/4);this.musicSec.intensity=a.intensity,this.musicSec.barInSection=a.barInSection,this.musicSec.bars=a.bars,this.musicSec.nextIntensity=ul(this.map,a.end+.01).intensity,this.synth.play(this.nextStep,r,this.musicSec,t)}this.nextStep++}}}async function wM(n){const t=new OfflineAudioContext(1,Math.ceil(n.duration*32e3),32e3),i=t.createBufferSource();return i.buffer=n,i.connect(t.destination),i.start(),t.startRendering()}const J=(n,e="",t="")=>{const i=document.createElement(n);return e&&(i.className=e),t&&(i.textContent=t),i};let $a=()=>{};function AM(n){$a=n}class Ua{constructor(e){E(this,"root",J("div","list"));E(this,"rows",[]);E(this,"focus",0);this.items=e,e.forEach((t,i)=>{const s=J("button",`item${t.kind==="action"&&t.primary?" primary":""}`);s.type="button",s.addEventListener("pointerenter",()=>this.setFocus(i)),s.addEventListener("click",r=>{if(this.setFocus(i),t.kind==="choice"){const a=s.getBoundingClientRect();t.step(r.clientX<a.left+a.width*.55?-1:1),this.refresh()}else t.kind==="toggle"?(t.set(!t.get()),this.refresh()):t.kind==="action"&&($a("select"),t.run())}),this.rows.push(s),this.root.appendChild(s)}),this.refresh()}setFocus(e){const t=(e+this.items.length)%this.items.length;t!==this.focus&&$a("move"),this.focus=t,this.rows.forEach((i,s)=>i.classList.toggle("focus",s===this.focus))}refresh(){this.items.forEach((e,t)=>{var a;const i=this.rows[t];if(e.kind==="slider"&&i.querySelector("input")===document.activeElement){i.querySelector(".value span").textContent=e.format(e.get());return}i.replaceChildren(J("span","",e.label));const r=J("span","value");if(e.kind==="action"&&e.detail&&(r.textContent=e.detail()),e.kind==="choice"){const o=(a=e.locked)==null?void 0:a.call(e);r.append(J("span","arrow","‹"),J("span","",e.value()),J("span","arrow","›")),o&&r.append(J("span","locked",o))}if(e.kind==="toggle"&&(r.textContent=e.get()?"ON":"OFF"),e.kind==="slider"){const o=J("input");o.type="range",o.min=String(e.min),o.max=String(e.max),o.step=String(e.step),o.value=String(e.get()),o.setAttribute("aria-label",e.label),o.addEventListener("input",()=>{e.set(Number(o.value)),r.querySelector("span").textContent=e.format(e.get())}),o.addEventListener("click",l=>l.stopPropagation()),r.append(o,J("span","num",e.format(e.get())))}i.appendChild(r)}),this.setFocus(this.focus)}key(e){const t=this.items[this.focus];if(e==="arrowdown"||e==="s")this.setFocus(this.focus+1);else if(e==="arrowup"||e==="w")this.setFocus(this.focus-1);else if(e==="arrowleft"||e==="arrowright"||e==="a"||e==="d"){const i=e==="arrowleft"||e==="a"?-1:1;if(t.kind==="choice")t.step(i);else if(t.kind==="slider")t.set(Math.min(t.max,Math.max(t.min,t.get()+i*t.step)));else if(t.kind==="toggle")t.set(!t.get());else return!1;this.refresh()}else if(e==="enter"||e===" ")if(t.kind==="action")$a("select"),t.run();else if(t.kind==="toggle")t.set(!t.get()),this.refresh();else if(t.kind==="choice")t.step(1),this.refresh();else return!1;else return!1;return!0}}class RM{constructor(){E(this,"current",null);E(this,"openingEvent");addEventListener("keydown",e=>{if(!this.current||e===this.openingEvent)return;const t=e.key.toLowerCase();if(!(e.target instanceof HTMLInputElement&&e.target.type==="text"&&t!=="escape")){if(t==="escape"||t==="backspace"){this.current.back&&(e.preventDefault(),this.current.back());return}this.current.list.key(t)&&e.preventDefault()}})}show(e){var t;this.current&&this.current!==e&&(this.current.root.hidden=!0),this.current=e,this.openingEvent=window.event,e&&(e.root.hidden=!1,e.list.refresh(),(t=e.onShow)==null||t.call(e))}}const CM={good:900,hot:1150,bad:1e3,info:1250,hero:1700},Yu=4,PM=/^(.*?)\s*([+-][\d,]+|×\d+(?:→×\d+)?)$/;class LM{constructor(e,t){E(this,"root",J("div","layer hud"));E(this,"score",J("div","hud-score","0"));E(this,"sector",J("div","hud-sector"));E(this,"mult",J("div","hud-mult","×1"));E(this,"chainBar",J("i"));E(this,"flux",J("div","hud-flux"));E(this,"fluxBar",J("i"));E(this,"fluxLabel",J("div","hud-fluxlabel","FLUX"));E(this,"actionPops",[]);E(this,"infoPop");E(this,"heroPop");E(this,"pauseButton",J("button","hud-pause","II"));E(this,"dev",null);E(this,"lastScore",-1);E(this,"last",{heat:-1,sector:"",mult:-1,chain:-1,flux:-1,label:"",pos:-1,gap:"",count:"",banner:"",keys:""});E(this,"race",null);const i=J("div","hud-top"),s=J("div","hud-chain"),r=J("div","hud-chainbar");r.appendChild(this.chainBar),s.append(this.mult,r),i.append(this.score,this.sector,s);const a=J("div","hud-bottom");this.flux.appendChild(this.fluxBar),a.append(this.flux,this.fluxLabel),this.pauseButton.type="button",this.pauseButton.setAttribute("aria-label","Pause"),this.pauseButton.dataset.hit="";for(let o=0;o<Yu;o++)this.actionPops.push(this.makePop("pop"));this.infoPop=this.makePop("pop-info"),this.heroPop=this.makePop("pop-hero"),this.root.append(i,a,...this.actionPops.map(o=>o.el),this.infoPop.el,this.heroPop.el,this.pauseButton),t&&(this.dev=J("div","dev-stats"),this.root.appendChild(this.dev)),e.appendChild(this.root)}set visible(e){this.root.hidden=!e}setRegion(e,t){this.root.style.left=`${e*100}%`,this.root.style.right="auto",this.root.style.width=`${t*100}%`}setRace(e,t=""){if(e===null){if(this.race)for(const i of[this.race.tag,this.race.box,this.race.bar,this.race.count,this.race.banner,this.race.keys])i.remove();this.race=null,this.score.hidden=!1;return}if(!this.race){const i=J("div","hud-tag"),s=J("div","hud-race"),r=J("div","hud-pos"),a=J("div","hud-gap");s.append(r,a);const o=J("div","hud-progress");o.appendChild(J("b"));const l=[],c=J("div","hud-count"),h=J("div","hud-banner"),u=J("div","hud-keys");this.root.append(i,s,o,c,h,u),this.race={tag:i,box:s,pos:r,gap:a,bar:o,marks:l,bar2:o,count:c,banner:h,keys:u}}this.race.tag.textContent=e,this.race.tag.hidden=e==="",this.race.tag.style.color=t,this.score.hidden=!0}update(e){const t=Math.floor(e.score);t!==this.lastScore&&(this.score.textContent=t.toLocaleString("en-US"),this.lastScore=t);const i=this.last;e.sectorLabel!==i.sector&&(this.sector.textContent=i.sector=e.sectorLabel),e.mult!==i.mult&&(this.mult.textContent=`×${i.mult=e.mult}`),e.heat!==i.heat&&(this.mult.dataset.heat=String(i.heat=e.heat));const s=Math.round(e.chainLeft*200)/2;s!==i.chain&&(this.chainBar.style.width=`${i.chain=s}%`);const r=Math.round(e.flux*200)/2;r!==i.flux&&(this.fluxBar.style.width=`${i.flux=r}%`);const a=e.flux>=1&&!e.overdrive,o=e.overdrive?"OVERDRIVE":a?e.touch?"OVERDRIVE READY · DOUBLE TAP":"OVERDRIVE READY":"FLUX";o!==i.label&&(i.label=o,this.flux.classList.toggle("ready",a),this.fluxLabel.classList.toggle("ready",a),this.fluxLabel.classList.toggle("active",e.overdrive),this.fluxLabel.textContent=o)}updateRace(e){const t=this.race;if(!t)return;const i=this.last;for(e.position!==i.pos&&(i.pos=e.position,t.pos.replaceChildren(String(e.position),J("small","",["ST","ND","RD"][e.position-1]??"TH")),t.pos.style.color=e.position===1?"var(--gold)":"var(--text)"),e.gap!==i.gap&&(t.gap.textContent=i.gap=e.gap);t.marks.length<e.progress.length;)t.bar2.appendChild(t.marks[t.marks.push(J("i"))-1]);t.marks.forEach((s,r)=>s.hidden=r>=e.progress.length),e.progress.forEach((s,r)=>{const a=t.marks[r];a.style.top=`${(1-Math.min(1,Math.max(0,s)))*100}%`,a.style.background=e.colors[r],a.style.zIndex=r===e.self?"2":"1",a.style.opacity=r===e.self?"1":"0.7"}),e.countdown!==i.count&&(t.count.textContent=i.count=e.countdown),e.banner!==i.banner&&(t.banner.textContent=i.banner=e.banner),e.keys!==i.keys&&(t.keys.textContent=i.keys=e.keys)}heatPulse(){this.mult.classList.remove("pulse"),this.mult.offsetWidth,this.mult.classList.add("pulse")}devText(e){this.dev&&(this.dev.textContent=e)}makePop(e){const t=J("div",e);return t.hidden=!0,t.setAttribute("aria-hidden","true"),{el:t,stack:0,timer:0}}show(e,t,i){clearTimeout(e.timer),e.el.hidden=!0,e.el.dataset.kind=t,e.el.replaceChildren(),i(e.el),e.el.offsetWidth,e.el.hidden=!1,e.timer=window.setTimeout(()=>e.el.hidden=!0,CM[t])}flash(e,t,i={}){if(t==="hero"){const[o,l]=e.split(" · ");this.show(this.heroPop,t,c=>{c.dataset.tone=i.tone??"accent";const h=J("b");[...o].forEach((u,d)=>{const f=J("span","",u===" "?" ":u);f.style.setProperty("--i",String(d)),h.appendChild(f)}),c.append(J("i","pop-band"),h),l&&c.appendChild(J("small","",l))});return}if(t==="info"){this.show(this.infoPop,t,o=>o.appendChild(J("b","",e)));return}const s=this.actionPops.filter(o=>!o.el.hidden).sort((o,l)=>o.stack-l.stack);for(const o of s)o.stack++,o.el.style.setProperty("--stack",String(o.stack)),o.stack>=Yu-1&&(o.el.hidden=!0);const r=this.actionPops.find(o=>o.el.hidden)??s[s.length-1];r.stack=0,r.el.style.setProperty("--stack","0"),r.el.style.setProperty("--x",`${Math.max(-1,Math.min(1,i.side??0))*9}cqw`);const a=PM.exec(e);this.show(r,t,o=>{const l=J("div","pop-in");l.appendChild(J("b","",a?a[1]:e)),a&&l.appendChild(J("span","",a[2])),o.appendChild(l)})}}function DM(n){const e=new eo,t=new it(new $r(50,32,16),new Ut({side:Ft,vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:"varying vec3 vD; void main(){ float h = vD.y;vec3 top = vec3(0.03, 0.05, 0.09); vec3 hor = vec3(0.12, 0.42, 0.42); vec3 bot = vec3(0.02, 0.025, 0.03);vec3 c = h > 0.0 ? mix(hor, top, smoothstep(0.0, 0.35, h)) : mix(hor * 0.4, bot, smoothstep(0.0, 0.15, -h));gl_FragColor = vec4(c, 1.0); }"}));e.add(t);const i=new Ht({color:new Le(1,1.05,1.1)});for(const[a,o,l,c]of[[-12,30,-10,18],[14,26,8,10],[0,34,16,24]]){const h=new it(new Wi(c,2.5),i);h.position.set(a,o,l),h.lookAt(0,0,0),e.add(h)}const s=new cc(n),r=s.fromScene(e,.02).texture;return s.dispose(),r}/**
 * postprocessing v6.36.4 build Tue Nov 05 2024
 * https://github.com/pmndrs/postprocessing
 * Copyright 2015-2024 Raoul van Rüschen
 * @license Zlib
 */var fl=1/1e3,IM=1e3,UM=class{constructor(){this.startTime=performance.now(),this.previousTime=0,this.currentTime=0,this._delta=0,this._elapsed=0,this._fixedDelta=1e3/60,this.timescale=1,this.useFixedDelta=!1,this._autoReset=!1}get autoReset(){return this._autoReset}set autoReset(n){typeof document<"u"&&document.hidden!==void 0&&(n?document.addEventListener("visibilitychange",this):document.removeEventListener("visibilitychange",this),this._autoReset=n)}get delta(){return this._delta*fl}get fixedDelta(){return this._fixedDelta*fl}set fixedDelta(n){this._fixedDelta=n*IM}get elapsed(){return this._elapsed*fl}update(n){this.useFixedDelta?this._delta=this.fixedDelta:(this.previousTime=this.currentTime,this.currentTime=(n!==void 0?n:performance.now())-this.startTime,this._delta=this.currentTime-this.previousTime),this._delta*=this.timescale,this._elapsed+=this._delta}reset(){this._delta=0,this._elapsed=0,this.currentTime=performance.now()-this.startTime}getDelta(){return this.delta}getElapsed(){return this.elapsed}handleEvent(n){document.hidden||(this.currentTime=performance.now()-this.startTime)}dispose(){this.autoReset=!1}},NM=(()=>{const n=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),e=new Float32Array([0,0,2,0,0,2]),t=new Ct;return t.setAttribute("position",new At(n,3)),t.setAttribute("uv",new At(e,2)),t})(),Ln=class Mc{static get fullscreenGeometry(){return NM}constructor(e="Pass",t=new eo,i=new Ic){this.name=e,this.renderer=null,this.scene=t,this.camera=i,this.screen=null,this.rtt=!0,this.needsSwap=!0,this.needsDepthTexture=!1,this.enabled=!0}get renderToScreen(){return!this.rtt}set renderToScreen(e){if(this.rtt===e){const t=this.fullscreenMaterial;t!==null&&(t.needsUpdate=!0),this.rtt=!e}}set mainScene(e){}set mainCamera(e){}setRenderer(e){this.renderer=e}isEnabled(){return this.enabled}setEnabled(e){this.enabled=e}get fullscreenMaterial(){return this.screen!==null?this.screen.material:null}set fullscreenMaterial(e){let t=this.screen;t!==null?t.material=e:(t=new it(Mc.fullscreenGeometry,e),t.frustumCulled=!1,this.scene===null&&(this.scene=new eo),this.scene.add(t),this.screen=t)}getFullscreenMaterial(){return this.fullscreenMaterial}setFullscreenMaterial(e){this.fullscreenMaterial=e}getDepthTexture(){return null}setDepthTexture(e,t=qr){}render(e,t,i,s,r){throw new Error("Render method not implemented!")}setSize(e,t){}initialize(e,t,i){}dispose(){for(const e of Object.keys(this)){const t=this[e];(t instanceof Jt||t instanceof Ai||t instanceof Wt||t instanceof Mc)&&this[e].dispose()}this.fullscreenMaterial!==null&&this.fullscreenMaterial.dispose()}},FM=class extends Ln{constructor(){super("ClearMaskPass",null,null),this.needsSwap=!1}render(n,e,t,i,s){const r=n.state.buffers.stencil;r.setLocked(!1),r.setTest(!1)}},OM=`#include <common>
#include <dithering_pars_fragment>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
uniform float opacity;varying vec2 vUv;void main(){vec4 texel=texture2D(inputBuffer,vUv);gl_FragColor=opacity*texel;
#include <colorspace_fragment>
#include <dithering_fragment>
}`,Qc="varying vec2 vUv;void main(){vUv=position.xy*0.5+0.5;gl_Position=vec4(position.xy,1.0,1.0);}",md=class extends Ut{constructor(){super({name:"CopyMaterial",uniforms:{inputBuffer:new Ke(null),opacity:new Ke(1)},blending:ln,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:OM,vertexShader:Qc})}set inputBuffer(n){this.uniforms.inputBuffer.value=n}setInputBuffer(n){this.uniforms.inputBuffer.value=n}getOpacity(n){return this.uniforms.opacity.value}setOpacity(n){this.uniforms.opacity.value=n}},gd=class extends Ln{constructor(n,e=!0){super("CopyPass"),this.fullscreenMaterial=new md,this.needsSwap=!1,this.renderTarget=n,n===void 0&&(this.renderTarget=new Jt(1,1,{minFilter:gn,magFilter:gn,stencilBuffer:!1,depthBuffer:!1}),this.renderTarget.texture.name="CopyPass.Target"),this.autoResize=e}get resize(){return this.autoResize}set resize(n){this.autoResize=n}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}setAutoResizeEnabled(n){this.autoResize=n}render(n,e,t,i,s){this.fullscreenMaterial.inputBuffer=e.texture,n.setRenderTarget(this.renderToScreen?null:this.renderTarget),n.render(this.scene,this.camera)}setSize(n,e){this.autoResize&&this.renderTarget.setSize(n,e)}initialize(n,e,t){t!==void 0&&(this.renderTarget.texture.type=t,t!==rn?this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1":n!==null&&n.outputColorSpace===vt&&(this.renderTarget.texture.colorSpace=vt))}},$u=new Le,vd=class extends Ln{constructor(n=!0,e=!0,t=!1){super("ClearPass",null,null),this.needsSwap=!1,this.color=n,this.depth=e,this.stencil=t,this.overrideClearColor=null,this.overrideClearAlpha=-1}setClearFlags(n,e,t){this.color=n,this.depth=e,this.stencil=t}getOverrideClearColor(){return this.overrideClearColor}setOverrideClearColor(n){this.overrideClearColor=n}getOverrideClearAlpha(){return this.overrideClearAlpha}setOverrideClearAlpha(n){this.overrideClearAlpha=n}render(n,e,t,i,s){const r=this.overrideClearColor,a=this.overrideClearAlpha,o=n.getClearAlpha(),l=r!==null,c=a>=0;l?(n.getClearColor($u),n.setClearColor(r,c?a:o)):c&&n.setClearAlpha(a),n.setRenderTarget(this.renderToScreen?null:e),n.clear(this.color,this.depth,this.stencil),l?n.setClearColor($u,o):c&&n.setClearAlpha(o)}},BM=class extends Ln{constructor(n,e){super("MaskPass",n,e),this.needsSwap=!1,this.clearPass=new vd(!1,!1,!0),this.inverse=!1}set mainScene(n){this.scene=n}set mainCamera(n){this.camera=n}get inverted(){return this.inverse}set inverted(n){this.inverse=n}get clear(){return this.clearPass.enabled}set clear(n){this.clearPass.enabled=n}getClearPass(){return this.clearPass}isInverted(){return this.inverted}setInverted(n){this.inverted=n}render(n,e,t,i,s){const r=n.getContext(),a=n.state.buffers,o=this.scene,l=this.camera,c=this.clearPass,h=this.inverted?0:1,u=1-h;a.color.setMask(!1),a.depth.setMask(!1),a.color.setLocked(!0),a.depth.setLocked(!0),a.stencil.setTest(!0),a.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.stencil.setFunc(r.ALWAYS,h,4294967295),a.stencil.setClear(u),a.stencil.setLocked(!0),this.clearPass.enabled&&(this.renderToScreen?c.render(n,null):(c.render(n,e),c.render(n,t))),this.renderToScreen?(n.setRenderTarget(null),n.render(o,l)):(n.setRenderTarget(e),n.render(o,l),n.setRenderTarget(t),n.render(o,l)),a.color.setLocked(!1),a.depth.setLocked(!1),a.stencil.setLocked(!1),a.stencil.setFunc(r.EQUAL,1,4294967295),a.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.stencil.setLocked(!0)}},zM=class{constructor(n=null,{depthBuffer:e=!0,stencilBuffer:t=!1,multisampling:i=0,frameBufferType:s}={}){this.renderer=null,this.inputBuffer=this.createBuffer(e,t,s,i),this.outputBuffer=this.inputBuffer.clone(),this.copyPass=new gd,this.depthTexture=null,this.passes=[],this.timer=new UM,this.autoRenderToScreen=!0,this.setRenderer(n)}get multisampling(){return this.inputBuffer.samples||0}set multisampling(n){const e=this.inputBuffer,t=this.multisampling;t>0&&n>0?(this.inputBuffer.samples=n,this.outputBuffer.samples=n,this.inputBuffer.dispose(),this.outputBuffer.dispose()):t!==n&&(this.inputBuffer.dispose(),this.outputBuffer.dispose(),this.inputBuffer=this.createBuffer(e.depthBuffer,e.stencilBuffer,e.texture.type,n),this.inputBuffer.depthTexture=this.depthTexture,this.outputBuffer=this.inputBuffer.clone())}getTimer(){return this.timer}getRenderer(){return this.renderer}setRenderer(n){if(this.renderer=n,n!==null){const e=n.getSize(new ee),t=n.getContext().getContextAttributes().alpha,i=this.inputBuffer.texture.type;i===rn&&n.outputColorSpace===vt&&(this.inputBuffer.texture.colorSpace=vt,this.outputBuffer.texture.colorSpace=vt,this.inputBuffer.dispose(),this.outputBuffer.dispose()),n.autoClear=!1,this.setSize(e.width,e.height);for(const s of this.passes)s.initialize(n,t,i)}}replaceRenderer(n,e=!0){const t=this.renderer,i=t.domElement.parentNode;return this.setRenderer(n),e&&i!==null&&(i.removeChild(t.domElement),i.appendChild(n.domElement)),t}createDepthTexture(){const n=this.depthTexture=new Fc;return this.inputBuffer.depthTexture=n,this.inputBuffer.dispose(),this.inputBuffer.stencilBuffer?(n.format=ds,n.type=fs):n.type=Hi,n}deleteDepthTexture(){if(this.depthTexture!==null){this.depthTexture.dispose(),this.depthTexture=null,this.inputBuffer.depthTexture=null,this.inputBuffer.dispose();for(const n of this.passes)n.setDepthTexture(null)}}createBuffer(n,e,t,i){const s=this.renderer,r=s===null?new ee:s.getDrawingBufferSize(new ee),a={minFilter:gn,magFilter:gn,stencilBuffer:e,depthBuffer:n,type:t},o=new Jt(r.width,r.height,a);return i>0&&(o.ignoreDepthForMultisampleCopy=!1,o.samples=i),t===rn&&s!==null&&s.outputColorSpace===vt&&(o.texture.colorSpace=vt),o.texture.name="EffectComposer.Buffer",o.texture.generateMipmaps=!1,o}setMainScene(n){for(const e of this.passes)e.mainScene=n}setMainCamera(n){for(const e of this.passes)e.mainCamera=n}addPass(n,e){const t=this.passes,i=this.renderer,s=i.getDrawingBufferSize(new ee),r=i.getContext().getContextAttributes().alpha,a=this.inputBuffer.texture.type;if(n.setRenderer(i),n.setSize(s.width,s.height),n.initialize(i,r,a),this.autoRenderToScreen&&(t.length>0&&(t[t.length-1].renderToScreen=!1),n.renderToScreen&&(this.autoRenderToScreen=!1)),e!==void 0?t.splice(e,0,n):t.push(n),this.autoRenderToScreen&&(t[t.length-1].renderToScreen=!0),n.needsDepthTexture||this.depthTexture!==null)if(this.depthTexture===null){const o=this.createDepthTexture();for(n of t)n.setDepthTexture(o)}else n.setDepthTexture(this.depthTexture)}removePass(n){const e=this.passes,t=e.indexOf(n);if(t!==-1&&e.splice(t,1).length>0){if(this.depthTexture!==null){const r=(o,l)=>o||l.needsDepthTexture;e.reduce(r,!1)||(n.getDepthTexture()===this.depthTexture&&n.setDepthTexture(null),this.deleteDepthTexture())}this.autoRenderToScreen&&t===e.length&&(n.renderToScreen=!1,e.length>0&&(e[e.length-1].renderToScreen=!0))}}removeAllPasses(){const n=this.passes;this.deleteDepthTexture(),n.length>0&&(this.autoRenderToScreen&&(n[n.length-1].renderToScreen=!1),this.passes=[])}render(n){const e=this.renderer,t=this.copyPass;let i=this.inputBuffer,s=this.outputBuffer,r=!1,a,o,l;n===void 0&&(this.timer.update(),n=this.timer.getDelta());for(const c of this.passes)c.enabled&&(c.render(e,i,s,n,r),c.needsSwap&&(r&&(t.renderToScreen=c.renderToScreen,a=e.getContext(),o=e.state.buffers.stencil,o.setFunc(a.NOTEQUAL,1,4294967295),t.render(e,i,s,n,r),o.setFunc(a.EQUAL,1,4294967295)),l=i,i=s,s=l),c instanceof BM?r=!0:c instanceof FM&&(r=!1))}setSize(n,e,t){const i=this.renderer,s=i.getSize(new ee);(n===void 0||e===void 0)&&(n=s.width,e=s.height),(s.width!==n||s.height!==e)&&i.setSize(n,e,t);const r=i.getDrawingBufferSize(new ee);this.inputBuffer.setSize(r.width,r.height),this.outputBuffer.setSize(r.width,r.height);for(const a of this.passes)a.setSize(r.width,r.height)}reset(){this.dispose(),this.autoRenderToScreen=!0}dispose(){for(const n of this.passes)n.dispose();this.passes=[],this.inputBuffer!==null&&this.inputBuffer.dispose(),this.outputBuffer!==null&&this.outputBuffer.dispose(),this.deleteDepthTexture(),this.copyPass.dispose(),this.timer.dispose(),Ln.fullscreenGeometry.dispose()}},hs={NONE:0,DEPTH:1,CONVOLUTION:2},lt={FRAGMENT_HEAD:"FRAGMENT_HEAD",FRAGMENT_MAIN_UV:"FRAGMENT_MAIN_UV",FRAGMENT_MAIN_IMAGE:"FRAGMENT_MAIN_IMAGE",VERTEX_HEAD:"VERTEX_HEAD",VERTEX_MAIN_SUPPORT:"VERTEX_MAIN_SUPPORT"},kM=class{constructor(){this.shaderParts=new Map([[lt.FRAGMENT_HEAD,null],[lt.FRAGMENT_MAIN_UV,null],[lt.FRAGMENT_MAIN_IMAGE,null],[lt.VERTEX_HEAD,null],[lt.VERTEX_MAIN_SUPPORT,null]]),this.defines=new Map,this.uniforms=new Map,this.blendModes=new Map,this.extensions=new Set,this.attributes=hs.NONE,this.varyings=new Set,this.uvTransformation=!1,this.readDepth=!1,this.colorSpace=Vi}},dl=!1,Zu=class{constructor(n=null){this.originalMaterials=new Map,this.material=null,this.materials=null,this.materialsBackSide=null,this.materialsDoubleSide=null,this.materialsFlatShaded=null,this.materialsFlatShadedBackSide=null,this.materialsFlatShadedDoubleSide=null,this.setMaterial(n),this.meshCount=0,this.replaceMaterial=e=>{if(e.isMesh){let t;if(e.material.flatShading)switch(e.material.side){case nn:t=this.materialsFlatShadedDoubleSide;break;case Ft:t=this.materialsFlatShadedBackSide;break;default:t=this.materialsFlatShaded;break}else switch(e.material.side){case nn:t=this.materialsDoubleSide;break;case Ft:t=this.materialsBackSide;break;default:t=this.materials;break}this.originalMaterials.set(e,e.material),e.isSkinnedMesh?e.material=t[2]:e.isInstancedMesh?e.material=t[1]:e.material=t[0],++this.meshCount}}}cloneMaterial(n){if(!(n instanceof Ut))return n.clone();const e=n.uniforms,t=new Map;for(const s in e){const r=e[s].value;r.isRenderTargetTexture&&(e[s].value=null,t.set(s,r))}const i=n.clone();for(const s of t)e[s[0]].value=s[1],i.uniforms[s[0]].value=s[1];return i}setMaterial(n){if(this.disposeMaterials(),this.material=n,n!==null){const e=this.materials=[this.cloneMaterial(n),this.cloneMaterial(n),this.cloneMaterial(n)];for(const t of e)t.uniforms=Object.assign({},n.uniforms),t.side=Ei;e[2].skinning=!0,this.materialsBackSide=e.map(t=>{const i=this.cloneMaterial(t);return i.uniforms=Object.assign({},n.uniforms),i.side=Ft,i}),this.materialsDoubleSide=e.map(t=>{const i=this.cloneMaterial(t);return i.uniforms=Object.assign({},n.uniforms),i.side=nn,i}),this.materialsFlatShaded=e.map(t=>{const i=this.cloneMaterial(t);return i.uniforms=Object.assign({},n.uniforms),i.flatShading=!0,i}),this.materialsFlatShadedBackSide=e.map(t=>{const i=this.cloneMaterial(t);return i.uniforms=Object.assign({},n.uniforms),i.flatShading=!0,i.side=Ft,i}),this.materialsFlatShadedDoubleSide=e.map(t=>{const i=this.cloneMaterial(t);return i.uniforms=Object.assign({},n.uniforms),i.flatShading=!0,i.side=nn,i})}}render(n,e,t){const i=n.shadowMap.enabled;if(n.shadowMap.enabled=!1,dl){const s=this.originalMaterials;this.meshCount=0,e.traverse(this.replaceMaterial),n.render(e,t);for(const r of s)r[0].material=r[1];this.meshCount!==s.size&&s.clear()}else{const s=e.overrideMaterial;e.overrideMaterial=this.material,n.render(e,t),e.overrideMaterial=s}n.shadowMap.enabled=i}disposeMaterials(){if(this.material!==null){const n=this.materials.concat(this.materialsBackSide).concat(this.materialsDoubleSide).concat(this.materialsFlatShaded).concat(this.materialsFlatShadedBackSide).concat(this.materialsFlatShadedDoubleSide);for(const e of n)e.dispose()}}dispose(){this.originalMaterials.clear(),this.disposeMaterials()}static get workaroundEnabled(){return dl}static set workaroundEnabled(n){dl=n}},Fi=-1,ni=class extends wi{constructor(n,e=Fi,t=Fi,i=1){super(),this.resizable=n,this.baseSize=new ee(1,1),this.preferredSize=new ee(e,t),this.target=this.preferredSize,this.s=i,this.effectiveSize=new ee,this.addEventListener("change",()=>this.updateEffectiveSize()),this.updateEffectiveSize()}updateEffectiveSize(){const n=this.baseSize,e=this.preferredSize,t=this.effectiveSize,i=this.scale;e.width!==Fi?t.width=e.width:e.height!==Fi?t.width=Math.round(e.height*(n.width/Math.max(n.height,1))):t.width=Math.round(n.width*i),e.height!==Fi?t.height=e.height:e.width!==Fi?t.height=Math.round(e.width/Math.max(n.width/Math.max(n.height,1),1)):t.height=Math.round(n.height*i)}get width(){return this.effectiveSize.width}set width(n){this.preferredWidth=n}get height(){return this.effectiveSize.height}set height(n){this.preferredHeight=n}getWidth(){return this.width}getHeight(){return this.height}get scale(){return this.s}set scale(n){this.s!==n&&(this.s=n,this.preferredSize.setScalar(Fi),this.dispatchEvent({type:"change"}),this.resizable.setSize(this.baseSize.width,this.baseSize.height))}getScale(){return this.scale}setScale(n){this.scale=n}get baseWidth(){return this.baseSize.width}set baseWidth(n){this.baseSize.width!==n&&(this.baseSize.width=n,this.dispatchEvent({type:"change"}),this.resizable.setSize(this.baseSize.width,this.baseSize.height))}getBaseWidth(){return this.baseWidth}setBaseWidth(n){this.baseWidth=n}get baseHeight(){return this.baseSize.height}set baseHeight(n){this.baseSize.height!==n&&(this.baseSize.height=n,this.dispatchEvent({type:"change"}),this.resizable.setSize(this.baseSize.width,this.baseSize.height))}getBaseHeight(){return this.baseHeight}setBaseHeight(n){this.baseHeight=n}setBaseSize(n,e){(this.baseSize.width!==n||this.baseSize.height!==e)&&(this.baseSize.set(n,e),this.dispatchEvent({type:"change"}),this.resizable.setSize(this.baseSize.width,this.baseSize.height))}get preferredWidth(){return this.preferredSize.width}set preferredWidth(n){this.preferredSize.width!==n&&(this.preferredSize.width=n,this.dispatchEvent({type:"change"}),this.resizable.setSize(this.baseSize.width,this.baseSize.height))}getPreferredWidth(){return this.preferredWidth}setPreferredWidth(n){this.preferredWidth=n}get preferredHeight(){return this.preferredSize.height}set preferredHeight(n){this.preferredSize.height!==n&&(this.preferredSize.height=n,this.dispatchEvent({type:"change"}),this.resizable.setSize(this.baseSize.width,this.baseSize.height))}getPreferredHeight(){return this.preferredHeight}setPreferredHeight(n){this.preferredHeight=n}setPreferredSize(n,e){(this.preferredSize.width!==n||this.preferredSize.height!==e)&&(this.preferredSize.set(n,e),this.dispatchEvent({type:"change"}),this.resizable.setSize(this.baseSize.width,this.baseSize.height))}copy(n){this.s=n.scale,this.baseSize.set(n.baseWidth,n.baseHeight),this.preferredSize.set(n.preferredWidth,n.preferredHeight),this.dispatchEvent({type:"change"}),this.resizable.setSize(this.baseSize.width,this.baseSize.height)}static get AUTO_SIZE(){return Fi}},tt={ADD:0,ALPHA:1,AVERAGE:2,COLOR:3,COLOR_BURN:4,COLOR_DODGE:5,DARKEN:6,DIFFERENCE:7,DIVIDE:8,DST:9,EXCLUSION:10,HARD_LIGHT:11,HARD_MIX:12,HUE:13,INVERT:14,INVERT_RGB:15,LIGHTEN:16,LINEAR_BURN:17,LINEAR_DODGE:18,LINEAR_LIGHT:19,LUMINOSITY:20,MULTIPLY:21,NEGATION:22,NORMAL:23,OVERLAY:24,PIN_LIGHT:25,REFLECT:26,SATURATION:27,SCREEN:28,SOFT_LIGHT:29,SRC:30,SUBTRACT:31,VIVID_LIGHT:32},GM="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,x+y,opacity);}",HM="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,y,min(y.a,opacity));}",VM="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,(x+y)*0.5,opacity);}",WM="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec3 xHSL=RGBToHSL(x.rgb);vec3 yHSL=RGBToHSL(y.rgb);vec3 z=HSLToRGB(vec3(yHSL.rg,xHSL.b));return vec4(mix(x.rgb,z,opacity),y.a);}",XM="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec4 z=mix(step(0.0,y)*(1.0-min(vec4(1.0),(1.0-x)/y)),vec4(1.0),step(1.0,x));return mix(x,z,opacity);}",qM="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec4 z=step(0.0,x)*mix(min(vec4(1.0),x/max(1.0-y,1e-9)),vec4(1.0),step(1.0,y));return mix(x,z,opacity);}",YM="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,min(x,y),opacity);}",$M="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,abs(x-y),opacity);}",ZM="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,x/max(y,1e-12),opacity);}",KM="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,(x+y-2.0*x*y),opacity);}",JM="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec4 a=min(x,1.0),b=min(y,1.0);vec4 z=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,y));return mix(x,z,opacity);}",jM="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,step(1.0,x+y),opacity);}",QM="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec3 xHSL=RGBToHSL(x.rgb);vec3 yHSL=RGBToHSL(y.rgb);vec3 z=HSLToRGB(vec3(yHSL.r,xHSL.gb));return vec4(mix(x.rgb,z,opacity),y.a);}",ey="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,1.0-y,opacity);}",ty="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,y*(1.0-x),opacity);}",ny="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,max(x,y),opacity);}",iy="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,clamp(y+x-1.0,0.0,1.0),opacity);}",sy="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,min(x+y,1.0),opacity);}",ry="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,clamp(2.0*y+x-1.0,0.0,1.0),opacity);}",ay="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec3 xHSL=RGBToHSL(x.rgb);vec3 yHSL=RGBToHSL(y.rgb);vec3 z=HSLToRGB(vec3(xHSL.rg,yHSL.b));return vec4(mix(x.rgb,z,opacity),y.a);}",oy="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,x*y,opacity);}",ly="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,1.0-abs(1.0-x-y),opacity);}",cy="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,y,opacity);}",hy="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec4 z=mix(2.0*y*x,1.0-2.0*(1.0-y)*(1.0-x),step(0.5,x));return mix(x,z,opacity);}",uy="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec4 y2=2.0*y;vec4 z=mix(mix(y2,x,step(0.5*x,y)),max(vec4(0.0),y2-1.0),step(x,(y2-1.0)));return mix(x,z,opacity);}",fy="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec4 z=mix(min(x*x/max(1.0-y,1e-12),1.0),y,step(1.0,y));return mix(x,z,opacity);}",dy="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec3 xHSL=RGBToHSL(x.rgb);vec3 yHSL=RGBToHSL(y.rgb);vec3 z=HSLToRGB(vec3(xHSL.r,yHSL.g,xHSL.b));return vec4(mix(x.rgb,z,opacity),y.a);}",py="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,x+y-min(x*y,1.0),opacity);}",my="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec4 y2=2.0*y;vec4 w=step(0.5,y);vec4 z=mix(x-(1.0-y2)*x*(1.0-x),mix(x+(y2-1.0)*(sqrt(x)-x),x+(y2-1.0)*x*((16.0*x-12.0)*x+3.0),w*(1.0-step(0.25,x))),w);return mix(x,z,opacity);}",gy="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return y;}",vy="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){return mix(x,max(x+y-1.0,0.0),opacity);}",xy="vec4 blend(const in vec4 x,const in vec4 y,const in float opacity){vec4 z=mix(max(1.0-min((1.0-x)/(2.0*y),1.0),0.0),min(x/(2.0*(1.0-y)),1.0),step(0.5,y));return mix(x,z,opacity);}",_y=new Map([[tt.ADD,GM],[tt.ALPHA,HM],[tt.AVERAGE,VM],[tt.COLOR,WM],[tt.COLOR_BURN,XM],[tt.COLOR_DODGE,qM],[tt.DARKEN,YM],[tt.DIFFERENCE,$M],[tt.DIVIDE,ZM],[tt.DST,null],[tt.EXCLUSION,KM],[tt.HARD_LIGHT,JM],[tt.HARD_MIX,jM],[tt.HUE,QM],[tt.INVERT,ey],[tt.INVERT_RGB,ty],[tt.LIGHTEN,ny],[tt.LINEAR_BURN,iy],[tt.LINEAR_DODGE,sy],[tt.LINEAR_LIGHT,ry],[tt.LUMINOSITY,ay],[tt.MULTIPLY,oy],[tt.NEGATION,ly],[tt.NORMAL,cy],[tt.OVERLAY,hy],[tt.PIN_LIGHT,uy],[tt.REFLECT,fy],[tt.SATURATION,dy],[tt.SCREEN,py],[tt.SOFT_LIGHT,my],[tt.SRC,gy],[tt.SUBTRACT,vy],[tt.VIVID_LIGHT,xy]]),My=class extends wi{constructor(n,e=1){super(),this._blendFunction=n,this.opacity=new Ke(e)}getOpacity(){return this.opacity.value}setOpacity(n){this.opacity.value=n}get blendFunction(){return this._blendFunction}set blendFunction(n){this._blendFunction=n,this.dispatchEvent({type:"change"})}getBlendFunction(){return this.blendFunction}setBlendFunction(n){this.blendFunction=n}getShaderCode(){return _y.get(this.blendFunction)}},eh={MEDIUM:2,LARGE:3},yy=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec4 sum=texture2D(inputBuffer,vUv0);sum+=texture2D(inputBuffer,vUv1);sum+=texture2D(inputBuffer,vUv2);sum+=texture2D(inputBuffer,vUv3);gl_FragColor=sum*0.25;
#include <colorspace_fragment>
}`,Sy="uniform vec4 texelSize;uniform float kernel;uniform float scale;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vec2 dUv=(texelSize.xy*vec2(kernel)+texelSize.zw)*scale;vUv0=vec2(uv.x-dUv.x,uv.y+dUv.y);vUv1=vec2(uv.x+dUv.x,uv.y+dUv.y);vUv2=vec2(uv.x+dUv.x,uv.y-dUv.y);vUv3=vec2(uv.x-dUv.x,uv.y-dUv.y);gl_Position=vec4(position.xy,1.0,1.0);}",by=[new Float32Array([0,0]),new Float32Array([0,1,1]),new Float32Array([0,1,1,2]),new Float32Array([0,1,2,2,3]),new Float32Array([0,1,2,3,4,4,5]),new Float32Array([0,1,2,3,4,5,7,8,9,10])],Ey=class extends Ut{constructor(n=new wt){super({name:"KawaseBlurMaterial",uniforms:{inputBuffer:new Ke(null),texelSize:new Ke(new wt),scale:new Ke(1),kernel:new Ke(0)},blending:ln,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:yy,vertexShader:Sy}),this.setTexelSize(n.x,n.y),this.kernelSize=eh.MEDIUM}set inputBuffer(n){this.uniforms.inputBuffer.value=n}setInputBuffer(n){this.inputBuffer=n}get kernelSequence(){return by[this.kernelSize]}get scale(){return this.uniforms.scale.value}set scale(n){this.uniforms.scale.value=n}getScale(){return this.uniforms.scale.value}setScale(n){this.uniforms.scale.value=n}getKernel(){return null}get kernel(){return this.uniforms.kernel.value}set kernel(n){this.uniforms.kernel.value=n}setKernel(n){this.kernel=n}setTexelSize(n,e){this.uniforms.texelSize.value.set(n,e,n*.5,e*.5)}setSize(n,e){const t=1/n,i=1/e;this.uniforms.texelSize.value.set(t,i,t*.5,i*.5)}},Ty=class extends Ln{constructor({kernelSize:n=eh.MEDIUM,resolutionScale:e=.5,width:t=ni.AUTO_SIZE,height:i=ni.AUTO_SIZE,resolutionX:s=t,resolutionY:r=i}={}){super("KawaseBlurPass"),this.renderTargetA=new Jt(1,1,{depthBuffer:!1}),this.renderTargetA.texture.name="Blur.Target.A",this.renderTargetB=this.renderTargetA.clone(),this.renderTargetB.texture.name="Blur.Target.B";const a=this.resolution=new ni(this,s,r,e);a.addEventListener("change",o=>this.setSize(a.baseWidth,a.baseHeight)),this._blurMaterial=new Ey,this._blurMaterial.kernelSize=n,this.copyMaterial=new md}getResolution(){return this.resolution}get blurMaterial(){return this._blurMaterial}set blurMaterial(n){this._blurMaterial=n}get dithering(){return this.copyMaterial.dithering}set dithering(n){this.copyMaterial.dithering=n}get kernelSize(){return this.blurMaterial.kernelSize}set kernelSize(n){this.blurMaterial.kernelSize=n}get width(){return this.resolution.width}set width(n){this.resolution.preferredWidth=n}get height(){return this.resolution.height}set height(n){this.resolution.preferredHeight=n}get scale(){return this.blurMaterial.scale}set scale(n){this.blurMaterial.scale=n}getScale(){return this.blurMaterial.scale}setScale(n){this.blurMaterial.scale=n}getKernelSize(){return this.kernelSize}setKernelSize(n){this.kernelSize=n}getResolutionScale(){return this.resolution.scale}setResolutionScale(n){this.resolution.scale=n}render(n,e,t,i,s){const r=this.scene,a=this.camera,o=this.renderTargetA,l=this.renderTargetB,c=this.blurMaterial,h=c.kernelSequence;let u=e;this.fullscreenMaterial=c;for(let d=0,f=h.length;d<f;++d){const g=d&1?l:o;c.kernel=h[d],c.inputBuffer=u.texture,n.setRenderTarget(g),n.render(r,a),u=g}this.fullscreenMaterial=this.copyMaterial,this.copyMaterial.inputBuffer=u.texture,n.setRenderTarget(this.renderToScreen?null:t),n.render(r,a)}setSize(n,e){const t=this.resolution;t.setBaseSize(n,e);const i=t.width,s=t.height;this.renderTargetA.setSize(i,s),this.renderTargetB.setSize(i,s),this.blurMaterial.setSize(n,e)}initialize(n,e,t){t!==void 0&&(this.renderTargetA.texture.type=t,this.renderTargetB.texture.type=t,t!==rn?(this.blurMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1",this.copyMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1"):n!==null&&n.outputColorSpace===vt&&(this.renderTargetA.texture.colorSpace=vt,this.renderTargetB.texture.colorSpace=vt))}static get AUTO_SIZE(){return ni.AUTO_SIZE}},wy=`#include <common>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#ifdef RANGE
uniform vec2 range;
#elif defined(THRESHOLD)
uniform float threshold;uniform float smoothing;
#endif
varying vec2 vUv;void main(){vec4 texel=texture2D(inputBuffer,vUv);float l=luminance(texel.rgb);
#ifdef RANGE
float low=step(range.x,l);float high=step(l,range.y);l*=low*high;
#elif defined(THRESHOLD)
l=smoothstep(threshold,threshold+smoothing,l)*l;
#endif
#ifdef COLOR
gl_FragColor=vec4(texel.rgb*clamp(l,0.0,1.0),l);
#else
gl_FragColor=vec4(l);
#endif
}`,Ay=class extends Ut{constructor(n=!1,e=null){super({name:"LuminanceMaterial",defines:{THREE_REVISION:ar.replace(/\D+/g,"")},uniforms:{inputBuffer:new Ke(null),threshold:new Ke(0),smoothing:new Ke(1),range:new Ke(null)},blending:ln,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:wy,vertexShader:Qc}),this.colorOutput=n,this.luminanceRange=e}set inputBuffer(n){this.uniforms.inputBuffer.value=n}setInputBuffer(n){this.uniforms.inputBuffer.value=n}get threshold(){return this.uniforms.threshold.value}set threshold(n){this.smoothing>0||n>0?this.defines.THRESHOLD="1":delete this.defines.THRESHOLD,this.uniforms.threshold.value=n}getThreshold(){return this.threshold}setThreshold(n){this.threshold=n}get smoothing(){return this.uniforms.smoothing.value}set smoothing(n){this.threshold>0||n>0?this.defines.THRESHOLD="1":delete this.defines.THRESHOLD,this.uniforms.smoothing.value=n}getSmoothingFactor(){return this.smoothing}setSmoothingFactor(n){this.smoothing=n}get useThreshold(){return this.threshold>0||this.smoothing>0}set useThreshold(n){}get colorOutput(){return this.defines.COLOR!==void 0}set colorOutput(n){n?this.defines.COLOR="1":delete this.defines.COLOR,this.needsUpdate=!0}isColorOutputEnabled(n){return this.colorOutput}setColorOutputEnabled(n){this.colorOutput=n}get useRange(){return this.luminanceRange!==null}set useRange(n){this.luminanceRange=null}get luminanceRange(){return this.uniforms.range.value}set luminanceRange(n){n!==null?this.defines.RANGE="1":delete this.defines.RANGE,this.uniforms.range.value=n,this.needsUpdate=!0}getLuminanceRange(){return this.luminanceRange}setLuminanceRange(n){this.luminanceRange=n}},xd=class extends Ln{constructor({renderTarget:n,luminanceRange:e,colorOutput:t,resolutionScale:i=1,width:s=ni.AUTO_SIZE,height:r=ni.AUTO_SIZE,resolutionX:a=s,resolutionY:o=r}={}){super("LuminancePass"),this.fullscreenMaterial=new Ay(t,e),this.needsSwap=!1,this.renderTarget=n,this.renderTarget===void 0&&(this.renderTarget=new Jt(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="LuminancePass.Target");const l=this.resolution=new ni(this,a,o,i);l.addEventListener("change",c=>this.setSize(l.baseWidth,l.baseHeight))}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}render(n,e,t,i,s){const r=this.fullscreenMaterial;r.inputBuffer=e.texture,n.setRenderTarget(this.renderToScreen?null:this.renderTarget),n.render(this.scene,this.camera)}setSize(n,e){const t=this.resolution;t.setBaseSize(n,e),this.renderTarget.setSize(t.width,t.height)}initialize(n,e,t){t!==void 0&&t!==rn&&(this.renderTarget.texture.type=t,this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}},Ry=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#define WEIGHT_INNER 0.125
#define WEIGHT_OUTER 0.0555555
varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;float clampToBorder(const in vec2 uv){return float(uv.s>=0.0&&uv.s<=1.0&&uv.t>=0.0&&uv.t<=1.0);}void main(){vec4 c=vec4(0.0);vec4 w=WEIGHT_INNER*vec4(clampToBorder(vUv00),clampToBorder(vUv01),clampToBorder(vUv02),clampToBorder(vUv03));c+=w.x*texture2D(inputBuffer,vUv00);c+=w.y*texture2D(inputBuffer,vUv01);c+=w.z*texture2D(inputBuffer,vUv02);c+=w.w*texture2D(inputBuffer,vUv03);w=WEIGHT_OUTER*vec4(clampToBorder(vUv04),clampToBorder(vUv05),clampToBorder(vUv06),clampToBorder(vUv07));c+=w.x*texture2D(inputBuffer,vUv04);c+=w.y*texture2D(inputBuffer,vUv05);c+=w.z*texture2D(inputBuffer,vUv06);c+=w.w*texture2D(inputBuffer,vUv07);w=WEIGHT_OUTER*vec4(clampToBorder(vUv08),clampToBorder(vUv09),clampToBorder(vUv10),clampToBorder(vUv11));c+=w.x*texture2D(inputBuffer,vUv08);c+=w.y*texture2D(inputBuffer,vUv09);c+=w.z*texture2D(inputBuffer,vUv10);c+=w.w*texture2D(inputBuffer,vUv11);c+=WEIGHT_OUTER*texture2D(inputBuffer,vUv);gl_FragColor=c;
#include <colorspace_fragment>
}`,Cy="uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;void main(){vUv=position.xy*0.5+0.5;vUv00=vUv+texelSize*vec2(-1.0,1.0);vUv01=vUv+texelSize*vec2(1.0,1.0);vUv02=vUv+texelSize*vec2(-1.0,-1.0);vUv03=vUv+texelSize*vec2(1.0,-1.0);vUv04=vUv+texelSize*vec2(-2.0,2.0);vUv05=vUv+texelSize*vec2(0.0,2.0);vUv06=vUv+texelSize*vec2(2.0,2.0);vUv07=vUv+texelSize*vec2(-2.0,0.0);vUv08=vUv+texelSize*vec2(2.0,0.0);vUv09=vUv+texelSize*vec2(-2.0,-2.0);vUv10=vUv+texelSize*vec2(0.0,-2.0);vUv11=vUv+texelSize*vec2(2.0,-2.0);gl_Position=vec4(position.xy,1.0,1.0);}",Py=class extends Ut{constructor(){super({name:"DownsamplingMaterial",uniforms:{inputBuffer:new Ke(null),texelSize:new Ke(new ee)},blending:ln,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Ry,vertexShader:Cy})}set inputBuffer(n){this.uniforms.inputBuffer.value=n}setSize(n,e){this.uniforms.texelSize.value.set(1/n,1/e)}},Ly=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;uniform mediump sampler2D supportBuffer;
#else
uniform lowp sampler2D inputBuffer;uniform lowp sampler2D supportBuffer;
#endif
uniform float radius;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vec4 c=vec4(0.0);c+=texture2D(inputBuffer,vUv0)*0.0625;c+=texture2D(inputBuffer,vUv1)*0.125;c+=texture2D(inputBuffer,vUv2)*0.0625;c+=texture2D(inputBuffer,vUv3)*0.125;c+=texture2D(inputBuffer,vUv)*0.25;c+=texture2D(inputBuffer,vUv4)*0.125;c+=texture2D(inputBuffer,vUv5)*0.0625;c+=texture2D(inputBuffer,vUv6)*0.125;c+=texture2D(inputBuffer,vUv7)*0.0625;vec4 baseColor=texture2D(supportBuffer,vUv);gl_FragColor=mix(baseColor,c,radius);
#include <colorspace_fragment>
}`,Dy="uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vUv=position.xy*0.5+0.5;vUv0=vUv+texelSize*vec2(-1.0,1.0);vUv1=vUv+texelSize*vec2(0.0,1.0);vUv2=vUv+texelSize*vec2(1.0,1.0);vUv3=vUv+texelSize*vec2(-1.0,0.0);vUv4=vUv+texelSize*vec2(1.0,0.0);vUv5=vUv+texelSize*vec2(-1.0,-1.0);vUv6=vUv+texelSize*vec2(0.0,-1.0);vUv7=vUv+texelSize*vec2(1.0,-1.0);gl_Position=vec4(position.xy,1.0,1.0);}",Iy=class extends Ut{constructor(){super({name:"UpsamplingMaterial",uniforms:{inputBuffer:new Ke(null),supportBuffer:new Ke(null),texelSize:new Ke(new ee),radius:new Ke(.85)},blending:ln,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Ly,vertexShader:Dy})}set inputBuffer(n){this.uniforms.inputBuffer.value=n}set supportBuffer(n){this.uniforms.supportBuffer.value=n}get radius(){return this.uniforms.radius.value}set radius(n){this.uniforms.radius.value=n}setSize(n,e){this.uniforms.texelSize.value.set(1/n,1/e)}},Uy=class extends Ln{constructor(){super("MipmapBlurPass"),this.needsSwap=!1,this.renderTarget=new Jt(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="Upsampling.Mipmap0",this.downsamplingMipmaps=[],this.upsamplingMipmaps=[],this.downsamplingMaterial=new Py,this.upsamplingMaterial=new Iy,this.resolution=new ee}get texture(){return this.renderTarget.texture}get levels(){return this.downsamplingMipmaps.length}set levels(n){if(this.levels!==n){const e=this.renderTarget;this.dispose(),this.downsamplingMipmaps=[],this.upsamplingMipmaps=[];for(let t=0;t<n;++t){const i=e.clone();i.texture.name="Downsampling.Mipmap"+t,this.downsamplingMipmaps.push(i)}this.upsamplingMipmaps.push(e);for(let t=1,i=n-1;t<i;++t){const s=e.clone();s.texture.name="Upsampling.Mipmap"+t,this.upsamplingMipmaps.push(s)}this.setSize(this.resolution.x,this.resolution.y)}}get radius(){return this.upsamplingMaterial.radius}set radius(n){this.upsamplingMaterial.radius=n}render(n,e,t,i,s){const{scene:r,camera:a}=this,{downsamplingMaterial:o,upsamplingMaterial:l}=this,{downsamplingMipmaps:c,upsamplingMipmaps:h}=this;let u=e;this.fullscreenMaterial=o;for(let d=0,f=c.length;d<f;++d){const g=c[d];o.setSize(u.width,u.height),o.inputBuffer=u.texture,n.setRenderTarget(g),n.render(r,a),u=g}this.fullscreenMaterial=l;for(let d=h.length-1;d>=0;--d){const f=h[d];l.setSize(u.width,u.height),l.inputBuffer=u.texture,l.supportBuffer=c[d].texture,n.setRenderTarget(f),n.render(r,a),u=f}}setSize(n,e){const t=this.resolution;t.set(n,e);let i=t.width,s=t.height;for(let r=0,a=this.downsamplingMipmaps.length;r<a;++r)i=Math.round(i*.5),s=Math.round(s*.5),this.downsamplingMipmaps[r].setSize(i,s),r<this.upsamplingMipmaps.length&&this.upsamplingMipmaps[r].setSize(i,s)}initialize(n,e,t){if(t!==void 0){const i=this.downsamplingMipmaps.concat(this.upsamplingMipmaps);for(const s of i)s.texture.type=t;if(t!==rn)this.downsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1",this.upsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1";else if(n!==null&&n.outputColorSpace===vt)for(const s of i)s.texture.colorSpace=vt}}dispose(){super.dispose();for(const n of this.downsamplingMipmaps.concat(this.upsamplingMipmaps))n.dispose()}},th=class extends wi{constructor(n,e,{attributes:t=hs.NONE,blendFunction:i=tt.NORMAL,defines:s=new Map,uniforms:r=new Map,extensions:a=null,vertexShader:o=null}={}){super(),this.name=n,this.renderer=null,this.attributes=t,this.fragmentShader=e,this.vertexShader=o,this.defines=s,this.uniforms=r,this.extensions=a,this.blendMode=new My(i),this.blendMode.addEventListener("change",l=>this.setChanged()),this._inputColorSpace=Vi,this._outputColorSpace=Jn}get inputColorSpace(){return this._inputColorSpace}set inputColorSpace(n){this._inputColorSpace=n,this.setChanged()}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n,this.setChanged()}set mainScene(n){}set mainCamera(n){}getName(){return this.name}setRenderer(n){this.renderer=n}getDefines(){return this.defines}getUniforms(){return this.uniforms}getExtensions(){return this.extensions}getBlendMode(){return this.blendMode}getAttributes(){return this.attributes}setAttributes(n){this.attributes=n,this.setChanged()}getFragmentShader(){return this.fragmentShader}setFragmentShader(n){this.fragmentShader=n,this.setChanged()}getVertexShader(){return this.vertexShader}setVertexShader(n){this.vertexShader=n,this.setChanged()}setChanged(){this.dispatchEvent({type:"change"})}setDepthTexture(n,e=qr){}update(n,e,t){}setSize(n,e){}initialize(n,e,t){}dispose(){for(const n of Object.keys(this)){const e=this[n];(e instanceof Jt||e instanceof Ai||e instanceof Wt||e instanceof Ln)&&this[n].dispose()}}},Ny=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D map;
#else
uniform lowp sampler2D map;
#endif
uniform float intensity;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){vec4 texel=texture2D(map,uv);outputColor=vec4(texel.rgb*intensity,texel.a);}`,Fy=class extends th{constructor({blendFunction:n=tt.SCREEN,luminanceThreshold:e=.9,luminanceSmoothing:t=.025,mipmapBlur:i=!1,intensity:s=1,radius:r=.85,levels:a=8,kernelSize:o=eh.LARGE,resolutionScale:l=.5,width:c=ni.AUTO_SIZE,height:h=ni.AUTO_SIZE,resolutionX:u=c,resolutionY:d=h}={}){super("BloomEffect",Ny,{blendFunction:n,uniforms:new Map([["map",new Ke(null)],["intensity",new Ke(s)]])}),this.renderTarget=new Jt(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="Bloom.Target",this.blurPass=new Ty({kernelSize:o}),this.luminancePass=new xd({colorOutput:!0}),this.luminanceMaterial.threshold=e,this.luminanceMaterial.smoothing=t,this.mipmapBlurPass=new Uy,this.mipmapBlurPass.enabled=i,this.mipmapBlurPass.radius=r,this.mipmapBlurPass.levels=a,this.uniforms.get("map").value=i?this.mipmapBlurPass.texture:this.renderTarget.texture;const f=this.resolution=new ni(this,u,d,l);f.addEventListener("change",g=>this.setSize(f.baseWidth,f.baseHeight))}get texture(){return this.mipmapBlurPass.enabled?this.mipmapBlurPass.texture:this.renderTarget.texture}getTexture(){return this.texture}getResolution(){return this.resolution}getBlurPass(){return this.blurPass}getLuminancePass(){return this.luminancePass}get luminanceMaterial(){return this.luminancePass.fullscreenMaterial}getLuminanceMaterial(){return this.luminancePass.fullscreenMaterial}get width(){return this.resolution.width}set width(n){this.resolution.preferredWidth=n}get height(){return this.resolution.height}set height(n){this.resolution.preferredHeight=n}get dithering(){return this.blurPass.dithering}set dithering(n){this.blurPass.dithering=n}get kernelSize(){return this.blurPass.kernelSize}set kernelSize(n){this.blurPass.kernelSize=n}get distinction(){return console.warn(this.name,"distinction was removed"),1}set distinction(n){console.warn(this.name,"distinction was removed")}get intensity(){return this.uniforms.get("intensity").value}set intensity(n){this.uniforms.get("intensity").value=n}getIntensity(){return this.intensity}setIntensity(n){this.intensity=n}getResolutionScale(){return this.resolution.scale}setResolutionScale(n){this.resolution.scale=n}update(n,e,t){const i=this.renderTarget,s=this.luminancePass;s.enabled?(s.render(n,e),this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(n,s.renderTarget):this.blurPass.render(n,s.renderTarget,i)):this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(n,e):this.blurPass.render(n,e,i)}setSize(n,e){const t=this.resolution;t.setBaseSize(n,e),this.renderTarget.setSize(t.width,t.height),this.blurPass.resolution.copy(t),this.luminancePass.setSize(n,e),this.mipmapBlurPass.setSize(n,e)}initialize(n,e,t){this.blurPass.initialize(n,e,t),this.luminancePass.initialize(n,e,t),this.mipmapBlurPass.initialize(n,e,t),t!==void 0&&(this.renderTarget.texture.type=t,n!==null&&n.outputColorSpace===vt&&(this.renderTarget.texture.colorSpace=vt))}},Oy=class extends Ln{constructor(n,e,t=null){super("RenderPass",n,e),this.needsSwap=!1,this.clearPass=new vd,this.overrideMaterialManager=t===null?null:new Zu(t),this.ignoreBackground=!1,this.skipShadowMapUpdate=!1,this.selection=null}set mainScene(n){this.scene=n}set mainCamera(n){this.camera=n}get renderToScreen(){return super.renderToScreen}set renderToScreen(n){super.renderToScreen=n,this.clearPass.renderToScreen=n}get overrideMaterial(){const n=this.overrideMaterialManager;return n!==null?n.material:null}set overrideMaterial(n){const e=this.overrideMaterialManager;n!==null?e!==null?e.setMaterial(n):this.overrideMaterialManager=new Zu(n):e!==null&&(e.dispose(),this.overrideMaterialManager=null)}getOverrideMaterial(){return this.overrideMaterial}setOverrideMaterial(n){this.overrideMaterial=n}get clear(){return this.clearPass.enabled}set clear(n){this.clearPass.enabled=n}getSelection(){return this.selection}setSelection(n){this.selection=n}isBackgroundDisabled(){return this.ignoreBackground}setBackgroundDisabled(n){this.ignoreBackground=n}isShadowMapDisabled(){return this.skipShadowMapUpdate}setShadowMapDisabled(n){this.skipShadowMapUpdate=n}getClearPass(){return this.clearPass}render(n,e,t,i,s){const r=this.scene,a=this.camera,o=this.selection,l=a.layers.mask,c=r.background,h=n.shadowMap.autoUpdate,u=this.renderToScreen?null:e;o!==null&&a.layers.set(o.getLayer()),this.skipShadowMapUpdate&&(n.shadowMap.autoUpdate=!1),(this.ignoreBackground||this.clearPass.overrideClearColor!==null)&&(r.background=null),this.clearPass.enabled&&this.clearPass.render(n,e),n.setRenderTarget(u),this.overrideMaterialManager!==null?this.overrideMaterialManager.render(n,r,a):n.render(r,a),a.layers.mask=l,r.background=c,n.shadowMap.autoUpdate=h}},fn={LINEAR:0,REINHARD:1,REINHARD2:2,REINHARD2_ADAPTIVE:3,OPTIMIZED_CINEON:5,CINEON:5,ACES_FILMIC:6,AGX:7,NEUTRAL:8},Tr={DEFAULT:0,ESKIL:1},By=`#include <packing>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
uniform lowp sampler2D luminanceBuffer0;uniform lowp sampler2D luminanceBuffer1;uniform float minLuminance;uniform float deltaTime;uniform float tau;varying vec2 vUv;void main(){float l0=unpackRGBAToFloat(texture2D(luminanceBuffer0,vUv));
#if __VERSION__ < 300
float l1=texture2DLodEXT(luminanceBuffer1,vUv,MIP_LEVEL_1X1).r;
#else
float l1=textureLod(luminanceBuffer1,vUv,MIP_LEVEL_1X1).r;
#endif
l0=max(minLuminance,l0);l1=max(minLuminance,l1);float adaptedLum=l0+(l1-l0)*(1.0-exp(-deltaTime*tau));gl_FragColor=(adaptedLum==1.0)?vec4(1.0):packFloatToRGBA(adaptedLum);}`,zy=class extends Ut{constructor(){super({name:"AdaptiveLuminanceMaterial",defines:{MIP_LEVEL_1X1:"0.0"},uniforms:{luminanceBuffer0:new Ke(null),luminanceBuffer1:new Ke(null),minLuminance:new Ke(.01),deltaTime:new Ke(0),tau:new Ke(1)},extensions:{shaderTextureLOD:!0},blending:ln,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:By,vertexShader:Qc})}set luminanceBuffer0(n){this.uniforms.luminanceBuffer0.value=n}setLuminanceBuffer0(n){this.uniforms.luminanceBuffer0.value=n}set luminanceBuffer1(n){this.uniforms.luminanceBuffer1.value=n}setLuminanceBuffer1(n){this.uniforms.luminanceBuffer1.value=n}set mipLevel1x1(n){this.defines.MIP_LEVEL_1X1=n.toFixed(1),this.needsUpdate=!0}setMipLevel1x1(n){this.mipLevel1x1=n}set deltaTime(n){this.uniforms.deltaTime.value=n}setDeltaTime(n){this.uniforms.deltaTime.value=n}get minLuminance(){return this.uniforms.minLuminance.value}set minLuminance(n){this.uniforms.minLuminance.value=n}getMinLuminance(){return this.uniforms.minLuminance.value}setMinLuminance(n){this.uniforms.minLuminance.value=n}get adaptationRate(){return this.uniforms.tau.value}set adaptationRate(n){this.uniforms.tau.value=n}getAdaptationRate(){return this.uniforms.tau.value}setAdaptationRate(n){this.uniforms.tau.value=n}},ky=class extends Ln{constructor(n,{minLuminance:e=.01,adaptationRate:t=1}={}){super("AdaptiveLuminancePass"),this.fullscreenMaterial=new zy,this.needsSwap=!1,this.renderTargetPrevious=new Jt(1,1,{minFilter:cn,magFilter:cn,depthBuffer:!1}),this.renderTargetPrevious.texture.name="Luminance.Previous";const i=this.fullscreenMaterial;i.luminanceBuffer0=this.renderTargetPrevious.texture,i.luminanceBuffer1=n,i.minLuminance=e,i.adaptationRate=t,this.renderTargetAdapted=this.renderTargetPrevious.clone(),this.renderTargetAdapted.texture.name="Luminance.Adapted",this.copyPass=new gd(this.renderTargetPrevious,!1)}get texture(){return this.renderTargetAdapted.texture}getTexture(){return this.renderTargetAdapted.texture}set mipLevel1x1(n){this.fullscreenMaterial.mipLevel1x1=n}get adaptationRate(){return this.fullscreenMaterial.adaptationRate}set adaptationRate(n){this.fullscreenMaterial.adaptationRate=n}render(n,e,t,i,s){this.fullscreenMaterial.deltaTime=i,n.setRenderTarget(this.renderToScreen?null:this.renderTargetAdapted),n.render(this.scene,this.camera),this.copyPass.render(n,this.renderTargetAdapted)}},Gy=`#include <tonemapping_pars_fragment>
uniform float whitePoint;
#if TONE_MAPPING_MODE == 2 || TONE_MAPPING_MODE == 3
uniform float middleGrey;
#if TONE_MAPPING_MODE == 3
uniform lowp sampler2D luminanceBuffer;
#else
uniform float averageLuminance;
#endif
vec3 Reinhard2ToneMapping(vec3 color){color*=toneMappingExposure;float l=luminance(color);
#if TONE_MAPPING_MODE == 3
float lumAvg=unpackRGBAToFloat(texture2D(luminanceBuffer,vec2(0.5)));
#else
float lumAvg=averageLuminance;
#endif
float lumScaled=(l*middleGrey)/max(lumAvg,1e-6);float lumCompressed=lumScaled*(1.0+lumScaled/(whitePoint*whitePoint));lumCompressed/=(1.0+lumScaled);return clamp(lumCompressed*color,0.0,1.0);}
#elif TONE_MAPPING_MODE == 4
#define A 0.15
#define B 0.50
#define C 0.10
#define D 0.20
#define E 0.02
#define F 0.30
vec3 Uncharted2Helper(const in vec3 x){return((x*(A*x+C*B)+D*E)/(x*(A*x+B)+D*F))-E/F;}vec3 Uncharted2ToneMapping(vec3 color){color*=toneMappingExposure;return clamp(Uncharted2Helper(color)/Uncharted2Helper(vec3(whitePoint)),0.0,1.0);}
#endif
void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){
#if TONE_MAPPING_MODE == 2 || TONE_MAPPING_MODE == 3
outputColor=vec4(Reinhard2ToneMapping(inputColor.rgb),inputColor.a);
#elif TONE_MAPPING_MODE == 4
outputColor=vec4(Uncharted2ToneMapping(inputColor.rgb),inputColor.a);
#else
outputColor=vec4(toneMapping(inputColor.rgb),inputColor.a);
#endif
}`,Hy=class extends th{constructor({blendFunction:n=tt.SRC,adaptive:e=!1,mode:t=e?fn.REINHARD2_ADAPTIVE:fn.AGX,resolution:i=256,maxLuminance:s=4,whitePoint:r=s,middleGrey:a=.6,minLuminance:o=.01,averageLuminance:l=1,adaptationRate:c=1}={}){super("ToneMappingEffect",Gy,{blendFunction:n,uniforms:new Map([["luminanceBuffer",new Ke(null)],["maxLuminance",new Ke(s)],["whitePoint",new Ke(r)],["middleGrey",new Ke(a)],["averageLuminance",new Ke(l)]])}),this.renderTargetLuminance=new Jt(1,1,{minFilter:Bi,depthBuffer:!1}),this.renderTargetLuminance.texture.generateMipmaps=!0,this.renderTargetLuminance.texture.name="Luminance",this.luminancePass=new xd({renderTarget:this.renderTargetLuminance}),this.adaptiveLuminancePass=new ky(this.luminancePass.texture,{minLuminance:o,adaptationRate:c}),this.uniforms.get("luminanceBuffer").value=this.adaptiveLuminancePass.texture,this.resolution=i,this.mode=t}get mode(){return Number(this.defines.get("TONE_MAPPING_MODE"))}set mode(n){if(this.mode===n)return;const t=ar.replace(/\D+/g,"")>=168?"CineonToneMapping(texel)":"OptimizedCineonToneMapping(texel)";switch(this.defines.clear(),this.defines.set("TONE_MAPPING_MODE",n.toFixed(0)),n){case fn.LINEAR:this.defines.set("toneMapping(texel)","LinearToneMapping(texel)");break;case fn.REINHARD:this.defines.set("toneMapping(texel)","ReinhardToneMapping(texel)");break;case fn.CINEON:case fn.OPTIMIZED_CINEON:this.defines.set("toneMapping(texel)",t);break;case fn.ACES_FILMIC:this.defines.set("toneMapping(texel)","ACESFilmicToneMapping(texel)");break;case fn.AGX:this.defines.set("toneMapping(texel)","AgXToneMapping(texel)");break;case fn.NEUTRAL:this.defines.set("toneMapping(texel)","NeutralToneMapping(texel)");break;default:this.defines.set("toneMapping(texel)","texel");break}this.adaptiveLuminancePass.enabled=n===fn.REINHARD2_ADAPTIVE,this.setChanged()}getMode(){return this.mode}setMode(n){this.mode=n}get whitePoint(){return this.uniforms.get("whitePoint").value}set whitePoint(n){this.uniforms.get("whitePoint").value=n}get middleGrey(){return this.uniforms.get("middleGrey").value}set middleGrey(n){this.uniforms.get("middleGrey").value=n}get averageLuminance(){return this.uniforms.get("averageLuminance").value}set averageLuminance(n){this.uniforms.get("averageLuminance").value=n}get adaptiveLuminanceMaterial(){return this.adaptiveLuminancePass.fullscreenMaterial}getAdaptiveLuminanceMaterial(){return this.adaptiveLuminanceMaterial}get resolution(){return this.luminancePass.resolution.width}set resolution(n){const e=Math.max(0,Math.ceil(Math.log2(n))),t=Math.pow(2,e);this.luminancePass.resolution.setPreferredSize(t,t),this.adaptiveLuminanceMaterial.mipLevel1x1=e}getResolution(){return this.resolution}setResolution(n){this.resolution=n}get adaptive(){return this.mode===fn.REINHARD2_ADAPTIVE}set adaptive(n){this.mode=n?fn.REINHARD2_ADAPTIVE:fn.REINHARD2}get adaptationRate(){return this.adaptiveLuminanceMaterial.adaptationRate}set adaptationRate(n){this.adaptiveLuminanceMaterial.adaptationRate=n}get distinction(){return console.warn(this.name,"distinction was removed."),1}set distinction(n){console.warn(this.name,"distinction was removed.")}update(n,e,t){this.adaptiveLuminancePass.enabled&&(this.luminancePass.render(n,e),this.adaptiveLuminancePass.render(n,null,null,t))}initialize(n,e,t){this.adaptiveLuminancePass.initialize(n,e,t)}},Vy=`uniform float offset;uniform float darkness;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){const vec2 center=vec2(0.5);vec3 color=inputColor.rgb;
#if VIGNETTE_TECHNIQUE == 0
float d=distance(uv,center);color*=smoothstep(0.8,offset*0.799,d*(darkness+offset));
#else
vec2 coord=(uv-center)*vec2(offset);color=mix(color,vec3(1.0-darkness),dot(coord,coord));
#endif
outputColor=vec4(color,inputColor.a);}`,Wy=class extends th{constructor({blendFunction:n,eskil:e=!1,technique:t=e?Tr.ESKIL:Tr.DEFAULT,offset:i=.5,darkness:s=.5}={}){super("VignetteEffect",Vy,{blendFunction:n,defines:new Map([["VIGNETTE_TECHNIQUE",t.toFixed(0)]]),uniforms:new Map([["offset",new Ke(i)],["darkness",new Ke(s)]])})}get technique(){return Number(this.defines.get("VIGNETTE_TECHNIQUE"))}set technique(n){this.technique!==n&&(this.defines.set("VIGNETTE_TECHNIQUE",n.toFixed(0)),this.setChanged())}get eskil(){return this.technique===Tr.ESKIL}set eskil(n){this.technique=n?Tr.ESKIL:Tr.DEFAULT}getTechnique(){return this.technique}setTechnique(n){this.technique=n}get offset(){return this.uniforms.get("offset").value}set offset(n){this.uniforms.get("offset").value=n}getOffset(){return this.offset}setOffset(n){this.offset=n}get darkness(){return this.uniforms.get("darkness").value}set darkness(n){this.uniforms.get("darkness").value=n}getDarkness(){return this.darkness}setDarkness(n){this.darkness=n}},Xy=`#include <common>
#include <packing>
#include <dithering_pars_fragment>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#if DEPTH_PACKING == 3201
uniform lowp sampler2D depthBuffer;
#elif defined(GL_FRAGMENT_PRECISION_HIGH)
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;vec4 sRGBToLinear(const in vec4 value){return vec4(mix(pow(value.rgb*0.9478672986+vec3(0.0521327014),vec3(2.4)),value.rgb*0.0773993808,vec3(lessThanEqual(value.rgb,vec3(0.04045)))),value.a);}float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}float getViewZ(const in float depth){
#ifdef PERSPECTIVE_CAMERA
return perspectiveDepthToViewZ(depth,cameraNear,cameraFar);
#else
return orthographicDepthToViewZ(depth,cameraNear,cameraFar);
#endif
}vec3 RGBToHCV(const in vec3 RGB){vec4 P=mix(vec4(RGB.bg,-1.0,2.0/3.0),vec4(RGB.gb,0.0,-1.0/3.0),step(RGB.b,RGB.g));vec4 Q=mix(vec4(P.xyw,RGB.r),vec4(RGB.r,P.yzx),step(P.x,RGB.r));float C=Q.x-min(Q.w,Q.y);float H=abs((Q.w-Q.y)/(6.0*C+EPSILON)+Q.z);return vec3(H,C,Q.x);}vec3 RGBToHSL(const in vec3 RGB){vec3 HCV=RGBToHCV(RGB);float L=HCV.z-HCV.y*0.5;float S=HCV.y/(1.0-abs(L*2.0-1.0)+EPSILON);return vec3(HCV.x,S,L);}vec3 HueToRGB(const in float H){float R=abs(H*6.0-3.0)-1.0;float G=2.0-abs(H*6.0-2.0);float B=2.0-abs(H*6.0-4.0);return clamp(vec3(R,G,B),0.0,1.0);}vec3 HSLToRGB(const in vec3 HSL){vec3 RGB=HueToRGB(HSL.x);float C=(1.0-abs(2.0*HSL.z-1.0))*HSL.y;return(RGB-0.5)*C+HSL.z;}FRAGMENT_HEAD void main(){FRAGMENT_MAIN_UV vec4 color0=texture2D(inputBuffer,UV);vec4 color1=vec4(0.0);FRAGMENT_MAIN_IMAGE color0.a=clamp(color0.a,0.0,1.0);gl_FragColor=color0;
#ifdef ENCODE_OUTPUT
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
}`,qy="uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;VERTEX_HEAD void main(){vUv=position.xy*0.5+0.5;VERTEX_MAIN_SUPPORT gl_Position=vec4(position.xy,1.0,1.0);}",Yy=class extends Ut{constructor(n,e,t,i,s=!1){super({name:"EffectMaterial",defines:{THREE_REVISION:ar.replace(/\D+/g,""),DEPTH_PACKING:"0",ENCODE_OUTPUT:"1"},uniforms:{inputBuffer:new Ke(null),depthBuffer:new Ke(null),resolution:new Ke(new ee),texelSize:new Ke(new ee),cameraNear:new Ke(.3),cameraFar:new Ke(1e3),aspect:new Ke(1),time:new Ke(0)},blending:ln,toneMapped:!1,depthWrite:!1,depthTest:!1,dithering:s}),n&&this.setShaderParts(n),e&&this.setDefines(e),t&&this.setUniforms(t),this.copyCameraSettings(i)}set inputBuffer(n){this.uniforms.inputBuffer.value=n}setInputBuffer(n){this.uniforms.inputBuffer.value=n}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(n){this.uniforms.depthBuffer.value=n}get depthPacking(){return Number(this.defines.DEPTH_PACKING)}set depthPacking(n){this.defines.DEPTH_PACKING=n.toFixed(0),this.needsUpdate=!0}setDepthBuffer(n,e=qr){this.depthBuffer=n,this.depthPacking=e}setShaderData(n){this.setShaderParts(n.shaderParts),this.setDefines(n.defines),this.setUniforms(n.uniforms),this.setExtensions(n.extensions)}setShaderParts(n){return this.fragmentShader=Xy.replace(lt.FRAGMENT_HEAD,n.get(lt.FRAGMENT_HEAD)||"").replace(lt.FRAGMENT_MAIN_UV,n.get(lt.FRAGMENT_MAIN_UV)||"").replace(lt.FRAGMENT_MAIN_IMAGE,n.get(lt.FRAGMENT_MAIN_IMAGE)||""),this.vertexShader=qy.replace(lt.VERTEX_HEAD,n.get(lt.VERTEX_HEAD)||"").replace(lt.VERTEX_MAIN_SUPPORT,n.get(lt.VERTEX_MAIN_SUPPORT)||""),this.needsUpdate=!0,this}setDefines(n){for(const e of n.entries())this.defines[e[0]]=e[1];return this.needsUpdate=!0,this}setUniforms(n){for(const e of n.entries())this.uniforms[e[0]]=e[1];return this}setExtensions(n){this.extensions={};for(const e of n)this.extensions[e]=!0;return this}get encodeOutput(){return this.defines.ENCODE_OUTPUT!==void 0}set encodeOutput(n){this.encodeOutput!==n&&(n?this.defines.ENCODE_OUTPUT="1":delete this.defines.ENCODE_OUTPUT,this.needsUpdate=!0)}isOutputEncodingEnabled(n){return this.encodeOutput}setOutputEncodingEnabled(n){this.encodeOutput=n}get time(){return this.uniforms.time.value}set time(n){this.uniforms.time.value=n}setDeltaTime(n){this.uniforms.time.value+=n}adoptCameraSettings(n){this.copyCameraSettings(n)}copyCameraSettings(n){n&&(this.uniforms.cameraNear.value=n.near,this.uniforms.cameraFar.value=n.far,n instanceof Mn?this.defines.PERSPECTIVE_CAMERA="1":delete this.defines.PERSPECTIVE_CAMERA,this.needsUpdate=!0)}setSize(n,e){const t=this.uniforms;t.resolution.value.set(n,e),t.texelSize.value.set(1/n,1/e),t.aspect.value=n/e}static get Section(){return lt}};function Ku(n,e,t){for(const i of e){const s="$1"+n+i.charAt(0).toUpperCase()+i.slice(1),r=new RegExp("([^\\.])(\\b"+i+"\\b)","g");for(const a of t.entries())a[1]!==null&&t.set(a[0],a[1].replace(r,s))}}function $y(n,e,t){let i=e.getFragmentShader(),s=e.getVertexShader();const r=i!==void 0&&/mainImage/.test(i),a=i!==void 0&&/mainUv/.test(i);if(t.attributes|=e.getAttributes(),i===void 0)throw new Error(`Missing fragment shader (${e.name})`);if(a&&t.attributes&hs.CONVOLUTION)throw new Error(`Effects that transform UVs are incompatible with convolution effects (${e.name})`);if(!r&&!a)throw new Error(`Could not find mainImage or mainUv function (${e.name})`);{const o=/\w+\s+(\w+)\([\w\s,]*\)\s*{/g,l=t.shaderParts;let c=l.get(lt.FRAGMENT_HEAD)||"",h=l.get(lt.FRAGMENT_MAIN_UV)||"",u=l.get(lt.FRAGMENT_MAIN_IMAGE)||"",d=l.get(lt.VERTEX_HEAD)||"",f=l.get(lt.VERTEX_MAIN_SUPPORT)||"";const g=new Set,x=new Set;if(a&&(h+=`	${n}MainUv(UV);
`,t.uvTransformation=!0),s!==null&&/mainSupport/.test(s)){const y=/mainSupport *\([\w\s]*?uv\s*?\)/.test(s);f+=`	${n}MainSupport(`,f+=y?`vUv);
`:`);
`;for(const S of s.matchAll(/(?:varying\s+\w+\s+([\S\s]*?);)/g))for(const M of S[1].split(/\s*,\s*/))t.varyings.add(M),g.add(M),x.add(M);for(const S of s.matchAll(o))x.add(S[1])}for(const y of i.matchAll(o))x.add(y[1]);for(const y of e.defines.keys())x.add(y.replace(/\([\w\s,]*\)/g,""));for(const y of e.uniforms.keys())x.add(y);x.delete("while"),x.delete("for"),x.delete("if"),e.uniforms.forEach((y,S)=>t.uniforms.set(n+S.charAt(0).toUpperCase()+S.slice(1),y)),e.defines.forEach((y,S)=>t.defines.set(n+S.charAt(0).toUpperCase()+S.slice(1),y));const m=new Map([["fragment",i],["vertex",s]]);Ku(n,x,t.defines),Ku(n,x,m),i=m.get("fragment"),s=m.get("vertex");const p=e.blendMode;if(t.blendModes.set(p.blendFunction,p),r){e.inputColorSpace!==null&&e.inputColorSpace!==t.colorSpace&&(u+=e.inputColorSpace===vt?`color0 = sRGBTransferOETF(color0);
	`:`color0 = sRGBToLinear(color0);
	`),e.outputColorSpace!==Jn?t.colorSpace=e.outputColorSpace:e.inputColorSpace!==null&&(t.colorSpace=e.inputColorSpace);const y=/MainImage *\([\w\s,]*?depth[\w\s,]*?\)/;u+=`${n}MainImage(color0, UV, `,t.attributes&hs.DEPTH&&y.test(i)&&(u+="depth, ",t.readDepth=!0),u+=`color1);
	`;const S=n+"BlendOpacity";t.uniforms.set(S,p.opacity),u+=`color0 = blend${p.blendFunction}(color0, color1, ${S});

	`,c+=`uniform float ${S};

`}if(c+=i+`
`,s!==null&&(d+=s+`
`),l.set(lt.FRAGMENT_HEAD,c),l.set(lt.FRAGMENT_MAIN_UV,h),l.set(lt.FRAGMENT_MAIN_IMAGE,u),l.set(lt.VERTEX_HEAD,d),l.set(lt.VERTEX_MAIN_SUPPORT,f),e.extensions!==null)for(const y of e.extensions)t.extensions.add(y)}}var Zy=class extends Ln{constructor(n,...e){super("EffectPass"),this.fullscreenMaterial=new Yy(null,null,null,n),this.listener=t=>this.handleEvent(t),this.effects=[],this.setEffects(e),this.skipRendering=!1,this.minTime=1,this.maxTime=Number.POSITIVE_INFINITY,this.timeScale=1}set mainScene(n){for(const e of this.effects)e.mainScene=n}set mainCamera(n){this.fullscreenMaterial.copyCameraSettings(n);for(const e of this.effects)e.mainCamera=n}get encodeOutput(){return this.fullscreenMaterial.encodeOutput}set encodeOutput(n){this.fullscreenMaterial.encodeOutput=n}get dithering(){return this.fullscreenMaterial.dithering}set dithering(n){const e=this.fullscreenMaterial;e.dithering=n,e.needsUpdate=!0}setEffects(n){for(const e of this.effects)e.removeEventListener("change",this.listener);this.effects=n.sort((e,t)=>t.attributes-e.attributes);for(const e of this.effects)e.addEventListener("change",this.listener)}updateMaterial(){const n=new kM;let e=0;for(const a of this.effects)if(a.blendMode.blendFunction===tt.DST)n.attributes|=a.getAttributes()&hs.DEPTH;else{if(n.attributes&a.getAttributes()&hs.CONVOLUTION)throw new Error(`Convolution effects cannot be merged (${a.name})`);$y("e"+e++,a,n)}let t=n.shaderParts.get(lt.FRAGMENT_HEAD),i=n.shaderParts.get(lt.FRAGMENT_MAIN_IMAGE),s=n.shaderParts.get(lt.FRAGMENT_MAIN_UV);const r=/\bblend\b/g;for(const a of n.blendModes.values())t+=a.getShaderCode().replace(r,`blend${a.blendFunction}`)+`
`;n.attributes&hs.DEPTH?(n.readDepth&&(i=`float depth = readDepth(UV);

	`+i),this.needsDepthTexture=this.getDepthTexture()===null):this.needsDepthTexture=!1,n.colorSpace===vt&&(i+=`color0 = sRGBToLinear(color0);
	`),n.uvTransformation?(s=`vec2 transformedUv = vUv;
`+s,n.defines.set("UV","transformedUv")):n.defines.set("UV","vUv"),n.shaderParts.set(lt.FRAGMENT_HEAD,t),n.shaderParts.set(lt.FRAGMENT_MAIN_IMAGE,i),n.shaderParts.set(lt.FRAGMENT_MAIN_UV,s);for(const[a,o]of n.shaderParts)o!==null&&n.shaderParts.set(a,o.trim().replace(/^#/,`
#`));this.skipRendering=e===0,this.needsSwap=!this.skipRendering,this.fullscreenMaterial.setShaderData(n)}recompile(){this.updateMaterial()}getDepthTexture(){return this.fullscreenMaterial.depthBuffer}setDepthTexture(n,e=qr){this.fullscreenMaterial.depthBuffer=n,this.fullscreenMaterial.depthPacking=e;for(const t of this.effects)t.setDepthTexture(n,e)}render(n,e,t,i,s){for(const r of this.effects)r.update(n,e,i);if(!this.skipRendering||this.renderToScreen){const r=this.fullscreenMaterial;r.inputBuffer=e.texture,r.time+=i*this.timeScale,n.setRenderTarget(this.renderToScreen?null:t),n.render(this.scene,this.camera)}}setSize(n,e){this.fullscreenMaterial.setSize(n,e);for(const t of this.effects)t.setSize(n,e)}initialize(n,e,t){this.renderer=n;for(const i of this.effects)i.initialize(n,e,t);this.updateMaterial(),t!==void 0&&t!==rn&&(this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}dispose(){super.dispose();for(const n of this.effects)n.removeEventListener("change",this.listener),n.dispose()}handleEvent(n){switch(n.type){case"change":this.recompile();break}}};class Ky{constructor(e,t,i,s=!0){E(this,"composer");E(this,"bloom");E(this,"vignette");E(this,"allowed");E(this,"enabled");E(this,"tier","high");E(this,"samples");this.renderer=e,this.scene=t,this.camera=i,this.allowed=s,this.enabled=s,this.samples=Math.min(4,e.capabilities.maxSamples),this.composer=new zM(e,{frameBufferType:or,multisampling:this.samples}),this.composer.addPass(new Oy(t,i)),this.bloom=new Fy({mipmapBlur:!0,luminanceThreshold:.9,luminanceSmoothing:.25,intensity:1.15,radius:.72}),this.vignette=new Wy({offset:.32,darkness:.5});const r=new Hy({mode:fn.NEUTRAL});this.composer.addPass(new Zy(i,this.bloom,this.vignette,r))}setTier(e){e!==this.tier&&(this.tier=e,this.composer.multisampling=e==="high"?this.samples:0,this.bloom.mipmapBlurPass.levels=e==="high"?8:5)}setSize(e,t,i=e,s=t){this.composer.setSize(e,t,!1),(i!==e||s!==t)&&this.renderer.setSize(i,s,!1)}render(e,t){if(!this.enabled){this.renderer.render(this.scene,this.camera);return}this.bloom.intensity=1.15+t*.8,this.vignette.darkness=.5+t*.2,this.composer.render(e)}}const Yn=2400;class Jy{constructor(){E(this,"points");E(this,"pos",new Float32Array(Yn*3));E(this,"vel",new Float32Array(Yn*3));E(this,"col",new Float32Array(Yn*3));E(this,"alpha",new Float32Array(Yn));E(this,"size",new Float32Array(Yn));E(this,"life",new Float32Array(Yn));E(this,"maxLife",new Float32Array(Yn));E(this,"drag",new Float32Array(Yn));E(this,"next",0);E(this,"mat");const e=new Ct;e.setAttribute("position",new At(this.pos,3).setUsage(ti)),e.setAttribute("color",new At(this.col,3).setUsage(ti)),e.setAttribute("aAlpha",new At(this.alpha,1).setUsage(ti)),e.setAttribute("aSize",new At(this.size,1).setUsage(ti)),this.mat=new Ut({uniforms:{uScale:{value:400},...jc},vertexShader:Jc+"attribute float aAlpha; attribute float aSize; attribute vec3 color; uniform float uScale;varying vec3 vColor; varying float vAlpha;void main(){ vColor = color; vAlpha = aAlpha; vec4 w = modelMatrix * vec4(position, 1.0); w.xy += bendAt(w.z);vec4 mv = viewMatrix * w;gl_PointSize = aAlpha > 0.0 ? aSize * uScale / max(0.1, -mv.z) : 0.0; gl_Position = projectionMatrix * mv; }",fragmentShader:"varying vec3 vColor; varying float vAlpha;void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.1, d) * vAlpha;if (a <= 0.0) discard; gl_FragColor = vec4(vColor * a, a); }",transparent:!0,depthWrite:!1,blending:ii}),this.points=new i_(e,this.mat),this.points.frustumCulled=!1}setViewport(e,t){this.mat.uniforms.uScale.value=e/2/Math.tan(t*Math.PI/360)}emit(e,t,i,s,r,a,o,l=2,c=0){for(let h=0;h<s;h++){const u=this.next;this.next=(this.next+1)%Yn;const d=u*3;this.pos[d]=e.x+(Math.random()-.5)*c,this.pos[d+1]=e.y+(Math.random()-.5)*c,this.pos[d+2]=e.z+(Math.random()-.5)*c;let f=0,g=0,x=0;do f=Math.random()*2-1,g=Math.random()*2-1,x=Math.random()*2-1;while(f*f+g*g+x*x>1);this.vel[d]=t.x+f*i,this.vel[d+1]=t.y+g*i,this.vel[d+2]=t.z+x*i,this.col[d]=r.r,this.col[d+1]=r.g,this.col[d+2]=r.b,this.size[u]=a*(.6+Math.random()*.8),this.maxLife[u]=this.life[u]=o*(.6+Math.random()*.6),this.drag[u]=l,this.alpha[u]=1}}update(e){for(let i=0;i<Yn;i++){if(this.life[i]<=0){this.alpha[i]=0;continue}this.life[i]-=e;const s=i*3,r=Math.max(0,1-this.drag[i]*e);this.vel[s]*=r,this.vel[s+1]*=r,this.vel[s+2]*=r,this.pos[s]+=this.vel[s]*e,this.pos[s+1]+=this.vel[s+1]*e,this.pos[s+2]+=this.vel[s+2]*e;const a=Math.max(0,this.life[i]/this.maxLife[i]);this.alpha[i]=a*a}const t=this.points.geometry;t.attributes.position.needsUpdate=!0,t.attributes.color.needsUpdate=!0,t.attributes.aAlpha.needsUpdate=!0,t.attributes.aSize.needsUpdate=!0}clear(){this.life.fill(0),this.alpha.fill(0)}}class tr{constructor(e,t,i){E(this,"mesh");E(this,"centers");E(this,"sides");E(this,"pos");E(this,"alpha");E(this,"mat");E(this,"primed",!1);this.n=e,this.width=t,this.centers=new Float32Array(e*3),this.sides=new Float32Array(e*3),this.pos=new Float32Array(e*2*3),this.alpha=new Float32Array(e*2);const s=[];for(let a=0;a<e-1;a++){const o=a*2;s.push(o,o+1,o+2,o+1,o+3,o+2)}const r=new Ct;r.setAttribute("position",new At(this.pos,3).setUsage(ti)),r.setAttribute("aAlpha",new At(this.alpha,1).setUsage(ti)),r.setIndex(s),this.mat=new Ut({uniforms:{uColor:{value:i.clone()},uGain:{value:1},...jc},vertexShader:Jc+"attribute float aAlpha; varying float vA; void main(){ vA = aAlpha; vec4 w = modelMatrix * vec4(position, 1.0); w.xy += bendAt(w.z);gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:"uniform vec3 uColor; uniform float uGain; varying float vA; void main(){ gl_FragColor = vec4(uColor * uGain * vA, vA); }",transparent:!0,depthWrite:!1,blending:ii,side:nn}),this.mesh=new it(r,this.mat),this.mesh.frustumCulled=!1}reset(){this.primed=!1}setColor(e){this.mat.uniforms.uColor.value.copy(e)}push(e,t,i){const s=this.n,r=(o,l,c)=>{o[l*3]=c.x,o[l*3+1]=c.y,o[l*3+2]=c.z};if(!this.primed){for(let o=0;o<s;o++)r(this.centers,o,e),r(this.sides,o,t);this.primed=!0}this.centers.copyWithin(3,0,(s-1)*3),this.sides.copyWithin(3,0,(s-1)*3),r(this.centers,0,e),r(this.sides,0,t);for(let o=0;o<s;o++){const l=1-o/(s-1),c=this.width*(.35+.65*l)*(.8+.5*i);for(let h=0;h<2;h++){const u=h===0?c:-c,d=(o*2+h)*3;this.pos[d]=this.centers[o*3]+this.sides[o*3]*u,this.pos[d+1]=this.centers[o*3+1]+this.sides[o*3+1]*u,this.pos[d+2]=this.centers[o*3+2]+this.sides[o*3+2]*u,this.alpha[o*2+h]=l*l*l*.8}}this.mat.uniforms.uGain.value=1+i*1.5;const a=this.mesh.geometry;a.attributes.position.needsUpdate=!0,a.attributes.aAlpha.needsUpdate=!0}}class jy{constructor(){E(this,"lines");E(this,"pos");E(this,"mat");E(this,"count",90);this.pos=new Float32Array(this.count*6);for(let t=0;t<this.count;t++)this.respawn(t,0,Math.random()*140);const e=new Ct;e.setAttribute("position",new At(this.pos,3).setUsage(ti)),this.mat=new ed({color:12577522,transparent:!0,opacity:.1,depthWrite:!1,blending:ii}),this.lines=new t_(e,this.mat),this.lines.frustumCulled=!1}respawn(e,t,i){const s=Math.random()*Math.PI*2,r=6+Math.random()*12,a=Math.cos(s)*r,o=Math.sin(s)*r,l=t-i,c=3+Math.random()*6,h=e*6;this.pos[h]=this.pos[h+3]=a,this.pos[h+1]=this.pos[h+4]=o,this.pos[h+2]=l,this.pos[h+5]=l-c}update(e,t,i,s){const r=i*.5*e;for(let a=0;a<this.count;a++){const o=a*6;this.pos[o+2]+=r,this.pos[o+5]+=r,this.pos[o+5]>t+4&&this.respawn(a,t,60+Math.random()*80)}this.lines.geometry.attributes.position.needsUpdate=!0,this.mat.opacity=.04+.4*s}}const Qy=.03,eS=30;class nh{constructor(e,t,i,s){E(this,"active",!1);E(this,"t",0);E(this,"pos",new D);E(this,"vel",new D);E(this,"rot",new D);E(this,"spin",new D);E(this,"z0",0);E(this,"roll",0);E(this,"side",1);E(this,"engine",1);E(this,"scrapeTimer",0);E(this,"lookSmooth",new D);E(this,"tmp",new D);E(this,"tmpV",new D);E(this,"points",[]);E(this,"euler",new Vn(0,0,0,"YXZ"));E(this,"settle",null);E(this,"camPos",new D);E(this,"camLook",new D);E(this,"camUp",new D);E(this,"camFov",40);this.particles=e,this.sparkColor=t,this.hotColor=i,this.onBounce=s}ensurePoints(e){if(this.points.length)return;const t=new Set,i=new D;e.mesh.children.forEach(s=>{const r=s;if(!r.isMesh||r.userData.fx)return;s.updateMatrix();const a=r.geometry.getAttribute("position");for(let o=0;o<a.count;o++){i.fromBufferAttribute(a,o).applyMatrix4(s.matrix);const l=`${i.x.toFixed(2)},${i.y.toFixed(2)},${i.z.toFixed(2)}`;t.has(l)||(t.add(l),this.points.push(i.clone()))}})}lowest(){this.euler.set(this.rot.x,0,this.rot.z);let e=1/0;for(const t of this.points)e=Math.min(e,this.tmpV.copy(t).applyEuler(this.euler).y);return e}start(e,t,i,s,r){this.active=!0,this.t=0,this.z0=t,this.roll=s,this.side=Math.sign(e-r)||(Math.random()<.5?-1:1),this.pos.set(e,.62,0),this.vel.set(this.side*(5+Math.random()*3),6.5+Math.random()*1.5,-i*.42),this.rot.set(0,0,0),this.spin.set((Math.random()-.5)*4,this.side*(2+Math.random()*2),-this.side*(7+Math.random()*3)),this.engine=1,this.scrapeTimer=0,this.settle=null,this.toWorld(this.pos.x,.6,-1.4,this.tmp),this.dir(this.vel.x*.3,6,this.vel.z*.6,this.tmpV),this.particles.emit(this.tmp,this.tmpV,11,110,this.hotColor,.18,.9,1.5,1.2),this.particles.emit(this.tmp,this.tmpV,7,40,this.sparkColor,.12,.5,2.2,.6),this.lookSmooth.copy(this.tmp)}stop(){this.active=!1}update(e,t,i){if(!this.active)return;this.t+=e,this.ensurePoints(i);const s=this.pos,r=this.vel;r.y-=eS*e,s.addScaledVector(r,e),this.rot.addScaledVector(this.spin,e);const a=Qy-this.lowest();s.y<a&&(s.y=a,r.y<-3?(this.onBounce(Math.min(1,-r.y/12)),this.burst(s,26),r.y*=-.32,this.spin.multiplyScalar(.7)):r.y=Math.max(0,r.y));const o=s.y<=a+.06&&r.y<=.5;if(Math.abs(s.x)>je-1.2&&(s.x=Math.sign(s.x)*(je-1.2),r.x*=-.35,this.burst(s,14)),o){const d=Math.max(0,1-1.7*e);r.x*=d,r.z*=d,this.spin.y*=Math.max(0,1-1.4*e);const f=Math.PI*2;this.settle??(this.settle={x:Math.round(this.rot.x/f)*f,z:Math.round(this.rot.z/f)*f});const g=Math.min(1,8*e);this.spin.x+=((this.settle.x-this.rot.x)*3.5-this.spin.x)*g,this.spin.z+=((this.settle.z-this.rot.z)*3.5-this.spin.z)*g;const x=Math.hypot(r.x,r.z);this.scrapeTimer-=e,x>2&&this.scrapeTimer<=0&&(this.scrapeTimer=.016,this.toWorld(s.x,.08,s.z+1.2,this.tmp),this.dir(-r.x*.25+(Math.random()-.5)*3,2+Math.random()*3,-r.z*.15+4,this.tmpV),this.particles.emit(this.tmp,this.tmpV,2.5,3,this.hotColor,.09,.45,2.5,.4))}this.engine=Math.max(0,1-this.t/.9)*(.55+.45*Math.abs(Math.sin(this.t*37))),i.crashPose(this.z0,this.roll,s,this.rot,this.engine);const l=this.t,c=this.side*7.6-this.side*Math.min(1.5,l*.6),h=1+Math.min(1,l*.8)*1.6,u=Math.min(-22+l*2,s.z-10);this.toWorld(c,h,u,this.camPos),this.toWorld(s.x,s.y+.2,s.z,this.tmp),this.lookSmooth.lerp(this.tmp,Math.min(1,t*9)),this.camLook.copy(this.lookSmooth),this.camUp.set(-Math.sin(this.roll),Math.cos(this.roll),0),this.camFov=38+Math.min(1,l*.4)*4}burst(e,t){this.toWorld(e.x,.1,e.z,this.tmp),this.dir(0,5,this.vel.z*.3,this.tmpV),this.particles.emit(this.tmp,this.tmpV,8,t,this.hotColor,.13,.6,2,.8)}toWorld(e,t,i,s){const r=Math.cos(this.roll),a=Math.sin(this.roll);return s.set(e*r-t*a,e*a+t*r,this.z0+i)}dir(e,t,i,s){const r=Math.cos(this.roll),a=Math.sin(this.roll);return s.set(e*r-t*a,e*a+t*r,i)}}const Bs=44,pl=22;class tS{constructor(){E(this,"group",new Cn);E(this,"solid");E(this,"wire");E(this,"wireMat");E(this,"slots",[]);E(this,"m",new ht);E(this,"q",new cr);E(this,"v",new D);E(this,"s",new D);const e=new Zt(1,1,1);this.solid=new wn(e,new Bn({color:1448481,roughness:.75,metalness:.2,envMapIntensity:.05}),Bs),this.wireMat=new Ht({color:ct(bt.accent,1),wireframe:!0,transparent:!0,opacity:0,blending:ii,depthWrite:!1}),this.wire=new wn(e,this.wireMat,Bs),this.solid.frustumCulled=this.wire.frustumCulled=!1,this.group.add(this.solid,this.wire);for(let t=0;t<Bs;t++)this.slots.push({x:0,z:0,w:0,h:0,d:0}),this.respawn(t,-t*pl)}respawn(e,t){const i=e%2?1:-1,s=this.slots[e];s.x=i*(24+Math.random()*50),s.z=t,s.w=3+Math.random()*7,s.d=s.w*(1+Math.random()*1.5),s.h=30+Math.random()*90,this.write(e)}write(e){const t=this.slots[e];this.v.set(t.x,t.h/2-45,t.z),this.s.set(t.w,t.h,t.d),this.m.compose(this.v,this.q,this.s),this.solid.setMatrixAt(e,this.m),this.wire.setMatrixAt(e,this.m)}reset(){for(let e=0;e<Bs;e++)this.respawn(e,-e*pl);this.solid.instanceMatrix.needsUpdate=this.wire.instanceMatrix.needsUpdate=!0}update(e,t,i){this.recycle(e),this.setLook(t,i)}recycle(e){let t=!1;for(let i=0;i<Bs;i++)this.slots[i].z>e+40&&(this.respawn(i,this.slots[i].z-Bs*pl),t=!0);t&&(this.solid.instanceMatrix.needsUpdate=this.wire.instanceMatrix.needsUpdate=!0)}setLook(e,t){this.wireMat.opacity=t*.8,this.wireMat.color.copy(e).multiplyScalar(1.5),this.wire.visible=t>.01}}const Ju=[[30,160],[400,2200],[5e3,12e3]];class nS{constructor(){E(this,"bass",0);E(this,"mid",0);E(this,"high",0);E(this,"data",null);E(this,"peaks",[.2,.2,.2]);E(this,"live",!1);E(this,"raw",[0,0,0]);E(this,"out",[0,0,0])}get fromAudio(){return this.live}update(e,t,i){let s=null;if(e){s=this.raw,(!this.data||this.data.length!==e.frequencyBinCount)&&(this.data=new Uint8Array(e.frequencyBinCount)),e.getByteFrequencyData(this.data);const a=e.context.sampleRate/e.fftSize;for(let o=0;o<3;o++){const l=Math.max(1,Math.floor(Ju[o][0]/a)),c=Math.min(this.data.length-1,Math.ceil(Ju[o][1]/a));let h=0;for(let u=l;u<=c;u++)h+=this.data[u];s[o]=h/((c-l+1)*255)}s[0]+s[1]+s[2]<.01&&(s=null)}if(this.live=s!==null,!s){const a=(i%1+1)%1;s=this.raw,s[0]=Math.exp(-a*5),s[1]=.4*Math.exp(-a*3),s[2]=Math.exp(-((i*2%1+1)%1)*9)*.7,this.peaks[0]=this.peaks[1]=this.peaks[2]=1}const r=this.out;r[0]=this.bass,r[1]=this.mid,r[2]=this.high;for(let a=0;a<3;a++){this.peaks[a]=Math.max(s[a],this.peaks[a]*Math.exp(-t*.15),.05);const o=Math.min(1,s[a]/this.peaks[a]),l=Math.max(0,(o-.35)/.65),c=l>r[a]?30:4;r[a]+=(l-r[a])*Math.min(1,t*c)}this.bass=r[0],this.mid=r[1],this.high=r[2]}}const iS="p25-tools",yc="kv";function sS(){return new Promise((n,e)=>{const t=indexedDB.open(iS,1);t.onupgradeneeded=()=>t.result.createObjectStore(yc),t.onsuccess=()=>n(t.result),t.onerror=()=>e(t.error)})}function rS(n,e){return sS().then(t=>new Promise((i,s)=>{const r=e(t.transaction(yc,n).objectStore(yc));r.onsuccess=()=>i(r.result),r.onerror=()=>s(r.error)}))}async function aS(){try{return await rS("readonly",n=>n.get("track"))??null}catch{return null}}const Sc=["DUSK","SIGNAL"],wr=n=>Math.floor(n).toLocaleString("en-US"),Na=["auto","high","medium","low"],oS={auto:"Auto",high:"High",medium:"Medium",low:"Low"};class lS{constructor(e,t){E(this,"layer");E(this,"stack",new RM);E(this,"menu");E(this,"settings");E(this,"controls");E(this,"capturing",null);E(this,"pause");E(this,"results");E(this,"raceResults");E(this,"resultsBody",J("div","col"));E(this,"settingsReturn",null);E(this,"menuFooter",J("div","footer"));E(this,"online");E(this,"onlineStatus",J("div","net-status"));E(this,"codeInput",J("input","code-input"));E(this,"hostLobby");E(this,"guestLobby");E(this,"lobbyBody",J("div","col lobby"));E(this,"inviteNote","");E(this,"inviteTimer",0);this.m=t,this.layer=J("div","layer"),this.layer.style.zIndex="5",e.appendChild(this.layer),this.menu=this.buildMenu(),this.settings=this.buildSettings(),this.controls=this.buildControls(),this.pause=this.buildPause(),this.results=this.buildResults(),this.raceResults=this.buildRaceResults(),this.online=this.buildOnline(),this.hostLobby=this.buildLobby(!0),this.guestLobby=this.buildLobby(!1)}get open(){return this.stack.current!==null}menuColumnRight(){const e=this.menu.root.querySelector(".col"),t=e==null?void 0:e.getBoundingClientRect();return t&&t.width?t.right/innerWidth:.45}showMenu(){this.stack.show(this.menu)}showPause(){this.stack.show(this.pause)}hide(){this.stack.show(null)}showOnline(e="",t=!1){this.onlineStatus.textContent=e,this.onlineStatus.classList.toggle("bad",t),this.stack.show(this.online)}showLobby(){const e=this.m.online.lobby(),t=e.host?this.hostLobby:this.guestLobby;this.renderLobby(e),this.stack.current!==t?this.stack.show(t):t.list.refresh()}refreshLobby(){(this.stack.current===this.hostLobby||this.stack.current===this.guestLobby)&&this.showLobby()}buildOnline(){const e=this.m,t=this.codeInput;t.type="text",t.maxLength=5,t.placeholder="CODE",t.autocomplete="off",t.spellcheck=!1,t.setAttribute("autocapitalize","characters"),t.setAttribute("aria-label","Room code");const i=()=>{const l=t.value.toUpperCase().replace(/[^A-Z0-9]/g,"");if(l.length<5){this.onlineStatus.textContent="Type the 5-letter room code first.",this.onlineStatus.classList.add("bad"),t.focus();return}e.online.join(l)};t.addEventListener("input",()=>t.value=t.value.toUpperCase().replace(/[^A-Z0-9]/g,"")),t.addEventListener("keydown",l=>{l.key==="Enter"&&(l.preventDefault(),l.stopPropagation(),i())});const s=[{kind:"action",label:"Host a room",primary:!0,detail:()=>"Get a code to share",run:e.online.host},{kind:"action",label:"Join with code",run:i},{kind:"action",label:"Back",run:()=>this.stack.show(this.menu)}],r=J("label","code-row");r.append(J("span","","Room code"),t);const a=J("div","footer","Same Wi-Fi or across the internet. Everyone races the same course; rivals show as see-through crafts."),o=this.screen("dim",s,[J("div","heading","Online race"),r],[this.onlineStatus,a]);return o.back=()=>this.stack.show(this.menu),o}buildLobby(e){const t=this.m,i={kind:"action",label:"Invite link",detail:()=>this.inviteNote||"Copy a link that joins",run:()=>void t.online.invite().then(l=>{this.inviteNote=l,this.refreshLobby(),clearTimeout(this.inviteTimer),this.inviteTimer=window.setTimeout(()=>{this.inviteNote="",this.refreshLobby()},4e3)})},s=e?[{kind:"action",label:"Start race",primary:!0,detail:()=>t.online.lobby().status,run:t.online.start},{kind:"choice",label:"Track",value:t.trackName,step:t.stepTrack},{kind:"choice",label:"Craft",value:t.skinName,locked:t.skinLocked,step:t.stepSkin},i,{kind:"action",label:"Leave room",run:t.online.leave}]:[{kind:"action",label:"Track",detail:()=>t.online.lobby().track,run:()=>{}},{kind:"choice",label:"Craft",value:t.skinName,locked:t.skinLocked,step:t.stepSkin},i,{kind:"action",label:"Leave room",run:t.online.leave}],r=J("section","screen dim");r.hidden=!0;const a=new Ua(s),o=J("div","col");return o.append(this.lobbyBody,a.root),r.appendChild(o),this.layer.appendChild(r),{root:r,list:a,back:t.online.leave,onShow:()=>o.prepend(this.lobbyBody)}}renderLobby(e){const t=this.lobbyBody;t.replaceChildren();const i=J("div","room-code");i.append(J("span","","Room"),J("b","",e.code)),t.append(J("div","heading",e.host?"Your room":"Joined room"),i);const s=J("div","lobby-players");for(const a of e.players){const o=J("b","",a.you?`${a.name} · YOU`:a.name);o.style.color=a.color,s.append(o,J("span","",a.craft),J("span",a.ready?"ok":"wait",a.ready?"READY":"LOADING"))}t.appendChild(s);const r=J("div","footer",e.host?"Share the code. Start when everyone is ready.":e.status);t.appendChild(r)}screen(e,t,i,s=[],r){const a=J("section",`screen ${e}`);a.hidden=!0;const o=J("div","col"),l=new Ua(t);return o.append(...i,l.root,...s),a.appendChild(o),this.layer.appendChild(a),{root:a,list:l,back:r}}buildMenu(){const e=this.m,t=J("h1","title");t.append(Sc[0],J("span","",Sc[1]));const i=[{kind:"action",label:"Stage",primary:!0,detail:()=>e.stageBest()||"One song · graded",run:e.play},{kind:"action",label:"Endless",detail:()=>"Loops and speeds up",run:e.playEndless},{kind:"action",label:"Daily Run",detail:()=>{const r=e.daily();return r.best?`${r.track} · best ${wr(r.best)}`:r.track},run:e.playDaily},{kind:"action",label:"Race vs AI",detail:()=>"3 rivals",run:e.playRaceAI},{kind:"action",label:"Online Race",detail:()=>"2–4 players · room code",run:()=>this.showOnline()},...e.playRace?[{kind:"action",label:"Race · 2 players",detail:()=>"Split screen",run:e.playRace}]:[],{kind:"choice",label:"Track",value:e.trackName,step:e.stepTrack},{kind:"choice",label:"Craft",value:e.skinName,locked:e.skinLocked,step:e.stepSkin},{kind:"action",label:"Settings",run:()=>this.openSettings(this.menu)}],s=this.screen("menu",i,[t,J("div","tagline","Ride the music close to the danger")],[this.menuFooter]);return s.onShow=()=>{this.menuFooter.replaceChildren();const r=J("span","","BEST ");r.appendChild(J("b","",wr(e.best()))),this.menuFooter.append(r,J("span","keys-hint","↑↓ select · ←→ change · Enter play"))},s}openSettings(e){this.settingsReturn=e,this.stack.show(this.settings)}buildSettings(){const e=this.m,t=e.settings,i=()=>e.onSettings(t),s=[{kind:"slider",label:"Music volume",min:0,max:1,step:.05,get:()=>t.musicVolume,set:o=>(t.musicVolume=o,i()),format:o=>`${Math.round(o*100)}%`},{kind:"slider",label:"Effects volume",min:0,max:1,step:.05,get:()=>t.effectsVolume,set:o=>(t.effectsVolume=o,i()),format:o=>`${Math.round(o*100)}%`},{kind:"toggle",label:"Reduce flashing",get:()=>t.reduceFlashing,set:o=>(t.reduceFlashing=o,i())},{kind:"toggle",label:"Screen shake",get:()=>t.screenShake,set:o=>(t.screenShake=o,i())},{kind:"choice",label:"Quality",value:()=>oS[t.quality],step:o=>{t.quality=Na[(Na.indexOf(t.quality)+o+Na.length)%Na.length],i()}},{kind:"slider",label:"Steering",min:.6,max:1.4,step:.05,get:()=>t.sensitivity,set:o=>(t.sensitivity=o,i()),format:o=>`${o.toFixed(2)}×`},{kind:"slider",label:"Audio delay",min:-200,max:200,step:5,get:()=>t.audioOffsetMs,set:o=>(t.audioOffsetMs=o,i()),format:o=>`${o>0?"+":""}${o} ms`},{kind:"action",label:"Controls",run:()=>this.stack.show(this.controls)},{kind:"action",label:"Back",run:()=>this.stack.show(this.settingsReturn??this.menu)}],r=J("div","footer","Audio delay: raise it if the world pulses before you hear the beat."),a=this.screen("dim",s,[J("div","heading","Settings")],[r]);return a.back=()=>this.stack.show(this.settingsReturn??this.menu),a}buildControls(){const e=this.m.settings,t=(a,o)=>({kind:"action",label:a,detail:()=>this.capturing===o?"Press a key…":hS(e.keys[o]),run:()=>this.capture(o)}),i=[t("Steer left","left"),t("Steer right","right"),t("Overdrive","overdrive"),t("Pause","pause"),{kind:"action",label:"Reset to defaults",run:()=>{e.keys={...Gr},this.m.onSettings(e),this.controls.list.refresh()}},{kind:"action",label:"Back",run:()=>this.stack.show(this.settings)}],s=J("div","footer","Arrow keys, ↑ / Shift for Overdrive and Esc for pause always work too. Touch: drag to steer, double tap for Overdrive."),r=this.screen("dim",i,[J("div","heading","Controls")],[s]);return r.back=()=>this.stack.show(this.settings),r}capture(e){this.capturing=e,this.controls.list.refresh();const t=i=>{i.preventDefault(),i.stopImmediatePropagation(),removeEventListener("keydown",t,!0);const s=i.key.toLowerCase();if(s!=="escape"&&s!=="enter"){const r=this.m.settings.keys,a=Object.keys(r).find(o=>r[o]===s&&o!==e);a&&(r[a]=r[e]),r[e]=s,this.m.onSettings(this.m.settings)}this.capturing=null,this.controls.list.refresh()};addEventListener("keydown",t,!0)}buildPause(){const e=this.m,t=[{kind:"action",label:"Resume",primary:!0,run:e.resume},{kind:"action",label:"Restart",run:e.restart},{kind:"action",label:"Settings",run:()=>this.openSettings(this.pause)},{kind:"action",label:"Quit to menu",run:e.toMenu}],i=this.screen("dim",t,[J("div","heading","Paused")]);return i.back=e.resume,i}buildRaceResults(){const e=this.m,t=[{kind:"action",label:"Rematch",primary:!0,run:e.restart},{kind:"action",label:"Menu",run:e.toMenu}],i=J("section","screen dim");i.hidden=!0;const s=new Ua(t),r=J("div","col");return r.append(this.resultsBody,s.root),i.appendChild(r),this.layer.appendChild(i),{root:i,list:s,back:e.toMenu,onShow:()=>r.prepend(this.resultsBody)}}buildResults(){const e=this.m,t=[{kind:"action",label:"Retry",primary:!0,run:e.restart},{kind:"action",label:"Menu",run:e.toMenu}],i=J("section","screen dim");i.hidden=!0;const s=new Ua(t),r=J("div","col");return r.append(this.resultsBody,s.root),i.appendChild(r),this.layer.appendChild(i),{root:i,list:s,back:e.toMenu,onShow:()=>r.prepend(this.resultsBody)}}showRaceResults(e){const t=this.resultsBody;t.replaceChildren();const i=J("div","winner",e.headline);i.style.color=e.headlineColor,t.append(J("div","heading",`Race · ${e.track}`),i),e.margin&&t.appendChild(J("div","best",e.margin));const s=J("div","race-table standings");for(const r of["","Racer","Finish","Crashes","Grazes"])s.appendChild(J("span","",r));for(const r of e.rows){const a=J("b","",r.name);a.style.color=r.color;const o=r.time===null?"DNF":`${r.estimated?"~":""}${r.time.toFixed(2)} s`;if(s.append(J("b","",`${r.pos}`),a,J("b","",o),J("b","",String(r.crashes)),J("b","",String(r.grazes))),r.you)for(const l of[...s.children].slice(-5))l.classList.add("you")}t.appendChild(s),e.note&&t.appendChild(J("div","footer",e.note)),this.stack.show(this.raceResults),this.raceResults.list.setFocus(0)}showResults(e){const t=this.resultsBody;t.replaceChildren(),t.append(J("div",`heading${e.cleared?"":" bad"}`,e.title));const i=J("div","score-row");e.grade&&i.appendChild(J("div",`grade grade-${e.grade.toLowerCase()}`,e.grade)),i.appendChild(J("div","big-score",wr(e.score))),t.appendChild(i);const s=J("div",`best${e.isNewBest?" new":""}`,e.isNewBest?"NEW BEST":`BEST ${wr(e.best)}`);t.appendChild(s);for(const o of e.unlocked)t.appendChild(J("div","unlock",`NEW CRAFT UNLOCKED · ${o.toUpperCase()}`));const r=J("div","stats"),a=(o,l)=>{const c=J("div","stat");c.append(J("span","",o),J("b","",l)),r.appendChild(c)};if(e.stageProgress!==void 0&&!e.cleared?a("Stage",`${Math.floor(e.stageProgress*100)}%`):a("Distance",`${wr(e.distance)} m`),a("Sector",String(e.sector)),a("Best chain",`×${e.bestChain}`),a("Grazes",String(e.grazes)),a("Shards",String(e.shards)),a("Smashed",String(e.smashes)),t.appendChild(r),e.chain.length>4){t.appendChild(J("div","graph-label","CHAIN OVER THE RUN"));const o=J("canvas","graph");t.appendChild(o),requestAnimationFrame(()=>cS(o,e.chain,e.sectorMarks))}this.stack.show(this.results),this.results.list.setFocus(0)}}function cS(n,e,t){const i=devicePixelRatio||1,s=n.clientWidth*i,r=n.clientHeight*i;n.width=s,n.height=r;const a=n.getContext("2d"),o=Math.max(4,...e),l=h=>h/(e.length-1)*s,c=h=>r-4*i-(h-1)/(o-1)*(r-10*i);a.fillStyle="rgba(150,180,200,0.25)";for(const h of t)a.fillRect(Math.round(l(h)),0,i,r);a.strokeStyle="rgba(150,180,200,0.18)",a.beginPath(),a.moveTo(0,r-.5*i),a.lineTo(s,r-.5*i),a.stroke(),a.beginPath(),a.moveTo(0,c(e[0]));for(let h=1;h<e.length;h++)a.lineTo(l(h),c(e[h-1])),a.lineTo(l(h),c(e[h]));a.lineTo(s,r),a.lineTo(0,r),a.closePath(),a.fillStyle="rgba(255,217,138,0.12)",a.fill(),a.beginPath(),a.moveTo(0,c(e[0]));for(let h=1;h<e.length;h++)a.lineTo(l(h),c(e[h-1])),a.lineTo(l(h),c(e[h]));a.strokeStyle="#ffd98a",a.lineWidth=1.5*i,a.stroke()}function hS(n){return{" ":"Space",arrowleft:"←",arrowright:"→",arrowup:"↑",arrowdown:"↓",escape:"Esc",shift:"Shift",control:"Ctrl",alt:"Alt",tab:"Tab"}[n]??n.toUpperCase()}const mn=[{id:"titanium",name:"Titanium",unlockAt:0,body:10134189,metalness:.75,roughness:.36,trim:15660287,engine:4190944},{id:"signal",name:"Signal",unlockAt:15e3,body:15330802,metalness:.2,roughness:.45,trim:4190944,engine:4190944},{id:"violet",name:"Violet Hour",unlockAt:4e4,body:3814736,metalness:.7,roughness:.3,trim:13220095,engine:10257663},{id:"obsidian",name:"Obsidian",unlockAt:8e4,body:1053206,metalness:.9,roughness:.15,trim:16777215,engine:5809919}];function Zr(n){return mn.find(e=>e.id===n)??mn[0]}const _d="p25.progress.v1",ju=["S","A","B","C","D"];function uS(n,e){return n?e?ju.indexOf(n)<ju.indexOf(e):!0:!1}function Qu(){let n=0;try{n=Number(localStorage.getItem("p25.best.v1"))||0}catch{}return{best:n,bestByTrack:{},skin:"titanium",daily:null,track:"",stageBest:{}}}function fS(){try{const n=localStorage.getItem(_d);if(n)return{...Qu(),...JSON.parse(n)}}catch{}return Qu()}function bc(n){try{localStorage.setItem(_d,JSON.stringify(n))}catch{}}function Vr(n){return mn.filter(e=>n.best>=e.unlockAt).map(e=>e.id)}const Fa=["low","medium","high"],Md="p25.quality.auto.v1",dS=.5;function yd(){try{const n=localStorage.getItem(Md);return n==="low"||n==="medium"||n==="high"?n:null}catch{return null}}function ef(n){try{localStorage.setItem(Md,n)}catch{}}function pS(n){return n==="auto"?yd()==="low":n==="low"}class mS{constructor(e,t,i,s){E(this,"level","auto");E(this,"effective","high");E(this,"scale",1);E(this,"onDowngrade",null);E(this,"posts");E(this,"ema",1/60);E(this,"timer",0);E(this,"slowAtMin",0);E(this,"fastAtFull",0);E(this,"downgradedThisSession",!1);E(this,"deviceDpr",devicePixelRatio||1);this.renderer=e,this.onResize=i,this.phone=s,this.posts=[t]}maxDpr(e=this.effective){return Math.min(this.deviceDpr,e==="high"?1.75:e==="medium"?1.5:1)}apply(e){this.level=e,this.effective=e==="auto"?yd()??(this.phone?"medium":"high"):e,this.scale=1,this.slowAtMin=this.fastAtFull=0,this.ema=1/60,this.commit()}commit(){const e=this.maxDpr(),t=this.effective==="low"?e:Math.max(Math.min(1,e),e*this.scale);this.renderer.setPixelRatio(t);for(const i of this.posts)i.enabled=this.effective!=="low"&&i.allowed,i.setTier(this.effective==="high"?"high":"medium");this.renderer.toneMapping=this.posts[0].enabled?Si:Tf,this.onResize()}minScale(){const e=this.maxDpr();return e>1?Math.max(1/e,.7):1}sample(e){var r;if(e<=0)return;const t=Math.min(e,.25);if(this.ema+=(t-this.ema)*.1,this.timer+=t,this.timer<dS)return;this.timer=0;const i=this.minScale();if(this.ema>1/50&&this.scale>i+.001){this.scale=Math.max(i,this.scale-.1),this.commit();return}if(this.ema<1/58&&this.scale<1-.001){this.scale=Math.min(1,this.scale+.05),this.commit();return}if(this.level!=="auto")return;const s=Fa.indexOf(this.effective);if(this.ema>1/45&&this.scale<=i+.001&&s>0){++this.slowAtMin>=2&&(this.effective=Fa[s-1],this.scale=1,this.slowAtMin=0,this.downgradedThisSession=!0,ef(this.effective),this.commit(),(r=this.onDowngrade)==null||r.call(this,this.effective));return}this.slowAtMin=0,!this.downgradedThisSession&&this.ema<1/59&&this.scale>=1&&s<Fa.length-1&&!(this.phone&&s>=1)?++this.fastAtFull>=60&&(this.effective=Fa[s+1],this.fastAtFull=0,ef(this.effective),this.commit()):this.fastAtFull=0}}const gS={name:"none",loadingDone(){},gameplayStart(){},gameplayStop(){},midgameBreak:()=>Promise.resolve()};function Sd(n){return new Promise((e,t)=>{const i=document.createElement("script");i.src=n,i.async=!0,i.onload=()=>e(),i.onerror=()=>t(new Error(`Could not load ${n}`)),document.head.appendChild(i)})}async function vS(){await Sd("https://game-cdn.poki.com/scripts/v2/poki-sdk.js");const n=window.PokiSDK;return await n.init(),{name:"poki",loadingDone:()=>void n.gameLoadingFinished(),gameplayStart:()=>void n.gameplayStart(),gameplayStop:()=>void n.gameplayStop(),midgameBreak:e=>Promise.resolve(n.commercialBreak(e)).then(()=>{},()=>{})}}async function xS(){await Sd("https://sdk.crazygames.com/crazygames-sdk-v3.js");const n=window.CrazyGames.SDK;return await n.init(),{name:"crazygames",loadingDone:()=>void n.game.loadingStop(),gameplayStart:()=>void n.game.gameplayStart(),gameplayStop:()=>void n.game.gameplayStop(),midgameBreak:e=>new Promise(t=>{n.ad.requestAd("midgame",{adStarted:e,adFinished:()=>t(),adError:()=>t()})})}}function tf(n){let e=!1;return{name:n.name,loadingDone:()=>n.loadingDone(),gameplayStart:()=>{e||n.gameplayStart(),e=!0},gameplayStop:()=>{e&&n.gameplayStop(),e=!1},midgameBreak:t=>n.midgameBreak(t)}}async function _S(n){try{if(n==="poki")return tf(await vS());if(n==="crazygames")return tf(await xS())}catch(e){console.warn("Portal SDK unavailable; continuing without it.",e)}return gS}const MS=Math.random().toString(36).slice(2,10),Za=[];function Wn(n,e={}){const t={name:n,t:Date.now(),session:MS,...e};Za.push(t),Za.length>100&&Za.shift()}addEventListener("visibilitychange",()=>{});const Oa=[0,2,4,7,9,12,14,16,19,21],yS=.85,SS=.27;function bS(n){const t=new Float32Array(2048),i=Math.tanh(n);for(let s=0;s<2048;s++)t[s]=Math.tanh((s/2047*2-1)*n)/i;return t}function nf(n,e,t,i){const s=n.sampleRate,r=Math.floor(s*e),a=n.createBuffer(2,r,s);for(let o=0;o<2;o++){const l=a.getChannelData(o);let c=0;for(let h=0;h<r;h++){const u=h/r;c+=(Math.random()*2-1-c)*(1-(.1+t*u)),l[h]=h<s*i?0:c*Math.exp(-6.9*u)}}return a}class ES{constructor(e){E(this,"rig",null);E(this,"beds",null);E(this,"shardStep",0);E(this,"lastShard",-9);E(this,"pan",0);this.get=e}r(){const e=this.get();if(!e)return null;if(this.rig&&this.rig.ctx===e.ctx)return this.rig;const t=e.ctx,i=g=>{const x=t.createBiquadFilter();return x.type="highpass",x.frequency.value=g,x},s=t.createGain(),r=t.createConvolver();r.buffer=nf(t,1.3,.6,.006);const a=t.createGain();a.gain.value=.55,s.connect(i(280)).connect(r).connect(a).connect(e.out);const o=t.createGain(),l=t.createConvolver();l.buffer=nf(t,3.2,.85,.02);const c=t.createGain();c.gain.value=.5,o.connect(i(180)).connect(l).connect(c).connect(e.out);const h=t.createWaveShaper();h.curve=bS(5),h.oversample="2x";const u=t.createGain();u.gain.value=.7,h.connect(u).connect(e.out);const d=t.createBuffer(1,t.sampleRate*2,t.sampleRate),f=d.getChannelData(0);for(let g=0;g<f.length;g++)f[g]=Math.random()*2-1;return this.rig={ctx:t,out:e.out,room:s,hall:o,dist:h,noise:d},this.rig}env(e,t,i,s,r,a={}){const o=e.ctx,l=o.createGain();l.gain.setValueAtTime(1e-4,t),l.gain.linearRampToValueAtTime(Math.max(2e-4,i*yS),t+s),l.gain.exponentialRampToValueAtTime(1e-4,t+Math.max(s+.006,r));const c=Math.max(-1,Math.min(1,(a.pan??0)+this.pan));let h=l;if(c){const u=o.createStereoPanner();u.pan.value=c,l.connect(u),h=u}if(h.connect(a.dist?e.dist:e.out),a.verb){const u=o.createGain();u.gain.value=a.verb,h.connect(u).connect(a.hall?e.hall:e.room)}return l}tone(e,t,i,s,r,a,o,l={}){const c=e.ctx.createOscillator();c.type=t,c.frequency.setValueAtTime(i,r),s!==i&&c.frequency.exponentialRampToValueAtTime(s,r+o),c.connect(this.env(e,r,a,l.a??.003,o,l)),c.start(r),c.stop(r+o+.04)}noiseInto(e,t,i,s,r=1){const a=e.ctx.createBufferSource();a.buffer=e.noise,a.playbackRate.value=r,a.connect(s),a.start(t,Math.random()*1.5),a.stop(t+i+.04)}hiss(e,t,i,s,r,a,o,l,c={}){const h=e.ctx.createBiquadFilter();h.type=t,h.Q.value=c.q??1,h.frequency.setValueAtTime(i,r),s!==i&&h.frequency.exponentialRampToValueAtTime(s,r+l),h.connect(this.env(e,r,a,o,l,c)),this.noiseInto(e,r,l,h,c.rate??1)}metal(e,t,i,s,r,a={}){[1,2.76,5.4,8.93].forEach((o,l)=>this.tone(e,"sine",t*o,t*o*.995,i,s/(1+l*.9),r/(1+l*.7),{...a,a:.001}))}pass(e,t,i,s,r,a,o,l,c,h,u={}){const d=e.ctx,f=d.createBiquadFilter();f.type=t,f.Q.value=u.q??.9,f.frequency.setValueAtTime(i,r),f.frequency.exponentialRampToValueAtTime(s,r+l);const g=d.createStereoPanner();g.pan.setValueAtTime(Math.max(-1,Math.min(1,c+this.pan)),r),g.pan.linearRampToValueAtTime(Math.max(-1,Math.min(1,h+this.pan)),r+l);const x=this.pan;this.pan=0,f.connect(g).connect(this.env(e,r,a,o,l,{...u,pan:0})),this.pan=x,this.noiseInto(e,r,l,f,u.rate??1)}ensureBeds(e){if(this.beds&&this.beds.ctx===e.ctx)return this.beds;const t=e.ctx,i=t.currentTime,s=t.createGain();s.gain.value=0,s.connect(e.room);const r=t.createGain();r.gain.value=0,r.connect(e.out),r.connect(s);const a=t.createBufferSource();a.buffer=e.noise,a.loop=!0,a.start(i);const o=[1.6,.9,.5].map((_,C)=>{const B=t.createBiquadFilter();B.type="bandpass",B.Q.value=22,B.frequency.value=120*(C+1);const N=t.createGain();return N.gain.value=_,a.connect(B).connect(N).connect(r),B}),l=t.createGain();l.gain.value=.25,l.connect(r);const c=t.createOscillator();c.frequency.value=55,c.connect(l);const h=t.createOscillator();h.frequency.value=6;const u=t.createGain();u.gain.value=.12,h.connect(u).connect(l.gain);const d=t.createBiquadFilter();d.type="highpass",d.frequency.value=6e3;const f=t.createGain();f.gain.value=0,a.connect(d).connect(f).connect(r);const g=t.createOscillator();g.type="square",g.frequency.value=31;const x=t.createGain();x.gain.value=0,g.connect(x).connect(f.gain);for(const _ of[c,h,g])_.start(i);const m=t.createBufferSource();m.buffer=e.noise,m.loop=!0;const p=t.createBiquadFilter();p.type="bandpass",p.Q.value=.7,p.frequency.value=800;const y=t.createGain();y.gain.value=0,m.connect(p).connect(y).connect(e.out),y.connect(s),m.start(i);const S=t.createBufferSource();S.buffer=e.noise,S.loop=!0,S.playbackRate.value=.7;const M=t.createBiquadFilter();M.type="bandpass",M.frequency.value=1500,M.Q.value=7;const I=t.createGain();I.gain.value=.6;const w=t.createOscillator();w.frequency.value=23;const R=t.createGain();R.gain.value=.4,w.connect(R).connect(I.gain);const L=t.createGain();L.gain.value=0;const v=t.createStereoPanner();return S.connect(M).connect(I).connect(L).connect(v).connect(e.out),S.start(i),w.start(i),this.beds={ctx:t,engine:r,resonators:o,sub:c,throb:h,crackle:x,wind:y,windFilter:p,grind:L,grindPan:v,grindFilter:M,roomSend:s},this.beds}drive(e){const t=this.r();if(!t)return;const i=this.ensureBeds(t),s=t.ctx.currentTime,r=Math.max(0,Math.min(2.4,e.speed)),a=.07,o=e.active?1:e.idle?.45:0,l=95+55*(e.active?r:.4)+80*e.boost;i.resonators.forEach((u,d)=>u.frequency.setTargetAtTime(l*(d+1),s,.1)),i.sub.frequency.setTargetAtTime(l/2,s,.1),i.throb.frequency.setTargetAtTime(5+4*r+8*e.boost,s,.1),i.crackle.gain.setTargetAtTime(.06*e.boost*o,s,.08),i.engine.gain.setTargetAtTime(SS*o,s,e.active||e.idle?a:.04);const c=e.active?.035+.05*Math.max(0,r-.6)+.07*e.boost:0;i.wind.gain.setTargetAtTime(c*(e.tunnel?1.7:1),s,e.active?.15:.35),i.windFilter.frequency.setTargetAtTime((e.tunnel?420:700)+900*r+1500*e.boost,s,.15),i.roomSend.gain.setTargetAtTime(e.tunnel?.55:.08,s,.25);const h=e.active&&e.riding!==0;i.grind.gain.setTargetAtTime(h?.16+.05*r:0,s,h?.03:.08),e.riding&&i.grindPan.pan.setTargetAtTime(Math.max(-1,Math.min(1,e.riding*.75+this.pan)),s,.05),i.grindFilter.frequency.setTargetAtTime(1200+500*r,s,.1)}graze(e,t){const i=this.r();if(!i)return;const s=i.ctx.currentTime;this.pass(i,"lowpass",2200+1200*e,260,s,.45+.25*e,.04,.45,t,-t*.5,{verb:.2,rate:.6}),this.tone(i,"sine",170,70,s,.35+.25*e,.32,{pan:t*.4})}razor(e){const t=this.r();if(!t)return;const i=t.ctx.currentTime;this.hiss(t,"bandpass",5200,1300,i,.6,.01,.38,{q:9,verb:.3,pan:e*.5}),this.metal(t,880,i,.25,.7,{verb:.5,hall:!0,pan:e*.3}),this.tone(t,"sine",120,38,i,.9,.28),this.tone(t,"sawtooth",90,45,i,.18,.2,{dist:!0})}edge(e){const t=this.r();if(!t)return;const i=t.ctx.currentTime;this.metal(t,160,i,.3,.45,{pan:e*.8,verb:.3}),this.tone(t,"sawtooth",100,45,i,.25,.18,{dist:!0,pan:e*.6}),this.hiss(t,"bandpass",2600,900,i,.35,.004,.28,{pan:e*.8,q:3})}wallChain(e){const t=this.r();if(!t)return;const i=t.ctx.currentTime,s=880*2**(Oa[Math.max(0,Math.min(Oa.length-1,e-2))]/12);this.metal(t,s,i,.36,.55,{verb:.45,hall:!0}),this.hiss(t,"bandpass",3200,2e3,i,.45,.002,.12,{q:5})}heatUp(e){const t=this.r();if(!t)return;const i=t.ctx.currentTime,s=t.ctx,r=90*2**(e/3),a=s.createOscillator();a.type="sawtooth",a.frequency.setValueAtTime(r,i),a.frequency.exponentialRampToValueAtTime(r*2.5,i+.28);const o=s.createBiquadFilter();o.type="lowpass",o.Q.value=4,o.frequency.setValueAtTime(300,i),o.frequency.exponentialRampToValueAtTime(2600,i+.28),a.connect(o).connect(this.env(t,i,.16,.24,.34,{verb:.3})),a.start(i),a.stop(i+.4),this.metal(t,600*2**(e/4),i+.26,.14,.45,{verb:.4,hall:!0})}shard(){const e=this.r();if(!e)return;const t=e.ctx.currentTime;this.shardStep=t-this.lastShard<.9?Math.min(this.shardStep+1,Oa.length-1):0,this.lastShard=t;const i=1046*2**(Oa[this.shardStep]/12),s={verb:.6,hall:!0,pan:(Math.random()-.5)*.3};this.tone(e,"sine",i,i,t,.4,.9,s),this.tone(e,"sine",i*2.71,i*2.71,t,.12,.5,s),this.tone(e,"sine",i*4.13,i*4.13,t,.06,.3,s),this.tone(e,"sine",220,220,t,.2,.25)}smash(){const e=this.r();if(!e)return;const t=e.ctx.currentTime;this.tone(e,"sine",95,28,t,1.1,.7),this.tone(e,"sawtooth",70,35,t,.45,.45,{dist:!0}),this.hiss(e,"highpass",1800,900,t,.7,.001,.5,{verb:.45,hall:!0,q:.6});for(let i=0;i<12;i++){const s=t+Math.random()*.25,r=2e3+Math.random()*7e3;this.hiss(e,"bandpass",r,r*.7,s,.28,.001,.03+Math.random()*.08,{pan:(Math.random()-.5)*1.8,q:7,verb:.35})}}hit(e){const t=this.r();if(!t)return;const i=t.ctx.currentTime;this.metal(t,135,i,.55,.7,{verb:.4,hall:!0,pan:e*.4}),this.tone(t,"sawtooth",110,40,i,.6,.25,{dist:!0,pan:e*.3}),this.tone(t,"sine",90,34,i,1,.4),this.hiss(t,"lowpass",3e3,250,i,.5,.002,.3,{pan:e*.4})}thud(e){const t=this.r();if(!t)return;const i=t.ctx.currentTime;this.tone(t,"sine",80,28,i,.5+.6*e,.45),this.tone(t,"sawtooth",70,32,i,.2*e,.25,{dist:!0}),this.hiss(t,"lowpass",2400,200,i,.25+.3*e,.003,.4,{verb:.3}),e>.4&&this.metal(t,110+Math.random()*60,i,.25*e,.5,{pan:(Math.random()-.5)*.6,verb:.35,hall:!0})}crash(){const e=this.r();if(!e)return;const t=e.ctx.currentTime;this.hiss(e,"lowpass",3500,70,t,.9,.003,1.6,{dist:!0,verb:.5,hall:!0}),this.tone(e,"sine",72,18,t,1.3,1.6),this.tone(e,"sawtooth",55,25,t,.55,1,{dist:!0}),this.metal(e,118,t,.5,1.2,{pan:-.4,verb:.5,hall:!0}),this.metal(e,167,t+.05,.35,1,{pan:.45,verb:.5,hall:!0});for(let i=0;i<16;i++){const s=t+.1+Math.random()*1.1,r=900+Math.random()*4e3;this.hiss(e,"bandpass",r,r,s,.15+Math.random()*.2,.001,.04,{pan:(Math.random()-.5)*1.8,q:4,verb:.3})}}overdrive(){const e=this.r();if(!e)return;const t=e.ctx.currentTime;this.hiss(e,"bandpass",200,6e3,t,.7,.42,.46,{q:.8,verb:.3}),this.hiss(e,"highpass",400,2400,t+.42,.5,.02,.9,{q:.6,verb:.4,hall:!0}),this.tone(e,"sine",130,32,t+.42,1.2,.9),this.tone(e,"sawtooth",65,40,t+.42,.5,.8,{dist:!0})}fluxReady(){const e=this.r();if(!e)return;const t=e.ctx.currentTime,i=e.ctx,s=i.createOscillator();s.type="sawtooth",s.frequency.setValueAtTime(110,t),s.frequency.exponentialRampToValueAtTime(330,t+.5);const r=i.createBiquadFilter();r.type="lowpass",r.Q.value=4,r.frequency.setValueAtTime(300,t),r.frequency.exponentialRampToValueAtTime(3e3,t+.5),s.connect(r).connect(this.env(e,t,.22,.4,.6,{verb:.3})),s.start(t),s.stop(t+.65),this.metal(e,1900,t+.48,.1,.35,{verb:.4})}sector(){const e=this.r();if(!e)return;const t=e.ctx.currentTime;this.tone(e,"sine",62,28,t,1.1,1.3),this.hiss(e,"lowpass",2500,180,t,.5,.01,1.2,{verb:.6,hall:!0}),this.metal(e,70,t,.3,1,{verb:.5,hall:!0})}ui(e){const t=this.r();if(!t)return;const i=t.ctx.currentTime,s=e==="move"?.45:1;this.tone(t,"sine",e==="move"?230:190,e==="move"?160:115,i,.45*s,.07),this.hiss(t,"lowpass",1500,600,i,.2*s,.001,.03)}}class bd{constructor(){E(this,"axis",0);E(this,"boost",!1)}consumeDrag(){return 0}pressBoost(){this.boost=!0}consumeBoost(){const e=this.boost;return this.boost=!1,e}}const Lr=1.15,Ed=-7.6,TS=7.6,Ba=Math.round((TS-Ed)/.4)+1,ml=9-Lr;class Td{constructor(e,t,i=0){E(this,"skill");E(this,"catchUp",0);E(this,"target",0);E(this,"decideIn",0);E(this,"seed");E(this,"lanePref");E(this,"wobblePhase");E(this,"time",0);E(this,"fullFor",0);this.skill=e,this.seed=t,this.lanePref=i,this.wobblePhase=t%100/16}get effective(){return Math.min(1,Math.max(0,this.skill+this.catchUp*.25))}get speedScale(){const e=.99+.025*this.skill,t=.01*Math.sin(this.time*.37+this.wobblePhase);return e+t+(this.catchUp>0?.07:.06)*this.catchUp}updateCatchUp(e,t){const i=Math.max(-1,Math.min(1,(Math.abs(e)<1?0:e-Math.sign(e))/4));this.catchUp+=(i-this.catchUp)*Math.min(1,t*.6)}reset(e){this.target=e,this.decideIn=0,this.catchUp=0}drive(e,t,i){this.time+=e;const s=this.effective,r=Math.max(10,t.speed);this.decideIn-=e,this.decideIn<=0&&(this.decideIn=.2-.13*s,this.target=this.pickLane(t,s,r));const a=Math.max(-1,Math.min(1,(this.target-t.x)*(.6+.4*s)-t.vx*.1));i.axis=Math.abs(a)<.06?0:a,Math.abs(this.target)>=ml-.01&&Math.abs(this.target-t.x)<1.5&&(i.axis=Math.sign(this.target)),this.fullFor=t.flux>=1&&!t.overdriveActive?this.fullFor+e:0,t.flux>=1&&!t.overdriveActive&&(t.hunt?this.targetsAhead(t,r,t.boostTime*.8)>=(s>.55?2:1)||this.fullFor>4:this.clearAhead(t,r*1.3))&&i.pressBoost()}targetsAhead(e,t,i){let s=0;for(const r of e.obstacles){if(!r.active||r.done[e.slot])continue;const a=e.z-r.z;a>t*.25&&a<t*i&&Math.abs(r.x-e.x)<6&&s++}return s}pickLane(e,t,i){const s=i*(.9+.6*t),r=.95-.45*t,a=.16*(1-t),o=e.smashLeft>0,l=e.edgeEnabled&&!e.overdriveActive?(e.flux<1?3*t*t:0)+(e.inTunnel?2*t*t:0):0;let c=this.target,h=1/0;const u=Ba+(l>0?2:0);for(let d=0;d<u;d++){const f=d<Ba?Ed+d*.4:d===Ba?-ml:ml,g=d>=Ba;let x=Math.abs(f-this.target)*.3+Math.abs(f-e.x)*.05+Math.abs(f-this.lanePref)*.12;g&&(x-=l);for(let m=0;m<e.obstacles.length;m++){const p=e.obstacles[m];if(!p.active||p.done[e.slot])continue;const y=e.z-p.z;if(y<-3||y>s)continue;const S=Math.max(0,y)/i;if(o&&S<e.smashLeft-.05){if(y<0)continue;let L=p.x;p.kind==="slider"&&(L=p.baseX+p.amp*Math.sin((e.trackTime+S)*e.sliderSpeed+p.phase));const v=(p.kind==="blade"?pn*.7:p.hw)+Lr-.3;Math.abs(f-L)<v&&(x-=(4+4*t)*(1-S/Math.max(.3,e.smashLeft)*.5));continue}if(p.kind==="barrier"&&e.overdriveActive||y>i*.32&&wS(this.seed,m,Math.round(p.z))<a)continue;const M=Math.max(0,y)/i;let I=p.x,w=p.hw+Lr+r;p.kind==="slider"?(I=p.baseX+p.amp*Math.sin((e.trackTime+M)*e.sliderSpeed+p.phase),w+=.4):p.kind==="blade"&&(w=pn+Lr+r);const R=Math.abs(f-I);R<w?x+=y<i*.45?1e3:y<i*.9?140:25:R<w+1.2&&(x-=2*t)}for(const m of e.shards){if(!m.active||m.taken[e.slot])continue;const p=e.z-m.z;p>0&&p<s*.6&&Math.abs(f-m.x)<.8&&(x-=3)}x<h&&(h=x,c=f)}return c}clearAhead(e,t){for(const i of e.obstacles){if(!i.active||i.done[e.slot]||i.kind==="barrier")continue;const s=e.z-i.z;if(s>0&&s<t&&Math.abs(i.x-e.x)<i.hw+Lr+2)return!1}return!0}}function wS(n,e,t){let i=Math.imul(n^2654435769,2246822507)^Math.imul(e+1,3266489909)^Math.imul(t,668265263);return i^=i>>>15,i=Math.imul(i,739982445),i^=i>>>12,(i>>>0)/4294967296}function AS(){var s;const n=navigator;if((s=n.userAgentData)!=null&&s.mobile)return!0;const e=n.userAgent||"";if(/Android|iPhone|iPad|iPod|Mobile|Silk|Kindle|BlackBerry|Opera Mini|IEMobile/i.test(e)||/Macintosh|MacIntel/.test(e+n.platform)&&n.maxTouchPoints>1)return!0;const t=matchMedia("(pointer: coarse)").matches,i=matchMedia("(any-pointer: fine)").matches;return t&&!i}let sf=null;const RS=4,rf="dusksignal-room-",af="ABCDEFGHJKMNPQRSTUVWXYZ23456789",wd=5,of=700;function CS(n){return n.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,wd)}function PS(){let n="";for(let e=0;e<wd;e++)n+=af[Math.floor(Math.random()*af.length)];return n}class Wr{constructor(e,t,i){E(this,"me",0);E(this,"players",[]);E(this,"track","");E(this,"closed",!1);E(this,"onLobby",()=>{});E(this,"onStart",()=>{});E(this,"onState",()=>{});E(this,"onLeft",()=>{});E(this,"onClosed",()=>{});E(this,"guests",[]);E(this,"hostConn",null);E(this,"pingTimer",0);E(this,"startTimer",0);this.peer=e,this.code=t,this.isHost=i}static async host(e,t){for(let i=0;i<3;i++){const s=PS();try{const r=await lf(rf+s),a=new Wr(r,s,!0);return a.players=[{id:0,skin:e,ready:!0}],a.track=t,a.listen(),a}catch(r){if(r.type!=="unavailable-id")throw r}}throw new Error("Could not open a room. Try again.")}static async join(e,t){const i=await lf(),s=new Wr(i,e,!1);try{await s.connect(t)}catch(r){throw i.destroy(),r}return s}get canStart(){return this.isHost&&this.players.length>=2&&this.players.every(e=>e.ready)}setSkin(e){const t=this.players.find(i=>i.id===this.me);t&&(t.skin=e),this.isHost?this.broadcastLobby():this.sendHost({t:"skin",skin:e})}setTrack(e){if(!(!this.isHost||e===this.track)){this.track=e;for(const t of this.players)t.ready=t.id===0;this.broadcastLobby()}}markReady(e){this.isHost||this.sendHost({t:"ready",track:e})}start(e){if(this.canStart){for(const t of this.guests)this.sendTo(t.conn,{t:"start",info:e,delay:Math.max(0,of-t.rtt/2)});clearTimeout(this.startTimer),this.startTimer=window.setTimeout(()=>this.onStart(e),of)}}sendState(e){const t={t:"s",s:e};if(this.isHost)for(const i of this.guests)this.sendTo(i.conn,t);else this.sendHost(t)}close(){var e;if(!this.closed){this.closed=!0,clearInterval(this.pingTimer),clearTimeout(this.startTimer);for(const t of this.guests)t.conn.close();(e=this.hostConn)==null||e.close(),this.peer.destroy()}}listen(){this.peer.on("connection",e=>{e.on("open",()=>{if(this.closed)return e.close();const t=new Set(this.players.map(r=>r.id));let i=1;for(;t.has(i);)i++;if(this.players.length>=RS){this.sendTo(e,{t:"full"}),setTimeout(()=>e.close(),300);return}const s={conn:e,id:i,rtt:80};e.on("data",r=>this.fromGuest(s,r)),e.on("close",()=>this.dropGuest(s)),e.on("error",()=>this.dropGuest(s)),this.guests.push(s)})}),this.peer.on("disconnected",()=>{this.closed||this.peer.reconnect()}),this.peer.on("error",()=>{}),this.pingTimer=window.setInterval(()=>{for(const e of this.guests)this.sendTo(e.conn,{t:"ping",a:performance.now()})},1e3)}fromGuest(e,t){switch(t.t){case"hello":this.players.some(i=>i.id===e.id)||this.players.push({id:e.id,skin:t.skin,ready:!1}),this.players.sort((i,s)=>i.id-s.id),this.broadcastLobby(),this.sendTo(e.conn,{t:"ping",a:performance.now()});break;case"skin":case"ready":{const i=this.players.find(s=>s.id===e.id);if(!i)return;t.t==="skin"?i.skin=t.skin:i.ready=t.track===this.track,this.broadcastLobby();break}case"pong":{const i=performance.now()-t.a;e.rtt+=(i-e.rtt)*.3;break}case"s":if(t.s.id!==e.id)return;this.onState(t.s);for(const i of this.guests)i!==e&&this.sendTo(i.conn,t);break}}dropGuest(e){const t=this.guests.indexOf(e);if(t<0)return;this.guests.splice(t,1);const i=this.players.some(s=>s.id===e.id);if(this.players=this.players.filter(s=>s.id!==e.id),!(!i||this.closed)){for(const s of this.guests)this.sendTo(s.conn,{t:"left",id:e.id});this.onLeft(e.id),this.broadcastLobby()}}broadcastLobby(){for(const e of this.guests)this.players.some(t=>t.id===e.id)&&this.sendTo(e.conn,{t:"lobby",you:e.id,players:this.players,track:this.track});this.onLobby()}connect(e){return new Promise((t,i)=>{let s=!1;const r=l=>{s?this.closed||(this.close(),this.onClosed(l)):i(new Error(l))},a=setTimeout(()=>r("No room with that code."),1e4);this.peer.on("error",l=>{l.type==="peer-unavailable"?r("No room with that code."):s||r("Could not connect. Check your network.")});const o=this.peer.connect(rf+this.code,{reliable:!0});this.hostConn=o,o.on("open",()=>this.sendHost({t:"hello",skin:e})),o.on("data",l=>{const c=l;switch(c.t){case"full":clearTimeout(a),r("That room is full.");break;case"lobby":this.me=c.you,this.players=c.players,this.track=c.track,s||(s=!0,clearTimeout(a),t()),this.onLobby();break;case"start":clearTimeout(this.startTimer),this.startTimer=window.setTimeout(()=>this.onStart(c.info),c.delay);break;case"ping":this.sendHost({t:"pong",a:c.a});break;case"s":this.onState(c.s);break;case"left":this.players=this.players.filter(h=>h.id!==c.id),this.onLeft(c.id),this.onLobby();break}}),o.on("close",()=>r("The host left the room.")),o.on("error",()=>r("Lost the connection to the host."))})}sendHost(e){var t;(t=this.hostConn)!=null&&t.open&&this.hostConn.send(e)}sendTo(e,t){e.open&&e.send(t)}}async function lf(n){let e;try{({Peer:e}=await(sf??(sf=Sf(()=>import("./bundler-C3pnMMxR.js"),[],import.meta.url))))}catch{throw sf=null,new Error("Could not load online play. Check your connection.")}return new Promise((t,i)=>{const s=n?new e(n,{debug:0}):new e({debug:0}),r=setTimeout(()=>{s.destroy(),i(new Error("Could not reach the matchmaking server."))},1e4),a=o=>{clearTimeout(r),s.destroy(),i(o.type==="unavailable-id"?o:new Error("Could not reach the matchmaking server."))};s.on("open",()=>{clearTimeout(r),s.off("error",a),t(s)}),s.on("error",a)})}const Qi=new D;class LS{constructor(e){E(this,"root",document.createElement("div"));E(this,"pool",[]);E(this,"used",0);E(this,"placed",[]);this.root.className="layer tags",e.after(this.root)}begin(){this.used=0,this.placed.length=0}add(e,t,i,s,r,a,o,l){if(Qi.copy(t).project(e),Qi.z>1||Qi.z<-1||Math.abs(Qi.x)>1.2||Math.abs(Qi.y)>1.2||a<=0)return;let c=this.pool[this.used];if(!c){const f=document.createElement("div");f.className="tag";const g=document.createElement("span"),x=document.createElement("b");f.append(x,g),this.root.appendChild(f),c={el:f,name:g,pos:x,text:"",color:""},this.pool.push(c)}this.used++;const h=`${s}|${i}`;c.text!==h&&(c.text=h,c.pos.textContent=s,c.name.textContent=i),c.color!==r&&(c.color=r,c.el.style.color=r);const u=(Qi.x+1)/2*o;let d=(1-Qi.y)/2*l;for(let f=0;f<this.placed.length;f+=2)Math.abs(this.placed[f]-u)<90&&Math.abs(this.placed[f+1]-d)<15&&(d=this.placed[f+1]-15,f=-2);this.placed.push(u,d),c.el.hidden=!1,c.el.style.opacity=a.toFixed(2),c.el.style.transform=`translate(${u}px, ${d}px) translate(-50%, -100%)`}end(){for(let e=this.used;e<this.pool.length;e++)this.pool[e].el.hidden=!0}}const za=1/120,cf=14,sn=new URLSearchParams(location.search),mo=sn.has("dev"),DS=sn.has("mute"),Ad=!sn.has("nopost"),hf=["play","section","tier","beatmap"].some(n=>sn.has(n)),uf=sn.has("race"),ao=sn.get("section")??"",ih=Math.min(8,Math.max(.25,Number(sn.get("timescale"))||1)),go=2,Rd=1.6,ff=12,Cd=[{left:"a",right:"d",overdrive:"w",pause:"escape"},{left:"arrowleft",right:"arrowright",overdrive:"arrowup",pause:"escape"}],IS=["#3ff2e0","#9c84ff"],Pd=["#ff8fc7","#9c84ff","#58a6ff","#e6edf3"],US=1/15,df=Sc.join(" "),pf=CS(sn.get("room")??""),te=G_(),vs=H_(),Qe=fS(),si=document.getElementById("game");tM();const Gt=new Jx({antialias:!Ad||pS(vs.quality),powerPreference:"high-performance"});si.appendChild(Gt.domElement);Gt.info.autoReset=!1;const sh=new Le(bt.fog),Xn=new eo;Xn.fog=new Oc(sh.clone(),40,120);Xn.environment=DM(Gt);Gt.setClearColor(sh);const Xr=new Cn;Xr.add(new F_(10470608,1382429,1.1));const Ld=new z_(16777215,1);Ld.position.set(-4,10,6);Xr.add(Ld);Xn.add(Xr);const Lt=new oM,qe=new xM;qe.tierBoost=Math.max(0,Number(sn.get("tier"))||0);const Dd=new _M,_e=new TM(!DS&&ih===1,!1);_e.rate=ih;const ur=matchMedia("(pointer: coarse)").matches,rh=!AS();_e.lowMemory=ur||(navigator.deviceMemory??8)<=4;const $n=new nS,ft=new ES(()=>_e.sfxOutput());AM(n=>ft.ui(n));const oo=new tS,yn=new Jy;Xn.add(Dd.group,oo.group,Lt.root,yn.points);function nr(){return{z:0,prevZ:0,speed:te.startSpeed,boostTimer:0,boost:0,stagger:0,grazes:0,glances:0,crashes:0,overdrives:0,odGrace:0,odSmashes:0,heatTier:0}}function mf(n,e){const t=new Kc,i=new sM(1),s=new nh(yn,ct(16773590,3),ct(16747068,3.2),l=>{ft.thud(l),i.addShake(.35*l)}),r=[new tr(22,.1,ct(bt.accent,.55)),new tr(22,.1,ct(bt.accent,.55))],a=new jy;Xn.add(t.frame,a.lines,...r.map(l=>l.mesh));const o={id:n,name:`P${n+1}`,color:IS[n],craft:t,cam:i,input:e,scoring:new pd,crash:s,crashShot:{pos:s.camPos,look:s.camLook,up:s.camUp,fov:40},trails:r,streaks:a,hud:new LM(document.body,mo&&n===0),post:new Ky(Gt,Xn,i.camera,Ad),run:nr(),events:[],wasFluxFull:!1,down:-1,shield:0,ramp:1,finish:null};return o.hud.visible=!1,o.hud.pauseButton.addEventListener("pointerdown",l=>{l.stopPropagation(),yo()}),o}const Mt=[mf(0,new Iu(si)),mf(1,new Iu(si,{pointer:!1,extraKeys:!1,metaKeys:!1,gamepad:1}))];Mt[1].input.bindings=Cd[1];Mt[1].craft.frame.visible=!1;const re=Mt[0],NS=[{name:"NOVA",skin:"violet",color:"#9c84ff",skill:.85,lane:-3},{name:"VOLT",skin:"obsidian",color:"#58a6ff",skill:.62,lane:3},{name:"KITE",skin:"signal",color:"#e6edf3",skill:.42,lane:0}],Hn=NS.map((n,e)=>{const t=new Kc(!0);t.applySkin(Zr(n.skin)),t.setTranslucent(!0),t.frame.visible=!1;const i=[new tr(18,.08,ct(t.engineColor,.45)),new tr(18,.08,ct(t.engineColor,.45))];Xn.add(t.frame,...i.map(r=>r.mesh));for(const r of i)r.mesh.visible=!1;const s=e+1;return{slot:s,name:n.name,color:n.color,skin:n.skin,craft:t,crash:new nh(yn,ct(16773590,2),ct(16747068,2.2),()=>{}),scoring:new pd,run:nr(),events:[],input:new bd,brain:new Td(n.skill,1e3+e*7919,n.lane),view:{slot:s,x:0,vx:0,z:0,speed:0,flux:0,overdriveActive:!1,smashLeft:0,hunt:!0,edgeEnabled:!0,riding:!1,inTunnel:!1,lateralSpeed:1,boostTime:1,trackTime:0,sliderSpeed:1,obstacles:Lt.obstacles,shards:Lt.shardList},trails:i,down:-1,shield:0,ramp:1,finish:null,stats:{edgeTime:0}}}),lo=[0,1,2].map(()=>{const n=new Kc(!0);n.setTranslucent(!0),n.frame.visible=!1;const e=[new tr(18,.08,ct(n.engineColor,.45)),new tr(18,.08,ct(n.engineColor,.45))];Xn.add(n.frame,...e.map(t=>t.mesh));for(const t of e)t.mesh.visible=!1;return{id:-1,name:"",color:"",craft:n,crash:new nh(yn,ct(16773590,2),ct(16747068,2.2),()=>{}),run:nr(),trails:e,down:-1,shield:0,finish:null,last:null}});let Vt=[],et=null,Ka="",us=0,Ja=0;const Ti=new mS(Gt,re.post,()=>bo(),ur||!rh);Ti.posts=Mt.map(n=>n.post);const gi=new Cn,ah=re.craft.mesh.clone(!0),FS=new Ht({color:ct(bt.accent,.6),transparent:!0,opacity:.22,depthWrite:!1,blending:ii});ah.traverse(n=>{n.isMesh&&(n.material=FS)});gi.add(ah);gi.visible=!1;Xn.add(gi);const OS=["top","bottom"].map(n=>{const e=document.createElement("div");return e.className=`letterbox ${n}`,document.body.appendChild(e),e});function oh(n){for(const e of OS)e.classList.toggle("on",n)}const gl=new LS(si),vo=document.createElement("div");vo.className="split-divider";vo.hidden=!0;document.body.appendChild(vo);const zn=BS();zn.visible=!1;Xn.add(zn);const zs=xc[0].clone(),vl=new Le,jn=new D,Id=new D,ks=new D,Vs={spark:ct(16773590,3),shard:ct(bt.reward,3),hazard:ct(bt.hazard,3),white:ct(16777215,3)};function ss(n,e,t,i=jn){const s=qe.rollAt(t);return i.set(n*Math.cos(s)-e*Math.sin(s),n*Math.sin(s)+e*Math.cos(s),t)}function Ws(n,e,t,i,s=Id){return s.set(n*Math.cos(i)-e*Math.sin(i),n*Math.sin(i)+e*Math.cos(i),t)}function BS(){const n=new Cn,e=document.createElement("canvas");e.width=256,e.height=32;const t=e.getContext("2d");for(let a=0;a<16;a++)for(let o=0;o<2;o++)t.fillStyle=(a+o)%2?"#0b0d11":"#ffffff",t.fillRect(a*16,o*16,16,16);const i=new it(new Wi(18,2.2),new Ht({map:new Yr(e),color:new Le(1.6,1.6,1.6)}));i.rotation.x=-Math.PI/2,i.position.y=.03;const s=new Ht({color:ct(16777215,1.5)});for(const a of[1,-1]){const o=new it(new Zt(.35,8,.35),s);o.position.set(a*9.4,4,0),n.add(o)}const r=new it(new Zt(19.2,.3,.35),s);return r.position.y=8,n.add(i,r),n.userData.arch=n.children.filter(a=>a!==i),n}let Me="menu",pi=0,Dt=0,Mi=0,Kt=te.startSpeed;const be={daily:!1,section:ao,race:!1,kind:"split",stage:!0},Re={started:!1,goBeat:4,goTime:0,finishZ:-1e9,firstFinish:null,seed:1},yi={rec:[],recClock:0,play:null},gt={on:!1,finishZ:-1e9,length:1,clearedAt:-1},zS=[["S",74],["A",60],["B",44],["C",28]];function kS(n){const e=n/Math.max(1,gt.length*te.distancePoints);for(const[t,i]of zS)if(e>=i)return t;return"D"}let Xt=[],$t="",qt=sn.get("track")??(sn.has("beatmap")?"":Qe.track),Ec=Promise.resolve();function Kr(n){return n!==$t&&So(n),Ec}let Qn=Math.max(0,mn.findIndex(n=>n.id===Qe.skin));const GS=[re],ir=()=>be.race&&be.kind==="split"?Mt:GS,ls=()=>be.race&&be.kind==="ai",Sn=()=>be.race&&be.kind==="online",Ar=[];function xo(){Ar.length=0;for(const n of ir())Ar.push(n);if(ls())for(const n of Hn)Ar.push(n);if(Sn())for(const n of Vt)Ar.push(n);return Ar}function Xi(n){Me=n,pi=0;for(const e of ir())e.hud.visible=n==="running";ir().length===1&&(Mt[1].hud.visible=!1)}function HS(n){n.run=nr(),n.craft.reset(),n.cam.reset(),n.scoring.reset(),n.crash.stop(),n.cam.setCrashShot(null),n.down=-1,n.shield=0,n.ramp=1,n.finish=null,n.wasFluxFull=!1;for(const e of n.trails)e.reset()}function lh(){Dt=0,Mi=0,Kt=te.startSpeed;for(const n of Mt)HS(n);Mt[1].craft.frame.visible=be.race&&be.kind==="split";for(const n of Hn){n.run=nr(),n.craft.reset(),n.craft.setTranslucent(!0),n.scoring.reset(),n.crash.stop(),n.down=-1,n.shield=0,n.ramp=1,n.finish=null,n.stats={edgeTime:0},n.craft.frame.visible=ls();for(const e of n.trails)e.reset()}for(const n of lo){n.run=nr(),n.crash.stop(),n.craft.reset(),n.craft.setTranslucent(!0),n.craft.frame.visible=Sn()&&Vt.includes(n),n.down=-1,n.shield=0,n.finish=null,n.last=null;for(const e of n.trails)e.reset()}Lt.reset(),oo.reset(),yn.clear(),_e.muffle(!1),oh(!1)}function Ud(){return Xt.length?Xt[Hr("daily-track",_i())%Xt.length].id:$t}function _o(n){be.race=n!==null,n&&(be.kind=n);const e=n==="split";vo.hidden=!e,zn.visible=n!==null;const t=Mt[1];t.craft.frame.visible=e;for(const i of Mt){i.craft.setTranslucent(n!==null),i.craft.setOpacity(1),i.streaks.lines.visible=i.id===0||e;for(const s of i.trails)s.mesh.visible=i.id===0||e;i.hud.setRegion(e?i.id*.5:0,e?.5:1),i.hud.setRace(n===null?null:e?i.name:"",i.color)}for(const i of Hn)i.craft.frame.visible=n==="ai";for(const i of lo){i.craft.frame.visible=n==="online"&&Vt.includes(i);for(const s of i.trails)s.mesh.visible=!1}re.input.opts=e?{pointer:!1,extraKeys:!1,metaKeys:!0,gamepad:0}:{pointer:!0,extraKeys:!0,metaKeys:!0,gamepad:0},re.input.bindings=e?Cd[0]:vs.keys,t.hud.visible=!1,bo()}async function ki(n=be.daily,e=be.section,t=be.stage){var o;be.race&&_o(null),gt.on=!1,be.daily=n,be.stage=t,be.section=n?"":e,await Kr(n?Ud():qt);const i=mn[Qn];rr(re,Vr(Qe).includes(i.id)?i.id:Qe.skin),lh(),Ot.hide();const s=_e.sectionStartBeat(be.section),r=Math.max(0,s-4),a=n?Hr("daily",_i()):Math.random()*2**32>>>0;_e.restart(r),qe.reset(r,0,_e.sectionAtBeat(s).index,a),VS(r,t&&!n),yi.rec=[],yi.recClock=0,yi.play=n&&((o=Qe.daily)==null?void 0:o.date)===_i()&&Qe.daily.ghost.length?Qe.daily.ghost:null,re.input.consumeBoost(),re.input.consumeDrag(),re.cam.menuTarget=0,Xi("running"),Pn.gameplayStart(),Wn("run_start",{track:$t,daily:n,section:be.section,quality:Ti.effective}),re.hud.flash(n?"GO · DAILY RUN":be.section?be.section.toUpperCase():"GO","hero")}function VS(n,e){if(gt.on=e,gt.clearedAt=-1,zn.visible=gt.on,!gt.on)return;const t=_e.beatToTime(n),i=_e.map.loopBeats;let s=Math.ceil((n+1)/i)*i;_e.beatToTime(s)-t<45&&(s+=i),gt.length=qe.plannedDistance(_e,te,t,_e.beatToTime(s)),gt.finishZ=-gt.length}async function sr(n=be.kind,e){if(n==="online"&&(!e||!et))return;await Kr(e?e.track:qt),e&&et&&(Vt=et.players.filter(s=>s.id!==et.me).slice(0,lo.length).map((s,r)=>{const a=lo[r];a.id=s.id,a.name=`P${s.id+1}`,a.color=Pd[s.id]??"#e6edf3",a.craft.applySkin(Zr(s.skin));for(const o of a.trails)o.setColor(ct(a.craft.engineColor,.45));return a})),n==="split"&&!rh&&(n="ai"),be.daily=!1,be.section="",gt.on=!1,_o(n);const t=mn[Qn],i=Vr(Qe).includes(t.id)?t.id:Qe.skin;if(rr(re,i),rr(Mt[1],i==="violet"?"signal":"violet"),lh(),Ot.hide(),Re.started=!1,Re.firstFinish=null,Re.seed=e?e.seed:Math.random()*2**32>>>0,Re.goTime=_e.beatToTime(Re.goBeat),Re.finishZ=-1e9,_e.restart(0),qe.reset(0,0,_e.sectionAtBeat(0).index,Re.seed),Mt.forEach((s,r)=>{s.craft.x=s.craft.prevX=r===0?-2.6:2.6,s.run.speed=0,s.input.consumeBoost(),s.cam.menu=0,s.cam.menuTarget=0}),n==="ai"){const s=[-6,-2,2,6].sort(()=>Math.random()-.5);re.craft.x=re.craft.prevX=s[0],Hn.forEach((r,a)=>{r.craft.x=r.craft.prevX=s[a+1],r.run.speed=0,r.brain.reset(s[a+1])})}if(n==="online"&&e&&et){re.craft.x=re.craft.prevX=e.grid[et.me]??0;for(const s of Vt)s.craft.x=s.craft.prevX=e.grid[s.id]??0,s.craft.frame.visible=!0;Ja=0}Xi("running"),Pn.gameplayStart(),Wn("race_start",{kind:n,track:$t,pads:Mt.filter(s=>s.input.hasGamepad).length})}function Mo(n=!1){n||zd(),Me==="paused"&&Wn(be.race?"race_quit":"run_quit",{track:$t,seconds:Math.round(Dt)}),Pn.gameplayStop(),be.race&&_o(null),gt.on=!1,zn.visible=!1,lh(),qe.reset(_e.beat(),0,_e.section().index,1),rr(re,mn[Qn].id),_e.audioStarted&&_e.time()<0&&_e.restart(0),re.cam.menuTarget=1,gi.visible=!1,Xi("menu"),et?(uh(),Ot.showLobby()):($t!==qt&&So(qt),Ot.showMenu(),Ka&&Ot.showOnline(Ka,!0),Ka=""),requestAnimationFrame(Wd)}function ch(){var c;const n=re.run,e=re.scoring,t=gt.on&&gt.clearedAt>=0,i=t?kS(e.score):"";Xi("over"),oh(!1),Pn.gameplayStop(),co++,Wn("run_end",{track:$t,daily:be.daily,score:Math.floor(e.score),sector:Mi+1,seconds:Math.round(Dt),distance:Math.round(-n.z),grazes:n.grazes,glances:n.glances,shards:e.shards,smashes:e.smashes,bestChain:e.bestMult,overdrives:n.overdrives,quality:Ti.effective,cause:Lt.lastCrash,stage:gt.on,cleared:t,grade:i});const s=Math.floor(e.score),r=Vr(Qe),a=Qe.stageBest[$t],o=be.daily?((c=Qe.daily)==null?void 0:c.date)===_i()?Qe.daily.best:0:gt.on?(a==null?void 0:a.score)??0:Qe.best;gt.on&&(Qe.stageBest[$t]={score:Math.max((a==null?void 0:a.score)??0,s),grade:uS(i,(a==null?void 0:a.grade)??"")?i:(a==null?void 0:a.grade)??""}),Qe.best=Math.max(Qe.best,s),Qe.bestByTrack[$t]=Math.max(Qe.bestByTrack[$t]??0,s),be.daily&&((!Qe.daily||Qe.daily.date!==_i())&&(Qe.daily={date:_i(),best:0,ghost:[]}),s>Qe.daily.best&&(Qe.daily.best=s,Qe.daily.ghost=yi.rec.map(h=>Math.round(h*100)/100)));const l=Vr(Qe).filter(h=>!r.includes(h)).map(h=>Zr(h).name);bc(Qe),Ot.showResults({title:t?"Stage clear":be.daily?`Daily Run · ${_i()}`:gt.on?"Stage failed":"Run over",cleared:t,grade:i,stageProgress:gt.on?Math.min(1,-n.z/gt.length):void 0,score:s,best:o,isNewBest:s>o&&s>0,unlocked:l,distance:t?gt.length:-n.z,sector:Mi+1,bestChain:e.bestMult,grazes:n.grazes,shards:e.shards,smashes:e.smashes,chain:e.samples,sectorMarks:e.sectorMarks})}function WS(){const n=_e.time()-Re.goTime,e=xo().map(t=>{if(t.finish!==null)return{r:t,time:t.finish,estimated:!1};const i=Math.max(0,t.run.z-Re.finishZ);return{r:t,time:Re.started?n+i/Math.max(20,Kt)+(t.down>=0?go-t.down:0):null,estimated:!0}});return e.sort((t,i)=>(t.time??1/0)-(i.time??1/0)),e}function xl(){var l;Xi("over"),Pn.gameplayStop(),co++;const n=WS(),e=be.kind==="split",t=n[0],i=n.findIndex(c=>c.r===re)+1;let s,r,a="";e?(s=`${t.r.name} WINS`,r=t.r.color):(s=i===1?"YOU WIN":`${["","1ST","2ND","3RD","4TH"][i]} PLACE`,r=i===1?"var(--gold)":"var(--text)");const o=n[1];if(t.time!==null&&(o==null?void 0:o.time)!==null&&o){const c=o.time-t.time;a=e||i===1?`BY ${c.toFixed(2)} S`:`${((n[i-1].time??0)-t.time).toFixed(2)} S BEHIND ${t.r.name}`}Wn("race_end",{kind:be.kind,track:$t,position:i,times:n.map(c=>c.time),crashes:xo().map(c=>c.run.crashes)}),Ot.showRaceResults({track:((l=Xt.find(c=>c.id===$t))==null?void 0:l.title)??_e.title,headline:s,headlineColor:r,margin:a,rows:n.map((c,h)=>({pos:h+1,name:c.r===re&&!e?"YOU":c.r.name,color:c.r===re&&!e?"var(--accent)":c.r.color,time:c.time,estimated:c.estimated,crashes:c.r.run.crashes,grazes:c.r.run.grazes,you:c.r===re&&!e})),note:n.some(c=>c.estimated&&c.time!==null)?"~ projected: still racing when the race ended":void 0})}function yo(){Me==="running"&&(Sn()||_e.pause(),Xi("paused"),Pn.gameplayStop(),Ot.showPause())}function XS(){if(Me==="paused"){Ot.hide(),_e.resume();for(const n of Mt)n.input.consumeBoost();Xi("running"),Pn.gameplayStart()}}let Pn={name:"none",loadingDone(){},gameplayStart(){},gameplayStop(){},midgameBreak:()=>Promise.resolve()},co=0,gf=performance.now();async function vf(){if(Pn.name==="none"||co<3||performance.now()-gf<12e4)return;co=0,gf=performance.now();const n=_e.muted;await Pn.midgameBreak(()=>_e.setMuted(!0)),_e.setMuted(n)}function So(n){const t=sn.get("beatmap")&&!n?null:Xt.find(i=>i.id===n)??Xt[0]??null;return $t=(t==null?void 0:t.id)??"",Ec=qS(t).then(()=>on==null?void 0:on.setSections(_e.map.sections.map(i=>i.name),ao)),Ec}async function qS(n){const e=sn.get("beatmap");if(e==="local"&&!n){const t=await aS();if(t)return _e.setMap(t.map,void 0,t.audio??void 0)}if(e&&e!=="local"&&!n)return _e.load(e);await _e.load(`./${(n==null?void 0:n.beatmap)??"music/pulse.beatmap.json"}`),Me==="menu"&&_e.restart(0)}function rr(n,e){n.craft.applySkin(Zr(e));const t=ct(n.craft.engineColor,.55);for(const i of n.trails)i.setColor(t)}function Nd(n,e=!1){_e.setVolume(n.musicVolume),_e.setEffectsVolume(n.effectsVolume);for(const t of Mt)t.cam.shakeScale=n.screenShake?1:0;be.race||(re.input.bindings=n.keys),te.reduceFlashing=n.reduceFlashing,te.audioOffsetMs=n.audioOffsetMs,(e||Ti.level!==n.quality)&&Ti.apply(n.quality)}const _l=n=>Math.floor(n).toLocaleString("en-US"),Fd=()=>void(be.race&&be.kind==="online"?Mo(!0):be.race?sr(be.kind):ki()),YS={best:()=>Qe.best,daily:()=>{var e;const n=Xt.find(t=>t.id===Ud());return{date:_i(),best:((e=Qe.daily)==null?void 0:e.date)===_i()?Qe.daily.best:0,track:(n==null?void 0:n.title)??""}},trackName:()=>{var n;return((n=Xt.find(e=>e.id===qt))==null?void 0:n.title)??_e.title},stepTrack:n=>{if(!Xt.length)return;const e=Math.max(0,Xt.findIndex(t=>t.id===qt));qt=Xt[(e+n+Xt.length)%Xt.length].id,Qe.track=qt,bc(Qe),So(qt),et!=null&&et.isHost&&et.setTrack(qt)},skinName:()=>mn[Qn].name,skinLocked:()=>{const n=mn[Qn];return Qe.best>=n.unlockAt?null:`LOCKED · ${_l(n.unlockAt)}`},stepSkin:n=>{Qn=(Qn+n+mn.length)%mn.length;const e=mn[Qn];rr(re,e.id),Qe.best>=e.unlockAt&&(Qe.skin=e.id,bc(Qe)),et==null||et.setSkin(hh())},settings:vs,onSettings:n=>{V_(n),Nd(n),Wn("settings",{...n})},play:()=>void ki(!1,"",!0),playEndless:()=>void ki(!1,"",!1),stageBest:()=>{const n=Qe.stageBest[qt];return n?n.grade?`Best ${n.grade} · ${_l(n.score)}`:`Best ${_l(n.score)}`:""},playDaily:()=>void ki(!0),playRace:rh?()=>void sr("split"):null,playRaceAI:()=>void sr("ai"),online:{host:()=>void s1(),join:n=>void Gd(n),leave:()=>{zd(),Ot.showOnline()},start:()=>{if(!(et!=null&&et.canStart))return;const n=[...et.players].sort(()=>Math.random()-.5),e=n.length===2?[-2.6,2.6]:n.length===3?[-4,0,4]:[-6,-2,2,6],t=[];n.forEach((r,a)=>t[r.id]=e[a]);const i=et,s={seed:Math.random()*2**32>>>0,track:i.track,grid:t};Kr(i.track).then(()=>et===i&&i.start(s))},lobby:a1,invite:r1},resume:XS,restart:()=>void(Me==="over"?vf():Promise.resolve()).then(Fd),toMenu:()=>void(Me==="over"?vf():Promise.resolve()).then(()=>Mo())},Ot=new lS(document.body,YS);let on=null;const $S=mo?Sf(async()=>{const{createTuningPanel:n}=await import("./tuning-IWDh63mF.js");return{createTuningPanel:n}},[],import.meta.url).then(({createTuningPanel:n})=>{on=n(te,{restart:e=>void ki(!1,e,!1),flip:()=>qe.queueFlip(),track:e=>{qt=e,ki(!1,"",!1)}})},n=>console.warn("Tuning panel failed to load",n)):Promise.resolve();let Ml=!0;re.input.on("restart",()=>{Sn()&&Me!=="over"||(Me==="running"||Me==="over"||Me==="paused")&&Fd()});re.input.on("flip",()=>{!mo||Me!=="running"||(qe.queueFlip(),re.hud.flash("FLIP INCOMING","info"))});re.input.on("panel",()=>{on&&(Ml=!Ml,on.show(Ml))});re.input.on("mute",()=>{_e.setMuted(!_e.muted),re.hud.flash(_e.muted?"MUTED":"SOUND ON","info")});for(const n of Mt)n.input.on("pause",()=>yo()),n.input.on("gesture",()=>_e.startAudio());for(const n of["keydown","pointerdown"])addEventListener(n,()=>{Me==="crashing"&&pi>.4&&ch()});for(const n of["pointerdown","keydown","touchend","click"])addEventListener(n,()=>_e.startAudio());let yl=!1;document.addEventListener("visibilitychange",()=>{document.hidden?(yo(),Me==="menu"&&(_e.pause(),yl=!0)):yl&&(yl=!1,Me==="menu"&&_e.resume())});Gt.domElement.addEventListener("webglcontextlost",n=>{n.preventDefault(),yo(),Wn("context_lost");const e=document.createElement("div");e.className="layer",e.style.cssText="display:grid;place-items:center;background:rgba(7,10,15,.9);pointer-events:auto;z-index:20;text-align:center;letter-spacing:.14em",e.textContent="THE GRAPHICS DEVICE WAS RESET. TAP TO RELOAD.",e.addEventListener("click",()=>location.reload()),document.body.appendChild(e)});let Gi=null;function ZS(n){Dt+=n;for(const e of Mt)e.run.prevZ=e.run.z;for(const e of Hn)e.run.prevZ=e.run.z;for(const e of Vt)e.run.prevZ=e.run.z;if(Me==="menu"){re.run.z-=cf*n,re.run.speed=cf,re.craft.cruise(n,Dt,te);return}if(Kt+=(vc(te,Mi)-Kt)*Math.min(1,n*3),Me==="running"&&Lt.advance(n,te),be.race){for(const e of ir())JS(e,n);if(ls())for(const e of Hn)QS(e,n);if(Sn())for(const e of Vt)t1(e,n);return}KS(n)}function Od(n,e,t){const i=n.run;Me==="running"&&n.input.consumeBoost()&&i.boostTimer<=0&&(te.freeOverdrive||n.scoring.flux>=1?(i.boostTimer=te.boostTime,i.overdrives++,i.odSmashes=0,ft.pan=be.race?n.id===0?-.6:.6:0,ft.overdrive(),n.hud.flash(te.huntOverdrive?"OVERDRIVE · HUNT":"OVERDRIVE","hero")):n.hud.flash("FLUX NOT FULL","info")),i.boostTimer=Math.max(0,i.boostTimer-e),i.odGrace=i.boostTimer>0?te.overdriveGrace:Math.max(0,i.odGrace-e),i.boostTimer>0&&!te.freeOverdrive&&(n.scoring.flux=i.boostTimer/te.boostTime),i.boost+=((i.boostTimer>0?1:0)-i.boost)*Math.min(1,e*(i.boostTimer>0?8:2.5)),i.stagger=Math.max(0,i.stagger-e*1.5);const s=1+(te.edgeRideSpeed-1)*n.craft.rideAmount;i.speed=Kt*t*s*(1+(Zc(te)-1)*i.boost)*(1-.3*i.stagger);const r=i.speed*e;return i.z-=r,r}function KS(n){const e=re,t=Od(e,n,1);if(Me==="crashing"&&(e.run.z+=t,e.run.speed*=Math.max(0,1-pi*1.5),e.run.z-=e.run.speed*n),Me==="running"){if(e.scoring.tick(n,t,e.run.boostTimer>0,te),Gi==null||Gi(n),e.craft.step(n,e.input,te,Kt/te.startSpeed,vs.sensitivity),Hd(e,n),yi.recClock+=n,be.daily&&yi.recClock>=.1&&(yi.recClock-=.1,yi.rec.push(Dt,e.run.z,e.craft.x)),gt.on&&gt.clearedAt<0&&e.run.z<=gt.finishZ&&(gt.clearedAt=Dt,e.hud.flash("STAGE CLEAR","hero",{tone:"gold"}),ft.pan=0,ft.fluxReady()),gt.clearedAt>=0){Dt-gt.clearedAt>1.6&&ch();return}e.events.length=0,Lt.collide(0,e.craft,e.run.z,e.run.odGrace>0,te,e.events),Vd(e)}}function JS(n,e){const t=n.run;if(!Re.started||Me!=="running"){t.speed=0,n.input.consumeBoost();return}if(n.down>=0){n.down+=e,t.speed*=Math.max(0,1-3*e),t.z-=t.speed*e,n.down>=go&&e1(n);return}n.ramp=Math.min(1,n.ramp+e/1.2),n.shield=Math.max(0,n.shield-e);const i=Od(n,e,n.ramp);if(n.scoring.tick(e,i,t.boostTimer>0,te),n.id===0&&(Gi==null||Gi(e)),n.craft.step(e,n.input,te,Kt/te.startSpeed,vs.sensitivity),Hd(n,e),n.shield<=0&&n.finish===null&&(n.events.length=0,Lt.collide(n.id,n.craft,t.z,t.odGrace>0,te,n.events),Vd(n)),n.finish===null&&t.z<=Re.finishZ){n.finish=_e.time()-Re.goTime,Re.firstFinish??(Re.firstFinish=n.finish);const s=xo().filter(r=>r.finish!==null).length;n.hud.flash(s===1?"WINNER":"FINISHED","hero",{tone:"gold"}),ft.pan=n.id===0?-.6:.6,ft.fluxReady()}}function Bd(n,e,t,i){n.x=e.x,n.vx=e.vx,n.z=t.z,n.speed=t.speed||Kt,n.flux=i.flux,n.overdriveActive=t.boostTimer>0,n.hunt=te.huntOverdrive,n.smashLeft=te.huntOverdrive?t.boostTimer>0?t.boostTimer+te.overdriveGrace:t.odGrace:0,n.edgeEnabled=te.edgeRide,n.riding=e.riding!==0,n.inTunnel=te.tunnels&&qe.inTunnel(t.z),n.lateralSpeed=te.lateralMaxSpeed,n.boostTime=te.boostTime,n.trackTime=Lt.hazardTime,n.sliderSpeed=te.sliderSpeed}function jS(n){const e=new Td(n,4242,0),t=new bd,i={...Hn[0].view,slot:0};e.reset(re.craft.x),Gi=s=>{Bd(i,re.craft,re.run,re.scoring),e.drive(s,i,t),re.input.axis=t.axis,t.consumeBoost()&&re.input.pressBoost()}}function QS(n,e){const t=n.run;if(!Re.started||Me!=="running"){t.speed=0;return}if(n.down>=0){if(n.down+=e,t.speed*=Math.max(0,1-3*e),t.z-=t.speed*e,n.down>=go){n.crash.stop();const r=t.z;n.craft.reset(),n.craft.setTranslucent(!0),n.craft.x=n.craft.prevX=0,t.z=t.prevZ=r,t.speed=0,t.boostTimer=0,t.odGrace=0,t.stagger=0,n.down=-1,n.shield=Rd,n.ramp=0,n.brain.reset(0);for(const a of n.trails)a.reset()}return}n.ramp=Math.min(1,n.ramp+e/1.2),n.shield=Math.max(0,n.shield-e),n.brain.updateCatchUp((t.z-re.run.z)/Math.max(20,Kt),e),Bd(n.view,n.craft,t,n.scoring),n.brain.drive(e,n.view,n.input),n.input.consumeBoost()&&t.boostTimer<=0&&n.scoring.flux>=1&&(t.boostTimer=te.boostTime,t.overdrives++),t.boostTimer=Math.max(0,t.boostTimer-e),t.odGrace=t.boostTimer>0?te.overdriveGrace:Math.max(0,t.odGrace-e),t.boostTimer>0&&(n.scoring.flux=t.boostTimer/te.boostTime),t.boost+=((t.boostTimer>0?1:0)-t.boost)*Math.min(1,e*(t.boostTimer>0?8:2.5)),t.stagger=Math.max(0,t.stagger-e*1.5);const i=1+(te.edgeRideSpeed-1)*n.craft.rideAmount;t.speed=Kt*n.ramp*n.brain.speedScale*i*(1+(Zc(te)-1)*t.boost)*(1-.3*t.stagger);const s=t.speed*e;if(t.z-=s,n.scoring.tick(e,s,t.boostTimer>0,te),n.craft.step(e,n.input,te,Kt/te.startSpeed,1),n.craft.riding?(n.stats.edgeTime+=e,t.boostTimer<=0&&n.scoring.edge(e,te,te.tunnels&&qe.inTunnel(t.z))):n.scoring.endRide(),n.shield<=0&&n.finish===null){n.events.length=0,Lt.collide(n.slot,n.craft,t.z,t.odGrace>0,te,n.events);for(const r of n.events)if(r.kind==="graze")t.grazes++,n.scoring.graze(r.clearance,te);else if(r.kind==="shard")n.scoring.shard(te);else if(r.kind==="smash")n.scoring.smash(te,r.solid),te.huntOverdrive&&t.boostTimer>0&&(t.boostTimer=Math.min(te.boostTime,t.boostTimer+te.huntExtend));else if(r.kind==="crash"){t.crashes++,n.scoring.crash(),n.down=0,n.crash.start(n.craft.x,t.z,t.speed,qe.rollAt(t.z),r.x),Math.abs(t.z-re.run.z)<90&&(ft.pan=0,ft.hit(0));break}else t.glances++,n.scoring.glance(te),t.stagger=1}n.finish===null&&t.z<=Re.finishZ&&(n.finish=_e.time()-Re.goTime,Re.firstFinish??(Re.firstFinish=n.finish))}function e1(n){n.crash.stop(),n.cam.setCrashShot(null);const e=n.run.z;n.craft.reset(),n.craft.setTranslucent(!0),n.craft.x=n.craft.prevX=0,n.run.z=n.run.prevZ=e,n.run.speed=0,n.run.boostTimer=0,n.run.odGrace=0,n.run.stagger=0,n.down=-1,n.shield=Rd,n.ramp=0;for(const t of n.trails)t.reset();n.hud.flash("BACK ON TRACK","info")}function hh(){const n=mn[Qn];return Vr(Qe).includes(n.id)?n.id:Qe.skin}function t1(n,e){const t=n.last;if(!t){n.craft.follow(e,n.craft.x,0,te);return}const i=Math.min(.5,Math.max(0,_e.time()-Re.goTime-t.rt)),s=n.run;s.speed=t.sp,s.boost=t.b,s.z-=t.sp*e;const r=t.z-t.sp*i-s.z;if(Math.abs(r)>40?s.z=s.prevZ=t.z-t.sp*i:s.z+=r*Math.min(1,e*6),n.shield=t.sh?1:0,t.d&&n.down<0)n.down=0,n.crash.start(n.craft.x,s.z,Math.max(t.sp,Kt),qe.rollAt(s.z),n.craft.x),Math.abs(s.z-re.run.z)<90&&(ft.pan=0,ft.hit(0));else if(!t.d&&n.down>=0){n.down=-1,n.crash.stop(),n.craft.reset(),n.craft.setTranslucent(!0),n.craft.x=n.craft.prevX=t.x;for(const o of n.trails)o.reset()}if(n.down>=0){n.down+=e;return}const a=Math.max(-8.5,Math.min(8.5,t.x+t.vx*Math.min(i,.15)));n.craft.follow(e,n.craft.x+(a-n.craft.x)*Math.min(1,e*12),t.vx,te)}function n1(){if(!et)return;const n=re.run,e=t=>Math.round(t*100)/100;et.sendState({id:et.me,k:Re.seed,rt:e(_e.time()-Re.goTime),z:e(n.z),x:e(re.craft.x),vx:e(re.craft.vx),sp:Me==="running"?e(n.speed):0,b:e(n.boost),d:re.down>=0,sh:re.shield>0,f:re.finish,c:n.crashes,g:n.grazes})}function i1(n){if(!Sn()||n.k!==Re.seed)return;const e=Vt.find(t=>t.id===n.id);e&&(e.last=n,e.run.crashes=n.c,e.run.grazes=n.g,n.f!==null&&e.finish===null&&(e.finish=n.f,Re.firstFinish=Math.min(Re.firstFinish??1/0,n.f)))}function zd(){us++,et==null||et.close(),et=null}function uh(){const n=et;if(!n||n.isHost)return;const e=n.track;Kr(e).then(()=>{et===n&&$t===e&&n.track===e&&n.markReady(e)})}function kd(n){n.onLobby=()=>{var e;!n.isHost&&!((e=n.players.find(t=>t.id===n.me))!=null&&e.ready)&&uh(),Ot.refreshLobby()},n.onStart=e=>{et===n&&(Me==="running"||Me==="crashing"||Me==="paused"||sr("online",e))},n.onState=i1,n.onLeft=e=>{const t=Vt.find(i=>i.id===e);if(t&&Sn()){Vt=Vt.filter(i=>i!==t),t.craft.frame.visible=!1;for(const i of t.trails)i.mesh.visible=!1;Me==="running"&&re.hud.flash(`${t.name} LEFT`,"info")}},n.onClosed=e=>{if(et===n){if(et=null,Me==="menu")Ot.showOnline(e,!0);else if(Ka=e,Sn()&&Me==="running"){for(const t of Vt){t.craft.frame.visible=!1;for(const i of t.trails)i.mesh.visible=!1}Vt=[],re.hud.flash("HOST LEFT","bad")}}}}async function s1(){const n=++us;Ot.showOnline("Opening a room…");try{await Kr(qt);const e=await Wr.host(hh(),qt);if(n!==us)return e.close();et=e,kd(e),Wn("online_host",{track:qt}),Ot.showLobby()}catch(e){n===us&&Ot.showOnline(e.message||"Could not open a room.",!0)}}async function Gd(n){const e=++us;Ot.showOnline("Joining…");try{const t=await Wr.join(n,hh());if(e!==us)return t.close();et=t,kd(t),Wn("online_join"),uh(),Ot.showLobby()}catch(t){e===us&&Ot.showOnline(t.message||"Could not join.",!0)}}async function r1(){if(!et)return"";const n=`${location.origin}${location.pathname}?room=${et.code}`,t=["localhost","127.0.0.1","[::1]"].includes(location.hostname)?" · this computer only":"";if(ur&&navigator.share)try{return await navigator.share({title:df,text:`Race me in ${df}: room ${et.code}`,url:n}),"Shared"}catch{}try{return await navigator.clipboard.writeText(n),`Copied${t}`}catch{const i=document.createElement("textarea");i.value=n,i.style.cssText="position:fixed;opacity:0",document.body.appendChild(i),i.select();const s=document.execCommand("copy");return i.remove(),s?`Copied${t}`:n}}function a1(){var i;const n=et;if(!n)return{code:"",host:!1,track:"",players:[],status:"",canStart:!1};const e=n.players.length,t=n.isHost?e<2?"Waiting for players":n.canStart?`${e} players ready`:"Players loading…":"Waiting for the host to start the race";return{code:n.code,host:n.isHost,track:((i=Xt.find(s=>s.id===n.track))==null?void 0:i.title)??n.track,players:n.players.map(s=>({name:`P${s.id+1}`,color:Pd[s.id]??"#e6edf3",craft:Zr(s.skin).name,ready:s.ready,you:s.id===n.me})),status:t,canStart:n.canStart}}function Hd(n,e){const{craft:t,run:i,scoring:s}=n,r=be.race?n.id===0?-.6:.6:0;if(t.riding){const o=te.tunnels&&qe.inTunnel(i.z);i.boostTimer<=0&&s.edge(e,te,o)&&(n.hud.flash(`WALL RIDE ×${s.mult}`,"hot"),ft.pan=r,ft.wallChain(s.mult)),t.rideStarted&&(ft.pan=r,ft.edge(t.riding),n.hud.flash(o?"WALL RIDE":"EDGE RIDE","info")),Math.random()<e*40&&(ss(t.x+t.riding*1.3,.35,i.z+.8),yn.emit(jn,Ws(-t.riding*3,4,-i.speed*.4,qe.rollAt(i.z)),2,18,Vs.spark,.1,.3,3))}t.riding||s.endRide();const a=te.chainHeat?s.heatTier():0;a>i.heatTier&&Me==="running"&&(ft.pan=r,ft.heatUp(a),n.hud.heatPulse()),i.heatTier=a,t.setHeat(s.heat(te))}function Vd(n){const{craft:e,run:t,scoring:i,cam:s,hud:r}=n;ft.pan=be.race?n.id===0?-.6:.6:0;for(const a of n.events)switch(a.kind){case"graze":{t.grazes++;const o=i.graze(a.clearance,te),l=i.lastTier,c=l==="razor"?"RAZOR":l==="close"?"CLOSE":"GRAZE",h=Math.sign(a.x-e.x)||1;r.flash(`${c} +${o}`,l==="razor"?"hot":"good",{side:h*.6}),ft.graze(1-Math.min(1,Math.max(0,a.clearance/te.grazeDistance)),h),l==="razor"&&(ft.razor(h),be.race||(Dr=te.razorSlowmo),s.addShake(.3)),ss(e.x+h*1.2,.5,t.z),Ws(-h*6,3,-t.speed*.55,qe.rollAt(t.z));const u=l==="razor"?16:l==="close"?9:5;yn.emit(jn,Id,u,26,Vs.spark,.12,.35,3);break}case"shard":i.shard(te),ft.shard(),ss(a.x,1,a.z),yn.emit(jn,Ws(0,0,-t.speed*.7,0),6,14,Vs.shard,.16,.4,4);break;case"smash":{s.addShake(a.solid?.55:.4),ft.smash();const o=i.smash(te,a.solid);t.odSmashes++,te.huntOverdrive&&t.boostTimer>0&&(t.boostTimer=Math.min(te.boostTime,t.boostTimer+te.huntExtend)),r.flash(t.odSmashes>1?`SMASH ×${t.odSmashes} +${o}`:`SMASH +${o}`,t.odSmashes>1?"hot":"good");for(let l=-2;l<=2;l++)ss(a.x+l/2*a.hw,1.3,a.z),yn.emit(jn,Ws(0,2,-t.speed*.8,qe.rollAt(a.z)),9,14,Vs.hazard,.2,.6,1.8,1);break}case"barrier":case"glance":case"blade":a.kind==="barrier"?(ss(e.x,1.2,a.z),yn.emit(jn,Ws(0,0,-t.speed*.6,0),7,30,Vs.hazard,.16,.45,2.5,1.5)):(ss(e.x+(Math.sign(a.x-e.x)||1)*1.15,.5,t.z),yn.emit(jn,Ws(0,2,-t.speed*.5,qe.rollAt(t.z)),7,24,Vs.hazard,.14,.4,2.5)),ft.hit(Math.sign(a.x-e.x)||0),t.glances++;{const o=i.glance(te);t.heatTier=i.heatTier(),t.stagger=1,s.addShake(.7);const l=a.kind==="barrier"?"BARRIER":a.kind==="blade"?"BLADE":"GLANCE";r.flash(te.chainHeat&&o>i.mult?`${l} ×${o}→×${i.mult}`:l,"bad")}break;case"crash":if(t.crashes++,i.crash(),ft.crash(),s.addShake(1.2),r.flash("CRASH","bad"),be.race){n.down=0,n.crash.start(e.x,t.z,t.speed,qe.rollAt(t.z),a.x),s.setCrashShot(n.crashShot);return}if(!te.invincible){n.crash.start(e.x,t.z,t.speed,qe.rollAt(t.z),a.x),s.setCrashShot(n.crashShot),_e.muffle(!0),oh(!0),Xi("crashing");return}t.stagger=1;break}e.scraping&&s.addShake(.25)}function Wd(){const n=innerWidth/Math.max(1,innerHeight);if(n<1)return;const e=Math.min(.7,Ot.menuColumnRight());re.cam.menuShift=(e+1)/2-.5;const t=(1-e)*.6,i=Math.tan(24*Math.PI/180)*n;re.cam.menuRadius=Math.min(13,Math.max(6.4,4.8/(t*2*i)))}function bo(){const n=si.clientWidth,e=si.clientHeight;if(Wd(),Gt.setSize(n,e),be.race&&be.kind==="split"){const t=Math.floor(n/2);for(const i of Mt)i.post.setSize(t,e,n,e),i.cam.camera.aspect=t/Math.max(1,e),i.cam.camera.updateProjectionMatrix()}else re.post.setSize(n,e),re.cam.camera.aspect=n/Math.max(1,e),re.cam.camera.updateProjectionMatrix()}addEventListener("resize",bo);function o1(){const n=yi.play;if(!n||!be.daily||Me!=="running"&&Me!=="crashing"){gi.visible=!1;return}const e=n.length/3;let t=Math.min(e-2,Math.max(0,Math.floor(Dt/.1)-1));for(;t<e-2&&n[(t+1)*3]<Dt;)t++;if(Dt>n[(e-1)*3]){gi.visible=!1;return}const i=n[t*3],s=n[(t+1)*3],r=s>i?Math.min(1,Math.max(0,(Dt-i)/(s-i))):0,a=n[t*3+1]+(n[(t+1)*3+1]-n[t*3+1])*r,o=n[t*3+2]+(n[(t+1)*3+2]-n[t*3+2])*r;gi.visible=!0,gi.position.set(0,0,a),gi.rotation.z=qe.rollAt(a),ah.position.set(o,.62,0)}let xf=performance.now(),ka=0,Dr=0,Sl=60,_f=-1,Mf=-1;const l1=n=>qe.rollAt(n),Gs=[0,0],Oi={cpuMs:0,calls:0,triangles:0};function Xd(n){requestAnimationFrame(Xd);const e=performance.now();Gt.info.reset();const t=(n-xf)/1e3,i=Math.min(.1,t)*ih;xf=n,Sl+=(1/Math.max(i,1e-4)-Sl)*.05,pi+=i;for(const v of Mt)v.input.poll();let s=0;if(Me==="running"||Me==="menu")s=1;else if(Me==="crashing"){const v=_=>_*_*(3-2*_);s=pi<.3?1-.6*v(pi/.3):pi<1.4?.4:.4+.4*v(Math.min(1,(pi-1.4)/.8)),pi>2.3&&ch()}if(Me==="running"&&Dr>0?(s=.3,Dr=Math.max(0,Dr-i)):Dr=0,Me!=="running")for(const v of Mt)v.input.consumeBoost();if(Me==="running"&&Ti.sample(t),be.race&&Me==="running"){if(!Re.started&&_e.beat()>=Re.goBeat){Re.started=!0,Re.goTime=_e.beatToTime(Re.goBeat),qe.reset(Re.goBeat,0,_e.sectionAtBeat(Re.goBeat).index,Re.seed),Re.finishZ=-qe.plannedDistance(_e,te,Re.goTime,_e.beatToTime(_e.map.loopBeats)),Re.finishZ>-1500&&(Re.finishZ=-qe.plannedDistance(_e,te,Re.goTime,_e.beatToTime(_e.map.loopBeats*2)));for(const _ of Mt)_.hud.flash("GO","hero")}const v=_e.time()-Re.goTime;if(ls())re.finish!==null&&v>re.finish+1.5&&xl();else if(Sn()){let _=re.finish??1/0;for(const C of Vt)_=Math.max(_,C.finish??1/0);Re.firstFinish!==null&&(v>_+1.2||v>Re.firstFinish+ff)&&xl()}else{const _=Math.max(Mt[0].finish??1/0,Mt[1].finish??1/0);Re.firstFinish!==null&&(v>_+1.2||v>Re.firstFinish+ff)&&xl()}}for(ka+=i*s;ka>=za;)ZS(za),ka-=za;const r=ka/za;Sn()&&Re.started&&(Me==="running"||Me==="paused")&&(Ja-=t,Ja<=0&&(Ja=US,n1()));const a=ir(),o=v=>v.run.prevZ+(v.run.z-v.run.prevZ)*r;let l=1/0,c=-1/0,h=-1/0;for(const v of a)Gs[v.id]=o(v),l=Math.min(l,Gs[v.id]),c=Math.max(c,Gs[v.id]);let u=l,d=c;if(ls()){for(const v of Hn)u=Math.min(u,v.run.z),d=Math.max(d,v.run.z);d=Math.min(d,c+250)}if(Sn())for(const v of Vt)u=Math.min(u,v.run.z);const f=_e.section();if(f.index!==_f){const v=qe.sectorOf(f.index);if(Me==="running"&&v>Mi&&(!be.race||Re.started)){for(const _ of a)_.hud.flash(`SECTOR ${v+1} · ${f.name.toUpperCase()}`,"hero"),_.scoring.markSector();ft.pan=0,ft.sector()}Me==="running"&&(!be.race||Re.started)&&(Mi=Math.max(Mi,v)),_f=f.index}if(be.race){if(Re.started&&(Me==="running"||Me==="paused")){const v=-qe.plannedDistance(_e,te,Re.goTime,_e.time());qe.update(v,Kt,_e,te,(_,C)=>Lt.spawnPattern(_,C),_=>Lt.maxShift=_,{leadZ:u,trailZ:d})}}else(Me==="running"||Me==="crashing")&&qe.update(Gs[0],Kt,_e,te,(v,_)=>Lt.spawnPattern(v,_),v=>Lt.maxShift=v);const g=_e.beat();_e.userOffset=te.audioOffsetMs/1e3,$n.update(_e.analyser,i,g);const x=te.reduceFlashing?.3:1;Lt.reactive=x,Lt.hunt=te.huntOverdrive;const m=Math.floor(g);m!==Mf&&(Mf=m,(Me==="running"||Me==="menu")&&Lt.pulse(l)),f.accent?vl.set(f.accent):vl.copy(xc[f.index%xc.length]),zs.lerp(vl,Math.min(1,i*.8));const p=($n.bass*.6+$n.mid*.4)*(.4+.6*f.intensity)*x,y=Me==="running"||Me==="crashing"||Me==="menu";ft.pan=0,ft.drive({active:Me==="running"&&!re.crash.active&&(!be.race||re.down<0),idle:Me==="menu"||Me==="paused",speed:re.run.speed/te.startSpeed,boost:re.run.boost,riding:re.craft.riding,tunnel:te.tunnels&&qe.inTunnel(re.run.z)}),qe.runSeed!==yf&&(yf=qe.runSeed,Rr=0),Rr=Math.min(1,Rr+i*.5),zi.setSeed(qe.runSeed),zi.curves=te.curves*Rr,zi.hills=te.hills*Rr;for(const v of a){const _=o(v),C=qe.rollAt(_);v.crash.active?(v.crash.update(Me==="over"?i*.3:i*s,i,v.craft),v.crashShot.fov=v.crash.camFov):v.craft.render(r,_,Dt,te,v.run.boost,C),v.cam.update(i,v.craft,_,Kt/te.startSpeed,v.run.boost,te,l1,Me==="running"?v.scoring.heat(te):0);const B=v.craft.frame.visible&&!v.crash.active&&(!be.race||v.down<0);if(B&&i*s>0){ks.set(Math.cos(C),Math.sin(C),0),v.craft.mesh.updateWorldMatrix(!0,!0);for(let N=0;N<v.trails.length;N++)v.trails[N].push(v.craft.nozzles[N].getWorldPosition(jn),ks,v.run.boost)}for(const N of v.trails)N.mesh.visible=B}if(ls())for(const v of Hn){const _=v.run.prevZ+(v.run.z-v.run.prevZ)*r,C=qe.rollAt(_);v.crash.active?v.crash.update(Me==="over"?i*.3:i*s,i,v.craft):v.craft.render(r,_,Dt,te,v.run.boost,C);const B=!v.crash.active&&v.down<0;if(B&&i*s>0){ks.set(Math.cos(C),Math.sin(C),0),v.craft.mesh.updateWorldMatrix(!0,!0);for(let N=0;N<v.trails.length;N++)v.trails[N].push(v.craft.nozzles[N].getWorldPosition(jn),ks,v.run.boost)}for(const N of v.trails)N.mesh.visible=B}if(Sn())for(const v of Vt){const _=v.run.prevZ+(v.run.z-v.run.prevZ)*r,C=qe.rollAt(_);v.crash.active?v.crash.update(Me==="over"?i*.3:i*s,i,v.craft):v.craft.render(r,_,Dt,te,v.run.boost,C);const B=!v.crash.active&&v.down<0&&Re.started;if(B&&i*s>0){ks.set(Math.cos(C),Math.sin(C),0),v.craft.mesh.updateWorldMatrix(!0,!0);for(let N=0;N<v.trails.length;N++)v.trails[N].push(v.craft.nozzles[N].getWorldPosition(jn),ks,v.run.boost)}for(const N of v.trails)N.mesh.visible=B}Lt.update(c,l,qe,y?i:0,zs,p,re.run.boost,Dt,d);for(const v of a)h=Math.max(h,v.cam.camera.position.z);if(oo.recycle(h),be.race){const v=Re.started?Re.finishZ:0;zn.position.set(0,0,v),zn.rotation.z=qe.rollAt(v);for(const _ of zn.userData.arch)_.visible=Re.started}else if(gt.on){zn.position.set(0,0,gt.finishZ),zn.rotation.z=qe.rollAt(gt.finishZ);for(const v of zn.userData.arch)v.visible=!0}o1();const S=i*s;yn.update(Me==="over"?i*.3:S);const M=si.clientWidth,I=si.clientHeight,w=Math.floor(M/2),R=be.race&&be.kind==="split",L=(v,_)=>v>0?_*(.5+.5*Math.round(Dt*8%1)):_;if(R&&Gt.setScissorTest(!0),ls()){re.craft.setOpacity(L(re.shield,1));for(const v of Hn)v.craft.setOpacity(L(v.shield,.4))}if(Sn()){re.craft.setOpacity(L(re.shield,1));for(const v of Vt)v.craft.setOpacity(L(v.shield,.45))}for(const v of a){const _=v.run.boost,C=v.cam.camera.position;if(R){for(const N of Mt)N.craft.setOpacity(N===v?L(v.shield,1):.38);for(const N of Mt)N.streaks.lines.visible=N===v;Lt.buildInstances(v.id,qe,Dt),Lt.setLook(zs,p,_,Dt),Gt.setViewport(v.id*w,0,w,I),Gt.setScissor(v.id*w,0,w,I)}else Lt.buildInstances(0,qe,Dt);const B=Xn.fog;B.far=Math.max(v.run.speed*te.visibilitySeconds+25,80),B.near=B.far*.35,B.color.copy(sh).lerp(zs,.035+.12*_),Xr.position.set(0,0,v.run.z),Xr.rotation.z=v.cam.roll*(1-v.cam.menu),Dd.update(C,$n.bass*x,zs,_),oo.setLook(zs,_),v.streaks.update(S,C.z,v.run.speed*(1+(te.boostMult/Zc(te)-1)*v.run.boost),Math.min(1,(Kt/te.startSpeed-1)*.8+_+$n.high*.12*x)),yn.setViewport(I*Gt.getPixelRatio(),v.cam.camera.fov),zi.setOrigin(C.z),v.post.enabled=re.post.enabled,v.post.render(i,_)}R&&(Gt.setScissorTest(!1),Gt.setViewport(0,0,M,I)),Oi.calls=Gt.info.render.calls,Oi.triangles=Gt.info.render.triangles;for(const v of a){const _=v.scoring.flux>=1&&v.run.boostTimer<=0;_&&!v.wasFluxFull&&Me==="running"&&(ft.pan=be.race?v.id===0?-.6:.6:0,ft.fluxReady()),v.wasFluxFull=_,(Me==="running"||Me==="crashing")&&v.hud.update({score:v.scoring.score,sectorLabel:`SECTOR ${Mi+1} · ${f.name}`,mult:v.scoring.mult,chainLeft:v.scoring.chainLeft(te),flux:v.scoring.flux,overdrive:v.run.boostTimer>0,heat:te.chainHeat?v.scoring.heatTier():0,touch:ur})}if(be.race?c1(Gs,g):qd([],()=>0),mo){const v=re.run,C=(qe.rollAt(Gs[0])*180/Math.PI%360+540)%360-180;re.hud.devText(`${Me}  ${Sl.toFixed(0)} fps  ${Ti.effective}${be.race?"  RACE":""}
speed ${(v.speed*3.6).toFixed(0)} km/h  roll ${C.toFixed(0)}°
graze ${v.grazes} glance ${v.glances} crash ${v.crashes}
beat ${g.toFixed(1)}  ${f.name}  ${_e.title}
cpu ${Oi.cpuMs.toFixed(2)} ms  draws ${Oi.calls}  tris ${(Oi.triangles/1e3).toFixed(0)}k
bands ${$n.fromAudio?`${$n.bass.toFixed(2)} ${$n.mid.toFixed(2)} ${$n.high.toFixed(2)}`:"from beat"}`)}Oi.cpuMs+=(performance.now()-e-Oi.cpuMs)*.05}function c1(n,e){const t=Math.max(1,-Re.finishZ),i=xo(),s=c=>c===re?n[0]:c===Mt[1]?n[1]:c.run.z,r=[...i].sort((c,h)=>c.finish!==null||h.finish!==null?(c.finish??1/0)-(h.finish??1/0):s(c)-s(h)),a=i.map(c=>Re.started?Math.min(1,Math.max(0,-s(c)/t)):0),o=i.map(c=>c===re&&be.kind!=="split"?"var(--accent)":c.color),l=Re.started?e<Re.goBeat+1.2?"GO":"":["READY","3","2","1"][Math.max(0,Math.min(3,Math.floor(e)))];for(const c of ir()){const h=r.indexOf(c)+1;let u="GET READY";if(Re.started){const x=h===1?r[1]:r[h-2],m=x?Math.abs(s(x)-s(c))/Math.max(20,Kt):0;u=x?h===1?`AHEAD BY ${m.toFixed(1)} S`:`${m.toFixed(1)} S BEHIND ${x===re&&be.kind!=="split"?"YOU":x.name}`:"";const p=r.find(y=>y.finish!==null&&y!==c);c.finish!==null?u=`FINISHED · ${c.finish.toFixed(2)} S`:p&&be.kind==="split"&&(u=`${p.name} FINISHED`)}let d="";c.finish!==null?d=h===1?"WINNER":`FINISHED ${["","1ST","2ND","3RD","4TH"][h]}`:c.down>=0&&(d=`RESPAWN IN ${Math.max(0,go-c.down).toFixed(1)}`);const f=c.input.hasGamepad?" · GAMEPAD":"";let g="";Re.started||(be.kind==="split"?g=(c.id===0?"A / D STEER · W OVERDRIVE":"← / → STEER · ↑ OVERDRIVE")+f:g=ur?"DRAG TO STEER · DOUBLE TAP FOR OVERDRIVE":"A / D OR ← / → STEER · SPACE OVERDRIVE"+f),c.hud.updateRace({position:h,gap:u,progress:a,colors:o,self:i.indexOf(c),countdown:l,banner:d,keys:g})}qd(r,s)}const h1=["1ST","2ND","3RD","4TH"],bl=new ee;let yf=-1,Rr=0;function qd(n,e){if(zi.setOrigin(re.cam.camera.position.z),gl.begin(),be.race&&be.kind!=="split"&&(Me==="running"||Me==="paused")){const t=si.clientWidth,i=si.clientHeight,s=e(re);n.forEach((r,a)=>{if(r===re||r.down>=0||!r.craft.frame.visible)return;const o=e(r),l=s-o;if(l<-6||l>170)return;const c=l>110?1-(l-110)/60:1,h=ss(r.craft.renderX,1.5,o);zi.offset(o,bl),h.x+=bl.x,h.y+=bl.y,gl.add(re.cam.camera,h,r.name,h1[a]??`${a+1}TH`,r.color,c,t,i)})}gl.end()}(async()=>{var n;Pn=await _S(sn.get("portal")??void 0),Ti.onDowngrade=e=>Wn("quality_auto_down",{to:e});try{Xt=await(await fetch("./music/tracks.json")).json()}catch{Xt=[]}if(await Promise.all([So(qt),$S]),qt=$t,on==null||on.setTracks(Xt,$t),on==null||on.setSections(_e.map.sections.map(e=>e.name),ao),on==null||on.show(!0),Nd(vs,!0),rr(re,mn[Qn].id),_o(null),bo(),uf?sr(sn.get("race")==="ai"?"ai":"split"):hf?(re.cam.menu=0,await ki(!1,ao,sn.has("stage"))):Mo(),pf.length===5&&!uf&&!hf){Gd(pf);const e=new URL(location.href);e.searchParams.delete("room"),history.replaceState(null,"",e)}requestAnimationFrame(Xd),(n=document.getElementById("boot"))==null||n.remove(),Pn.loadingDone(),Wn("session_start",{touch:ur,dpr:devicePixelRatio,w:innerWidth,h:innerHeight,portal:Pn.name})})();window.__game={players:Mt,bots:Hn,get remotes(){return Vt},tuning:te,clock:_e,course:qe,track:Lt,bands:$n,progress:Qe,settings:vs,quality:Ti,mode:be,race:Re,stage:gt,perf:Oi,renderer:Gt,analytics:Za,get run(){return{...re.run,time:Dt,sector:Mi}},craft:re.craft,cam:re.cam,get scoring(){return re.scoring},input:re.input,get state(){return Me},startRun:ki,startRace:sr,toMenu:Mo,setAutopilot:n=>Gi=n,botPilot:jS};export{k_ as D,f1 as s};
