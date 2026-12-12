(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const $o="170",xh=0,Ol=1,yh=2,Jo=1,vh=2,Gn=3,di=0,jt=1,mn=2,si=0,lr=1,Ws=2,Bl=3,zl=4,bh=5,Mi=100,Sh=101,Mh=102,Eh=103,wh=104,Th=200,Ah=201,Ch=202,kh=203,so=204,ao=205,Rh=206,Ph=207,Dh=208,Ih=209,Lh=210,Uh=211,Nh=212,Fh=213,Oh=214,oo=0,lo=1,co=2,gr=3,ho=4,uo=5,fo=6,po=7,Qo=0,Bh=1,zh=2,ai=0,Gh=1,Hh=2,Vh=3,Wh=4,Xh=5,Kh=6,qh=7,od=300,_r=301,xr=302,mo=303,go=304,ia=306,Xs=1e3,Ai=1001,_o=1002,Zt=1003,Yh=1004,qr=1005,gn=1006,pa=1007,ri=1008,Kn=1009,ld=1010,cd=1011,es=1012,el=1013,Ri=1014,Tn=1015,ns=1016,tl=1017,nl=1018,yr=1020,dd=35902,hd=1021,ud=1022,_n=1023,fd=1024,pd=1025,cr=1026,vr=1027,il=1028,rl=1029,md=1030,sl=1031,al=1033,Fs=33776,Os=33777,Bs=33778,zs=33779,xo=35840,yo=35841,vo=35842,bo=35843,So=36196,Mo=37492,Eo=37496,wo=37808,To=37809,Ao=37810,Co=37811,ko=37812,Ro=37813,Po=37814,Do=37815,Io=37816,Lo=37817,Uo=37818,No=37819,Fo=37820,Oo=37821,Gs=36492,Bo=36494,zo=36495,gd=36283,Go=36284,Ho=36285,Vo=36286,jh=3200,Zh=3201,_d=0,$h=1,ii="",Kt="srgb",Tr="srgb-linear",ra="linear",it="srgb",Oi=7680,Gl=519,Jh=512,Qh=513,eu=514,xd=515,tu=516,nu=517,iu=518,ru=519,Wo=35044,Hl="300 es",Hn=2e3,Ks=2001;class Ar{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const It=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ma=Math.PI/180,qs=180/Math.PI;function oi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(It[n&255]+It[n>>8&255]+It[n>>16&255]+It[n>>24&255]+"-"+It[e&255]+It[e>>8&255]+"-"+It[e>>16&15|64]+It[e>>24&255]+"-"+It[t&63|128]+It[t>>8&255]+"-"+It[t>>16&255]+It[t>>24&255]+It[i&255]+It[i>>8&255]+It[i>>16&255]+It[i>>24&255]).toLowerCase()}function qt(n,e,t){return Math.max(e,Math.min(t,n))}function su(n,e){return(n%e+e)%e}function ga(n,e,t){return(1-t)*n+t*e}function En(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function rt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Be{constructor(e=0,t=0){Be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ne{constructor(e,t,i,r,s,a,o,l,c){Ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=l,d[6]=i,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],d=i[4],h=i[7],f=i[2],g=i[5],p=i[8],_=r[0],m=r[3],u=r[6],v=r[1],x=r[4],y=r[7],D=r[2],k=r[5],w=r[8];return s[0]=a*_+o*v+l*D,s[3]=a*m+o*x+l*k,s[6]=a*u+o*y+l*w,s[1]=c*_+d*v+h*D,s[4]=c*m+d*x+h*k,s[7]=c*u+d*y+h*w,s[2]=f*_+g*v+p*D,s[5]=f*m+g*x+p*k,s[8]=f*u+g*y+p*w,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*a*d-t*o*c-i*s*d+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=d*a-o*c,f=o*l-d*s,g=c*s-a*l,p=t*h+i*f+r*g;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=h*_,e[1]=(r*c-d*i)*_,e[2]=(o*i-r*a)*_,e[3]=f*_,e[4]=(d*t-r*l)*_,e[5]=(r*s-o*t)*_,e[6]=g*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(_a.makeScale(e,t)),this}rotate(e){return this.premultiply(_a.makeRotation(-e)),this}translate(e,t){return this.premultiply(_a.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const _a=new Ne;function yd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Ys(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function au(){const n=Ys("canvas");return n.style.display="block",n}const Vl={};function Yr(n){n in Vl||(Vl[n]=!0,console.warn(n))}function ou(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function lu(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function cu(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Ze={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===it&&(n.r=Xn(n.r),n.g=Xn(n.g),n.b=Xn(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===it&&(n.r=dr(n.r),n.g=dr(n.g),n.b=dr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===ii?ra:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Xn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function dr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Wl=[.64,.33,.3,.6,.15,.06],Xl=[.2126,.7152,.0722],Kl=[.3127,.329],ql=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yl=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ze.define({[Tr]:{primaries:Wl,whitePoint:Kl,transfer:ra,toXYZ:ql,fromXYZ:Yl,luminanceCoefficients:Xl,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:Wl,whitePoint:Kl,transfer:it,toXYZ:ql,fromXYZ:Yl,luminanceCoefficients:Xl,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}});let Bi;class du{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Bi===void 0&&(Bi=Ys("canvas")),Bi.width=e.width,Bi.height=e.height;const i=Bi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Bi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Ys("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Xn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Xn(t[i]/255)*255):t[i]=Xn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let hu=0;class vd{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(xa(r[a].image)):s.push(xa(r[a]))}else s=xa(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function xa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?du.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let uu=0;class Ot extends Ar{constructor(e=Ot.DEFAULT_IMAGE,t=Ot.DEFAULT_MAPPING,i=Ai,r=Ai,s=gn,a=ri,o=_n,l=Kn,c=Ot.DEFAULT_ANISOTROPY,d=ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=oi(),this.name="",this.source=new vd(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==od)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xs:e.x=e.x-Math.floor(e.x);break;case Ai:e.x=e.x<0?0:1;break;case _o:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xs:e.y=e.y-Math.floor(e.y);break;case Ai:e.y=e.y<0?0:1;break;case _o:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ot.DEFAULT_IMAGE=null;Ot.DEFAULT_MAPPING=od;Ot.DEFAULT_ANISOTROPY=1;class st{constructor(e=0,t=0,i=0,r=1){st.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],d=l[4],h=l[8],f=l[1],g=l[5],p=l[9],_=l[2],m=l[6],u=l[10];if(Math.abs(d-f)<.01&&Math.abs(h-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+g+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,y=(g+1)/2,D=(u+1)/2,k=(d+f)/4,w=(h+_)/4,P=(p+m)/4;return x>y&&x>D?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=k/i,s=w/i):y>D?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=k/r,s=P/r):D<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(D),i=w/s,r=P/s),this.set(i,r,s,t),this}let v=Math.sqrt((m-p)*(m-p)+(h-_)*(h-_)+(f-d)*(f-d));return Math.abs(v)<.001&&(v=1),this.x=(m-p)/v,this.y=(h-_)/v,this.z=(f-d)/v,this.w=Math.acos((c+g+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fu extends Ar{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Ot(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new vd(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pi extends fu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class bd extends Ot{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class pu extends Ot{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class An{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],d=i[r+2],h=i[r+3];const f=s[a+0],g=s[a+1],p=s[a+2],_=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=g,e[t+2]=p,e[t+3]=_;return}if(h!==_||l!==f||c!==g||d!==p){let m=1-o;const u=l*f+c*g+d*p+h*_,v=u>=0?1:-1,x=1-u*u;if(x>Number.EPSILON){const D=Math.sqrt(x),k=Math.atan2(D,u*v);m=Math.sin(m*k)/D,o=Math.sin(o*k)/D}const y=o*v;if(l=l*m+f*y,c=c*m+g*y,d=d*m+p*y,h=h*m+_*y,m===1-o){const D=1/Math.sqrt(l*l+c*c+d*d+h*h);l*=D,c*=D,d*=D,h*=D}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],d=i[r+3],h=s[a],f=s[a+1],g=s[a+2],p=s[a+3];return e[t]=o*p+d*h+l*g-c*f,e[t+1]=l*p+d*f+c*h-o*g,e[t+2]=c*p+d*g+o*f-l*h,e[t+3]=d*p-o*h-l*f-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(r/2),h=o(s/2),f=l(i/2),g=l(r/2),p=l(s/2);switch(a){case"XYZ":this._x=f*d*h+c*g*p,this._y=c*g*h-f*d*p,this._z=c*d*p+f*g*h,this._w=c*d*h-f*g*p;break;case"YXZ":this._x=f*d*h+c*g*p,this._y=c*g*h-f*d*p,this._z=c*d*p-f*g*h,this._w=c*d*h+f*g*p;break;case"ZXY":this._x=f*d*h-c*g*p,this._y=c*g*h+f*d*p,this._z=c*d*p+f*g*h,this._w=c*d*h-f*g*p;break;case"ZYX":this._x=f*d*h-c*g*p,this._y=c*g*h+f*d*p,this._z=c*d*p-f*g*h,this._w=c*d*h+f*g*p;break;case"YZX":this._x=f*d*h+c*g*p,this._y=c*g*h+f*d*p,this._z=c*d*p-f*g*h,this._w=c*d*h-f*g*p;break;case"XZY":this._x=f*d*h-c*g*p,this._y=c*g*h-f*d*p,this._z=c*d*p+f*g*h,this._w=c*d*h+f*g*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],d=t[6],h=t[10],f=i+o+h;if(f>0){const g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(d-l)*g,this._y=(s-c)*g,this._z=(a-r)*g}else if(i>o&&i>h){const g=2*Math.sqrt(1+i-o-h);this._w=(d-l)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+c)/g}else if(o>h){const g=2*Math.sqrt(1+o-i-h);this._w=(s-c)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(l+d)/g}else{const g=2*Math.sqrt(1+h-i-o);this._w=(a-r)/g,this._x=(s+c)/g,this._y=(l+d)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+a*o+r*c-s*l,this._y=r*d+a*l+s*o-i*c,this._z=s*d+a*c+i*l-r*o,this._w=a*d-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const g=1-t;return this._w=g*a+t*this._w,this._x=g*i+t*this._x,this._y=g*r+t*this._y,this._z=g*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,o),h=Math.sin((1-t)*d)/c,f=Math.sin(t*d)/c;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,i=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),d=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*d,this.y=i+l*d+o*c-s*h,this.z=r+l*h+s*d-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ya.copy(this).projectOnVector(e),this.sub(ya)}reflect(e){return this.sub(ya.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ya=new L,jl=new An;class Li{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(dn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(dn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=dn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,dn):dn.fromBufferAttribute(s,a),dn.applyMatrix4(e.matrixWorld),this.expandByPoint(dn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),cs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),cs.copy(i.boundingBox)),cs.applyMatrix4(e.matrixWorld),this.union(cs)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,dn),dn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ur),ds.subVectors(this.max,Ur),zi.subVectors(e.a,Ur),Gi.subVectors(e.b,Ur),Hi.subVectors(e.c,Ur),Zn.subVectors(Gi,zi),$n.subVectors(Hi,Gi),pi.subVectors(zi,Hi);let t=[0,-Zn.z,Zn.y,0,-$n.z,$n.y,0,-pi.z,pi.y,Zn.z,0,-Zn.x,$n.z,0,-$n.x,pi.z,0,-pi.x,-Zn.y,Zn.x,0,-$n.y,$n.x,0,-pi.y,pi.x,0];return!va(t,zi,Gi,Hi,ds)||(t=[1,0,0,0,1,0,0,0,1],!va(t,zi,Gi,Hi,ds))?!1:(hs.crossVectors(Zn,$n),t=[hs.x,hs.y,hs.z],va(t,zi,Gi,Hi,ds))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,dn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(dn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ln),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Ln=[new L,new L,new L,new L,new L,new L,new L,new L],dn=new L,cs=new Li,zi=new L,Gi=new L,Hi=new L,Zn=new L,$n=new L,pi=new L,Ur=new L,ds=new L,hs=new L,mi=new L;function va(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){mi.fromArray(n,s);const o=r.x*Math.abs(mi.x)+r.y*Math.abs(mi.y)+r.z*Math.abs(mi.z),l=e.dot(mi),c=t.dot(mi),d=i.dot(mi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const mu=new Li,Nr=new L,ba=new L;class is{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):mu.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);const t=Nr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Nr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ba.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(ba)),this.expandByPoint(Nr.copy(e.center).sub(ba))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Un=new L,Sa=new L,us=new L,Jn=new L,Ma=new L,fs=new L,Ea=new L;class gu{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Un)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Un.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Un.copy(this.origin).addScaledVector(this.direction,t),Un.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Sa.copy(e).add(t).multiplyScalar(.5),us.copy(t).sub(e).normalize(),Jn.copy(this.origin).sub(Sa);const s=e.distanceTo(t)*.5,a=-this.direction.dot(us),o=Jn.dot(this.direction),l=-Jn.dot(us),c=Jn.lengthSq(),d=Math.abs(1-a*a);let h,f,g,p;if(d>0)if(h=a*l-o,f=a*o-l,p=s*d,h>=0)if(f>=-p)if(f<=p){const _=1/d;h*=_,f*=_,g=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=s,h=Math.max(0,-(a*f+o)),g=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(a*f+o)),g=-h*h+f*(f+2*l)+c;else f<=-p?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),g=-h*h+f*(f+2*l)+c):f<=p?(h=0,f=Math.min(Math.max(-s,-l),s),g=f*(f+2*l)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),g=-h*h+f*(f+2*l)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),g=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Sa).addScaledVector(us,f),g}intersectSphere(e,t){Un.subVectors(e.center,this.origin);const i=Un.dot(this.direction),r=Un.dot(Un)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),d>=0?(s=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(s=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Un)!==null}intersectTriangle(e,t,i,r,s){Ma.subVectors(t,e),fs.subVectors(i,e),Ea.crossVectors(Ma,fs);let a=this.direction.dot(Ea),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Jn.subVectors(this.origin,e);const l=o*this.direction.dot(fs.crossVectors(Jn,fs));if(l<0)return null;const c=o*this.direction.dot(Ma.cross(Jn));if(c<0||l+c>a)return null;const d=-o*Jn.dot(Ea);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Je{constructor(e,t,i,r,s,a,o,l,c,d,h,f,g,p,_,m){Je.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,d,h,f,g,p,_,m)}set(e,t,i,r,s,a,o,l,c,d,h,f,g,p,_,m){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=r,u[1]=s,u[5]=a,u[9]=o,u[13]=l,u[2]=c,u[6]=d,u[10]=h,u[14]=f,u[3]=g,u[7]=p,u[11]=_,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Je().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Vi.setFromMatrixColumn(e,0).length(),s=1/Vi.setFromMatrixColumn(e,1).length(),a=1/Vi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=a*d,g=a*h,p=o*d,_=o*h;t[0]=l*d,t[4]=-l*h,t[8]=c,t[1]=g+p*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=p+g*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*d,g=l*h,p=c*d,_=c*h;t[0]=f+_*o,t[4]=p*o-g,t[8]=a*c,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=g*o-p,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*d,g=l*h,p=c*d,_=c*h;t[0]=f-_*o,t[4]=-a*h,t[8]=p+g*o,t[1]=g+p*o,t[5]=a*d,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*d,g=a*h,p=o*d,_=o*h;t[0]=l*d,t[4]=p*c-g,t[8]=f*c+_,t[1]=l*h,t[5]=_*c+f,t[9]=g*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,g=a*c,p=o*l,_=o*c;t[0]=l*d,t[4]=_-f*h,t[8]=p*h+g,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-c*d,t[6]=g*h+p,t[10]=f-_*h}else if(e.order==="XZY"){const f=a*l,g=a*c,p=o*l,_=o*c;t[0]=l*d,t[4]=-h,t[8]=c*d,t[1]=f*h+_,t[5]=a*d,t[9]=g*h-p,t[2]=p*h-g,t[6]=o*d,t[10]=_*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_u,e,xu)}lookAt(e,t,i){const r=this.elements;return Jt.subVectors(e,t),Jt.lengthSq()===0&&(Jt.z=1),Jt.normalize(),Qn.crossVectors(i,Jt),Qn.lengthSq()===0&&(Math.abs(i.z)===1?Jt.x+=1e-4:Jt.z+=1e-4,Jt.normalize(),Qn.crossVectors(i,Jt)),Qn.normalize(),ps.crossVectors(Jt,Qn),r[0]=Qn.x,r[4]=ps.x,r[8]=Jt.x,r[1]=Qn.y,r[5]=ps.y,r[9]=Jt.y,r[2]=Qn.z,r[6]=ps.z,r[10]=Jt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],d=i[1],h=i[5],f=i[9],g=i[13],p=i[2],_=i[6],m=i[10],u=i[14],v=i[3],x=i[7],y=i[11],D=i[15],k=r[0],w=r[4],P=r[8],b=r[12],M=r[1],R=r[5],B=r[9],O=r[13],X=r[2],j=r[6],K=r[10],Q=r[14],W=r[3],se=r[7],he=r[11],we=r[15];return s[0]=a*k+o*M+l*X+c*W,s[4]=a*w+o*R+l*j+c*se,s[8]=a*P+o*B+l*K+c*he,s[12]=a*b+o*O+l*Q+c*we,s[1]=d*k+h*M+f*X+g*W,s[5]=d*w+h*R+f*j+g*se,s[9]=d*P+h*B+f*K+g*he,s[13]=d*b+h*O+f*Q+g*we,s[2]=p*k+_*M+m*X+u*W,s[6]=p*w+_*R+m*j+u*se,s[10]=p*P+_*B+m*K+u*he,s[14]=p*b+_*O+m*Q+u*we,s[3]=v*k+x*M+y*X+D*W,s[7]=v*w+x*R+y*j+D*se,s[11]=v*P+x*B+y*K+D*he,s[15]=v*b+x*O+y*Q+D*we,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],d=e[2],h=e[6],f=e[10],g=e[14],p=e[3],_=e[7],m=e[11],u=e[15];return p*(+s*l*h-r*c*h-s*o*f+i*c*f+r*o*g-i*l*g)+_*(+t*l*g-t*c*f+s*a*f-r*a*g+r*c*d-s*l*d)+m*(+t*c*h-t*o*g-s*a*h+i*a*g+s*o*d-i*c*d)+u*(-r*o*d-t*l*h+t*o*f+r*a*h-i*a*f+i*l*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],d=e[8],h=e[9],f=e[10],g=e[11],p=e[12],_=e[13],m=e[14],u=e[15],v=h*m*c-_*f*c+_*l*g-o*m*g-h*l*u+o*f*u,x=p*f*c-d*m*c-p*l*g+a*m*g+d*l*u-a*f*u,y=d*_*c-p*h*c+p*o*g-a*_*g-d*o*u+a*h*u,D=p*h*l-d*_*l-p*o*f+a*_*f+d*o*m-a*h*m,k=t*v+i*x+r*y+s*D;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/k;return e[0]=v*w,e[1]=(_*f*s-h*m*s-_*r*g+i*m*g+h*r*u-i*f*u)*w,e[2]=(o*m*s-_*l*s+_*r*c-i*m*c-o*r*u+i*l*u)*w,e[3]=(h*l*s-o*f*s-h*r*c+i*f*c+o*r*g-i*l*g)*w,e[4]=x*w,e[5]=(d*m*s-p*f*s+p*r*g-t*m*g-d*r*u+t*f*u)*w,e[6]=(p*l*s-a*m*s-p*r*c+t*m*c+a*r*u-t*l*u)*w,e[7]=(a*f*s-d*l*s+d*r*c-t*f*c-a*r*g+t*l*g)*w,e[8]=y*w,e[9]=(p*h*s-d*_*s-p*i*g+t*_*g+d*i*u-t*h*u)*w,e[10]=(a*_*s-p*o*s+p*i*c-t*_*c-a*i*u+t*o*u)*w,e[11]=(d*o*s-a*h*s-d*i*c+t*h*c+a*i*g-t*o*g)*w,e[12]=D*w,e[13]=(d*_*r-p*h*r+p*i*f-t*_*f-d*i*m+t*h*m)*w,e[14]=(p*o*r-a*_*r-p*i*l+t*_*l+a*i*m-t*o*m)*w,e[15]=(a*h*r-d*o*r+d*i*l-t*h*l-a*i*f+t*o*f)*w,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,d=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,d*o+i,d*l-r*a,0,c*l-r*o,d*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,d=a+a,h=o+o,f=s*c,g=s*d,p=s*h,_=a*d,m=a*h,u=o*h,v=l*c,x=l*d,y=l*h,D=i.x,k=i.y,w=i.z;return r[0]=(1-(_+u))*D,r[1]=(g+y)*D,r[2]=(p-x)*D,r[3]=0,r[4]=(g-y)*k,r[5]=(1-(f+u))*k,r[6]=(m+v)*k,r[7]=0,r[8]=(p+x)*w,r[9]=(m-v)*w,r[10]=(1-(f+_))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Vi.set(r[0],r[1],r[2]).length();const a=Vi.set(r[4],r[5],r[6]).length(),o=Vi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],hn.copy(this);const c=1/s,d=1/a,h=1/o;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=d,hn.elements[5]*=d,hn.elements[6]*=d,hn.elements[8]*=h,hn.elements[9]*=h,hn.elements[10]*=h,t.setFromRotationMatrix(hn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Hn){const l=this.elements,c=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r);let g,p;if(o===Hn)g=-(a+s)/(a-s),p=-2*a*s/(a-s);else if(o===Ks)g=-a/(a-s),p=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=p,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Hn){const l=this.elements,c=1/(t-e),d=1/(i-r),h=1/(a-s),f=(t+e)*c,g=(i+r)*d;let p,_;if(o===Hn)p=(a+s)*h,_=-2*h;else if(o===Ks)p=s*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=_,l[14]=-p,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Vi=new L,hn=new Je,_u=new L(0,0,0),xu=new L(1,1,1),Qn=new L,ps=new L,Jt=new L,Zl=new Je,$l=new An;class yn{constructor(e=0,t=0,i=0,r=yn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],d=r[9],h=r[2],f=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(qt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Zl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Zl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $l.setFromEuler(this),this.setFromQuaternion($l,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yn.DEFAULT_ORDER="XYZ";class Sd{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let yu=0;const Jl=new L,Wi=new An,Nn=new Je,ms=new L,Fr=new L,vu=new L,bu=new An,Ql=new L(1,0,0),ec=new L(0,1,0),tc=new L(0,0,1),nc={type:"added"},Su={type:"removed"},Xi={type:"childadded",child:null},wa={type:"childremoved",child:null};class Mt extends Ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yu++}),this.uuid=oi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new L,t=new yn,i=new An,r=new L(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Je},normalMatrix:{value:new Ne}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Sd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.multiply(Wi),this}rotateOnWorldAxis(e,t){return Wi.setFromAxisAngle(e,t),this.quaternion.premultiply(Wi),this}rotateX(e){return this.rotateOnAxis(Ql,e)}rotateY(e){return this.rotateOnAxis(ec,e)}rotateZ(e){return this.rotateOnAxis(tc,e)}translateOnAxis(e,t){return Jl.copy(e).applyQuaternion(this.quaternion),this.position.add(Jl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ql,e)}translateY(e){return this.translateOnAxis(ec,e)}translateZ(e){return this.translateOnAxis(tc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Nn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ms.copy(e):ms.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Nn.lookAt(Fr,ms,this.up):Nn.lookAt(ms,Fr,this.up),this.quaternion.setFromRotationMatrix(Nn),r&&(Nn.extractRotation(r.matrixWorld),Wi.setFromRotationMatrix(Nn),this.quaternion.premultiply(Wi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(nc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Su),wa.child=e,this.dispatchEvent(wa),wa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Nn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Nn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Nn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(nc),Xi.child=e,this.dispatchEvent(Xi),Xi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,e,vu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,bu,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),d=a(e.images),h=a(e.shapes),f=a(e.skeletons),g=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),g.length>0&&(i.animations=g),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Mt.DEFAULT_UP=new L(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new L,Fn=new L,Ta=new L,On=new L,Ki=new L,qi=new L,ic=new L,Aa=new L,Ca=new L,ka=new L,Ra=new st,Pa=new st,Da=new st;class sn{constructor(e=new L,t=new L,i=new L){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),un.subVectors(e,t),r.cross(un);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){un.subVectors(r,t),Fn.subVectors(i,t),Ta.subVectors(e,t);const a=un.dot(un),o=un.dot(Fn),l=un.dot(Ta),c=Fn.dot(Fn),d=Fn.dot(Ta),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,g=(c*l-o*d)*f,p=(a*d-o*l)*f;return s.set(1-g-p,p,g)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,On)===null?!1:On.x>=0&&On.y>=0&&On.x+On.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,On)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,On.x),l.addScaledVector(a,On.y),l.addScaledVector(o,On.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Ra.setScalar(0),Pa.setScalar(0),Da.setScalar(0),Ra.fromBufferAttribute(e,t),Pa.fromBufferAttribute(e,i),Da.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ra,s.x),a.addScaledVector(Pa,s.y),a.addScaledVector(Da,s.z),a}static isFrontFacing(e,t,i,r){return un.subVectors(i,t),Fn.subVectors(e,t),un.cross(Fn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return un.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),un.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return sn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return sn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return sn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return sn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return sn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Ki.subVectors(r,i),qi.subVectors(s,i),Aa.subVectors(e,i);const l=Ki.dot(Aa),c=qi.dot(Aa);if(l<=0&&c<=0)return t.copy(i);Ca.subVectors(e,r);const d=Ki.dot(Ca),h=qi.dot(Ca);if(d>=0&&h<=d)return t.copy(r);const f=l*h-d*c;if(f<=0&&l>=0&&d<=0)return a=l/(l-d),t.copy(i).addScaledVector(Ki,a);ka.subVectors(e,s);const g=Ki.dot(ka),p=qi.dot(ka);if(p>=0&&g<=p)return t.copy(s);const _=g*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(i).addScaledVector(qi,o);const m=d*p-g*h;if(m<=0&&h-d>=0&&g-p>=0)return ic.subVectors(s,r),o=(h-d)/(h-d+(g-p)),t.copy(r).addScaledVector(ic,o);const u=1/(m+_+f);return a=_*u,o=f*u,t.copy(i).addScaledVector(Ki,a).addScaledVector(qi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Md={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ei={h:0,s:0,l:0},gs={h:0,s:0,l:0};function Ia(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Ze.workingColorSpace){if(e=su(e,1),t=qt(t,0,1),i=qt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ia(a,s,e+1/3),this.g=Ia(a,s,e),this.b=Ia(a,s,e-1/3)}return Ze.toWorkingColorSpace(this,r),this}setStyle(e,t=Kt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){const i=Md[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Xn(e.r),this.g=Xn(e.g),this.b=Xn(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return Ze.fromWorkingColorSpace(Lt.copy(this),e),Math.round(qt(Lt.r*255,0,255))*65536+Math.round(qt(Lt.g*255,0,255))*256+Math.round(qt(Lt.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.fromWorkingColorSpace(Lt.copy(this),t);const i=Lt.r,r=Lt.g,s=Lt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const d=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=d<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=Ze.workingColorSpace){return Ze.fromWorkingColorSpace(Lt.copy(this),t),e.r=Lt.r,e.g=Lt.g,e.b=Lt.b,e}getStyle(e=Kt){Ze.fromWorkingColorSpace(Lt.copy(this),e);const t=Lt.r,i=Lt.g,r=Lt.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ei),this.setHSL(ei.h+e,ei.s+t,ei.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ei),e.getHSL(gs);const i=ga(ei.h,gs.h,t),r=ga(ei.s,gs.s,t),s=ga(ei.l,gs.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Lt=new ze;ze.NAMES=Md;let Mu=0;class Cr extends Ar{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=oi(),this.name="",this.blending=lr,this.side=di,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=so,this.blendDst=ao,this.blendEquation=Mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oi,this.stencilZFail=Oi,this.stencilZPass=Oi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==lr&&(i.blending=this.blending),this.side!==di&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==so&&(i.blendSrc=this.blendSrc),this.blendDst!==ao&&(i.blendDst=this.blendDst),this.blendEquation!==Mi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==gr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Oi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Oi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class br extends Cr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const bt=new L,_s=new Be;class an{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Wo,this.updateRanges=[],this.gpuType=Tn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_s.fromBufferAttribute(this,t),_s.applyMatrix3(e),this.setXY(t,_s.x,_s.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix3(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyMatrix4(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.applyNormalMatrix(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)bt.fromBufferAttribute(this,t),bt.transformDirection(e),this.setXYZ(t,bt.x,bt.y,bt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=En(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=En(t,this.array)),t}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=En(t,this.array)),t}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=En(t,this.array)),t}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=En(t,this.array)),t}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),r=rt(r,this.array),s=rt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wo&&(e.usage=this.usage),e}}class Ed extends an{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class wd extends an{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Pt extends an{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Eu=0;const nn=new Je,La=new Mt,Yi=new L,Qt=new Li,Or=new Li,Ct=new L;class on extends Ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=oi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(yd(e)?wd:Ed)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ne().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return nn.makeRotationFromQuaternion(e),this.applyMatrix4(nn),this}rotateX(e){return nn.makeRotationX(e),this.applyMatrix4(nn),this}rotateY(e){return nn.makeRotationY(e),this.applyMatrix4(nn),this}rotateZ(e){return nn.makeRotationZ(e),this.applyMatrix4(nn),this}translate(e,t,i){return nn.makeTranslation(e,t,i),this.applyMatrix4(nn),this}scale(e,t,i){return nn.makeScale(e,t,i),this.applyMatrix4(nn),this}lookAt(e){return La.lookAt(e),La.updateMatrix(),this.applyMatrix4(La.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pt(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Li);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Qt.setFromBufferAttribute(s),this.morphTargetsRelative?(Ct.addVectors(this.boundingBox.min,Qt.min),this.boundingBox.expandByPoint(Ct),Ct.addVectors(this.boundingBox.max,Qt.max),this.boundingBox.expandByPoint(Ct)):(this.boundingBox.expandByPoint(Qt.min),this.boundingBox.expandByPoint(Qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const i=this.boundingSphere.center;if(Qt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(Ct.addVectors(Qt.min,Or.min),Qt.expandByPoint(Ct),Ct.addVectors(Qt.max,Or.max),Qt.expandByPoint(Ct)):(Qt.expandByPoint(Or.min),Qt.expandByPoint(Or.max))}Qt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Ct.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Ct));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)Ct.fromBufferAttribute(o,c),l&&(Yi.fromBufferAttribute(e,c),Ct.add(Yi)),r=Math.max(r,i.distanceToSquared(Ct))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new L,l[P]=new L;const c=new L,d=new L,h=new L,f=new Be,g=new Be,p=new Be,_=new L,m=new L;function u(P,b,M){c.fromBufferAttribute(i,P),d.fromBufferAttribute(i,b),h.fromBufferAttribute(i,M),f.fromBufferAttribute(s,P),g.fromBufferAttribute(s,b),p.fromBufferAttribute(s,M),d.sub(c),h.sub(c),g.sub(f),p.sub(f);const R=1/(g.x*p.y-p.x*g.y);isFinite(R)&&(_.copy(d).multiplyScalar(p.y).addScaledVector(h,-g.y).multiplyScalar(R),m.copy(h).multiplyScalar(g.x).addScaledVector(d,-p.x).multiplyScalar(R),o[P].add(_),o[b].add(_),o[M].add(_),l[P].add(m),l[b].add(m),l[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let P=0,b=v.length;P<b;++P){const M=v[P],R=M.start,B=M.count;for(let O=R,X=R+B;O<X;O+=3)u(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const x=new L,y=new L,D=new L,k=new L;function w(P){D.fromBufferAttribute(r,P),k.copy(D);const b=o[P];x.copy(b),x.sub(D.multiplyScalar(D.dot(b))).normalize(),y.crossVectors(k,b);const R=y.dot(l[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,R)}for(let P=0,b=v.length;P<b;++P){const M=v[P],R=M.start,B=M.count;for(let O=R,X=R+B;O<X;O+=3)w(e.getX(O+0)),w(e.getX(O+1)),w(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new an(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,g=i.count;f<g;f++)i.setXYZ(f,0,0,0);const r=new L,s=new L,a=new L,o=new L,l=new L,c=new L,d=new L,h=new L;if(e)for(let f=0,g=e.count;f<g;f+=3){const p=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,p),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(d),l.add(d),c.add(d),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,g=t.count;f<g;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ct.fromBufferAttribute(e,t),Ct.normalize(),e.setXYZ(t,Ct.x,Ct.y,Ct.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,h=o.normalized,f=new c.constructor(l.length*d);let g=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?g=l[_]*o.data.stride+o.offset:g=l[_]*d;for(let u=0;u<d;u++)f[p++]=c[g++]}return new an(f,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new on,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let d=0,h=c.length;d<h;d++){const f=c[d],g=e(f,i);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let h=0,f=c.length;h<f;h++){const g=c[h];d.push(g.toJSON(e.data))}d.length>0&&(r[l]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const d=r[c];this.setAttribute(c,d.clone(t))}const s=e.morphAttributes;for(const c in s){const d=[],h=s[c];for(let f=0,g=h.length;f<g;f++)d.push(h[f].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,d=a.length;c<d;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const rc=new Je,gi=new gu,xs=new is,sc=new L,ys=new L,vs=new L,bs=new L,Ua=new L,Ss=new L,ac=new L,Ms=new L;class vt extends Mt{constructor(e=new on,t=new br){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Ss.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const d=o[l],h=s[l];d!==0&&(Ua.fromBufferAttribute(h,e),a?Ss.addScaledVector(Ua,d):Ss.addScaledVector(Ua.sub(t),d))}t.add(Ss)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xs.copy(i.boundingSphere),xs.applyMatrix4(s),gi.copy(e.ray).recast(e.near),!(xs.containsPoint(gi.origin)===!1&&(gi.intersectSphere(xs,sc)===null||gi.origin.distanceToSquared(sc)>(e.far-e.near)**2))&&(rc.copy(s).invert(),gi.copy(e.ray).applyMatrix4(rc),!(i.boundingBox!==null&&gi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gi)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,f=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){const m=f[p],u=a[m.materialIndex],v=Math.max(m.start,g.start),x=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let y=v,D=x;y<D;y+=3){const k=o.getX(y),w=o.getX(y+1),P=o.getX(y+2);r=Es(this,u,e,i,c,d,h,k,w,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const p=Math.max(0,g.start),_=Math.min(o.count,g.start+g.count);for(let m=p,u=_;m<u;m+=3){const v=o.getX(m),x=o.getX(m+1),y=o.getX(m+2);r=Es(this,a,e,i,c,d,h,v,x,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=f.length;p<_;p++){const m=f[p],u=a[m.materialIndex],v=Math.max(m.start,g.start),x=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let y=v,D=x;y<D;y+=3){const k=y,w=y+1,P=y+2;r=Es(this,u,e,i,c,d,h,k,w,P),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const p=Math.max(0,g.start),_=Math.min(l.count,g.start+g.count);for(let m=p,u=_;m<u;m+=3){const v=m,x=m+1,y=m+2;r=Es(this,a,e,i,c,d,h,v,x,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function wu(n,e,t,i,r,s,a,o){let l;if(e.side===jt?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===di,o),l===null)return null;Ms.copy(o),Ms.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Ms);return c<t.near||c>t.far?null:{distance:c,point:Ms.clone(),object:n}}function Es(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,ys),n.getVertexPosition(l,vs),n.getVertexPosition(c,bs);const d=wu(n,e,t,i,ys,vs,bs,ac);if(d){const h=new L;sn.getBarycoord(ac,ys,vs,bs,h),r&&(d.uv=sn.getInterpolatedAttribute(r,o,l,c,h,new Be)),s&&(d.uv1=sn.getInterpolatedAttribute(s,o,l,c,h,new Be)),a&&(d.normal=sn.getInterpolatedAttribute(a,o,l,c,h,new L),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new L,materialIndex:0};sn.getNormal(ys,vs,bs,f.normal),d.face=f,d.barycoord=h}return d}class Ui extends on{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],d=[],h=[];let f=0,g=0;p("z","y","x",-1,-1,i,t,e,a,s,0),p("z","y","x",1,-1,i,t,-e,a,s,1),p("x","z","y",1,1,e,i,t,r,a,2),p("x","z","y",1,-1,e,i,-t,r,a,3),p("x","y","z",1,-1,e,t,i,r,s,4),p("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new Pt(c,3)),this.setAttribute("normal",new Pt(d,3)),this.setAttribute("uv",new Pt(h,2));function p(_,m,u,v,x,y,D,k,w,P,b){const M=y/w,R=D/P,B=y/2,O=D/2,X=k/2,j=w+1,K=P+1;let Q=0,W=0;const se=new L;for(let he=0;he<K;he++){const we=he*R-O;for(let Ge=0;Ge<j;Ge++){const at=Ge*M-B;se[_]=at*v,se[m]=we*x,se[u]=X,c.push(se.x,se.y,se.z),se[_]=0,se[m]=0,se[u]=k>0?1:-1,d.push(se.x,se.y,se.z),h.push(Ge/w),h.push(1-he/P),Q+=1}}for(let he=0;he<P;he++)for(let we=0;we<w;we++){const Ge=f+we+j*he,at=f+we+j*(he+1),Y=f+(we+1)+j*(he+1),ne=f+(we+1)+j*he;l.push(Ge,at,ne),l.push(at,Y,ne),W+=6}o.addGroup(g,W,b),g+=W,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ui(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Sr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function zt(n){const e={};for(let t=0;t<n.length;t++){const i=Sr(n[t]);for(const r in i)e[r]=i[r]}return e}function Tu(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Td(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const Au={clone:Sr,merge:zt};var Cu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ku=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hi extends Cr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cu,this.fragmentShader=ku,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Sr(e.uniforms),this.uniformsGroups=Tu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Ad extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Hn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ti=new L,oc=new Be,lc=new Be;class Ht extends Ad{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=qs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return qs*2*Math.atan(Math.tan(ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ti.x,ti.y).multiplyScalar(-e/ti.z),ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ti.x,ti.y).multiplyScalar(-e/ti.z)}getViewSize(e,t){return this.getViewBounds(e,oc,lc),t.subVectors(lc,oc)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ma*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ji=-90,Zi=1;class Ru extends Mt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ht(ji,Zi,e,t);r.layers=this.layers,this.add(r);const s=new Ht(ji,Zi,e,t);s.layers=this.layers,this.add(s);const a=new Ht(ji,Zi,e,t);a.layers=this.layers,this.add(a);const o=new Ht(ji,Zi,e,t);o.layers=this.layers,this.add(o);const l=new Ht(ji,Zi,e,t);l.layers=this.layers,this.add(l);const c=new Ht(ji,Zi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Hn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ks)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,d]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,d),e.setRenderTarget(h,f,g),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class Cd extends Ot{constructor(e,t,i,r,s,a,o,l,c,d){e=e!==void 0?e:[],t=t!==void 0?t:_r,super(e,t,i,r,s,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Pu extends Pi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Cd(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:gn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ui(5,5,5),s=new hi({name:"CubemapFromEquirect",uniforms:Sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jt,blending:si});s.uniforms.tEquirect.value=t;const a=new vt(r,s),o=t.minFilter;return t.minFilter===ri&&(t.minFilter=gn),new Ru(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const Na=new L,Du=new L,Iu=new Ne;class vi{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Na.subVectors(i,t).cross(Du.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Na),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Iu.getNormalMatrix(e),r=this.coplanarPoint(Na).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const _i=new is,ws=new L;class ol{constructor(e=new vi,t=new vi,i=new vi,r=new vi,s=new vi,a=new vi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Hn){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],d=r[5],h=r[6],f=r[7],g=r[8],p=r[9],_=r[10],m=r[11],u=r[12],v=r[13],x=r[14],y=r[15];if(i[0].setComponents(l-s,f-c,m-g,y-u).normalize(),i[1].setComponents(l+s,f+c,m+g,y+u).normalize(),i[2].setComponents(l+a,f+d,m+p,y+v).normalize(),i[3].setComponents(l-a,f-d,m-p,y-v).normalize(),i[4].setComponents(l-o,f-h,m-_,y-x).normalize(),t===Hn)i[5].setComponents(l+o,f+h,m+_,y+x).normalize();else if(t===Ks)i[5].setComponents(o,h,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),_i.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),_i.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(_i)}intersectsSprite(e){return _i.center.set(0,0,0),_i.radius=.7071067811865476,_i.applyMatrix4(e.matrixWorld),this.intersectsSphere(_i)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(ws.x=r.normal.x>0?e.max.x:e.min.x,ws.y=r.normal.y>0?e.max.y:e.min.y,ws.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ws)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function kd(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Lu(n){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,d),o.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const d=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,d);else{h.sort((g,p)=>g.start-p.start);let f=0;for(let g=1;g<h.length;g++){const p=h[f],_=h[g];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++f,h[f]=_)}h.length=f+1;for(let g=0,p=h.length;g<p;g++){const _=h[g];n.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}class Vn extends on{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,d=l+1,h=e/o,f=t/l,g=[],p=[],_=[],m=[];for(let u=0;u<d;u++){const v=u*f-a;for(let x=0;x<c;x++){const y=x*h-s;p.push(y,-v,0),_.push(0,0,1),m.push(x/o),m.push(1-u/l)}}for(let u=0;u<l;u++)for(let v=0;v<o;v++){const x=v+c*u,y=v+c*(u+1),D=v+1+c*(u+1),k=v+1+c*u;g.push(x,y,k),g.push(y,D,k)}this.setIndex(g),this.setAttribute("position",new Pt(p,3)),this.setAttribute("normal",new Pt(_,3)),this.setAttribute("uv",new Pt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vn(e.width,e.height,e.widthSegments,e.heightSegments)}}var Uu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nu=`#ifdef USE_ALPHAHASH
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
#endif`,Fu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ou=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gu=`#ifdef USE_AOMAP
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
#endif`,Hu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vu=`#ifdef USE_BATCHING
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
#endif`,Wu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ku=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yu=`#ifdef USE_IRIDESCENCE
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
#endif`,ju=`#ifdef USE_BUMPMAP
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
#endif`,Zu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$u=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ju=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,df=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,uf="gl_FragColor = linearToOutputTexel( gl_FragColor );",ff=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pf=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mf=`#ifdef USE_GRADIENTMAP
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
}`,Ef=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,wf=`LambertMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Af=`uniform bool receiveShadow;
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
#endif`,Cf=`#ifdef USE_ENVMAP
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
#endif`,kf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rf=`varying vec3 vViewPosition;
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
material.specularStrength = specularStrength;`,Df=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,If=`PhysicalMaterial material;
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
#endif`,Lf=`struct PhysicalMaterial {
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
#endif`,Nf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ff=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Of=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Xf=`#if defined( USE_POINTS_UV )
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
#endif`,Kf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,jf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$f=`#ifdef USE_MORPHTARGETS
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
#endif`,Jf=`#ifdef USE_MORPHTARGETS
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
vec3 nonPerturbedNormal = normal;`,ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rp=`#ifdef USE_NORMALMAP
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
#endif`,sp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,lp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,cp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,up=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vp=`float getShadowMask() {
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
}`,bp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sp=`#ifdef USE_SKINNING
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
#endif`,Mp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ep=`#ifdef USE_SKINNING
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
#endif`,wp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ap=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,kp=`#ifdef USE_TRANSMISSION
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
#endif`,Rp=`#ifdef USE_TRANSMISSION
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Np=`uniform sampler2D t2D;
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Op=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`#include <common>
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
}`,Hp=`#if DEPTH_PACKING == 3200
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
}`,Vp=`#define DISTANCE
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
}`,Wp=`#define DISTANCE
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
}`,Xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qp=`uniform float scale;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,jp=`#include <common>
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
}`,Zp=`uniform vec3 diffuse;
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
}`,$p=`#define LAMBERT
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
}`,Jp=`#define LAMBERT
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
}`,Qp=`#define MATCAP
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
}`,am=`#define STANDARD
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
}`,om=`#define TOON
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
}`,dm=`uniform vec3 diffuse;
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
}`,hm=`#include <common>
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
}`,um=`uniform vec3 color;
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
}`,fm=`uniform float rotation;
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
}`,pm=`uniform vec3 diffuse;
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
}`,Oe={alphahash_fragment:Uu,alphahash_pars_fragment:Nu,alphamap_fragment:Fu,alphamap_pars_fragment:Ou,alphatest_fragment:Bu,alphatest_pars_fragment:zu,aomap_fragment:Gu,aomap_pars_fragment:Hu,batching_pars_vertex:Vu,batching_vertex:Wu,begin_vertex:Xu,beginnormal_vertex:Ku,bsdfs:qu,iridescence_fragment:Yu,bumpmap_pars_fragment:ju,clipping_planes_fragment:Zu,clipping_planes_pars_fragment:$u,clipping_planes_pars_vertex:Ju,clipping_planes_vertex:Qu,color_fragment:ef,color_pars_fragment:tf,color_pars_vertex:nf,color_vertex:rf,common:sf,cube_uv_reflection_fragment:af,defaultnormal_vertex:of,displacementmap_pars_vertex:lf,displacementmap_vertex:cf,emissivemap_fragment:df,emissivemap_pars_fragment:hf,colorspace_fragment:uf,colorspace_pars_fragment:ff,envmap_fragment:pf,envmap_common_pars_fragment:mf,envmap_pars_fragment:gf,envmap_pars_vertex:_f,envmap_physical_pars_fragment:Cf,envmap_vertex:xf,fog_vertex:yf,fog_pars_vertex:vf,fog_fragment:bf,fog_pars_fragment:Sf,gradientmap_pars_fragment:Mf,lightmap_pars_fragment:Ef,lights_lambert_fragment:wf,lights_lambert_pars_fragment:Tf,lights_pars_begin:Af,lights_toon_fragment:kf,lights_toon_pars_fragment:Rf,lights_phong_fragment:Pf,lights_phong_pars_fragment:Df,lights_physical_fragment:If,lights_physical_pars_fragment:Lf,lights_fragment_begin:Uf,lights_fragment_maps:Nf,lights_fragment_end:Ff,logdepthbuf_fragment:Of,logdepthbuf_pars_fragment:Bf,logdepthbuf_pars_vertex:zf,logdepthbuf_vertex:Gf,map_fragment:Hf,map_pars_fragment:Vf,map_particle_fragment:Wf,map_particle_pars_fragment:Xf,metalnessmap_fragment:Kf,metalnessmap_pars_fragment:qf,morphinstance_vertex:Yf,morphcolor_vertex:jf,morphnormal_vertex:Zf,morphtarget_pars_vertex:$f,morphtarget_vertex:Jf,normal_fragment_begin:Qf,normal_fragment_maps:ep,normal_pars_fragment:tp,normal_pars_vertex:np,normal_vertex:ip,normalmap_pars_fragment:rp,clearcoat_normal_fragment_begin:sp,clearcoat_normal_fragment_maps:ap,clearcoat_pars_fragment:op,iridescence_pars_fragment:lp,opaque_fragment:cp,packing:dp,premultiplied_alpha_fragment:hp,project_vertex:up,dithering_fragment:fp,dithering_pars_fragment:pp,roughnessmap_fragment:mp,roughnessmap_pars_fragment:gp,shadowmap_pars_fragment:_p,shadowmap_pars_vertex:xp,shadowmap_vertex:yp,shadowmask_pars_fragment:vp,skinbase_vertex:bp,skinning_pars_vertex:Sp,skinning_vertex:Mp,skinnormal_vertex:Ep,specularmap_fragment:wp,specularmap_pars_fragment:Tp,tonemapping_fragment:Ap,tonemapping_pars_fragment:Cp,transmission_fragment:kp,transmission_pars_fragment:Rp,uv_pars_fragment:Pp,uv_pars_vertex:Dp,uv_vertex:Ip,worldpos_vertex:Lp,background_vert:Up,background_frag:Np,backgroundCube_vert:Fp,backgroundCube_frag:Op,cube_vert:Bp,cube_frag:zp,depth_vert:Gp,depth_frag:Hp,distanceRGBA_vert:Vp,distanceRGBA_frag:Wp,equirect_vert:Xp,equirect_frag:Kp,linedashed_vert:qp,linedashed_frag:Yp,meshbasic_vert:jp,meshbasic_frag:Zp,meshlambert_vert:$p,meshlambert_frag:Jp,meshmatcap_vert:Qp,meshmatcap_frag:em,meshnormal_vert:tm,meshnormal_frag:nm,meshphong_vert:im,meshphong_frag:rm,meshphysical_vert:sm,meshphysical_frag:am,meshtoon_vert:om,meshtoon_frag:lm,points_vert:cm,points_frag:dm,shadow_vert:hm,shadow_frag:um,sprite_vert:fm,sprite_frag:pm},ie={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},Sn={basic:{uniforms:zt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:Oe.meshbasic_vert,fragmentShader:Oe.meshbasic_frag},lambert:{uniforms:zt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new ze(0)}}]),vertexShader:Oe.meshlambert_vert,fragmentShader:Oe.meshlambert_frag},phong:{uniforms:zt([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:Oe.meshphong_vert,fragmentShader:Oe.meshphong_frag},standard:{uniforms:zt([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag},toon:{uniforms:zt([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new ze(0)}}]),vertexShader:Oe.meshtoon_vert,fragmentShader:Oe.meshtoon_frag},matcap:{uniforms:zt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:Oe.meshmatcap_vert,fragmentShader:Oe.meshmatcap_frag},points:{uniforms:zt([ie.points,ie.fog]),vertexShader:Oe.points_vert,fragmentShader:Oe.points_frag},dashed:{uniforms:zt([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Oe.linedashed_vert,fragmentShader:Oe.linedashed_frag},depth:{uniforms:zt([ie.common,ie.displacementmap]),vertexShader:Oe.depth_vert,fragmentShader:Oe.depth_frag},normal:{uniforms:zt([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:Oe.meshnormal_vert,fragmentShader:Oe.meshnormal_frag},sprite:{uniforms:zt([ie.sprite,ie.fog]),vertexShader:Oe.sprite_vert,fragmentShader:Oe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Oe.background_vert,fragmentShader:Oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Oe.backgroundCube_vert,fragmentShader:Oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Oe.cube_vert,fragmentShader:Oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Oe.equirect_vert,fragmentShader:Oe.equirect_frag},distanceRGBA:{uniforms:zt([ie.common,ie.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Oe.distanceRGBA_vert,fragmentShader:Oe.distanceRGBA_frag},shadow:{uniforms:zt([ie.lights,ie.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Oe.shadow_vert,fragmentShader:Oe.shadow_frag}};Sn.physical={uniforms:zt([Sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Oe.meshphysical_vert,fragmentShader:Oe.meshphysical_frag};const Ts={r:0,b:0,g:0},xi=new yn,mm=new Je;function gm(n,e,t,i,r,s,a){const o=new ze(0);let l=s===!0?0:1,c,d,h=null,f=0,g=null;function p(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?t:e).get(x)),x}function _(v){let x=!1;const y=p(v);y===null?u(o,l):y&&y.isColor&&(u(y,1),x=!0);const D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(v,x){const y=p(x);y&&(y.isCubeTexture||y.mapping===ia)?(d===void 0&&(d=new vt(new Ui(1,1,1),new hi({name:"BackgroundCubeMaterial",uniforms:Sr(Sn.backgroundCube.uniforms),vertexShader:Sn.backgroundCube.vertexShader,fragmentShader:Sn.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(D,k,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),xi.copy(x.backgroundRotation),xi.x*=-1,xi.y*=-1,xi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(xi.y*=-1,xi.z*=-1),d.material.uniforms.envMap.value=y,d.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(mm.makeRotationFromEuler(xi)),d.material.toneMapped=Ze.getTransfer(y.colorSpace)!==it,(h!==y||f!==y.version||g!==n.toneMapping)&&(d.material.needsUpdate=!0,h=y,f=y.version,g=n.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new vt(new Vn(2,2),new hi({name:"BackgroundMaterial",uniforms:Sr(Sn.background.uniforms),vertexShader:Sn.background.vertexShader,fragmentShader:Sn.background.fragmentShader,side:di,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Ze.getTransfer(y.colorSpace)!==it,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||g!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,g=n.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function u(v,x){v.getRGB(Ts,Td(n)),i.buffers.color.setClear(Ts.r,Ts.g,Ts.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),l=x,u(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,u(o,l)},render:_,addToRenderList:m}}function _m(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(M,R,B,O,X){let j=!1;const K=h(O,B,R);s!==K&&(s=K,c(s.object)),j=g(M,O,B,X),j&&p(M,O,B,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,y(M,R,B,O),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(M){return n.bindVertexArray(M)}function d(M){return n.deleteVertexArray(M)}function h(M,R,B){const O=B.wireframe===!0;let X=i[M.id];X===void 0&&(X={},i[M.id]=X);let j=X[R.id];j===void 0&&(j={},X[R.id]=j);let K=j[O];return K===void 0&&(K=f(l()),j[O]=K),K}function f(M){const R=[],B=[],O=[];for(let X=0;X<t;X++)R[X]=0,B[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:B,attributeDivisors:O,object:M,attributes:{},index:null}}function g(M,R,B,O){const X=s.attributes,j=R.attributes;let K=0;const Q=B.getAttributes();for(const W in Q)if(Q[W].location>=0){const he=X[W];let we=j[W];if(we===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(we=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(we=M.instanceColor)),he===void 0||he.attribute!==we||we&&he.data!==we.data)return!0;K++}return s.attributesNum!==K||s.index!==O}function p(M,R,B,O){const X={},j=R.attributes;let K=0;const Q=B.getAttributes();for(const W in Q)if(Q[W].location>=0){let he=j[W];he===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(he=M.instanceColor));const we={};we.attribute=he,he&&he.data&&(we.data=he.data),X[W]=we,K++}s.attributes=X,s.attributesNum=K,s.index=O}function _(){const M=s.newAttributes;for(let R=0,B=M.length;R<B;R++)M[R]=0}function m(M){u(M,0)}function u(M,R){const B=s.newAttributes,O=s.enabledAttributes,X=s.attributeDivisors;B[M]=1,O[M]===0&&(n.enableVertexAttribArray(M),O[M]=1),X[M]!==R&&(n.vertexAttribDivisor(M,R),X[M]=R)}function v(){const M=s.newAttributes,R=s.enabledAttributes;for(let B=0,O=R.length;B<O;B++)R[B]!==M[B]&&(n.disableVertexAttribArray(B),R[B]=0)}function x(M,R,B,O,X,j,K){K===!0?n.vertexAttribIPointer(M,R,B,X,j):n.vertexAttribPointer(M,R,B,O,X,j)}function y(M,R,B,O){_();const X=O.attributes,j=B.getAttributes(),K=R.defaultAttributeValues;for(const Q in j){const W=j[Q];if(W.location>=0){let se=X[Q];if(se===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(se=M.instanceColor)),se!==void 0){const he=se.normalized,we=se.itemSize,Ge=e.get(se);if(Ge===void 0)continue;const at=Ge.buffer,Y=Ge.type,ne=Ge.bytesPerElement,ve=Y===n.INT||Y===n.UNSIGNED_INT||se.gpuType===el;if(se.isInterleavedBufferAttribute){const ae=se.data,ke=ae.stride,Ie=se.offset;if(ae.isInstancedInterleavedBuffer){for(let He=0;He<W.locationSize;He++)u(W.location+He,ae.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let He=0;He<W.locationSize;He++)m(W.location+He);n.bindBuffer(n.ARRAY_BUFFER,at);for(let He=0;He<W.locationSize;He++)x(W.location+He,we/W.locationSize,Y,he,ke*ne,(Ie+we/W.locationSize*He)*ne,ve)}else{if(se.isInstancedBufferAttribute){for(let ae=0;ae<W.locationSize;ae++)u(W.location+ae,se.meshPerAttribute);M.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ae=0;ae<W.locationSize;ae++)m(W.location+ae);n.bindBuffer(n.ARRAY_BUFFER,at);for(let ae=0;ae<W.locationSize;ae++)x(W.location+ae,we/W.locationSize,Y,he,we*ne,we/W.locationSize*ae*ne,ve)}}else if(K!==void 0){const he=K[Q];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv(W.location,he);break;case 3:n.vertexAttrib3fv(W.location,he);break;case 4:n.vertexAttrib4fv(W.location,he);break;default:n.vertexAttrib1fv(W.location,he)}}}}v()}function D(){P();for(const M in i){const R=i[M];for(const B in R){const O=R[B];for(const X in O)d(O[X].object),delete O[X];delete R[B]}delete i[M]}}function k(M){if(i[M.id]===void 0)return;const R=i[M.id];for(const B in R){const O=R[B];for(const X in O)d(O[X].object),delete O[X];delete R[B]}delete i[M.id]}function w(M){for(const R in i){const B=i[R];if(B[M.id]===void 0)continue;const O=B[M.id];for(const X in O)d(O[X].object),delete O[X];delete B[M.id]}}function P(){b(),a=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:D,releaseStatesOfGeometry:k,releaseStatesOfProgram:w,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function xm(n,e,t){let i;function r(c){i=c}function s(c,d){n.drawArrays(i,c,d),t.update(d,i,1)}function a(c,d,h){h!==0&&(n.drawArraysInstanced(i,c,d,h),t.update(d,i,h))}function o(c,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,d,0,h);let g=0;for(let p=0;p<h;p++)g+=d[p];t.update(g,i,1)}function l(c,d,h,f){if(h===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<c.length;p++)a(c[p],d[p],f[p]);else{g.multiDrawArraysInstancedWEBGL(i,c,0,d,0,f,0,h);let p=0;for(let _=0;_<h;_++)p+=d[_]*f[_];t.update(p,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function ym(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(w){return!(w!==_n&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){const P=w===ns&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Kn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Tn&&!P)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=p>0,k=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:g,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:v,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:D,maxSamples:k}}function vm(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new vi,o=new Ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const g=h.length!==0||f||i!==0||r;return r=f,i=h.length,g},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=d(h,f,0)},this.setState=function(h,f,g){const p=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,u=n.get(h);if(!r||p===null||p.length===0||s&&!m)s?d(null):c();else{const v=s?0:i,x=v*4;let y=u.clippingState||null;l.value=y,y=d(p,f,x,g);for(let D=0;D!==x;++D)y[D]=t[D];u.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,f,g,p){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=l.value,p!==!0||m===null){const u=g+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<u)&&(m=new Float32Array(u));for(let x=0,y=g;x!==_;++x,y+=4)a.copy(h[x]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function bm(n){let e=new WeakMap;function t(a,o){return o===mo?a.mapping=_r:o===go&&(a.mapping=xr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===mo||o===go)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Pu(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Rd extends Ad{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ar=4,cc=[.125,.215,.35,.446,.526,.582],Ei=20,Fa=new Rd,dc=new ze;let Oa=null,Ba=0,za=0,Ga=!1;const bi=(1+Math.sqrt(5))/2,$i=1/bi,hc=[new L(-bi,$i,0),new L(bi,$i,0),new L(-$i,0,bi),new L($i,0,bi),new L(0,bi,-$i),new L(0,bi,$i),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class uc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Oa=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Oa,Ba,za),this._renderer.xr.enabled=Ga,e.scissorTest=!1,As(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===_r||e.mapping===xr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Oa=this._renderer.getRenderTarget(),Ba=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Ga=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:gn,minFilter:gn,generateMipmaps:!1,type:ns,format:_n,colorSpace:Tr,depthBuffer:!1},r=fc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=fc(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Sm(s)),this._blurMaterial=Mm(s,e,t)}return r}_compileMaterial(e){const t=new vt(this._lodPlanes[0],e);this._renderer.compile(t,Fa)}_sceneToCubeUV(e,t,i,r){const o=new Ht(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(dc),d.toneMapping=ai,d.autoClear=!1;const g=new br({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),p=new vt(new Ui,g);let _=!1;const m=e.background;m?m.isColor&&(g.color.copy(m),e.background=null,_=!0):(g.color.copy(dc),_=!0);for(let u=0;u<6;u++){const v=u%3;v===0?(o.up.set(0,l[u],0),o.lookAt(c[u],0,0)):v===1?(o.up.set(0,0,l[u]),o.lookAt(0,c[u],0)):(o.up.set(0,l[u],0),o.lookAt(0,0,c[u]));const x=this._cubeSize;As(r,v*x,u>2?x:0,x,x),d.setRenderTarget(r),_&&d.render(p,o),d.render(e,o)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===_r||e.mapping===xr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=mc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=pc());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new vt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;As(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Fa)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=hc[(r-s-1)%hc.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new vt(this._lodPlanes[r],c),f=c.uniforms,g=this._sizeLods[i]-1,p=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*Ei-1),_=s/p,m=isFinite(s)?1+Math.floor(d*_):Ei;m>Ei&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);const u=[];let v=0;for(let w=0;w<Ei;++w){const P=w/_,b=Math.exp(-P*P/2);u.push(b),w===0?v+=b:w<m&&(v+=2*b)}for(let w=0;w<u.length;w++)u[w]=u[w]/v;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=u,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=p,f.mipInt.value=x-i;const y=this._sizeLods[r],D=3*y*(r>x-ar?r-x+ar:0),k=4*(this._cubeSize-y);As(t,D,k,3*y,2*y),l.setRenderTarget(t),l.render(h,Fa)}}function Sm(n){const e=[],t=[],i=[];let r=n;const s=n-ar+1+cc.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>n-ar?l=cc[a-n+ar-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),d=-c,h=1+c,f=[d,d,h,d,h,h,d,d,h,h,d,h],g=6,p=6,_=3,m=2,u=1,v=new Float32Array(_*p*g),x=new Float32Array(m*p*g),y=new Float32Array(u*p*g);for(let k=0;k<g;k++){const w=k%3*2/3-1,P=k>2?0:-1,b=[w,P,0,w+2/3,P,0,w+2/3,P+1,0,w,P,0,w+2/3,P+1,0,w,P+1,0];v.set(b,_*p*k),x.set(f,m*p*k);const M=[k,k,k,k,k,k];y.set(M,u*p*k)}const D=new on;D.setAttribute("position",new an(v,_)),D.setAttribute("uv",new an(x,m)),D.setAttribute("faceIndex",new an(y,u)),e.push(D),r>ar&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function fc(n,e,t){const i=new Pi(n,e,t);return i.texture.mapping=ia,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function As(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Mm(n,e,t){const i=new Float32Array(Ei),r=new L(0,1,0);return new hi({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ll(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function pc(){return new hi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ll(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function mc(){return new hi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ll(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function ll(){return`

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
	`}function Em(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===mo||l===go,d=l===_r||l===xr;if(c||d){let h=e.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new uc(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const g=o.image;return c&&g&&g.height>0||d&&g&&r(g)?(t===null&&(t=new uc(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let d=0;d<c;d++)o[d]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function wm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Yr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Tm(n,e,t,i){const r={},s=new WeakMap;function a(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const p in f.attributes)e.remove(f.attributes[p]);for(const p in f.morphAttributes){const _=f.morphAttributes[p];for(let m=0,u=_.length;m<u;m++)e.remove(_[m])}f.removeEventListener("dispose",a),delete r[f.id];const g=s.get(f);g&&(e.remove(g),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const p in f)e.update(f[p],n.ARRAY_BUFFER);const g=h.morphAttributes;for(const p in g){const _=g[p];for(let m=0,u=_.length;m<u;m++)e.update(_[m],n.ARRAY_BUFFER)}}function c(h){const f=[],g=h.index,p=h.attributes.position;let _=0;if(g!==null){const v=g.array;_=g.version;for(let x=0,y=v.length;x<y;x+=3){const D=v[x+0],k=v[x+1],w=v[x+2];f.push(D,k,k,w,w,D)}}else if(p!==void 0){const v=p.array;_=p.version;for(let x=0,y=v.length/3-1;x<y;x+=3){const D=x+0,k=x+1,w=x+2;f.push(D,k,k,w,w,D)}}else return;const m=new(yd(f)?wd:Ed)(f,1);m.version=_;const u=s.get(h);u&&e.remove(u),s.set(h,m)}function d(h){const f=s.get(h);if(f){const g=h.index;g!==null&&f.version<g.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:d}}function Am(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,g){n.drawElements(i,g,s,f*a),t.update(g,i,1)}function c(f,g,p){p!==0&&(n.drawElementsInstanced(i,g,s,f*a,p),t.update(g,i,p))}function d(f,g,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,s,f,0,p);let m=0;for(let u=0;u<p;u++)m+=g[u];t.update(m,i,1)}function h(f,g,p,_){if(p===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<f.length;u++)c(f[u]/a,g[u],_[u]);else{m.multiDrawElementsInstancedWEBGL(i,g,0,s,f,0,_,0,p);let u=0;for(let v=0;v<p;v++)u+=g[v]*_[v];t.update(u,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Cm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function km(n,e,t){const i=new WeakMap,r=new st;function s(a,o,l){const c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let M=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",M)};var g=M;f!==void 0&&f.texture.dispose();const p=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let y=0;p===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let D=o.attributes.position.count*y,k=1;D>e.maxTextureSize&&(k=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);const w=new Float32Array(D*k*4*h),P=new bd(w,D,k,h);P.type=Tn,P.needsUpdate=!0;const b=y*4;for(let R=0;R<h;R++){const B=u[R],O=v[R],X=x[R],j=D*k*4*R;for(let K=0;K<B.count;K++){const Q=K*b;p===!0&&(r.fromBufferAttribute(B,K),w[j+Q+0]=r.x,w[j+Q+1]=r.y,w[j+Q+2]=r.z,w[j+Q+3]=0),_===!0&&(r.fromBufferAttribute(O,K),w[j+Q+4]=r.x,w[j+Q+5]=r.y,w[j+Q+6]=r.z,w[j+Q+7]=0),m===!0&&(r.fromBufferAttribute(X,K),w[j+Q+8]=r.x,w[j+Q+9]=r.y,w[j+Q+10]=r.z,w[j+Q+11]=X.itemSize===4?r.w:1)}}f={count:h,texture:P,size:new Be(D,k)},i.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let m=0;m<c.length;m++)p+=c[m];const _=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",_),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function Rm(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,d=l.geometry,h=e.get(l,d);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}class Pd extends Ot{constructor(e,t,i,r,s,a,o,l,c,d=cr){if(d!==cr&&d!==vr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===cr&&(i=Ri),i===void 0&&d===vr&&(i=yr),super(null,r,s,a,o,l,d,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Zt,this.minFilter=l!==void 0?l:Zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Dd=new Ot,gc=new Pd(1,1),Id=new bd,Ld=new pu,Ud=new Cd,_c=[],xc=[],yc=new Float32Array(16),vc=new Float32Array(9),bc=new Float32Array(4);function kr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=_c[r];if(s===void 0&&(s=new Float32Array(r),_c[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Tt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function At(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function sa(n,e){let t=xc[e];t===void 0&&(t=new Int32Array(e),xc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Pm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Dm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2fv(this.addr,e),At(t,e)}}function Im(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Tt(t,e))return;n.uniform3fv(this.addr,e),At(t,e)}}function Lm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4fv(this.addr,e),At(t,e)}}function Um(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,i))return;bc.set(i),n.uniformMatrix2fv(this.addr,!1,bc),At(t,i)}}function Nm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,i))return;vc.set(i),n.uniformMatrix3fv(this.addr,!1,vc),At(t,i)}}function Fm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Tt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),At(t,e)}else{if(Tt(t,i))return;yc.set(i),n.uniformMatrix4fv(this.addr,!1,yc),At(t,i)}}function Om(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Bm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2iv(this.addr,e),At(t,e)}}function zm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;n.uniform3iv(this.addr,e),At(t,e)}}function Gm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4iv(this.addr,e),At(t,e)}}function Hm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Vm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Tt(t,e))return;n.uniform2uiv(this.addr,e),At(t,e)}}function Wm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Tt(t,e))return;n.uniform3uiv(this.addr,e),At(t,e)}}function Xm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Tt(t,e))return;n.uniform4uiv(this.addr,e),At(t,e)}}function Km(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(gc.compareFunction=xd,s=gc):s=Dd,t.setTexture2D(e||s,r)}function qm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Ld,r)}function Ym(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Ud,r)}function jm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Id,r)}function Zm(n){switch(n){case 5126:return Pm;case 35664:return Dm;case 35665:return Im;case 35666:return Lm;case 35674:return Um;case 35675:return Nm;case 35676:return Fm;case 5124:case 35670:return Om;case 35667:case 35671:return Bm;case 35668:case 35672:return zm;case 35669:case 35673:return Gm;case 5125:return Hm;case 36294:return Vm;case 36295:return Wm;case 36296:return Xm;case 35678:case 36198:case 36298:case 36306:case 35682:return Km;case 35679:case 36299:case 36307:return qm;case 35680:case 36300:case 36308:case 36293:return Ym;case 36289:case 36303:case 36311:case 36292:return jm}}function $m(n,e){n.uniform1fv(this.addr,e)}function Jm(n,e){const t=kr(e,this.size,2);n.uniform2fv(this.addr,t)}function Qm(n,e){const t=kr(e,this.size,3);n.uniform3fv(this.addr,t)}function eg(n,e){const t=kr(e,this.size,4);n.uniform4fv(this.addr,t)}function tg(n,e){const t=kr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function ng(n,e){const t=kr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function ig(n,e){const t=kr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function rg(n,e){n.uniform1iv(this.addr,e)}function sg(n,e){n.uniform2iv(this.addr,e)}function ag(n,e){n.uniform3iv(this.addr,e)}function og(n,e){n.uniform4iv(this.addr,e)}function lg(n,e){n.uniform1uiv(this.addr,e)}function cg(n,e){n.uniform2uiv(this.addr,e)}function dg(n,e){n.uniform3uiv(this.addr,e)}function hg(n,e){n.uniform4uiv(this.addr,e)}function ug(n,e,t){const i=this.cache,r=e.length,s=sa(t,r);Tt(i,s)||(n.uniform1iv(this.addr,s),At(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Dd,s[a])}function fg(n,e,t){const i=this.cache,r=e.length,s=sa(t,r);Tt(i,s)||(n.uniform1iv(this.addr,s),At(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Ld,s[a])}function pg(n,e,t){const i=this.cache,r=e.length,s=sa(t,r);Tt(i,s)||(n.uniform1iv(this.addr,s),At(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Ud,s[a])}function mg(n,e,t){const i=this.cache,r=e.length,s=sa(t,r);Tt(i,s)||(n.uniform1iv(this.addr,s),At(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Id,s[a])}function gg(n){switch(n){case 5126:return $m;case 35664:return Jm;case 35665:return Qm;case 35666:return eg;case 35674:return tg;case 35675:return ng;case 35676:return ig;case 5124:case 35670:return rg;case 35667:case 35671:return sg;case 35668:case 35672:return ag;case 35669:case 35673:return og;case 5125:return lg;case 36294:return cg;case 36295:return dg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return fg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return mg}}class _g{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Zm(t.type)}}class xg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gg(t.type)}}class yg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Ha=/(\w+)(\])?(\[|\.)?/g;function Sc(n,e){n.seq.push(e),n.map[e.id]=e}function vg(n,e,t){const i=n.name,r=i.length;for(Ha.lastIndex=0;;){const s=Ha.exec(i),a=Ha.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Sc(t,c===void 0?new _g(o,n,e):new xg(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new yg(o),Sc(t,h)),t=h}}}class Hs{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);vg(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Mc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const bg=37297;let Sg=0;function Mg(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Ec=new Ne;function Eg(n){Ze._getMatrix(Ec,Ze.workingColorSpace,n);const e=`mat3( ${Ec.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case ra:return[e,"LinearTransferOETF"];case it:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function wc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Mg(n.getShaderSource(e),a)}else return r}function wg(n,e){const t=Eg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Tg(n,e){let t;switch(e){case Gh:t="Linear";break;case Hh:t="Reinhard";break;case Vh:t="Cineon";break;case Wh:t="ACESFilmic";break;case Kh:t="AgX";break;case qh:t="Neutral";break;case Xh:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Cs=new L;function Ag(){Ze.getLuminanceCoefficients(Cs);const n=Cs.x.toFixed(4),e=Cs.y.toFixed(4),t=Cs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function kg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Rg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function jr(n){return n!==""}function Tc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Ac(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xo(n){return n.replace(Pg,Ig)}const Dg=new Map;function Ig(n,e){let t=Oe[e];if(t===void 0){const i=Dg.get(e);if(i!==void 0)t=Oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Xo(t)}const Lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cc(n){return n.replace(Lg,Ug)}function Ug(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function kc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Ng(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Jo?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===vh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Gn&&(e="SHADOWMAP_TYPE_VSM"),e}function Fg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case _r:case xr:e="ENVMAP_TYPE_CUBE";break;case ia:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Og(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case xr:e="ENVMAP_MODE_REFRACTION";break}return e}function Bg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Qo:e="ENVMAP_BLENDING_MULTIPLY";break;case Bh:e="ENVMAP_BLENDING_MIX";break;case zh:e="ENVMAP_BLENDING_ADD";break}return e}function zg(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Gg(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=Ng(t),c=Fg(t),d=Og(t),h=Bg(t),f=zg(t),g=Cg(t),p=kg(s),_=r.createProgram();let m,u,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(jr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(jr).join(`
`),u.length>0&&(u+=`
`)):(m=[kc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),u=[kc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?Oe.tonemapping_pars_fragment:"",t.toneMapping!==ai?Tg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Oe.colorspace_pars_fragment,wg("linearToOutputTexel",t.outputColorSpace),Ag(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jr).join(`
`)),a=Xo(a),a=Tc(a,t),a=Ac(a,t),o=Xo(o),o=Tc(o,t),o=Ac(o,t),a=Cc(a),o=Cc(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const x=v+m+a,y=v+u+o,D=Mc(r,r.VERTEX_SHADER,x),k=Mc(r,r.FRAGMENT_SHADER,y);r.attachShader(_,D),r.attachShader(_,k),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function w(R){if(n.debug.checkShaderErrors){const B=r.getProgramInfoLog(_).trim(),O=r.getShaderInfoLog(D).trim(),X=r.getShaderInfoLog(k).trim();let j=!0,K=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,D,k);else{const Q=wc(r,D,"vertex"),W=wc(r,k,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+B+`
`+Q+`
`+W)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(O===""||X==="")&&(K=!1);K&&(R.diagnostics={runnable:j,programLog:B,vertexShader:{log:O,prefix:m},fragmentShader:{log:X,prefix:u}})}r.deleteShader(D),r.deleteShader(k),P=new Hs(r,_),b=Rg(r,_)}let P;this.getUniforms=function(){return P===void 0&&w(this),P};let b;this.getAttributes=function(){return b===void 0&&w(this),b};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(_,bg)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Sg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=D,this.fragmentShader=k,this}let Hg=0;class Vg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Wg(e),t.set(e,i)),i}}class Wg{constructor(e){this.id=Hg++,this.code=e,this.usedTimes=0}}function Xg(n,e,t,i,r,s,a){const o=new Sd,l=new Vg,c=new Set,d=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let g=r.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,R,B,O){const X=B.fog,j=O.geometry,K=b.isMeshStandardMaterial?B.environment:null,Q=(b.isMeshStandardMaterial?t:e).get(b.envMap||K),W=Q&&Q.mapping===ia?Q.image.height:null,se=p[b.type];b.precision!==null&&(g=r.getMaxPrecision(b.precision),g!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",g,"instead."));const he=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,we=he!==void 0?he.length:0;let Ge=0;j.morphAttributes.position!==void 0&&(Ge=1),j.morphAttributes.normal!==void 0&&(Ge=2),j.morphAttributes.color!==void 0&&(Ge=3);let at,Y,ne,ve;if(se){const nt=Sn[se];at=nt.vertexShader,Y=nt.fragmentShader}else at=b.vertexShader,Y=b.fragmentShader,l.update(b),ne=l.getVertexShaderID(b),ve=l.getFragmentShaderID(b);const ae=n.getRenderTarget(),ke=n.state.buffers.depth.getReversed(),Ie=O.isInstancedMesh===!0,He=O.isBatchedMesh===!0,mt=!!b.map,qe=!!b.matcap,yt=!!Q,F=!!b.aoMap,en=!!b.lightMap,We=!!b.bumpMap,Xe=!!b.normalMap,Ae=!!b.displacementMap,dt=!!b.emissiveMap,Te=!!b.metalnessMap,A=!!b.roughnessMap,S=b.anisotropy>0,z=b.clearcoat>0,Z=b.dispersion>0,J=b.iridescence>0,q=b.sheen>0,Se=b.transmission>0,oe=S&&!!b.anisotropyMap,ue=z&&!!b.clearcoatMap,Ye=z&&!!b.clearcoatNormalMap,ee=z&&!!b.clearcoatRoughnessMap,fe=J&&!!b.iridescenceMap,Ce=J&&!!b.iridescenceThicknessMap,Re=q&&!!b.sheenColorMap,pe=q&&!!b.sheenRoughnessMap,Ke=!!b.specularMap,Fe=!!b.specularColorMap,ot=!!b.specularIntensityMap,I=Se&&!!b.transmissionMap,re=Se&&!!b.thicknessMap,V=!!b.gradientMap,$=!!b.alphaMap,de=b.alphaTest>0,le=!!b.alphaHash,Le=!!b.extensions;let xt=ai;b.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(xt=n.toneMapping);const Dt={shaderID:se,shaderType:b.type,shaderName:b.name,vertexShader:at,fragmentShader:Y,defines:b.defines,customVertexShaderID:ne,customFragmentShaderID:ve,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:g,batching:He,batchingColor:He&&O._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&O.instanceColor!==null,instancingMorph:Ie&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Tr,alphaToCoverage:!!b.alphaToCoverage,map:mt,matcap:qe,envMap:yt,envMapMode:yt&&Q.mapping,envMapCubeUVHeight:W,aoMap:F,lightMap:en,bumpMap:We,normalMap:Xe,displacementMap:f&&Ae,emissiveMap:dt,normalMapObjectSpace:Xe&&b.normalMapType===$h,normalMapTangentSpace:Xe&&b.normalMapType===_d,metalnessMap:Te,roughnessMap:A,anisotropy:S,anisotropyMap:oe,clearcoat:z,clearcoatMap:ue,clearcoatNormalMap:Ye,clearcoatRoughnessMap:ee,dispersion:Z,iridescence:J,iridescenceMap:fe,iridescenceThicknessMap:Ce,sheen:q,sheenColorMap:Re,sheenRoughnessMap:pe,specularMap:Ke,specularColorMap:Fe,specularIntensityMap:ot,transmission:Se,transmissionMap:I,thicknessMap:re,gradientMap:V,opaque:b.transparent===!1&&b.blending===lr&&b.alphaToCoverage===!1,alphaMap:$,alphaTest:de,alphaHash:le,combine:b.combine,mapUv:mt&&_(b.map.channel),aoMapUv:F&&_(b.aoMap.channel),lightMapUv:en&&_(b.lightMap.channel),bumpMapUv:We&&_(b.bumpMap.channel),normalMapUv:Xe&&_(b.normalMap.channel),displacementMapUv:Ae&&_(b.displacementMap.channel),emissiveMapUv:dt&&_(b.emissiveMap.channel),metalnessMapUv:Te&&_(b.metalnessMap.channel),roughnessMapUv:A&&_(b.roughnessMap.channel),anisotropyMapUv:oe&&_(b.anisotropyMap.channel),clearcoatMapUv:ue&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:Ye&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:pe&&_(b.sheenRoughnessMap.channel),specularMapUv:Ke&&_(b.specularMap.channel),specularColorMapUv:Fe&&_(b.specularColorMap.channel),specularIntensityMapUv:ot&&_(b.specularIntensityMap.channel),transmissionMapUv:I&&_(b.transmissionMap.channel),thicknessMapUv:re&&_(b.thicknessMap.channel),alphaMapUv:$&&_(b.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(Xe||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!j.attributes.uv&&(mt||$),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ke,skinning:O.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Ge,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:xt,decodeVideoTexture:mt&&b.map.isVideoTexture===!0&&Ze.getTransfer(b.map.colorSpace)===it,decodeVideoTextureEmissive:dt&&b.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(b.emissiveMap.colorSpace)===it,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===mn,flipSided:b.side===jt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Le&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&b.extensions.multiDraw===!0||He)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Dt.vertexUv1s=c.has(1),Dt.vertexUv2s=c.has(2),Dt.vertexUv3s=c.has(3),c.clear(),Dt}function u(b){const M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)M.push(R),M.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(v(M,b),x(M,b),M.push(n.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function v(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function x(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){const M=p[b.type];let R;if(M){const B=Sn[M];R=Au.clone(B.uniforms)}else R=b.uniforms;return R}function D(b,M){let R;for(let B=0,O=d.length;B<O;B++){const X=d[B];if(X.cacheKey===M){R=X,++R.usedTimes;break}}return R===void 0&&(R=new Gg(n,M,b,s),d.push(R)),R}function k(b){if(--b.usedTimes===0){const M=d.indexOf(b);d[M]=d[d.length-1],d.pop(),b.destroy()}}function w(b){l.remove(b)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:y,acquireProgram:D,releaseProgram:k,releaseShaderCache:w,programs:d,dispose:P}}function Kg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function qg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Rc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Pc(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h,f,g,p,_,m){let u=n[e];return u===void 0?(u={id:h.id,object:h,geometry:f,material:g,groupOrder:p,renderOrder:h.renderOrder,z:_,group:m},n[e]=u):(u.id=h.id,u.object=h,u.geometry=f,u.material=g,u.groupOrder=p,u.renderOrder=h.renderOrder,u.z=_,u.group=m),e++,u}function o(h,f,g,p,_,m){const u=a(h,f,g,p,_,m);g.transmission>0?i.push(u):g.transparent===!0?r.push(u):t.push(u)}function l(h,f,g,p,_,m){const u=a(h,f,g,p,_,m);g.transmission>0?i.unshift(u):g.transparent===!0?r.unshift(u):t.unshift(u)}function c(h,f){t.length>1&&t.sort(h||qg),i.length>1&&i.sort(f||Rc),r.length>1&&r.sort(f||Rc)}function d(){for(let h=e,f=n.length;h<f;h++){const g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:d,sort:c}}function Yg(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Pc,n.set(i,[a])):r>=s.length?(a=new Pc,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function jg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new ze};break;case"SpotLight":t={position:new L,direction:new L,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new L,halfWidth:new L,halfHeight:new L};break}return n[e.id]=t,t}}}function Zg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let $g=0;function Jg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Qg(n){const e=new jg,t=Zg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new L);const r=new L,s=new Je,a=new Je;function o(c){let d=0,h=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let g=0,p=0,_=0,m=0,u=0,v=0,x=0,y=0,D=0,k=0,w=0;c.sort(Jg);for(let b=0,M=c.length;b<M;b++){const R=c[b],B=R.color,O=R.intensity,X=R.distance,j=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)d+=B.r*O,h+=B.g*O,f+=B.b*O;else if(R.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(R.sh.coefficients[K],O);w++}else if(R.isDirectionalLight){const K=e.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Q=R.shadow,W=t.get(R);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,i.directionalShadow[g]=W,i.directionalShadowMap[g]=j,i.directionalShadowMatrix[g]=R.shadow.matrix,v++}i.directional[g]=K,g++}else if(R.isSpotLight){const K=e.get(R);K.position.setFromMatrixPosition(R.matrixWorld),K.color.copy(B).multiplyScalar(O),K.distance=X,K.coneCos=Math.cos(R.angle),K.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),K.decay=R.decay,i.spot[_]=K;const Q=R.shadow;if(R.map&&(i.spotLightMap[D]=R.map,D++,Q.updateMatrices(R),R.castShadow&&k++),i.spotLightMatrix[_]=Q.matrix,R.castShadow){const W=t.get(R);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,i.spotShadow[_]=W,i.spotShadowMap[_]=j,y++}_++}else if(R.isRectAreaLight){const K=e.get(R);K.color.copy(B).multiplyScalar(O),K.halfWidth.set(R.width*.5,0,0),K.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=K,m++}else if(R.isPointLight){const K=e.get(R);if(K.color.copy(R.color).multiplyScalar(R.intensity),K.distance=R.distance,K.decay=R.decay,R.castShadow){const Q=R.shadow,W=t.get(R);W.shadowIntensity=Q.intensity,W.shadowBias=Q.bias,W.shadowNormalBias=Q.normalBias,W.shadowRadius=Q.radius,W.shadowMapSize=Q.mapSize,W.shadowCameraNear=Q.camera.near,W.shadowCameraFar=Q.camera.far,i.pointShadow[p]=W,i.pointShadowMap[p]=j,i.pointShadowMatrix[p]=R.shadow.matrix,x++}i.point[p]=K,p++}else if(R.isHemisphereLight){const K=e.get(R);K.skyColor.copy(R.color).multiplyScalar(O),K.groundColor.copy(R.groundColor).multiplyScalar(O),i.hemi[u]=K,u++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ie.LTC_FLOAT_1,i.rectAreaLTC2=ie.LTC_FLOAT_2):(i.rectAreaLTC1=ie.LTC_HALF_1,i.rectAreaLTC2=ie.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=f;const P=i.hash;(P.directionalLength!==g||P.pointLength!==p||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==u||P.numDirectionalShadows!==v||P.numPointShadows!==x||P.numSpotShadows!==y||P.numSpotMaps!==D||P.numLightProbes!==w)&&(i.directional.length=g,i.spot.length=_,i.rectArea.length=m,i.point.length=p,i.hemi.length=u,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+D-k,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=k,i.numLightProbes=w,P.directionalLength=g,P.pointLength=p,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=u,P.numDirectionalShadows=v,P.numPointShadows=x,P.numSpotShadows=y,P.numSpotMaps=D,P.numLightProbes=w,i.version=$g++)}function l(c,d){let h=0,f=0,g=0,p=0,_=0;const m=d.matrixWorldInverse;for(let u=0,v=c.length;u<v;u++){const x=c[u];if(x.isDirectionalLight){const y=i.directional[h];y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),h++}else if(x.isSpotLight){const y=i.spot[g];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),g++}else if(x.isRectAreaLight){const y=i.rectArea[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(x.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(x.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:i}}function Dc(n){const e=new Qg(n),t=[],i=[];function r(d){c.camera=d,t.length=0,i.length=0}function s(d){t.push(d)}function a(d){i.push(d)}function o(){e.setup(t)}function l(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function e_(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Dc(n),e.set(r,[o])):s>=a.length?(o=new Dc(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class t_ extends Cr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class n_ extends Cr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const i_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r_=`uniform sampler2D shadow_pass;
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
}`;function s_(n,e,t){let i=new ol;const r=new Be,s=new Be,a=new st,o=new t_({depthPacking:Zh}),l=new n_,c={},d=t.maxTextureSize,h={[di]:jt,[jt]:di,[mn]:mn},f=new hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:i_,fragmentShader:r_}),g=f.clone();g.defines.HORIZONTAL_PASS=1;const p=new on;p.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new vt(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jo;let u=this.type;this.render=function(k,w,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||k.length===0)return;const b=n.getRenderTarget(),M=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),B=n.state;B.setBlending(si),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const O=u!==Gn&&this.type===Gn,X=u===Gn&&this.type!==Gn;for(let j=0,K=k.length;j<K;j++){const Q=k[j],W=Q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);const se=W.getFrameExtents();if(r.multiply(se),s.copy(W.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/se.x),r.x=s.x*se.x,W.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/se.y),r.y=s.y*se.y,W.mapSize.y=s.y)),W.map===null||O===!0||X===!0){const we=this.type!==Gn?{minFilter:Zt,magFilter:Zt}:{};W.map!==null&&W.map.dispose(),W.map=new Pi(r.x,r.y,we),W.map.texture.name=Q.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const he=W.getViewportCount();for(let we=0;we<he;we++){const Ge=W.getViewport(we);a.set(s.x*Ge.x,s.y*Ge.y,s.x*Ge.z,s.y*Ge.w),B.viewport(a),W.updateMatrices(Q,we),i=W.getFrustum(),y(w,P,W.camera,Q,this.type)}W.isPointLightShadow!==!0&&this.type===Gn&&v(W,P),W.needsUpdate=!1}u=this.type,m.needsUpdate=!1,n.setRenderTarget(b,M,R)};function v(k,w){const P=e.update(_);f.defines.VSM_SAMPLES!==k.blurSamples&&(f.defines.VSM_SAMPLES=k.blurSamples,g.defines.VSM_SAMPLES=k.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),k.mapPass===null&&(k.mapPass=new Pi(r.x,r.y)),f.uniforms.shadow_pass.value=k.map.texture,f.uniforms.resolution.value=k.mapSize,f.uniforms.radius.value=k.radius,n.setRenderTarget(k.mapPass),n.clear(),n.renderBufferDirect(w,null,P,f,_,null),g.uniforms.shadow_pass.value=k.mapPass.texture,g.uniforms.resolution.value=k.mapSize,g.uniforms.radius.value=k.radius,n.setRenderTarget(k.map),n.clear(),n.renderBufferDirect(w,null,P,g,_,null)}function x(k,w,P,b){let M=null;const R=P.isPointLight===!0?k.customDistanceMaterial:k.customDepthMaterial;if(R!==void 0)M=R;else if(M=P.isPointLight===!0?l:o,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){const B=M.uuid,O=w.uuid;let X=c[B];X===void 0&&(X={},c[B]=X);let j=X[O];j===void 0&&(j=M.clone(),X[O]=j,w.addEventListener("dispose",D)),M=j}if(M.visible=w.visible,M.wireframe=w.wireframe,b===Gn?M.side=w.shadowSide!==null?w.shadowSide:w.side:M.side=w.shadowSide!==null?w.shadowSide:h[w.side],M.alphaMap=w.alphaMap,M.alphaTest=w.alphaTest,M.map=w.map,M.clipShadows=w.clipShadows,M.clippingPlanes=w.clippingPlanes,M.clipIntersection=w.clipIntersection,M.displacementMap=w.displacementMap,M.displacementScale=w.displacementScale,M.displacementBias=w.displacementBias,M.wireframeLinewidth=w.wireframeLinewidth,M.linewidth=w.linewidth,P.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const B=n.properties.get(M);B.light=P}return M}function y(k,w,P,b,M){if(k.visible===!1)return;if(k.layers.test(w.layers)&&(k.isMesh||k.isLine||k.isPoints)&&(k.castShadow||k.receiveShadow&&M===Gn)&&(!k.frustumCulled||i.intersectsObject(k))){k.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,k.matrixWorld);const O=e.update(k),X=k.material;if(Array.isArray(X)){const j=O.groups;for(let K=0,Q=j.length;K<Q;K++){const W=j[K],se=X[W.materialIndex];if(se&&se.visible){const he=x(k,se,b,M);k.onBeforeShadow(n,k,w,P,O,he,W),n.renderBufferDirect(P,null,O,he,k,W),k.onAfterShadow(n,k,w,P,O,he,W)}}}else if(X.visible){const j=x(k,X,b,M);k.onBeforeShadow(n,k,w,P,O,j,null),n.renderBufferDirect(P,null,O,j,k,null),k.onAfterShadow(n,k,w,P,O,j,null)}}const B=k.children;for(let O=0,X=B.length;O<X;O++)y(B[O],w,P,b,M)}function D(k){k.target.removeEventListener("dispose",D);for(const P in c){const b=c[P],M=k.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}const a_={[oo]:lo,[co]:fo,[ho]:po,[gr]:uo,[lo]:oo,[fo]:co,[po]:ho,[uo]:gr};function o_(n,e){function t(){let I=!1;const re=new st;let V=null;const $=new st(0,0,0,0);return{setMask:function(de){V!==de&&!I&&(n.colorMask(de,de,de,de),V=de)},setLocked:function(de){I=de},setClear:function(de,le,Le,xt,Dt){Dt===!0&&(de*=xt,le*=xt,Le*=xt),re.set(de,le,Le,xt),$.equals(re)===!1&&(n.clearColor(de,le,Le,xt),$.copy(re))},reset:function(){I=!1,V=null,$.set(-1,0,0,0)}}}function i(){let I=!1,re=!1,V=null,$=null,de=null;return{setReversed:function(le){if(re!==le){const Le=e.get("EXT_clip_control");re?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);const xt=de;de=null,this.setClear(xt)}re=le},getReversed:function(){return re},setTest:function(le){le?ae(n.DEPTH_TEST):ke(n.DEPTH_TEST)},setMask:function(le){V!==le&&!I&&(n.depthMask(le),V=le)},setFunc:function(le){if(re&&(le=a_[le]),$!==le){switch(le){case oo:n.depthFunc(n.NEVER);break;case lo:n.depthFunc(n.ALWAYS);break;case co:n.depthFunc(n.LESS);break;case gr:n.depthFunc(n.LEQUAL);break;case ho:n.depthFunc(n.EQUAL);break;case uo:n.depthFunc(n.GEQUAL);break;case fo:n.depthFunc(n.GREATER);break;case po:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}$=le}},setLocked:function(le){I=le},setClear:function(le){de!==le&&(re&&(le=1-le),n.clearDepth(le),de=le)},reset:function(){I=!1,V=null,$=null,de=null,re=!1}}}function r(){let I=!1,re=null,V=null,$=null,de=null,le=null,Le=null,xt=null,Dt=null;return{setTest:function(nt){I||(nt?ae(n.STENCIL_TEST):ke(n.STENCIL_TEST))},setMask:function(nt){re!==nt&&!I&&(n.stencilMask(nt),re=nt)},setFunc:function(nt,ln,Dn){(V!==nt||$!==ln||de!==Dn)&&(n.stencilFunc(nt,ln,Dn),V=nt,$=ln,de=Dn)},setOp:function(nt,ln,Dn){(le!==nt||Le!==ln||xt!==Dn)&&(n.stencilOp(nt,ln,Dn),le=nt,Le=ln,xt=Dn)},setLocked:function(nt){I=nt},setClear:function(nt){Dt!==nt&&(n.clearStencil(nt),Dt=nt)},reset:function(){I=!1,re=null,V=null,$=null,de=null,le=null,Le=null,xt=null,Dt=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let d={},h={},f=new WeakMap,g=[],p=null,_=!1,m=null,u=null,v=null,x=null,y=null,D=null,k=null,w=new ze(0,0,0),P=0,b=!1,M=null,R=null,B=null,O=null,X=null;const j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,Q=0;const W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(W)[1]),K=Q>=1):W.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),K=Q>=2);let se=null,he={};const we=n.getParameter(n.SCISSOR_BOX),Ge=n.getParameter(n.VIEWPORT),at=new st().fromArray(we),Y=new st().fromArray(Ge);function ne(I,re,V,$){const de=new Uint8Array(4),le=n.createTexture();n.bindTexture(I,le),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<V;Le++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,$,0,n.RGBA,n.UNSIGNED_BYTE,de):n.texImage2D(re+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,de);return le}const ve={};ve[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),ve[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),ve[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(n.DEPTH_TEST),a.setFunc(gr),We(!1),Xe(Ol),ae(n.CULL_FACE),F(si);function ae(I){d[I]!==!0&&(n.enable(I),d[I]=!0)}function ke(I){d[I]!==!1&&(n.disable(I),d[I]=!1)}function Ie(I,re){return h[I]!==re?(n.bindFramebuffer(I,re),h[I]=re,I===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=re),I===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=re),!0):!1}function He(I,re){let V=g,$=!1;if(I){V=f.get(re),V===void 0&&(V=[],f.set(re,V));const de=I.textures;if(V.length!==de.length||V[0]!==n.COLOR_ATTACHMENT0){for(let le=0,Le=de.length;le<Le;le++)V[le]=n.COLOR_ATTACHMENT0+le;V.length=de.length,$=!0}}else V[0]!==n.BACK&&(V[0]=n.BACK,$=!0);$&&n.drawBuffers(V)}function mt(I){return p!==I?(n.useProgram(I),p=I,!0):!1}const qe={[Mi]:n.FUNC_ADD,[Sh]:n.FUNC_SUBTRACT,[Mh]:n.FUNC_REVERSE_SUBTRACT};qe[Eh]=n.MIN,qe[wh]=n.MAX;const yt={[Th]:n.ZERO,[Ah]:n.ONE,[Ch]:n.SRC_COLOR,[so]:n.SRC_ALPHA,[Lh]:n.SRC_ALPHA_SATURATE,[Dh]:n.DST_COLOR,[Rh]:n.DST_ALPHA,[kh]:n.ONE_MINUS_SRC_COLOR,[ao]:n.ONE_MINUS_SRC_ALPHA,[Ih]:n.ONE_MINUS_DST_COLOR,[Ph]:n.ONE_MINUS_DST_ALPHA,[Uh]:n.CONSTANT_COLOR,[Nh]:n.ONE_MINUS_CONSTANT_COLOR,[Fh]:n.CONSTANT_ALPHA,[Oh]:n.ONE_MINUS_CONSTANT_ALPHA};function F(I,re,V,$,de,le,Le,xt,Dt,nt){if(I===si){_===!0&&(ke(n.BLEND),_=!1);return}if(_===!1&&(ae(n.BLEND),_=!0),I!==bh){if(I!==m||nt!==b){if((u!==Mi||y!==Mi)&&(n.blendEquation(n.FUNC_ADD),u=Mi,y=Mi),nt)switch(I){case lr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ws:n.blendFunc(n.ONE,n.ONE);break;case Bl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case lr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ws:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Bl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}v=null,x=null,D=null,k=null,w.set(0,0,0),P=0,m=I,b=nt}return}de=de||re,le=le||V,Le=Le||$,(re!==u||de!==y)&&(n.blendEquationSeparate(qe[re],qe[de]),u=re,y=de),(V!==v||$!==x||le!==D||Le!==k)&&(n.blendFuncSeparate(yt[V],yt[$],yt[le],yt[Le]),v=V,x=$,D=le,k=Le),(xt.equals(w)===!1||Dt!==P)&&(n.blendColor(xt.r,xt.g,xt.b,Dt),w.copy(xt),P=Dt),m=I,b=!1}function en(I,re){I.side===mn?ke(n.CULL_FACE):ae(n.CULL_FACE);let V=I.side===jt;re&&(V=!V),We(V),I.blending===lr&&I.transparent===!1?F(si):F(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);const $=I.stencilWrite;o.setTest($),$&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),dt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):ke(n.SAMPLE_ALPHA_TO_COVERAGE)}function We(I){M!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),M=I)}function Xe(I){I!==xh?(ae(n.CULL_FACE),I!==R&&(I===Ol?n.cullFace(n.BACK):I===yh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ke(n.CULL_FACE),R=I}function Ae(I){I!==B&&(K&&n.lineWidth(I),B=I)}function dt(I,re,V){I?(ae(n.POLYGON_OFFSET_FILL),(O!==re||X!==V)&&(n.polygonOffset(re,V),O=re,X=V)):ke(n.POLYGON_OFFSET_FILL)}function Te(I){I?ae(n.SCISSOR_TEST):ke(n.SCISSOR_TEST)}function A(I){I===void 0&&(I=n.TEXTURE0+j-1),se!==I&&(n.activeTexture(I),se=I)}function S(I,re,V){V===void 0&&(se===null?V=n.TEXTURE0+j-1:V=se);let $=he[V];$===void 0&&($={type:void 0,texture:void 0},he[V]=$),($.type!==I||$.texture!==re)&&(se!==V&&(n.activeTexture(V),se=V),n.bindTexture(I,re||ve[I]),$.type=I,$.texture=re)}function z(){const I=he[se];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Z(){try{n.compressedTexImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{n.compressedTexImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function q(){try{n.texSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Se(){try{n.texSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function oe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ue(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ye(){try{n.texStorage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ee(){try{n.texStorage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function fe(){try{n.texImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ce(){try{n.texImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Re(I){at.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),at.copy(I))}function pe(I){Y.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),Y.copy(I))}function Ke(I,re){let V=c.get(re);V===void 0&&(V=new WeakMap,c.set(re,V));let $=V.get(I);$===void 0&&($=n.getUniformBlockIndex(re,I.name),V.set(I,$))}function Fe(I,re){const $=c.get(re).get(I);l.get(re)!==$&&(n.uniformBlockBinding(re,$,I.__bindingPointIndex),l.set(re,$))}function ot(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},se=null,he={},h={},f=new WeakMap,g=[],p=null,_=!1,m=null,u=null,v=null,x=null,y=null,D=null,k=null,w=new ze(0,0,0),P=0,b=!1,M=null,R=null,B=null,O=null,X=null,at.set(0,0,n.canvas.width,n.canvas.height),Y.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ae,disable:ke,bindFramebuffer:Ie,drawBuffers:He,useProgram:mt,setBlending:F,setMaterial:en,setFlipSided:We,setCullFace:Xe,setLineWidth:Ae,setPolygonOffset:dt,setScissorTest:Te,activeTexture:A,bindTexture:S,unbindTexture:z,compressedTexImage2D:Z,compressedTexImage3D:J,texImage2D:fe,texImage3D:Ce,updateUBOMapping:Ke,uniformBlockBinding:Fe,texStorage2D:Ye,texStorage3D:ee,texSubImage2D:q,texSubImage3D:Se,compressedTexSubImage2D:oe,compressedTexSubImage3D:ue,scissor:Re,viewport:pe,reset:ot}}function Ic(n,e,t,i){const r=l_(i);switch(t){case hd:return n*e;case fd:return n*e;case pd:return n*e*2;case il:return n*e/r.components*r.byteLength;case rl:return n*e/r.components*r.byteLength;case md:return n*e*2/r.components*r.byteLength;case sl:return n*e*2/r.components*r.byteLength;case ud:return n*e*3/r.components*r.byteLength;case _n:return n*e*4/r.components*r.byteLength;case al:return n*e*4/r.components*r.byteLength;case Fs:case Os:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bs:case zs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yo:case bo:return Math.max(n,16)*Math.max(e,8)/4;case xo:case vo:return Math.max(n,8)*Math.max(e,8)/2;case So:case Mo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Eo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case To:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Co:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ko:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Po:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Do:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Io:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Uo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case No:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Fo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Oo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Gs:case Bo:case zo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case gd:case Go:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ho:case Vo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function l_(n){switch(n){case Kn:case ld:return{byteLength:1,components:1};case es:case cd:case ns:return{byteLength:2,components:1};case tl:case nl:return{byteLength:2,components:4};case Ri:case el:case Tn:return{byteLength:4,components:1};case dd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function c_(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Be,d=new WeakMap;let h;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(A,S){return g?new OffscreenCanvas(A,S):Ys("canvas")}function _(A,S,z){let Z=1;const J=Te(A);if((J.width>z||J.height>z)&&(Z=z/Math.max(J.width,J.height)),Z<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const q=Math.floor(Z*J.width),Se=Math.floor(Z*J.height);h===void 0&&(h=p(q,Se));const oe=S?p(q,Se):h;return oe.width=q,oe.height=Se,oe.getContext("2d").drawImage(A,0,0,q,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+q+"x"+Se+")."),oe}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),A;return A}function m(A){return A.generateMipmaps}function u(A){n.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(A,S,z,Z,J=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let q=S;if(S===n.RED&&(z===n.FLOAT&&(q=n.R32F),z===n.HALF_FLOAT&&(q=n.R16F),z===n.UNSIGNED_BYTE&&(q=n.R8)),S===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(q=n.R8UI),z===n.UNSIGNED_SHORT&&(q=n.R16UI),z===n.UNSIGNED_INT&&(q=n.R32UI),z===n.BYTE&&(q=n.R8I),z===n.SHORT&&(q=n.R16I),z===n.INT&&(q=n.R32I)),S===n.RG&&(z===n.FLOAT&&(q=n.RG32F),z===n.HALF_FLOAT&&(q=n.RG16F),z===n.UNSIGNED_BYTE&&(q=n.RG8)),S===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(q=n.RG8UI),z===n.UNSIGNED_SHORT&&(q=n.RG16UI),z===n.UNSIGNED_INT&&(q=n.RG32UI),z===n.BYTE&&(q=n.RG8I),z===n.SHORT&&(q=n.RG16I),z===n.INT&&(q=n.RG32I)),S===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(q=n.RGB8UI),z===n.UNSIGNED_SHORT&&(q=n.RGB16UI),z===n.UNSIGNED_INT&&(q=n.RGB32UI),z===n.BYTE&&(q=n.RGB8I),z===n.SHORT&&(q=n.RGB16I),z===n.INT&&(q=n.RGB32I)),S===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(q=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(q=n.RGBA16UI),z===n.UNSIGNED_INT&&(q=n.RGBA32UI),z===n.BYTE&&(q=n.RGBA8I),z===n.SHORT&&(q=n.RGBA16I),z===n.INT&&(q=n.RGBA32I)),S===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(q=n.RGB9_E5),S===n.RGBA){const Se=J?ra:Ze.getTransfer(Z);z===n.FLOAT&&(q=n.RGBA32F),z===n.HALF_FLOAT&&(q=n.RGBA16F),z===n.UNSIGNED_BYTE&&(q=Se===it?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(q=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(q=n.RGB5_A1)}return(q===n.R16F||q===n.R32F||q===n.RG16F||q===n.RG32F||q===n.RGBA16F||q===n.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function y(A,S){let z;return A?S===null||S===Ri||S===yr?z=n.DEPTH24_STENCIL8:S===Tn?z=n.DEPTH32F_STENCIL8:S===es&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ri||S===yr?z=n.DEPTH_COMPONENT24:S===Tn?z=n.DEPTH_COMPONENT32F:S===es&&(z=n.DEPTH_COMPONENT16),z}function D(A,S){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Zt&&A.minFilter!==gn?Math.log2(Math.max(S.width,S.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?S.mipmaps.length:1}function k(A){const S=A.target;S.removeEventListener("dispose",k),P(S),S.isVideoTexture&&d.delete(S)}function w(A){const S=A.target;S.removeEventListener("dispose",w),M(S)}function P(A){const S=i.get(A);if(S.__webglInit===void 0)return;const z=A.source,Z=f.get(z);if(Z){const J=Z[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&b(A),Object.keys(Z).length===0&&f.delete(z)}i.remove(A)}function b(A){const S=i.get(A);n.deleteTexture(S.__webglTexture);const z=A.source,Z=f.get(z);delete Z[S.__cacheKey],a.memory.textures--}function M(A){const S=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let J=0;J<S.__webglFramebuffer[Z].length;J++)n.deleteFramebuffer(S.__webglFramebuffer[Z][J]);else n.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)n.deleteFramebuffer(S.__webglFramebuffer[Z]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const z=A.textures;for(let Z=0,J=z.length;Z<J;Z++){const q=i.get(z[Z]);q.__webglTexture&&(n.deleteTexture(q.__webglTexture),a.memory.textures--),i.remove(z[Z])}i.remove(A)}let R=0;function B(){R=0}function O(){const A=R;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),R+=1,A}function X(A){const S=[];return S.push(A.wrapS),S.push(A.wrapT),S.push(A.wrapR||0),S.push(A.magFilter),S.push(A.minFilter),S.push(A.anisotropy),S.push(A.internalFormat),S.push(A.format),S.push(A.type),S.push(A.generateMipmaps),S.push(A.premultiplyAlpha),S.push(A.flipY),S.push(A.unpackAlignment),S.push(A.colorSpace),S.join()}function j(A,S){const z=i.get(A);if(A.isVideoTexture&&Ae(A),A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){const Z=A.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(z,A,S);return}}t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+S)}function K(A,S){const z=i.get(A);if(A.version>0&&z.__version!==A.version){Y(z,A,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+S)}function Q(A,S){const z=i.get(A);if(A.version>0&&z.__version!==A.version){Y(z,A,S);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+S)}function W(A,S){const z=i.get(A);if(A.version>0&&z.__version!==A.version){ne(z,A,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+S)}const se={[Xs]:n.REPEAT,[Ai]:n.CLAMP_TO_EDGE,[_o]:n.MIRRORED_REPEAT},he={[Zt]:n.NEAREST,[Yh]:n.NEAREST_MIPMAP_NEAREST,[qr]:n.NEAREST_MIPMAP_LINEAR,[gn]:n.LINEAR,[pa]:n.LINEAR_MIPMAP_NEAREST,[ri]:n.LINEAR_MIPMAP_LINEAR},we={[Jh]:n.NEVER,[ru]:n.ALWAYS,[Qh]:n.LESS,[xd]:n.LEQUAL,[eu]:n.EQUAL,[iu]:n.GEQUAL,[tu]:n.GREATER,[nu]:n.NOTEQUAL};function Ge(A,S){if(S.type===Tn&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===gn||S.magFilter===pa||S.magFilter===qr||S.magFilter===ri||S.minFilter===gn||S.minFilter===pa||S.minFilter===qr||S.minFilter===ri)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,se[S.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,se[S.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,se[S.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,he[S.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,he[S.minFilter]),S.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,we[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Zt||S.minFilter!==qr&&S.minFilter!==ri||S.type===Tn&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function at(A,S){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,S.addEventListener("dispose",k));const Z=S.source;let J=f.get(Z);J===void 0&&(J={},f.set(Z,J));const q=X(S);if(q!==A.__cacheKey){J[q]===void 0&&(J[q]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,z=!0),J[q].usedTimes++;const Se=J[A.__cacheKey];Se!==void 0&&(J[A.__cacheKey].usedTimes--,Se.usedTimes===0&&b(S)),A.__cacheKey=q,A.__webglTexture=J[q].texture}return z}function Y(A,S,z){let Z=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=n.TEXTURE_3D);const J=at(A,S),q=S.source;t.bindTexture(Z,A.__webglTexture,n.TEXTURE0+z);const Se=i.get(q);if(q.version!==Se.__version||J===!0){t.activeTexture(n.TEXTURE0+z);const oe=Ze.getPrimaries(Ze.workingColorSpace),ue=S.colorSpace===ii?null:Ze.getPrimaries(S.colorSpace),Ye=S.colorSpace===ii||oe===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ye);let ee=_(S.image,!1,r.maxTextureSize);ee=dt(S,ee);const fe=s.convert(S.format,S.colorSpace),Ce=s.convert(S.type);let Re=x(S.internalFormat,fe,Ce,S.colorSpace,S.isVideoTexture);Ge(Z,S);let pe;const Ke=S.mipmaps,Fe=S.isVideoTexture!==!0,ot=Se.__version===void 0||J===!0,I=q.dataReady,re=D(S,ee);if(S.isDepthTexture)Re=y(S.format===vr,S.type),ot&&(Fe?t.texStorage2D(n.TEXTURE_2D,1,Re,ee.width,ee.height):t.texImage2D(n.TEXTURE_2D,0,Re,ee.width,ee.height,0,fe,Ce,null));else if(S.isDataTexture)if(Ke.length>0){Fe&&ot&&t.texStorage2D(n.TEXTURE_2D,re,Re,Ke[0].width,Ke[0].height);for(let V=0,$=Ke.length;V<$;V++)pe=Ke[V],Fe?I&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,pe.width,pe.height,fe,Ce,pe.data):t.texImage2D(n.TEXTURE_2D,V,Re,pe.width,pe.height,0,fe,Ce,pe.data);S.generateMipmaps=!1}else Fe?(ot&&t.texStorage2D(n.TEXTURE_2D,re,Re,ee.width,ee.height),I&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ee.width,ee.height,fe,Ce,ee.data)):t.texImage2D(n.TEXTURE_2D,0,Re,ee.width,ee.height,0,fe,Ce,ee.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Fe&&ot&&t.texStorage3D(n.TEXTURE_2D_ARRAY,re,Re,Ke[0].width,Ke[0].height,ee.depth);for(let V=0,$=Ke.length;V<$;V++)if(pe=Ke[V],S.format!==_n)if(fe!==null)if(Fe){if(I)if(S.layerUpdates.size>0){const de=Ic(pe.width,pe.height,S.format,S.type);for(const le of S.layerUpdates){const Le=pe.data.subarray(le*de/pe.data.BYTES_PER_ELEMENT,(le+1)*de/pe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,le,pe.width,pe.height,1,fe,Le)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,pe.width,pe.height,ee.depth,fe,pe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,V,Re,pe.width,pe.height,ee.depth,0,pe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Fe?I&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,V,0,0,0,pe.width,pe.height,ee.depth,fe,Ce,pe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,V,Re,pe.width,pe.height,ee.depth,0,fe,Ce,pe.data)}else{Fe&&ot&&t.texStorage2D(n.TEXTURE_2D,re,Re,Ke[0].width,Ke[0].height);for(let V=0,$=Ke.length;V<$;V++)pe=Ke[V],S.format!==_n?fe!==null?Fe?I&&t.compressedTexSubImage2D(n.TEXTURE_2D,V,0,0,pe.width,pe.height,fe,pe.data):t.compressedTexImage2D(n.TEXTURE_2D,V,Re,pe.width,pe.height,0,pe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Fe?I&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,pe.width,pe.height,fe,Ce,pe.data):t.texImage2D(n.TEXTURE_2D,V,Re,pe.width,pe.height,0,fe,Ce,pe.data)}else if(S.isDataArrayTexture)if(Fe){if(ot&&t.texStorage3D(n.TEXTURE_2D_ARRAY,re,Re,ee.width,ee.height,ee.depth),I)if(S.layerUpdates.size>0){const V=Ic(ee.width,ee.height,S.format,S.type);for(const $ of S.layerUpdates){const de=ee.data.subarray($*V/ee.data.BYTES_PER_ELEMENT,($+1)*V/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,ee.width,ee.height,1,fe,Ce,de)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,fe,Ce,ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,ee.width,ee.height,ee.depth,0,fe,Ce,ee.data);else if(S.isData3DTexture)Fe?(ot&&t.texStorage3D(n.TEXTURE_3D,re,Re,ee.width,ee.height,ee.depth),I&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,fe,Ce,ee.data)):t.texImage3D(n.TEXTURE_3D,0,Re,ee.width,ee.height,ee.depth,0,fe,Ce,ee.data);else if(S.isFramebufferTexture){if(ot)if(Fe)t.texStorage2D(n.TEXTURE_2D,re,Re,ee.width,ee.height);else{let V=ee.width,$=ee.height;for(let de=0;de<re;de++)t.texImage2D(n.TEXTURE_2D,de,Re,V,$,0,fe,Ce,null),V>>=1,$>>=1}}else if(Ke.length>0){if(Fe&&ot){const V=Te(Ke[0]);t.texStorage2D(n.TEXTURE_2D,re,Re,V.width,V.height)}for(let V=0,$=Ke.length;V<$;V++)pe=Ke[V],Fe?I&&t.texSubImage2D(n.TEXTURE_2D,V,0,0,fe,Ce,pe):t.texImage2D(n.TEXTURE_2D,V,Re,fe,Ce,pe);S.generateMipmaps=!1}else if(Fe){if(ot){const V=Te(ee);t.texStorage2D(n.TEXTURE_2D,re,Re,V.width,V.height)}I&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,Ce,ee)}else t.texImage2D(n.TEXTURE_2D,0,Re,fe,Ce,ee);m(S)&&u(Z),Se.__version=q.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ne(A,S,z){if(S.image.length!==6)return;const Z=at(A,S),J=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+z);const q=i.get(J);if(J.version!==q.__version||Z===!0){t.activeTexture(n.TEXTURE0+z);const Se=Ze.getPrimaries(Ze.workingColorSpace),oe=S.colorSpace===ii?null:Ze.getPrimaries(S.colorSpace),ue=S.colorSpace===ii||Se===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const Ye=S.isCompressedTexture||S.image[0].isCompressedTexture,ee=S.image[0]&&S.image[0].isDataTexture,fe=[];for(let $=0;$<6;$++)!Ye&&!ee?fe[$]=_(S.image[$],!0,r.maxCubemapSize):fe[$]=ee?S.image[$].image:S.image[$],fe[$]=dt(S,fe[$]);const Ce=fe[0],Re=s.convert(S.format,S.colorSpace),pe=s.convert(S.type),Ke=x(S.internalFormat,Re,pe,S.colorSpace),Fe=S.isVideoTexture!==!0,ot=q.__version===void 0||Z===!0,I=J.dataReady;let re=D(S,Ce);Ge(n.TEXTURE_CUBE_MAP,S);let V;if(Ye){Fe&&ot&&t.texStorage2D(n.TEXTURE_CUBE_MAP,re,Ke,Ce.width,Ce.height);for(let $=0;$<6;$++){V=fe[$].mipmaps;for(let de=0;de<V.length;de++){const le=V[de];S.format!==_n?Re!==null?Fe?I&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,de,0,0,le.width,le.height,Re,le.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,de,Ke,le.width,le.height,0,le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Fe?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,de,0,0,le.width,le.height,Re,pe,le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,de,Ke,le.width,le.height,0,Re,pe,le.data)}}}else{if(V=S.mipmaps,Fe&&ot){V.length>0&&re++;const $=Te(fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,re,Ke,$.width,$.height)}for(let $=0;$<6;$++)if(ee){Fe?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,fe[$].width,fe[$].height,Re,pe,fe[$].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ke,fe[$].width,fe[$].height,0,Re,pe,fe[$].data);for(let de=0;de<V.length;de++){const Le=V[de].image[$].image;Fe?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,de+1,0,0,Le.width,Le.height,Re,pe,Le.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,de+1,Ke,Le.width,Le.height,0,Re,pe,Le.data)}}else{Fe?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Re,pe,fe[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ke,Re,pe,fe[$]);for(let de=0;de<V.length;de++){const le=V[de];Fe?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,de+1,0,0,Re,pe,le.image[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,de+1,Ke,Re,pe,le.image[$])}}}m(S)&&u(n.TEXTURE_CUBE_MAP),q.__version=J.version,S.onUpdate&&S.onUpdate(S)}A.__version=S.version}function ve(A,S,z,Z,J,q){const Se=s.convert(z.format,z.colorSpace),oe=s.convert(z.type),ue=x(z.internalFormat,Se,oe,z.colorSpace),Ye=i.get(S),ee=i.get(z);if(ee.__renderTarget=S,!Ye.__hasExternalTextures){const fe=Math.max(1,S.width>>q),Ce=Math.max(1,S.height>>q);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?t.texImage3D(J,q,ue,fe,Ce,S.depth,0,Se,oe,null):t.texImage2D(J,q,ue,fe,Ce,0,Se,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),Xe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,J,ee.__webglTexture,0,We(S)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,J,ee.__webglTexture,q),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(A,S,z){if(n.bindRenderbuffer(n.RENDERBUFFER,A),S.depthBuffer){const Z=S.depthTexture,J=Z&&Z.isDepthTexture?Z.type:null,q=y(S.stencilBuffer,J),Se=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=We(S);Xe(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,q,S.width,S.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,q,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,q,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Se,n.RENDERBUFFER,A)}else{const Z=S.textures;for(let J=0;J<Z.length;J++){const q=Z[J],Se=s.convert(q.format,q.colorSpace),oe=s.convert(q.type),ue=x(q.internalFormat,Se,oe,q.colorSpace),Ye=We(S);z&&Xe(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ye,ue,S.width,S.height):Xe(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ye,ue,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ue,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ke(A,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=i.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),j(S.depthTexture,0);const J=Z.__webglTexture,q=We(S);if(S.depthTexture.format===cr)Xe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(S.depthTexture.format===vr)Xe(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,q):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ie(A){const S=i.get(A),z=A.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==A.depthTexture){const Z=A.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){const J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",J)};Z.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=Z}if(A.depthTexture&&!S.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");ke(S.__webglFramebuffer,A)}else if(z){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=n.createRenderbuffer(),ae(S.__webglDepthbuffer[Z],A,!1);else{const J=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,q),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,q)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ae(S.__webglDepthbuffer,A,!1);else{const Z=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,Z,n.RENDERBUFFER,J)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function He(A,S,z){const Z=i.get(A);S!==void 0&&ve(Z.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Ie(A)}function mt(A){const S=A.texture,z=i.get(A),Z=i.get(S);A.addEventListener("dispose",w);const J=A.textures,q=A.isWebGLCubeRenderTarget===!0,Se=J.length>1;if(Se||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=S.version,a.memory.textures++),q){z.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer[oe]=[];for(let ue=0;ue<S.mipmaps.length;ue++)z.__webglFramebuffer[oe][ue]=n.createFramebuffer()}else z.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){z.__webglFramebuffer=[];for(let oe=0;oe<S.mipmaps.length;oe++)z.__webglFramebuffer[oe]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Se)for(let oe=0,ue=J.length;oe<ue;oe++){const Ye=i.get(J[oe]);Ye.__webglTexture===void 0&&(Ye.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&Xe(A)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let oe=0;oe<J.length;oe++){const ue=J[oe];z.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[oe]);const Ye=s.convert(ue.format,ue.colorSpace),ee=s.convert(ue.type),fe=x(ue.internalFormat,Ye,ee,ue.colorSpace,A.isXRRenderTarget===!0),Ce=We(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ce,fe,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,z.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(z.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(q){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Ge(n.TEXTURE_CUBE_MAP,S);for(let oe=0;oe<6;oe++)if(S.mipmaps&&S.mipmaps.length>0)for(let ue=0;ue<S.mipmaps.length;ue++)ve(z.__webglFramebuffer[oe][ue],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ue);else ve(z.__webglFramebuffer[oe],A,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);m(S)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Se){for(let oe=0,ue=J.length;oe<ue;oe++){const Ye=J[oe],ee=i.get(Ye);t.bindTexture(n.TEXTURE_2D,ee.__webglTexture),Ge(n.TEXTURE_2D,Ye),ve(z.__webglFramebuffer,A,Ye,n.COLOR_ATTACHMENT0+oe,n.TEXTURE_2D,0),m(Ye)&&u(n.TEXTURE_2D)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(oe=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,Z.__webglTexture),Ge(oe,S),S.mipmaps&&S.mipmaps.length>0)for(let ue=0;ue<S.mipmaps.length;ue++)ve(z.__webglFramebuffer[ue],A,S,n.COLOR_ATTACHMENT0,oe,ue);else ve(z.__webglFramebuffer,A,S,n.COLOR_ATTACHMENT0,oe,0);m(S)&&u(oe),t.unbindTexture()}A.depthBuffer&&Ie(A)}function qe(A){const S=A.textures;for(let z=0,Z=S.length;z<Z;z++){const J=S[z];if(m(J)){const q=v(A),Se=i.get(J).__webglTexture;t.bindTexture(q,Se),u(q),t.unbindTexture()}}}const yt=[],F=[];function en(A){if(A.samples>0){if(Xe(A)===!1){const S=A.textures,z=A.width,Z=A.height;let J=n.COLOR_BUFFER_BIT;const q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Se=i.get(A),oe=S.length>1;if(oe)for(let ue=0;ue<S.length;ue++)t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let ue=0;ue<S.length;ue++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Se.__webglColorRenderbuffer[ue]);const Ye=i.get(S[ue]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Ye,0)}n.blitFramebuffer(0,0,z,Z,0,0,z,Z,J,n.NEAREST),l===!0&&(yt.length=0,F.length=0,yt.push(n.COLOR_ATTACHMENT0+ue),A.depthBuffer&&A.resolveDepthBuffer===!1&&(yt.push(q),F.push(q),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,F)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,yt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let ue=0;ue<S.length;ue++){t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,Se.__webglColorRenderbuffer[ue]);const Ye=i.get(S[ue]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Se.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.TEXTURE_2D,Ye,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const S=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function We(A){return Math.min(r.maxSamples,A.samples)}function Xe(A){const S=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ae(A){const S=a.render.frame;d.get(A)!==S&&(d.set(A,S),A.update())}function dt(A,S){const z=A.colorSpace,Z=A.format,J=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==Tr&&z!==ii&&(Ze.getTransfer(z)===it?(Z!==_n||J!==Kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),S}function Te(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=B,this.setTexture2D=j,this.setTexture2DArray=K,this.setTexture3D=Q,this.setTextureCube=W,this.rebindTextures=He,this.setupRenderTarget=mt,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=en,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Xe}function d_(n,e){function t(i,r=ii){let s;const a=Ze.getTransfer(r);if(i===Kn)return n.UNSIGNED_BYTE;if(i===tl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===dd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ld)return n.BYTE;if(i===cd)return n.SHORT;if(i===es)return n.UNSIGNED_SHORT;if(i===el)return n.INT;if(i===Ri)return n.UNSIGNED_INT;if(i===Tn)return n.FLOAT;if(i===ns)return n.HALF_FLOAT;if(i===hd)return n.ALPHA;if(i===ud)return n.RGB;if(i===_n)return n.RGBA;if(i===fd)return n.LUMINANCE;if(i===pd)return n.LUMINANCE_ALPHA;if(i===cr)return n.DEPTH_COMPONENT;if(i===vr)return n.DEPTH_STENCIL;if(i===il)return n.RED;if(i===rl)return n.RED_INTEGER;if(i===md)return n.RG;if(i===sl)return n.RG_INTEGER;if(i===al)return n.RGBA_INTEGER;if(i===Fs||i===Os||i===Bs||i===zs)if(a===it)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Fs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Os)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Bs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===zs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Fs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Os)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Bs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===zs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xo||i===yo||i===vo||i===bo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===xo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===yo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===vo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===bo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===So||i===Mo||i===Eo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===So||i===Mo)return a===it?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Eo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===wo||i===To||i===Ao||i===Co||i===ko||i===Ro||i===Po||i===Do||i===Io||i===Lo||i===Uo||i===No||i===Fo||i===Oo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===wo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===To)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ao)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Co)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ko)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ro)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Po)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Do)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Io)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===No)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Oo)return a===it?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gs||i===Bo||i===zo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Gs)return a===it?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===gd||i===Go||i===Ho||i===Vo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Gs)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Go)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ho)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===yr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class h_ extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Cn extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const u_={type:"move"};class Va{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Cn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Cn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Cn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),u=this._getHandJoint(c,_);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const d=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=d.position.distanceTo(h.position),g=.02,p=.005;c.inputState.pinching&&f>g+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=g-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(u_)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Cn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const f_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p_=`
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

}`;class m_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new Ot,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new hi({vertexShader:f_,fragmentShader:p_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new vt(new Vn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class g_ extends Ar{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,d=null,h=null,f=null,g=null,p=null;const _=new m_,m=t.getContextAttributes();let u=null,v=null;const x=[],y=[],D=new Be;let k=null;const w=new Ht;w.viewport=new st;const P=new Ht;P.viewport=new st;const b=[w,P],M=new h_;let R=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let ne=x[Y];return ne===void 0&&(ne=new Va,x[Y]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(Y){let ne=x[Y];return ne===void 0&&(ne=new Va,x[Y]=ne),ne.getGripSpace()},this.getHand=function(Y){let ne=x[Y];return ne===void 0&&(ne=new Va,x[Y]=ne),ne.getHandSpace()};function O(Y){const ne=y.indexOf(Y.inputSource);if(ne===-1)return;const ve=x[ne];ve!==void 0&&(ve.update(Y.inputSource,Y.frame,c||a),ve.dispatchEvent({type:Y.type,data:Y.inputSource}))}function X(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",j);for(let Y=0;Y<x.length;Y++){const ne=y[Y];ne!==null&&(y[Y]=null,x[Y].disconnect(ne))}R=null,B=null,_.reset(),e.setRenderTarget(u),g=null,f=null,h=null,r=null,v=null,at.stop(),i.isPresenting=!1,e.setPixelRatio(k),e.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return h},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(u=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",X),r.addEventListener("inputsourceschange",j),m.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(D),r.renderState.layers===void 0){const ne={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),v=new Pi(g.framebufferWidth,g.framebufferHeight,{format:_n,type:Kn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let ne=null,ve=null,ae=null;m.depth&&(ae=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=m.stencil?vr:cr,ve=m.stencil?yr:Ri);const ke={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(ke),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),v=new Pi(f.textureWidth,f.textureHeight,{format:_n,type:Kn,depthTexture:new Pd(f.textureWidth,f.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),at.setContext(r),at.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function j(Y){for(let ne=0;ne<Y.removed.length;ne++){const ve=Y.removed[ne],ae=y.indexOf(ve);ae>=0&&(y[ae]=null,x[ae].disconnect(ve))}for(let ne=0;ne<Y.added.length;ne++){const ve=Y.added[ne];let ae=y.indexOf(ve);if(ae===-1){for(let Ie=0;Ie<x.length;Ie++)if(Ie>=y.length){y.push(ve),ae=Ie;break}else if(y[Ie]===null){y[Ie]=ve,ae=Ie;break}if(ae===-1)break}const ke=x[ae];ke&&ke.connect(ve)}}const K=new L,Q=new L;function W(Y,ne,ve){K.setFromMatrixPosition(ne.matrixWorld),Q.setFromMatrixPosition(ve.matrixWorld);const ae=K.distanceTo(Q),ke=ne.projectionMatrix.elements,Ie=ve.projectionMatrix.elements,He=ke[14]/(ke[10]-1),mt=ke[14]/(ke[10]+1),qe=(ke[9]+1)/ke[5],yt=(ke[9]-1)/ke[5],F=(ke[8]-1)/ke[0],en=(Ie[8]+1)/Ie[0],We=He*F,Xe=He*en,Ae=ae/(-F+en),dt=Ae*-F;if(ne.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(dt),Y.translateZ(Ae),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ke[10]===-1)Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Te=He+Ae,A=mt+Ae,S=We-dt,z=Xe+(ae-dt),Z=qe*mt/A*Te,J=yt*mt/A*Te;Y.projectionMatrix.makePerspective(S,z,Z,J,Te,A),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function se(Y,ne){ne===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(ne.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let ne=Y.near,ve=Y.far;_.texture!==null&&(_.depthNear>0&&(ne=_.depthNear),_.depthFar>0&&(ve=_.depthFar)),M.near=P.near=w.near=ne,M.far=P.far=w.far=ve,(R!==M.near||B!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,B=M.far),w.layers.mask=Y.layers.mask|2,P.layers.mask=Y.layers.mask|4,M.layers.mask=w.layers.mask|P.layers.mask;const ae=Y.parent,ke=M.cameras;se(M,ae);for(let Ie=0;Ie<ke.length;Ie++)se(ke[Ie],ae);ke.length===2?W(M,w,P):M.projectionMatrix.copy(w.projectionMatrix),he(Y,M,ae)};function he(Y,ne,ve){ve===null?Y.matrix.copy(ne.matrixWorld):(Y.matrix.copy(ve.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(ne.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(ne.projectionMatrix),Y.projectionMatrixInverse.copy(ne.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=qs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function(Y){l=Y,f!==null&&(f.fixedFoveation=Y),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Y)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)};let we=null;function Ge(Y,ne){if(d=ne.getViewerPose(c||a),p=ne,d!==null){const ve=d.views;g!==null&&(e.setRenderTargetFramebuffer(v,g.framebuffer),e.setRenderTarget(v));let ae=!1;ve.length!==M.cameras.length&&(M.cameras.length=0,ae=!0);for(let Ie=0;Ie<ve.length;Ie++){const He=ve[Ie];let mt=null;if(g!==null)mt=g.getViewport(He);else{const yt=h.getViewSubImage(f,He);mt=yt.viewport,Ie===0&&(e.setRenderTargetTextures(v,yt.colorTexture,f.ignoreDepthValues?void 0:yt.depthStencilTexture),e.setRenderTarget(v))}let qe=b[Ie];qe===void 0&&(qe=new Ht,qe.layers.enable(Ie),qe.viewport=new st,b[Ie]=qe),qe.matrix.fromArray(He.transform.matrix),qe.matrix.decompose(qe.position,qe.quaternion,qe.scale),qe.projectionMatrix.fromArray(He.projectionMatrix),qe.projectionMatrixInverse.copy(qe.projectionMatrix).invert(),qe.viewport.set(mt.x,mt.y,mt.width,mt.height),Ie===0&&(M.matrix.copy(qe.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ae===!0&&M.cameras.push(qe)}const ke=r.enabledFeatures;if(ke&&ke.includes("depth-sensing")){const Ie=h.getDepthInformation(ve[0]);Ie&&Ie.isValid&&Ie.texture&&_.init(e,Ie,r.renderState)}}for(let ve=0;ve<x.length;ve++){const ae=y[ve],ke=x[ve];ae!==null&&ke!==void 0&&ke.update(ae,ne,c||a)}we&&we(Y,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),p=null}const at=new kd;at.setAnimationLoop(Ge),this.setAnimationLoop=function(Y){we=Y},this.dispose=function(){}}}const yi=new yn,__=new Je;function x_(n,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,Td(n)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function r(m,u,v,x,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(m,u):u.isMeshToonMaterial?(s(m,u),h(m,u)):u.isMeshPhongMaterial?(s(m,u),d(m,u)):u.isMeshStandardMaterial?(s(m,u),f(m,u),u.isMeshPhysicalMaterial&&g(m,u,y)):u.isMeshMatcapMaterial?(s(m,u),p(m,u)):u.isMeshDepthMaterial?s(m,u):u.isMeshDistanceMaterial?(s(m,u),_(m,u)):u.isMeshNormalMaterial?s(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?l(m,u,v,x):u.isSpriteMaterial?c(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===jt&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===jt&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const v=e.get(u),x=v.envMap,y=v.envMapRotation;x&&(m.envMap.value=x,yi.copy(y),yi.x*=-1,yi.y*=-1,yi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(yi.y*=-1,yi.z*=-1),m.envMapRotation.value.setFromMatrix4(__.makeRotationFromEuler(yi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function l(m,u,v,x){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*v,m.scale.value=x*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function c(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function d(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function h(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function f(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function g(m,u,v){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===jt&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,u){u.matcap&&(m.matcap.value=u.matcap)}function _(m,u){const v=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function y_(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(v,x){const y=x.program;i.uniformBlockBinding(v,y)}function c(v,x){let y=r[v.id];y===void 0&&(p(v),y=d(v),r[v.id]=y,v.addEventListener("dispose",m));const D=x.program;i.updateUBOMapping(v,D);const k=e.render.frame;s[v.id]!==k&&(f(v),s[v.id]=k)}function d(v){const x=h();v.__bindingPointIndex=x;const y=n.createBuffer(),D=v.__size,k=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,D,k),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function h(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const x=r[v.id],y=v.uniforms,D=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let k=0,w=y.length;k<w;k++){const P=Array.isArray(y[k])?y[k]:[y[k]];for(let b=0,M=P.length;b<M;b++){const R=P[b];if(g(R,k,b,D)===!0){const B=R.__offset,O=Array.isArray(R.value)?R.value:[R.value];let X=0;for(let j=0;j<O.length;j++){const K=O[j],Q=_(K);typeof K=="number"||typeof K=="boolean"?(R.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,B+X,R.__data)):K.isMatrix3?(R.__data[0]=K.elements[0],R.__data[1]=K.elements[1],R.__data[2]=K.elements[2],R.__data[3]=0,R.__data[4]=K.elements[3],R.__data[5]=K.elements[4],R.__data[6]=K.elements[5],R.__data[7]=0,R.__data[8]=K.elements[6],R.__data[9]=K.elements[7],R.__data[10]=K.elements[8],R.__data[11]=0):(K.toArray(R.__data,X),X+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(v,x,y,D){const k=v.value,w=x+"_"+y;if(D[w]===void 0)return typeof k=="number"||typeof k=="boolean"?D[w]=k:D[w]=k.clone(),!0;{const P=D[w];if(typeof k=="number"||typeof k=="boolean"){if(P!==k)return D[w]=k,!0}else if(P.equals(k)===!1)return P.copy(k),!0}return!1}function p(v){const x=v.uniforms;let y=0;const D=16;for(let w=0,P=x.length;w<P;w++){const b=Array.isArray(x[w])?x[w]:[x[w]];for(let M=0,R=b.length;M<R;M++){const B=b[M],O=Array.isArray(B.value)?B.value:[B.value];for(let X=0,j=O.length;X<j;X++){const K=O[X],Q=_(K),W=y%D,se=W%Q.boundary,he=W+se;y+=se,he!==0&&D-he<Q.storage&&(y+=D-he),B.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=Q.storage}}}const k=y%D;return k>0&&(y+=D-k),v.__size=y,v.__cache={},this}function _(v){const x={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(x.boundary=4,x.storage=4):v.isVector2?(x.boundary=8,x.storage=8):v.isVector3||v.isColor?(x.boundary=16,x.storage=12):v.isVector4?(x.boundary=16,x.storage=16):v.isMatrix3?(x.boundary=48,x.storage=48):v.isMatrix4?(x.boundary=64,x.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),x}function m(v){const x=v.target;x.removeEventListener("dispose",m);const y=a.indexOf(x.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function u(){for(const v in r)n.deleteBuffer(r[v]);a=[],r={},s={}}return{bind:l,update:c,dispose:u}}class v_{constructor(e={}){const{canvas:t=au(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const p=new Uint32Array(4),_=new Int32Array(4);let m=null,u=null;const v=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Kt,this.toneMapping=ai,this.toneMappingExposure=1;const y=this;let D=!1,k=0,w=0,P=null,b=-1,M=null;const R=new st,B=new st;let O=null;const X=new ze(0);let j=0,K=t.width,Q=t.height,W=1,se=null,he=null;const we=new st(0,0,K,Q),Ge=new st(0,0,K,Q);let at=!1;const Y=new ol;let ne=!1,ve=!1;const ae=new Je,ke=new Je,Ie=new L,He=new st,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let qe=!1;function yt(){return P===null?W:1}let F=i;function en(E,U){return t.getContext(E,U)}try{const E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${$o}`),t.addEventListener("webglcontextlost",$,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",le,!1),F===null){const U="webgl2";if(F=en(U,E),F===null)throw en(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let We,Xe,Ae,dt,Te,A,S,z,Z,J,q,Se,oe,ue,Ye,ee,fe,Ce,Re,pe,Ke,Fe,ot,I;function re(){We=new wm(F),We.init(),Fe=new d_(F,We),Xe=new ym(F,We,e,Fe),Ae=new o_(F,We),Xe.reverseDepthBuffer&&f&&Ae.buffers.depth.setReversed(!0),dt=new Cm(F),Te=new Kg,A=new c_(F,We,Ae,Te,Xe,Fe,dt),S=new bm(y),z=new Em(y),Z=new Lu(F),ot=new _m(F,Z),J=new Tm(F,Z,dt,ot),q=new Rm(F,J,Z,dt),Re=new km(F,Xe,A),ee=new vm(Te),Se=new Xg(y,S,z,We,Xe,ot,ee),oe=new x_(y,Te),ue=new Yg,Ye=new e_(We),Ce=new gm(y,S,z,Ae,q,g,l),fe=new s_(y,q,Xe),I=new y_(F,dt,Xe,Ae),pe=new xm(F,We,dt),Ke=new Am(F,We,dt),dt.programs=Se.programs,y.capabilities=Xe,y.extensions=We,y.properties=Te,y.renderLists=ue,y.shadowMap=fe,y.state=Ae,y.info=dt}re();const V=new g_(y,F);this.xr=V,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const E=We.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=We.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(E){E!==void 0&&(W=E,this.setSize(K,Q,!1))},this.getSize=function(E){return E.set(K,Q)},this.setSize=function(E,U,G=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=E,Q=U,t.width=Math.floor(E*W),t.height=Math.floor(U*W),G===!0&&(t.style.width=E+"px",t.style.height=U+"px"),this.setViewport(0,0,E,U)},this.getDrawingBufferSize=function(E){return E.set(K*W,Q*W).floor()},this.setDrawingBufferSize=function(E,U,G){K=E,Q=U,W=G,t.width=Math.floor(E*G),t.height=Math.floor(U*G),this.setViewport(0,0,E,U)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(we)},this.setViewport=function(E,U,G,H){E.isVector4?we.set(E.x,E.y,E.z,E.w):we.set(E,U,G,H),Ae.viewport(R.copy(we).multiplyScalar(W).round())},this.getScissor=function(E){return E.copy(Ge)},this.setScissor=function(E,U,G,H){E.isVector4?Ge.set(E.x,E.y,E.z,E.w):Ge.set(E,U,G,H),Ae.scissor(B.copy(Ge).multiplyScalar(W).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(E){Ae.setScissorTest(at=E)},this.setOpaqueSort=function(E){se=E},this.setTransparentSort=function(E){he=E},this.getClearColor=function(E){return E.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(E=!0,U=!0,G=!0){let H=0;if(E){let N=!1;if(P!==null){const te=P.texture.format;N=te===al||te===sl||te===rl}if(N){const te=P.texture.type,ce=te===Kn||te===Ri||te===es||te===yr||te===tl||te===nl,_e=Ce.getClearColor(),xe=Ce.getClearAlpha(),Pe=_e.r,Ue=_e.g,ye=_e.b;ce?(p[0]=Pe,p[1]=Ue,p[2]=ye,p[3]=xe,F.clearBufferuiv(F.COLOR,0,p)):(_[0]=Pe,_[1]=Ue,_[2]=ye,_[3]=xe,F.clearBufferiv(F.COLOR,0,_))}else H|=F.COLOR_BUFFER_BIT}U&&(H|=F.DEPTH_BUFFER_BIT),G&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",$,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",le,!1),ue.dispose(),Ye.dispose(),Te.dispose(),S.dispose(),z.dispose(),q.dispose(),ot.dispose(),I.dispose(),Se.dispose(),V.dispose(),V.removeEventListener("sessionstart",Rl),V.removeEventListener("sessionend",Pl),fi.stop()};function $(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;const E=dt.autoReset,U=fe.enabled,G=fe.autoUpdate,H=fe.needsUpdate,N=fe.type;re(),dt.autoReset=E,fe.enabled=U,fe.autoUpdate=G,fe.needsUpdate=H,fe.type=N}function le(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Le(E){const U=E.target;U.removeEventListener("dispose",Le),xt(U)}function xt(E){Dt(E),Te.remove(E)}function Dt(E){const U=Te.get(E).programs;U!==void 0&&(U.forEach(function(G){Se.releaseProgram(G)}),E.isShaderMaterial&&Se.releaseShaderCache(E))}this.renderBufferDirect=function(E,U,G,H,N,te){U===null&&(U=mt);const ce=N.isMesh&&N.matrixWorld.determinant()<0,_e=mh(E,U,G,H,N);Ae.setMaterial(H,ce);let xe=G.index,Pe=1;if(H.wireframe===!0){if(xe=J.getWireframeAttribute(G),xe===void 0)return;Pe=2}const Ue=G.drawRange,ye=G.attributes.position;let $e=Ue.start*Pe,lt=(Ue.start+Ue.count)*Pe;te!==null&&($e=Math.max($e,te.start*Pe),lt=Math.min(lt,(te.start+te.count)*Pe)),xe!==null?($e=Math.max($e,0),lt=Math.min(lt,xe.count)):ye!=null&&($e=Math.max($e,0),lt=Math.min(lt,ye.count));const ht=lt-$e;if(ht<0||ht===1/0)return;ot.setup(N,H,_e,G,xe);let Wt,Qe=pe;if(xe!==null&&(Wt=Z.get(xe),Qe=Ke,Qe.setIndex(Wt)),N.isMesh)H.wireframe===!0?(Ae.setLineWidth(H.wireframeLinewidth*yt()),Qe.setMode(F.LINES)):Qe.setMode(F.TRIANGLES);else if(N.isLine){let Me=H.linewidth;Me===void 0&&(Me=1),Ae.setLineWidth(Me*yt()),N.isLineSegments?Qe.setMode(F.LINES):N.isLineLoop?Qe.setMode(F.LINE_LOOP):Qe.setMode(F.LINE_STRIP)}else N.isPoints?Qe.setMode(F.POINTS):N.isSprite&&Qe.setMode(F.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Qe.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(We.get("WEBGL_multi_draw"))Qe.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Me=N._multiDrawStarts,In=N._multiDrawCounts,et=N._multiDrawCount,cn=xe?Z.get(xe).bytesPerElement:1,Fi=Te.get(H).currentProgram.getUniforms();for(let $t=0;$t<et;$t++)Fi.setValue(F,"_gl_DrawID",$t),Qe.render(Me[$t]/cn,In[$t])}else if(N.isInstancedMesh)Qe.renderInstances($e,ht,N.count);else if(G.isInstancedBufferGeometry){const Me=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,In=Math.min(G.instanceCount,Me);Qe.renderInstances($e,ht,In)}else Qe.render($e,ht)};function nt(E,U,G){E.transparent===!0&&E.side===mn&&E.forceSinglePass===!1?(E.side=jt,E.needsUpdate=!0,ls(E,U,G),E.side=di,E.needsUpdate=!0,ls(E,U,G),E.side=mn):ls(E,U,G)}this.compile=function(E,U,G=null){G===null&&(G=E),u=Ye.get(G),u.init(U),x.push(u),G.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),E!==G&&E.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(u.pushLight(N),N.castShadow&&u.pushShadow(N))}),u.setupLights();const H=new Set;return E.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const te=N.material;if(te)if(Array.isArray(te))for(let ce=0;ce<te.length;ce++){const _e=te[ce];nt(_e,G,N),H.add(_e)}else nt(te,G,N),H.add(te)}),x.pop(),u=null,H},this.compileAsync=function(E,U,G=null){const H=this.compile(E,U,G);return new Promise(N=>{function te(){if(H.forEach(function(ce){Te.get(ce).currentProgram.isReady()&&H.delete(ce)}),H.size===0){N(E);return}setTimeout(te,10)}We.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let ln=null;function Dn(E){ln&&ln(E)}function Rl(){fi.stop()}function Pl(){fi.start()}const fi=new kd;fi.setAnimationLoop(Dn),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(E){ln=E,V.setAnimationLoop(E),E===null?fi.stop():fi.start()},V.addEventListener("sessionstart",Rl),V.addEventListener("sessionend",Pl),this.render=function(E,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(U),U=V.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,U,P),u=Ye.get(E,x.length),u.init(U),x.push(u),ke.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Y.setFromProjectionMatrix(ke),ve=this.localClippingEnabled,ne=ee.init(this.clippingPlanes,ve),m=ue.get(E,v.length),m.init(),v.push(m),V.enabled===!0&&V.isPresenting===!0){const te=y.xr.getDepthSensingMesh();te!==null&&fa(te,U,-1/0,y.sortObjects)}fa(E,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(se,he),qe=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,qe&&Ce.addToRenderList(m,E),this.info.render.frame++,ne===!0&&ee.beginShadows();const G=u.state.shadowsArray;fe.render(G,E,U),ne===!0&&ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=m.opaque,N=m.transmissive;if(u.setupLights(),U.isArrayCamera){const te=U.cameras;if(N.length>0)for(let ce=0,_e=te.length;ce<_e;ce++){const xe=te[ce];Il(H,N,E,xe)}qe&&Ce.render(E);for(let ce=0,_e=te.length;ce<_e;ce++){const xe=te[ce];Dl(m,E,xe,xe.viewport)}}else N.length>0&&Il(H,N,E,U),qe&&Ce.render(E),Dl(m,E,U);P!==null&&(A.updateMultisampleRenderTarget(P),A.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(y,E,U),ot.resetDefaultState(),b=-1,M=null,x.pop(),x.length>0?(u=x[x.length-1],ne===!0&&ee.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function fa(E,U,G,H){if(E.visible===!1)return;if(E.layers.test(U.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(U);else if(E.isLight)u.pushLight(E),E.castShadow&&u.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Y.intersectsSprite(E)){H&&He.setFromMatrixPosition(E.matrixWorld).applyMatrix4(ke);const ce=q.update(E),_e=E.material;_e.visible&&m.push(E,ce,_e,G,He.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Y.intersectsObject(E))){const ce=q.update(E),_e=E.material;if(H&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),He.copy(E.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),He.copy(ce.boundingSphere.center)),He.applyMatrix4(E.matrixWorld).applyMatrix4(ke)),Array.isArray(_e)){const xe=ce.groups;for(let Pe=0,Ue=xe.length;Pe<Ue;Pe++){const ye=xe[Pe],$e=_e[ye.materialIndex];$e&&$e.visible&&m.push(E,ce,$e,G,He.z,ye)}}else _e.visible&&m.push(E,ce,_e,G,He.z,null)}}const te=E.children;for(let ce=0,_e=te.length;ce<_e;ce++)fa(te[ce],U,G,H)}function Dl(E,U,G,H){const N=E.opaque,te=E.transmissive,ce=E.transparent;u.setupLightsView(G),ne===!0&&ee.setGlobalState(y.clippingPlanes,G),H&&Ae.viewport(R.copy(H)),N.length>0&&os(N,U,G),te.length>0&&os(te,U,G),ce.length>0&&os(ce,U,G),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Il(E,U,G,H){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[H.id]===void 0&&(u.state.transmissionRenderTarget[H.id]=new Pi(1,1,{generateMipmaps:!0,type:We.has("EXT_color_buffer_half_float")||We.has("EXT_color_buffer_float")?ns:Kn,minFilter:ri,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ze.workingColorSpace}));const te=u.state.transmissionRenderTarget[H.id],ce=H.viewport||R;te.setSize(ce.z,ce.w);const _e=y.getRenderTarget();y.setRenderTarget(te),y.getClearColor(X),j=y.getClearAlpha(),j<1&&y.setClearColor(16777215,.5),y.clear(),qe&&Ce.render(G);const xe=y.toneMapping;y.toneMapping=ai;const Pe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),u.setupLightsView(H),ne===!0&&ee.setGlobalState(y.clippingPlanes,H),os(E,G,H),A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te),We.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let ye=0,$e=U.length;ye<$e;ye++){const lt=U[ye],ht=lt.object,Wt=lt.geometry,Qe=lt.material,Me=lt.group;if(Qe.side===mn&&ht.layers.test(H.layers)){const In=Qe.side;Qe.side=jt,Qe.needsUpdate=!0,Ll(ht,G,H,Wt,Qe,Me),Qe.side=In,Qe.needsUpdate=!0,Ue=!0}}Ue===!0&&(A.updateMultisampleRenderTarget(te),A.updateRenderTargetMipmap(te))}y.setRenderTarget(_e),y.setClearColor(X,j),Pe!==void 0&&(H.viewport=Pe),y.toneMapping=xe}function os(E,U,G){const H=U.isScene===!0?U.overrideMaterial:null;for(let N=0,te=E.length;N<te;N++){const ce=E[N],_e=ce.object,xe=ce.geometry,Pe=H===null?ce.material:H,Ue=ce.group;_e.layers.test(G.layers)&&Ll(_e,U,G,xe,Pe,Ue)}}function Ll(E,U,G,H,N,te){E.onBeforeRender(y,U,G,H,N,te),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),N.onBeforeRender(y,U,G,H,E,te),N.transparent===!0&&N.side===mn&&N.forceSinglePass===!1?(N.side=jt,N.needsUpdate=!0,y.renderBufferDirect(G,U,H,N,E,te),N.side=di,N.needsUpdate=!0,y.renderBufferDirect(G,U,H,N,E,te),N.side=mn):y.renderBufferDirect(G,U,H,N,E,te),E.onAfterRender(y,U,G,H,N,te)}function ls(E,U,G){U.isScene!==!0&&(U=mt);const H=Te.get(E),N=u.state.lights,te=u.state.shadowsArray,ce=N.state.version,_e=Se.getParameters(E,N.state,te,U,G),xe=Se.getProgramCacheKey(_e);let Pe=H.programs;H.environment=E.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(E.isMeshStandardMaterial?z:S).get(E.envMap||H.environment),H.envMapRotation=H.environment!==null&&E.envMap===null?U.environmentRotation:E.envMapRotation,Pe===void 0&&(E.addEventListener("dispose",Le),Pe=new Map,H.programs=Pe);let Ue=Pe.get(xe);if(Ue!==void 0){if(H.currentProgram===Ue&&H.lightsStateVersion===ce)return Nl(E,_e),Ue}else _e.uniforms=Se.getUniforms(E),E.onBeforeCompile(_e,y),Ue=Se.acquireProgram(_e,xe),Pe.set(xe,Ue),H.uniforms=_e.uniforms;const ye=H.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(ye.clippingPlanes=ee.uniform),Nl(E,_e),H.needsLights=_h(E),H.lightsStateVersion=ce,H.needsLights&&(ye.ambientLightColor.value=N.state.ambient,ye.lightProbe.value=N.state.probe,ye.directionalLights.value=N.state.directional,ye.directionalLightShadows.value=N.state.directionalShadow,ye.spotLights.value=N.state.spot,ye.spotLightShadows.value=N.state.spotShadow,ye.rectAreaLights.value=N.state.rectArea,ye.ltc_1.value=N.state.rectAreaLTC1,ye.ltc_2.value=N.state.rectAreaLTC2,ye.pointLights.value=N.state.point,ye.pointLightShadows.value=N.state.pointShadow,ye.hemisphereLights.value=N.state.hemi,ye.directionalShadowMap.value=N.state.directionalShadowMap,ye.directionalShadowMatrix.value=N.state.directionalShadowMatrix,ye.spotShadowMap.value=N.state.spotShadowMap,ye.spotLightMatrix.value=N.state.spotLightMatrix,ye.spotLightMap.value=N.state.spotLightMap,ye.pointShadowMap.value=N.state.pointShadowMap,ye.pointShadowMatrix.value=N.state.pointShadowMatrix),H.currentProgram=Ue,H.uniformsList=null,Ue}function Ul(E){if(E.uniformsList===null){const U=E.currentProgram.getUniforms();E.uniformsList=Hs.seqWithValue(U.seq,E.uniforms)}return E.uniformsList}function Nl(E,U){const G=Te.get(E);G.outputColorSpace=U.outputColorSpace,G.batching=U.batching,G.batchingColor=U.batchingColor,G.instancing=U.instancing,G.instancingColor=U.instancingColor,G.instancingMorph=U.instancingMorph,G.skinning=U.skinning,G.morphTargets=U.morphTargets,G.morphNormals=U.morphNormals,G.morphColors=U.morphColors,G.morphTargetsCount=U.morphTargetsCount,G.numClippingPlanes=U.numClippingPlanes,G.numIntersection=U.numClipIntersection,G.vertexAlphas=U.vertexAlphas,G.vertexTangents=U.vertexTangents,G.toneMapping=U.toneMapping}function mh(E,U,G,H,N){U.isScene!==!0&&(U=mt),A.resetTextureUnits();const te=U.fog,ce=H.isMeshStandardMaterial?U.environment:null,_e=P===null?y.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Tr,xe=(H.isMeshStandardMaterial?z:S).get(H.envMap||ce),Pe=H.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Ue=!!G.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),ye=!!G.morphAttributes.position,$e=!!G.morphAttributes.normal,lt=!!G.morphAttributes.color;let ht=ai;H.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ht=y.toneMapping);const Wt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Qe=Wt!==void 0?Wt.length:0,Me=Te.get(H),In=u.state.lights;if(ne===!0&&(ve===!0||E!==M)){const tn=E===M&&H.id===b;ee.setState(H,E,tn)}let et=!1;H.version===Me.__version?(Me.needsLights&&Me.lightsStateVersion!==In.state.version||Me.outputColorSpace!==_e||N.isBatchedMesh&&Me.batching===!1||!N.isBatchedMesh&&Me.batching===!0||N.isBatchedMesh&&Me.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Me.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Me.instancing===!1||!N.isInstancedMesh&&Me.instancing===!0||N.isSkinnedMesh&&Me.skinning===!1||!N.isSkinnedMesh&&Me.skinning===!0||N.isInstancedMesh&&Me.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Me.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Me.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Me.instancingMorph===!1&&N.morphTexture!==null||Me.envMap!==xe||H.fog===!0&&Me.fog!==te||Me.numClippingPlanes!==void 0&&(Me.numClippingPlanes!==ee.numPlanes||Me.numIntersection!==ee.numIntersection)||Me.vertexAlphas!==Pe||Me.vertexTangents!==Ue||Me.morphTargets!==ye||Me.morphNormals!==$e||Me.morphColors!==lt||Me.toneMapping!==ht||Me.morphTargetsCount!==Qe)&&(et=!0):(et=!0,Me.__version=H.version);let cn=Me.currentProgram;et===!0&&(cn=ls(H,U,N));let Fi=!1,$t=!1,Ir=!1;const ut=cn.getUniforms(),vn=Me.uniforms;if(Ae.useProgram(cn.program)&&(Fi=!0,$t=!0,Ir=!0),H.id!==b&&(b=H.id,$t=!0),Fi||M!==E){Ae.buffers.depth.getReversed()?(ae.copy(E.projectionMatrix),lu(ae),cu(ae),ut.setValue(F,"projectionMatrix",ae)):ut.setValue(F,"projectionMatrix",E.projectionMatrix),ut.setValue(F,"viewMatrix",E.matrixWorldInverse);const Yn=ut.map.cameraPosition;Yn!==void 0&&Yn.setValue(F,Ie.setFromMatrixPosition(E.matrixWorld)),Xe.logarithmicDepthBuffer&&ut.setValue(F,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ut.setValue(F,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,$t=!0,Ir=!0)}if(N.isSkinnedMesh){ut.setOptional(F,N,"bindMatrix"),ut.setOptional(F,N,"bindMatrixInverse");const tn=N.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),ut.setValue(F,"boneTexture",tn.boneTexture,A))}N.isBatchedMesh&&(ut.setOptional(F,N,"batchingTexture"),ut.setValue(F,"batchingTexture",N._matricesTexture,A),ut.setOptional(F,N,"batchingIdTexture"),ut.setValue(F,"batchingIdTexture",N._indirectTexture,A),ut.setOptional(F,N,"batchingColorTexture"),N._colorsTexture!==null&&ut.setValue(F,"batchingColorTexture",N._colorsTexture,A));const Lr=G.morphAttributes;if((Lr.position!==void 0||Lr.normal!==void 0||Lr.color!==void 0)&&Re.update(N,G,cn),($t||Me.receiveShadow!==N.receiveShadow)&&(Me.receiveShadow=N.receiveShadow,ut.setValue(F,"receiveShadow",N.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(vn.envMap.value=xe,vn.flipEnvMap.value=xe.isCubeTexture&&xe.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(vn.envMapIntensity.value=U.environmentIntensity),$t&&(ut.setValue(F,"toneMappingExposure",y.toneMappingExposure),Me.needsLights&&gh(vn,Ir),te&&H.fog===!0&&oe.refreshFogUniforms(vn,te),oe.refreshMaterialUniforms(vn,H,W,Q,u.state.transmissionRenderTarget[E.id]),Hs.upload(F,Ul(Me),vn,A)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Hs.upload(F,Ul(Me),vn,A),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ut.setValue(F,"center",N.center),ut.setValue(F,"modelViewMatrix",N.modelViewMatrix),ut.setValue(F,"normalMatrix",N.normalMatrix),ut.setValue(F,"modelMatrix",N.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const tn=H.uniformsGroups;for(let Yn=0,jn=tn.length;Yn<jn;Yn++){const Fl=tn[Yn];I.update(Fl,cn),I.bind(Fl,cn)}}return cn}function gh(E,U){E.ambientLightColor.needsUpdate=U,E.lightProbe.needsUpdate=U,E.directionalLights.needsUpdate=U,E.directionalLightShadows.needsUpdate=U,E.pointLights.needsUpdate=U,E.pointLightShadows.needsUpdate=U,E.spotLights.needsUpdate=U,E.spotLightShadows.needsUpdate=U,E.rectAreaLights.needsUpdate=U,E.hemisphereLights.needsUpdate=U}function _h(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return k},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,U,G){Te.get(E.texture).__webglTexture=U,Te.get(E.depthTexture).__webglTexture=G;const H=Te.get(E);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=G===void 0,H.__autoAllocateDepthBuffer||We.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,U){const G=Te.get(E);G.__webglFramebuffer=U,G.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(E,U=0,G=0){P=E,k=U,w=G;let H=!0,N=null,te=!1,ce=!1;if(E){const xe=Te.get(E);if(xe.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(F.FRAMEBUFFER,null),H=!1;else if(xe.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(xe.__hasExternalTextures)A.rebindTextures(E,Te.get(E.texture).__webglTexture,Te.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const ye=E.depthTexture;if(xe.__boundDepthTexture!==ye){if(ye!==null&&Te.has(ye)&&(E.width!==ye.image.width||E.height!==ye.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}const Pe=E.texture;(Pe.isData3DTexture||Pe.isDataArrayTexture||Pe.isCompressedArrayTexture)&&(ce=!0);const Ue=Te.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Ue[U])?N=Ue[U][G]:N=Ue[U],te=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?N=Te.get(E).__webglMultisampledFramebuffer:Array.isArray(Ue)?N=Ue[G]:N=Ue,R.copy(E.viewport),B.copy(E.scissor),O=E.scissorTest}else R.copy(we).multiplyScalar(W).floor(),B.copy(Ge).multiplyScalar(W).floor(),O=at;if(Ae.bindFramebuffer(F.FRAMEBUFFER,N)&&H&&Ae.drawBuffers(E,N),Ae.viewport(R),Ae.scissor(B),Ae.setScissorTest(O),te){const xe=Te.get(E.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+U,xe.__webglTexture,G)}else if(ce){const xe=Te.get(E.texture),Pe=U||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,xe.__webglTexture,G||0,Pe)}b=-1},this.readRenderTargetPixels=function(E,U,G,H,N,te,ce){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=Te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ce!==void 0&&(_e=_e[ce]),_e){Ae.bindFramebuffer(F.FRAMEBUFFER,_e);try{const xe=E.texture,Pe=xe.format,Ue=xe.type;if(!Xe.textureFormatReadable(Pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xe.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=E.width-H&&G>=0&&G<=E.height-N&&F.readPixels(U,G,H,N,Fe.convert(Pe),Fe.convert(Ue),te)}finally{const xe=P!==null?Te.get(P).__webglFramebuffer:null;Ae.bindFramebuffer(F.FRAMEBUFFER,xe)}}},this.readRenderTargetPixelsAsync=async function(E,U,G,H,N,te,ce){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=Te.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ce!==void 0&&(_e=_e[ce]),_e){const xe=E.texture,Pe=xe.format,Ue=xe.type;if(!Xe.textureFormatReadable(Pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xe.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=E.width-H&&G>=0&&G<=E.height-N){Ae.bindFramebuffer(F.FRAMEBUFFER,_e);const ye=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,ye),F.bufferData(F.PIXEL_PACK_BUFFER,te.byteLength,F.STREAM_READ),F.readPixels(U,G,H,N,Fe.convert(Pe),Fe.convert(Ue),0);const $e=P!==null?Te.get(P).__webglFramebuffer:null;Ae.bindFramebuffer(F.FRAMEBUFFER,$e);const lt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await ou(F,lt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,ye),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,te),F.deleteBuffer(ye),F.deleteSync(lt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,U=null,G=0){E.isTexture!==!0&&(Yr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,E=arguments[1]);const H=Math.pow(2,-G),N=Math.floor(E.image.width*H),te=Math.floor(E.image.height*H),ce=U!==null?U.x:0,_e=U!==null?U.y:0;A.setTexture2D(E,0),F.copyTexSubImage2D(F.TEXTURE_2D,G,0,0,ce,_e,N,te),Ae.unbindTexture()},this.copyTextureToTexture=function(E,U,G=null,H=null,N=0){E.isTexture!==!0&&(Yr("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,E=arguments[1],U=arguments[2],N=arguments[3]||0,G=null);let te,ce,_e,xe,Pe,Ue,ye,$e,lt;const ht=E.isCompressedTexture?E.mipmaps[N]:E.image;G!==null?(te=G.max.x-G.min.x,ce=G.max.y-G.min.y,_e=G.isBox3?G.max.z-G.min.z:1,xe=G.min.x,Pe=G.min.y,Ue=G.isBox3?G.min.z:0):(te=ht.width,ce=ht.height,_e=ht.depth||1,xe=0,Pe=0,Ue=0),H!==null?(ye=H.x,$e=H.y,lt=H.z):(ye=0,$e=0,lt=0);const Wt=Fe.convert(U.format),Qe=Fe.convert(U.type);let Me;U.isData3DTexture?(A.setTexture3D(U,0),Me=F.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(A.setTexture2DArray(U,0),Me=F.TEXTURE_2D_ARRAY):(A.setTexture2D(U,0),Me=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,U.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,U.unpackAlignment);const In=F.getParameter(F.UNPACK_ROW_LENGTH),et=F.getParameter(F.UNPACK_IMAGE_HEIGHT),cn=F.getParameter(F.UNPACK_SKIP_PIXELS),Fi=F.getParameter(F.UNPACK_SKIP_ROWS),$t=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,ht.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,ht.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,xe),F.pixelStorei(F.UNPACK_SKIP_ROWS,Pe),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ue);const Ir=E.isDataArrayTexture||E.isData3DTexture,ut=U.isDataArrayTexture||U.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const vn=Te.get(E),Lr=Te.get(U),tn=Te.get(vn.__renderTarget),Yn=Te.get(Lr.__renderTarget);Ae.bindFramebuffer(F.READ_FRAMEBUFFER,tn.__webglFramebuffer),Ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,Yn.__webglFramebuffer);for(let jn=0;jn<_e;jn++)Ir&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(E).__webglTexture,N,Ue+jn),E.isDepthTexture?(ut&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(U).__webglTexture,N,lt+jn),F.blitFramebuffer(xe,Pe,te,ce,ye,$e,te,ce,F.DEPTH_BUFFER_BIT,F.NEAREST)):ut?F.copyTexSubImage3D(Me,N,ye,$e,lt+jn,xe,Pe,te,ce):F.copyTexSubImage2D(Me,N,ye,$e,lt+jn,xe,Pe,te,ce);Ae.bindFramebuffer(F.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ut?E.isDataTexture||E.isData3DTexture?F.texSubImage3D(Me,N,ye,$e,lt,te,ce,_e,Wt,Qe,ht.data):U.isCompressedArrayTexture?F.compressedTexSubImage3D(Me,N,ye,$e,lt,te,ce,_e,Wt,ht.data):F.texSubImage3D(Me,N,ye,$e,lt,te,ce,_e,Wt,Qe,ht):E.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,N,ye,$e,te,ce,Wt,Qe,ht.data):E.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,N,ye,$e,ht.width,ht.height,Wt,ht.data):F.texSubImage2D(F.TEXTURE_2D,N,ye,$e,te,ce,Wt,Qe,ht);F.pixelStorei(F.UNPACK_ROW_LENGTH,In),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,et),F.pixelStorei(F.UNPACK_SKIP_PIXELS,cn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Fi),F.pixelStorei(F.UNPACK_SKIP_IMAGES,$t),N===0&&U.generateMipmaps&&F.generateMipmap(Me),Ae.unbindTexture()},this.copyTextureToTexture3D=function(E,U,G=null,H=null,N=0){return E.isTexture!==!0&&(Yr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,H=arguments[1]||null,E=arguments[2],U=arguments[3],N=arguments[4]||0),Yr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,U,G,H,N)},this.initRenderTarget=function(E){Te.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),Ae.unbindTexture()},this.resetState=function(){k=0,w=0,P=null,Ae.reset(),ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}class cl{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new ze(e),this.near=t,this.far=i}clone(){return new cl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class dl extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class b_{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Wo,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[i+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=oi()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Bt=new L;class js{constructor(e,t,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyMatrix4(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.applyNormalMatrix(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Bt.fromBufferAttribute(this,t),Bt.transformDirection(e),this.setXYZ(t,Bt.x,Bt.y,Bt.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=En(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=rt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=rt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=En(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=En(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=En(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=En(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),r=rt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=rt(t,this.array),i=rt(i,this.array),r=rt(r,this.array),s=rt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new an(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new js(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class hl extends Cr{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Ji;const Br=new L,Qi=new L,er=new L,tr=new Be,zr=new Be,Nd=new Je,ks=new L,Gr=new L,Rs=new L,Lc=new Be,Wa=new Be,Uc=new Be;class Fd extends Mt{constructor(e=new hl){if(super(),this.isSprite=!0,this.type="Sprite",Ji===void 0){Ji=new on;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new b_(t,5);Ji.setIndex([0,1,2,0,2,3]),Ji.setAttribute("position",new js(i,3,0,!1)),Ji.setAttribute("uv",new js(i,2,3,!1))}this.geometry=Ji,this.material=e,this.center=new Be(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Qi.setFromMatrixScale(this.matrixWorld),Nd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),er.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Qi.multiplyScalar(-er.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;Ps(ks.set(-.5,-.5,0),er,a,Qi,r,s),Ps(Gr.set(.5,-.5,0),er,a,Qi,r,s),Ps(Rs.set(.5,.5,0),er,a,Qi,r,s),Lc.set(0,0),Wa.set(1,0),Uc.set(1,1);let o=e.ray.intersectTriangle(ks,Gr,Rs,!1,Br);if(o===null&&(Ps(Gr.set(-.5,.5,0),er,a,Qi,r,s),Wa.set(0,1),o=e.ray.intersectTriangle(ks,Rs,Gr,!1,Br),o===null))return;const l=e.ray.origin.distanceTo(Br);l<e.near||l>e.far||t.push({distance:l,point:Br.clone(),uv:sn.getInterpolation(Br,ks,Gr,Rs,Lc,Wa,Uc,new Be),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ps(n,e,t,i,r,s){tr.subVectors(n,t).addScalar(.5).multiply(i),r!==void 0?(zr.x=s*tr.x-r*tr.y,zr.y=r*tr.x+s*tr.y):zr.copy(tr),n.copy(e),n.x+=zr.x,n.y+=zr.y,n.applyMatrix4(Nd)}class S_ extends Ot{constructor(e=null,t=1,i=1,r,s,a,o,l,c=Zt,d=Zt,h,f){super(null,a,o,l,c,d,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nc extends an{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const nr=new Je,Fc=new Je,Ds=[],Oc=new Li,M_=new Je,Hr=new vt,Vr=new is;class wi extends vt{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Nc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,M_)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Li),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,nr),Oc.copy(e.boundingBox).applyMatrix4(nr),this.boundingBox.union(Oc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,nr),Vr.copy(e.boundingSphere).applyMatrix4(nr),this.boundingSphere.union(Vr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(i),e.ray.intersectsSphere(Vr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,nr),Fc.multiplyMatrices(i,nr),Hr.matrixWorld=Fc,Hr.raycast(e,Ds);for(let a=0,o=Ds.length;a<o;a++){const l=Ds[a];l.instanceId=s,l.object=this,t.push(l)}Ds.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Nc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new S_(new Float32Array(r*this.count),r,this.count,il,Tn));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class E_ extends Ot{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ul extends on{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);const s=[],a=[],o=[],l=[],c=new L,d=new Be;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,f=3;h<=t;h++,f+=3){const g=i+h/t*r;c.x=e*Math.cos(g),c.y=e*Math.sin(g),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[f]/e+1)/2,d.y=(a[f+1]/e+1)/2,l.push(d.x,d.y)}for(let h=1;h<=t;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new Pt(a,3)),this.setAttribute("normal",new Pt(o,3)),this.setAttribute("uv",new Pt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ul(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class fl extends on{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const d=[],h=[],f=[],g=[];let p=0;const _=[],m=i/2;let u=0;v(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(d),this.setAttribute("position",new Pt(h,3)),this.setAttribute("normal",new Pt(f,3)),this.setAttribute("uv",new Pt(g,2));function v(){const y=new L,D=new L;let k=0;const w=(t-e)/i;for(let P=0;P<=s;P++){const b=[],M=P/s,R=M*(t-e)+e;for(let B=0;B<=r;B++){const O=B/r,X=O*l+o,j=Math.sin(X),K=Math.cos(X);D.x=R*j,D.y=-M*i+m,D.z=R*K,h.push(D.x,D.y,D.z),y.set(j,w,K).normalize(),f.push(y.x,y.y,y.z),g.push(O,1-M),b.push(p++)}_.push(b)}for(let P=0;P<r;P++)for(let b=0;b<s;b++){const M=_[b][P],R=_[b+1][P],B=_[b+1][P+1],O=_[b][P+1];(e>0||b!==0)&&(d.push(M,R,O),k+=3),(t>0||b!==s-1)&&(d.push(R,B,O),k+=3)}c.addGroup(u,k,0),u+=k}function x(y){const D=p,k=new Be,w=new L;let P=0;const b=y===!0?e:t,M=y===!0?1:-1;for(let B=1;B<=r;B++)h.push(0,m*M,0),f.push(0,M,0),g.push(.5,.5),p++;const R=p;for(let B=0;B<=r;B++){const X=B/r*l+o,j=Math.cos(X),K=Math.sin(X);w.x=b*K,w.y=m*M,w.z=b*j,h.push(w.x,w.y,w.z),f.push(0,M,0),k.x=j*.5+.5,k.y=K*.5*M+.5,g.push(k.x,k.y),p++}for(let B=0;B<r;B++){const O=D+B,X=R+B;y===!0?d.push(X,X+1,O):d.push(X+1,X,O),P+=3}c.addGroup(u,P,y===!0?1:2),u+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fl(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class bn extends Cr{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_d,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class aa extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class pl extends aa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const Xa=new Je,Bc=new L,zc=new L;class ml{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ol,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new st(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Bc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Bc),zc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zc),t.updateMatrixWorld(),Xa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Xa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class w_ extends ml{constructor(){super(new Ht(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=qs*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(i!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=i,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class T_ extends aa{constructor(e,t,i=0,r=Math.PI/3,s=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new w_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const Gc=new Je,Wr=new L,Ka=new L;class A_ extends ml{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Be(4,2),this._viewportCount=6,this._viewports=[new st(2,1,1,1),new st(0,1,1,1),new st(3,1,1,1),new st(1,1,1,1),new st(3,0,1,1),new st(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Wr.setFromMatrixPosition(e.matrixWorld),i.position.copy(Wr),Ka.copy(i.position),Ka.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Ka),i.updateMatrixWorld(),r.makeTranslation(-Wr.x,-Wr.y,-Wr.z),Gc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gc)}}class Od extends aa{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new A_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class C_ extends ml{constructor(){super(new Rd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class gl extends aa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new C_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$o}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$o);const tt={VERSION:"0.5.0-m4-3d",MILESTONE:"M4",TILE:32,MINUTES_PER_SECOND:1,START_MINUTE:420,START_MONEY:412,SAVE_KEY:"akte-betreuung-save-v2-3d",SETTINGS_KEY:"akte-betreuung-settings-v1",PIXEL_LOOK:!0,RENDER_HEIGHTS:{pixel:360,medium:540,sharp:0},DEFAULT_RENDER:"pixel",SHADOW_SIZES:{off:0,low:1024,medium:2048,high:4096},DEFAULT_SHADOWS:"medium",TEXTURE_FILTER:"nearest",CAMERA_FOV:36,CAMERA_OUTSIDE:{up:330,back:400},CAMERA_INSIDE:{up:540,back:320},RAIN_OUTSIDE:!0};function k_(){return{version:2,clock:{minutes:tt.START_MINUTE},timeScale:1,mode:"world",player:{x:null,y:null},inCar:!1,car:{x:null,y:null,angle:0},interior:null,character:null,stats:{money:tt.START_MONEY},flags:{}}}const C={};function oa(){for(const n of Object.keys(C))delete C[n];Object.assign(C,k_())}oa();function R_(){return JSON.parse(JSON.stringify(C))}function P_(n){oa(),Object.assign(C,JSON.parse(JSON.stringify(n))),(!C.stats||C.stats.money==null)&&(C.stats={...C.stats||{},money:tt.START_MONEY})}const Xr=new Map,Ee={on(n,e){return Xr.has(n)||Xr.set(n,new Set),Xr.get(n).add(e),()=>Ee.off(n,e)},off(n,e){var t;(t=Xr.get(n))==null||t.delete(e)},emit(n,...e){for(const t of[...Xr.get(n)||[]])t(...e)}},D_={"lang.name":"Deutsch","title.name":"AKTE BETREUUNG","title.subtitle":`Ein Betreuer-Lebenssimulator
Meilenstein 2 (3D) – Charakter, Werte, Zeit · Platzhaltergrafik`,"title.stamp":"PROTOTYP","title.fileno":"Az. XVII 0001/27 · Betreuungssache","title.new":"Neues Spiel","title.load":"Laden","title.noSave":"Laden (kein Spielstand)","title.lang":"Sprache: {lang}","title.controls":"Pfeile/WASD + Enter, Maus oder Controller","title.footer":"CryptomanX Games · Alle Fälle frei erfunden","pause.title":"PAUSE","pause.resume":"Weiter","pause.save":"Speichern","pause.load":"Laden","pause.toTitle":"Zum Titelbildschirm","wd.mon":"Montag","wd.tue":"Dienstag","wd.wed":"Mittwoch","wd.thu":"Donnerstag","wd.fri":"Freitag","wd.sat":"Samstag","wd.sun":"Sonntag","hud.day":"Tag {n}","loc.kreisstadt":"Kreisstadt","loc.landstrasse":"Staatsstraße","loc.dorf":"Dorf","bld.gericht":"Amtsgericht","bld.amt":"Landratsamt · Betreuungsbehörde","bld.rathaus":"Rathaus","bld.tabak":"Tabakladen","bld.bar":"Gasthaus „Zum Hirsch“","bld.parkgarage":"Parkgarage","bld.wohnblock":"Wohnblock (deine Wohnung)","bld.imbiss":"Imbiss","bld.supermarkt":"Supermarkt","bld.kirche":"Kirche","bld.wohnhaus":"Wohnhaus","bld.tankstelle":"Tankstelle","bld.rathaus_dorf":"Rathaus (Dorf)","bld.hof":"Bauernhof","bld.bauernhaus":"Bauernhaus","bld.pflegeheim":"Pflegeheim","bld.kapelle":"Kapelle","floor.single":"Erdgeschoss","floor.gericht.0":"EG – Eingangshalle","floor.gericht.1":"1. OG – Sitzungssaal","floor.gericht.2":"2. OG – Betreuungsgericht","floor.amt.0":"EG – Bürgerbüro","floor.amt.1":"1. OG – Betreuungsbehörde","floor.garage.0":"Ebene 0","floor.garage.1":"Ebene 1 (Dach)","floor.wohnblock.0":"EG – Hausflur","floor.wohnblock.1":"3. OG – Deine Wohnung","floor.heim.0":"EG – Empfang & Speisesaal","floor.heim.1":"1. OG – Wohnbereich","room.pforte":"Pforte","room.wartebereich":"Wartebereich","room.geschaeftsstelle":"Geschäftsstelle","room.rechtsantragstelle":"Rechtsantragstelle","room.flur":"Flur","room.sitzungssaal":"Sitzungssaal","room.richter":"Richterin","room.rechtspfleger":"Rechtspfleger","room.akten":"Aktenraum","room.buergerbuero":"Bürgerbüro","room.behoerde_leitung":"Leitung","room.behoerde_sachbearb":"Sachbearbeitung","room.kopierraum":"Kopierraum","room.einwohnermeldeamt":"Einwohnermeldeamt","room.trausaal":"Trausaal","room.tabak":"Lotto & Tabak","room.tresen":"Tresen","room.briefkaesten":"Briefkästen","room.hausflur":"Hausflur","room.kueche":"Küche","room.schlafzimmer":"Schlafzimmer","room.zimmer":"Bewohnerzimmer","room.aufenthalt":"Aufenthaltsraum","room.buergermeister":"Bürgermeister","room.stall":"Stall","room.parkdeck":"Parkdeck","prompt.enter":"[E] {name} betreten","prompt.closed":"[E] {name} (geschlossen)","prompt.car_enter":"[E/F] Ins Auto steigen","prompt.car_exit":"[E/F] Aussteigen","prompt.exit":"[E] Gebäude verlassen","prompt.elevator":"[E] Fahrstuhl rufen","prompt.ramp_up":"[E] Rampe hoch","prompt.ramp_down":"[E] Rampe runter","prompt.desk":"[E] An den Schreibtisch setzen","toast.closed":"{name}: noch geschlossen (kommt später).","toast.saved":"Spiel gespeichert.","toast.loaded":"Spielstand geladen.","toast.elevator":"Ding! {name}","toast.blocked":"Hier ist kein Platz zum Aussteigen.","menu.elevator":"Fahrstuhl – Etage wählen","menu.cancel":"Abbrechen","menu.current":"(hier)","hint.foot":"WASD/Pfeile/Stick: Gehen · Shift/A: Rennen · E/F/X/Y: Interagieren · C: Personalakte · H: Handy · Esc/P/Start: Pause","hint.car":"W/S/RT/LT: Gas/Bremse/Rückwärts · A/D/Stick: Lenken · Leertaste/B: Handbremse · E/F: Aussteigen · Esc/P: Pause","hint.interior":"WASD/Pfeile/Stick: Gehen · E/X/Y: Tür/Fahrstuhl/Aktion · C: Personalakte · H: Handy · Esc/P/Start: Pause","hint.menu":"↑/↓ oder 1–9: Wählen · Enter/A: Bestätigen · Esc/B: Abbrechen","desk.title":"Schreibtisch","desk.stub":`Hier liegen bald Akten, Post und Fristen.
(Kommt in Meilenstein 3.)`,"desk.close":"[E/Esc] Zurück","phone.title":"Handy","phone.mail":"Posteingang: 0 neue Mails","phone.stub":"Mails, Anrufe, Kalender und Bank-App kommen in Meilenstein 3.","phone.close":"[H] Handy wegstecken","hud.money":"Konto: {n} €","pause.render":"Darstellung: {v}","pause.shadows":"Schatten: {v}","render.pixel":"Pixel-Look (360p)","render.medium":"Mittel (540p)","render.sharp":"Scharf (volle Auflösung)","shadows.off":"Aus (schnellste)","shadows.low":"Niedrig","shadows.medium":"Mittel","shadows.high":"Hoch","create.title":"PERSONALBOGEN","create.az":"Antrag auf Zulassung als Berufsbetreuer · Az. XVII 0001/27 · Anlage 1","create.tab1":"Person","create.tab2":"Eigenschaften","create.tab3":"Fachwissen","create.personInfo":`Frisch studierter Sozialarbeiter, Vater eines Babys, Bruchbude im Wohnblock.
Name und Aussehen wählen (◀ ▶ ändern).`,"create.perkInfo":`Wähle genau {n} Eigenschaften ({k} von {n} gewählt). Jede bringt einen Vorteil UND einen Nachteil.
Eigenschaften gibt es nur jetzt – später nicht mehr änderbar.`,"create.skillInfo":`Verteile deine Startpunkte auf die Fachgebiete (noch {n} Punkte frei, max. 3 je Gebiet).
Skills steigen später durch Benutzung – unabhängig von den Eigenschaften.`,"create.name":"Name","create.look.skin":"Haut","create.look.hair":"Haarfarbe","create.look.hairStyle":"Frisur","create.look.coat":"Jacke","create.look.pants":"Hose","look.style.short":"kurz","look.style.long":"lang","look.style.bald":"Glatze","look.style.bun":"Dutt","create.picked":"GEWÄHLT","create.fromPerk":"durch Eigenschaft","create.back":"◂ Zurück","create.next":"Weiter ▸","create.done":"Unterschreiben & loslegen","create.stamp":"ZUGELASSEN","create.keys":"↑/↓ Zeile · ◀/▶ ändern · Enter wählen · Esc zurück · Maus geht auch","perk.charmant.name":"Charmant","perk.charmant.bonus":"Gesprächsführung +1, Ruf bei Klienten und Angehörigen +5","perk.charmant.malus":"Spendabel: Essen und Getränke kosten 30 % mehr (du gibst gern einen aus)","perk.fruehaufsteher.name":"Frühaufsteher","perk.fruehaufsteher.bonus":"Schlaf erholt 30 % mehr Energie","perk.fruehaufsteher.malus":"Ab 20 Uhr sinkt die Energie 70 % schneller","perk.dickesFell.name":"Dickes Fell","perk.dickesFell.bonus":"Belastung steigt 40 % langsamer","perk.dickesFell.malus":"Wirkt kalt: Gesprächsführung −1, Ruf bei Klienten −5","perk.sparfuchs.name":"Sparfuchs","perk.sparfuchs.bonus":"Alles kostet 20 % weniger","perk.sparfuchs.malus":"Kein Genießer: Essen, Getränke und Laster heben die Stimmung nur halb so viel","perk.aktenfresser.name":"Aktenfresser","perk.aktenfresser.bonus":"Recht & Verwaltung +1, lernt dort 50 % schneller","perk.aktenfresser.malus":"Bewegungsmuffel: Rennen kostet doppelt Energie, draußen sinkt die Stimmung","perk.strassenkind.name":"Straßenkind","perk.strassenkind.bonus":"Unterwelt +2 (kennt die richtigen Leute)","perk.strassenkind.malus":"Ruf bei Gericht −10 und Behörde −5","perk.feinesGehoer.name":"Feines Gehör","perk.feinesGehoer.bonus":"Stimmung sinkt 30 % langsamer, Gesprächsführung lernt 25 % schneller","perk.feinesGehoer.malus":"Schlager unerträglich: im Gasthaus sinkt die Stimmung","perk.kaffeejunkie.name":"Kaffeejunkie","perk.kaffeejunkie.bonus":"Kaffee gibt doppelt Energie","perk.kaffeejunkie.malus":"Hunger kommt 20 % schneller, jeder Kaffee +2 Belastung","perk.stammtisch.name":"Stammtischbruder","perk.stammtisch.bonus":"Im Gasthaus +50 % Stimmung, Netzwerk lernt 25 % schneller, Angehörige +5","perk.stammtisch.malus":"Chart-Radio unerträglich: im Tabakladen und im Amt sinkt die Stimmung","music.schlager":"Schlager","music.charts":"Chart-Radio","music.volksmusik":"Volksmusik","skill.talk":"Gesprächsführung","skill.clinical":"Klinisches Wissen","skill.law":"Recht & Verwaltung","skill.finance":"Finanzen","skill.network":"Netzwerk & Behörden","skill.underworld":"Unterwelt","val.money":"Geld","val.energy":"Energie","val.mood":"Stimmung","val.satiety":"Sättigung","val.strain":"Belastung","val.partner":"Partnerin","val.kids":"Kind","rep.court":"Gericht","rep.authority":"Betreuungsbehörde","rep.offices":"Ämter","rep.colleagues":"Kollegen","rep.clients":"Klienten","rep.relatives":"Angehörige","unit.min":"{n} Min","unit.h":"{n} Std","spot.bed":"Bett","spot.kitchen":"Küche","spot.family":"Wohnzimmer (Familie)","spot.desk":"Schreibtisch","spot.bar":"Tresen im Gasthaus","spot.coffee":"Kaffeeküche im Amt","spot.tabak":"Ladentheke","spot.court_office":"Geschäftsstelle Betreuungsgericht","spot.court_board":"Pforte & Aushang","spot.heim_dining":"Speisesaal","prompt.spot":"[E] {name}","action.sleep":"Schlafen (bis 7 Uhr, max. 10 Std)","action.nap":"Nickerchen","action.cook":"Etwas kochen","action.snack":"Schnell ein Brot","action.family":"Zeit mit Partnerin und Baby","action.study_law":"Betreuungsrecht pauken","action.study_clinical":"Fachbuch Psychiatrie lesen","action.finance_news":"Börsenkurse und Konto checken","action.desk_view":"Schreibtisch-Nahansicht","action.desk_view.hint":"Akten, Post, Fristen (Platzhalter, kommt in Meilenstein 3)","action.roast":"Schweinebraten essen","action.beer":"Ein Bier trinken","action.stammtisch":"Zum Stammtisch setzen","action.coffee":"Kaffee vom Automaten","action.smalltalk":"Smalltalk mit Sachbearbeitern","action.cigarettes":"Zigaretten kaufen und eine rauchen","action.lotto":"Lottoschein spielen","action.newspaper":"Zeitung kaufen und lesen","action.introduce_court":"Bei der Geschäftsstelle vorstellen","action.court_notice":"Gerichtsaushang lesen","action.heim_lunch":"Mittagessen mitessen","block.closed":"geschlossen","block.today":"heute schon","block.money":"zu wenig Geld","block.energy":"zu erschöpft","block.mood":"zu fertig","note.title":"Aktenvermerk","note.lottoWin":"LOTTO-GEWINN! +250 €","note.lottoLose":"Leider nichts gewonnen.","note.collapse":"Zusammengebrochen","toast.skillUp":"{skill} steigt auf Stufe {lvl}","toast.welcome":"Willkommen, {name}. Montag, 7 Uhr – null Klienten, 412 € auf dem Konto.","toast.collapse":"ZUSAMMENGEBROCHEN – du schläfst 3 Stunden, wo du stehst","warn.tired":"ERSCHÖPFT – schlafen oder Kaffee","warn.hungry":"HUNGRIG – etwas essen","warn.mood":"AM ENDE – Stimmung im Keller","pause.sheet":"Personalakte (C)","sheet.title":"PERSONALAKTE","sheet.az":"Az. XVII 0001/27 · Berufsbetreuer","sheet.values":"Werte","sheet.rep":"Ruf","sheet.skills":"Fachwissen (Skills)","sheet.perks":"Eigenschaften","sheet.level":"Stufe {n}","sheet.strainHidden":"(erkennbar ab Klinischem Wissen 3)","sheet.dislikes":"Unerträgliche Musik","sheet.close":"[C/Tab/Esc] Schließen · Die Zeit steht, solange die Akte offen ist","tag.version":"M2 (3D)"},I_={"title.subtitle":`Ein Betreuer-Lebenssimulator
Prototyp (3D) – Platzhaltergrafik`,"create.personInfo":`Frisch studierte Fachkraft der Sozialen Arbeit, {parent} eines Babys, mit {partner}, Bruchbude im Wohnblock.
Name und Aussehen wählen (◀ ▶ ändern).`,"create.gender":"Ich bin","create.gender.m":"Vater (er)","create.gender.f":"Mutter (sie)","create.partnerGender":"Mit","create.partnerGender.f":"Partnerin (Sandra)","create.partnerGender.m":"Partner (Markus)","word.parent.m":"Vater","word.parent.f":"Mutter","word.partner.f":"Partnerin","word.partner.m":"Partner","word.partnerName.f":"Sandra","word.partnerName.m":"Markus","val.partner.f":"Partnerin","val.partner.m":"Partner","action.family.f":"Zeit mit Partnerin und Baby","action.family.m":"Zeit mit Partner und Baby","block.notNow":"geht gerade nicht","toast.mail":"✉ Neue Mail: {t}","toast.msg":"☰ Nachricht von {t}","toast.post":"Post auf dem Schreibtisch: {t}","toast.form":"Neues Formular: {t}","toast.unpaid":"ABBUCHUNG GEPLATZT – offene Posten!","toast.pfaendung":"PFÄNDUNG – der Gerichtsvollzieher ist dran","hud.debts":"{n} offene Posten","phone.home":"Startbildschirm","phone.keys":"↑↓←→ Wählen · Enter Öffnen · Esc Zurück · H Weg","phone.from":"Von","phone.noMail":"Keine Mails.","phone.noMsg":"Keine Nachrichten.","phone.noCal":"Keine Termine.","app.mail":"Mail","app.msgs":"Chat","app.calls":"Telefon","app.cal":"Kalender","app.bank":"Bank","contact.agency":"Arbeitsagentur (Herr Kloiber)","contact.agency.info":"Gründungsberatung. Mo–Fr 8–16 Uhr.","contact.landlord":"Vermieter (Hausverwaltung Gschwendtner)","contact.landlord.info":"Hausverwaltung. Täglich 9–19 Uhr, angeblich.","contact.bank":"Sparkasse (Frau Brandl)","contact.bank.info":"Kundenberatung. Mo–Fr 8–18 Uhr.","contact.partner.info":"Immer erreichbar. Fast.","contact.bankapp":"Bank","call.reachable":"erreichbar","call.unreachable":"gerade nicht erreichbar","call.used":"schon erledigt","call.talk":"Anrufen (Gespräch)","call.talkSub":"Gespräch mit Antwortoptionen","call.partner.chat":"Kurz durchklingeln","call.partner.chat.res":"„Alles gut bei dir? Die Kleine schläft endlich.“","call.agency.askGrant":"Nach dem Gründungszuschuss fragen","call.agency.askGrant.res":"Warteschleife, dann: „Is in Bearbeitung.“ Immerhin kennt man dich jetzt.","call.landlord.defer":"Um Aufschub für die Miete bitten","call.landlord.defer.res":"„Na guad, a Woch. Aber dann!“ – die Mahnstufe wird zurückgesetzt.","call.landlord.mold":"Den Schimmel im Bad melden","call.landlord.mold.res":"„Lüften S’ halt mehr.“ Es tut trotzdem gut, es gesagt zu haben.","call.bank.advice":"Beratung: Budget für Selbstständige","call.bank.advice.res":"Frau Brandl erklärt dir Rücklagen, Dispo und Steuern. Du verstehst jetzt mehr.","cal.settle":"Abbuchung Fixkosten (ca. {v})","cal.form":"Frist: {form}","bank.balance":"Kontostand: {v}","bank.open":"Offene Posten: {v}","bank.pfaendung":"Kontopfändung läuft (30 % jeder Gutschrift)","bank.schufa":"Negativer Schufa-Eintrag","bank.stage.0":"offen – Lastschrift geplatzt","bank.stage.1":"1. Mahnung","bank.stage.2":"2. Mahnung","bank.stage.3":"Pfändung","bank.payAll":"Alle offenen Posten bezahlen","bank.weekly":"Wochenplan: Einnahmen und Fixkosten","bank.nextSettle":"Nächste Abrechnung: {d}, 06:00","bank.tx":"Umsätze","cost.rent":"Miete","cost.power":"Strom","cost.mobile":"Handyvertrag","cost.internet":"Internet","cost.car":"Auto (Versicherung, Steuer)","cost.fuel":"Sprit","cost.liability":"Haftpflicht","cost.proLiability":"Berufshaftpflicht","cost.kita":"Kita-Gebühr","cost.office":"Büromiete","cost.staff":"Gehalt Assistenz","tx.garnish":"Pfändung (Gerichtsvollzieher)","tx.spent":"Ausgabe","tx.received":"Gutschrift","tx.grant":"Gründungszuschuss","tx.debtPaid":"Nachzahlung: {what}","msg.bank.settle":"Wochenabrechnung KW {week}: +{inc} € / −{out} €. Kontostand {bal} €.","msg.bank.settleUnpaid":"Wochenabrechnung KW {week}: Lastschriften über {unpaid} € geplatzt! Kontostand {bal} €.","msg.partner.start":"Viel Glück an deinem ersten Tag! Und denk dran: Montag geht die Miete ab. ❤","mail.agency_grant.from":"Arbeitsagentur, Team Selbstständigkeit","mail.agency_grant.subj":"Gründungszuschuss – Antrag bis Freitag","mail.agency_grant.body":`Sehr geehrte Damen und Herren,
für den Gründungszuschuss (150 € pro Woche, 4 Wochen) benötigen wir den beiliegenden Antrag bis Freitag 18 Uhr.
Das Formular liegt auf Ihrem Schreibtisch.

Mit freundlichen Grüßen
Kloiber`,"mail.agency_grant_ok.from":"Arbeitsagentur, Team Selbstständigkeit","mail.agency_grant_ok.subj":"Bescheid: Gründungszuschuss bewilligt","mail.agency_grant_ok.body":`Ihr Antrag wurde bewilligt. Auszahlung jeweils montags, vier Wochen lang.
Bitte beachten Sie, dass ein Zuschuss kein Geschäftsmodell ist.`,"post.lease.title":"Mietvertrag (Kopie)","post.lease.from":"Hausverwaltung Gschwendtner","post.lease.body":`Wohnung 3. OG, 2 Zimmer, Küche, Bad (Schimmel inklusive).
Miete: {rent} € pro Woche, Abbuchung montags 06:00.
Dazu Strom, Internet, Handy, Auto und Versicherungen – siehe Bank-App, Wochenplan.

Geplatzte Lastschrift → Mahnung → 2. Mahnung → Pfändung.`,"post.mahnung1.title":"1. Mahnung: {what}","post.mahnung1.from":"Forderungsmanagement","post.mahnung1.body":`Ihre Zahlung für {what} ist ausgeblieben. Offen inkl. Mahngebühr: {amount} €.
Bitte zahlen Sie umgehend (Bank-App oder Kontoauszug).`,"post.mahnung1.stamp":"MAHNUNG","post.mahnung2.title":"2. Mahnung: {what}","post.mahnung2.from":"Inkasso Huber & Söhne","post.mahnung2.body":`Letzte Aufforderung! Offen: {amount} €.
Bei weiterer Nichtzahlung beantragen wir die Pfändung und einen Schufa-Eintrag.`,"post.mahnung2.stamp":"LETZTE MAHNUNG","post.pfaendung.title":"Pfändungs- und Überweisungsbeschluss","post.pfaendung.from":"Amtsgericht, Gerichtsvollzieherin Pröbstl","post.pfaendung.body":`Ihr Konto wird gepfändet. Von jeder Gutschrift gehen 30 % an die Gläubiger, bis alles bezahlt ist (offen: {amount} €).
Dazu ein negativer Schufa-Eintrag. Die Ämter wissen Bescheid. Peinlich für einen Betreuer, der fremde Finanzen ordnen soll.`,"post.pfaendung.stamp":"PFÄNDUNG","post.pfaendung_end.title":"Pfändung aufgehoben","post.pfaendung_end.from":"Amtsgericht","post.pfaendung_end.body":"Alle Forderungen sind beglichen. Die Pfändung ist aufgehoben. Der Schufa-Eintrag bleibt noch eine Weile.","post.form_returned.title":"Zurück wegen Formfehler: {form}","post.form_returned.from":"Sachbearbeitung","post.form_returned.body":`Ihr Formular „{form}“ ist unvollständig (Unterschrift an der falschen Stelle, Kreuz im falschen Kästchen).
Bitte erneut einreichen.`,"post.form_returned.stamp":"ZURÜCK","post.form_missed.title":"Frist versäumt: {form}","post.form_missed.from":"Sachbearbeitung","post.form_missed.body":"Die Frist für „{form}“ ist abgelaufen. Der Vorgang ist geschlossen.","post.form_missed.stamp":"FRIST ABGELAUFEN","form.gruendungszuschuss.title":"Antrag Gründungszuschuss","form.gruendungszuschuss.body":`Antrag auf Gründungszuschuss nach § 93 SGB III (fiktiv vereinfacht).
• Tragfähigkeitsbescheinigung: „Betreuungen? Klingt sicher.“
• Businessplan: 3 Seiten, davon 2 Hoffnung.

Bei Bewilligung: 150 € pro Woche, vier Wochen lang.`,"form.status.open":"offen","form.status.done":"eingereicht","form.status.missed":"Frist versäumt","form.careful":"Sorgfältig ausfüllen und stempeln","form.fast":"Schnell durchstempeln","form.noErr":"kein Fehlerrisiko","form.errChance":"{p} % Risiko Formfehler","form.ok":"Eingereicht. Stempel sitzt.","form.err":"Formfehler! Das Formular kommt zurück.","form.stampTitle":"Formular: {t}","desk.tab.post":"Post","desk.tab.forms":"Formulare","desk.tab.konto":"Konto","desk.empty.post":"Keine Post. Verdächtig ruhig.","desk.empty.forms":"Keine Formulare offen.","desk.empty.konto":"","desk.new":"NEU","desk.until":"Frist: {d}","desk.returned":"ZURÜCK","desk.open":"OFFEN","desk.formAz":"Vorgang Nr. {n}","desk.stampDone":"EINGEREICHT","desk.stampMissed":"VERSÄUMT","desk.statement":"Kontoauszug","desk.statementAz":"Sparkasse Landkreis, Girokonto","desk.stHead":"Datum                 Betrag      Verwendungszweck","desk.keys":"←/→ Ablage · ↑/↓ Blatt · Enter Öffnen/Ausführen · Esc Zurück/Aufstehen (Zeit steht, nur Erledigen kostet Zeit)","desk.stamps":"Stempel","desk.sticky":"NICHT VERGESSEN:","action.desk_view":"An den Schreibtisch setzen (Post, Formulare, Konto)"},L_={"dlg.intro_authority.start":"Ah, der Neuzugang. {name}, gell? Setzen S' Ihnen. Die Betreuungsbehörde freut sich immer über frisches Personal. Die letzten zwei sind nach drei Monaten ins Kloster beziehungsweise in die Frührente.","dlg.intro_authority.start.0":"Ich möchte mich als Berufsbetreuer vorstellen. Soziale Arbeit studiert, motiviert, belastbar.","dlg.intro_authority.start.1":"Kloster klingt nach geregelten Arbeitszeiten. Ist da noch was frei?","dlg.intro_authority.start.2":"Was zahlt ihr eigentlich so? Ich hab gehört, das ist ein Selbstläufer.","dlg.intro_authority.start.3":"Ich bin nicht zum Kaffeetrinken hier. Ich will Fälle. Heute.","dlg.intro_authority.start.4":"Ich kenne die Reform: Wunsch des Betreuten zuerst, Unterstützung vor Vertretung.","dlg.intro_authority.start.5":"(Lächeln) Ihre Pflanzen sind die einzigen in diesem Gebäude, die noch leben.","dlg.intro_authority.q1bad":"Aha. (Sie notiert etwas. Es ist nicht Ihr Name.) Na gut, eine Frage noch.","dlg.intro_authority.q1":"Die Prüfungsfrage, die ich allen stelle: Eine Klientin will ihr ganzes Erspartes ihrem Wellensittich vererben. Was machen Sie?","dlg.intro_authority.q1.0":"Ich kläre, ob sie das wirklich will und versteht. Ihr Wille zählt, solange sie sich nicht schadet.","dlg.intro_authority.q1.1":"Ich frage den Wellensittich nach seinen Absichten.","dlg.intro_authority.q1.2":"Ich bestimm das einfach. Dafür bin ich ja Betreuer.","dlg.intro_authority.q1.3":"Testieren ist höchstpersönlich – da habe ich gar nichts zu entscheiden. Bei Demenz klärt notfalls ein Gutachten die Testierfähigkeit.","dlg.intro_authority.good":"Das gefällt mir. Ich setze Sie auf die Liste. Stellen Sie sich noch beim Gericht vor – Richter Grollhuber, 2. OG. Ohne den geht nix.","dlg.intro_authority.ok":"Humor brauchen S' bei uns. Ich setze Sie auf die Liste. Gehen S' noch zum Richter Grollhuber, 2. OG im Amtsgericht.","dlg.intro_authority.bad":"Wir melden uns. Vielleicht. Stellen Sie sich trotzdem beim Gericht vor, Richter Grollhuber entscheidet am Ende.","dlg.intro_court.start":"(Ohne aufzuschauen) Wer sind Sie und warum stehen Sie in meinem Licht?","dlg.intro_court.start.0":"{name}, neu als Berufsbetreuer. Ich wollte mich vorstellen.","dlg.intro_court.start.1":"Ihr neuer Lieblingsbetreuer. Sie wissen es nur noch nicht.","dlg.intro_court.start.2":"Jemand, der Ihre Fälle besser führt als Ihre bisherigen Leute.","dlg.intro_court.start.3":"Frau Dr. Haberl-Wendl von der Behörde schickt mich.","dlg.intro_court.w1":"Das sagen alle. Die meisten liegen falsch.","dlg.intro_court.q1":"Mhm. Ich habe 340 Verfahren und einen Drucker, der seit 2019 „Papierstau“ sagt. Was können Sie, was andere nicht können?","dlg.intro_court.q1.0":"Pünktlich berichten. Vermögensverzeichnis, Jahresbericht – alles fristgerecht.","dlg.intro_court.q1.1":"Ich lese Akten, bevor ich anrufe. Und ich halte mich an Wohl und Wunsch des Betreuten, nicht an Bequemlichkeit.","dlg.intro_court.q1.2":"Ich kann gut mit Druckern.","dlg.intro_court.q1.3":"Ich bringe Kaffee mit, der nicht nach Akten schmeckt.","dlg.intro_court.good":"(Er schaut zum ersten Mal auf.) Gut. Fristen sind mir heilig. Wer sie versäumt, kriegt von mir keine Fälle mehr. Wir sehen uns.","dlg.intro_court.ok":"Na schön. Ich vergesse Sie wahrscheinlich bis morgen. Beweisen Sie mir das Gegenteil.","dlg.moosreiner_visit.start":"Ja grüß Gott! Sind Sie vom Postamt? Der Sepp kommt gleich heim, der ist nur beim Stammtisch. Mögen S' einen Kaffee? Ich hab keinen, aber ich mag Sie fragen.","dlg.moosreiner_visit.start.0":"Grüß Gott, Frau Moosreiner. Ich bin {name}, Ihr neuer Betreuer. Ich kümmere mich um Ihre Angelegenheiten.","dlg.moosreiner_visit.start.1":"Der Sepp beim Stammtisch – das klingt nach einem geselligen Mann. Erzählen Sie mir von ihm?","dlg.moosreiner_visit.start.2":"Vom Postamt? Fast. Ich bringe auch Briefe – nur meistens schlechte.","dlg.moosreiner_visit.start.3":"Frau Moosreiner, der Sepp ist seit 1998 tot.","dlg.moosreiner_visit.start.4":"Wir müssen über Ihr Konto reden. Jetzt.","dlg.moosreiner_visit.conf":"Betreuer? Ich brauch keinen Betreuer, ich hab ja den Bernd. Der Bernd ist so ein Guter. Der holt immer mein Geld von der Bank, für mein Grab, sagt er. Ein schönes Grab soll's werden.","dlg.moosreiner_visit.conf.0":"Wie oft holt der Bernd denn Geld?","dlg.moosreiner_visit.conf.1":"Geht es Ihnen gut hier im Heim?","dlg.moosreiner_visit.conf.2":"Ich komme bald wieder, Frau Moosreiner.","dlg.moosreiner_visit.sepp":"Der Sepp! Mei, der hat so schön Zither gespielt. Und gerechnet hat er, jeden Pfennig. Der hätt nie zugelassen, dass der Bernd so viel vom Konto holt. Für mein Grab, sagt der Bernd. Wie viele Gräber braucht denn ein Mensch?","dlg.moosreiner_visit.sepp.0":"Da passe ich jetzt drauf auf. Versprochen.","dlg.moosreiner_visit.sepp.1":"Geht es Ihnen gut hier im Heim?","dlg.moosreiner_visit.bernd":"Jeden Monat. Oder jede Woche? Er hat einen Zettel, da hab ich unterschrieben. Ich unterschreib alles, was der Bernd mir gibt, er ist ja Familie.","dlg.moosreiner_visit.bernd.0":"Danke, Frau Moosreiner. Das hilft mir sehr.","dlg.moosreiner_visit.bernd.1":"Familie ist das, was man sich nicht aussuchen kann.","dlg.moosreiner_visit.heim":"Das Essen ist kalt, und der Hansi singt nicht mehr. (Sie zeigt auf einen leeren Vogelkäfig.) Seit Jahren singt er nicht. Vielleicht ist er beleidigt.","dlg.moosreiner_visit.heim.0":"Ich spreche mit der Pflegeleitung übers Essen.","dlg.moosreiner_visit.heim.1":"Vielleicht singen Sie dem Hansi was vor? Manchmal braucht er nur einen Anfang.","dlg.moosreiner_visit.heim.2":"Der Hansi ist tot, Frau Moosreiner.","dlg.moosreiner_visit.sad":"(Sie schaut aus dem Fenster und sagt nichts mehr. Eine Pflegekraft schaut Sie böse an.)","dlg.moosreiner_visit.good":"Sie sind ein Netter. Kommen S' wieder, dann ist der Sepp vielleicht da.","dlg.moosreiner_visit.bad":"Der Besuch ist vorbei. Er hat sich nicht gut angefühlt.","dlg.moosreiner_visit.end":"Pfiat Gott! Grüßen S' mir den Sepp.","dlg.moosreiner_again.start":"Ach, der Herr von der Post! Haben S' Briefe für mich?","dlg.moosreiner_again.start.0":"Ich wollte nur schauen, wie es Ihnen geht. (Eine Weile zusammensitzen.)","dlg.moosreiner_again.start.1":"Heute nicht, Frau Moosreiner. Bis bald.","dlg.moosreiner_again.bye":"Schön war's. Der Hansi hat fast gesungen.","dlg.pdl_moosreiner.start":"Obermaier, Pflegedienstleitung. Machen S' schnell, mir fehlen heut drei Leute und der Kaffee. Um wen geht's?","dlg.pdl_moosreiner.start.0":"Um Frau Moosreiner. Ich bin ihr neuer Betreuer.","dlg.pdl_moosreiner.start.1":"Um Sie. Sie schauen aus, als bräuchten Sie selber einen Betreuer.","dlg.pdl_moosreiner.n1":"Die Moosreiner. Liebe Frau. Der Neffe, der Bernd, kommt immer am Monatsanfang, holt ihre EC-Karte aus der Schublade und ist eine Stunde später wieder da. Ich sag nix, ich bin nur die Pflege.","dlg.pdl_moosreiner.n1.0":"Danke. Ab sofort läuft das Geld nur noch über mich.","dlg.pdl_moosreiner.n1.1":"Sie sagen nix – aber aufgeschrieben haben Sie's schon, oder?","dlg.pdl_moosreiner.n1.2":"Und das lassen Sie einfach zu? Das ist Beihilfe!","dlg.pdl_moosreiner.notes":"(Sie zieht ein Heft aus der Kitteltasche.) Datum, Uhrzeit, Karte raus, Karte rein. Seit einem Jahr. Ich hab gewusst, dass irgendwann einer fragt.","dlg.pdl_moosreiner.angry":"Beihilfe? Ich hab vierzig Bewohner und elf Leute! Zeigen S' mir, wann ich da noch Detektiv spielen soll. (Im Gehen:) Und die Heimkosten sind auch nicht bezahlt. Sozialamt!","dlg.pdl_moosreiner.n2":"Gut. Und noch was: Die Heimkosten sind seit zwei Monaten nicht voll bezahlt. Wenn das so weitergeht, muss sie raus. Gehen S' zum Sozialamt, Hilfe zur Pflege beantragen. Der Pichlmaier, Bürgerbüro, Erdgeschoss im Landratsamt.","dlg.sozialamt_hzp.start":"Pichlmaier, Sozialamt. Nummer gezogen? (Es gibt keine Nummern.) Was kann ich für Sie tun?","dlg.sozialamt_hzp.start.0":"Hilfe zur Pflege für Frau Moosreiner, Pflegeheim St. Afra. Sie kann den Eigenanteil nicht mehr zahlen.","dlg.sozialamt_hzp.start.1":"Servus, Herr Pichlmaier. Man sagt, Sie sind der Einzige hier, der so einen Antrag in unter vier Wochen schafft.","dlg.sozialamt_hzp.start.2":"Ich brauch das heute. Die Frau fliegt sonst aus dem Heim.","dlg.sozialamt_hzp.n1":"Hilfe zur Pflege, Zwölftes Buch. Da brauch ich den Antrag, Einkommensnachweise, Kontoauszüge der letzten drei Monate, Bestattungsvorsorgevertrag falls vorhanden und Ihre Bestellungsurkunde. In dreifacher Ausfertigung. Spaß. Doppelt reicht.","dlg.sozialamt_hzp.n1.0":"Ich bringe alles. Danke.","dlg.sozialamt_hzp.n1.1":"Doppelt? Sie sind ja ein Revolutionär.","dlg.sozialamt_hzp.end":"Bearbeitungszeit … sagen wir … irgendwann. Wenn's schnell geht.","dlg.bernd_call.start":"Moosreiner. Bernd. Sagen Sie mal, haben Sie meine Vollmacht widerrufen? Ich kümmer mich seit Jahren um die Tante! Wer sind Sie überhaupt?","dlg.bernd_call.start.0":"Der gerichtlich bestellte Betreuer Ihrer Tante. Die Abhebungen müssen Sie mir erklären.","dlg.bernd_call.start.1":"Jemand, der Sie anzeigt, wenn Sie noch einmal ans Konto gehen.","dlg.bernd_call.start.2":"Ich habe die Kontoauszüge. Herausgabepflicht. Rückzahlung, oder ich gebe das an die Staatsanwaltschaft.","dlg.bernd_call.start.3":"Die Pflegeleitung hat jede Ihrer Abhebungen notiert. Datum, Uhrzeit. Wollen wir über Rückzahlung reden?","dlg.bernd_call.start.4":"Jemand, der weiß, dass eine PlayBox 5 kein Grabstein ist.","dlg.bernd_call.start.5":"Ach so, fürs Grab. Ja dann passt das schon.","dlg.bernd_call.explain":"Das … das war für die Tante! Die Konsole, das ist … Gedächtnistraining! Und das Wettbüro war ein Versehen.","dlg.bernd_call.explain.0":"Dann zahlen Sie die 1.538,90 € auf ihr Konto zurück, und wir vergessen das.","dlg.bernd_call.explain.1":"Erzählen Sie das dem Richter.","dlg.bernd_call.haggle":"Tausend. Mehr hab ich nicht. Ich hab ja auch Ausgaben.","dlg.bernd_call.haggle.0":"Einverstanden. Tausend, diese Woche.","dlg.bernd_call.haggle.1":"Alles. Oder Anzeige.","dlg.bernd_call.threat":"Sie drohen mir? Ich ruf jetzt beim Gericht an, Sie Frischling! Ich beschwer mich!","dlg.bernd_call.pay":"… Okay. Okay! Ich überweis es. Aber erzählen Sie das niemandem in der Familie.","dlg.bernd_call.stupid":"Sehen Sie, Sie verstehen das. Wir zwei werden uns gut verstehen.","dlg.bernd_call.end":"(Aufgelegt.)","dlg.idle.start":"","dtype.sensible":"vernünftig","dtype.witty":"witzig","dtype.stupid":"idiotisch","dtype.aggressive":"aggressiv","dtype.smart":"intelligent","dtype.special":"spezial","dtype.lie":"lügen","dtype.shady":"zwielichtig","dtype.leave":"gehen","dlg.keys":"↑/↓ oder 1–9 wählen · Enter antworten · Die Uhr steht, das Gespräch kostet am Ende Zeit","dlg.continue":"Weiter …","dlg.end":"(Gespräch beenden)","dlg.noteTitle":"Gespräch: {who}","word.you":"Du","word.call":"Telefonat","word.week":"Woche","prompt.talk":"[E] Sprechen mit {name}","toast.newCase":"NEUE BETREUUNG: {name}","npc.haberl":"Dr. Ingrid Haberl-Wendl","npc.haberl.role":"Leiterin Betreuungsbehörde","npc.grollhuber":"Richter Dr. Alois Grollhuber","npc.grollhuber.role":"Betreuungsrichter, Amtsgericht","npc.hildegard":"Hildegard Moosreiner","npc.hildegard.role":"Klientin, 84, Pflegeheim St. Afra","npc.obermaier":"Kreszenz Obermaier","npc.obermaier.role":"Pflegedienstleitung St. Afra","npc.pichlmaier":"Herr Pichlmaier","npc.pichlmaier.role":"Sozialamt, Bürgerbüro","npc.bernd":"Bernd Moosreiner","npc.bernd.role":"Neffe, Gebrauchtwagenhändler","idle.haberl":"Sie haben sich ja schon vorgestellt. Ich hab Sie auf der Liste. Ganz unten, aber auf der Liste.","idle.grollhuber":"(Er schaut nicht auf.) Fristen, {last}. Fristen.","idle.obermaier":"Ich hab keine Zeit, die Glocke läutet schon wieder. Zimmer 104 hat das Gebiss im Blumentopf versenkt.","idle.pichlmaier":"Ohne Antrag kein Bescheid. Ohne Bescheid kein Geld. Ohne Geld … keine Ahnung, das ist nicht mein Referat.","idle.hildegard":"Der Sepp kommt gleich.","idle.x":"…","desk.tab.akten":"Akten","desk.empty.akten":`Noch keine Klienten.
Stell dich bei der Betreuungsbehörde (Landratsamt, 1. OG) und beim Betreuungsgericht (Amtsgericht, 2. OG) vor.`,"desk.since":"seit {d}","desk.todo":"ZU TUN","case.lbl.client":"Betreute/r:","case.lbl.type":"Lage:","case.lbl.place":"Aufenthalt:","case.lbl.circles":"Aufgaben:","case.lbl.fee":"Pauschale:","case.lbl.tasks":"ERLEDIGEN","case.years":"Jahre","case.val.trust":"Vertrauen","case.val.wellbeing":"Wohlbefinden","case.val.finances":"Finanzen","case.fileTitle":"Betreuungsakte: {name}","case.az":"Az. {n} · Amtsgericht","circle.finance":"Vermögenssorge","circle.health":"Gesundheitssorge","circle.residence":"Aufenthaltsbestimmung","circle.authorities":"Behörden/Anträge","circle.housing":"Wohnungsangelegenheiten","circle.detention":"Unterbringung","case.moosreiner.client":"Hildegard Moosreiner","case.moosreiner.type":"Demenz (mittelgradig)","case.moosreiner.place":"Pflegeheim St. Afra (Dorf), 1. OG","case.moosreiner.summary":"Witwe, 84, lebt seit drei Jahren im Heim. Der Neffe Bernd hat eine Kontovollmacht. Die Heimkosten sind im Rückstand. Richter Grollhuber hat am Rand notiert: „Genauer hinschauen.“","task.moosreiner.visit":"Visite im Pflegeheim (Dorf, 1. OG)","task.moosreiner.statement":"Kontoauszug prüfen (Schreibtisch, Akten)","task.moosreiner.pdl":"Mit der Pflegedienstleitung sprechen (Heim, EG)","task.moosreiner.revoke":"Kontovollmacht widerrufen (Formular)","task.moosreiner.bernd":"Mit dem Neffen klären (er wird anrufen)","task.moosreiner.hzp":"Hilfe zur Pflege beim Sozialamt beantragen (Landratsamt, EG)","task.moosreiner.vv":"Vermögensverzeichnis ans Gericht (Formular, Frist!)","doc.moosreiner.konto.title":"Kontoauszug Oktober (Moosreiner)","doc.moosreiner.konto.0":"Rente DRV","doc.moosreiner.konto.1":"Pflegeheim St. Afra, Eigenanteil","doc.moosreiner.konto.2":"Barabhebung Geldautomat Moosbrunn-Süd","doc.moosreiner.konto.3":"Rundfunkbeitrag","doc.moosreiner.konto.4":"Apotheke am Markt","doc.moosreiner.konto.5":"Elektro Mayer: Spielkonsole „PlayBox 5“","doc.moosreiner.konto.6":"Friseur im Heim","doc.moosreiner.konto.7":"Barabhebung Geldautomat Moosbrunn-Süd","doc.moosreiner.konto.8":"Online-Wettbüro „TipTop“","doc.moosreiner.konto.9":"Fußpflege","doc.moosreiner.konto.10":"Gutschrift Telekom","doc.moosreiner.konto.hint":"(Finanzen 3) Auffällig: Barabhebungen in Moosbrunn-Süd – Frau Moosreiner verlässt das Heim nie.","doc.head":"Datum   Betrag       Buchungstext","doc.markHint":"Verdächtige Buchungen anklicken/markieren (Enter)","doc.finish":"Prüfung abschließen und abheften","doc.marked":"{n} markiert","doc.unchecked":"noch nicht geprüft","doc.checked.all":"Geprüft: alle Ungereimtheiten gefunden.","doc.checked.some":"Geprüft: einiges gefunden, nicht alles.","doc.checked.none":"Geprüft: nichts Auffälliges gefunden (wirklich?).","doc.result":"Treffer {hit}/{total}, Fehlalarme {wrong}","doc.stamp":"GEPRÜFT","note.vvSloppy":"Vermögensverzeichnis ohne geprüften Kontoauszug – das merkt der Rechtspfleger.","tx.caseFee":"Fallpauschale {name}","close.done":"abgeschlossen","close.change":"Betreuerwechsel","close.revoked":"entzogen","form.vermoegensverzeichnis.title":"Vermögensverzeichnis ({client})","form.vermoegensverzeichnis.body":`Vermögensverzeichnis für das Betreuungsgericht: Konten, Rente, Heimkosten, Wertsachen (ein Ehering, ein Kanarienvogelkäfig).
Tipp: Erst den Kontoauszug prüfen, sonst steht Unsinn drin.`,"form.kontovollmacht_widerruf.title":"Widerruf der Kontovollmacht (Moosreiner)","form.kontovollmacht_widerruf.body":`An die Sparkasse: Die Kontovollmacht für Herrn Bernd Moosreiner wird mit sofortiger Wirkung widerrufen. Verfügungen nur noch durch den Betreuer.
Der Neffe wird das nicht lustig finden.`,"form.hzp_antrag.title":"Antrag Hilfe zur Pflege (Moosreiner)","form.hzp_antrag.body":"Antrag auf Hilfe zur Pflege beim Sozialamt: Einkommen (Rente), Heimkosten, Vermögen (fast keins mehr, siehe Neffe). Anlagen: alles, doppelt.","mail.court_assign_moosreiner.from":"Amtsgericht – Betreuungsgericht","mail.court_assign_moosreiner.subj":"Beschluss: Bestellung zum Berufsbetreuer (Az. XVII 0412/27)","mail.court_assign_moosreiner.body":`Sie werden zum Betreuer bestellt für:
Hildegard Moosreiner, geb. 1942, Pflegeheim St. Afra.
Aufgabenkreise: Vermögenssorge, Gesundheitssorge, Aufenthaltsbestimmung.

Bitte legen Sie binnen 10 Tagen ein Vermögensverzeichnis vor. Die Akte liegt auf Ihrem Schreibtisch.

Handschriftlich: „Der Neffe hat Kontovollmacht. Schauen Sie da mal genauer hin. – G.“`,"contact.court":"Amtsgericht","post.hzp_ok.title":"Bescheid: Hilfe zur Pflege bewilligt","post.hzp_ok.from":"Landratsamt, Sozialamt","post.hzp_ok.body":`Für Frau Moosreiner wird Hilfe zur Pflege bewilligt. Der Heimplatz ist gesichert.
Gez. Pichlmaier (nach nur elf Tagen, ein Rekord)`,"post.hzp_ok.stamp":"BEWILLIGT","post.court_vv_missed.title":"Erinnerung: Vermögensverzeichnis fehlt","post.court_vv_missed.from":"Amtsgericht, Rechtspflegerin Zankl","post.court_vv_missed.body":"Das Vermögensverzeichnis ist überfällig. Der Richter ist „not amused“. Bitte umgehend nachreichen.","post.court_vv_missed.stamp":"ÜBERFÄLLIG","post.client_change.title":"Antrag auf Betreuerwechsel: {name}","post.client_change.from":"Amtsgericht","post.client_change.body":"{name} hat beim Gericht einen anderen Betreuer verlangt. Wenn sich das Vertrauen in drei Tagen nicht bessert, wird die Betreuung abgegeben.","post.client_change.stamp":"WECHSEL?","post.case_closed_done.title":"Betreuung abgeschlossen: {name}","post.case_closed_done.from":"Amtsgericht","post.case_closed_done.body":"Die Betreuung für {name} ist beendet ({reason}). Danke für Ihre Arbeit.","post.case_closed_lost.title":"Betreuung entzogen: {name}","post.case_closed_lost.from":"Amtsgericht","post.case_closed_lost.body":"Die Betreuung für {name} wird abgegeben ({reason}). Die Pauschale entfällt.","post.case_closed_lost.stamp":"ENTZOGEN","hint.interior":"WASD/Pfeile/Stick: Gehen · E/X/Y: Tür/Fahrstuhl/Aktion/Sprechen · C: Personalakte · H: Handy · Esc/P/Start: Pause"},U_={"lang.name":"English","title.name":"AKTE BETREUUNG","title.subtitle":`A legal guardian life simulator
Milestone 2 (3D) – character, values, time · placeholder art`,"title.stamp":"PROTOTYPE","title.fileno":"File XVII 0001/27 · Guardianship matter","title.new":"New Game","title.load":"Load","title.noSave":"Load (no save)","title.lang":"Language: {lang}","title.controls":"Arrows/WASD + Enter, mouse or controller","title.footer":"CryptomanX Games · All cases are fictional","pause.title":"PAUSED","pause.resume":"Resume","pause.save":"Save","pause.load":"Load","pause.toTitle":"Back to title","wd.mon":"Monday","wd.tue":"Tuesday","wd.wed":"Wednesday","wd.thu":"Thursday","wd.fri":"Friday","wd.sat":"Saturday","wd.sun":"Sunday","hud.day":"Day {n}","loc.kreisstadt":"County town","loc.landstrasse":"State road","loc.dorf":"Village","bld.gericht":"District Court","bld.amt":"District Office · Guardianship Authority","bld.rathaus":"Town Hall","bld.tabak":"Tobacco shop","bld.bar":"Inn “Zum Hirsch”","bld.parkgarage":"Parking garage","bld.wohnblock":"Apartment block (your flat)","bld.imbiss":"Snack bar","bld.supermarkt":"Supermarket","bld.kirche":"Church","bld.wohnhaus":"House","bld.tankstelle":"Gas station","bld.rathaus_dorf":"Village hall","bld.hof":"Farm","bld.bauernhaus":"Farmhouse","bld.pflegeheim":"Care home","bld.kapelle":"Chapel","floor.single":"Ground floor","floor.gericht.0":"GF – Entrance hall","floor.gericht.1":"1st floor – Courtroom","floor.gericht.2":"2nd floor – Guardianship court","floor.amt.0":"GF – Citizens' office","floor.amt.1":"1st floor – Guardianship authority","floor.garage.0":"Level 0","floor.garage.1":"Level 1 (roof)","floor.wohnblock.0":"GF – Hallway","floor.wohnblock.1":"3rd floor – Your flat","floor.heim.0":"GF – Reception & dining","floor.heim.1":"1st floor – Residents","room.pforte":"Gatehouse","room.wartebereich":"Waiting area","room.geschaeftsstelle":"Registry","room.rechtsantragstelle":"Legal applications","room.flur":"Hallway","room.sitzungssaal":"Courtroom","room.richter":"Judge","room.rechtspfleger":"Judicial officer","room.akten":"File room","room.buergerbuero":"Citizens' office","room.behoerde_leitung":"Head of office","room.behoerde_sachbearb":"Case workers","room.kopierraum":"Copy room","room.einwohnermeldeamt":"Registration office","room.trausaal":"Wedding hall","room.tabak":"Lottery & tobacco","room.tresen":"Bar counter","room.briefkaesten":"Mailboxes","room.hausflur":"Hallway","room.kueche":"Kitchen","room.schlafzimmer":"Bedroom","room.zimmer":"Resident rooms","room.aufenthalt":"Day room","room.buergermeister":"Mayor","room.stall":"Stable","room.parkdeck":"Parking deck","prompt.enter":"[E] Enter {name}","prompt.closed":"[E] {name} (closed)","prompt.car_enter":"[E/F] Get in the car","prompt.car_exit":"[E/F] Get out","prompt.exit":"[E] Leave building","prompt.elevator":"[E] Call elevator","prompt.ramp_up":"[E] Ramp up","prompt.ramp_down":"[E] Ramp down","prompt.desk":"[E] Sit down at the desk","toast.closed":"{name}: still closed (coming later).","toast.saved":"Game saved.","toast.loaded":"Save loaded.","toast.elevator":"Ding! {name}","toast.blocked":"No room to get out here.","menu.elevator":"Elevator – choose floor","menu.cancel":"Cancel","menu.current":"(here)","hint.foot":"WASD/arrows/stick: walk · Shift/A: run · E/F/X/Y: interact · C: personnel file · H: phone · Esc/P/Start: pause","hint.car":"W/S/RT/LT: gas/brake/reverse · A/D/stick: steer · Space/B: handbrake · E/F: get out · Esc/P: pause","hint.interior":"WASD/arrows/stick: walk · E/X/Y: door/elevator/action · C: personnel file · H: phone · Esc/P/Start: pause","hint.menu":"↑/↓ or 1–9: select · Enter/A: confirm · Esc/B: cancel","desk.title":"Desk","desk.stub":`Case files, mail and deadlines will be here.
(Coming in milestone 3.)`,"desk.close":"[E/Esc] Back","phone.title":"Phone","phone.mail":"Inbox: 0 new mails","phone.stub":"Mails, calls, calendar and bank app arrive in milestone 3.","phone.close":"[H] Put phone away","hud.money":"Account: {n} €","pause.render":"Display: {v}","pause.shadows":"Shadows: {v}","render.pixel":"Pixel look (360p)","render.medium":"Medium (540p)","render.sharp":"Sharp (full resolution)","shadows.off":"Off (fastest)","shadows.low":"Low","shadows.medium":"Medium","shadows.high":"High","create.title":"PERSONNEL FORM","create.az":"Application for admission as professional guardian · File XVII 0001/27 · Annex 1","create.tab1":"Person","create.tab2":"Traits","create.tab3":"Expertise","create.personInfo":`Freshly graduated social worker, father of a baby, run-down flat in the tower block.
Choose name and look (◀ ▶ to change).`,"create.perkInfo":`Pick exactly {n} traits ({k} of {n} chosen). Each brings a bonus AND a drawback.
Traits can only be chosen now – they can't be changed later.`,"create.skillInfo":`Spend your starting points on the skill areas ({n} points left, max. 3 per area).
Skills grow later by using them – independent of your traits.`,"create.name":"Name","create.look.skin":"Skin","create.look.hair":"Hair colour","create.look.hairStyle":"Hairstyle","create.look.coat":"Jacket","create.look.pants":"Trousers","look.style.short":"short","look.style.long":"long","look.style.bald":"bald","look.style.bun":"bun","create.picked":"CHOSEN","create.fromPerk":"from trait","create.back":"◂ Back","create.next":"Next ▸","create.done":"Sign & start","create.stamp":"APPROVED","create.keys":"↑/↓ row · ◀/▶ change · Enter select · Esc back · mouse works too","perk.charmant.name":"Charming","perk.charmant.bonus":"Conversation +1, reputation with clients and relatives +5","perk.charmant.malus":"Generous: food and drinks cost 30% more (you like to buy a round)","perk.fruehaufsteher.name":"Early bird","perk.fruehaufsteher.bonus":"Sleep restores 30% more energy","perk.fruehaufsteher.malus":"After 8 pm energy drops 70% faster","perk.dickesFell.name":"Thick skin","perk.dickesFell.bonus":"Strain rises 40% slower","perk.dickesFell.malus":"Seems cold: conversation −1, reputation with clients −5","perk.sparfuchs.name":"Penny-pincher","perk.sparfuchs.bonus":"Everything costs 20% less","perk.sparfuchs.malus":"No connoisseur: food, drinks and vices lift mood only half as much","perk.aktenfresser.name":"File devourer","perk.aktenfresser.bonus":"Law & administration +1, learns it 50% faster","perk.aktenfresser.malus":"Couch potato: running costs double energy, mood drops outdoors","perk.strassenkind.name":"Street kid","perk.strassenkind.bonus":"Underworld +2 (knows the right people)","perk.strassenkind.malus":"Reputation with the court −10 and the authority −5","perk.feinesGehoer.name":"Fine ear","perk.feinesGehoer.bonus":"Mood drops 30% slower, conversation learns 25% faster","perk.feinesGehoer.malus":"Can't stand Schlager: mood drops in the inn","perk.kaffeejunkie.name":"Coffee junkie","perk.kaffeejunkie.bonus":"Coffee gives double energy","perk.kaffeejunkie.malus":"Hunger comes 20% faster, every coffee +2 strain","perk.stammtisch.name":"Regulars' table","perk.stammtisch.bonus":"+50% mood in the inn, networking learns 25% faster, relatives +5","perk.stammtisch.malus":"Can't stand chart radio: mood drops in the tobacco shop and the office","music.schlager":"Schlager","music.charts":"chart radio","music.volksmusik":"folk music","skill.talk":"Conversation","skill.clinical":"Clinical knowledge","skill.law":"Law & administration","skill.finance":"Finance","skill.network":"Network & authorities","skill.underworld":"Underworld","val.money":"Money","val.energy":"Energy","val.mood":"Mood","val.satiety":"Fullness","val.strain":"Strain","val.partner":"Partner","val.kids":"Child","rep.court":"Court","rep.authority":"Guardianship auth.","rep.offices":"Offices","rep.colleagues":"Colleagues","rep.clients":"Clients","rep.relatives":"Relatives","unit.min":"{n} min","unit.h":"{n} h","spot.bed":"Bed","spot.kitchen":"Kitchen","spot.family":"Living room (family)","spot.desk":"Desk","spot.bar":"Bar counter","spot.coffee":"Office kitchenette","spot.tabak":"Shop counter","spot.court_office":"Guardianship court registry","spot.court_board":"Porter & notice board","spot.heim_dining":"Dining hall","prompt.spot":"[E] {name}","action.sleep":"Sleep (until 7 am, max. 10 h)","action.nap":"Nap","action.cook":"Cook something","action.snack":"Quick sandwich","action.family":"Time with partner and baby","action.study_law":"Cram guardianship law","action.study_clinical":"Read psychiatry textbook","action.finance_news":"Check stocks and account","action.desk_view":"Desk close-up","action.desk_view.hint":"Files, mail, deadlines (placeholder, coming in milestone 3)","action.roast":"Eat roast pork","action.beer":"Have a beer","action.stammtisch":"Join the regulars' table","action.coffee":"Vending machine coffee","action.smalltalk":"Small talk with the clerks","action.cigarettes":"Buy cigarettes and smoke one","action.lotto":"Play the lottery","action.newspaper":"Buy and read the paper","action.introduce_court":"Introduce yourself at the registry","action.court_notice":"Read the court notices","action.heim_lunch":"Join lunch","block.closed":"closed","block.today":"done today","block.money":"not enough money","block.energy":"too exhausted","block.mood":"too worn out","note.title":"File note","note.lottoWin":"LOTTERY WIN! +250 €","note.lottoLose":"No luck this time.","note.collapse":"Collapsed","toast.skillUp":"{skill} rises to level {lvl}","toast.welcome":"Welcome, {name}. Monday, 7 am – zero clients, 412 € in the account.","toast.collapse":"COLLAPSED – you sleep 3 hours right where you are","warn.tired":"EXHAUSTED – sleep or coffee","warn.hungry":"HUNGRY – eat something","warn.mood":"AT THE END – mood rock bottom","pause.sheet":"Personnel file (C)","sheet.title":"PERSONNEL FILE","sheet.az":"File XVII 0001/27 · professional guardian","sheet.values":"Values","sheet.rep":"Reputation","sheet.skills":"Expertise (skills)","sheet.perks":"Traits","sheet.level":"level {n}","sheet.strainHidden":"(visible from clinical knowledge 3)","sheet.dislikes":"Unbearable music","sheet.close":"[C/Tab/Esc] close · time stands still while the file is open","tag.version":"M2 (3D)"},N_={"title.subtitle":`A legal guardian life simulator
Prototype (3D) – placeholder art`,"create.personInfo":`Freshly graduated social worker, {parent} of a baby, living with your {partner} in a run-down flat in the tower block.
Choose name and look (◀ ▶ to change).`,"create.gender":"I am","create.gender.m":"Father (he)","create.gender.f":"Mother (she)","create.partnerGender":"With","create.partnerGender.f":"Partner (Sandra)","create.partnerGender.m":"Partner (Markus)","word.parent.m":"father","word.parent.f":"mother","word.partner.f":"partner","word.partner.m":"partner","word.partnerName.f":"Sandra","word.partnerName.m":"Markus","val.partner.f":"Partner","val.partner.m":"Partner","action.family.f":"Time with Sandra and the baby","action.family.m":"Time with Markus and the baby","block.notNow":"not possible right now","toast.mail":"✉ New mail: {t}","toast.msg":"☰ Message from {t}","toast.post":"Mail on your desk: {t}","toast.form":"New form: {t}","toast.unpaid":"DIRECT DEBIT BOUNCED – open items!","toast.pfaendung":"GARNISHMENT – the bailiff is on it","hud.debts":"{n} open items","phone.home":"Home","phone.keys":"↑↓←→ select · Enter open · Esc back · H away","phone.from":"From","phone.noMail":"No mails.","phone.noMsg":"No messages.","phone.noCal":"No appointments.","app.mail":"Mail","app.msgs":"Chat","app.calls":"Phone","app.cal":"Calendar","app.bank":"Bank","contact.agency":"Employment agency (Mr Kloiber)","contact.agency.info":"Start-up advice. Mon–Fri 8 am–4 pm.","contact.landlord":"Landlord (Gschwendtner property mgmt)","contact.landlord.info":"Property management. Daily 9 am–7 pm, allegedly.","contact.bank":"Savings bank (Ms Brandl)","contact.bank.info":"Customer advice. Mon–Fri 8 am–6 pm.","contact.partner.info":"Always reachable. Almost.","contact.bankapp":"Bank","call.reachable":"reachable","call.unreachable":"not reachable right now","call.used":"already done","call.talk":"Call (conversation)","call.talkSub":"conversation with answer options","call.partner.chat":"Quick call","call.partner.chat.res":'"All good with you? The little one finally sleeps."',"call.agency.askGrant":"Ask about the start-up grant","call.agency.askGrant.res":`Hold music, then: "It's being processed." At least they know you now.`,"call.landlord.defer":"Ask for a rent extension","call.landlord.defer.res":'"Alright, one week. But then!" – the dunning level is reset.',"call.landlord.mold":"Report the mould in the bathroom","call.landlord.mold.res":'"Just air the place more." Still feels good to have said it.',"call.bank.advice":"Advice: budgeting for the self-employed","call.bank.advice.res":"Ms Brandl explains reserves, overdrafts and taxes. You understand more now.","cal.settle":"Fixed costs debited (approx. {v})","cal.form":"Deadline: {form}","bank.balance":"Balance: {v}","bank.open":"Open items: {v}","bank.pfaendung":"Account garnishment running (30% of every credit)","bank.schufa":"Negative credit record","bank.stage.0":"open – direct debit bounced","bank.stage.1":"1st reminder","bank.stage.2":"2nd reminder","bank.stage.3":"garnishment","bank.payAll":"Pay all open items","bank.weekly":"Weekly plan: income and fixed costs","bank.nextSettle":"Next settlement: {d}, 06:00","bank.tx":"Transactions","cost.rent":"Rent","cost.power":"Electricity","cost.mobile":"Phone contract","cost.internet":"Internet","cost.car":"Car (insurance, tax)","cost.fuel":"Fuel","cost.liability":"Liability insurance","cost.proLiability":"Professional liability","cost.kita":"Daycare fee","cost.office":"Office rent","cost.staff":"Assistant salary","tx.garnish":"Garnishment (bailiff)","tx.spent":"Expense","tx.received":"Credit","tx.grant":"Start-up grant","tx.debtPaid":"Back payment: {what}","msg.bank.settle":"Weekly statement wk {week}: +{inc} € / −{out} €. Balance {bal} €.","msg.bank.settleUnpaid":"Weekly statement wk {week}: debits of {unpaid} € bounced! Balance {bal} €.","msg.partner.start":"Good luck on your first day! And remember: rent goes out on Monday. ❤","mail.agency_grant.from":"Employment agency, self-employment team","mail.agency_grant.subj":"Start-up grant – apply by Friday","mail.agency_grant.body":`Dear Sir or Madam,
for the start-up grant (150 € per week, 4 weeks) we need the enclosed application by Friday 6 pm.
The form is on your desk.

Kind regards
Kloiber`,"mail.agency_grant_ok.from":"Employment agency, self-employment team","mail.agency_grant_ok.subj":"Notice: start-up grant approved","mail.agency_grant_ok.body":`Your application has been approved. Paid every Monday for four weeks.
Please note that a grant is not a business model.`,"post.lease.title":"Tenancy agreement (copy)","post.lease.from":"Gschwendtner property management","post.lease.body":`Flat on the 3rd floor, 2 rooms, kitchen, bathroom (mould included).
Rent: {rent} € per week, debited Mondays 06:00.
Plus electricity, internet, phone, car and insurances – see bank app, weekly plan.

Bounced debit → reminder → 2nd reminder → garnishment.`,"post.mahnung1.title":"1st reminder: {what}","post.mahnung1.from":"Receivables management","post.mahnung1.body":`Your payment for {what} is missing. Open incl. reminder fee: {amount} €.
Please pay immediately (bank app or statement).`,"post.mahnung1.stamp":"REMINDER","post.mahnung2.title":"2nd reminder: {what}","post.mahnung2.from":"Huber & Sons debt collection","post.mahnung2.body":`Final demand! Open: {amount} €.
If you don't pay we will apply for garnishment and a credit record entry.`,"post.mahnung2.stamp":"FINAL DEMAND","post.pfaendung.title":"Garnishment order","post.pfaendung.from":"District court, bailiff Pröbstl","post.pfaendung.body":`Your account is being garnished. 30% of every credit goes to the creditors until everything is paid (open: {amount} €).
Plus a negative credit record. The authorities have been informed. Embarrassing for a guardian who is supposed to sort out other people's finances.`,"post.pfaendung.stamp":"GARNISHMENT","post.pfaendung_end.title":"Garnishment lifted","post.pfaendung_end.from":"District court","post.pfaendung_end.body":"All claims are settled. The garnishment is lifted. The credit record stays for a while.","post.form_returned.title":"Returned, form error: {form}","post.form_returned.from":"Case worker","post.form_returned.body":`Your form "{form}" is incomplete (signature in the wrong place, cross in the wrong box).
Please resubmit.`,"post.form_returned.stamp":"RETURNED","post.form_missed.title":"Deadline missed: {form}","post.form_missed.from":"Case worker","post.form_missed.body":'The deadline for "{form}" has expired. The case is closed.',"post.form_missed.stamp":"DEADLINE EXPIRED","form.gruendungszuschuss.title":"Start-up grant application","form.gruendungszuschuss.body":`Application for a start-up grant (fictionally simplified).
• Viability certificate: "Guardianships? Sounds safe."
• Business plan: 3 pages, 2 of them hope.

If approved: 150 € per week for four weeks.`,"form.status.open":"open","form.status.done":"submitted","form.status.missed":"deadline missed","form.careful":"Fill in carefully and stamp","form.fast":"Rush it through","form.noErr":"no risk of errors","form.errChance":"{p}% risk of a form error","form.ok":"Submitted. Stamp in place.","form.err":"Form error! The form comes back.","form.stampTitle":"Form: {t}","desk.tab.post":"Mail","desk.tab.forms":"Forms","desk.tab.konto":"Account","desk.empty.post":"No mail. Suspiciously quiet.","desk.empty.forms":"No open forms.","desk.empty.konto":"","desk.new":"NEW","desk.until":"Due: {d}","desk.returned":"RETURNED","desk.open":"OPEN","desk.formAz":"File no. {n}","desk.stampDone":"SUBMITTED","desk.stampMissed":"MISSED","desk.statement":"Bank statement","desk.statementAz":"County savings bank, current account","desk.stHead":"Date                  Amount      Reference","desk.keys":"←/→ tray · ↑/↓ sheet · Enter open/do · Esc back/stand up (time stops, only doing things costs time)","desk.stamps":"Stamps","desk.sticky":"DON'T FORGET:","action.desk_view":"Sit down at the desk (mail, forms, account)"},F_={"dlg.intro_authority.start":"Ah, the new one. {name}, right? Have a seat. The guardianship authority always welcomes fresh staff. The last two left after three months – one for a monastery, one for early retirement.","dlg.intro_authority.start.0":"I'd like to introduce myself as a professional guardian. Social work degree, motivated, resilient.","dlg.intro_authority.start.1":"A monastery sounds like regular working hours. Any vacancies?","dlg.intro_authority.start.2":"So what do you guys pay? I heard this job runs itself.","dlg.intro_authority.start.3":"I'm not here for coffee. I want cases. Today.","dlg.intro_authority.start.4":"I know the reform: the client's wishes first, support before representation.","dlg.intro_authority.start.5":"(Smile) Your plants are the only living things in this building.","dlg.intro_authority.q1bad":"I see. (She writes something down. It isn't your name.) Fine, one more question.","dlg.intro_authority.q1":"The test question I ask everyone: a client wants to leave all her savings to her budgie. What do you do?","dlg.intro_authority.q1.0":"I find out whether she really wants and understands it. Her will counts as long as she doesn't harm herself.","dlg.intro_authority.q1.1":"I ask the budgie about his intentions.","dlg.intro_authority.q1.2":"I just decide. That's what a guardian is for.","dlg.intro_authority.q1.3":"Making a will is strictly personal – I have no say. With dementia, an expert opinion can clarify her capacity if needed.","dlg.intro_authority.good":"I like that. I'll put you on the list. Go introduce yourself at the court too – Judge Grollhuber, 2nd floor. Nothing happens without him.","dlg.intro_authority.ok":"You'll need humour here. I'll put you on the list. Go see Judge Grollhuber, 2nd floor of the court.","dlg.intro_authority.bad":"We'll be in touch. Maybe. Go introduce yourself at the court anyway – Judge Grollhuber decides in the end.","dlg.intro_court.start":"(Without looking up) Who are you and why are you standing in my light?","dlg.intro_court.start.0":"{name}, new professional guardian. I wanted to introduce myself.","dlg.intro_court.start.1":"Your new favourite guardian. You just don't know it yet.","dlg.intro_court.start.2":"Someone who'll run your cases better than your current people.","dlg.intro_court.start.3":"Dr Haberl-Wendl from the authority sent me.","dlg.intro_court.w1":"They all say that. Most of them are wrong.","dlg.intro_court.q1":`Hm. I have 340 proceedings and a printer that has said "paper jam" since 2019. What can you do that others can't?`,"dlg.intro_court.q1.0":"Report on time. Asset inventory, annual report – all by the deadline.","dlg.intro_court.q1.1":"I read files before I call. And I follow the client's welfare and wishes, not convenience.","dlg.intro_court.q1.2":"I'm good with printers.","dlg.intro_court.q1.3":"I bring coffee that doesn't taste like files.","dlg.intro_court.good":"(He looks up for the first time.) Good. Deadlines are sacred to me. Miss them and you get no more cases from me. We'll see each other.","dlg.intro_court.ok":"Fine. I'll probably forget you by tomorrow. Prove me wrong.","dlg.moosreiner_visit.start":"Well, hello there! Are you from the post office? Sepp will be home soon, he's just at the pub. Would you like a coffee? I don't have any, but I like asking.","dlg.moosreiner_visit.start.0":"Hello, Mrs Moosreiner. I'm {name}, your new guardian. I'll take care of your affairs.","dlg.moosreiner_visit.start.1":"Sepp at the pub – sounds like a sociable man. Will you tell me about him?","dlg.moosreiner_visit.start.2":"From the post office? Almost. I bring letters too – mostly bad ones.","dlg.moosreiner_visit.start.3":"Mrs Moosreiner, Sepp has been dead since 1998.","dlg.moosreiner_visit.start.4":"We need to talk about your account. Now.","dlg.moosreiner_visit.conf":"A guardian? I don't need a guardian, I have Bernd. Bernd is such a good boy. He always fetches my money from the bank – for my grave, he says. It's going to be a lovely grave.","dlg.moosreiner_visit.conf.0":"How often does Bernd fetch money?","dlg.moosreiner_visit.conf.1":"Are you doing well here in the home?","dlg.moosreiner_visit.conf.2":"I'll come back soon, Mrs Moosreiner.","dlg.moosreiner_visit.sepp":"Sepp! Oh, he played the zither so beautifully. And he counted every penny. He'd never have let Bernd take so much from the account. For my grave, Bernd says. How many graves does a person need?","dlg.moosreiner_visit.sepp.0":"I'll keep an eye on that now. I promise.","dlg.moosreiner_visit.sepp.1":"Are you doing well here in the home?","dlg.moosreiner_visit.bernd":"Every month. Or every week? He has a piece of paper I signed. I sign everything Bernd gives me, he's family after all.","dlg.moosreiner_visit.bernd.0":"Thank you, Mrs Moosreiner. That helps me a lot.","dlg.moosreiner_visit.bernd.1":"Family is the thing you can't choose.","dlg.moosreiner_visit.heim":"The food is cold and Hansi doesn't sing any more. (She points at an empty birdcage.) He hasn't sung for years. Maybe he's offended.","dlg.moosreiner_visit.heim.0":"I'll talk to the nursing manager about the food.","dlg.moosreiner_visit.heim.1":"Maybe you could sing something to Hansi? Sometimes he just needs a start.","dlg.moosreiner_visit.heim.2":"Hansi is dead, Mrs Moosreiner.","dlg.moosreiner_visit.sad":"(She looks out of the window and says nothing more. A carer glares at you.)","dlg.moosreiner_visit.good":"You're a nice one. Come back, maybe Sepp will be here then.","dlg.moosreiner_visit.bad":"The visit is over. It didn't feel good.","dlg.moosreiner_visit.end":"Bye-bye! Say hello to Sepp for me.","dlg.moosreiner_again.start":"Oh, the gentleman from the post office! Got any letters for me?","dlg.moosreiner_again.start.0":"I just wanted to see how you're doing. (Sit together for a while.)","dlg.moosreiner_again.start.1":"Not today, Mrs Moosreiner. See you soon.","dlg.moosreiner_again.bye":"That was lovely. Hansi almost sang.","dlg.pdl_moosreiner.start":"Obermaier, nursing manager. Make it quick, I'm three people short today and out of coffee. Who's it about?","dlg.pdl_moosreiner.start.0":"Mrs Moosreiner. I'm her new guardian.","dlg.pdl_moosreiner.start.1":"You. You look like you could use a guardian yourself.","dlg.pdl_moosreiner.n1":"Mrs Moosreiner. Lovely woman. Her nephew Bernd always comes at the start of the month, takes her bank card from the drawer and is back an hour later. I'm not saying anything, I'm just nursing.","dlg.pdl_moosreiner.n1.0":"Thanks. From now on the money goes through me only.","dlg.pdl_moosreiner.n1.1":"You're not saying anything – but you did write it down, didn't you?","dlg.pdl_moosreiner.n1.2":"And you just let that happen? That's aiding and abetting!","dlg.pdl_moosreiner.notes":"(She pulls a notebook from her smock.) Date, time, card out, card in. For a year. I knew someone would ask eventually.","dlg.pdl_moosreiner.angry":"Aiding? I have forty residents and eleven staff! Show me when I'm supposed to play detective. (Leaving:) And the home fees aren't paid either. Social welfare office!","dlg.pdl_moosreiner.n2":"Good. One more thing: the home fees haven't been paid in full for two months. If that goes on, she has to leave. Go to the social welfare office and apply for care assistance. Mr Pichlmaier, citizens' office, ground floor of the district office.","dlg.sozialamt_hzp.start":"Pichlmaier, social welfare. Did you take a number? (There are no numbers.) What can I do for you?","dlg.sozialamt_hzp.start.0":"Care assistance for Mrs Moosreiner, St. Afra care home. She can't pay her share any more.","dlg.sozialamt_hzp.start.1":"Hi, Mr Pichlmaier. People say you're the only one here who can do this kind of application in under four weeks.","dlg.sozialamt_hzp.start.2":"I need this today. Otherwise she gets thrown out of the home.","dlg.sozialamt_hzp.n1":"Care assistance, Book Twelve. I need the application, proof of income, three months of bank statements, a funeral plan if there is one and your appointment certificate. In triplicate. Kidding. Duplicate will do.","dlg.sozialamt_hzp.n1.0":"I'll bring everything. Thanks.","dlg.sozialamt_hzp.n1.1":"Duplicate? You're a revolutionary.","dlg.sozialamt_hzp.end":"Processing time … let's say … eventually. If it goes quickly.","dlg.bernd_call.start":"Moosreiner. Bernd. Tell me, did you revoke my power of attorney? I've been looking after my aunt for years! Who are you anyway?","dlg.bernd_call.start.0":"Your aunt's court-appointed guardian. You'll have to explain the withdrawals to me.","dlg.bernd_call.start.1":"Someone who will report you if you touch that account again.","dlg.bernd_call.start.2":"I have the statements. You're obliged to hand it back. Repay it, or I pass this on to the public prosecutor.","dlg.bernd_call.start.3":"The nursing manager noted every one of your withdrawals. Date, time. Shall we talk about repayment?","dlg.bernd_call.start.4":"Someone who knows that a PlayBox 5 is not a gravestone.","dlg.bernd_call.start.5":"Oh, for the grave. Well, that's fine then.","dlg.bernd_call.explain":"That … that was for my aunt! The console is … memory training! And the betting shop was an accident.","dlg.bernd_call.explain.0":"Then pay the 1,538.90 € back into her account and we'll forget about it.","dlg.bernd_call.explain.1":"Tell it to the judge.","dlg.bernd_call.haggle":"A thousand. That's all I've got. I have expenses too, you know.","dlg.bernd_call.haggle.0":"Agreed. A thousand, this week.","dlg.bernd_call.haggle.1":"All of it. Or I report you.","dlg.bernd_call.threat":"Are you threatening me? I'm calling the court right now, you rookie! I'm filing a complaint!","dlg.bernd_call.pay":"… Okay. Okay! I'll transfer it. But don't tell anyone in the family.","dlg.bernd_call.stupid":"See, you get it. We two are going to get along fine.","dlg.bernd_call.end":"(Hung up.)","dlg.idle.start":"","dtype.sensible":"sensible","dtype.witty":"witty","dtype.stupid":"stupid","dtype.aggressive":"aggressive","dtype.smart":"smart","dtype.special":"special","dtype.lie":"lie","dtype.shady":"shady","dtype.leave":"leave","dlg.keys":"↑/↓ or 1–9 select · Enter answer · The clock stops, the talk costs time at the end","dlg.continue":"Continue …","dlg.end":"(End conversation)","dlg.noteTitle":"Conversation: {who}","word.you":"You","word.call":"phone call","word.week":"week","prompt.talk":"[E] Talk to {name}","toast.newCase":"NEW CASE: {name}","npc.haberl":"Dr Ingrid Haberl-Wendl","npc.haberl.role":"Head of the guardianship authority","npc.grollhuber":"Judge Dr Alois Grollhuber","npc.grollhuber.role":"Guardianship judge, district court","npc.hildegard":"Hildegard Moosreiner","npc.hildegard.role":"Client, 84, St. Afra care home","npc.obermaier":"Kreszenz Obermaier","npc.obermaier.role":"Nursing manager, St. Afra","npc.pichlmaier":"Mr Pichlmaier","npc.pichlmaier.role":"Social welfare office, citizens' office","npc.bernd":"Bernd Moosreiner","npc.bernd.role":"Nephew, used-car dealer","idle.haberl":"You already introduced yourself. You're on the list. At the bottom, but on the list.","idle.grollhuber":"(He doesn't look up.) Deadlines, {last}. Deadlines.","idle.obermaier":"No time, the bell's ringing again. Room 104 sank his dentures in the flower pot.","idle.pichlmaier":"No application, no decision. No decision, no money. No money … no idea, not my department.","idle.hildegard":"Sepp will be here soon.","idle.x":"…","desk.tab.akten":"Files","desk.empty.akten":`No clients yet.
Introduce yourself at the guardianship authority (district office, 1st floor) and the guardianship court (court, 2nd floor).`,"desk.since":"since {d}","desk.todo":"TO DO","case.lbl.client":"Client:","case.lbl.type":"Situation:","case.lbl.place":"Residence:","case.lbl.circles":"Duties:","case.lbl.fee":"Fee:","case.lbl.tasks":"TO DO","case.years":"years","case.val.trust":"Trust","case.val.wellbeing":"Wellbeing","case.val.finances":"Finances","case.fileTitle":"Guardianship file: {name}","case.az":"Ref. {n} · district court","circle.finance":"Financial affairs","circle.health":"Health care","circle.residence":"Residence","circle.authorities":"Authorities/applications","circle.housing":"Housing","circle.detention":"Placement/detention","case.moosreiner.client":"Hildegard Moosreiner","case.moosreiner.type":"Dementia (moderate)","case.moosreiner.place":"St. Afra care home (village), 1st floor","case.moosreiner.summary":'Widow, 84, has lived in the home for three years. Her nephew Bernd holds a power of attorney for her account. The home fees are in arrears. Judge Grollhuber noted in the margin: "Take a closer look."',"task.moosreiner.visit":"Visit at the care home (village, 1st floor)","task.moosreiner.statement":"Check the bank statement (desk, files)","task.moosreiner.pdl":"Talk to the nursing manager (home, ground floor)","task.moosreiner.revoke":"Revoke the power of attorney (form)","task.moosreiner.bernd":"Sort things out with the nephew (he will call)","task.moosreiner.hzp":"Apply for care assistance at the social welfare office (district office, ground floor)","task.moosreiner.vv":"Asset inventory to the court (form, deadline!)","doc.moosreiner.konto.title":"October bank statement (Moosreiner)","doc.moosreiner.konto.0":"Pension","doc.moosreiner.konto.1":"St. Afra care home, own share","doc.moosreiner.konto.2":"Cash withdrawal ATM Moosbrunn-South","doc.moosreiner.konto.3":"TV licence","doc.moosreiner.konto.4":"Pharmacy on the market square","doc.moosreiner.konto.5":'Elektro Mayer: games console "PlayBox 5"',"doc.moosreiner.konto.6":"Hairdresser in the home","doc.moosreiner.konto.7":"Cash withdrawal ATM Moosbrunn-South","doc.moosreiner.konto.8":'Online bookmaker "TipTop"',"doc.moosreiner.konto.9":"Podiatry","doc.moosreiner.konto.10":"Credit from telecom","doc.moosreiner.konto.hint":"(Finance 3) Odd: cash withdrawals in Moosbrunn-South – Mrs Moosreiner never leaves the home.","doc.head":"Date    Amount       Description","doc.markHint":"Click/mark suspicious entries (Enter)","doc.finish":"Finish the check and file it","doc.marked":"{n} marked","doc.unchecked":"not checked yet","doc.checked.all":"Checked: all irregularities found.","doc.checked.some":"Checked: found some, not all.","doc.checked.none":"Checked: nothing unusual found (really?).","doc.result":"Hits {hit}/{total}, false alarms {wrong}","doc.stamp":"CHECKED","note.vvSloppy":"Asset inventory without a checked statement – the judicial officer will notice.","tx.caseFee":"Case fee {name}","close.done":"completed","close.change":"change of guardian","close.revoked":"withdrawn","form.vermoegensverzeichnis.title":"Asset inventory ({client})","form.vermoegensverzeichnis.body":`Asset inventory for the guardianship court: accounts, pension, home fees, valuables (a wedding ring, a canary cage).
Tip: check the bank statement first, otherwise it's full of nonsense.`,"form.kontovollmacht_widerruf.title":"Revocation of power of attorney (Moosreiner)","form.kontovollmacht_widerruf.body":`To the savings bank: the power of attorney for Mr Bernd Moosreiner is revoked with immediate effect. Only the guardian may make transactions.
The nephew won't find this funny.`,"form.hzp_antrag.title":"Application for care assistance (Moosreiner)","form.hzp_antrag.body":"Application for care assistance: income (pension), home fees, assets (almost none left, see nephew). Enclosures: everything, twice.","mail.court_assign_moosreiner.from":"District court – guardianship court","mail.court_assign_moosreiner.subj":"Order: appointment as professional guardian (ref. XVII 0412/27)","mail.court_assign_moosreiner.body":`You are appointed guardian for:
Hildegard Moosreiner, born 1942, St. Afra care home.
Duties: financial affairs, health care, residence.

Please submit an asset inventory within 10 days. The file is on your desk.

Handwritten: "The nephew has power of attorney. Take a closer look. – G."`,"contact.court":"District court","post.hzp_ok.title":"Notice: care assistance approved","post.hzp_ok.from":"District office, social welfare","post.hzp_ok.body":`Care assistance for Mrs Moosreiner is approved. Her place in the home is safe.
Signed Pichlmaier (after only eleven days, a record)`,"post.hzp_ok.stamp":"APPROVED","post.court_vv_missed.title":"Reminder: asset inventory missing","post.court_vv_missed.from":"District court, judicial officer Zankl","post.court_vv_missed.body":'The asset inventory is overdue. The judge is "not amused". Please submit it immediately.',"post.court_vv_missed.stamp":"OVERDUE","post.client_change.title":"Request for a new guardian: {name}","post.client_change.from":"District court","post.client_change.body":"{name} has asked the court for a different guardian. If trust doesn't improve within three days, the case is handed over.","post.client_change.stamp":"CHANGE?","post.case_closed_done.title":"Case closed: {name}","post.case_closed_done.from":"District court","post.case_closed_done.body":"The guardianship for {name} has ended ({reason}). Thank you for your work.","post.case_closed_lost.title":"Case withdrawn: {name}","post.case_closed_lost.from":"District court","post.case_closed_lost.body":"The guardianship for {name} is handed over ({reason}). The fee ends.","post.case_closed_lost.stamp":"WITHDRAWN","hint.interior":"WASD/arrows/stick: walk · E/X/Y: door/elevator/action/talk · C: personnel file · H: phone · Esc/P/Start: pause"},_l={lang:"de",render:tt.DEFAULT_RENDER,shadows:tt.DEFAULT_SHADOWS},Ft={..._l};try{Object.assign(Ft,JSON.parse(localStorage.getItem(tt.SETTINGS_KEY)||"{}"))}catch{}Ft.render in tt.RENDER_HEIGHTS||(Ft.render=_l.render);Ft.shadows in tt.SHADOW_SIZES||(Ft.shadows=_l.shadows);function Bd(){try{localStorage.setItem(tt.SETTINGS_KEY,JSON.stringify(Ft))}catch{}}function O_(n,e){Ft[n]=e,Bd(),Ee.emit("settings:changed",n,e)}function Hc(n){const e=Object.keys(n==="render"?tt.RENDER_HEIGHTS:tt.SHADOW_SIZES);O_(n,e[(e.indexOf(Ft[n])+1)%e.length])}const B_=Object.assign({"../i18n/de.json":D_,"../i18n/de.m3.json":I_,"../i18n/de.m4.json":L_,"../i18n/en.json":U_,"../i18n/en.m3.json":N_,"../i18n/en.m4.json":F_}),wn={de:{},en:{}};for(const[n,e]of Object.entries(B_).sort()){const t=n.match(/\/(de|en)(\.[\w-]+)?\.json$/);t&&Object.assign(wn[t[1]],e)}let hr=wn[Ft.lang]?Ft.lang:"de";document.documentElement.lang=hr;const zd={};function T(n,e={}){const t=zd[n]||n;let i=(wn[hr]&&wn[hr][t])??wn.de[t]??(t!==n?wn[hr][n]??wn.de[n]:void 0)??n;for(const r of Object.keys(e))i=i.split("{"+r+"}").join(e[r]);return i}const Gd=n=>n in wn.de||n in wn.en;function z_(n){Object.assign(zd,n)}function G_(n){wn[n]&&(hr=n,Ft.lang=n,Bd(),document.documentElement.lang=n,Ee.emit("lang:changed",n))}function Vc(){G_(hr==="de"?"en":"de")}const xl=["mon","tue","wed","thu","fri","sat","sun"];function Wc(n){const e=C.clock.minutes;C.clock.minutes=e+n/1e3*tt.MINUTES_PER_SECOND*(C.timeScale||1);const t=Math.floor(e),i=Math.floor(C.clock.minutes);i!==t&&(Ee.emit("clock:minute",i),Math.floor(i/60)!==Math.floor(t/60)&&Ee.emit("clock:hour",pt()),Math.floor(i/1440)!==Math.floor(t/1440)&&Ee.emit("clock:day",pt()))}function pt(){const n=C.clock.minutes,e=Math.floor(n/1440),t=n-e*1440;return{day:e,weekday:e%7,hour:Math.floor(t/60),minute:Math.floor(t%60),hourFloat:t/60}}const Xc=n=>String(n).padStart(2,"0");function Hd(){const n=pt();return Xc(n.hour)+":"+Xc(n.minute)}function Vs(){const n=pt();return T("wd."+xl[n.weekday])+" · "+T("hud.day",{n:n.day+1})+" · "+Hd()}function H_(n){return n>=7&&n<18?0:n>=18&&n<21.5?(n-18)/3.5:n>=5&&n<7?1-(n-5)/2:1}function qa(){try{return!!localStorage.getItem(tt.SAVE_KEY)}catch{return!1}}function V_(){localStorage.setItem(tt.SAVE_KEY,JSON.stringify({savedAt:Date.now(),version:tt.VERSION,data:R_()})),Ee.emit("hud:toast",{key:"toast.saved"})}function Kc(){const n=localStorage.getItem(tt.SAVE_KEY);if(!n)return!1;try{return P_(JSON.parse(n).data),Ee.emit("hud:toast",{key:"toast.loaded"}),!0}catch(e){return console.warn("Save corrupt",e),!1}}const _t=new Set;let Zr=[];const W_=["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Tab"];addEventListener("keydown",n=>{const e=n.target&&n.target.tagName==="INPUT";W_.includes(n.code)&&!(e&&n.code==="Space")&&n.preventDefault(),_t.add(n.code),n.repeat||Zr.push(n.code)});addEventListener("keyup",n=>_t.delete(n.code));addEventListener("blur",()=>_t.clear());const X_={0:"PadA",1:"PadB",2:"KeyE",3:"KeyE",8:"KeyH",9:"PadStart",12:"ArrowUp",13:"ArrowDown",14:"ArrowLeft",15:"ArrowRight"};let Ya={},Bn=null;const li={poll(){Bn=null;const n=navigator.getGamepads?navigator.getGamepads():[];for(const e of n)if(e&&e.connected){Bn=e;break}if(!Bn){Ya={};return}for(const[e,t]of Object.entries(X_)){const i=Bn.buttons[e],r=!!(i&&i.pressed);r&&!Ya[e]&&Zr.push(t),Ya[e]=r}},takePresses(){const n=Zr;return Zr=[],n},clear(){Zr=[]},isDown:n=>_t.has(n),btn(n){const e=Bn&&Bn.buttons[n];return e?e.value:0},stick(){if(!Bn)return{x:0,y:0};const n=Bn.axes[0]||0,e=Bn.axes[1]||0;return{x:Math.abs(n)>.25?n:0,y:Math.abs(e)>.25?e:0}},move(){let n=(_t.has("KeyD")||_t.has("ArrowRight")?1:0)-(_t.has("KeyA")||_t.has("ArrowLeft")?1:0),e=(_t.has("KeyS")||_t.has("ArrowDown")?1:0)-(_t.has("KeyW")||_t.has("ArrowUp")?1:0);if(!n&&!e){const i=this.stick();n=i.x,e=i.y}const t=Math.hypot(n,e);return t>1?{x:n/t,y:e/t}:{x:n,y:e}},run(){return _t.has("ShiftLeft")||_t.has("ShiftRight")||this.btn(0)>.5},car(){const n=(_t.has("KeyD")||_t.has("ArrowRight")?1:0)-(_t.has("KeyA")||_t.has("ArrowLeft")?1:0);return{gas:Math.max(_t.has("KeyW")||_t.has("ArrowUp")?1:0,this.btn(7)),brake:Math.max(_t.has("KeyS")||_t.has("ArrowDown")?1:0,this.btn(6)),steer:n||this.stick().x,handbrake:_t.has("Space")||this.btn(1)>.5}}},K_=2,q_=[{id:"charmant",mods:{startSkills:{talk:1},startRep:{clients:5,relatives:5},tagPrice:{food:1.3,drink:1.3}}},{id:"fruehaufsteher",mods:{sleepRegen:1.3,eveningTired:1.7}},{id:"dickesFell",mods:{strainMult:.6,startSkills:{talk:-1},startRep:{clients:-5}}},{id:"sparfuchs",mods:{priceMult:.8,tagGain:{food:.5,drink:.5,vice:.5}}},{id:"aktenfresser",mods:{skillXp:{law:1.5},startSkills:{law:1},runCost:2,outdoorMood:-1}},{id:"strassenkind",mods:{startSkills:{underworld:2},startRep:{court:-10,authority:-5}}},{id:"feinesGehoer",mods:{moodDrainMult:.7,skillXp:{talk:1.25},dislikes:"schlager"}},{id:"kaffeejunkie",mods:{coffeeBoost:2,satietyDrain:1.2,tagExtra:{coffee:{strain:2}}}},{id:"stammtisch",mods:{placeGain:{bar:1.5},startRep:{relatives:5},skillXp:{network:1.25},dislikes:"charts"}}],Vd={pick:K_,list:q_},Y_=6,j_=3,Z_=10,$_=60,J_=["talk","clinical","law","finance","network","underworld"],Q_={skill:"clinical",level:3},Wd={startPoints:Y_,maxStart:j_,maxLevel:Z_,xpBase:$_,list:J_,strainVisibleAt:Q_},e0=["#d3ae8a","#e4c4a4","#b38862","#7d5a40"],t0=["#3b2a20","#1e1b1a","#a8743f","#cfcfca","#8a3b2a"],n0=["short","long","bald","bun"],i0=["#46566b","#5a4a3a","#3f5a3a","#7a2f2a","#6b6f72","#2f2f35"],r0=["#2f3336","#3b4a63","#5a5048","#1f1f22"],s0={name:"Jonas Berger",skin:0,hair:0,hairStyle:0,coat:0,pants:0},Nt={skin:e0,hair:t0,hairStyle:n0,coat:i0,pants:r0,defaults:s0},a0={energy:-4.5,satiety:-6,partner:-.4,kids:-.2},o0={energy:11,satiety:-2.5,strain:-1.5,mood:.5},l0={below:20,mood:-4},c0={below:20,mood:-3,strain:1},d0={above:60,strain:-.5},h0=-.15,u0=-6,f0=-6,p0={minutes:180,regen:.5,mood:-15,strain:5},m0={energy:85,mood:60,satiety:70,strain:10,partner:60,kids:70},g0=20,Ut={awake:a0,sleep:o0,hungry:l0,tired:c0,goodMood:d0,runPerMinute:h0,dislikedMusicPerHour:u0,dislikedMusicPerAction:f0,collapse:p0,start:m0,slowBelowEnergy:g0},Xd=Vd.list,Is=Vd.pick,Mr=Wd.list,ki=Wd,qc=Nt;function yl(){const n=Nt.defaults;return{name:n.name,gender:"m",partnerGender:"f",look:{skin:n.skin,hair:n.hair,hairStyle:n.hairStyle,coat:n.coat,pants:n.pants},perks:[],skillPoints:Object.fromEntries(Mr.map(e=>[e,0]))}}function Zs(n=Nt.defaults){const e=Nt.coat[n.coat]||Nt.coat[0];return{skin:Nt.skin[n.skin]||Nt.skin[0],hair:Nt.hair[n.hair]||Nt.hair[0],hairStyle:Nt.hairStyle[n.hairStyle]||"short",coat:e,coat2:_0(e,.85),pants:Nt.pants[n.pants]||Nt.pants[0]}}function _0(n,e){const t=parseInt(n.slice(1),16),i=r=>Math.round(r*e).toString(16).padStart(2,"0");return"#"+i(t>>16&255)+i(t>>8&255)+i(t&255)}function Rr(n=C.character?C.character.perks:[]){const e={startSkills:{},startRep:{},skillXp:{},tagPrice:{},tagGain:{},tagExtra:{},placeGain:{},priceMult:1,sleepRegen:1,eveningTired:1,strainMult:1,moodDrainMult:1,runCost:1,outdoorMood:0,coffeeBoost:1,satietyDrain:1,dislikes:[]};for(const t of n){const i=Xd.find(r=>r.id===t);if(i)for(const[r,s]of Object.entries(i.mods))if(r==="dislikes")e.dislikes.push(s);else if(["startSkills","startRep"].includes(r))for(const[a,o]of Object.entries(s))e[r][a]=(e[r][a]||0)+o;else if(["skillXp","tagPrice","tagGain","placeGain"].includes(r))for(const[a,o]of Object.entries(s))e[r][a]=(e[r][a]||1)*o;else if(r==="tagExtra")for(const[a,o]of Object.entries(s))e.tagExtra[a]={...e.tagExtra[a]||{},...o};else r==="outdoorMood"?e.outdoorMood+=s:e[r]=(e[r]||1)*s}return e}const $s=n=>ki.xpBase*(n+1);function vl(n){const e=Rr(n.perks);C.character={name:(n.name||"").trim().slice(0,24)||Nt.defaults.name,gender:n.gender||"m",partnerGender:n.partnerGender||"f",look:{...n.look},perks:[...n.perks]},C.skills=Object.fromEntries(Mr.map(i=>[i,{lvl:Math.max(0,Math.min(ki.maxLevel,(n.skillPoints[i]||0)+(e.startSkills[i]||0))),xp:0}]));const t=Ut.start;C.stats={money:tt.START_MONEY,energy:t.energy,mood:t.mood,satiety:t.satiety,strain:t.strain,partner:t.partner,kids:t.kids,rep:Object.fromEntries(["court","authority","offices","colleagues","clients","relatives"].map(i=>[i,e.startRep[i]||0]))},C.flags={...C.flags||{},daily:{},counters:{}}}function x0(){if(C.character&&C.skills&&C.stats&&C.stats.rep)return;const n=C.stats&&C.stats.money;vl(yl()),n!=null&&(C.stats.money=n)}function Ls(){const n=ki.strainVisibleAt;return!!(C.skills&&C.skills[n.skill]&&C.skills[n.skill].lvl>=n.level)}const y0={bar:"schlager",tabak:"charts",amt:"charts",heim:"volksmusik"},v0=[{id:"bed",interior:"wohnblock",floor:1,chars:["b"],actions:["sleep","nap"]},{id:"kitchen",interior:"wohnblock",floor:1,chars:["k","K"],actions:["cook","snack"]},{id:"family",interior:"wohnblock",floor:1,chars:[","],actions:["family"]},{id:"desk",interior:"wohnblock",floor:1,chars:["S"],actions:["study_law","study_clinical","finance_news","desk_view"]},{id:"bar",interior:"bar",floor:0,chars:["K"],actions:["roast","beer","stammtisch"]},{id:"coffee",interior:"amt",floor:1,chars:["K"],actions:["coffee","smalltalk"]},{id:"tabak",interior:"tabak",floor:0,chars:["K"],actions:["cigarettes","lotto","newspaper"]},{id:"court_board",interior:"gericht",floor:0,chars:["K"],actions:["court_notice"]},{id:"heim_dining",interior:"heim",floor:0,chars:["T"],actions:["heim_lunch"]}],b0={sleep:{minutes:"untilMorning",wakeHour:7,minMinutes:120,maxMinutes:600,sleep:!0,effects:{mood:3}},nap:{minutes:60,sleep:!0,effects:{mood:1}},cook:{minutes:40,money:-4,tags:["food"],effects:{satiety:45,mood:3,partner:3}},snack:{minutes:10,money:-1,tags:["food"],effects:{satiety:15,mood:1}},family:{minutes:60,effects:{energy:-6,mood:6,partner:8,kids:6,strain:-3}},study_law:{minutes:60,minMood:15,minEnergy:15,effects:{energy:-8,mood:-3},xp:{law:40}},study_clinical:{minutes:60,minMood:15,minEnergy:15,effects:{energy:-8,mood:-2,strain:2},xp:{clinical:40}},finance_news:{minutes:30,minEnergy:10,effects:{energy:-3,mood:-1},xp:{finance:25}},desk_view:{minutes:0,special:"desk"},roast:{minutes:45,money:-14,open:[11,23],tags:["food"],effects:{satiety:60,mood:8,energy:4}},beer:{minutes:30,money:-4.5,open:[11,25],tags:["drink","vice"],effects:{mood:10,strain:-5,energy:-5},xp:{talk:10},flag:"beer"},stammtisch:{minutes:60,money:-3,open:[17,25],minEnergy:15,tags:["drink"],effects:{mood:4,energy:-6},xp:{network:20},rep:{relatives:1}},coffee:{minutes:10,money:-1.2,tags:["coffee"],effects:{energy:15,satiety:-2,strain:1,mood:2}},smalltalk:{minutes:20,open:[8,16],weekdays:!0,dailyOnce:!0,minEnergy:10,effects:{energy:-3,mood:1},xp:{network:20,talk:10},rep:{authority:2,offices:1}},cigarettes:{minutes:10,money:-9,open:[7,19],tags:["vice"],effects:{mood:6,strain:-4,energy:2},flag:"smokes"},lotto:{minutes:5,money:-2,open:[7,19],lotto:{chance:.03,win:250},effects:{mood:-1}},newspaper:{minutes:20,money:-2.5,open:[7,19],effects:{mood:-2,energy:-2},xp:{finance:10,law:5}},introduce_court:{minutes:20,open:[8,15],weekdays:!0,dailyOnce:!0,minEnergy:10,effects:{energy:-4,mood:-2,strain:1},xp:{talk:15,law:10},rep:{court:3}},court_notice:{minutes:15,open:[7,18],effects:{energy:-1},xp:{law:15}},heim_lunch:{minutes:30,money:-5,open:[11,14],tags:["food"],effects:{satiety:40,mood:-2},rep:{clients:1},xp:{clinical:10}}},bl={music:y0,spots:v0,list:b0},ui={},Er={},Gt=n=>Array.isArray(n)?n:[n],Ci=()=>C.flags.f=C.flags.f||{};function la(n){const e=C.skills&&C.skills[n];let t=e?e.lvl:0;for(const i of Kd)t+=i(n)||0;return Math.max(0,t)}const Kd=[],Rn={all:(n,e)=>n.every(t=>wt(t,e)),any:(n,e)=>n.some(t=>wt(t,e)),not:(n,e)=>!wt(n,e),skill:n=>Object.entries(n).every(([e,t])=>la(e)>=t),perk:n=>Gt(n).some(e=>C.character.perks.includes(e)),noPerk:n=>!Gt(n).some(e=>C.character.perks.includes(e)),rep:n=>Object.entries(n).every(([e,t])=>(C.stats.rep[e]||0)>=t),repBelow:n=>Object.entries(n).every(([e,t])=>(C.stats.rep[e]||0)<t),flag:n=>Gt(n).every(e=>Ci()[e]),noFlag:n=>!Gt(n).some(e=>Ci()[e]),money:n=>C.stats.money>=n,stat:n=>Object.entries(n).every(([e,[t,i]])=>C.stats[e]>=t&&C.stats[e]<=i),hour:([n,e])=>{const t=pt().hourFloat;return e>24?t>=n||t<e-24:t>=n&&t<e},workday:n=>pt().weekday<5===n,dayMin:n=>pt().day>=n,item:n=>Gt(n).every(e=>(C.items||[]).includes(e)),noItem:n=>!Gt(n).some(e=>(C.items||[]).includes(e)),gender:n=>C.character.gender===n,partnerGender:n=>C.character.partnerGender===n,custom:(n,e)=>Gt(n).every(t=>ui[t]?ui[t](e):(console.warn("custom cond?",t),!1))};function wt(n,e={}){if(!n)return!0;if(Array.isArray(n))return n.every(t=>wt(t,e));for(const[t,i]of Object.entries(n)){if(!Rn[t])return console.warn("cond?",t),!1;if(!Rn[t](i,e))return!1}return!0}function qd(n,e){if(!n)return"";const t=[];if(n.skill)for(const[i,r]of Object.entries(n.skill))t.push(e("skill."+i)+" "+r);if(n.perk&&t.push(Gt(n.perk).map(i=>e("perk."+i+".name")).join("/")),n.rep)for(const[i,r]of Object.entries(n.rep))t.push(e("rep."+i)+" ≥ "+r);return n.money&&t.push(n.money+" €"),n.item&&t.push(Gt(n.item).map(i=>e("item."+i)).join(", ")),t.join(", ")}const Vt={money:(n,e)=>Vt.__money(n,e),__money:n=>fn("money",n),stats:n=>{for(const[e,t]of Object.entries(n))fn(e,t)},rep:n=>{for(const[e,t]of Object.entries(n))fn(e,t)},xp:n=>{const e=Rr();for(const[t,i]of Object.entries(n))Yd(t,Math.round(i*(e.skillXp[t]||1)))},flag:n=>{for(const e of Gt(n))Ci()[e]=!0},unflag:n=>{for(const e of Gt(n))delete Ci()[e]},count:n=>{for(const e of Gt(n))Ci()[e]=(Ci()[e]||0)+1},item:n=>{C.items=C.items||[];for(const e of Gt(n))C.items.includes(e)||C.items.push(e)},dropItem:n=>{C.items=(C.items||[]).filter(e=>!Gt(n).includes(e))},toast:n=>Ee.emit("hud:toast",typeof n=="string"?{key:n}:n),stampToast:n=>Ee.emit("hud:toast",{key:n,stamp:!0}),note:(n,e)=>{e.lines&&e.lines.push({text:e.t?e.t(n):n,cls:"plus"})},custom:(n,e)=>{for(const t of Gt(n))Er[t]?Er[t](e):console.warn("custom effect?",t)},chance:(n,e)=>{Math.random()<n.p?kt(n.then,e):n.else&&kt(n.else,e)},if:(n,e)=>{wt(n.cond,e)?kt(n.then,e):n.else&&kt(n.else,e)}};function kt(n,e={}){if(n){if(Array.isArray(n)){n.forEach(t=>kt(t,e));return}for(const[t,i]of Object.entries(n))if(t!=="minutes"){if(!Vt[t]){console.warn("effect?",t);continue}Vt[t](i,e)}}}const ur=n=>Ci()[n],S0=Object.freeze(Object.defineProperty({__proto__:null,ACTIONS:Er,COND:Rn,CUSTOM:ui,EFFECT:Vt,apply:kt,cond:wt,flag:ur,reqText:qd,skillLvl:la,skillMods:Kd},Symbol.toStringTag,{value:"Module"})),fr=bl.list,M0=bl.spots,Js=bl.music,E0=n=>Math.max(0,Math.min(100,n)),w0=["energy","mood","satiety","strain","partner","kids"];function Wn(n,e){const t=C.stats;if(n==="money"){t.money=Math.round((t.money+e)*100)/100;return}w0.includes(n)?t[n]=E0(t[n]+e):t.rep&&n in t.rep&&(t.rep[n]=Math.max(-100,Math.min(100,t.rep[n]+e)))}const fn=(n,e)=>Wn(n,e),T0=[];function Yc(n,e={}){if(!C.stats||n<=0)return;const t=C.stats,i=Rr(),r=n/60,s=pt().hourFloat,a=e.sleep?Ut.sleep:Ut.awake;for(const[c,d]of Object.entries(a)){let h=d*r;c==="energy"&&h<0&&i.eveningTired!==1&&(s>=20||s<4)&&(h*=i.eveningTired),c==="energy"&&h>0&&(h*=i.sleepRegen*(e.regen??1)),c==="satiety"&&h<0&&(h*=i.satietyDrain),c==="strain"&&h>0&&(h*=i.strainMult),Wn(c,h)}let o=0,l=0;e.sleep||(t.satiety<Ut.hungry.below&&(o+=Ut.hungry.mood*r),t.energy<Ut.tired.below&&(o+=Ut.tired.mood*r,l+=Ut.tired.strain*r),e.running&&Wn("energy",Ut.runPerMinute*n*i.runCost),e.outdoors&&i.outdoorMood&&(o+=i.outdoorMood*r),e.place&&Js[e.place]&&i.dislikes.includes(Js[e.place])&&(o+=Ut.dislikedMusicPerHour*r)),t.mood>Ut.goodMood.above&&(l+=Ut.goodMood.strain*r),o<0&&(o*=i.moodDrainMult),l>0&&(l*=i.strainMult),Wn("mood",o),Wn("strain",l);for(const c of T0)c(n,e);A0()}let ja={};function A0(){const n=C.stats;for(const[e,t]of[["energy","warn.tired"],["satiety","warn.hungry"],["mood","warn.mood"]])n[e]<15&&!ja[e]&&(ja[e]=!0,Ee.emit("hud:toast",{key:t,stamp:!0})),n[e]>25&&(ja[e]=!1)}function C0(n,e){if(n.weekdays&&e.weekday>=5)return!1;if(!n.open)return!0;const[t,i]=n.open,r=e.hourFloat;return i>24?r>=t||r<i-24:r>=t&&r<i}function k0(n){if(n.minutes!=="untilMorning")return n.minutes;const e=pt();let t=(n.wakeHour-e.hourFloat)*60;return t<=0&&(t+=1440),Math.round(Math.max(n.minMinutes,Math.min(n.maxMinutes,t)))}function Qs(n,e){const t=fr[n],i=Rr(),r=t.tags||[],s={...t.effects||{}};let a=t.money||0;if(a<0){a*=i.priceMult;for(const l of r)a*=i.tagPrice[l]||1;a=Math.round(a*100)/100}for(const l of r)if(i.tagGain[l]&&s.mood>0&&(s.mood=Math.round(s.mood*i.tagGain[l])),i.tagExtra[l])for(const[c,d]of Object.entries(i.tagExtra[l]))s[c]=(s[c]||0)+d;r.includes("coffee")&&s.energy>0&&(s.energy=Math.round(s.energy*i.coffeeBoost)),i.placeGain[e]&&s.mood>0&&(s.mood=Math.round(s.mood*i.placeGain[e])),Js[e]&&i.dislikes.includes(Js[e])&&!t.special&&(s.mood=(s.mood||0)+Ut.dislikedMusicPerAction),s.strain>0&&(s.strain=Math.round(s.strain*i.strainMult*10)/10),a&&(s.money=a);const o={};for(const[l,c]of Object.entries(t.xp||{}))o[l]=Math.round(c*(i.skillXp[l]||1));return{eff:s,xp:o,rep:t.rep||{},minutes:k0(t)}}function Za(n){const e=fr[n],t=C.stats,i=pt();return C0(e,i)?e.if&&!wt(e.if)?e.ifBlock||"block.notNow":e.dailyOnce&&C.flags.daily&&C.flags.daily[n]===i.day?"block.today":e.money<0&&t.money+Qs(n).eff.money<0?"block.money":e.minEnergy&&t.energy<e.minEnergy?"block.energy":e.minMood&&t.mood<e.minMood?"block.mood":null:"block.closed"}function Yd(n,e){const t=C.skills[n];if(!(!t||e<=0))for(t.xp+=e;t.lvl<ki.maxLevel&&t.xp>=$s(t.lvl);)t.xp-=$s(t.lvl),t.lvl++,Ee.emit("hud:toast",{key:"toast.skillUp",params:{skill:"skill."+n,lvl:t.lvl}})}function R0(n,e){const t=fr[n],{eff:i,xp:r,rep:s}=Qs(n,e),a=P0();for(const[l,c]of Object.entries(i))l==="money"?Vt.pay({amount:-c,key:"action."+n}):Wn(l,c);for(const[l,c]of Object.entries(s))Wn(l,c);for(const[l,c]of Object.entries(r))Yd(l,c);let o=null;if(t.lotto){const l=Math.random()<t.lotto.chance;o=l,l&&(Wn("money",t.lotto.win),Wn("mood",25))}return t.flag&&(C.flags.counters=C.flags.counters||{},C.flags.counters[t.flag]=(C.flags.counters[t.flag]||0)+1),t.do&&kt(t.do,{action:n,place:e}),t.dailyOnce&&(C.flags.daily=C.flags.daily||{},C.flags.daily[n]=pt().day),{before:a,lotto:o,xp:r}}function P0(){const n=C.stats;return{money:n.money,energy:n.energy,mood:n.mood,satiety:n.satiety,strain:n.strain,partner:n.partner,kids:n.kids,rep:{...n.rep}}}const jc=["money","energy","mood","satiety","strain","partner","kids"],D0=`
#ui{position:fixed;inset:0;pointer-events:none;font-family:"Courier New",Courier,monospace;color:#2b2a26}
#ui .panel,#ui .menu-item,#ui .title{pointer-events:auto}
.hud{position:absolute;left:12px;top:12px;background:#e6dec6;border:2px solid #6d6552;border-left:7px solid #9b2b22;padding:6px 14px 7px 12px;box-shadow:2px 3px 0 rgba(0,0,0,.35);min-width:300px}
.hud .clock{font-weight:bold;font-size:17px}.hud .loc{font-size:13px;color:#4a463c;margin-top:2px}.hud .money{font-size:14px;font-weight:bold;margin-top:2px}
.hud .badge{font-size:12px;color:#9b2b22;font-weight:bold;margin-top:3px}.hud .badge:empty{display:none}
.hud .who{font-size:12px;color:#5a5446;letter-spacing:1px;text-transform:uppercase}
.hud .bars{margin-top:4px;font-size:12px;line-height:1.3;white-space:pre}.hud .bars .low{color:#9b2b22;font-weight:bold}
.toast.stamp{background:#e6dec6;color:#9b2b22;border:3px solid #9b2b22;font-weight:bold;letter-spacing:2px;transform:translateX(-50%) rotate(-3deg)}
.note{position:absolute;right:16px;top:60px;background:#efe7d0;border:2px solid #6d6552;border-top:6px solid #9b2b22;padding:8px 14px;font-size:13px;line-height:1.45;white-space:pre;box-shadow:3px 4px 0 rgba(0,0,0,.35);display:none}
.note b{font-size:14px}.note .plus{color:#2f5a2f}.note .minus{color:#9b2b22}
.menu-item small{display:block;font-size:12px;color:#5a5446;white-space:nowrap}.menu-item.off small{color:#9b958a}
.sheet{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-0.6deg);width:760px;max-width:94vw;background:#efe7d0;border:2px solid #8b8268;padding:20px 26px;box-shadow:6px 8px 0 rgba(0,0,0,.45);pointer-events:auto;font-size:14px}
.sheet h2{margin:0 0 2px;font-size:22px}.sheet .az{font-size:12px;color:#5a5446;margin-bottom:10px}.sheet .cols{display:flex;gap:26px}.sheet .col{flex:1}
.sheet h3{font-size:14px;border-bottom:1px solid #8b8268;margin:10px 0 4px;text-transform:uppercase;letter-spacing:1px}.sheet .row{white-space:pre;line-height:1.4;font-family:"Courier New",monospace}
.sheet .perk{margin:3px 0}.sheet .perk .b{color:#2f5a2f}.sheet .perk .m{color:#9b2b22}.sheet .foot{text-align:center;font-size:12px;color:#5a5446;margin-top:10px}
.tag{position:absolute;right:12px;top:12px;background:#2b2a26;color:#e6dec6;font-size:11px;padding:4px 8px;opacity:.85}
.prompt{position:absolute;left:50%;bottom:56px;transform:translateX(-50%);background:#e6dec6;font-size:16px;padding:5px 12px;border:1px solid #6d6552;display:none;white-space:nowrap}
.toast{position:absolute;left:50%;top:84px;transform:translateX(-50%);background:#2b2a26;color:#e6dec6;font-size:15px;padding:6px 12px;display:none;transition:opacity .4s}
.hint{position:absolute;left:0;right:0;bottom:0;background:rgba(22,26,23,.82);color:#d9d2bc;font-size:12px;text-align:center;padding:5px}
.rain,.tint{position:absolute;inset:0;width:100%;height:100%}
.tint{background:radial-gradient(ellipse at center,rgba(60,78,70,.06),rgba(18,26,24,.34))}
.fade{position:absolute;inset:0;background:#000;opacity:0;transition:opacity .15s}
.dim{position:absolute;inset:0;background:rgba(0,0,0,.55)}
.panel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);background:#e6dec6;border:3px solid #6d6552;border-left:9px solid #9b2b22;padding:18px 28px 16px;min-width:380px;box-shadow:4px 6px 0 rgba(0,0,0,.4);text-align:center}
.panel h2{margin:0 0 12px;font-size:24px}.panel .fb{font-size:13px;color:#5a5446;min-height:16px;margin-top:8px}
.menu-item{font-size:19px;padding:5px 10px;cursor:pointer;white-space:nowrap}.menu-item.sel{color:#9b2b22}.menu-item.off{color:#8b867a;cursor:default}
.menu-item.sel::before{content:"> "}.menu-item.sel::after{content:" <"}
.title{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-1deg);width:620px;background:#d8cfb4;border:2px solid #8b8268;padding:26px 30px 18px;box-shadow:6px 8px 0 rgba(0,0,0,.45);text-align:center}
.title .tab{position:absolute;left:40px;top:-30px;width:170px;height:30px;background:#cfc5a8;border:2px solid #8b8268;border-bottom:none}
.title .fileno{text-align:left;font-size:13px;color:#5a5446}.title h1{font-size:46px;margin:14px 0 4px;letter-spacing:2px}
.title .sub{font-size:15px;color:#4a463c;white-space:pre-line;margin-bottom:16px}
.title .stamp{position:absolute;right:40px;top:30px;color:#9b2b22;border:2px solid #9b2b22;font-weight:bold;padding:2px 6px;transform:rotate(-12deg);font-size:16px}
.title .foot{font-size:12px;color:#5a5446;white-space:pre-line;margin-top:14px}
.desk{position:absolute;inset:6% 10%;background:#5a4432;border:6px solid #3a2a1e;box-shadow:0 0 0 2000px rgba(0,0,0,.5);pointer-events:auto}
.desk .paper{position:absolute;left:12%;top:12%;width:42%;height:66%;background:#efe7d0;transform:rotate(-2deg);padding:20px;box-shadow:3px 4px 0 rgba(0,0,0,.4);white-space:pre-line;font-size:16px}
.desk .paper h2{margin-top:0}.desk .stampbox{position:absolute;right:10%;top:18%;width:22%;height:22%;background:#2c3236;border:4px solid #1c1f22}
.desk .coffee{position:absolute;right:16%;bottom:18%;width:70px;height:70px;border-radius:50%;background:#e8e2d2;box-shadow:inset 0 0 0 12px #6b4a2e}
.desk .close{position:absolute;left:0;right:0;bottom:8px;text-align:center;color:#efe7d0;font-size:14px}
.phone{position:absolute;right:40px;bottom:40px;width:250px;height:420px;background:#1d2022;border-radius:24px;border:4px solid #3b4045;padding:30px 14px;color:#e8eef0;font-size:14px;pointer-events:auto;white-space:pre-line}
.phone h3{margin:0 0 12px;text-align:center}.phone .app{background:#2f3a40;border-radius:8px;padding:8px;margin:8px 0}.phone .close{position:absolute;bottom:14px;left:0;right:0;text-align:center;font-size:12px;color:#9aa}
`,De=(n,e,t="div")=>{const i=document.createElement(t);return n&&(i.className=n),e.appendChild(i),i};class Zc{constructor(e,t,i={}){this.items=t,this.opts=i,this.root=De("menu",e),this.mouseOk=!1,this.root.addEventListener("mousemove",()=>{this.mouseOk=!0},{once:!0}),this.nodes=t.map((r,s)=>{const a=De("menu-item",this.root);return a.addEventListener("mousemove",()=>{this.mouseOk&&this.index!==s&&this.enabled(s)&&(this.index=s,this.refresh())}),a.addEventListener("click",()=>this.activate(s)),a}),this.index=Math.max(0,t.findIndex((r,s)=>this.enabled(s))),this.refresh()}enabled(e){const t=this.items[e];return t.enabled?t.enabled():!0}move(e){const t=this.items.length;let i=this.index;for(let r=0;r<t;r++)if(i=(i+e+t)%t,this.enabled(i)){this.index=i;break}this.refresh()}activate(e){this.items[e]&&this.enabled(e)&&this.items[e].action()}handle(e){switch(e){case"ArrowUp":case"KeyW":return this.move(-1),!0;case"ArrowDown":case"KeyS":return this.move(1),!0;case"Enter":case"NumpadEnter":case"Space":case"PadA":return this.activate(this.index),!0;case"Escape":case"PadB":case"PadStart":return this.opts.onCancel&&this.opts.onCancel(),!0;default:if(this.opts.numbers&&/^Digit[1-9]$/.test(e))return this.activate(Number(e.slice(5))-1),!0}return!1}refresh(){this.nodes.forEach((e,t)=>{const[i,...r]=String(this.items[t].label()).split(`
`);if(e.textContent=i,r.length){const s=document.createElement("small");s.textContent=r.join(" · "),e.appendChild(s)}e.className="menu-item"+(t===this.index?" sel":"")+(this.enabled(t)?"":" off")})}}function I0(){const n=document.createElement("style");n.textContent=D0,document.head.appendChild(n);const e=De("",document.body);e.id="ui";const t=De("tint",e),i=De("rain",e,"canvas"),r=De("",e),s=De("hud",r),a=De("who",s),o=De("clock",s),l=De("loc",s),c=De("money",s),d=De("bars",s),h=De("badge",s),f=De("note",r),g=De("tag",r);g.textContent="AKTE BETREUUNG · "+tt.MILESTONE+" (3D) · v"+tt.VERSION;const p=De("prompt",r),_=De("toast",r),m=De("hint",r),u=De("",e),v=De("fade",e),x={root:e,layer:u,menu:null,modal:null,state:{prompt:null,loc:null,mode:"foot",toastTimer:0},showPlay(w){r.style.display=w?"":"none"},setRain(w){i.style.display=w?"":"none",t.style.display=w?"":"none",y=w},setBadge(w){h.textContent!==w&&(h.textContent=w)},setWho(w){a.textContent!==w&&(a.textContent=w)},setBars(w){const P=w.map(b=>{const M=(b.label+":").padEnd(11," ");if(b.value==null)return M+"░░░░░░░░░░  ??";const R=Math.round(b.value/10),B=b.low?b.value>=80:b.value<20,O=M+"█".repeat(R)+"░".repeat(10-R)+" "+String(Math.round(b.value)).padStart(3," ");return B?'<span class="low">'+O+"</span>":O}).join(`
`);d.innerHTML!==P&&(d.innerHTML=P)},note(w,P){f.innerHTML="";const b=document.createElement("b");b.textContent=w,f.appendChild(b);for(const M of P){const R=document.createElement("div");R.textContent=M.text,M.cls&&(R.className=M.cls),f.appendChild(R)}f.style.display="block",clearTimeout(x.state.noteTimer),x.state.noteTimer=setTimeout(()=>f.style.display="none",6e3)},hideNote(){f.style.display="none"},setClock(w){o.textContent!==w&&(o.textContent=w)},setMoney(w){const P=T("hud.money",{n:w.toLocaleString("de-DE")});c.textContent!==P&&(c.textContent=P)},renderPrompt(){const w=x.state.prompt;if(!w||x.menu){p.style.display="none";return}p.textContent=T(w.key,{name:w.nameKey?T(w.nameKey):""}),p.style.display="block"},renderLoc(){const w=x.state.loc;l.textContent=w&&w.key?T(w.key)+(w.sub?" – "+T(w.sub):""):""},renderHint(){m.textContent=T(x.menu?"hint.menu":x.state.hintKey||"hint.foot")},setHint(w){x.state.hintKey=w,x.renderHint()},toast(w){const P={name:w.nameKey?T(w.nameKey):""};for(const[b,M]of Object.entries(w.params||{}))P[b]=typeof M=="string"&&M.includes(".")?T(M):M;_.textContent=T(w.key,P),_.className="toast"+(w.stamp?" stamp":""),_.style.display="block",_.style.opacity="1",clearTimeout(x.state.toastTimer),x.state.toastTimer=setTimeout(()=>{_.style.opacity="0",x.state.toastTimer=setTimeout(()=>_.style.display="none",400)},2200)},fadeOut(){v.style.opacity="1"},fadeIn(){v.style.opacity="0"},clearModal(){u.innerHTML="",x.menu=null,x.modal=null,x.renderPrompt(),x.renderHint()},panel(w,P,b={}){x.clearModal(),b.dim!==!1&&De("dim",u);const M=De("panel",u),R=De("",M,"h2");return R.textContent=w,x.menu=new Zc(M,P,b),x.modal=b.kind||"panel",x.feedback=De("fb",M),x.renderPrompt(),x.renderHint(),M},titleScreen(w){x.clearModal();const P=De("title",u);De("tab",P);const b=De("fileno",P),M=De("stamp",P),R=De("",P,"h1"),B=De("sub",P);x.menu=new Zc(P,w),x.modal="title";const O=De("foot",P);x.refreshTitle=()=>{b.textContent=T("title.fileno")+"  v"+tt.VERSION,M.textContent=T("title.stamp"),R.textContent=T("title.name"),B.textContent=T("title.subtitle"),O.textContent=T("title.controls")+`
`+T("title.footer"),x.menu.refresh()},x.refreshTitle()},desk(){x.clearModal(),x.modal="desk";const w=De("desk",u),P=De("paper",w);De("stampbox",w),De("coffee",w);const b=De("",P,"h2");b.textContent=T("desk.title"),De("",P).textContent=T("desk.stub"),De("close",w).textContent=T("desk.close")},phone(w){if(x.phoneEl&&(x.phoneEl.remove(),x.phoneEl=null),!w)return;const P=x.phoneEl=De("phone",e);De("",P,"h3").textContent=T("phone.title"),De("app",P).textContent="✉ "+T("phone.mail"),De("app",P).textContent=T("phone.stub"),De("close",P).textContent=T("phone.close")}};Ee.on("hud:prompt",w=>{x.state.prompt=w,x.renderPrompt()}),Ee.on("hud:location",w=>{x.state.loc=w,x.renderLoc()}),Ee.on("hud:toast",w=>x.toast(w)),Ee.on("lang:changed",()=>{x.renderPrompt(),x.renderLoc(),x.renderHint(),x.menu&&x.menu.refresh(),x.refreshTitle&&x.modal==="title"&&x.refreshTitle(),x.phoneEl&&x.phone(!0)});let y=!0;const D=i.getContext("2d"),k=Array.from({length:170},()=>({x:Math.random(),y:Math.random(),l:8+Math.random()*14,v:.7+Math.random()*.7}));return x.drawRain=w=>{if(y){(i.width!==innerWidth||i.height!==innerHeight)&&(i.width=innerWidth,i.height=innerHeight),D.clearRect(0,0,i.width,i.height),D.strokeStyle="rgba(190,205,205,0.33)",D.lineWidth=1,D.beginPath();for(const P of k){P.y+=P.v*w*1.5,P.x-=P.v*w*.12,P.y>1&&(P.y=-.05,P.x=Math.random()*1.1);const b=P.x*i.width,M=P.y*i.height;D.moveTo(b,M),D.lineTo(b-P.l*.18,M+P.l)}D.stroke()}},x}const L0=`
.create{position:absolute;left:3%;top:4%;bottom:6%;width:58%;max-width:780px;background:#e6dec6;border:2px solid #8b8268;border-left:9px solid #9b2b22;box-shadow:6px 8px 0 rgba(0,0,0,.45);padding:16px 24px;pointer-events:auto;overflow:hidden;display:flex;flex-direction:column}
.create .head{display:flex;justify-content:space-between;align-items:flex-start}.create h2{margin:0;font-size:22px;letter-spacing:1px}
.create .az{font-size:12px;color:#5a5446}.create .tabs{margin:8px 0 6px;font-size:14px}.create .tabs span{margin-right:14px;color:#8b867a}.create .tabs span.on{color:#2b2a26;font-weight:bold;border-bottom:2px solid #9b2b22}
.create .info{font-size:13px;color:#4a463c;margin-bottom:6px;white-space:pre-line}
.create .rows{flex:1;overflow-y:auto}
.crow{padding:4px 8px;border:1px dashed transparent;cursor:pointer;font-size:16px;display:flex;align-items:center;gap:10px;min-height:28px}
.crow.sel{border-color:#9b2b22;background:rgba(155,43,34,.07)}.crow .lab{width:150px;flex:none;color:#4a463c}
.crow .val{flex:1}.crow .arr{color:#9b2b22;font-weight:bold;padding:0 6px}.crow input{font:16px "Courier New",monospace;background:#f3ecd6;border:none;border-bottom:2px solid #6d6552;width:260px;padding:2px 4px;color:#2b2a26;outline:none}
.crow .sw{display:inline-block;width:16px;height:16px;border:1px solid #2b2a26;vertical-align:-3px;margin-right:6px}
.crow.perk{display:block;font-size:14px;position:relative;padding-right:110px}.crow.perk .pn{font-weight:bold;font-size:15px}.crow.perk .b{color:#2f5a2f}.crow.perk .m{color:#9b2b22}
.crow.perk .st{position:absolute;right:10px;top:8px;color:#9b2b22;border:2px solid #9b2b22;font-weight:bold;padding:1px 6px;transform:rotate(-8deg);display:none}.crow.perk.on .st{display:block}
.crow.perk.off{color:#9b958a}.crow.btn{justify-content:center;font-weight:bold;margin-top:6px;border:2px solid #6d6552}.crow.btn.dis{color:#9b958a;border-color:#bdb59f;cursor:default}
.crow .bonus{font-size:12px;color:#5a5446}
.create .foot{font-size:12px;color:#5a5446;text-align:center;margin-top:6px}
.create .stampbig{position:absolute;right:30px;bottom:60px;color:#9b2b22;border:4px solid #9b2b22;font-size:26px;font-weight:bold;padding:4px 12px;transform:rotate(-12deg);opacity:0;transition:opacity .15s}
`;function U0(n,{onDone:e,onCancel:t,onChange:i}){if(!document.getElementById("create-css")){const x=document.createElement("style");x.id="create-css",x.textContent=L0,document.head.appendChild(x)}const r=yl();let s=0,a=0,o=null;const l=document.createElement("div");l.className="create",n.appendChild(l);const c=["skin","hair","hairStyle","coat","pants"],d=()=>Mr.reduce((x,y)=>x+r.skillPoints[y],0),h=()=>ki.startPoints-d();function f(){return s===0?[{type:"name"},{type:"choice",k:"gender",opts:["m","f"]},{type:"choice",k:"partnerGender",opts:["f","m"]},...c.map(x=>({type:"look",k:x})),{type:"next"}]:s===1?[...Xd.map(x=>({type:"perk",p:x})),{type:"back"},{type:"next",dis:r.perks.length!==Is}]:[...Mr.map(x=>({type:"skill",s:x})),{type:"back"},{type:"done",dis:h()!==0}]}function g(){l.innerHTML="";const x=p("head",l),y=p("",x);p("",y,"h2").textContent=T("create.title"),p("az",y).textContent=T("create.az");const D=p("tabs",l);["create.tab1","create.tab2","create.tab3"].forEach((b,M)=>{const R=document.createElement("span");R.textContent=M+1+". "+T(b),M===s&&(R.className="on"),D.appendChild(R)}),p("info",l).textContent=s===1?T("create.perkInfo",{n:Is,k:r.perks.length}):s===2?T("create.skillInfo",{n:h()}):T("create.personInfo",{parent:T("word.parent."+r.gender),partner:T("word.partner."+r.partnerGender)});const k=p("rows",l),w=Rr(r.perks);f().forEach((b,M)=>{const R=p("crow"+(M===a?" sel":""),k);if(R.addEventListener("click",B=>{if(a=M,b.type==="name"){g();return}if(b.type==="look"||b.type==="skill"||b.type==="choice"){const O=B.offsetX>R.clientWidth/2;m(b,O?1:-1)}else u(b)}),b.type==="name")p("lab",R).textContent=T("create.name"),o=document.createElement("input"),o.value=r.name,o.maxLength=24,o.addEventListener("input",()=>{r.name=o.value}),R.appendChild(o),M===a&&setTimeout(()=>o&&o.focus(),0);else if(b.type==="choice"){p("lab",R).textContent=T("create."+b.k);const B=p("val",R);_("arr",B,"◀"),_("",B,T("create."+b.k+"."+r[b.k])),_("arr",B,"▶")}else if(b.type==="look"){p("lab",R).textContent=T("create.look."+b.k);const B=p("val",R),O=r.look[b.k],X=qc[b.k];if(_("arr",B,"◀"),b.k==="hairStyle")_("",B,T("look.style."+X[O]));else{const j=_("sw",B,"");j.style.background=X[O],_("",B,O+1+"/"+X.length)}_("arr",B,"▶")}else if(b.type==="perk"){const B=r.perks.includes(b.p.id),O=r.perks.length>=Is;R.className+=" perk"+(B?" on":"")+(!B&&O?" off":""),p("pn",R).textContent=T("perk."+b.p.id+".name"),p("b",R).textContent="+ "+T("perk."+b.p.id+".bonus"),p("m",R).textContent="− "+T("perk."+b.p.id+".malus"),p("st",R).textContent=T("create.picked")}else if(b.type==="skill"){p("lab",R).textContent=T("skill."+b.s);const B=p("val",R),O=w.startSkills[b.s]||0,X=Math.max(0,r.skillPoints[b.s]+O);_("arr",B,"◀"),_("",B,String(X).padStart(2," ")+"  "+"■".repeat(X)+"□".repeat(Math.max(0,ki.maxStart+2-X))),_("arr",B,"▶"),O&&_("bonus",B,"  ("+(O>0?"+":"")+O+" "+T("create.fromPerk")+")")}else R.className+=" btn"+(b.dis?" dis":""),R.textContent=T(b.type==="back"?"create.back":b.type==="next"?"create.next":"create.done")}),p("foot",l).textContent=T("create.keys");const P=p("stampbig",l);P.textContent=T("create.stamp"),v.stampEl=P,i&&i(r)}const p=(x,y,D="div")=>{const k=document.createElement(D);return x&&(k.className=x),y.appendChild(k),k},_=(x,y,D)=>{const k=document.createElement("span");return x&&(k.className=x),k.textContent=D,y.appendChild(k),k};function m(x,y){if(x.type==="choice"){const D=x.opts.indexOf(r[x.k]);r[x.k]=x.opts[(D+y+x.opts.length)%x.opts.length]}else if(x.type==="look"){const D=qc[x.k].length;r.look[x.k]=(r.look[x.k]+y+D)%D}else if(x.type==="skill"){const D=r.skillPoints[x.s]+y;if(D<0||D>ki.maxStart||y>0&&h()<=0)return;r.skillPoints[x.s]=D}else return;g()}function u(x){if(!x.dis)if(x.type==="perk"){const y=r.perks.indexOf(x.p.id);y>=0?r.perks.splice(y,1):r.perks.length<Is&&r.perks.push(x.p.id),g()}else x.type==="next"?(s++,a=0,g()):x.type==="back"?(s--,a=0,g()):x.type==="done"?(v.stampEl.style.opacity="1",setTimeout(()=>e(r),450)):x.type==="look"||x.type==="skill"||x.type==="choice"?m(x,1):x.type==="name"&&(a++,g())}const v={root:l,draft:r,get page(){return s},handle(x){const y=f(),D=y[a];if(!(D&&D.type==="name"&&document.activeElement===o&&!["ArrowUp","ArrowDown","Enter","NumpadEnter","Escape","Tab","PadA","PadB"].includes(x)))switch(x){case"ArrowUp":case"KeyW":a=(a-1+y.length)%y.length,g();break;case"ArrowDown":case"KeyS":case"Tab":a=(a+1)%y.length,g();break;case"ArrowLeft":case"KeyA":m(D,-1);break;case"ArrowRight":case"KeyD":m(D,1);break;case"Enter":case"NumpadEnter":case"Space":case"PadA":u(D);break;case"Escape":case"PadB":s>0?(s--,a=0,g()):t();break}},destroy(){o=null,l.remove()}};return g(),v}const N0=`
.phone2{position:absolute;right:34px;bottom:-560px;width:262px;height:440px;background:#141719;border-radius:30px;border:5px solid #3b4045;box-shadow:0 0 0 2px #0b0c0d,6px 8px 0 rgba(0,0,0,.45);pointer-events:auto;transition:bottom .22s;color:#e8eef0;font-size:13px;overflow:hidden}
.phone2.on{bottom:26px}
.phone2 .bar{display:flex;justify-content:space-between;padding:12px 20px 4px;font-size:11px;color:#9fb0b6}
.phone2 .scr{position:absolute;left:10px;right:10px;top:30px;bottom:46px;background:linear-gradient(#26343a,#1b2327);border-radius:6px;overflow:hidden;display:flex;flex-direction:column}
.phone2 .scr.skin1{background:linear-gradient(#3a2f26,#211b16)}
.phone2 h3{margin:0;padding:8px 10px;font-size:14px;background:rgba(0,0,0,.3);letter-spacing:1px}
.phone2 .body{padding:8px 10px;white-space:pre-line;line-height:1.35;font-size:12.5px;overflow-y:auto;max-height:52%;border-bottom:1px solid rgba(255,255,255,.08)}
.phone2 .list{flex:1;overflow-y:auto;padding:4px 0}
.phone2 .it{padding:6px 10px;cursor:pointer;border-left:3px solid transparent;position:relative}
.phone2 .it small{display:block;color:#93a4aa;font-size:11px;white-space:normal}
.phone2 .it.sel{background:rgba(255,255,255,.1);border-left-color:#e0b64a}.phone2 .it.off{color:#6c7a80}
.phone2 .it .bd{position:absolute;right:8px;top:6px;background:#c43a34;color:#fff;border-radius:8px;padding:0 6px;font-size:11px}
.phone2 .grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:14px 10px}
.phone2 .app{height:66px;border-radius:12px;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;position:relative;font-size:11px;border:2px solid transparent}
.phone2 .app .ic{font-size:24px;line-height:28px;font-weight:bold}
.phone2 .app.sel{border-color:#e0b64a}.phone2 .app .bd{position:absolute;right:-4px;top:-4px;background:#c43a34;color:#fff;border-radius:9px;padding:0 6px;font-size:11px}
.phone2 .foot{position:absolute;left:0;right:0;bottom:14px;text-align:center;font-size:11px;color:#8a979c}
.phone2 .home{position:absolute;left:50%;bottom:6px;width:60px;height:4px;margin-left:-30px;border-radius:2px;background:#4a5257}
`,Ti=[],Et=(n,e,t="div")=>{const i=document.createElement(t);return n&&(i.className=n),e.appendChild(i),i};function F0(n,e={}){const t=document.createElement("style");t.textContent=N0,document.head.appendChild(t);const i=Et("phone2",n);let r=!1,s=[],a=0;const o=()=>Ti.filter(d=>!d.if||d.if()),l=()=>s[s.length-1],c={get open(){return r},get screen(){const d=c.resolve();return d?d.id||d.title:"home"},show(){r=!0,s=[],a=0,i.classList.add("on"),c.render(),e.onOpen&&e.onOpen()},hide(){r=!1,i.classList.remove("on"),e.onClose&&e.onClose()},toggle(){r?c.hide():c.show()},openApp(d){const h=Ti.find(f=>f.id===d);h&&(r||c.show(),s=[h.screen],a=0,c.render())},push(d){s.push(d),a=0,c.render()},back(){s.length?(s.pop(),a=0,c.render()):c.hide()},refresh(){r&&c.render()},resolve(){const d=l();return d?typeof d=="function"?d():d:null},render(){i.innerHTML="";const d=Et("bar",i);Et("",d,"span").textContent=Hd(),Et("",d,"span").textContent=e.skin&&e.skin()?"▮▮▮▮ 5G ▮":"▮▮▯ E ▮";const h=Et("scr",i);e.skin&&e.skin()&&h.classList.add("skin1"),Et("home",i);const f=c.resolve();if(f){Et("",h,"h3").textContent=f.title,f.body&&(Et("body",h).textContent=f.body);const g=Et("list",h),p=f.items||[];a=Math.min(a,Math.max(0,p.length-1)),p.forEach((m,u)=>{const v=Et("it"+(u===a?" sel":"")+(m.enabled===!1?" off":""),g);v.textContent=m.label,m.sub&&(Et("",v,"small").textContent=m.sub),m.badge&&(Et("bd",v).textContent=m.badge),v.addEventListener("click",()=>{a=u,c.activate()})});const _=g.children[a];_&&_.scrollIntoView({block:"nearest"})}else{Et("",h,"h3").textContent=T("phone.home");const g=Et("grid",h),p=o();a=Math.min(a,p.length-1),p.forEach((_,m)=>{const u=Et("app"+(m===a?" sel":""),g);u.style.background=_.color,Et("ic",u).textContent=_.icon,Et("",u).textContent=T("app."+_.id);const v=_.badge&&_.badge();v&&(Et("bd",u).textContent=v),u.addEventListener("click",()=>{a=m,c.activate()})})}Et("foot",i).textContent=T("phone.keys")},activate(){const d=c.resolve();if(!d){const g=o()[a];g&&(s.push(g.screen),a=0,c.render());return}const h=(d.items||[])[a];if(!h||h.enabled===!1||!h.action)return;const f=h.action();typeof f=="function"?c.push(f):c.render()},handle(d){const h=c.resolve(),f=h?(h.items||[]).length:o().length;switch(d){case"ArrowUp":case"KeyW":a=h?Math.max(0,a-1):Math.max(0,a-3);break;case"ArrowDown":case"KeyS":a=h?Math.min(f-1,a+1):Math.min(f-1,a+3);break;case"ArrowLeft":case"KeyA":if(!h)a=Math.max(0,a-1);else return c.back(),!0;break;case"ArrowRight":case"KeyD":h||(a=Math.min(f-1,a+1));break;case"Enter":case"NumpadEnter":case"Space":case"KeyE":case"PadA":return c.activate(),!0;case"Escape":case"Backspace":case"PadB":return c.back(),!0;case"KeyH":return c.hide(),!0;default:return/^Digit[1-9]$/.test(d)?(a=Math.min(f-1,Number(d.slice(5))-1),c.activate(),!0):!1}return c.render(),!0}};return c}const O0=`
.desk2{position:absolute;inset:0;background:#4a3a2b;background-image:repeating-linear-gradient(90deg,rgba(0,0,0,.06) 0 3px,transparent 3px 22px),radial-gradient(ellipse at 50% 40%,#6b5540,#3a2c20);pointer-events:auto;font-size:14px}
.desk2 .tabs{position:absolute;left:3%;top:3%;display:flex;gap:6px}
.desk2 .tab{background:#cfc5a8;border:2px solid #8b8268;border-bottom:none;padding:5px 14px;cursor:pointer;font-weight:bold;color:#5a5446}
.desk2 .tab.on{background:#efe7d0;color:#2b2a26;transform:translateY(-3px)}
.desk2 .tab .bd{color:#9b2b22;margin-left:6px}
.desk2 .cards{position:absolute;left:3%;top:calc(3% + 34px);width:27%;bottom:9%;background:#efe7d0;border:2px solid #8b8268;padding:8px;overflow-y:auto;box-shadow:3px 4px 0 rgba(0,0,0,.4)}
.desk2 .card{padding:6px 8px;border-bottom:1px dashed #b9b09a;cursor:pointer;position:relative}
.desk2 .card.sel{background:rgba(155,43,34,.1);outline:1px dashed #9b2b22}
.desk2 .card small{display:block;color:#5a5446;font-size:12px}.desk2 .card .mk{position:absolute;right:6px;top:6px;color:#9b2b22;font-weight:bold;font-size:11px;border:1px solid #9b2b22;padding:0 4px;transform:rotate(-6deg)}
.desk2 .card.done{color:#8b867a}.desk2 .empty{color:#6d6552;padding:10px;white-space:pre-line}
.desk2 .paper{position:absolute;box-sizing:border-box;left:33%;top:5%;width:43%;bottom:8%;background:#f3ecd8;transform:rotate(-1deg);padding:22px 26px;box-shadow:4px 6px 0 rgba(0,0,0,.45);overflow-y:auto}
.desk2 .paper h2{margin:0 0 2px;font-size:19px}.desk2 .paper .az{font-size:11px;color:#6d6552;margin-bottom:10px;border-bottom:1px solid #b9b09a;padding-bottom:4px}
.desk2 .paper .txt{white-space:pre-line;line-height:1.45}
.desk2 .paper .row{white-space:pre-wrap;font-size:13px;padding:1px 4px;cursor:default}.desk2 .paper .row.tg{cursor:pointer}
.desk2 .paper .row.sel{outline:1px dashed #9b2b22}.desk2 .paper .row.on{background:rgba(224,182,74,.45)}
.desk2 .paper .row.minus{color:#9b2b22}.desk2 .paper .row.plus{color:#2f5a2f}.desk2 .paper .row.head{font-weight:bold;border-bottom:1px solid #b9b09a}
.desk2 .paper .acts{margin-top:14px}
.desk2 .paper .act{border:2px solid #6d6552;padding:5px 10px;margin:6px 0;cursor:pointer;background:#e6dec6}
.desk2 .paper .act small{display:block;color:#5a5446;font-size:12px}.desk2 .paper .act.sel{border-color:#9b2b22;color:#9b2b22}.desk2 .paper .act.off{color:#9b958a;border-color:#c9c1aa;cursor:default}
.desk2 .paper .bigstamp{position:absolute;right:26px;top:60px;color:#9b2b22;border:4px solid #9b2b22;font-size:24px;font-weight:bold;padding:2px 10px;transform:rotate(-14deg);opacity:.85}
.desk2 .coffee{position:absolute;right:6%;bottom:12%;width:84px;height:84px;border-radius:50%;background:#e8e2d2;box-shadow:inset 0 0 0 14px #6b4a2e,3px 4px 0 rgba(0,0,0,.4)}
.desk2 .ring{position:absolute;right:13%;bottom:30%;width:70px;height:70px;border-radius:50%;border:5px solid rgba(110,70,40,.35)}
.desk2 .stampbox{position:absolute;right:5%;top:8%;width:15%;height:20%;background:#2c3236;border:4px solid #1c1f22;color:#c9c1aa;font-size:12px;padding:8px;box-sizing:border-box}
.desk2 .stampbox .s{display:inline-block;width:46px;height:58px;margin:4px;background:#7a2a24;border-radius:6px 6px 2px 2px}
.desk2 .sticky{position:absolute;right:5%;top:32%;width:17%;min-height:90px;background:#e8d36a;padding:8px;transform:rotate(3deg);font-size:11px;white-space:pre-line;box-shadow:2px 3px 0 rgba(0,0,0,.35)}
.desk2 .foot{position:absolute;left:0;right:0;bottom:1.5%;text-align:center;color:#efe7d0;font-size:13px}
.desk2 .clock{position:absolute;right:5%;top:2.5%;color:#efe7d0;font-size:13px}
`,pr=[],ct=(n,e,t="div")=>{const i=document.createElement(t);return n&&(i.className=n),e.appendChild(i),i};function B0(n,e={}){if(!document.getElementById("desk2-css")){const d=document.createElement("style");d.id="desk2-css",d.textContent=O0,document.head.appendChild(d)}const t=ct("desk2",n);let i=0,r=0,s="cards",a=0,o=null;const l=()=>pr.filter(d=>!d.if||d.if()),c={root:t,get tab(){var d;return(d=l()[i])==null?void 0:d.id},get focus(){return s},paper(){return o?o():null},showPaper(d){o=d,s="paper",a=0,c.render()},openTab(d){const h=l().findIndex(f=>f.id===d);h>=0&&(i=h,r=0,s="cards",o=null,c.render())},render(){t.innerHTML="",ct("clock",t).textContent=Vs();const d=ct("tabs",t),h=l();i=Math.min(i,h.length-1),h.forEach((u,v)=>{const x=ct("tab"+(v===i?" on":""),d);x.textContent=T("desk.tab."+u.id);const y=u.badge&&u.badge();y&&(ct("bd",x,"span").textContent=y),x.addEventListener("click",()=>{i=v,r=0,s="cards",o=null,c.render()})});const f=ct("cards",t),g=h[i]?h[i].items():[];r=Math.min(r,Math.max(0,g.length-1)),g.length||(ct("empty",f).textContent=T("desk.empty."+h[i].id)),g.forEach((u,v)=>{const x=ct("card"+(v===r&&s==="cards"||v===r?" sel":"")+(u.done?" done":""),f);x.textContent=u.label,u.sub&&(ct("",x,"small").textContent=u.sub),u.mark&&(ct("mk",x,"span").textContent=u.mark),x.addEventListener("click",()=>{r=v,o=u.paper,s="paper",a=0,c.render()})}),!o&&g[r]&&(o=g[r].paper),ct("ring",t),ct("coffee",t);const p=ct("stampbox",t);p.textContent=T("desk.stamps"),ct("s",p),ct("s",p);const _=ct("sticky",t);_.textContent=e.sticky?e.sticky():"";const m=o?o():null;if(m){const u=ct("paper",t);ct("",u,"h2").textContent=m.title,ct("az",u).textContent=m.az||"",m.text&&(ct("txt",u).textContent=m.text);const v=[];(m.rows||[]).forEach(y=>{const D=ct("row"+(y.cls?" "+y.cls:"")+(y.toggle?" tg":"")+(y.on?" on":""),u);if(D.textContent=y.text,y.toggle){const k=v.length;v.push({n:D,run:y.toggle}),D.addEventListener("click",()=>{a=k,y.toggle(),c.render()})}});const x=ct("acts",u);(m.actions||[]).forEach(y=>{const D=ct("act"+(y.enabled===!1?" off":""),x);D.textContent=y.label,y.sub&&(ct("",D,"small").textContent=y.sub);const k=v.length;v.push({n:D,run:y.enabled===!1?null:y.action}),D.addEventListener("click",()=>{a=k,y.enabled!==!1&&(y.action(),c.render())})}),m.stamp&&(ct("bigstamp",u).textContent=m.stamp),a=Math.min(a,Math.max(0,v.length-1)),s==="paper"&&v[a]&&(v[a].n.classList.add("sel"),v[a].n.scrollIntoView({block:"nearest"})),c.sel=v}else c.sel=[];ct("foot",t).textContent=T("desk.keys")},handle(d){const h=l(),f=h[i]?h[i].items():[];if(s==="cards")switch(d){case"ArrowLeft":case"KeyA":i=(i-1+h.length)%h.length,r=0,o=null;break;case"ArrowRight":case"KeyD":i=(i+1)%h.length,r=0,o=null;break;case"ArrowUp":case"KeyW":r=Math.max(0,r-1),o=f[r]&&f[r].paper;break;case"ArrowDown":case"KeyS":r=Math.min(f.length-1,r+1),o=f[r]&&f[r].paper;break;case"Enter":case"NumpadEnter":case"Space":case"KeyE":case"PadA":f[r]&&(o=f[r].paper,s="paper",a=0);break;case"Escape":case"PadB":case"PadStart":return e.onClose&&e.onClose(),!0;default:if(/^Digit[1-9]$/.test(d)){const g=Number(d.slice(5))-1;g<h.length&&(i=g,r=0,o=null)}else return!1}else{const g=(c.sel||[]).length;switch(d){case"ArrowUp":case"KeyW":a=Math.max(0,a-1);break;case"ArrowDown":case"KeyS":case"Tab":a=Math.min(g-1,a+1);break;case"Enter":case"NumpadEnter":case"Space":case"KeyE":case"PadA":{const p=c.sel[a];p&&p.run&&p.run();break}case"Escape":case"PadB":case"ArrowLeft":case"Backspace":s="cards";break;default:if(/^Digit[1-9]$/.test(d)){const p=c.sel.filter(_=>_.n.classList.contains("act"))[Number(d.slice(5))-1];p&&p.run&&p.run()}else return!1}}return c.render(),!0},destroy(){t.remove()}};return c.render(),c}const z0={from:"agency"},G0={from:"agency"},H0={from:"court"},V0={agency_grant:z0,agency_grant_ok:G0,court_assign_moosreiner:H0},rs=[];function Sl(n){return rs.push(n),n}const Di={},ss=()=>C.clock.minutes;function jd(){const n=(t,i)=>{C[t]==null&&(C[t]=i)};n("phone",{mails:[],msgs:[],seq:1}),n("post",[]),n("forms",[]),n("events",[]),n("items",[]),n("cal",[]),C.flags=C.flags||{},C.flags.f=C.flags.f||{};const e=C.character;e&&(e.gender||(e.gender="m"),e.partnerGender||(e.partnerGender="f"));for(const t of rs)t.ensure&&t.ensure(C);W0()}function W0(){const n=C.character||{gender:"m",partnerGender:"f"};z_({"val.partner":"val.partner."+n.partnerGender,"word.partner":"word.partner."+n.partnerGender,"word.parent":"word.parent."+n.gender,"word.partnerName":"word.partnerName."+n.partnerGender,"contact.partner":"word.partnerName."+n.partnerGender,"action.family":"action.family."+n.partnerGender})}function Zd(){jd();for(const n of rs)n.start&&n.start(C)}const Pr=()=>C.phone.seq++;function ca(n,e={},t={}){const i={uid:Pr(),id:n,params:e,at:ss(),read:!1,done:!1,...t};return C.phone.mails.unshift(i),C.phone.mails.length>60&&C.phone.mails.pop(),Ee.emit("phone:new",{kind:"mail",item:i}),i}function $d(n,e,t={},i={}){const r={uid:Pr(),from:n,key:e,params:t,at:ss(),read:!1,...i};return C.phone.msgs.unshift(r),C.phone.msgs.length>60&&C.phone.msgs.pop(),Ee.emit("phone:new",{kind:"msg",item:r}),r}function xn(n,e={},t={}){const i={uid:Pr(),id:n,params:e,at:ss(),read:!1,...t};return C.post.unshift(i),C.post.length>40&&C.post.pop(),Ee.emit("hud:toast",{key:"toast.post",params:{t:"post."+n+".title"}}),i}function X0(n,e,t,i=12,r={}){const s={uid:Pr(),key:n,params:e,day:t,hour:i,...r};return C.cal.push(s),s}function Jd(n){C.cal=C.cal.filter(e=>!n(e))}function as(n,e,t={}){C.events.push({at:ss()+e,id:n,data:t})}const Ko=()=>({mail:C.phone.mails.filter(n=>!n.read).length,msg:C.phone.msgs.filter(n=>!n.read).length});function K0(n){Ee.emit("ui:queue",n)}function q0(){if(!C.events||!C.events.length)return;const n=ss(),e=C.events.filter(t=>t.at<=n);if(e.length){C.events=C.events.filter(t=>t.at>n);for(const t of e)Di[t.id]?Di[t.id](t.data||{}):console.warn("event?",t.id)}}Ee.on("clock:minute",()=>{C.phone&&q0()});Ee.on("clock:hour",n=>{if(C.phone)for(const e of rs)e.hour&&e.hour(n)});Ee.on("clock:day",n=>{if(C.phone)for(const e of rs)e.day&&e.day(n)});const Y0={weekday:0,hour:6},j0="Abrechnung jede Spielwoche (Montag 06:00). Beträge sind Wochenbeträge (Monatsbetrag / 4).",Z0=[{id:"rent",amount:145,housing:!0},{id:"power",amount:22},{id:"mobile",amount:8},{id:"internet",amount:9},{id:"car",amount:18},{id:"fuel",amount:20},{id:"liability",amount:2},{id:"proLiability",amount:6},{id:"kita",amount:40,if:{flag:"kita"}},{id:"office",amount:120,if:{flag:"office"}},{id:"staff",amount:260,if:{flag:"staff"}}],$0={amount:150,weeks:4},J0={fee1:5,fee2:12,garnish:.3,schufaDays:42,rep:{offices:-5,authority:-3}},Yt={settle:Y0,note:j0,costs:Z0,grant:$0,dunning:J0},Qd=Yt,da=[],eh=[],Ii=n=>Math.round(n*100)/100;function ci(n,e,t={}){if(!n)return;fn("money",n);const i=C.bank;i.tx.unshift({at:C.clock.minutes,amount:Ii(n),key:e,params:t}),i.tx.length>50&&i.tx.pop()}function Ml(n,e,t){const i=C.bank;if(n>0&&i.pfaendung&&i.debts.length){const r=Ii(n*Yt.dunning.garnish);return ci(n,e,t),ci(-r,"tx.garnish"),Q0(r),n-r}return ci(n,e,t),n}Vt.__money=n=>ci(n,n<0?"tx.spent":"tx.received");Vt.pay=n=>ci(-n.amount,n.key||"tx.spent",n.params||{});Vt.earn=n=>Ml(n.amount,n.key||"tx.received",n.params||{});function Q0(n){const e=C.bank;for(const t of e.debts){if(n<=0)break;const i=Math.min(n,t.amount);t.amount=Ii(t.amount-i),n=Ii(n-i)}e.debts=e.debts.filter(t=>t.amount>.009),e.debts.length||th()}function th(){const n=C.bank;n.pfaendung&&(n.pfaendung=!1,xn("pfaendung_end"))}function Qr(){const n=[];for(const e of Yt.costs)wt(e.if)&&n.push({id:e.id,amount:e.housing?El():e.amount});for(const e of eh)n.push(...e());return n}const El=()=>qo.rent?qo.rent():Yt.costs.find(n=>n.id==="rent").amount,qo={};function ea(){const n=[];for(const e of da)n.push(...e());return n.filter(e=>e.amount)}const or=()=>Ii(C.bank.debts.reduce((n,e)=>n+e.amount,0)),ha=()=>C.bank.schufaUntil>pt().day;ui.schufa=()=>ha();ui.noSchufa=()=>!ha();ui.debts=()=>C.bank.debts.length>0;ui.rentDebt=()=>C.bank.debts.some(n=>n.costId==="rent"&&!n.deferred);Er.deferRent=()=>{for(const n of C.bank.debts)n.costId==="rent"&&(n.deferred=!0,n.stage=Math.max(0,n.stage-1))};function $r(){const n=pt();let e=n.day+(7+Yt.settle.weekday-n.weekday)%7;return e===n.day&&n.hourFloat>=Yt.settle.hour&&(e+=7),e===0&&(e=7),e}function nh(n=pt()){const e=C.bank;e.lastSettle=n.day;const t=Math.floor(n.day/7)+1;let i=0,r=0,s=0;for(const a of ea())Ml(a.amount,a.key,a.params),i+=a.amount;for(const a of e.debts){if(a.deferred){a.deferred=!1;continue}if(a.stage++,a.stage===1)a.amount=Ii(a.amount+Yt.dunning.fee1),xn("mahnung1",{what:"cost."+a.costId,amount:a.amount.toFixed(2)}),fn("mood",-4),fn("strain",4);else if(a.stage===2)a.amount=Ii(a.amount+Yt.dunning.fee2),xn("mahnung2",{what:"cost."+a.costId,amount:a.amount.toFixed(2)}),fn("mood",-6),fn("strain",6);else if(!e.pfaendung){e.pfaendung=!0,e.schufaUntil=n.day+Yt.dunning.schufaDays;for(const[o,l]of Object.entries(Yt.dunning.rep))fn(o,l);xn("pfaendung",{amount:or().toFixed(2)}),fn("mood",-12),fn("strain",10),Ee.emit("hud:toast",{key:"toast.pfaendung",stamp:!0})}}for(const a of Qr())a.amount&&(C.stats.money>=a.amount?(ci(-a.amount,"cost."+a.id),r+=a.amount):(e.debts.push({uid:Pr(),costId:a.id,amount:a.amount,stage:0,since:n.day}),s+=a.amount));$d("bank",s?"msg.bank.settleUnpaid":"msg.bank.settle",{week:t,inc:i.toFixed(2),out:r.toFixed(2),unpaid:s.toFixed(2),bal:C.stats.money.toFixed(2)}),s&&Ee.emit("hud:toast",{key:"toast.unpaid",stamp:!0}),Ee.emit("eco:settled",{week:t,inSum:i,outSum:r,unpaid:s})}function wl(n){const e=C.bank,t=e.debts.find(i=>i.uid===n);return!t||C.stats.money<t.amount?!1:(ci(-t.amount,"tx.debtPaid",{what:"cost."+t.costId}),e.debts=e.debts.filter(i=>i!==t),e.debts.length||th(),!0)}function Yo(){let n=0;for(const e of[...C.bank.debts].sort((t,i)=>i.stage-t.stage))wl(e.uid)&&n++;return n}da.push(()=>{const n=C.bank;return n.grantWeeks>0?(n.grantWeeks--,[{amount:Yt.grant.amount,key:"tx.grant"}]):[]});Er.grantStart=()=>{C.bank.grantWeeks=Yt.grant.weeks};Sl({ensure(n){n.bank||(n.bank={tx:[],debts:[],pfaendung:!1,schufaUntil:-1,lastSettle:0,grantWeeks:0})},start(){xn("lease",{rent:El()}),$d("partner","msg.partner.start"),ca("agency_grant")},hour(n){n.weekday===Yt.settle.weekday&&n.hour===Yt.settle.hour&&n.day>0&&C.bank.lastSettle!==n.day&&nh(n)}});const ex=Object.freeze(Object.defineProperty({__proto__:null,COSTS:eh,ECO:Qd,HOUSING:qo,INCOME:da,credit:Ml,debtTotal:or,housingRent:El,nextSettleDay:$r,payAll:Yo,payDebt:wl,schufa:ha,settle:nh,tx:ci,weeklyCosts:Qr,weeklyIncome:ea},Symbol.toStringTag,{value:"Module"})),tx={minutes:45,error:.35,deadlineDays:4,unique:!0,do:{flag:"grantFiled",xp:{law:20}},reply:{inMin:900,mail:"agency_grant_ok",do:{custom:"grantStart"}},onMiss:{stats:{mood:-6}}},nx={minutes:50,error:.3,deadlineDays:10,unique:!0,do:{case:{flag:"vv"},if:{cond:{caseFlag:"checked"},then:{rep:{court:4},xp:{law:15,finance:10}},else:{rep:{court:-2},note:"note.vvSloppy"}}},onMiss:{rep:{court:-8},post:"court_vv_missed"}},ix={minutes:25,error:.25,deadlineDays:5,unique:!0,do:{case:{flag:"revoked",finances:10},xp:{law:15},schedule:{id:"dialog",inMin:200,data:{id:"bernd_call"}}},onMiss:{case:{finances:-15}}},rx={minutes:60,error:.3,deadlineDays:7,unique:!0,do:{case:{flag:"hzpDone"},xp:{law:15,network:10}},reply:{inMin:1440,post:"hzp_ok",do:{case:{finances:30,wellbeing:10},rep:{offices:3}}},onMiss:{case:{wellbeing:-15},rep:{offices:-2}}},sx={gruendungszuschuss:tx,vermoegensverzeichnis:nx,kontovollmacht_widerruf:ix,hzp_antrag:rx},Ni=sx;function ih(n,e={},t={}){const i=Ni[n];if(!i)return console.warn("form?",n),null;if(i.unique&&C.forms.some(a=>a.id===n&&a.status!=="missed"&&(!t.ref||a.ref===t.ref)))return null;const r=pt().day;t.ref&&(e={...e,client:"case."+t.ref+".client"});const s={uid:Pr(),id:n,params:e,at:C.clock.minutes,deadline:i.deadlineDays!=null?r+i.deadlineDays:null,status:"open",returned:0,...t};return C.forms.unshift(s),s.deadline!=null&&X0("cal.form",{form:"form."+n+".title",client:e.client||""},s.deadline,18,{kind:"deadline",ref:"form:"+s.uid}),Ee.emit("hud:toast",{key:"toast.form",params:{t:"form."+n+".title"}}),s}Vt.form=n=>{const e=typeof n=="string"?{id:n}:n;ih(e.id,e.params||{},e.extra||{})};function rh(n){const e=Ni[n.id];return Math.max(0,Math.min(.9,(e.error??.3)-.06*la("law")))}function $a(n,e){const t=Ni[n.id];return Math.max(5,Math.round(t.minutes*(e?1.8:1)*(1-.05*la("law"))))}function ax(n,e,t={}){const i=Ni[n.id];return!e&&Math.random()<rh(n)?(n.returned++,xn("form_returned",{form:"form."+n.id+".title"}),"returned"):(n.status="done",n.doneAt=C.clock.minutes,Jd(r=>r.ref==="form:"+n.uid),kt(i.do,{...t,caseId:n.ref,form:n,params:n.params}),i.reply&&as("formReply",i.reply.inMin||600,{id:n.id,ref:n.ref,params:n.params}),Ee.emit("form:done",n),"done")}Di.formReply=({id:n,ref:e,params:t})=>{const i=Ni[n].reply;i.mail&&ca(i.mail,t||{},{ref:e}),i.post&&xn(i.post,t||{},{ref:e}),i.do&&kt(i.do,{caseId:e})};Sl({day(n){for(const e of C.forms)e.status==="open"&&e.deadline!=null&&n.day>e.deadline&&(e.status="missed",Jd(t=>t.ref==="form:"+e.uid),xn("form_missed",{form:"form."+e.id+".title"}),kt(Ni[e.id].onMiss,{caseId:e.ref,form:e}))},start(){ih("gruendungszuschuss")}});const ox=[{id:"partner",actions:[{id:"chat",minutes:10,daily:!0,do:{stats:{partner:3,mood:2}}}]},{id:"agency",hours:[8,16],workdays:!0,actions:[{id:"askGrant",minutes:20,once:!0,if:{flag:"grantFiled"},do:{stats:{mood:-2},xp:{network:25},rep:{offices:1}}}]},{id:"landlord",hours:[9,19],actions:[{id:"defer",minutes:10,once:!0,if:{custom:"rentDebt"},do:{custom:"deferRent",stats:{mood:-5}}},{id:"mold",minutes:10,daily:!0,do:{stats:{mood:2,strain:-1}}}]},{id:"bank",hours:[8,18],workdays:!0,actions:[{id:"advice",minutes:20,once:!0,do:{xp:{finance:35},stats:{mood:-1}}}]}],lx=ox;function cx(n){return wt(n.if)}function $c(n){const e=pt();if(n.workdays&&e.weekday>=5)return!1;if(n.hours){const[t,i]=n.hours,r=e.hourFloat;if(!(i>24?r>=t||r<i-24:r>=t&&r<i))return!1}return!0}function Jc(n,e){const t="call:"+n.id+":"+e.id,i=C.flags.daily=C.flags.daily||{};return e.daily?i[t]===pt().day:e.once?!!(C.flags.f&&C.flags.f[t]):!1}function dx(n,e){const t="call:"+n.id+":"+e.id;e.daily&&((C.flags.daily=C.flags.daily||{})[t]=pt().day),e.once&&(C.flags.f[t]=!0)}const hx=V0,Rt=n=>Number(n).toLocaleString("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2})+" €";function ft(n,e={}){const t={},i={},r=s=>typeof s=="string"&&s.includes(".")&&Gd(s);for(const[s,a]of Object.entries(e||{}))t[s]=r(a)?T(a):a;for(const[s,a]of Object.entries(e||{}))i[s]=r(a)?T(a,t):a;return T(n,i)}function ni(n){const e=Math.floor(n/1440),t=Math.floor(n-e*1440);return T("wd."+xl[e%7])+" "+T("hud.day",{n:e+1})+", "+String(Math.floor(t/60)).padStart(2,"0")+":"+String(t%60).padStart(2,"0")}const Si=n=>T("wd."+xl[n%7])+" · "+T("hud.day",{n:n+1});function ux(n){const e=a=>()=>{a.read=!0;const l=((hx[a.id]||{}).actions||[]).filter(c=>wt(c.if,{caseId:a.ref,mail:a}));return{id:"mail:"+a.id,title:ft("mail."+a.id+".subj",a.params),body:T("phone.from")+": "+ft("mail."+a.id+".from",a.params)+`
`+ni(a.at)+`

`+ft("mail."+a.id+".body",a.params)+(a.done&&a.choice?`

✔ `+ft("mail."+a.id+".act."+a.choice,a.params):""),items:a.done?[]:l.map(c=>({label:ft("mail."+a.id+".act."+c.id,a.params),sub:c.minutes?n.effectText(c.do,c.minutes):"",action:()=>{a.done=!0,a.choice=c.id;const d=h=>kt(c.do,{...h,caseId:a.ref,mail:a,params:a.params});c.minutes?n.doTimed(ft("mail."+a.id+".act."+c.id,a.params),c.minutes,d):d({})}}))}};Ti.push({id:"mail",icon:"✉",color:"#3d5a6b",badge:()=>Ko().mail,screen:()=>({id:"mail",title:T("app.mail"),body:C.phone.mails.length?"":T("phone.noMail"),items:C.phone.mails.map(a=>({label:(a.read?"":"● ")+ft("mail."+a.id+".subj",a.params),sub:ft("mail."+a.id+".from",a.params)+" · "+ni(a.at),action:()=>e(a)}))})}),Ti.push({id:"msgs",icon:"☰",color:"#4f6b3d",badge:()=>Ko().msg,screen:()=>{const a=C.phone.msgs,o={id:"msgs",title:T("app.msgs"),body:a.length?"":T("phone.noMsg"),items:a.map(l=>({label:(l.read?"":"● ")+T("contact."+l.from),sub:ft(l.key,l.params)+" · "+ni(l.at)}))};return a.forEach(l=>l.read=!0),o}});const t=a=>()=>{const o=$c(a),l=(a.actions||[]).filter(d=>wt(d.if)),c=[];a.dialog&&n.startDialog&&c.push({label:T("call.talk"),sub:T("call.talkSub"),enabled:o&&wt(a.dialogIf),action:()=>{n.setPhone(!1),n.startDialog(typeof a.dialog=="function"?a.dialog():a.dialog,{phone:!0,contact:a.id})}});for(const d of l)c.push({label:T("call."+a.id+"."+d.id),sub:n.effectText(d.do,d.minutes)+(Jc(a,d)?" · "+T("call.used"):""),enabled:o&&!Jc(a,d),action:()=>{dx(a,d),n.doTimed(T("contact."+a.id)+": "+T("call."+a.id+"."+d.id),d.minutes,h=>{kt(d.do,h),h.lines.push({text:T("call."+a.id+"."+d.id+".res")})})}});return{id:"call:"+a.id,title:"☏ "+T("contact."+a.id),body:T("contact."+a.id+".info")+`
`+T(o?"call.reachable":"call.unreachable"),items:c}};Ti.push({id:"calls",icon:"☏",color:"#6b5a3d",screen:()=>({id:"calls",title:T("app.calls"),items:lx.filter(cx).map(a=>({label:T("contact."+a.id),sub:$c(a)?T("call.reachable"):T("call.unreachable"),action:()=>t(a)}))})}),Ti.push({id:"cal",icon:"▦",color:"#6b3d3d",badge:()=>r().filter(a=>a.day<=pt().day+1&&a.kind==="deadline").length,screen:()=>({id:"cal",title:T("app.cal"),body:r().length?"":T("phone.noCal"),items:r().map(a=>({label:(a.kind==="deadline"?"⚑ ":"")+Si(a.day)+(a.hour!=null?", "+String(Math.floor(a.hour)).padStart(2,"0")+":00":""),sub:ft(a.key,a.params)}))})}),Ti.push({id:"bank",icon:"€",color:"#3d6b5e",badge:()=>C.bank.debts.length,screen:()=>i()});function i(){const a=C.bank,o=[];a.debts.length>1&&o.push({label:T("bank.payAll"),sub:Rt(or()),enabled:C.stats.money>0,action:()=>{Yo()}});for(const l of a.debts)o.push({label:T("cost."+l.costId)+": "+Rt(l.amount),sub:T("bank.stage."+Math.min(3,l.stage)),enabled:C.stats.money>=l.amount,action:()=>{wl(l.uid)}});o.push({label:T("bank.weekly"),action:()=>()=>({id:"bank:weekly",title:T("bank.weekly"),body:T("bank.nextSettle",{d:Si($r())}),items:[...ea().map(l=>({label:"+ "+Rt(l.amount),sub:ft(l.key,l.params)})),...Qr().map(l=>({label:"− "+Rt(l.amount),sub:T("cost."+l.id)}))]})}),o.push({label:T("bank.tx"),action:()=>()=>({id:"bank:tx",title:T("bank.tx"),items:a.tx.slice(0,30).map(l=>({label:(l.amount>0?"+ ":"− ")+Rt(Math.abs(l.amount)),sub:ft(l.key,l.params)+" · "+ni(l.at)}))})});for(const l of fx)o.push(...l());return{id:"bank",title:T("app.bank"),body:T("bank.balance",{v:Rt(C.stats.money)})+(a.debts.length?`
`+T("bank.open",{v:Rt(or())}):"")+(a.pfaendung?`
⚠ `+T("bank.pfaendung"):"")+(ha()?`
⚠ `+T("bank.schufa"):""),items:o}}function r(){const a=[...C.cal.filter(o=>o.day>=pt().day)];return a.push({key:"cal.settle",params:{v:Rt(Qr().reduce((o,l)=>o+l.amount,0))},day:$r(),hour:Qd.settle.hour,kind:"info"}),a.sort((o,l)=>o.day*24+(o.hour||0)-(l.day*24+(l.hour||0)))}n.calEntries=r,pr.push({id:"post",badge:()=>C.post.filter(a=>!a.read).length||"",items:()=>C.post.map(a=>({label:ft("post."+a.id+".title",a.params),sub:ni(a.at),mark:a.read?"":T("desk.new"),paper:()=>(a.read=!0,{title:ft("post."+a.id+".title",a.params),az:ft("post."+a.id+".from",a.params)+" · "+ni(a.at),text:ft("post."+a.id+".body",a.params),stamp:Gd("post."+a.id+".stamp")?T("post."+a.id+".stamp"):"",actions:(px[a.id]||[]).map(o=>o(a)).filter(Boolean)})}))}),pr.push({id:"forms",badge:()=>C.forms.filter(a=>a.status==="open").length||"",items:()=>[...C.forms].sort((a,o)=>(a.status==="open"?0:1)-(o.status==="open"?0:1)).map(a=>({label:ft("form."+a.id+".title",a.params),sub:a.status==="open"?a.deadline!=null?T("desk.until",{d:Si(a.deadline)}):"":T("form.status."+a.status),mark:a.status==="open"?a.returned?T("desk.returned"):T("desk.open"):"",done:a.status!=="open",paper:()=>s(a)}))});function s(a){Ni[a.id];const o=a.status==="open",l=ft("form."+a.id+".title",a.params),c=d=>()=>n.doTimed(T("form.stampTitle",{t:l}),$a(a,d),h=>{const f=ax(a,d,h);h.lines.push({text:T(f==="done"?"form.ok":"form.err"),cls:f==="done"?"plus":"minus"})});return{title:l,az:T("desk.formAz",{n:a.uid})+(a.deadline!=null?" · "+T("desk.until",{d:Si(a.deadline)}):""),text:ft("form."+a.id+".body",a.params),stamp:a.status==="done"?T("desk.stampDone"):a.status==="missed"?T("desk.stampMissed"):"",actions:o?[{label:T("form.careful"),sub:T("unit.min",{n:$a(a,!0)})+" · "+T("form.noErr"),action:c(!0)},{label:T("form.fast"),sub:T("unit.min",{n:$a(a,!1)})+" · "+T("form.errChance",{p:Math.round(rh(a)*100)}),action:c(!1)}]:[]}}pr.push({id:"konto",items:()=>[{label:T("desk.statement"),sub:Rt(C.stats.money),paper:()=>({title:T("desk.statement"),az:T("desk.statementAz")+" · "+ni(C.clock.minutes),rows:[{text:T("desk.stHead"),cls:"head"},...C.bank.tx.slice(0,22).map(a=>({text:ni(a.at).padEnd(22)+(a.amount>0?"+":"−")+Rt(Math.abs(a.amount)).padStart(11)+"  "+ft(a.key,a.params),cls:a.amount>0?"plus":"minus"}))],text:T("bank.balance",{v:Rt(C.stats.money)})+(C.bank.debts.length?`
`+T("bank.open",{v:Rt(or())}):""),actions:C.bank.debts.length?[{label:T("bank.payAll"),sub:Rt(or()),enabled:C.stats.money>0,action:()=>Yo()}]:[]})},{label:T("bank.weekly"),sub:Si($r()),paper:()=>({title:T("bank.weekly"),az:T("bank.nextSettle",{d:Si($r())}),rows:[...ea().map(a=>({text:("+"+Rt(a.amount)).padStart(12)+"  "+ft(a.key,a.params),cls:"plus"})),...Qr().map(a=>({text:("−"+Rt(a.amount)).padStart(12)+"  "+T("cost."+a.id),cls:"minus"}))],actions:[]})}]})}const fx=[],px={},sh=[{id:"haberl",interior:"amt",floor:1,x:5,y:4,look:{skin:0,hair:3,hairStyle:3,coat:4,pants:1},portrait:{skin:"#e0b48e",hair:"#7a7a72",style:"bun",coat:"#6a4a5a",glasses:!0,age:"mid",earrings:!0,bg:"#4a4a3e"},hours:[7,17],dialogs:[{if:{noFlag:"introAuthority"},id:"intro_authority"}]},{id:"grollhuber",interior:"gericht",floor:2,x:2,y:6,look:{skin:1,hair:4,hairStyle:2,coat:5,pants:0},portrait:{skin:"#d39a78",hair:"#cfcac0",style:"bald",coat:"#2b2a32",tie:"#7a2a24",age:"old",mustache:"#bdb8ae",bg:"#4a3a32"},hours:[7,16],dialogs:[{if:{noFlag:"introCourt"},id:"intro_court"}]},{id:"hildegard",interior:"heim",floor:1,x:2,y:2,look:{skin:0,hair:4,hairStyle:3,coat:2,pants:2},portrait:{skin:"#ecc4a2",hair:"#e2ded6",style:"bun",coat:"#7a8a9a",age:"old",bg:"#5a5446"},if:{caseActive:"moosreiner"},dialogs:[{if:{caseNoFlag:["moosreiner","visited"]},id:"moosreiner_visit"},{id:"moosreiner_again"}]},{id:"obermaier",interior:"heim",floor:0,x:4,y:1,look:{skin:1,hair:1,hairStyle:1,coat:0,pants:1},portrait:{skin:"#d9a57a",hair:"#8a4a2a",style:"long",coat:"#e8e2d2",age:"mid",bg:"#3e4a4a"},dialogs:[{if:{caseActive:"moosreiner",caseNoFlag:["moosreiner","pdlTalk"]},id:"pdl_moosreiner"}]},{id:"pichlmaier",interior:"amt",floor:0,x:6,y:1,look:{skin:1,hair:0,hairStyle:0,coat:3,pants:0},portrait:{skin:"#d9a57a",hair:"#3a2a1e",style:"short",coat:"#8a7a5a",glasses:!0,mustache:"#3a2a1e",age:"mid",bg:"#4a463c"},hours:[8,16],dialogs:[{if:{caseFlag:["moosreiner","hzpNeeded"],caseNoFlag:["moosreiner","hzpForm"]},id:"sozialamt_hzp"}]},{id:"bernd",interior:"none",floor:0,x:0,y:0,look:{skin:1,hair:2,hairStyle:0,coat:1,pants:0},portrait:{skin:"#d9a57a",hair:"#a07a3a",style:"short",coat:"#3a3a40",age:"mid",bg:"#2a3436"}}],mx={npc:"haberl",start:"start",nodes:{start:{mood:"sly",options:[{type:"sensible",do:{rep:{authority:3}},next:"q1"},{type:"witty",do:{rep:{authority:2},stats:{mood:2}},next:"q1"},{type:"stupid",do:{rep:{authority:-3}},next:"q1bad"},{type:"aggressive",do:{rep:{authority:-5}},next:"q1bad"},{type:"special",if:{skill:{law:2}},do:{rep:{authority:6},xp:{law:10}},next:"q1"},{type:"special",if:{perk:"charmant"},do:{rep:{authority:5}},next:"q1"}]},q1bad:{mood:"angry",next:"q1"},q1:{options:[{type:"sensible",do:{rep:{authority:4},xp:{talk:15}},next:"good"},{type:"witty",do:{rep:{authority:1},stats:{mood:2}},next:"ok"},{type:"stupid",do:{rep:{authority:-4}},next:"bad"},{type:"special",if:{skill:{clinical:2}},do:{rep:{authority:7},xp:{law:15,clinical:10}},next:"good"}]},good:{mood:"happy",do:{flag:"introAuthority",custom:"checkFirstCase",rep:{authority:2}}},ok:{mood:"happy",do:{flag:"introAuthority",custom:"checkFirstCase"}},bad:{mood:"neutral",do:{flag:"introAuthority",custom:"checkFirstCase"}}}},gx={npc:"grollhuber",start:"start",nodes:{start:{mood:"angry",options:[{type:"sensible",do:{rep:{court:2}},next:"q1"},{type:"witty",do:{rep:{court:-1},stats:{mood:3}},next:"w1"},{type:"aggressive",do:{rep:{court:-4}},next:"q1"},{type:"special",if:{rep:{authority:5}},do:{rep:{court:5}},next:"q1"}]},w1:{mood:"sly",next:"q1"},q1:{options:[{type:"sensible",do:{rep:{court:5}},next:"good"},{type:"special",if:{skill:{law:3}},do:{rep:{court:8},xp:{law:10}},next:"good"},{type:"stupid",do:{stats:{mood:1}},next:"ok"},{type:"witty",do:{rep:{court:1}},next:"ok"}]},good:{mood:"neutral",do:{flag:"introCourt",custom:"checkFirstCase",xp:{talk:10}}},ok:{mood:"sly",do:{flag:"introCourt",custom:"checkFirstCase"}}}},_x={npc:"hildegard",case:"moosreiner",start:"start",nodes:{start:{mood:"happy",options:[{type:"sensible",do:{case:{trust:2}},next:"conf"},{type:"special",if:{skill:{clinical:3}},do:{case:{trust:10},xp:{clinical:20}},next:"sepp"},{type:"witty",do:{case:{trust:4},stats:{mood:2}},next:"conf"},{type:"stupid",do:{case:{trust:-10,wellbeing:-8}},next:"sad"},{type:"aggressive",do:{case:{trust:-6}},next:"conf"}]},conf:{mood:"confused",do:{case:{flag:"suspect"},form:{id:"kontovollmacht_widerruf",extra:{ref:"moosreiner"}}},options:[{type:"sensible",next:"bernd"},{type:"sensible",next:"heim"},{type:"leave",next:"end"}]},sepp:{mood:"happy",do:{case:{flag:"suspect",trust:3},form:{id:"kontovollmacht_widerruf",extra:{ref:"moosreiner"}}},options:[{type:"sensible",do:{case:{trust:5,wellbeing:5}},next:"good"},{type:"sensible",next:"heim"}]},bernd:{mood:"confused",options:[{type:"sensible",next:"good"},{type:"witty",do:{case:{trust:2}},next:"good"}]},heim:{mood:"sad",options:[{type:"sensible",do:{case:{wellbeing:5}},next:"good"},{type:"special",if:{skill:{clinical:4}},do:{case:{trust:8,wellbeing:8},stats:{mood:4}},next:"good"},{type:"stupid",do:{case:{trust:-8}},next:"sad"}]},sad:{who:"narr",mood:"sad",do:{rep:{clients:-2}},next:"bad"},good:{mood:"happy",do:{case:{flag:"visited"},xp:{talk:15,clinical:10},stats:{mood:3}}},bad:{who:"narr",mood:"sad",do:{case:{flag:"visited"},stats:{mood:-5,strain:3}}},end:{mood:"happy",do:{case:{flag:"visited"}}}}},xx={npc:"hildegard",case:"moosreiner",start:"start",nodes:{start:{mood:"happy",options:[{type:"sensible",minutes:25,do:{case:{trust:3,wellbeing:3},stats:{mood:2},xp:{clinical:5}},next:"bye"},{type:"leave",next:null}]},bye:{mood:"happy"}}},yx={npc:"obermaier",case:"moosreiner",start:"start",nodes:{start:{mood:"angry",options:[{type:"sensible",next:"n1"},{type:"witty",do:{stats:{mood:2}},next:"n1"}]},n1:{do:{case:{flag:["suspect","pdlTalk"]},form:{id:"kontovollmacht_widerruf",extra:{ref:"moosreiner"}}},options:[{type:"sensible",next:"n2"},{type:"special",if:{skill:{talk:3}},next:"notes"},{type:"aggressive",next:"angry"}]},notes:{mood:"sly",do:{case:{flag:"evidence"},xp:{talk:20}},next:"n2"},angry:{mood:"angry",do:{flag:"obermaierAngry",case:{flag:"hzpNeeded"},stats:{mood:-2}}},n2:{do:{case:{flag:"hzpNeeded"}}}}},vx={npc:"pichlmaier",case:"moosreiner",start:"start",nodes:{start:{options:[{type:"sensible",next:"n1"},{type:"special",if:{skill:{network:2}},do:{rep:{offices:4},case:{flag:"fast"}},next:"n1"},{type:"aggressive",do:{rep:{offices:-3}},next:"n1"}]},n1:{do:{form:{id:"hzp_antrag",extra:{ref:"moosreiner"}},case:{flag:"hzpForm"}},options:[{type:"sensible",next:"end"},{type:"witty",do:{rep:{offices:2},stats:{mood:2}},next:"end"}]},end:{mood:"sly"}}},bx={npc:"bernd",case:"moosreiner",phone:!0,start:"start",nodes:{start:{mood:"angry",options:[{type:"sensible",next:"explain"},{type:"aggressive",do:{rep:{relatives:-10}},next:"threat"},{type:"special",if:{skill:{law:3}},next:"pay"},{type:"smart",if:{caseFlag:"evidence"},next:"pay"},{type:"witty",if:{caseFlag:"checked"},do:{stats:{mood:3}},next:"explain"},{type:"stupid",do:{case:{finances:-10,flag:"berndDone"},rep:{court:-3}},next:"stupid"}]},explain:{mood:"shock",options:[{type:"sensible",next:"pay2"},{type:"aggressive",next:"threat"}]},pay2:{goto:[{if:{skill:{talk:2}},node:"pay"},{node:"haggle"}]},haggle:{mood:"sly",options:[{type:"sensible",do:{case:{finances:15,flag:"berndDone"},rep:{relatives:2}},next:"end"},{type:"aggressive",next:"threat"}]},threat:{mood:"angry",do:{rep:{court:-5,relatives:-10},case:{flag:"berndDone"},flag:"berndComplaint"},next:"end"},pay:{mood:"shock",do:{case:{finances:25,flag:["berndDone","berndPaid"]},rep:{relatives:-3,court:4},xp:{law:20}},next:"end"},stupid:{mood:"sly",next:"end"},end:{who:"narr"}}},Sx={start:"start",nodes:{start:{}}},Mx={intro_authority:mx,intro_court:gx,moosreiner_visit:_x,moosreiner_again:xx,pdl_moosreiner:yx,sozialamt_hzp:vx,bernd_call:bx,idle:Sx},Ex=Object.assign({"../data/dialogs/m4.json":Mx}),ah={};for(const n of Object.values(Ex))Object.assign(ah,n);function wx(n,e){if(Array.isArray(n.start))for(const t of n.start){if(typeof t=="string")return t;if(wt(t.if,e))return t.node}return n.start||"start"}function Tx(n,e,t){let i=n.nodes[e],r=0;for(;i&&i.goto&&r++<10;){const s=i.goto.find(a=>!a.if||wt(a.if,t));if(!s)break;e=s.node,i=n.nodes[e]}return e}function Ax(n,e,t,i){const r=n.nodes[t],s=C.flags.f=C.flags.f||{};return(r.options||[]).map((a,o)=>({o:a,i:o,ok:wt(a.if,i)&&!(a.once&&s["dlg:"+e+":"+t+":"+o])})).filter(a=>a.ok||!a.o.hide&&a.o.if&&!(a.o.once&&s["dlg:"+e+":"+t+":"+a.i]))}function Cx(n,e,t,i,r){return i.o.once&&(C.flags.f["dlg:"+e+":"+t+":"+i.i]=!0),kt(i.o.do,r),i.o.next||null}function kx(n,e,t){const i=n.nodes[e];i&&i.do&&kt(i.do,t)}const Rx={az:"XVII 0412/27",client:{npc:"hildegard",age:84},type:"dementia",circles:["finance","health","residence"],fee:95,start:{trust:30,wellbeing:45,finances:30},onStart:{mail:"court_assign_moosreiner",form:{id:"vermoegensverzeichnis",extra:{ref:"moosreiner"}},flag:"case1"},tasks:[{id:"visit",done:{caseFlag:"visited"}},{id:"statement",done:{caseFlag:"checked"}},{id:"pdl",done:{caseFlag:"pdlTalk"}},{id:"revoke",if:{caseFlag:"suspect"},done:{caseFlag:"revoked"}},{id:"bernd",if:{caseFlag:"revoked"},done:{caseFlag:"berndDone"}},{id:"hzp",if:{caseFlag:"hzpNeeded"},done:{caseFlag:"hzpDone"}},{id:"vv",done:{caseFlag:"vv"}}],docs:[{id:"konto",minutes:30,lines:[{d:"01.10.",amt:1312.4},{d:"02.10.",amt:-2890},{d:"03.10.",amt:-500,sus:!0},{d:"05.10.",amt:-18.36},{d:"09.10.",amt:-42.8},{d:"12.10.",amt:-449,sus:!0},{d:"15.10.",amt:-26},{d:"17.10.",amt:-500,sus:!0},{d:"23.10.",amt:-89.9,sus:!0},{d:"28.10.",amt:-35},{d:"30.10.",amt:12}],result:{all:{case:{flag:["checked","suspect","hzpNeeded"],finances:5},xp:{finance:45},form:{id:"kontovollmacht_widerruf",extra:{ref:"moosreiner"}}},some:{case:{flag:["checked","suspect","hzpNeeded"]},xp:{finance:20},form:{id:"kontovollmacht_widerruf",extra:{ref:"moosreiner"}}},none:{case:{flag:["checked","hzpNeeded"]},xp:{finance:10}}}}],onClose:{change:{rep:{court:-4}},done:{rep:{court:3}}}},Px={moosreiner:Rx},Dr=Px,Dx=n=>Math.max(0,Math.min(100,n)),Pn=()=>C.cases.active,ta=()=>Object.values(C.cases.active),Tl=()=>Object.keys(C.cases.active).length,Qc={base:2,extra:[]},oh=()=>Qc.base+Qc.extra.reduce((n,e)=>n+(e()||0),0);function lh(n,e={}){const t=Dr[n];if(!t||Pn()[n])return null;const i={id:n,since:pt().day,trust:t.start.trust,wellbeing:t.start.wellbeing,finances:t.start.finances,flags:{},marks:{},...e};return Pn()[n]=i,C.cases.total++,kt(t.onStart,{caseId:n}),Ee.emit("hud:toast",{key:"toast.newCase",params:{name:"case."+n+".client"},stamp:!0}),Ee.emit("case:start",i),i}function Ix(n,e="done"){if(!Pn()[n])return;delete Pn()[n],C.cases.closed.push({id:n,reason:e,day:pt().day});const i=Dr[n];kt(i.onClose&&i.onClose[e],{caseId:n}),xn("case_closed_"+(e==="done"?"done":"lost"),{name:"case."+n+".client",reason:"close."+e}),Ee.emit("case:close",{id:n,reason:e})}function ed(n){const e=Dr[n],t={caseId:n};return(e.tasks||[]).filter(i=>wt(i.if,t)).map(i=>({id:i.id,done:wt(i.done,t)}))}Rn.caseActive=n=>!!Pn()[n];Rn.caseEver=n=>!!Pn()[n]||C.cases.closed.some(e=>e.id===n);Rn.caseCount=n=>Tl()>=n;const jo=(n,e)=>{const[t,i]=Array.isArray(n)?n:[e.caseId,n],r=Pn()[t];return!!(r&&r.flags[i])};Rn.caseFlag=(n,e)=>Array.isArray(n)&&Array.isArray(n[0])?n.every(t=>jo(t,e)):jo(n,e);Rn.caseNoFlag=(n,e)=>!jo(n,e);Rn.caseStat=(n,e)=>{const t=Pn()[n.id||e.caseId];return t?Object.entries(n).every(([i,r])=>i==="id"||t[i]>=r[0]&&t[i]<=r[1]):!1};Rn.capacityFree=()=>Tl()<oh();Vt.startCase=n=>lh(typeof n=="string"?n:n.id);Vt.case=(n,e)=>{const t=n.id||e.caseId,i=Pn()[t];if(i){for(const r of["trust","wellbeing","finances"])n[r]&&(i[r]=Dx(i[r]+n[r]),e.lines&&e.t&&e.lines.push({text:e.t("case.val."+r)+" ("+e.t("case."+t+".client")+") "+(n[r]>0?"+":"")+n[r],cls:n[r]>0?"plus":"minus"}));for(const r of[].concat(n.flag||[]))i.flags[r]=!0;for(const r of[].concat(n.unflag||[]))delete i.flags[r];n.close&&Ix(t,n.close)}};Vt.schedule=n=>as(n.id,n.inMin||60,n.data||{});Di.dialog=({id:n,opts:e})=>K0({type:"dialog",id:n,opts:e||{phone:!0}});Di.effects=({do:n,caseId:e})=>kt(n,{caseId:e});Di.mail=({id:n,params:e,ref:t})=>ca(n,e||{},{ref:t});Di.startCase=({id:n})=>lh(n);Vt.mailLater=n=>as("mail",n.inMin||60,{id:n.id,params:n.params,ref:n.ref});Vt.post=(n,e)=>{const t=typeof n=="string"?{id:n}:n;xn(t.id,t.params||{},{ref:t.ref||e.caseId})};Vt.mail=(n,e)=>{const t=typeof n=="string"?{id:n}:n;ca(t.id,t.params||{},{ref:t.ref||e.caseId})};Er.checkFirstCase=()=>{ur("introAuthority")&&ur("introCourt")&&!ur("firstCaseSent")&&(C.flags.f.firstCaseSent=!0,as("startCase",150,{id:"moosreiner"}))};ui.introBoth=()=>!!(ur("introAuthority")&&ur("introCourt"));da.push(()=>ta().map(n=>({amount:Dr[n.id].fee,key:"tx.caseFee",params:{name:"case."+n.id+".client"}})));function Lx(n,e){const t=Pn()[n],i=Dr[n].docs.find(c=>c.id===e),r=t.marks[e]||[],s=i.lines.map((c,d)=>c.sus?d:-1).filter(c=>c>=0),a=r.filter(c=>s.includes(c)).length,o=r.filter(c=>!s.includes(c)).length,l=a===s.length&&o<=1?"all":a>0?"some":"none";return t.flags["doc_"+e]=l,kt(i.result&&i.result[l],{caseId:n}),{hit:a,wrong:o,total:s.length,res:l}}Sl({ensure(n){n.cases||(n.cases={active:{},closed:[],total:0})},day(){for(const n of ta())n.trust<8&&!n.flags.changeAsked&&(n.flags.changeAsked=!0,xn("client_change",{name:"case."+n.id+".client"},{ref:n.id}),as("effects",1440*3,{caseId:n.id,do:{if:{cond:{caseStat:{id:n.id,trust:[0,14]}},then:{case:{id:n.id,close:"change"},rep:{court:-6,clients:-8}}}}}))}});const Ja=32,Qa=40;function Ux(n,e={},t="neutral"){n.width=Ja,n.height=Qa;const i=n.getContext("2d"),r=(_,m,u,v,x)=>{i.fillStyle=x,i.fillRect(_,m,u,v)},s=e.skin||"#d9a57a",a=e.hair||"#4a3524",o=e.coat||"#5a6a74",l=(_,m=.72)=>{const u=parseInt(_.slice(1),16),v=x=>Math.round(x*m).toString(16).padStart(2,"0");return"#"+v(u>>16&255)+v(u>>8&255)+v(u&255)};r(0,0,Ja,Qa,e.bg||"#3a4440");for(let _=0;_<Qa;_+=4)r(0,_,Ja,1,"rgba(0,0,0,0.08)");r(3,31,26,9,o),r(3,31,26,1,l(o,1.15)),r(13,31,6,9,l(o,.8)),e.tie?r(15,32,2,7,e.tie):r(14,31,4,3,"#e8e2d2"),r(13,27,6,5,l(s,.88)),r(9,9,14,19,s),r(8,13,1,9,s),r(23,13,1,9,s),r(9,26,14,2,l(s,.9)),r(7,16,2,4,l(s,.9)),r(23,16,2,4,l(s,.9)),e.earrings&&(r(7,20,1,2,"#e0b64a"),r(24,20,1,2,"#e0b64a"));const c=e.style||"short";if(c!=="bald"?(r(8,6,16,5,a),r(8,10,2,4,a),r(22,10,2,4,a),r(10,5,12,1,a)):(r(8,12,2,5,a),r(22,12,2,5,a)),c==="long"&&(r(6,9,3,18,a),r(23,9,3,18,a)),c==="bun"&&r(13,2,6,4,a),c==="curly"){for(let _=0;_<8;_++)r(7+_*2,4+_%2,2,3,l(a,1.1));r(6,9,3,8,a),r(23,9,3,8,a)}e.age==="old"&&(r(10,12,3,1,l(s,.8)),r(19,12,3,1,l(s,.8)),r(10,23,2,1,l(s,.82)),r(20,23,2,1,l(s,.82)),c!=="bald"&&r(8,6,16,2,"#cfcac0"));const d=16,h=14,f="#1d1b18",g=(_,m)=>{r(_,h+(m>0?1:0),2,1,l(a,.8)),r(_+2,h+(m<0?1:0),2,1,l(a,.8))};t==="angry"?(g(11,-1),g(18,1)):t==="sad"||t==="confused"?(g(11,1),g(18,-1)):(g(11,0),g(18,0)),t==="happy"?(r(11,d+1,3,1,f),r(18,d+1,3,1,f)):t==="shock"?(r(11,d-1,3,3,"#f3efe4"),r(12,d,1,1,f),r(18,d-1,3,3,"#f3efe4"),r(19,d,1,1,f)):t==="sly"?(r(11,d+1,3,1,f),r(18,d,3,2,f)):t==="confused"?(r(11,d,2,2,f),r(19,d+1,2,1,f)):(r(11,d,3,2,"#f3efe4"),r(12,d,2,2,f),r(18,d,3,2,"#f3efe4"),r(18,d,2,2,f)),e.glasses&&(i.strokeStyle="#2a2a2a",i.lineWidth=1,i.strokeRect(10.5,d-1.5,5,4),i.strokeRect(17.5,d-1.5,5,4),r(15,d-1,3,1,"#2a2a2a")),r(15,18,2,4,l(s,.85));const p="#6b2f2a";return t==="happy"?(r(12,23,8,1,p),r(11,22,1,1,p),r(20,22,1,1,p)):t==="sad"?(r(12,23,8,1,p),r(11,24,1,1,p),r(20,24,1,1,p)):t==="angry"?(r(12,23,8,2,p),r(13,23,6,1,"#e8e2d2")):t==="shock"?r(14,22,4,3,p):t==="sly"?(r(13,23,6,1,p),r(19,22,1,1,p)):t==="confused"?(r(13,23,3,1,p),r(16,24,3,1,p)):r(13,23,6,1,p),e.beard&&(r(9,22,14,6,e.beard),r(13,23,6,1,p)),e.mustache&&r(12,21,8,2,e.mustache),e.age==="old"&&!e.beard&&r(12,25,8,1,l(s,.86)),n}const Nx=`
.dlg{position:absolute;left:4%;right:4%;bottom:5%;height:46%;display:flex;gap:18px;pointer-events:auto}
.dlg .pf{flex:none;width:200px;background:#2b2a26;border:3px solid #6d6552;box-shadow:4px 6px 0 rgba(0,0,0,.45);display:flex;flex-direction:column;align-items:center;padding:8px}
.dlg .pf canvas{width:176px;height:220px;image-rendering:pixelated;border:2px solid #111}
.dlg .pf.tel{background:#1d2022;border-radius:18px}.dlg .pf.tel canvas{border-radius:14px;border:6px solid #1d2022}
.dlg .pf .nm{color:#e6dec6;font-weight:bold;margin-top:6px;font-size:14px;text-align:center}.dlg .pf .rl{color:#a9a08a;font-size:11px;text-align:center}
.dlg .box{flex:1;background:#efe7d0;border:3px solid #6d6552;border-top:7px solid #9b2b22;box-shadow:4px 6px 0 rgba(0,0,0,.45);padding:12px 18px;display:flex;flex-direction:column;overflow:hidden}
.dlg .tx{font-size:16px;line-height:1.45;white-space:pre-line;min-height:60px}
.dlg .tx.me{color:#2f4a5a;font-style:italic}.dlg .tx.narr{color:#5a5446}
.dlg .opts{margin-top:10px;overflow-y:auto}
.dlg .op{padding:4px 8px;cursor:pointer;font-size:15px;border:1px dashed transparent}
.dlg .op.sel{border-color:#9b2b22;background:rgba(155,43,34,.07)}
.dlg .op .tg{display:inline-block;min-width:110px;font-size:11px;font-weight:bold;text-transform:uppercase;letter-spacing:1px;margin-right:8px}
.dlg .op.off{color:#9b958a;cursor:default}.dlg .op small{color:#5a5446;font-size:11px;margin-left:8px}
.dlg .tg.sensible{color:#2f5a2f}.dlg .tg.witty{color:#8a6a1e}.dlg .tg.stupid{color:#7a5a8a}.dlg .tg.aggressive{color:#9b2b22}.dlg .tg.smart{color:#2f4a7a}.dlg .tg.special{color:#b0491e}.dlg .tg.lie{color:#6b3d6b}.dlg .tg.shady{color:#3a3a3a}.dlg .tg.leave{color:#6d6552}
.dlg .ft{font-size:11px;color:#6d6552;margin-top:auto;padding-top:6px}
`;function Fx(n){if(!document.getElementById("dlg-css")){const a=document.createElement("style");a.id="dlg-css",a.textContent=Nx,document.head.appendChild(a)}const e=document.createElement("div");e.className="dlg",n.appendChild(e);let t=0,i=[],r=null;const s={get index(){return t},show({portrait:a,mood:o,name:l,role:c,phone:d,text:h,who:f,options:g,pick:p}){e.innerHTML="";const _=document.createElement("div");_.className="pf"+(d?" tel":""),e.appendChild(_);const m=document.createElement("canvas");Ux(m,a,o),_.appendChild(m);const u=document.createElement("div");u.className="nm",u.textContent=l,_.appendChild(u);const v=document.createElement("div");v.className="rl",v.textContent=c||"",_.appendChild(v);const x=document.createElement("div");x.className="box",e.appendChild(x);const y=document.createElement("div");y.className="tx"+(f==="me"?" me":f==="narr"?" narr":""),y.textContent=h,x.appendChild(y);const D=document.createElement("div");D.className="opts",x.appendChild(D),i=g,r=p,t=Math.max(0,i.findIndex(w=>!w.locked)),i.forEach((w,P)=>{const b=document.createElement("div");b.className="op"+(w.locked?" off":""),D.appendChild(b);const M=document.createElement("span");if(M.className="tg "+w.type,M.textContent=P+1+" "+T("dtype."+w.type)+(w.req?" ["+w.req+"]":""),b.appendChild(M),b.appendChild(document.createTextNode(w.label)),w.sub){const R=document.createElement("small");R.textContent=w.sub,b.appendChild(R)}b.addEventListener("click",()=>{w.locked||r(P)}),b.addEventListener("mousemove",()=>{!w.locked&&t!==P&&(t=P,s.mark())})});const k=document.createElement("div");k.className="ft",k.textContent=T("dlg.keys"),x.appendChild(k),s.mark()},mark(){[...e.querySelectorAll(".op")].forEach((a,o)=>a.classList.toggle("sel",o===t))},handle(a){const o=l=>{for(let c=0;c<i.length&&(t=(t+l+i.length)%i.length,!!i[t].locked);c++);s.mark()};if(a==="ArrowUp"||a==="KeyW")o(-1);else if(a==="ArrowDown"||a==="KeyS")o(1);else if(["Enter","NumpadEnter","Space","KeyE","PadA"].includes(a))i[t]&&!i[t].locked&&r(t);else if(/^Digit[1-9]$/.test(a)){const l=Number(a.slice(5))-1;i[l]&&!i[l].locked&&r(l)}},destroy(){e.remove()}};return s}const Ox=sh,Us=Object.fromEntries(Ox.map(n=>[n.id,n])),Bx=["short","long","bald","bun"];function zx(){const n=C.character.look;return{skin:Nt.skin[n.skin],hair:Nt.hair[n.hair],style:Bx[n.hairStyle]||"short",coat:Nt.coat[n.coat],bg:"#34413d"}}function Gx(n={}){const e=C.character;return{name:e.name,first:e.name.split(" ")[0],last:e.name.split(" ").slice(-1)[0],partner:T("word.partnerName"),parent:T("word.parent"),client:n.caseId?T("case."+n.caseId+".client"):""}}function Hx(n){n.frozenOverlays=[...n.frozenOverlays||[],"dialog"],n.overlayHandlers=n.overlayHandlers||{},n.overlayHandlers.dialog=s=>n.dlg&&n.dlg.ui.handle(s),n.talkTo=s=>{const a=(s.dialogs||[]).find(o=>wt(o.if));n.startDialog(a?a.id:"idle",{npc:s})},n.startDialog=(s,a={})=>{const o=ah[s];if(!o){console.warn("dialog?",s);return}if(n.busy)return;n.setPhone(!1),n.desk&&n.closeDesk(),n.ui.clearModal(),n.overlay="dialog",n.ui.modal="dialog",n.ui.hideNote();const l=a.npc||Us[o.npc]||null,c={caseId:o.case||a.caseId,npc:l&&l.id,dialog:s,lines:[],t:T},d=n.dlg={id:s,d:o,ctx:c,minutes:0,npc:l,phone:a.phone||o.phone,ui:Fx(n.ui.layer),before:{...C.stats,rep:{...C.stats.rep}},xpBefore:JSON.parse(JSON.stringify(C.skills))},h=(p,_)=>(s==="idle"?"idle."+(l?l.id:"x"):"dlg."+s+"."+p)+(_!=null?"."+_:""),f=p=>{if(!p)return g();p=Tx(o,p,c);const _=o.nodes[p];if(!_)return g();d.node=p,kx(o,p,c),d.minutes+=_.minutes??2;const m=Gx(c),u=Ax(o,s,p,c).filter(y=>y.ok||y.o.type==="special"||y.o.type==="lie"||y.o.show).map(y=>({type:y.o.type||"sensible",label:ft(h(p,y.i),m),locked:!y.ok,req:y.o.if&&(y.o.type==="special"||!y.ok)?qd(y.o.if,T):"",sub:y.o.preview?n.effectText(y.o.do):"",x:y}));u.length||u.push({type:"leave",label:T(_.next?"dlg.continue":"dlg.end"),next:_.next||null});const v=l&&l.portrait||o.portrait||Us[o.npc]&&Us[o.npc].portrait||{},x=l||Us[o.npc];d.ui.show({portrait:_.who==="me"?zx():v,mood:_.mood||"neutral",name:_.who==="me"?C.character.name:T(x?"npc."+x.id:"dlg."+s+".name"),role:_.who==="me"?T("word.you"):x?T("npc."+x.id+".role"):"",phone:d.phone,who:_.who,text:ft(h(p),m),options:u,pick:y=>{const D=u[y];D.x?(d.minutes+=D.x.o.minutes??1,f(Cx(o,s,p,D.x,c))):f(D.next)}})},g=()=>{d.ui.destroy(),n.dlg=null,n.ui.clearModal(),n.overlay=null;const p=T(l?"npc."+l.id:"dlg."+s+".name")+(d.phone?" ("+T("word.call")+")":"");n.transition(()=>{n.passTime(d.minutes,{}),n.showResult(T("dlg.noteTitle",{who:p}),d.minutes,d.before,d.xpBefore,{lines:c.lines})},200),Ee.emit("dialog:end",{id:s,npc:l&&l.id})};f(wx(o,c))},pr.unshift({id:"akten",if:()=>!!C.cases&&(Object.keys(C.cases.active).length>0||C.cases.closed.length>0),badge:()=>ta().length?Tl()+"/"+oh():"",items:()=>ta().map(s=>({label:T("case."+s.id+".client"),sub:T("case."+s.id+".type")+" · "+T("desk.since",{d:Si(s.since)}),mark:ed(s.id).some(a=>!a.done)?T("desk.todo"):"",paper:()=>t(s)}))});function e(s){return"█".repeat(Math.round(s/10))+"░".repeat(10-Math.round(s/10))+" "+Math.round(s)}function t(s){const a=Dr[s.id],o=[{text:T("case.lbl.client").padEnd(16)+T("case."+s.id+".client")+", "+a.client.age+" "+T("case.years"),cls:""},{text:T("case.lbl.type").padEnd(16)+T("case."+s.id+".type")},{text:T("case.lbl.place").padEnd(16)+T("case."+s.id+".place")},{text:T("case.lbl.circles").padEnd(16)+a.circles.map(c=>T("circle."+c)).join(", ")},{text:T("case.lbl.fee").padEnd(16)+Rt(a.fee)+" / "+T("word.week")},{text:""},{text:T("case.val.trust").padEnd(16)+e(s.trust)},{text:T("case.val.wellbeing").padEnd(16)+e(s.wellbeing)},{text:T("case.val.finances").padEnd(16)+e(s.finances)},{text:""},{text:T("case.lbl.tasks"),cls:"head"},...ed(s.id).map(c=>({text:(c.done?"☑ ":"☐ ")+T("task."+s.id+"."+c.id),cls:c.done?"plus":""}))],l=(a.docs||[]).map(c=>({label:T("doc."+s.id+"."+c.id+".title"),sub:s.flags["doc_"+c.id]?T("doc.checked."+s.flags["doc_"+c.id]):T("doc.unchecked"),action:()=>{n.desk.root&&(n.deskPaper=()=>r(s,c)),i(s,c)}}));return{title:T("case.fileTitle",{name:T("case."+s.id+".client")}),az:T("case.az",{n:a.az}),text:T("case."+s.id+".summary"),rows:o,actions:l}}function i(s,a){const o=n.desk;pr.find(l=>l.id==="akten"),o.showPaper(()=>r(s,a))}function r(s,a){const o=s.marks[a.id]=s.marks[a.id]||[],l=s.flags["doc_"+a.id],c=C.skills.finance.lvl,d=[{text:T("doc.head"),cls:"head"},...a.lines.map((h,f)=>({text:h.d.padEnd(8)+(h.amt>0?"+":"−")+Rt(Math.abs(h.amt)).padStart(11)+"  "+T("doc."+s.id+"."+a.id+"."+f),on:o.includes(f),cls:l&&h.sus?"minus":h.amt>0?"plus":"",toggle:l?null:()=>{const g=o.indexOf(f);g>=0?o.splice(g,1):o.push(f)}}))];return{title:T("doc."+s.id+"."+a.id+".title"),az:T("case."+s.id+".client")+" · "+T("doc.markHint"),text:(c>=3?T("doc."+s.id+"."+a.id+".hint")+`
`:"")+(l?T("doc.checked."+l):""),rows:d,stamp:l?T("doc.stamp"):"",actions:l?[]:[{label:T("doc.finish"),sub:T("unit.min",{n:a.minutes||30})+" · "+T("doc.marked",{n:o.length}),action:()=>n.doTimed(T("doc."+s.id+"."+a.id+".title"),a.minutes||30,h=>{const f=Lx(s.id,a.id);h.lines.push({text:T("doc.result",{hit:f.hit,total:f.total,wrong:f.wrong}),cls:f.res==="all"?"plus":"minus"})})}]}}}const Vx=[Hx],qn=(n,e)=>{const t=document.createElement("canvas");t.width=Math.max(1,Math.ceil(n)),t.height=Math.max(1,Math.ceil(e));const i=t.getContext("2d");return i.imageSmoothingEnabled=!1,[t,i]},me=(n,e,t,i,r,s)=>{n.fillStyle=e,n.fillRect(Math.round(t),Math.round(i),Math.round(r),Math.round(s))};function ua(n){let e=n>>>0;return()=>(e=e*1664525+1013904223>>>0,e/4294967296)}function Al(n,e,t,i,r,s,a,o){const l=ua(o);for(let c=0;c<a;c++)n.fillStyle=s[l()*s.length|0],n.fillRect(e+(l()*i|0),t+(l()*r|0),1,1)}function Wx(n,e,t,i=1){const[r,s]=qn(n,e);{me(s,"#6b4a41",0,0,n,e);for(let a=0;a<e;a+=4){me(s,"#533830",0,a,n,1);const o=a/4%2?3:0;for(let l=o;l<n;l+=6)me(s,"#5d4038",l,a,1,4)}Al(s,0,0,n,e,["rgba(0,0,0,.15)","rgba(255,255,255,.08)","#5a6648"],n*e/8,i),me(s,"#7e5b4e",0,0,n,2),me(s,"#33231f",0,e-2,n,2),me(s,"#7a6a60",28+i*7%40,6,12,Math.min(14,e-8)),me(s,"#4f4540",30+i*7%40,6,8,3)}return r}const Xx={hair:"#3b2a20",coat:"#46566b",coat2:"#3c4a5c",pants:"#2f3336"};function Kx(n=128,e="255,255,255"){const[t,i]=qn(n,n),r=i.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2);return r.addColorStop(0,"rgba("+e+",0.9)"),r.addColorStop(.35,"rgba("+e+",0.3)"),r.addColorStop(1,"rgba("+e+",0)"),i.fillStyle=r,i.fillRect(0,0,n,n),t}function Mn(n,{repeat:e=!1,nearest:t=tt.TEXTURE_FILTER==="nearest"}={}){const i=new E_(n);return i.colorSpace=Kt,i.magFilter=t?Zt:gn,i.minFilter=t?qr:ri,i.anisotropy=4,e&&(i.wrapS=i.wrapT=Xs),i}const mr={},rn=n=>mr[n]??(mr[n]=new bn({color:n,flatShading:!0})),kn=n=>{var e;return mr[e="b"+n]??(mr[e]=new br({color:n}))},eo={},wr=(n,e,t)=>{var i;return eo[i=n+"|"+e+"|"+t]??(eo[i]=new Ui(n,e,t))};function ge(n,e,t,i,r,s,a,o,l=!0){const c=new vt(wr(n,e,t),typeof i=="string"?rn(i):i);return c.position.set(r,s,a),c.castShadow=l,c.receiveShadow=!0,o&&o.add(c),c}const to={};function ch(n){return to[n]??(to[n]=Mn(Kx(64,n),{nearest:!1}))}function Ns(n,e,t,i,r,s,a){const o=new Fd(new hl({map:ch(r),blending:Ws,depthWrite:!1,transparent:!0,opacity:s,fog:!1}));return o.position.set(n,e,t),o.scale.set(i,i,1),a&&a.add(o),o}function qx(n,{height:e=14,color:t="#efe7d0",bg:i="rgba(29,31,28,0.78)",px:r=12}={}){const[s,a]=qn(8,8);a.font="bold "+r+'px "Courier New", monospace';const o=Math.ceil(a.measureText(n).width)+8,l=r+6,[c,d]=qn(o,l);d.fillStyle=i,d.fillRect(0,0,o,l),d.font="bold "+r+'px "Courier New", monospace',d.textBaseline="middle",d.textAlign="center",d.fillStyle=t,d.fillText(n,o/2,l/2+1);const h=new Fd(new hl({map:Mn(c),transparent:!0,depthWrite:!1,fog:!1}));return h.scale.set(e*o/l,e,1),h.renderOrder=5,h}function Yx(n,e,t,i,r,s,a=!0){const o=[],l=[],c=(g,p,_,m,u,v)=>{o.push(...g,...p,..._),l.push(...m,...u,...v)};let d;if(a){const g=(t+i)/2,p=(e-n)/64,_=[n,r,i],m=[e,r,i],u=[e,r+s,g],v=[n,r+s,g],x=[n,r,t],y=[e,r,t];c(_,m,u,[0,0],[p,0],[p,1]),c(_,u,v,[0,0],[p,1],[0,1]),c(y,x,v,[0,0],[p,0],[p,1]),c(y,v,u,[0,0],[p,1],[0,1]),d=[...x,..._,...v,...m,...y,...u]}else{const g=(n+e)/2,p=(i-t)/64,_=[n,r,t],m=[n,r,i],u=[g,r+s,i],v=[g,r+s,t],x=[e,r,t],y=[e,r,i];c(m,_,v,[0,0],[p,0],[p,1]),c(m,v,u,[0,0],[p,1],[0,1]),c(x,y,u,[0,0],[p,0],[p,1]),c(x,u,v,[0,0],[p,1],[0,1]),d=[..._,...x,...v,...y,...m,...u]}const h=new on;h.setAttribute("position",new Pt(o,3)),h.setAttribute("uv",new Pt(l,2)),h.computeVertexNormals();const f=new on;return f.setAttribute("position",new Pt(d,3)),f.setAttribute("uv",new Pt(new Array(12).fill(.5),2)),f.computeVertexNormals(),{slopes:h,gables:f}}function ts(n,e={}){const t=new Cn,i=[];for(const l of[-1,1]){const c=new Cn;c.position.set(0,10,l*2.2),ge(3.2,10,3.2,n.pants,0,-5,0,c),ge(4.6,2,3.4,"#25211f",.7,-9,0,c),t.add(c);const d=new Cn;d.position.set(0,18.5,l*5.4),ge(2.6,8.5,2.6,n.coat2||n.coat,0,-4,0,d),ge(2.6,2,2.6,n.skin||"#d3ae8a",0,-9,0,d),t.add(d),i.push({leg:c,arm:d,side:l})}const r=new Cn;t.add(r),ge(5,9,8.4,n.coat,0,14.5,0,r);const s=n.skin||"#d3ae8a",a=n.hairStyle||"short";ge(5.6,6.4,6.4,s,0,22,0,r),a!=="bald"?(ge(6.2,2.6,7,n.hair,0,25.6,0,r),ge(2.2,a==="long"?11:6,7,n.hair,-2.2,a==="long"?20:22.5,0,r)):ge(6,.8,6.6,s,0,25.6,0,r),a==="bun"&&ge(3,3,3,n.hair,-3.2,26.4,0,r),ge(.6,1,1,"#2a2420",2.9,22.6,1.6,r),ge(.6,1,1,"#2a2420",2.9,22.6,-1.6,r),e.bag&&ge(4,6,2,"#5a4430",-1,12,6.2,r);const o=new vt(new ul(7,10),new br({color:0,transparent:!0,opacity:.28,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=.6,t.add(o),{group:t,swing:i,torso:r}}function na(n,e,t){const i=t?Math.sin(e*9)*.7:0;for(const{leg:r,arm:s,side:a}of n.swing)r.rotation.z=i*a,s.rotation.z=-i*a*.8}const dh=Xx;function hh(n="#a23632",e="#8f2d2a",t=!0){const i=new Cn,r=rn("#6f8b93");ge(56,11,26,n,0,8.5,0,i);const s=new vt(wr(26,11,22),[r,r,rn(e),r,r,r]);s.position.set(-4,19.5,0),s.castShadow=!0,i.add(s);for(const o of[-18,18])for(const l of[-14,14])ge(14,10,5,"#1b1b1b",o,5,l,i);const a=[];if(t)for(const o of[-8.5,8.5])a.push(ge(1,3,5,kn(16049824),28.2,10,o,i,!1)),ge(1,3,5,kn(13647930),-28.2,10,o,i,!1);return{group:i,lights:a}}const jx=152,Zx=66,$x="grass",Jx={tile:"forest",size:2},Qx=[{tile:"sidewalk",x:3,y:3,w:64,h:56},{tile:"cobble",x:4,y:13,w:15,h:3},{tile:"grass",x:48,y:47,w:8,h:7},{tile:"parking",x:24,y:50,w:12,h:4},{tile:"sidewalk",x:69,y:31,w:9,h:6},{tile:"cobble",x:113,y:28,w:11,h:9},{tile:"dirt",x:130,y:29,w:18,h:6},{tile:"field",x:131,y:43,w:16,h:13},{tile:"field",x:96,y:44,w:12,h:12}],ey=[{x:3,y:17,w:64,h:3,dir:"h"},{x:3,y:37,w:64,h:3,dir:"h"},{x:3,y:55,w:64,h:3,dir:"h"},{x:20,y:3,w:3,h:56,dir:"v"},{x:44,y:3,w:3,h:56,dir:"v"},{x:64,y:3,w:3,h:56,dir:"v"},{x:67,y:37,w:82,h:3,dir:"h"},{x:126,y:20,w:3,h:41,dir:"v"}],ty=[{id:"gericht",nameKey:"bld.gericht",x:24,y:4,w:14,h:10,color:"#6d6a73",door:{x:31,y:14},interior:"gericht"},{id:"amt",nameKey:"bld.amt",x:48,y:4,w:14,h:10,color:"#6b7368",door:{x:54,y:14},interior:"amt"},{id:"rathaus",nameKey:"bld.rathaus",x:5,y:4,w:12,h:9,color:"#8a7d62",door:{x:10,y:13},interior:"rathaus"},{id:"tabak",nameKey:"bld.tabak",x:5,y:22,w:6,h:5,color:"#7a5d4a",door:{x:7,y:27},interior:"tabak"},{id:"bar",nameKey:"bld.bar",x:13,y:22,w:6,h:6,color:"#5a4a5e",door:{x:15,y:28},interior:"bar",neon:"#d0508a"},{id:"parkgarage",nameKey:"bld.parkgarage",x:24,y:21,w:12,h:12,color:"#5c5f60",door:{x:29,y:33},interior:"garage"},{id:"imbiss",nameKey:"bld.imbiss",x:38,y:22,w:5,h:5,color:"#8a6a42",door:{x:40,y:27},neon:"#e0a040"},{id:"wohnblock",nameKey:"bld.wohnblock",x:48,y:21,w:10,h:13,color:"#7c7a6a",door:{x:52,y:34},interior:"wohnblock"},{id:"wohnhaus1",nameKey:"bld.wohnhaus",x:5,y:41,w:8,h:6,color:"#7d6f63"},{id:"wohnhaus2",nameKey:"bld.wohnhaus",x:14,y:42,w:5,h:8,color:"#6f7466"},{id:"supermarkt",nameKey:"bld.supermarkt",x:24,y:41,w:12,h:8,color:"#6f7b6a",door:{x:29,y:49}},{id:"kirche",nameKey:"bld.kirche",x:38,y:41,w:5,h:9,color:"#8c8576"},{id:"wohnhaus3",nameKey:"bld.wohnhaus",x:48,y:41,w:7,h:6,color:"#857a6b"},{id:"wohnhaus4",nameKey:"bld.wohnhaus",x:57,y:41,w:6,h:6,color:"#7d6f63"},{id:"tankstelle",nameKey:"bld.tankstelle",x:70,y:32,w:7,h:4,color:"#6a7470",door:{x:73,y:36},neon:"#6ac0c0"},{id:"rathaus_dorf",nameKey:"bld.rathaus_dorf",x:115,y:30,w:7,h:6,color:"#8a7d62",door:{x:118,y:36},interior:"rathaus_dorf"},{id:"hof",nameKey:"bld.hof",x:131,y:22,w:10,h:7,color:"#6e5240",door:{x:135,y:29},interior:"hof"},{id:"bauernhaus",nameKey:"bld.bauernhaus",x:142,y:22,w:5,h:5,color:"#8b7a5f"},{id:"pflegeheim",nameKey:"bld.pflegeheim",x:110,y:43,w:13,h:9,color:"#8a8574",door:{x:116,y:42},interior:"heim"},{id:"kapelle",nameKey:"bld.kapelle",x:120,y:21,w:4,h:5,color:"#a09a88"}],ny=[[80,34],[80,42],[84,34],[84,42],[88,34],[88,42],[92,34],[92,42],[96,34],[96,42],[100,34],[100,42],[104,34],[104,42],[108,34],[108,42],[110,12],[75,7],[137,9],[76,61],[133,16],[73,8],[124,29],[77,18],[123,6],[141,10],[97,43],[143,6],[119,6],[97,5],[140,57],[86,21],[122,12],[138,10],[140,55],[92,9],[93,26],[76,42],[95,34],[137,30],[109,32],[143,62],[107,18],[92,47],[100,8],[136,34],[146,7],[84,35],[122,13],[112,12],[74,45],[78,51],[109,24],[113,41],[127,7],[80,20],[77,6],[108,44],[142,46],[118,59],[113,4],[90,42],[83,34],[76,16],[105,11],[100,28],[119,61],[132,8],[90,31],[104,59],[86,55],[124,58],[139,20],[117,17],[88,8],[91,12],[98,45],[98,3],[131,56],[144,14],[102,21],[69,12],[85,47],[134,42],[119,28],[119,9],[130,43],[120,6],[93,7],[95,31],[89,10],[112,41],[75,9],[81,26],[147,4],[78,58],[95,42],[117,12],[101,25],[129,10],[83,57],[131,32],[130,33],[108,8],[87,9],[102,33],[71,16],[87,47],[138,61],[72,51],[80,47],[115,61],[90,25],[138,52],[97,42],[93,54],[99,55],[98,15],[135,34],[72,4],[104,33],[102,15],[113,26],[79,17],[82,17],[129,15],[112,16],[130,42],[147,56],[113,54],[79,56],[84,61],[118,53],[94,33],[91,30],[111,8],[79,49],[89,13],[85,4],[87,42],[145,33],[113,12],[85,4],[70,54],[86,30],[93,55],[96,4],[101,16],[106,35],[99,51],[122,56],[85,6],[114,60],[143,55],[133,11],[137,12],[136,35],[71,58],[92,41],[69,52],[88,14],[87,33],[148,49],[76,23],[140,33],[82,59],[140,6],[100,15],[104,5],[81,35],[72,51],[133,41],[134,15],[104,31],[130,35],[100,47],[135,59],[102,62],[140,60],[49,48],[53,50],[50,52],[54,48]],iy=[[5,16],[5,36],[5,54],[11,16],[11,36],[11,54],[17,16],[17,36],[17,54],[23,16],[23,36],[23,54],[29,16],[29,36],[29,54],[35,16],[35,36],[35,54],[41,16],[41,36],[41,54],[47,16],[47,36],[47,54],[53,16],[53,36],[53,54],[59,16],[59,36],[59,54],[72,36],[82,36],[92,36],[102,36],[118,36],[125,30],[129,45],[125,52]],ry=[{key:"loc.kreisstadt",x0:0,x1:68},{key:"loc.landstrasse",x0:68,x1:108},{key:"loc.dorf",x0:108,x1:152}],sy={x:53,y:35},ay={x:50,y:39,angle:0},zn={width:jx,height:Zx,base:$x,border:Jx,fills:Qx,roads:ey,buildings:ty,trees:ny,lamps:iy,regions:ry,playerStart:sy,carStart:ay},je=(n,e,t,i,r,s)=>{n.fillStyle=e,n.fillRect(t,i,r,s)},Jr=(n,e,t,i,r)=>{n.fillStyle=e,n.beginPath(),n.arc(t,i,r,0,Math.PI*2),n.fill()},Cl=[{name:"grass",color:5990988,noise:34},{name:"road",color:3882814,noise:14},{name:"sidewalk",color:8750718,noise:10,draw:(n,e)=>{je(n,"#6f706a",e,15,16,1),je(n,"#6f706a",e+15,0,1,16)}},{name:"building",color:5065285,solid:!0},{name:"tree",color:5990988,noise:20,solid:!0,draw:(n,e)=>{Jr(n,"#2f3b2a",e+8,9,7),Jr(n,"#3f5036",e+7,7,5),je(n,"#4d613f",e+5,4,3,2)}},{name:"field",color:7827786,noise:16,draw:(n,e)=>{for(let t=1;t<16;t+=4)je(n,"#625d3b",e,t,16,1)}},{name:"dirt",color:7628622,noise:26},{name:"forest",color:2568746,noise:30,solid:!0,draw:(n,e)=>{Jr(n,"#34422f",e+5,5,4),Jr(n,"#34422f",e+11,11,4)}},{name:"road_dash_h",color:3882814,noise:14,draw:(n,e)=>je(n,"#b9b4a2",e+3,7,9,2)},{name:"road_dash_v",color:3882814,noise:14,draw:(n,e)=>je(n,"#b9b4a2",e+7,3,2,9)},{name:"parking",color:4606280,noise:10,draw:(n,e)=>je(n,"#a9a593",e,0,1,16)},{name:"cobble",color:7631466,noise:8,draw:(n,e)=>{for(let t=0;t<16;t+=4){je(n,"#64625b",e,t,16,1);for(let i=t/4%2*2;i<16;i+=4)je(n,"#64625b",e+i,t,1,4)}}},{name:"water",color:4480102,noise:12,solid:!0}],kl=[{ch:".",name:"floor",color:9866879,noise:10,draw:(n,e)=>je(n,"#8a8273",e,15,16,1)},{ch:"#",name:"wall",color:4539454,noise:8,solid:!0,draw:(n,e)=>{je(n,"#57564f",e,0,16,2),je(n,"#3a3934",e,14,16,2)}},{ch:"D",name:"door",color:7229235,noise:6,solid:!0,draw:(n,e)=>{je(n,"#4a3522",e+1,1,14,14),je(n,"#d2b46a",e+11,7,2,2)}},{ch:"E",name:"elevator",color:9279646,noise:4,solid:!0,draw:(n,e)=>{je(n,"#6c767b",e+7,1,2,14),je(n,"#c9a640",e+2,2,2,2)}},{ch:"T",name:"table",color:7032373,noise:8,solid:!0,draw:(n,e)=>je(n,"#7d5d41",e+1,1,14,3)},{ch:"c",name:"chair",color:9866879,noise:6,draw:(n,e)=>je(n,"#4d5953",e+4,4,8,8)},{ch:",",name:"carpet",color:6962231,noise:14},{ch:"U",name:"ramp_up",color:6777709,noise:6,draw:(n,e)=>{je(n,"#c9c08a",e+7,3,2,10),je(n,"#c9c08a",e+5,5,6,2)}},{ch:"u",name:"ramp_down",color:6777709,noise:6,draw:(n,e)=>{je(n,"#c9c08a",e+7,3,2,10),je(n,"#c9c08a",e+5,9,6,2)}},{ch:"_",name:"garage",color:5461848,noise:12,draw:(n,e)=>je(n,"#6b6f6f",e,0,1,16)},{ch:"B",name:"bench",color:9866879,noise:6,solid:!0,draw:(n,e)=>je(n,"#6b553f",e,3,16,10)},{ch:"K",name:"counter",color:5661274,noise:8,solid:!0,draw:(n,e)=>je(n,"#6c7a70",e,0,16,4)},{ch:"P",name:"plant",color:9866879,noise:6,solid:!0,draw:(n,e)=>{je(n,"#7a5236",e+5,10,6,5),Jr(n,"#3d5636",e+8,7,5)}},{ch:"b",name:"bed",color:9080732,noise:6,solid:!0,draw:(n,e)=>je(n,"#d8d6cc",e+2,1,12,4)},{ch:"S",name:"desk",color:5915698,noise:6,solid:!0,draw:(n,e)=>{je(n,"#e3dcc6",e+2,4,6,8),je(n,"#2c3236",e+9,2,6,5)}},{ch:"C",name:"parked_car",color:5461848,noise:6,solid:!0,draw:(n,e)=>{je(n,"#5b6b78",e+2,0,12,16),je(n,"#8fa3ad",e+4,3,8,3)}},{ch:"H",name:"hay",color:11047770,noise:30,solid:!0},{ch:"k",name:"kitchen",color:11775647,noise:4,draw:(n,e)=>{je(n,"#a29d8e",e,0,8,8),je(n,"#a29d8e",e+8,8,8,8)}}],uh=(n,e)=>Object.fromEntries(n.map((t,i)=>[t[e],i])),St=uh(Cl,"name"),oy=Cl.map((n,e)=>n.solid?e:-1).filter(n=>n>=0),ly=["grass","field","dirt","forest"].map(n=>St[n]),Zo=uh(kl,"ch"),cy=kl.map((n,e)=>n.solid?e:-1).filter(n=>n>=0);function dy(n){const e=n.width,t=n.height,i=Array.from({length:t},()=>new Array(e).fill(St[n.base])),r=(o,l,c,d,h)=>{for(let f=Math.max(0,c);f<Math.min(t,c+h);f++)for(let g=Math.max(0,l);g<Math.min(e,l+d);g++)i[f][g]=St[o]};for(const o of n.fills)r(o.tile,o.x,o.y,o.w,o.h);for(const o of n.roads)r("road",o.x,o.y,o.w,o.h);const s=(o,l,c)=>n.roads.some(d=>d.dir===c&&o>=d.x&&o<d.x+d.w&&l>=d.y&&l<d.y+d.h);for(const o of n.roads)if(o.dir==="h"){const l=o.y+Math.floor(o.h/2);for(let c=o.x;c<o.x+o.w;c++)s(c,l,"v")||(i[l][c]=St.road_dash_h)}else{const l=o.x+Math.floor(o.w/2);for(let c=o.y;c<o.y+o.h;c++)s(l,c,"h")||(i[c][l]=St.road_dash_v)}for(const o of n.buildings)r("building",o.x,o.y,o.w,o.h);for(const[o,l]of n.trees||[])i[l]&&i[l][o]===St.grass&&(i[l][o]=St.tree);const a=n.border;return a&&(r(a.tile,0,0,e,a.size),r(a.tile,0,t-a.size,e,a.size),r(a.tile,0,0,a.size,t),r(a.tile,e-a.size,0,a.size,t)),{grid:i,width:e,height:t}}const Xt={accel:230,brake:520,reverseAccel:160,maxSpeed:460,maxOffroad:180,drag:.3,dragOff:1.4,grip:7.5,gripDrift:1.1,turnRate:2.7,bounce:.35,halfL:28,halfW:13};class hy{constructor(e,t,i){this.x=e,this.y=t,this.angle=i,this.vx=0,this.vy=0,this.slip=0,this.hit=0}get speed(){return Math.hypot(this.vx,this.vy)}points(e,t,i){const r=Math.cos(i),s=Math.sin(i),a=Xt.halfL,o=Xt.halfW;return[[a,o],[a,-o],[-a,o],[-a,-o],[0,o],[0,-o],[a,0],[-a,0]].map(([l,c])=>[e+l*r-c*s,t+l*s+c*r])}collides(e,t,i,r){return this.points(e,t,i).some(([s,a])=>r(s,a))}update(e,t,i,r){const s=Math.cos(this.angle),a=Math.sin(this.angle),o=-a,l=s;let c=this.vx*s+this.vy*a,d=this.vx*o+this.vy*l;const h=r?r(this.x,this.y):!1,f=h?Xt.maxOffroad:Xt.maxSpeed;t.gas>0&&(c+=Xt.accel*t.gas*e),t.brake>0&&(c-=(c>8?Xt.brake:Xt.reverseAccel)*t.brake*e),c>f&&(c-=(c-f)*Math.min(1,3*e)),c<-120&&(c=-120),c*=1-(h?Xt.dragOff:Xt.drag)*e,t.handbrake&&(c*=1-1.1*e),!t.gas&&!t.brake&&Math.abs(c)<5&&(c=0),d*=Math.max(0,1-(t.handbrake?Xt.gripDrift:Xt.grip)*e),Math.abs(d)<1&&(d=0),this.slip=Math.abs(d);const g=Math.max(-1,Math.min(1,c/130)),p=this.angle+(t.steer||0)*Xt.turnRate*g*e*(t.handbrake?1.5:1);p!==this.angle&&!this.collides(this.x,this.y,p,i)&&(this.angle=p),this.vx=s*c+o*d,this.vy=a*c+l*d,this.hit=0;const _=Math.max(1,Math.ceil(this.speed*e/4));for(let m=0;m<_;m++){const u=this.vx*e/_,v=this.vy*e/_;if(!u&&!v)break;if(!this.collides(this.x+u,this.y+v,this.angle,i))this.x+=u,this.y+=v;else if(!this.collides(this.x+u,this.y,this.angle,i))this.x+=u,this.hit=this.speed,this.vy=-this.vy*Xt.bounce;else if(!this.collides(this.x,this.y+v,this.angle,i))this.y+=v,this.hit=this.speed,this.vx=-this.vx*Xt.bounce;else{this.hit=this.speed,this.vx*=-.35,this.vy*=-.35;break}}}}const uy=n=>"#"+n.toString(16).padStart(6,"0");function fy(n,e,t,i){const[r,s]=qn(16*t,16*t);s.scale(t,t),s.fillStyle=uy(n.color),s.fillRect(0,0,16,16);const a=ua(e),o=n.noise||0;for(let l=0;l<14;l++){const c=(a()-.5)*o*2;s.fillStyle=c>0?"rgba(255,255,255,"+(c/255).toFixed(3)+")":"rgba(0,0,0,"+(-c/255).toFixed(3)+")",s.fillRect(a()*16|0,a()*16|0,1+(a()*2|0),1)}return!i&&n.draw&&n.draw(s,0),r}function fh(n,e,t=[]){return n.map(i=>[0,1,2,3].map(r=>fy(i,17+r*101+i.color%97,e,t.includes(i.name))))}function py(n,e,t){const r=fh(Cl,1,["tree","forest"]),[s,a]=qn(e*16,t*16);a.imageSmoothingEnabled=!1;const o=ua(99);for(let c=0;c<t;c++)for(let d=0;d<e;d++){let h=n[c][d];h===St.tree&&(h=St.grass),a.drawImage(r[h][(d*7+c*13)%4],d*16,c*16)}const l=(c,d)=>n[d]&&[St.road,St.road_dash_h,St.road_dash_v].includes(n[d][c]);for(let c=0;c<t;c++)for(let d=0;d<e;d++)n[c][d]!==St.sidewalk&&n[c][d]!==St.cobble||(a.fillStyle="#b3b5ab",l(d,c+1)&&a.fillRect(d*16,c*16+16-2,16,2),l(d,c-1)&&a.fillRect(d*16,c*16,16,2),l(d+1,c)&&a.fillRect(d*16+16-2,c*16,2,16),l(d-1,c)&&a.fillRect(d*16,c*16,2,16));for(let c=0;c<260;c++){const d=o()*e|0,h=o()*t|0;if(!l(d,h)&&n[h][d]!==St.sidewalk)continue;const f=6+o()*14,g=2+o()*4;a.fillStyle="rgba(105,128,138,0.40)",a.fillRect(d*16+o()*8,h*16+o()*10,f,g),a.fillStyle="rgba(190,208,214,0.25)",a.fillRect(d*16+2+o()*6,h*16+o()*10,f/2,1)}return s}function td(n,e,t,i=32){const r=n.length,s=n[0].length,a=i/16,o=fh(kl,a),[l,c]=qn(s*i,r*i);c.imageSmoothingEnabled=!1;for(let d=0;d<r;d++)for(let h=0;h<s;h++){let f=n[d][h];"#DETKBPbSCHc".includes(f)&&(f=".");const g=Zo[f]??0;c.drawImage(o[g][(h*5+d*3)%4],h*i,d*i)}for(const d of e||[]){const h=t(d.key);c.font='bold 17px "Courier New", monospace';const f=c.measureText(h).width+10;c.fillStyle="rgba(42,40,35,0.85)",c.fillRect(d.x*i+2,d.y*i+3,f,22),c.fillStyle="#f3ecd6",c.textBaseline="middle",c.fillText(h,d.x*i+7,d.y*i+15)}return l}const no={gericht:{wall:"#8c9189",kind:"stone",height:150,roof:"flat",floors:3,sign:"AMTSGERICHT",portico:!0,emblem:!0},amt:{wall:"#7f8a80",kind:"concrete",height:140,roof:"flat",floors:3,sign:"LANDRATSAMT",sub:"Betreuungsbehörde"},rathaus:{wall:"#b5a47e",kind:"plaster",height:110,roof:"pitched",floors:2,sign:"RATHAUS",shutters:"#5a6a4e",emblem:!0},tabak:{wall:"#7b6350",kind:"brick",height:80,roof:"pitched",floors:1,sign:"TABAKWAREN",shop:!0,awning:"#4d6a4e",lotto:!0},bar:{wall:"#5d403a",kind:"brick",height:90,roof:"pitched",floors:1,neonText:"Zum Hirsch",neon:"#ff4fa8",shop:"warm"},parkgarage:{wall:"#8a8d88",kind:"concrete",height:90,roof:"flat",floors:2,garage:!0,sign:"P",signColor:"#2f5fa8"},imbiss:{wall:"#9a8a6a",kind:"plaster",height:70,roof:"flat",floors:1,neonText:"IMBISS",neon:"#ffb040",shop:!0,awning:"#a8462e"},wohnblock:{wall:"#a8a48c",kind:"plaster",height:190,roof:"flat",floors:5,balcony:!0},wohnhaus:{wall:"#aaa88c",kind:"plaster",height:100,roof:"pitched",floors:2,shutters:"#4d634f"},supermarkt:{wall:"#c2c0b4",kind:"concrete",height:80,roof:"flat",floors:1,sign:"MARKT",signColor:"#b3302a",glass:!0},kirche:{wall:"#d8d3c2",kind:"plaster",height:130,roof:"pitched",floors:1,arched:!0,tower:!0},tankstelle:{wall:"#d4d6d0",kind:"concrete",height:60,roof:"flat",floors:1,neonText:"TANKE",neon:"#5ad0d0",glass:!0,canopy:!0},rathaus_dorf:{wall:"#c9b98e",kind:"plaster",height:100,roof:"pitched",floors:2,sign:"GEMEINDE",shutters:"#6a4f3a",emblem:!0},hof:{wall:"#6e5240",kind:"wood",height:100,roof:"pitched",floors:1,barn:!0},bauernhaus:{wall:"#d6d0bc",kind:"plaster",height:95,roof:"pitched",floors:2,shutters:"#3f5a3a"},pflegeheim:{wall:"#c6bfa4",kind:"plaster",height:115,roof:"flat",floors:3,sign:"SENIORENHEIM ST. ANNA",signColor:"#3f5a6a"},kapelle:{wall:"#e0dccd",kind:"plaster",height:80,roof:"pitched",floors:1,arched:!0}};function my(n){return no[n]||no[n.replace(/[0-9]+$/,"")]||no.wohnhaus}const pn=(n,e)=>{const t=parseInt(n.slice(1),16),i=r=>Math.max(0,Math.min(255,Math.round(r*e)));return"rgb("+i(t>>16&255)+","+i(t>>8&255)+","+i(t&255)+")"};function gy(n,e,t,i,r){if(me(n,e.wall,0,0,t,i),e.kind==="brick")for(let s=0;s<i;s+=4){me(n,pn(e.wall,.82),0,s,t,1);for(let a=s/4%2*4;a<t;a+=8)me(n,pn(e.wall,.82),a,s,1,4)}else if(e.kind==="wood")for(let s=0;s<t;s+=6)me(n,pn(e.wall,.78),s,0,1,i);else if(e.kind==="concrete"){for(let s=0;s<i;s+=24)me(n,pn(e.wall,.88),0,s,t,1);for(let s=0;s<t;s+=48)me(n,pn(e.wall,.9),s,0,1,i)}else if(e.kind==="stone")for(let s=0;s<i;s+=8)me(n,pn(e.wall,.9),0,s,t,1);Al(n,0,0,t,i,["rgba(0,0,0,.12)","rgba(255,255,255,.08)"],t*i/7,r),me(n,pn(e.wall,.72),0,i-8,t,8)}function _y(n,e,t,i,r,s,a="#a3a79d"){me(n,"#262a28",e-1,t-1,i+2,r+2),me(n,s?"#b9965a":"#43555b",e,t,i,r),me(n,s?"#d9bd7c":"#5d7279",e,t,i,Math.max(2,r*.42|0)),me(n,"rgba(255,255,255,0.14)",e+1,t+1,2,r-2),me(n,"#262a28",e+(i>>1),t,1,r),r>14&&me(n,"#262a28",e,t+(r>>1),i,1),me(n,a,e-2,t+r+1,i+4,2)}function xy(n,e,t,i,r="#34403a",s=10){n.font="bold "+s+"px monospace";const a=Math.ceil(n.measureText(e).width)+10;me(n,pn("#9aa39a",1),t-a/2-2,i-2,a+4,s+8),me(n,r,t-a/2,i,a,s+4),n.fillStyle="#efe9d4",n.textAlign="center",n.textBaseline="middle",n.fillText(e,t,i+s/2+2)}function yy(n,e,t){me(n,"#e6e8e4",e-9,t,18,11);for(let i=0;i<3;i++)for(let r=0;r<4;r++)(r+i)%2===0&&me(n,"#2f68a8",e-9+r*4+1,t+i*4,4,i===2?3:4)}function vy(n,e,t,i,r,s){const a=Math.min(s-12,e.length*12+24);me(n,"#18151a",i-a/2,r,a,26);const o=n.createRadialGradient(i,r+13,3,i,r+13,a*.7);o.addColorStop(0,t+"66"),o.addColorStop(1,t+"00"),n.fillStyle=o,n.fillRect(i-a,r-20,a*2,70),n.save(),n.shadowColor=t,n.shadowBlur=6,n.fillStyle="#fff0f6",n.strokeStyle=t,n.lineWidth=1.5,n.font="italic bold 16px serif",n.textAlign="center",n.textBaseline="middle",n.fillText(e,i,r+14),n.strokeText(e,i,r+14),n.restore()}function io(n,e,t,i,r,s=!1){const[a,o]=qn(e,t),l=ua(r);gy(o,n,e,t,r);const c=n.floors||1,d=(t-8)/c,h=n.barn?52:n.portico?40:26,f=Math.min(n.barn?64:44,d-6),g=!s&&n.shop?[8,e-8]:null;if(n.barn){for(let p=0;p<e;p+=40)me(o,pn(n.wall,.6),p,0,3,t);me(o,"#2f241c",e/2-14,10,28,24),me(o,"#4a3a2c",e/2-12,12,24,20)}for(let p=0;p<c;p++){const _=t-8-(p+1)*d,m=n.arched?12:13,u=Math.min(n.arched?40:26,d-14);if(n.barn)break;if(!(p===0&&(n.glass||n.garage)))for(let v=16;v<e-22;v+=34){if(!s&&i!=null&&p===0&&Math.abs(v+m/2-i)<h/2+12||g&&p===0||n.garage)continue;const x=_+(d-u)/2+(p===0?-2:0);if(n.shutters&&(me(o,n.shutters,v-6,x,5,u),me(o,n.shutters,v+m+1,x,5,u)),n.arched&&(me(o,"#262a28",v-1,x-5,m+2,6),me(o,"#43555b",v+1,x-4,m-2,5)),_y(o,v,x,m,u,l()<.22),n.balcony&&p>0&&!s){me(o,pn(n.wall,.65),v-6,x+u+3,m+12,3);for(let y=v-6;y<v+m+6;y+=3)me(o,"#5a5e5a",y,x+u-6,1,9)}}}if(n.garage){for(let p=0;p<c;p++){const _=t-8-(p+1)*d;me(o,"#1d2120",6,_+10,e-12,d-20),me(o,"#3a3e3d",6,_+d-12,e-12,2)}for(let p=6;p<e-6;p+=48)me(o,n.wall,p,0,6,t-8)}if(!s&&n.glass){me(o,"#1f2626",10,t-8-d+10,e-20,d-14),me(o,"#7c9aa2",12,t-8-d+12,e-24,d-18);for(let p=12;p<e-12;p+=24)me(o,"#3a4444",p,t-8-d+12,2,d-18)}if(g){const p=t-8-d+14,_=d-18,m=n.shop==="warm";for(const[u,v]of[[10,i-h/2-6],[i+h/2+6,e-10]])if(!(v-u<16)){me(o,"#241c17",u-2,p-2,v-u+4,_+4),me(o,m?"#c89445":"#b28f52",u,p,v-u,_),me(o,m?"#e3b765":"#d3b672",u,p,v-u,_*.35);for(let x=0;x<2;x++)for(let y=u+2;y<v-4;y+=5)me(o,["#c4423a","#e8e2cf","#3a62a8","#d2a53a"][l()*4|0],y,p+_*.45+x*10,4,6)}}if(n.awning&&!s){const p=t-8-d+2;for(let _=6;_<e-6;_+=8)me(o,(_-6)/8%2?"#d6cfb4":n.awning,_,p,8,10);me(o,"rgba(0,0,0,.25)",6,p+10,e-12,2)}if(!s&&i!=null){const p=Math.round(i-h/2),_=t-8-f;if(n.portico){me(o,pn(n.wall,.85),p-30,_-18,h+60,8);for(let m=0;m<4;m++)me(o,"#a9aea4",p-26+m*((h+44)/3),_-10,8,f+10)}me(o,"#1e1a16",p-2,_-2,h+4,f+2),me(o,n.barn?"#5a3f2c":"#4b392d",p,_,h,f),n.barn?(o.strokeStyle="#3a281c",o.lineWidth=2,o.beginPath(),o.moveTo(p,_),o.lineTo(p+h,_+f),o.moveTo(p+h,_),o.lineTo(p,_+f),o.stroke()):(me(o,"#8fa2a2",p+4,_+4,h-8,f*.4),me(o,"#1e1a16",p+h/2,_,1,f),me(o,"#c9a24a",p+h/2+3,_+f*.55,2,4)),me(o,"#9a9f96",p-6,t-8,h+12,3)}if(!s){const p=i!=null?Math.max(50,Math.min(e-50,i)):e/2;n.sign&&xy(o,n.sign,p,Math.max(4,t-8-d-(n.floors>1?6:-4)-14),n.signColor),n.sub&&(o.font="bold 8px monospace",o.fillStyle="#2b2a26",o.textAlign="center",o.fillText(n.sub,p,t-8-d+8)),n.emblem&&yy(o,p,4),n.neonText&&vy(o,n.neonText,n.neon,p,6,e),n.lotto&&(me(o,"#e0b52c",e-30,8,22,10),o.fillStyle="#2f4f8f",o.font="bold 7px monospace",o.textAlign="center",o.fillText("LOTTO",e-19,14))}o.fillStyle="rgba(20,32,32,0.14)";for(let p=0;p<e/6;p++)o.fillRect(l()*e|0,l()*t*.5|0,1,6+(l()*26|0));return a}function by(n,e,t){const[i,r]=qn(Math.min(n,512),Math.min(e,512)),s=i.width,a=i.height;return me(r,"#7a7f79",0,0,s,a),Al(r,0,0,s,a,["#6f746e","#868b84","#656a64"],s*a/5,t),me(r,"#a1a69e",0,0,s,3),me(r,"#a1a69e",0,a-3,s,3),me(r,"#a1a69e",0,0,3,a),me(r,"#a1a69e",s-3,0,3,a),i}const Ve=tt.TILE,Sy=new Set(oy),My=new Set(ly),nd={gas:0,brake:0,steer:0,handbrake:!1},ir=n=>({x:n.x*Ve+Ve/2,y:n.y*Ve+Ve/2}),Kr=(n,e,t)=>n+(e-n)*t,id=new ze(5661533),Ey=new ze(988187);class wy{constructor(e){this.game=e,this.outdoors=!0,this.cam=tt.CAMERA_OUTSIDE;const t=dy(zn);this.grid=t.grid,this.cols=t.width,this.rows=t.height,this.mapW=this.cols*Ve,this.mapH=this.rows*Ve;const i=this.scene=new dl;i.background=id.clone(),i.fog=new cl(5661533,700,1700),this.buildLights(),this.buildGround(),this.buildBuildings(),this.buildTrees(),this.buildLamps(),this.buildActors(),this.skidI=0,this.offLang=Ee.on("lang:changed",()=>this.buildLabels()),this.buildLabels(),this.reset()}reset(){const e=C.player.x!=null?C.player:ir(zn.playerStart);this.pl={x:e.x,y:e.y,dir:-Math.PI/2,t:0,moving:!1};const t=C.car.x!=null?C.car:{...ir(zn.carStart),angle:zn.carStart.angle||0};this.car=new hy(t.x,t.y,t.angle||0),this.regionKey=null,this.promptKey=void 0,this.sync()}buildLights(){const e=this.scene;this.hemi=new pl(12175040,3819065,1.55),e.add(this.hemi),this.sun=new gl(14673116,1.35),this.sun.castShadow=!0,this.sun.shadow.bias=-8e-4,this.sun.shadow.normalBias=.5,Object.assign(this.sun.shadow.camera,{left:-520,right:520,top:520,bottom:-520,near:10,far:1800}),e.add(this.sun,this.sun.target),this.shadowLights=[this.sun]}buildGround(){const e=new vt(new Vn(this.mapW,this.mapH),new bn({map:Mn(py(this.grid,this.cols,this.rows))}));e.rotation.x=-Math.PI/2,e.position.set(this.mapW/2,0,this.mapH/2),e.receiveShadow=!0,this.scene.add(e);const t=new vt(new Vn(this.mapW*4,this.mapH*6),kn(2042401));t.rotation.x=-Math.PI/2,t.position.set(this.mapW/2,-1,this.mapH/2),this.scene.add(t)}buildBuildings(){this.buildings=[],this.neonLights=[];for(const e of zn.buildings){const t=my(e.id),i=e.x*Ve,r=e.y*Ve,s=e.w*Ve,a=e.h*Ve,o=t.height;let l="S",c=null;e.door&&(e.door.y>=e.y+e.h?(l="S",c=(e.door.x-e.x)*Ve+Ve/2):e.door.y<e.y?(l="N",c=s-((e.door.x-e.x)*Ve+Ve/2)):e.door.x<e.x?(l="W",c=(e.door.y-e.y)*Ve+Ve/2):(l="E",c=a-((e.door.y-e.y)*Ve+Ve/2)));const d=e.x*31+e.y,h=new bn({map:Mn(io(t,s,o,null,d+1,!0))}),f=new bn({map:Mn(io(t,a,o,null,d+2,!0))}),g=l==="S"||l==="N"?s:a,p=new bn({map:Mn(io(t,g,o,c,d,!1))}),_=t.roof==="flat"?new bn({map:Mn(by(s,a,d))}):rn(t.wall),m=[f,f,_,_,h,h],u={E:0,W:1,S:4,N:5}[l];m[u]=p;const v=new Cn,x=new vt(new Ui(s,o,a),m);if(x.position.set(i+s/2,o/2,r+a/2),x.castShadow=!0,x.receiveShadow=!0,v.add(x),t.roof==="flat"){const k="#a1a69e";ge(s+2,4,3,k,i+s/2,o+2,r+1.5,v),ge(s+2,4,3,k,i+s/2,o+2,r+a-1.5,v),ge(3,4,a,k,i+1.5,o+2,r+a/2,v),ge(3,4,a,k,i+s-1.5,o+2,r+a/2,v);for(let w=0;w<Math.max(1,Math.floor(s/140));w++)ge(24,10,18,"#5f645e",i+50+w*120,o+5,r+a/2,v)}else{const k=s>=a,w=Mn(Wx(64,64,"pitched",e.x%9+1),{repeat:!0}),P=Math.min(60,(k?a:s)*.28),{slopes:b,gables:M}=Yx(i-4,i+s+4,r-6,r+a+6,o,P,k),R=new vt(b,new bn({map:w,side:mn,flatShading:!0}));R.castShadow=!0,R.receiveShadow=!0,v.add(R);const B=new vt(M,new bn({color:t.wall,side:mn,flatShading:!0}));B.castShadow=!0,v.add(B),!t.barn&&!t.arched&&ge(14,30,14,"#7a6a60",i+30+e.x%5*8,o+P*.6,r+a*.35,v)}if(t.tower){const k=i+s/2,w=r+a-30;ge(44,o+110,44,t.wall,k,(o+110)/2,w,v),ge(50,8,50,"#6b4a41",k,o+114,w,v),ge(30,30,30,"#3d5a4a",k,o+133,w,v),ge(6,24,6,"#c9a24a",k,o+160,w,v),ge(22,22,2,kn(15130824),k,o+80,w+23,v,!1)}if(t.canopy&&e.door){const k=ir(e.door);ge(200,10,90,"#d4d6d0",k.x,74,k.y+60,v),ge(200,4,90,kn(5951696),k.x,68,k.y+60,v,!1);for(const w of[-60,60])ge(8,70,8,"#8a8d88",k.x+w,35,k.y+60,v),ge(14,26,10,"#b3302a",k.x+w,13,k.y+40,v)}t.awning&&e.door&&l==="S"&&ge(s-20,3,16,t.awning,i+s/2,o*.62,r+a+8,v),this.scene.add(v);const y=[];v.traverse(k=>{k.material&&(Array.isArray(k.material)?k.material:[k.material]).forEach(w=>{!y.includes(w)&&!w.isMeshBasicMaterial&&y.push(w)})});const D={def:e,x0:i,z0:r,w:s,d:a,h:o,group:v,mats:y,faded:!1};if(e.neon&&e.door){const k=ir(e.door),w=this.hexRgb(e.neon);D.neonGlow=Ns(k.x,Math.min(o-10,70),k.y-Ve/2+4,170,w,.4,this.scene);const P=new Od(new ze(e.neon),0,260,2);P.position.set(k.x,60,k.y+10),this.scene.add(P),this.neonLights.push(P)}this.buildings.push(D)}}hexRgb(e){const t=parseInt(e.slice(1),16);return(t>>16&255)+","+(t>>8&255)+","+(t&255)}buildLabels(){for(const e of this.labels||[])this.scene.remove(e),e.material.map.dispose(),e.material.dispose();this.labels=[];for(const e of this.buildings){if(!e.def.door)continue;const t=ir(e.def.door),i=qx(T(e.def.nameKey),{height:18,px:14,bg:e.def.interior?"rgba(29,31,28,0.8)":"rgba(70,64,56,0.7)"});i.position.set(t.x,e.h+34,t.y-Ve),this.scene.add(i),this.labels.push(i)}}buildTrees(){const e=[],t=[];for(let d=0;d<this.rows;d++)for(let h=0;h<this.cols;h++)this.grid[d][h]===St.tree?e.push([h,d]):this.grid[d][h]===St.forest&&t.push([h,d]);const i=new Je,r=new An,s=new L,a=new L,o=(d,h,f,g)=>{const p=new wi(d,h,f.length);return f.forEach((_,m)=>{g(_,m,a,s),i.compose(a,r,s),p.setMatrixAt(m,i)}),p.castShadow=!0,p.receiveShadow=!0,this.scene.add(p),p},l=(d,h,f)=>(Math.sin(d*12.9898+h*78.233+f)*43758.5453%1+1)%1,c=wr(1,1,1);o(c,rn("#4a3a2c"),e,([d,h],f,g,p)=>{g.set(d*Ve+16,16,h*Ve+16),p.set(6,32,6)}),[["#2a3d2b",34,20,40],["#314831",26,18,58],["#3a5538",16,14,72]].forEach(([d,h,f,g],p)=>o(c,rn(d),e,([_,m],u,v,x)=>{const y=.85+l(_,m,p)*.35;v.set(_*Ve+16+(p===1?2:0),g*y,m*Ve+16),x.set(h*y,f*y,h*y)})),o(c,rn("#24331f"),t,([d,h],f,g,p)=>{const _=.8+l(d,h,3)*.5;g.set(d*Ve+16,30*_,h*Ve+16),p.set(34,60*_,34)}),o(c,rn("#2f4429"),t,([d,h],f,g,p)=>{const _=.8+l(d,h,5)*.5;g.set(d*Ve+16+(l(d,h,7)-.5)*10,62*_+10,h*Ve+16),p.set(22,22,22)})}buildLamps(){const e=(f,g)=>this.grid[g]&&[St.road,St.road_dash_h,St.road_dash_v].includes(this.grid[g][f]),t=wr(1,1,1),i=zn.lamps.length,r=new wi(t,rn("#2d3230"),i*2),s=new wi(t,kn(15981722),i),a=new wi(new Vn(1,1),new br({map:ch("255,214,140"),transparent:!0,opacity:0,blending:Ws,depthWrite:!1}),i);this.lampGlows=[];const o=new Je,l=new An,c=new An().setFromAxisAngle(new L(1,0,0),-Math.PI/2),d=new L,h=new L;zn.lamps.forEach(([f,g],p)=>{let _=0,m=1;for(const[x,y]of[[0,1],[0,-1],[1,0],[-1,0]])if(e(f+x,g+y)){_=x,m=y;break}const u=f*Ve+16-_*8,v=g*Ve+16-m*8;o.compose(h.set(u,31,v),l,d.set(3,62,3)),r.setMatrixAt(p*2,o),o.compose(h.set(u+_*6,62,v+m*6),l,d.set(_?12:3,2.5,m?12:3)),r.setMatrixAt(p*2+1,o),o.compose(h.set(u+_*11,60,v+m*11),l,d.set(_?7:6,3,m?7:6)),s.setMatrixAt(p,o),o.compose(h.set(u+_*14,.8,v+m*14),c,d.set(110,110,1)),a.setMatrixAt(p,o),this.lampGlows.push(Ns(u+_*11,58,v+m*11,80,"255,214,140",.2,this.scene))}),r.castShadow=!0,this.scene.add(r,s,a),this.lampPools=a}buildActors(){this.player=ts(dh,{bag:!0}),this.scene.add(this.player.group);const e=hh();this.carG=e.group,this.scene.add(this.carG),this.headlight=new T_(16773570,0,420,.55,.6,1.5),this.headlight.position.set(26,12,0),this.headlight.target.position.set(160,0,0),this.carG.add(this.headlight,this.headlight.target),this.headGlow=[Ns(30,10,-8.5,34,"255,240,190",0,this.carG),Ns(30,10,8.5,34,"255,240,190",0,this.carG)];const t=new br({color:1315860,transparent:!0,opacity:.45,depthWrite:!1});this.skids=new wi(new Vn(6,4),t,400),this.skids.count=0,this.scene.add(this.skids)}setLook(e){this.player&&this.scene.remove(this.player.group),this.player=ts(e,{bag:!0}),this.scene.add(this.player.group)}isSolidAt(e,t){const i=Math.floor(e/Ve),r=Math.floor(t/Ve);return i<0||r<0||i>=this.cols||r>=this.rows?!0:Sy.has(this.grid[r][i])}isOffroadAt(e,t){const i=Math.floor(e/Ve),r=Math.floor(t/Ve);return!!(this.grid[r]&&My.has(this.grid[r][i]))}get focus(){return C.inCar?this.car:this.pl}update(e,t,i){const r=(f,g)=>this.isSolidAt(f,g),s=(f,g)=>this.isOffroadAt(f,g),a=this.pl;if(C.inCar)this.running=!1,this.car.update(e,i?nd:li.car(),r,s),a.x=this.car.x,a.y=this.car.y,a.moving=!1,this.spawnSkids();else{this.car.update(e,nd,r,s);const f=i?{x:0,y:0}:li.move();a.moving=!!(f.x||f.y);const g=C.stats.energy<Ut.slowBelowEnergy;if(this.running=a.moving&&li.run()&&!g,a.moving){const p=this.running?210:g?80:120,_=f.x*p*e,m=f.y*p*e,u=(v,x)=>![[-7,0],[7,0],[0,-7],[0,7]].some(([y,D])=>r(v+y,x+D));u(a.x+_,a.y)&&(a.x+=_),u(a.x,a.y+m)&&(a.y+=m),a.dir=Math.atan2(f.y,f.x),a.t+=e*(p/120)}}const o=i?null:this.findInteraction(),l=o?o.prompt.key+"|"+(o.prompt.nameKey||""):null;l!==this.promptKey&&(this.promptKey=l,Ee.emit("hud:prompt",o?o.prompt:null)),o&&t.some(f=>f==="KeyE"||f==="KeyF")&&o.run(),C.player.x=a.x,C.player.y=a.y,C.car.x=this.car.x,C.car.y=this.car.y,C.car.angle=this.car.angle;const c=Math.floor(this.focus.x/Ve),d=zn.regions.find(f=>c>=f.x0&&c<f.x1),h=d?d.key:null;h!==this.regionKey&&(this.regionKey=h,Ee.emit("hud:location",{key:h})),this.sync()}findInteraction(){if(C.inCar)return{prompt:{key:"prompt.car_exit"},run:()=>this.exitCar()};const e=this.pl;for(const t of zn.buildings){if(!t.door)continue;const i=ir(t.door);if(Math.hypot(e.x-i.x,e.y-i.y)<28)return t.interior?{prompt:{key:"prompt.enter",nameKey:t.nameKey},run:()=>this.game.enterBuilding(t,i)}:{prompt:{key:"prompt.closed",nameKey:t.nameKey},run:()=>Ee.emit("hud:toast",{key:"toast.closed",nameKey:t.nameKey})}}return Math.hypot(e.x-this.car.x,e.y-this.car.y)<60?{prompt:{key:"prompt.car_enter"},run:()=>this.enterCar()}:null}enterCar(){C.inCar=!0,Ee.emit("hud:mode","car")}exitCar(){const e=Math.cos(this.car.angle),t=Math.sin(this.car.angle),i=(r,s)=>[[-8,-8],[8,-8],[-8,8],[8,8],[0,0]].every(([a,o])=>!this.isSolidAt(r+a,s+o));for(const[r,s]of[[0,-32],[0,32],[-44,0],[44,0]]){const a=this.car.x+r*e-s*t,o=this.car.y+r*t+s*e;if(i(a,o)){C.inCar=!1,this.pl.x=a,this.pl.y=o,Ee.emit("hud:mode","foot");return}}Ee.emit("hud:toast",{key:"toast.blocked"})}spawnSkids(){const e=this.car;if(e.slip<60||e.speed<60)return;const t=Math.cos(e.angle),i=Math.sin(e.angle),r=new Je,s=new An().setFromEuler(new yn(-Math.PI/2,0,-e.angle));for(const a of[-12,12]){const o=e.x-22*t-a*i,l=e.y-22*i+a*t;r.compose(new L(o,.5,l),s,new L(1,1,1)),this.skids.setMatrixAt(this.skidI,r),this.skidI=(this.skidI+1)%400,this.skids.count=Math.max(this.skids.count,this.skidI)}this.skids.instanceMatrix.needsUpdate=!0}sync(){const e=this.pl;this.player.group.position.set(e.x,0,e.y),this.player.group.rotation.y=-e.dir,this.player.group.visible=!C.inCar,na(this.player,e.t,e.moving),this.carG.position.set(this.car.x,0,this.car.y),this.carG.rotation.y=-this.car.angle}visuals(e){const t=H_(pt().hourFloat);this.hemi.intensity=Kr(1.55,.32,t),this.sun.intensity=Kr(1.35,.1,t),this.sun.color.setRGB(Kr(.87,.45,t),Kr(.89,.52,t),Kr(.86,.75,t)),this.scene.background.copy(id).lerp(Ey,t),this.scene.fog.color.copy(this.scene.background),this.lampGlows.forEach(s=>s.material.opacity=.12+t*.6),this.lampPools.material.opacity=t*.85,this.neonLights.forEach(s=>s.intensity=8e3+t*6e4),this.buildings.forEach(s=>s.neonGlow&&(s.neonGlow.material.opacity=.25+t*.55));const i=C.inCar?t:0;this.headlight.intensity=i*12e4,this.headGlow.forEach(s=>s.material.opacity=i*.8);const r=this.focus;for(const s of this.buildings){const a=r.x>s.x0-12&&r.x<s.x0+s.w+12&&r.y<s.z0+s.d&&r.y>s.z0-s.h*1.25;if(a!==s.faded){s.faded=a;for(const o of s.mats)o.transparent=a,o.opacity=a?.3:1,o.depthWrite=!a,o.needsUpdate=!0}}this.sun.position.set(e.x-260,560,e.z+180),this.sun.target.position.copy(e)}camTarget(){if(C.inCar){const e=1+Math.min(.35,this.car.speed/900);return{x:this.car.x+this.car.vx*.3,y:this.car.y+this.car.vy*.3,back:e}}return{x:this.pl.x,y:this.pl.y,back:1}}hint(){return C.inCar?"hint.car":"hint.foot"}dispose(){}}const Ty={nameKey:"bld.gericht",floors:[{nameKey:"floor.gericht.0",rows:["##########E#############","#P........,,..........P#","#.........,,...........#","#..KKKK...,,...BBB.BBB.#","#.........,,...........#","#####.#####,,#####.#####","#....c.....,,.....c....#","#..TTT.....,,.....TTT..#","#..ccc.....,,.....ccc..#","#P.........,,.........P#","###########D############"],labels:[{x:2,y:2,key:"room.pforte"},{x:14,y:1,key:"room.wartebereich"},{x:1,y:6,key:"room.geschaeftsstelle"},{x:14,y:6,key:"room.rechtsantragstelle"}]},{nameKey:"floor.gericht.1",rows:["##########E#############","#.........,,...........#","#.........,,...........#","####.######,,#######.###","#,,,,,,,,,,,,,,,,,,,,,,#","#,,,,,,,,,TTTT,,,,,,,,,#","#,,,,,,,,,,cc,,,,,,,,,,#","#,,TT,,,,,,,,,,,,,,TT,,#","#,,cc,,,,,,,,,,,,,,cc,,#","#,,BBBBBB,,,,,,BBBBBB,,#","#P,,,,,,,,,,,,,,,,,,,,P#","########################"],labels:[{x:2,y:1,key:"room.flur"},{x:8,y:4,key:"room.sitzungssaal"}]},{nameKey:"floor.gericht.2",rows:["##########E#############","#......................#","#......................#","####.#######.#######.###","#......##......##......#","#.TT...##.TT...##.TT.P.#","#.c....##.c....##.c....#","#P.....##P.....##KK....#","########################"],labels:[{x:2,y:1,key:"room.flur"},{x:1,y:4,key:"room.richter"},{x:9,y:4,key:"room.rechtspfleger"},{x:17,y:4,key:"room.akten"}]}]},Ay={nameKey:"bld.amt",floors:[{nameKey:"floor.amt.0",rows:["############E###########","#P....................P#","#..KKKKKK.....BBB.BBB..#","#......................#","#..c..c...........BBB..#","#......................#","#P....................P#","###########D############"],labels:[{x:2,y:3,key:"room.buergerbuero"},{x:14,y:1,key:"room.wartebereich"}]},{nameKey:"floor.amt.1",rows:["############E###########","#......................#","####.#######.#######.###","#.......#.......#......#","#.TT....#.TT....#.TT...#","#.c.....#.c.....#.c..P.#","#KK....P#.......#KK....#","########################"],labels:[{x:2,y:1,key:"room.flur"},{x:1,y:3,key:"room.behoerde_leitung"},{x:9,y:3,key:"room.behoerde_sachbearb"},{x:17,y:3,key:"room.kopierraum"}]}]},Cy={nameKey:"bld.rathaus",floors:[{nameKey:"floor.single",rows:["####################","#P................P#","#..KKKKK....BBBB...#","#..................#","#..TTTT.....,,,,,..#","#..cccc.....,,,,,..#","#P................P#","#########D##########"],labels:[{x:2,y:3,key:"room.einwohnermeldeamt"},{x:12,y:3,key:"room.trausaal"}]}]},ky={nameKey:"bld.tabak",floors:[{nameKey:"floor.single",rows:["############","#KKKK..KKKK#","#..........#","#..KKK.....#","#P.........#","#####D######"],labels:[{x:1,y:2,key:"room.tabak"}]}]},Ry={nameKey:"bld.bar",floors:[{nameKey:"floor.single",rows:["################","#KKKKKKKKKKK..P#","#.cccccccccc...#","#..............#","#.T..T..T...BB.#","#.c..c..c......#","#P.............#","#######D########"],labels:[{x:2,y:3,key:"room.tresen"}]}]},Py={nameKey:"bld.parkgarage",floors:[{nameKey:"floor.garage.0",rows:["######################","#C_C_C_C_C_C_C_C_C__U#","#___________________U#","#____________________#","#____________________#","#C_C_C_C_C_C_C_C_C___#","E____________________#","##########D###########"],labels:[{x:2,y:3,key:"room.parkdeck"}]},{nameKey:"floor.garage.1",rows:["######################","#C_C_C_C_C_C_C_C_C__u#","#___________________u#","#____________________#","#____________________#","#C_C_C_C_C_C_C_C_C___#","E____________________#","######################"],labels:[{x:2,y:3,key:"room.parkdeck"}]}]},Dy={nameKey:"bld.wohnblock",floors:[{nameKey:"floor.wohnblock.0",rows:["########E#########","#KKKK............#","#................#","#P..............P#","########D#########"],labels:[{x:1,y:2,key:"room.briefkaesten"}]},{nameKey:"floor.wohnblock.1",rows:["########E#########","#................#","########.#########","#kkK.....#.....bb#","#kkk.....,,,,..bb#","#..TT....#.....b.#","#..cc..S.#P......#","##################"],labels:[{x:1,y:1,key:"room.hausflur"},{x:4,y:5,key:"room.kueche"},{x:10,y:3,key:"room.schlafzimmer"}]}]},Iy={nameKey:"bld.pflegeheim",floors:[{nameKey:"floor.heim.0",rows:["##########D###########","#P..................P#","#..KKK..........TTTT.#","#...............cccc.#","#....................#","#...............TTTT.#","#...............cccc.#","#P...................#","####################E#"],labels:[{x:2,y:3,key:"room.pforte"},{x:14,y:4,key:"room.aufenthalt"}]},{nameKey:"floor.heim.1",rows:["######################","#b..#b..#b..#b..#b..P#","#...#...#...#...#....#","##.###.###.###.###.###","#....................#","#..BBB.......,,,,,...#","#....................#","####################E#"],labels:[{x:1,y:2,key:"room.zimmer"},{x:12,y:4,key:"room.aufenthalt"}]}]},Ly={nameKey:"bld.rathaus_dorf",floors:[{nameKey:"floor.single",rows:["##############","#P..........P#","#..KKK..TTT..#","#.......ccc..#","#P...........#","######D#######"],labels:[{x:2,y:4,key:"room.buergermeister"}]}]},Uy={nameKey:"bld.hof",floors:[{nameKey:"floor.single",rows:["####################","#HHHH.......HHHHHH.#","#HHHH..............#","#..................#","#..KKKK.....TT.....#","#..................#","#########D##########"],labels:[{x:6,y:3,key:"room.stall"}]}]},ph={gericht:Ty,amt:Ay,rathaus:Cy,tabak:ky,bar:Ry,garage:Py,wohnblock:Dy,heim:Iy,rathaus_dorf:Ly,hof:Uy},be=tt.TILE,Ny=new Set(cy),rd={D:"prompt.exit",E:"prompt.elevator",U:"prompt.ramp_up",u:"prompt.ramp_down",S:"prompt.desk"},sd=44,ad=12;function Fy(n){return!!ph[n]}class ro{constructor(e){this.game=e,this.outdoors=!1,this.cam=tt.CAMERA_INSIDE;const t=this.info=C.interior;this.def=ph[t.id],t.floor=Math.max(0,Math.min(this.def.floors.length-1,t.floor||0)),this.floorDef=this.def.floors[t.floor];const i=Math.max(...this.floorDef.rows.map(o=>o.length));this.rowsTxt=this.floorDef.rows.map(o=>o.padEnd(i,"#")),this.cols=i,this.rowsN=this.rowsTxt.length,this.grid=this.rowsTxt.map(o=>[...o].map(l=>Zo[l]??0)),this.mapW=this.cols*be,this.mapH=this.rowsN*be;const r=this.scene=new dl;r.background=new ze(1185042),this.spots={};for(const o of M0)if(o.interior===t.id&&o.floor===t.floor)for(const l of o.chars)this.spots[l]=o;const s=pt().hourFloat;this.npcs=sh.filter(o=>o.interior===t.id&&o.floor===t.floor&&wt(o.if)&&(!o.hours||(o.hours[1]>24?s>=o.hours[0]||s<o.hours[1]-24:s>=o.hours[0]&&s<o.hours[1])));for(const o of this.npcs)this.grid[o.y]&&(this.grid[o.y][o.x]=Zo["#"]);this.build();const a=t.pos||this.findArrival(t.arrive||"D");this.pl={x:a.x,y:a.y,dir:t.arrive==="D"?-Math.PI/2:Math.PI/2,t:0,moving:!1};for(const o of this.npcs){const l=ts(Zs(o.look||{}),{});l.group.position.set(o.x*be+be/2,0,o.y*be+be/2),l.group.rotation.y=-(o.dir??Math.PI/2),l.group.traverse(c=>{c.isMesh&&(c.castShadow=!0)}),r.add(l.group),o._fig=l}this.player=ts(C.character?Zs(C.character.look):dh,{bag:!0}),r.add(this.player.group),this.promptKey=void 0,this.locSent=!1,this.offLang=Ee.on("lang:changed",()=>this.repaintFloor()),this.sync()}build(){const e=this.scene;e.add(new pl(15262416,3814958,1.05));const t=new gl(16773850,.85);t.position.set(this.mapW*.3,500,this.mapH+200),t.target.position.set(this.mapW/2,0,this.mapH/2),t.castShadow=!0,t.shadow.bias=-.001,t.shadow.normalBias=.5;const i=Math.max(this.mapW,this.mapH)*.75;Object.assign(t.shadow.camera,{left:-i,right:i,top:i,bottom:-i,near:10,far:1600}),e.add(t,t.target),this.shadowLights=[t];const r=new Od(16767392,9e3,Math.max(this.mapW,400),1.6);r.position.set(this.mapW/2,120,this.mapH/2),e.add(r),this.floorMat=new bn({map:Mn(td(this.rowsTxt,this.floorDef.labels,T))});const s=new vt(new Vn(this.mapW,this.mapH),this.floorMat);s.rotation.x=-Math.PI/2,s.position.set(this.mapW/2,0,this.mapH/2),s.receiveShadow=!0,e.add(s);const a=[],o=[];for(let p=0;p<this.rowsN;p++)for(let _=0;_<this.cols;_++)this.rowsTxt[p][_]==="#"&&(p===this.rowsN-1?o:a).push([_,p]);const l=new Je,c=new An,d=new L,h=new L,f=(p,_,m)=>{if(!p.length)return;const u=new wi(wr(1,1,1),_,p.length);p.forEach(([v,x],y)=>{l.compose(d.set(v*be+be/2,m/2,x*be+be/2),c,h.set(be,m,be)),u.setMatrixAt(y,l)}),u.castShadow=!0,u.receiveShadow=!0,e.add(u)};f(a,rn("#6d6a60"),sd),f(o,rn("#6d6a60"),ad);const g=new wi(wr(1,1,1),rn("#3a3934"),a.length);a.forEach(([p,_],m)=>{l.compose(d.set(p*be+be/2,sd+1,_*be+be/2),c,h.set(be,2,be)),g.setMatrixAt(m,l)}),e.add(g);for(let p=0;p<this.rowsN;p++)for(let _=0;_<this.cols;_++){const m=this.rowsTxt[p][_],u=_*be+be/2,v=p*be+be/2,x=p===this.rowsN-1;switch(m){case"D":{const y=x?ad:40;ge(be,y,be,"#6e4f33",u,y/2,v,e),ge(4,4,4,kn(13808746),u+9,y-4,v+(x?0:be/2),e,!1),ge(be-6,1,10,"#8a3b38",u,.6,v+(x?-be/2-4:be/2+4),e,!1);break}case"E":{ge(be,52,be,"#8d989e",u,26,v,e),ge(2,46,be+1,"#5c666b",u,24,v,e,!1),ge(5,5,2,kn(16763210),u+11,26,v+be/2+1,e,!1),ge(5,5,2,kn(16763210),u+11,26,v-be/2-1,e,!1);break}case"T":ge(28,20,28,"#7d5d41",u,10,v,e),ge(30,2,30,"#8f6c4c",u,21,v,e);break;case"c":ge(12,10,12,"#4d5953",u,5,v,e),ge(12,10,3,"#3f4a44",u,14,v-5,e);break;case"K":ge(be,28,be-4,"#6c7a70",u,14,v,e),ge(be,2,be-2,"#8b9a8f",u,29,v,e);break;case"B":ge(30,8,18,"#6b553f",u,7,v,e),ge(30,12,3,"#5a4632",u,14,v-8,e);break;case"P":ge(14,12,14,"#7a5236",u,6,v,e),ge(22,18,22,"#3d5636",u,21,v,e),ge(12,10,12,"#4d6b44",u+2,33,v-1,e);break;case"b":ge(28,12,30,"#8a8f9c",u,6,v,e),ge(26,3,28,"#d8d6cc",u,13.5,v,e),ge(18,4,8,"#f0eee6",u,16,v-9,e);break;case"S":ge(30,20,26,"#5a4432",u,10,v,e),ge(12,10,2,"#2c3236",u+6,26,v-8,e),ge(8,1,10,kn(14933190),u-7,20.8,v+2,e,!1),ge(2,4,4,"#c43a34",u-10,22,v+6,e);break;case"H":ge(30,24,30,"#b8a060",u,12,v,e),ge(30,2,30,"#a08848",u,25,v,e);break;case"C":{const y=hh(["#5b6b78","#7a6a58","#4f5d52","#8a8d88"][(_+p)%4],"#3f4a52",!1);y.group.position.set(u,0,v+(p<this.rowsN/2?6:-6)),y.group.rotation.y=Math.PI/2,y.group.scale.setScalar(.95),e.add(y.group);break}}}}repaintFloor(){const e=this.floorMat.map;this.floorMat.map=Mn(td(this.rowsTxt,this.floorDef.labels,T)),this.floorMat.needsUpdate=!0,e.dispose(),this.locSent=!1}isWalkable(e,t){return e>=0&&t>=0&&e<this.cols&&t<this.rowsN&&!Ny.has(this.grid[t][e])}isSolidAt(e,t){return!this.isWalkable(Math.floor(e/be),Math.floor(t/be))}findArrival(e){for(let t=0;t<this.rowsN;t++){const i=this.rowsTxt[t].indexOf(e);if(!(i<0)){if(e==="U"||e==="u")return{x:(i-1)*be+be/2,y:t*be+be/2};for(const[r,s]of[[0,1],[0,-1],[1,0],[-1,0]])if(this.isWalkable(i+r,t+s))return{x:(i+r)*be+be/2,y:(t+s)*be+be/2}}}return{x:this.mapW/2,y:this.mapH/2}}findSpecial(){const{x:e,y:t}=this.pl,i=Math.floor(e/be),r=Math.floor(t/be);let s=null;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++){const l=this.rowsTxt[r+a]&&this.rowsTxt[r+a][i+o];if(!l||!rd[l]&&!this.spots[l]||l==="E"&&this.def.floors.length<2)continue;const c=(i+o)*be+be/2,d=(r+a)*be+be/2,h=Math.hypot(e-c,t-d);h<56&&(!s||h<s.d)&&(s={ch:l,d:h})}for(const a of this.npcs){const o=Math.hypot(e-(a.x*be+be/2),t-(a.y*be+be/2));o<(a.reach||72)&&(!s||o<s.d+8)&&(s={ch:"npc:"+a.id,npc:a,d:o})}return s}get focus(){return this.pl}update(e,t,i){this.locSent||(this.locSent=!0,Ee.emit("hud:location",{key:this.def.nameKey,sub:this.floorDef.nameKey}));const r=this.pl,s=i?{x:0,y:0}:li.move();r.moving=!!(s.x||s.y);const a=C.stats.energy<Ut.slowBelowEnergy;if(this.running=r.moving&&li.run()&&!a,r.moving){const c=this.running?180:a?75:110,d=s.x*c*e,h=s.y*c*e,f=(g,p)=>![[-7,0],[7,0],[0,-7],[0,7]].some(([_,m])=>this.isSolidAt(g+_,p+m));f(r.x+d,r.y)&&(r.x+=d),f(r.x,r.y+h)&&(r.y+=h),r.dir=Math.atan2(s.y,s.x),r.t+=e*(c/110)}this.info.pos={x:r.x,y:r.y};const o=i?null:this.findSpecial(),l=o?o.ch:null;if(l!==this.promptKey){this.promptKey=l;const c=o&&this.spots[o.ch];Ee.emit("hud:prompt",o?o.npc?{key:"prompt.talk",nameKey:"npc."+o.npc.id}:c?{key:"prompt.spot",nameKey:"spot."+c.id}:{key:rd[o.ch]}:null)}o&&t.some(c=>c==="KeyE"||c==="KeyF")&&(o.npc?this.game.talkTo(o.npc):this.act(o.ch)),this.sync()}act(e){const t=this.info.floor;if(this.spots[e])return this.game.openSpot(this.spots[e]);if(e==="D")return this.game.exitBuilding();if(e==="U")return this.game.changeFloor(t+1,"u");if(e==="u")return this.game.changeFloor(t-1,"U");if(e==="S")return this.game.openDesk();e==="E"&&Ee.emit("ui:menu",{titleKey:"menu.elevator",options:this.def.floors.map((i,r)=>({labelKey:i.nameKey,value:r,current:r===t})),onSelect:i=>this.game.changeFloor(i,"E")})}sync(){const e=this.pl;this.player.group.position.set(e.x,0,e.y),this.player.group.rotation.y=-e.dir,na(this.player,e.t,e.moving);for(const t of this.npcs)t._fig&&na(t._fig,0,!1)}visuals(){}camTarget(){return{x:this.pl.x,y:this.pl.y,back:1}}hint(){return"hint.interior"}dispose(){this.offLang(),this.scene.traverse(e=>{var i,r,s,a;e.geometry&&!((i=e.geometry.parameters)!=null&&i.width)&&((s=(r=e.geometry).dispose)==null||s.call(r));const t=e.material?Array.isArray(e.material)?e.material:[e.material]:[];for(const o of t)o===this.floorMat&&((a=o.map)==null||a.dispose(),o.dispose())})}}const rr=n=>(n>0?"+":n<0?"−":"")+Math.abs(n).toLocaleString("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2})+" €",sr=n=>(n>0?"+":n<0?"−":"±")+Math.abs(Math.round(n));class Oy{constructor(e){this.canvas=e;const t=this.renderer=new v_({canvas:e,antialias:!1,powerPreference:"high-performance"});t.setPixelRatio(1),t.shadowMap.type=Jo,t.outputColorSpace=Kt,this.camera=new Ht(tt.CAMERA_FOV,16/9,5,4e3),this.camPos=new L,this.camLook=new L,this.ui=I0(),this.world=new wy(this),this.level=this.world,this.mode="title",this.overlay=null,this.phoneOpen=!1,this.busy=!1,this.frames=0,this.titleT=0,this.buildPreview(),this.phone=F0(this.ui.root,{onOpen:()=>this.phoneOpen=!0,onClose:()=>this.phoneOpen=!1,skin:()=>C.flags&&C.flags.f&&C.flags.f.phone2}),this.uiQueue=[],ux(this);for(const i of Vx)i(this);Ee.on("phone:new",i=>{this.ui.toast({key:i.kind==="mail"?"toast.mail":"toast.msg",params:i.kind==="mail"?{t:ft("mail."+i.item.id+".subj",i.item.params)}:{t:"contact."+i.item.from}}),this.phone.refresh()}),Ee.on("ui:queue",i=>this.uiQueue.push(i)),addEventListener("resize",()=>this.resize()),Ee.on("settings:changed",i=>{i==="render"?this.resize():this.applyShadows()}),Ee.on("ui:menu",i=>this.openChoice(i)),Ee.on("hud:mode",i=>this.ui.setHint(i==="car"?"hint.car":i==="interior"?"hint.interior":"hint.foot")),Ee.on("lang:changed",()=>{this.overlay==="sheet"&&this.openSheet()}),this.resize(),this.applyShadows(),this.showTitle(),this.last=performance.now(),requestAnimationFrame(i=>this.loop(i))}resize(){const e=innerWidth/innerHeight,t=tt.RENDER_HEIGHTS[Ft.render],i=t||Math.round(innerHeight*Math.min(2,devicePixelRatio||1));this.renderer.setSize(Math.round(i*e),i,!1),this.canvas.style.imageRendering=t?"pixelated":"auto",this.camera.aspect=e,this.camera.updateProjectionMatrix(),this.prevCam&&(this.prevCam.aspect=e,this.prevCam.updateProjectionMatrix())}applyShadows(){const e=tt.SHADOW_SIZES[Ft.shadows],t=this.renderer.shadowMap.enabled;this.renderer.shadowMap.enabled=e>0;const i=new Set([this.world,this.level,this.preview].filter(Boolean));for(const r of i)for(const s of r.shadowLights)s.castShadow=e>0,e&&(s.shadow.mapSize.set(e,e),s.shadow.map&&(s.shadow.map.dispose(),s.shadow.map=null));if(t!==e>0)for(const r of i)r.scene.traverse(s=>{(s.material?[].concat(s.material):[]).forEach(o=>o.needsUpdate=!0)})}buildPreview(){const e=new dl;e.background=new ze(2041376),e.add(new pl(15262416,3814958,1.3));const t=new gl(16773850,1.2);t.position.set(60,160,120),t.target.position.set(55,0,0),t.castShadow=!0,Object.assign(t.shadow.camera,{left:-120,right:120,top:120,bottom:-120,near:10,far:500}),e.add(t,t.target);const i=new vt(new fl(46,46,4,8),new bn({color:9077363,flatShading:!0}));i.position.set(55,-2,0),i.receiveShadow=!0,e.add(i),this.prevCam=new Ht(36,16/9,5,2e3),this.prevCam.position.set(0,80,175),this.prevCam.lookAt(0,40,0),this.preview={scene:e,shadowLights:[t],fig:null,t:0}}setPreviewLook(e){const t=this.preview;t.fig&&t.scene.remove(t.fig.group),t.fig=ts(Zs(e),{bag:!0}),t.fig.group.scale.setScalar(3.1),t.fig.group.position.set(55,0,0),t.fig.group.traverse(i=>{i.isMesh&&(i.castShadow=!0)}),t.scene.add(t.fig.group)}showTitle(){this.mode="title",this.overlay=null,this.setPhone(!1),this.ui.hideNote(),this.creation&&(this.creation.destroy(),this.creation=null),this.level!==this.world&&(this.level.dispose(),this.level=this.world),this.ui.showPlay(!1),this.ui.setRain(!0),this.ui.titleScreen([{label:()=>T("title.new"),action:()=>this.showCreation()},{label:()=>qa()?T("title.load"):T("title.noSave"),enabled:()=>qa(),action:()=>{Kc()&&this.startPlay()}},{label:()=>T("title.lang",{lang:T("lang.name")}),action:()=>Vc()}])}showCreation(){this.ui.clearModal(),this.mode="create",this.ui.setRain(!1),this.creation=U0(this.ui.layer,{onChange:e=>this.setPreviewLook(e.look),onCancel:()=>this.showTitle(),onDone:e=>{oa(),vl(e),Zd(),this.creation.destroy(),this.creation=null,this.startPlay(),Ee.emit("hud:toast",{key:"toast.welcome",params:{name:C.character.name}})}})}startPlay(){x0(),jd(),this.ui.clearModal(),this.overlay=null,this.setPhone(!1),this.level!==this.world&&this.level.dispose(),this.world.setLook(Zs(C.character.look)),this.world.reset(),C.mode==="interior"&&C.interior&&Fy(C.interior.id)?this.setLevel(new ro(this)):(C.mode="world",C.interior=null,this.setLevel(this.world)),this.mode="play",this.ui.showPlay(!0),li.clear()}setLevel(e){this.level!==e&&this.level!==this.world&&this.level.dispose(),this.level=e,this.applyShadows(),this.ui.setRain(e.outdoors),this.ui.state.prompt=null,this.ui.renderPrompt(),e.promptKey=void 0,Ee.emit("hud:mode",e.outdoors?C.inCar?"car":"foot":"interior"),e.outdoors&&(e.regionKey=null),this.snapCamera()}transition(e,t=160){this.busy||(this.busy=!0,this.ui.fadeOut(),setTimeout(()=>{e(),this.ui.fadeIn(),setTimeout(()=>this.busy=!1,120)},t))}enterBuilding(e,t){C.player.x=t.x,C.player.y=t.y,C.interior={id:e.interior,buildingId:e.id,nameKey:e.nameKey,floor:0,arrive:"D",pos:null,returnDoor:t},C.mode="interior",this.transition(()=>this.setLevel(new ro(this)))}exitBuilding(){const e=C.interior.returnDoor;C.player.x=e.x,C.player.y=e.y,C.interior=null,C.mode="world",C.inCar=!1,this.transition(()=>{this.world.reset(),this.setLevel(this.world)})}changeFloor(e,t){const i=C.interior,r=this.level.def;!r||e===i.floor||e<0||e>=r.floors.length||(i.floor=e,i.arrive=t,i.pos=null,t==="E"&&Ee.emit("hud:toast",{key:"toast.elevator",nameKey:r.floors[e].nameKey}),this.transition(()=>this.setLevel(new ro(this))))}place(){return C.mode==="interior"&&C.interior?C.interior.id:null}actionText(e){const{eff:t,xp:i,rep:r,minutes:s}=Qs(e,this.place()),a=[s>=60?T("unit.h",{n:(Math.round(s/6)/10).toLocaleString(document.documentElement.lang)}):T("unit.min",{n:s})];t.money&&a.push(rr(t.money));for(const o of jc)o!=="money"&&t[o]&&a.push(T("val."+o)+" "+sr(t[o]));for(const[o,l]of Object.entries(r))a.push(T("rep."+o)+" "+sr(l));for(const[o,l]of Object.entries(i))a.push(T("skill."+o)+" +"+l+" XP");return fr[e].sleep&&a.push(T("val.energy")+" ++"),a.join(" · ")}effectText(e={},t=0){const i=[];t&&i.push(this.dur(t));const r=e||{};r.money&&i.push(rr(r.money)),r.pay&&i.push(rr(-r.pay.amount)),r.earn&&i.push(rr(r.earn.amount));for(const[s,a]of Object.entries(r.stats||{}))(s!=="strain"||Ls())&&i.push(T("val."+s)+" "+sr(a));for(const[s,a]of Object.entries(r.rep||{}))i.push(T("rep."+s)+" "+sr(a));for(const[s,a]of Object.entries(r.xp||{}))i.push(T("skill."+s)+" +"+a+" XP");return i.join(" · ")}dur(e){return e>=60?T("unit.h",{n:(Math.round(e/6)/10).toLocaleString(document.documentElement.lang)}):T("unit.min",{n:Math.round(e)})}doTimed(e,t,i,r={}){return this.busy?!1:(this.transition(()=>{const s={...C.stats,rep:{...C.stats.rep}},a=JSON.parse(JSON.stringify(C.skills));this.passTime(t,{sleep:!!r.sleep});const o={lines:[],t:T};i&&i(o),this.showResult(e,t,s,a,{lines:o.lines}),this.desk&&this.desk.render(),this.phone.refresh()},r.hold||260),!0)}openSpot(e){this.overlay="menu";const t=()=>{this.ui.clearModal(),this.overlay=null},i=e.actions.map((r,s)=>({label:()=>{const a=Za(r);return s+1+". "+T("action."+r)+(a?"  ("+T(a)+")":"")+`
`+(fr[r].special?T("action."+r+".hint"):this.actionText(r))},enabled:()=>!Za(r),action:()=>{t(),this.performAction(r)}}));i.push({label:()=>T("menu.cancel"),action:t}),this.ui.panel(T("spot."+e.id),i,{onCancel:t,numbers:!0,dim:!1,kind:"menu"})}performAction(e,t={}){const i=fr[e];if(i.special==="desk")return this.openDesk();if(i.special&&this.specials&&this.specials[i.special])return this.specials[i.special](e,i);const r=t.force?null:Za(e);if(r){Ee.emit("hud:toast",{key:r});return}const s=this.place(),a=t.minutes??Qs(e,s).minutes;this.transition(()=>{const o={...C.stats,rep:{...C.stats.rep}},l=JSON.parse(JSON.stringify(C.skills));this.passTime(a,{sleep:!!i.sleep||t.sleep,regen:t.regen});const c=t.noEffects?{lotto:null}:R0(e,s);if(t.extra)for(const[d,h]of Object.entries(t.extra))C.stats[d]=Math.max(0,Math.min(100,C.stats[d]+h));this.showResult(t.title||T("action."+e),a,o,l,c),this.lastAction=e},i.sleep?450:260)}passTime(e,t){let i=e;for(;i>0;){const r=Math.min(30,i);Wc(r*1e3/tt.MINUTES_PER_SECOND),Yc(r,{...t,place:this.place()}),i-=r}}showResult(e,t,i,r,s){const a=C.stats,o=[{text:Vs()+"  ("+(t>=60?T("unit.h",{n:(Math.round(t/6)/10).toLocaleString(document.documentElement.lang)}):T("unit.min",{n:t}))+")"}],l=Math.round((a.money-i.money)*100)/100;l&&o.push({text:T("val.money").padEnd(11)+rr(l),cls:l>0?"plus":"minus"});for(const c of jc){if(c==="money"||c==="strain"&&!Ls())continue;const d=a[c]-i[c];if(Math.abs(d)>=.5){const h=c==="strain"?d<0:d>0;o.push({text:T("val."+c).padEnd(11)+sr(d)+"  → "+Math.round(a[c]),cls:h?"plus":"minus"})}}for(const[c,d]of Object.entries(a.rep)){const h=d-i.rep[c];h&&o.push({text:T("rep."+c).padEnd(18)+sr(h),cls:h>0?"plus":"minus"})}for(const c of Mr){const d=C.skills[c],h=r[c];(d.lvl!==h.lvl||d.xp!==h.xp)&&o.push({text:T("skill."+c)+": "+T("sheet.level",{n:d.lvl})+" ("+d.xp+"/"+$s(d.lvl)+" XP)",cls:"plus"})}for(const c of s.lines||[])o.push(c);s.lotto===!0?o.push({text:T("note.lottoWin"),cls:"plus"}):s.lotto===!1&&o.push({text:T("note.lottoLose")}),this.ui.note(T("note.title")+": "+e,o)}collapse(){const e=Ut.collapse;Ee.emit("hud:toast",{key:"toast.collapse",stamp:!0}),this.performAction("nap",{force:!0,minutes:e.minutes,sleep:!0,regen:e.regen,noEffects:!0,extra:{mood:e.mood,strain:e.strain},title:T("note.collapse")})}openPause(){this.overlay="pause",this.setPhone(!1);const e=()=>{this.ui.clearModal(),this.overlay=null};this.ui.panel(T("pause.title"),[{label:()=>T("pause.resume"),action:e},{label:()=>T("pause.sheet"),action:()=>this.openSheet()},{label:()=>T("pause.save"),action:()=>{V_(),this.ui.feedback.textContent=T("toast.saved"),this.ui.menu.refresh()}},{label:()=>T("pause.load"),enabled:()=>qa(),action:()=>{Kc()&&this.startPlay()}},{label:()=>T("title.lang",{lang:T("lang.name")}),action:()=>{Vc(),this.ui.root.querySelector(".panel h2").textContent=T("pause.title")}},{label:()=>T("pause.render",{v:T("render."+Ft.render)}),action:()=>{Hc("render"),this.ui.menu.refresh()}},{label:()=>T("pause.shadows",{v:T("shadows."+Ft.shadows)}),action:()=>{Hc("shadows"),this.ui.menu.refresh()}},{label:()=>T("pause.toTitle"),action:()=>this.showTitle()}],{onCancel:e,kind:"pause"})}openSheet(){this.overlay="sheet",this.setPhone(!1),this.ui.clearModal(),this.ui.modal="sheet";const e=C.character,t=C.stats,i=Rr(),r=(d,h,f="div",g)=>{const p=document.createElement(f);return d&&(p.className=d),g!=null&&(p.textContent=g),h.appendChild(p),p};r("dim",this.ui.layer);const s=r("sheet",this.ui.layer);r("",s,"h2",T("sheet.title")+": "+e.name),r("az",s,"div",T("sheet.az")+" · "+Vs());const a=r("cols",s),o=r("col",a),l=r("col",a);r("",o,"h3",T("sheet.values"));const c=d=>"█".repeat(Math.round(d/10))+"░".repeat(10-Math.round(d/10))+" "+String(Math.round(d)).padStart(3);r("row",o,"div",T("val.money").padEnd(13)+rr(t.money).replace("+",""));for(const d of["energy","mood","satiety","strain","partner","kids"])r("row",o,"div",T("val."+d).padEnd(13)+(d==="strain"&&!Ls()?"??? "+T("sheet.strainHidden"):c(t[d])));r("",o,"h3",T("sheet.rep"));for(const[d,h]of Object.entries(t.rep))r("row",o,"div",T("rep."+d).padEnd(19)+(h>0?"+":"")+Math.round(h));r("",l,"h3",T("sheet.skills"));for(const d of Mr){const h=C.skills[d];r("row",l,"div",T("skill."+d).padEnd(22)+String(h.lvl).padStart(2)+"  "+h.xp+"/"+$s(h.lvl)+" XP")}r("",l,"h3",T("sheet.perks"));for(const d of e.perks){const h=r("perk",l);r("",h,"b",T("perk."+d+".name")),r("b",h,"div","+ "+T("perk."+d+".bonus")),r("m",h,"div","− "+T("perk."+d+".malus"))}i.dislikes.length&&r("row",l,"div",T("sheet.dislikes")+": "+i.dislikes.map(d=>T("music."+d)).join(", ")),r("foot",s,"div",T("sheet.close"))}openChoice(e){this.overlay="menu";const t=()=>{this.ui.clearModal(),this.overlay=null},i=e.options.map((r,s)=>({label:()=>s+1+". "+T(r.labelKey)+(r.current?" "+T("menu.current"):""),enabled:()=>!r.current,action:()=>{t(),e.onSelect(r.value)}}));i.push({label:()=>T("menu.cancel"),action:t}),this.ui.panel(T(e.titleKey),i,{onCancel:t,numbers:!0,dim:!1,kind:"menu"})}openDesk(e){this.setPhone(!1),this.ui.clearModal(),this.overlay="desk",this.ui.modal="desk",this.desk=B0(this.ui.layer,{onClose:()=>this.closeDesk(),sticky:()=>this.sticky()}),e&&this.desk.openTab(e)}closeDesk(){this.desk&&(this.desk.destroy(),this.desk=null),this.ui.clearModal(),this.overlay=null}sticky(){const e=(this.calEntries?this.calEntries():[]).slice(0,3);return T("desk.sticky")+`
`+e.map(t=>"• "+ft(t.key,t.params)).join(`
`)}setPhone(e){e?this.phone.show():this.phone.open&&this.phone.hide(),this.phoneOpen=e}runQueue(){if(!this.uiQueue.length||this.mode!=="play"||this.overlay||this.busy||this.phoneOpen)return;const e=this.uiQueue.shift();e.type==="dialog"&&this.startDialog?this.startDialog(e.id,e.opts||{}):e.type==="fn"&&e.fn(this)}handlePresses(e){const t=[];for(const i of e){if(this.mode==="title"){this.ui.menu&&this.ui.menu.handle(i);continue}if(this.mode==="create"){this.creation&&this.creation.handle(i);continue}if(this.overlay==="desk"){this.desk?this.desk.handle(i):(this.ui.clearModal(),this.overlay=null);continue}if(this.overlay&&this.overlayHandlers&&this.overlayHandlers[this.overlay]){this.overlayHandlers[this.overlay](i);continue}if(this.phoneOpen&&!this.overlay){if(i==="PadStart"){this.setPhone(!1),this.openPause();continue}this.phone.handle(i),this.phone.open||(this.phoneOpen=!1);continue}if(this.overlay==="sheet"){["KeyC","Tab","Escape","PadB","PadStart","KeyE","Enter","PadA"].includes(i)&&(this.ui.clearModal(),this.overlay=null);continue}if(this.overlay){if(i==="KeyP"&&this.overlay==="pause"){this.ui.clearModal(),this.overlay=null;continue}this.ui.menu&&this.ui.menu.handle(i);continue}if(i==="Escape"||i==="KeyP"||i==="PadStart"){this.openPause();continue}if(i==="KeyH"){this.setPhone(!0);continue}if(i==="KeyC"||i==="Tab"){this.openSheet();continue}t.push(i)}return t}updateHud(){const e=C.stats,t=C.character;if(this.ui.setWho(t?t.name:""),this.ui.setClock(Vs()),this.ui.setMoney(e.money),C.phone){const i=Ko();this.ui.setBadge((i.mail?"✉ "+i.mail+"  ":"")+(i.msg?"☰ "+i.msg+"  ":"")+(C.bank&&C.bank.debts.length?"⚠ "+T("hud.debts",{n:C.bank.debts.length}):""))}this.ui.setBars([{label:T("val.energy"),value:e.energy},{label:T("val.mood"),value:e.mood},{label:T("val.satiety"),value:e.satiety},{label:T("val.strain"),value:Ls()?e.strain:null,low:!0}])}loop(e){const t=Math.min(.05,(e-this.last)/1e3);this.last=e,li.poll();const i=this.handlePresses(li.takePresses());if(this.mode==="create"){const s=this.preview;s.t+=t,s.fig&&(s.fig.group.rotation.y=Math.sin(s.t*.6)*.9-1.2,na(s.fig,s.t*.6,!0)),this.renderer.render(s.scene,this.prevCam),this.frames++,requestAnimationFrame(a=>this.loop(a));return}const r=this.level;if(this.mode==="play")!(this.overlay==="pause"||this.overlay==="desk"||this.overlay==="sheet"||this.frozenOverlays&&this.frozenOverlays.includes(this.overlay))&&!this.busy&&(Wc(t*1e3),r.update(t,i,this.overlay==="menu"||this.phoneOpen||!!this.overlay),Yc(t*tt.MINUTES_PER_SECOND,{running:!!r.running,outdoors:r.outdoors,place:this.place()}),C.stats.energy<=0&&this.collapse()),this.updateHud(),this.updateCamera(t),this.runQueue();else{this.titleT+=t;const s=r.focus,a=this.titleT*.08;this.camLook.set(s.x,8,s.y),this.camPos.set(s.x+Math.sin(a)*560,460,s.y+Math.cos(a)*560),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook)}r.visuals(this.camLook),this.ui.drawRain(t),this.renderer.render(r.scene,this.camera),this.frames++,requestAnimationFrame(s=>this.loop(s))}camWant(){const e=this.level.camTarget(),t=this.level.cam;return{look:new L(e.x,8,e.y),pos:new L(e.x,t.up*e.back,e.y+t.back*e.back+10)}}snapCamera(){const e=this.camWant();this.camLook.copy(e.look),this.camPos.copy(e.pos),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook)}updateCamera(e){const t=this.camWant(),i=Math.min(1,e*4);this.camLook.lerp(t.look,i),this.camPos.lerp(t.pos,i),this.camera.position.copy(this.camPos),this.camera.lookAt(this.camLook)}}const gt=new Oy(document.getElementById("view"));window.__akte={game:gt,state:C,settings:Ft,get frames(){return gt.frames},get mode(){return gt.mode},get overlay(){return gt.overlay},get busy(){return gt.busy},get level(){return gt.level.outdoors?"world":"interior"},get player(){const n=gt.level.pl;return{x:n.x,y:n.y}},get car(){const n=gt.world.car;return{x:n.x,y:n.y,angle:n.angle,speed:n.speed}},get prompt(){return gt.level.promptKey??null},get creation(){const n=gt.creation;return n?{page:n.page,draft:n.draft}:null},get stats(){return C.stats},get skills(){return C.skills},get character(){return C.character},get lastAction(){return gt.lastAction||null},setStat(n,e){C.stats[n]=e},script:S0,economy:ex,get phoneOpen(){return gt.phoneOpen},get phoneScreen(){return gt.phone.open?gt.phone.screen:null},get deskTab(){return gt.desk?gt.desk.tab:null},newGame(n={}){const e=yl();Object.assign(e,n),oa(),vl(e),Zd(),gt.ui.clearModal(),gt.startPlay()},passTime(n,e=!1){gt.passTime(n,{sleep:e})},goto(n,e=0,t,i){C.mode="interior",C.interior={id:n,buildingId:n,floor:e,arrive:"D",pos:t!=null?{x:t,y:i}:null,returnDoor:{x:1664,y:1120}},gt.startPlay()},setHour(n){const e=Math.floor(C.clock.minutes/1440);C.clock.minutes=e*1440+n*60},teleport(n,e){const t=gt.level.pl;t.x=n,t.y=e,gt.snapCamera()},placeCar(n,e,t=0){const i=gt.world.car;i.x=n,i.y=e,i.angle=t,i.vx=0,i.vy=0}};
