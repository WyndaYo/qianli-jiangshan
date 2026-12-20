(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sa="172",Ii={ROTATE:0,DOLLY:1,PAN:2},Pi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hh=0,za=1,uh=2,rc=1,ac=2,xn=3,kn=0,ze=1,pe=2,En=0,Ui=1,ho=2,Ba=3,ka=4,dh=5,Qn=100,fh=101,ph=102,mh=103,gh=104,_h=200,vh=201,xh=202,Mh=203,fr=204,pr=205,yh=206,Sh=207,wh=208,Eh=209,bh=210,Th=211,Ah=212,Ch=213,Rh=214,mr=0,gr=1,_r=2,Bi=3,vr=4,xr=5,Mr=6,yr=7,lc=0,Ph=1,Dh=2,Bn=0,cc=1,hc=2,uc=3,oa=4,Lh=5,dc=6,fc=7,pc=300,ki=301,Hi=302,Sr=303,wr=304,yo=306,fs=1e3,Sn=1001,Er=1002,Ze=1003,Ih=1004,ys=1005,Qe=1006,Ao=1007,ni=1008,Cn=1009,mc=1010,gc=1011,ps=1012,ra=1013,ii=1014,un=1015,bn=1016,aa=1017,la=1018,Vi=1020,_c=35902,vc=1021,xc=1022,tn=1023,Mc=1024,yc=1025,Ni=1026,Gi=1027,ca=1028,ha=1029,Sc=1030,ua=1031,da=1033,so=33776,oo=33777,ro=33778,ao=33779,br=35840,Tr=35841,Ar=35842,Cr=35843,Rr=36196,Pr=37492,Dr=37496,Lr=37808,Ir=37809,Ur=37810,Nr=37811,Fr=37812,Or=37813,zr=37814,Br=37815,kr=37816,Hr=37817,Vr=37818,Gr=37819,Wr=37820,Xr=37821,lo=36492,Yr=36494,qr=36495,wc=36283,Zr=36284,jr=36285,$r=36286,Uh=3200,Nh=3201,Ec=0,Fh=1,yn="",Le="srgb",Wi="srgb-linear",uo="linear",ie="srgb",hi=7680,Ha=519,Oh=512,zh=513,Bh=514,bc=515,kh=516,Hh=517,Vh=518,Gh=519,Kr=35044,Va="300 es",wn=2e3,fo=2001;class ri{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Ga=1234567;const cs=Math.PI/180,ms=180/Math.PI;function Tn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function zt(i,t,e){return Math.max(t,Math.min(e,i))}function fa(i,t){return(i%t+t)%t}function Wh(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Xh(i,t,e){return i!==t?(e-i)/(t-i):0}function hs(i,t,e){return(1-e)*i+e*t}function Yh(i,t,e,n){return hs(i,t,1-Math.exp(-e*n))}function qh(i,t=1){return t-Math.abs(fa(i,t*2)-t)}function Zh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function jh(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function $h(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Kh(i,t){return i+Math.random()*(t-i)}function Jh(i){return i*(.5-Math.random())}function Qh(i){i!==void 0&&(Ga=i);let t=Ga+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function tu(i){return i*cs}function eu(i){return i*ms}function nu(i){return(i&i-1)===0&&i!==0}function iu(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function su(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ou(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),l=r(e/2),c=o((t+n)/2),u=r((t+n)/2),h=o((t-n)/2),m=r((t-n)/2),d=o((n-t)/2),g=r((n-t)/2);switch(s){case"XYX":i.set(a*u,l*h,l*m,a*c);break;case"YZY":i.set(l*m,a*u,l*h,a*c);break;case"ZXZ":i.set(l*h,l*m,a*u,a*c);break;case"XZX":i.set(a*u,l*g,l*d,a*c);break;case"YXY":i.set(l*d,a*u,l*g,a*c);break;case"ZYZ":i.set(l*g,l*d,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function se(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Jr={DEG2RAD:cs,RAD2DEG:ms,generateUUID:Tn,clamp:zt,euclideanModulo:fa,mapLinear:Wh,inverseLerp:Xh,lerp:hs,damp:Yh,pingpong:qh,smoothstep:Zh,smootherstep:jh,randInt:$h,randFloat:Kh,randFloatSpread:Jh,seededRandom:Qh,degToRad:tu,radToDeg:eu,isPowerOfTwo:nu,ceilPowerOfTwo:iu,floorPowerOfTwo:su,setQuaternionFromProperEuler:ou,normalize:se,denormalize:cn};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class kt{constructor(t,e,n,s,o,r,a,l,c){kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c)}set(t,e,n,s,o,r,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=o,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],m=n[2],d=n[5],g=n[8],_=s[0],f=s[3],p=s[6],S=s[1],y=s[4],v=s[7],C=s[2],T=s[5],R=s[8];return o[0]=r*_+a*S+l*C,o[3]=r*f+a*y+l*T,o[6]=r*p+a*v+l*R,o[1]=c*_+u*S+h*C,o[4]=c*f+u*y+h*T,o[7]=c*p+u*v+h*R,o[2]=m*_+d*S+g*C,o[5]=m*f+d*y+g*T,o[8]=m*p+d*v+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*r*u-e*a*c-n*o*u+n*a*l+s*o*c-s*r*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*r-a*c,m=a*l-u*o,d=c*o-r*l,g=e*h+n*m+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=h*_,t[1]=(s*c-u*n)*_,t[2]=(a*n-s*r)*_,t[3]=m*_,t[4]=(u*e-s*l)*_,t[5]=(s*o-a*e)*_,t[6]=d*_,t[7]=(n*l-c*e)*_,t[8]=(r*e-n*o)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const l=Math.cos(o),c=Math.sin(o);return this.set(n*l,n*c,-n*(l*r+c*a)+r+t,-s*c,s*l,-s*(-c*r+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Co.makeScale(t,e)),this}rotate(t){return this.premultiply(Co.makeRotation(-t)),this}translate(t,e){return this.premultiply(Co.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Co=new kt;function Tc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function po(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ru(){const i=po("canvas");return i.style.display="block",i}const Wa={};function Ri(i){i in Wa||(Wa[i]=!0,console.warn(i))}function au(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function lu(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function cu(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Xa=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ya=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hu(){const i={enabled:!0,workingColorSpace:Wi,spaces:{},convert:function(s,o,r){return this.enabled===!1||o===r||!o||!r||(this.spaces[o].transfer===ie&&(s.r=An(s.r),s.g=An(s.g),s.b=An(s.b)),this.spaces[o].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[o].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ie&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b))),s},fromWorkingColorSpace:function(s,o){return this.convert(s,this.workingColorSpace,o)},toWorkingColorSpace:function(s,o){return this.convert(s,o,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===yn?uo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,o=this.workingColorSpace){return s.fromArray(this.spaces[o].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,o,r){return s.copy(this.spaces[o].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Wi]:{primaries:t,whitePoint:n,transfer:uo,toXYZ:Xa,fromXYZ:Ya,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:n,transfer:ie,toXYZ:Xa,fromXYZ:Ya,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),i}const jt=hu();function An(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ui;class uu{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ui===void 0&&(ui=po("canvas")),ui.width=t.width,ui.height=t.height;const n=ui.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ui}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=po("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=An(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(An(e[n]/255)*255):e[n]=An(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let du=0;class Ac{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=Tn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Ro(s[r].image)):o.push(Ro(s[r]))}else o=Ro(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Ro(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uu.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fu=0;class Ie extends ri{constructor(t=Ie.DEFAULT_IMAGE,e=Ie.DEFAULT_MAPPING,n=Sn,s=Sn,o=Qe,r=ni,a=tn,l=Cn,c=Ie.DEFAULT_ANISOTROPY,u=yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fu++}),this.uuid=Tn(),this.name="",this.source=new Ac(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==pc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fs:t.x=t.x-Math.floor(t.x);break;case Sn:t.x=t.x<0?0:1;break;case Er:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fs:t.y=t.y-Math.floor(t.y);break;case Sn:t.y=t.y<0?0:1;break;case Er:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=pc;Ie.DEFAULT_ANISOTROPY=1;class ee{constructor(t=0,e=0,n=0,s=1){ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const l=t.elements,c=l[0],u=l[4],h=l[8],m=l[1],d=l[5],g=l[9],_=l[2],f=l[6],p=l[10];if(Math.abs(u-m)<.01&&Math.abs(h-_)<.01&&Math.abs(g-f)<.01){if(Math.abs(u+m)<.1&&Math.abs(h+_)<.1&&Math.abs(g+f)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,v=(d+1)/2,C=(p+1)/2,T=(u+m)/4,R=(h+_)/4,w=(g+f)/4;return y>v&&y>C?y<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(y),s=T/n,o=R/n):v>C?v<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(v),n=T/s,o=w/s):C<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(C),n=R/o,s=w/o),this.set(n,s,o,e),this}let S=Math.sqrt((f-g)*(f-g)+(h-_)*(h-_)+(m-u)*(m-u));return Math.abs(S)<.001&&(S=1),this.x=(f-g)/S,this.y=(h-_)/S,this.z=(m-u)/S,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this.w=zt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this.w=zt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pu extends ri{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ee(0,0,t,e),this.scissorTest=!1,this.viewport=new ee(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Ie(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const e=Object.assign({},t.texture.image);return this.texture.source=new Ac(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class en extends pu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Cc extends Ie{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class mu extends Ie{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class si{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let l=n[s+0],c=n[s+1],u=n[s+2],h=n[s+3];const m=o[r+0],d=o[r+1],g=o[r+2],_=o[r+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=m,t[e+1]=d,t[e+2]=g,t[e+3]=_;return}if(h!==_||l!==m||c!==d||u!==g){let f=1-a;const p=l*m+c*d+u*g+h*_,S=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const C=Math.sqrt(y),T=Math.atan2(C,p*S);f=Math.sin(f*T)/C,a=Math.sin(a*T)/C}const v=a*S;if(l=l*f+m*v,c=c*f+d*v,u=u*f+g*v,h=h*f+_*v,f===1-a){const C=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=C,c*=C,u*=C,h*=C}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],l=n[s+1],c=n[s+2],u=n[s+3],h=o[r],m=o[r+1],d=o[r+2],g=o[r+3];return t[e]=a*g+u*h+l*d-c*m,t[e+1]=l*g+u*m+c*h-a*d,t[e+2]=c*g+u*d+a*m-l*h,t[e+3]=u*g-a*h-l*m-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(s/2),h=a(o/2),m=l(n/2),d=l(s/2),g=l(o/2);switch(r){case"XYZ":this._x=m*u*h+c*d*g,this._y=c*d*h-m*u*g,this._z=c*u*g+m*d*h,this._w=c*u*h-m*d*g;break;case"YXZ":this._x=m*u*h+c*d*g,this._y=c*d*h-m*u*g,this._z=c*u*g-m*d*h,this._w=c*u*h+m*d*g;break;case"ZXY":this._x=m*u*h-c*d*g,this._y=c*d*h+m*u*g,this._z=c*u*g+m*d*h,this._w=c*u*h-m*d*g;break;case"ZYX":this._x=m*u*h-c*d*g,this._y=c*d*h+m*u*g,this._z=c*u*g-m*d*h,this._w=c*u*h+m*d*g;break;case"YZX":this._x=m*u*h+c*d*g,this._y=c*d*h+m*u*g,this._z=c*u*g-m*d*h,this._w=c*u*h-m*d*g;break;case"XZY":this._x=m*u*h-c*d*g,this._y=c*d*h-m*u*g,this._z=c*u*g+m*d*h,this._w=c*u*h+m*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],m=n+a+h;if(m>0){const d=.5/Math.sqrt(m+1);this._w=.25/d,this._x=(u-l)*d,this._y=(o-c)*d,this._z=(r-s)*d}else if(n>a&&n>h){const d=2*Math.sqrt(1+n-a-h);this._w=(u-l)/d,this._x=.25*d,this._y=(s+r)/d,this._z=(o+c)/d}else if(a>h){const d=2*Math.sqrt(1+a-n-h);this._w=(o-c)/d,this._x=(s+r)/d,this._y=.25*d,this._z=(l+u)/d}else{const d=2*Math.sqrt(1+h-n-a);this._w=(r-s)/d,this._x=(o+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(zt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+r*a+s*c-o*l,this._y=s*u+r*l+o*a-n*c,this._z=o*u+r*c+n*l-s*a,this._w=r*u-n*a-s*l-o*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const d=1-e;return this._w=d*r+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*o+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,m=Math.sin(e*u)/c;return this._w=r*h+this._w*m,this._x=n*h+this._x*m,this._y=s*h+this._y*m,this._z=o*h+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class E{constructor(t=0,e=0,n=0){E.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(qa.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(qa.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,l=t.w,c=2*(r*s-a*n),u=2*(a*e-o*s),h=2*(o*n-r*e);return this.x=e+l*c+r*h-a*u,this.y=n+l*u+a*c-o*h,this.z=s+l*h+o*u-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=zt(this.x,t.x,e.x),this.y=zt(this.y,t.y,e.y),this.z=zt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=zt(this.x,t,e),this.y=zt(this.y,t,e),this.z=zt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(zt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,l=e.z;return this.x=s*l-o*a,this.y=o*r-n*l,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Po.copy(this).projectOnVector(t),this.sub(Po)}reflect(t){return this.sub(Po.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(zt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Po=new E,qa=new si;class ai{constructor(t=new E(1/0,1/0,1/0),e=new E(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(on.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(on.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=on.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,on):on.fromBufferAttribute(o,r),on.applyMatrix4(t.matrixWorld),this.expandByPoint(on);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ss.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ss.copy(n.boundingBox)),Ss.applyMatrix4(t.matrixWorld),this.union(Ss)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,on),on.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($i),ws.subVectors(this.max,$i),di.subVectors(t.a,$i),fi.subVectors(t.b,$i),pi.subVectors(t.c,$i),Dn.subVectors(fi,di),Ln.subVectors(pi,fi),Xn.subVectors(di,pi);let e=[0,-Dn.z,Dn.y,0,-Ln.z,Ln.y,0,-Xn.z,Xn.y,Dn.z,0,-Dn.x,Ln.z,0,-Ln.x,Xn.z,0,-Xn.x,-Dn.y,Dn.x,0,-Ln.y,Ln.x,0,-Xn.y,Xn.x,0];return!Do(e,di,fi,pi,ws)||(e=[1,0,0,0,1,0,0,0,1],!Do(e,di,fi,pi,ws))?!1:(Es.crossVectors(Dn,Ln),e=[Es.x,Es.y,Es.z],Do(e,di,fi,pi,ws))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,on).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(on).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const pn=[new E,new E,new E,new E,new E,new E,new E,new E],on=new E,Ss=new ai,di=new E,fi=new E,pi=new E,Dn=new E,Ln=new E,Xn=new E,$i=new E,ws=new E,Es=new E,Yn=new E;function Do(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Yn.fromArray(i,o);const a=s.x*Math.abs(Yn.x)+s.y*Math.abs(Yn.y)+s.z*Math.abs(Yn.z),l=t.dot(Yn),c=e.dot(Yn),u=n.dot(Yn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const gu=new ai,Ki=new E,Lo=new E;class li{constructor(t=new E,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):gu.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ki.subVectors(t,this.center);const e=Ki.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ki,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ki.copy(t.center).add(Lo)),this.expandByPoint(Ki.copy(t.center).sub(Lo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const mn=new E,Io=new E,bs=new E,In=new E,Uo=new E,Ts=new E,No=new E;class So{constructor(t=new E,e=new E(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,mn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=mn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(mn.copy(this.origin).addScaledVector(this.direction,e),mn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Io.copy(t).add(e).multiplyScalar(.5),bs.copy(e).sub(t).normalize(),In.copy(this.origin).sub(Io);const o=t.distanceTo(e)*.5,r=-this.direction.dot(bs),a=In.dot(this.direction),l=-In.dot(bs),c=In.lengthSq(),u=Math.abs(1-r*r);let h,m,d,g;if(u>0)if(h=r*l-a,m=r*a-l,g=o*u,h>=0)if(m>=-g)if(m<=g){const _=1/u;h*=_,m*=_,d=h*(h+r*m+2*a)+m*(r*h+m+2*l)+c}else m=o,h=Math.max(0,-(r*m+a)),d=-h*h+m*(m+2*l)+c;else m=-o,h=Math.max(0,-(r*m+a)),d=-h*h+m*(m+2*l)+c;else m<=-g?(h=Math.max(0,-(-r*o+a)),m=h>0?-o:Math.min(Math.max(-o,-l),o),d=-h*h+m*(m+2*l)+c):m<=g?(h=0,m=Math.min(Math.max(-o,-l),o),d=m*(m+2*l)+c):(h=Math.max(0,-(r*o+a)),m=h>0?o:Math.min(Math.max(-o,-l),o),d=-h*h+m*(m+2*l)+c);else m=r>0?-o:o,h=Math.max(0,-(r*m+a)),d=-h*h+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Io).addScaledVector(bs,m),d}intersectSphere(t,e){mn.subVectors(t.center,this.origin);const n=mn.dot(this.direction),s=mn.dot(mn)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,l=n+r;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,s=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,s=(t.min.x-m.x)*c),u>=0?(o=(t.min.y-m.y)*u,r=(t.max.y-m.y)*u):(o=(t.max.y-m.y)*u,r=(t.min.y-m.y)*u),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-m.z)*h,l=(t.max.z-m.z)*h):(a=(t.max.z-m.z)*h,l=(t.min.z-m.z)*h),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,mn)!==null}intersectTriangle(t,e,n,s,o){Uo.subVectors(e,t),Ts.subVectors(n,t),No.crossVectors(Uo,Ts);let r=this.direction.dot(No),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;In.subVectors(this.origin,t);const l=a*this.direction.dot(Ts.crossVectors(In,Ts));if(l<0)return null;const c=a*this.direction.dot(Uo.cross(In));if(c<0||l+c>r)return null;const u=-a*In.dot(No);return u<0?null:this.at(u/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Kt{constructor(t,e,n,s,o,r,a,l,c,u,h,m,d,g,_,f){Kt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,l,c,u,h,m,d,g,_,f)}set(t,e,n,s,o,r,a,l,c,u,h,m,d,g,_,f){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=o,p[5]=r,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=m,p[3]=d,p[7]=g,p[11]=_,p[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/mi.setFromMatrixColumn(t,0).length(),o=1/mi.setFromMatrixColumn(t,1).length(),r=1/mi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const m=r*u,d=r*h,g=a*u,_=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=m-_*c,e[9]=-a*l,e[2]=_-m*c,e[6]=g+d*c,e[10]=r*l}else if(t.order==="YXZ"){const m=l*u,d=l*h,g=c*u,_=c*h;e[0]=m+_*a,e[4]=g*a-d,e[8]=r*c,e[1]=r*h,e[5]=r*u,e[9]=-a,e[2]=d*a-g,e[6]=_+m*a,e[10]=r*l}else if(t.order==="ZXY"){const m=l*u,d=l*h,g=c*u,_=c*h;e[0]=m-_*a,e[4]=-r*h,e[8]=g+d*a,e[1]=d+g*a,e[5]=r*u,e[9]=_-m*a,e[2]=-r*c,e[6]=a,e[10]=r*l}else if(t.order==="ZYX"){const m=r*u,d=r*h,g=a*u,_=a*h;e[0]=l*u,e[4]=g*c-d,e[8]=m*c+_,e[1]=l*h,e[5]=_*c+m,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=r*l}else if(t.order==="YZX"){const m=r*l,d=r*c,g=a*l,_=a*c;e[0]=l*u,e[4]=_-m*h,e[8]=g*h+d,e[1]=h,e[5]=r*u,e[9]=-a*u,e[2]=-c*u,e[6]=d*h+g,e[10]=m-_*h}else if(t.order==="XZY"){const m=r*l,d=r*c,g=a*l,_=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=m*h+_,e[5]=r*u,e[9]=d*h-g,e[2]=g*h-d,e[6]=a*u,e[10]=_*h+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_u,t,vu)}lookAt(t,e,n){const s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),Un.crossVectors(n,Ye),Un.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),Un.crossVectors(n,Ye)),Un.normalize(),As.crossVectors(Ye,Un),s[0]=Un.x,s[4]=As.x,s[8]=Ye.x,s[1]=Un.y,s[5]=As.y,s[9]=Ye.y,s[2]=Un.z,s[6]=As.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],m=n[9],d=n[13],g=n[2],_=n[6],f=n[10],p=n[14],S=n[3],y=n[7],v=n[11],C=n[15],T=s[0],R=s[4],w=s[8],M=s[12],x=s[1],P=s[5],U=s[9],I=s[13],B=s[2],N=s[6],z=s[10],H=s[14],D=s[3],G=s[7],j=s[11],nt=s[15];return o[0]=r*T+a*x+l*B+c*D,o[4]=r*R+a*P+l*N+c*G,o[8]=r*w+a*U+l*z+c*j,o[12]=r*M+a*I+l*H+c*nt,o[1]=u*T+h*x+m*B+d*D,o[5]=u*R+h*P+m*N+d*G,o[9]=u*w+h*U+m*z+d*j,o[13]=u*M+h*I+m*H+d*nt,o[2]=g*T+_*x+f*B+p*D,o[6]=g*R+_*P+f*N+p*G,o[10]=g*w+_*U+f*z+p*j,o[14]=g*M+_*I+f*H+p*nt,o[3]=S*T+y*x+v*B+C*D,o[7]=S*R+y*P+v*N+C*G,o[11]=S*w+y*U+v*z+C*j,o[15]=S*M+y*I+v*H+C*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],m=t[10],d=t[14],g=t[3],_=t[7],f=t[11],p=t[15];return g*(+o*l*h-s*c*h-o*a*m+n*c*m+s*a*d-n*l*d)+_*(+e*l*d-e*c*m+o*r*m-s*r*d+s*c*u-o*l*u)+f*(+e*c*h-e*a*d-o*r*h+n*r*d+o*a*u-n*c*u)+p*(-s*a*u-e*l*h+e*a*m+s*r*h-n*r*m+n*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],m=t[10],d=t[11],g=t[12],_=t[13],f=t[14],p=t[15],S=h*f*c-_*m*c+_*l*d-a*f*d-h*l*p+a*m*p,y=g*m*c-u*f*c-g*l*d+r*f*d+u*l*p-r*m*p,v=u*_*c-g*h*c+g*a*d-r*_*d-u*a*p+r*h*p,C=g*h*l-u*_*l-g*a*m+r*_*m+u*a*f-r*h*f,T=e*S+n*y+s*v+o*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/T;return t[0]=S*R,t[1]=(_*m*o-h*f*o-_*s*d+n*f*d+h*s*p-n*m*p)*R,t[2]=(a*f*o-_*l*o+_*s*c-n*f*c-a*s*p+n*l*p)*R,t[3]=(h*l*o-a*m*o-h*s*c+n*m*c+a*s*d-n*l*d)*R,t[4]=y*R,t[5]=(u*f*o-g*m*o+g*s*d-e*f*d-u*s*p+e*m*p)*R,t[6]=(g*l*o-r*f*o-g*s*c+e*f*c+r*s*p-e*l*p)*R,t[7]=(r*m*o-u*l*o+u*s*c-e*m*c-r*s*d+e*l*d)*R,t[8]=v*R,t[9]=(g*h*o-u*_*o-g*n*d+e*_*d+u*n*p-e*h*p)*R,t[10]=(r*_*o-g*a*o+g*n*c-e*_*c-r*n*p+e*a*p)*R,t[11]=(u*a*o-r*h*o-u*n*c+e*h*c+r*n*d-e*a*d)*R,t[12]=C*R,t[13]=(u*_*s-g*h*s+g*n*m-e*_*m-u*n*f+e*h*f)*R,t[14]=(g*a*s-r*_*s-g*n*l+e*_*l+r*n*f-e*a*f)*R,t[15]=(r*h*s-u*a*s+u*n*l-e*h*l-r*n*m+e*a*m)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,l=t.z,c=o*r,u=o*a;return this.set(c*r+n,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+n,u*l-s*r,0,c*l-s*a,u*l+s*r,o*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,l=e._w,c=o+o,u=r+r,h=a+a,m=o*c,d=o*u,g=o*h,_=r*u,f=r*h,p=a*h,S=l*c,y=l*u,v=l*h,C=n.x,T=n.y,R=n.z;return s[0]=(1-(_+p))*C,s[1]=(d+v)*C,s[2]=(g-y)*C,s[3]=0,s[4]=(d-v)*T,s[5]=(1-(m+p))*T,s[6]=(f+S)*T,s[7]=0,s[8]=(g+y)*R,s[9]=(f-S)*R,s[10]=(1-(m+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=mi.set(s[0],s[1],s[2]).length();const r=mi.set(s[4],s[5],s[6]).length(),a=mi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],rn.copy(this);const c=1/o,u=1/r,h=1/a;return rn.elements[0]*=c,rn.elements[1]*=c,rn.elements[2]*=c,rn.elements[4]*=u,rn.elements[5]*=u,rn.elements[6]*=u,rn.elements[8]*=h,rn.elements[9]*=h,rn.elements[10]*=h,e.setFromRotationMatrix(rn),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=wn){const l=this.elements,c=2*o/(e-t),u=2*o/(n-s),h=(e+t)/(e-t),m=(n+s)/(n-s);let d,g;if(a===wn)d=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===fo)d=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=m,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=wn){const l=this.elements,c=1/(e-t),u=1/(n-s),h=1/(r-o),m=(e+t)*c,d=(n+s)*u;let g,_;if(a===wn)g=(r+o)*h,_=-2*h;else if(a===fo)g=o*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-m,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const mi=new E,rn=new Kt,_u=new E(0,0,0),vu=new E(1,1,1),Un=new E,As=new E,Ye=new E,Za=new Kt,ja=new si;class dn{constructor(t=0,e=0,n=0,s=dn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],m=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(zt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-zt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(zt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-zt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(m,d),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(zt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-zt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Za.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Za,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ja.setFromEuler(this),this.setFromQuaternion(ja,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}dn.DEFAULT_ORDER="XYZ";class Rc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let xu=0;const $a=new E,gi=new si,gn=new Kt,Cs=new E,Ji=new E,Mu=new E,yu=new si,Ka=new E(1,0,0),Ja=new E(0,1,0),Qa=new E(0,0,1),tl={type:"added"},Su={type:"removed"},_i={type:"childadded",child:null},Fo={type:"childremoved",child:null};class me extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=Tn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=me.DEFAULT_UP.clone();const t=new E,e=new dn,n=new si,s=new E(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Kt},normalMatrix:{value:new kt}}),this.matrix=new Kt,this.matrixWorld=new Kt,this.matrixAutoUpdate=me.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Rc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.multiply(gi),this}rotateOnWorldAxis(t,e){return gi.setFromAxisAngle(t,e),this.quaternion.premultiply(gi),this}rotateX(t){return this.rotateOnAxis(Ka,t)}rotateY(t){return this.rotateOnAxis(Ja,t)}rotateZ(t){return this.rotateOnAxis(Qa,t)}translateOnAxis(t,e){return $a.copy(t).applyQuaternion(this.quaternion),this.position.add($a.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ka,t)}translateY(t){return this.translateOnAxis(Ja,t)}translateZ(t){return this.translateOnAxis(Qa,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Cs.copy(t):Cs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(Ji,Cs,this.up):gn.lookAt(Cs,Ji,this.up),this.quaternion.setFromRotationMatrix(gn),s&&(gn.extractRotation(s.matrixWorld),gi.setFromRotationMatrix(gn),this.quaternion.premultiply(gi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tl),_i.child=t,this.dispatchEvent(_i),_i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Su),Fo.child=t,this.dispatchEvent(Fo),Fo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tl),_i.child=t,this.dispatchEvent(_i),_i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,t,Mu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,yu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];o(t.shapes,h)}else o(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(t.materials,this.material[l]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(o(t.animations,l))}}if(e){const a=r(t.geometries),l=r(t.materials),c=r(t.textures),u=r(t.images),h=r(t.shapes),m=r(t.skeletons),d=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),m.length>0&&(n.skeletons=m),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}me.DEFAULT_UP=new E(0,1,0);me.DEFAULT_MATRIX_AUTO_UPDATE=!0;me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const an=new E,_n=new E,Oo=new E,vn=new E,vi=new E,xi=new E,el=new E,zo=new E,Bo=new E,ko=new E,Ho=new ee,Vo=new ee,Go=new ee;class Je{constructor(t=new E,e=new E,n=new E){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),an.subVectors(t,e),s.cross(an);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){an.subVectors(s,e),_n.subVectors(n,e),Oo.subVectors(t,e);const r=an.dot(an),a=an.dot(_n),l=an.dot(Oo),c=_n.dot(_n),u=_n.dot(Oo),h=r*c-a*a;if(h===0)return o.set(0,0,0),null;const m=1/h,d=(c*l-a*u)*m,g=(r*u-a*l)*m;return o.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(t,e,n,s,o,r,a,l){return this.getBarycoord(t,e,n,s,vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,vn.x),l.addScaledVector(r,vn.y),l.addScaledVector(a,vn.z),l)}static getInterpolatedAttribute(t,e,n,s,o,r){return Ho.setScalar(0),Vo.setScalar(0),Go.setScalar(0),Ho.fromBufferAttribute(t,e),Vo.fromBufferAttribute(t,n),Go.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Ho,o.x),r.addScaledVector(Vo,o.y),r.addScaledVector(Go,o.z),r}static isFrontFacing(t,e,n,s){return an.subVectors(n,e),_n.subVectors(t,e),an.cross(_n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return an.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),an.cross(_n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Je.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Je.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Je.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Je.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Je.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;vi.subVectors(s,n),xi.subVectors(o,n),zo.subVectors(t,n);const l=vi.dot(zo),c=xi.dot(zo);if(l<=0&&c<=0)return e.copy(n);Bo.subVectors(t,s);const u=vi.dot(Bo),h=xi.dot(Bo);if(u>=0&&h<=u)return e.copy(s);const m=l*h-u*c;if(m<=0&&l>=0&&u<=0)return r=l/(l-u),e.copy(n).addScaledVector(vi,r);ko.subVectors(t,o);const d=vi.dot(ko),g=xi.dot(ko);if(g>=0&&d<=g)return e.copy(o);const _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(xi,a);const f=u*g-d*h;if(f<=0&&h-u>=0&&d-g>=0)return el.subVectors(o,s),a=(h-u)/(h-u+(d-g)),e.copy(s).addScaledVector(el,a);const p=1/(f+_+m);return r=_*p,a=m*p,e.copy(n).addScaledVector(vi,r).addScaledVector(xi,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Pc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},Rs={h:0,s:0,l:0};function Wo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ot{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Le){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=jt.workingColorSpace){if(t=fa(t,1),e=zt(e,0,1),n=zt(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Wo(r,o,t+1/3),this.g=Wo(r,o,t),this.b=Wo(r,o,t-1/3)}return jt.toWorkingColorSpace(this,s),this}setStyle(t,e=Le){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Le){const n=Pc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=An(t.r),this.g=An(t.g),this.b=An(t.b),this}copyLinearToSRGB(t){return this.r=Fi(t.r),this.g=Fi(t.g),this.b=Fi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Le){return jt.fromWorkingColorSpace(Pe.copy(this),t),Math.round(zt(Pe.r*255,0,255))*65536+Math.round(zt(Pe.g*255,0,255))*256+Math.round(zt(Pe.b*255,0,255))}getHexString(t=Le){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=jt.workingColorSpace){jt.fromWorkingColorSpace(Pe.copy(this),e);const n=Pe.r,s=Pe.g,o=Pe.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let l,c;const u=(a+r)/2;if(a===r)l=0,c=0;else{const h=r-a;switch(c=u<=.5?h/(r+a):h/(2-r-a),r){case n:l=(s-o)/h+(s<o?6:0);break;case s:l=(o-n)/h+2;break;case o:l=(n-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=jt.workingColorSpace){return jt.fromWorkingColorSpace(Pe.copy(this),e),t.r=Pe.r,t.g=Pe.g,t.b=Pe.b,t}getStyle(t=Le){jt.fromWorkingColorSpace(Pe.copy(this),t);const e=Pe.r,n=Pe.g,s=Pe.b;return t!==Le?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Nn),this.setHSL(Nn.h+t,Nn.s+e,Nn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Nn),t.getHSL(Rs);const n=hs(Nn.h,Rs.h,e),s=hs(Nn.s,Rs.s,e),o=hs(Nn.l,Rs.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pe=new ot;ot.NAMES=Pc;let wu=0;class Vn extends ri{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=Tn(),this.name="",this.type="Material",this.blending=Ui,this.side=kn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fr,this.blendDst=pr,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ot(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ha,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hi,this.stencilZFail=hi,this.stencilZPass=hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ui&&(n.blending=this.blending),this.side!==kn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fr&&(n.blendSrc=this.blendSrc),this.blendDst!==pr&&(n.blendDst=this.blendDst),this.blendEquation!==Qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ha&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const l=o[a];delete l.metadata,r.push(l)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class wo extends Vn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _e=new E,Ps=new ht;class Ue{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Kr,this.updateRanges=[],this.gpuType=un,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ps.fromBufferAttribute(this,e),Ps.applyMatrix3(t),this.setXY(e,Ps.x,Ps.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=cn(e,this.array)),e}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=cn(e,this.array)),e}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=cn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=cn(e,this.array)),e}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array),o=se(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Kr&&(t.usage=this.usage),t}}class Dc extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Lc extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Yt extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Eu=0;const Ke=new Kt,Xo=new me,Mi=new E,qe=new ai,Qi=new ai,be=new E;class he extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=Tn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tc(t)?Lc:Dc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new kt().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ke.makeRotationFromQuaternion(t),this.applyMatrix4(Ke),this}rotateX(t){return Ke.makeRotationX(t),this.applyMatrix4(Ke),this}rotateY(t){return Ke.makeRotationY(t),this.applyMatrix4(Ke),this}rotateZ(t){return Ke.makeRotationZ(t),this.applyMatrix4(Ke),this}translate(t,e,n){return Ke.makeTranslation(t,e,n),this.applyMatrix4(Ke),this}scale(t,e,n){return Ke.makeScale(t,e,n),this.applyMatrix4(Ke),this}lookAt(t){return Xo.lookAt(t),Xo.updateMatrix(),this.applyMatrix4(Xo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mi).negate(),this.translate(Mi.x,Mi.y,Mi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,o=t.length;s<o;s++){const r=t[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Yt(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const o=t[s];e.setXYZ(s,o.x,o.y,o.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new E(-1/0,-1/0,-1/0),new E(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];qe.setFromBufferAttribute(o),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,qe.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,qe.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint(qe.min),this.boundingBox.expandByPoint(qe.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new li);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new E,1/0);return}if(t){const n=this.boundingSphere.center;if(qe.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Qi.setFromBufferAttribute(a),this.morphTargetsRelative?(be.addVectors(qe.min,Qi.min),qe.expandByPoint(be),be.addVectors(qe.max,Qi.max),qe.expandByPoint(be)):(qe.expandByPoint(Qi.min),qe.expandByPoint(Qi.max))}qe.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)be.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(be));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)be.fromBufferAttribute(a,c),l&&(Mi.fromBufferAttribute(t,c),be.add(Mi)),s=Math.max(s,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],l=[];for(let w=0;w<n.count;w++)a[w]=new E,l[w]=new E;const c=new E,u=new E,h=new E,m=new ht,d=new ht,g=new ht,_=new E,f=new E;function p(w,M,x){c.fromBufferAttribute(n,w),u.fromBufferAttribute(n,M),h.fromBufferAttribute(n,x),m.fromBufferAttribute(o,w),d.fromBufferAttribute(o,M),g.fromBufferAttribute(o,x),u.sub(c),h.sub(c),d.sub(m),g.sub(m);const P=1/(d.x*g.y-g.x*d.y);isFinite(P)&&(_.copy(u).multiplyScalar(g.y).addScaledVector(h,-d.y).multiplyScalar(P),f.copy(h).multiplyScalar(d.x).addScaledVector(u,-g.x).multiplyScalar(P),a[w].add(_),a[M].add(_),a[x].add(_),l[w].add(f),l[M].add(f),l[x].add(f))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let w=0,M=S.length;w<M;++w){const x=S[w],P=x.start,U=x.count;for(let I=P,B=P+U;I<B;I+=3)p(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const y=new E,v=new E,C=new E,T=new E;function R(w){C.fromBufferAttribute(s,w),T.copy(C);const M=a[w];y.copy(M),y.sub(C.multiplyScalar(C.dot(M))).normalize(),v.crossVectors(T,M);const P=v.dot(l[w])<0?-1:1;r.setXYZW(w,y.x,y.y,y.z,P)}for(let w=0,M=S.length;w<M;++w){const x=S[w],P=x.start,U=x.count;for(let I=P,B=P+U;I<B;I+=3)R(t.getX(I+0)),R(t.getX(I+1)),R(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,d=n.count;m<d;m++)n.setXYZ(m,0,0,0);const s=new E,o=new E,r=new E,a=new E,l=new E,c=new E,u=new E,h=new E;if(t)for(let m=0,d=t.count;m<d;m+=3){const g=t.getX(m+0),_=t.getX(m+1),f=t.getX(m+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,_),r.fromBufferAttribute(e,f),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,f),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(f,c.x,c.y,c.z)}else for(let m=0,d=e.count;m<d;m+=3)s.fromBufferAttribute(e,m+0),o.fromBufferAttribute(e,m+1),r.fromBufferAttribute(e,m+2),u.subVectors(r,o),h.subVectors(s,o),u.cross(h),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,m=new c.constructor(l.length*u);let d=0,g=0;for(let _=0,f=l.length;_<f;_++){a.isInterleavedBufferAttribute?d=l[_]*a.data.stride+a.offset:d=l[_]*u;for(let p=0;p<u;p++)m[g++]=c[d++]}return new Ue(m,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new he,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let u=0,h=c.length;u<h;u++){const m=c[u],d=t(m,n);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,l=r.length;a<l;a++){const c=r[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,m=c.length;h<m;h++){const d=c[h];u.push(d.toJSON(t.data))}u.length>0&&(s[l]=u,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const o=t.morphAttributes;for(const c in o){const u=[],h=o[c];for(let m=0,d=h.length;m<d;m++)u.push(h[m].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,u=r.length;c<u;c++){const h=r[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nl=new Kt,qn=new So,Ds=new li,il=new E,Ls=new E,Is=new E,Us=new E,Yo=new E,Ns=new E,sl=new E,Fs=new E;class q extends me{constructor(t=new he,e=new wo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){Ns.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const u=a[l],h=o[l];u!==0&&(Yo.fromBufferAttribute(h,t),r?Ns.addScaledVector(Yo,u):Ns.addScaledVector(Yo.sub(e),u))}e.add(Ns)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ds.copy(n.boundingSphere),Ds.applyMatrix4(o),qn.copy(t.ray).recast(t.near),!(Ds.containsPoint(qn.origin)===!1&&(qn.intersectSphere(Ds,il)===null||qn.origin.distanceToSquared(il)>(t.far-t.near)**2))&&(nl.copy(o).invert(),qn.copy(t.ray).applyMatrix4(nl),!(n.boundingBox!==null&&qn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qn)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,u=o.attributes.uv1,h=o.attributes.normal,m=o.groups,d=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,_=m.length;g<_;g++){const f=m[g],p=r[f.materialIndex],S=Math.max(f.start,d.start),y=Math.min(a.count,Math.min(f.start+f.count,d.start+d.count));for(let v=S,C=y;v<C;v+=3){const T=a.getX(v),R=a.getX(v+1),w=a.getX(v+2);s=Os(this,p,t,n,c,u,h,T,R,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(a.count,d.start+d.count);for(let f=g,p=_;f<p;f+=3){const S=a.getX(f),y=a.getX(f+1),v=a.getX(f+2);s=Os(this,r,t,n,c,u,h,S,y,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,_=m.length;g<_;g++){const f=m[g],p=r[f.materialIndex],S=Math.max(f.start,d.start),y=Math.min(l.count,Math.min(f.start+f.count,d.start+d.count));for(let v=S,C=y;v<C;v+=3){const T=v,R=v+1,w=v+2;s=Os(this,p,t,n,c,u,h,T,R,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let f=g,p=_;f<p;f+=3){const S=f,y=f+1,v=f+2;s=Os(this,r,t,n,c,u,h,S,y,v),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}}function bu(i,t,e,n,s,o,r,a){let l;if(t.side===ze?l=n.intersectTriangle(r,o,s,!0,a):l=n.intersectTriangle(s,o,r,t.side===kn,a),l===null)return null;Fs.copy(a),Fs.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Fs);return c<e.near||c>e.far?null:{distance:c,point:Fs.clone(),object:i}}function Os(i,t,e,n,s,o,r,a,l,c){i.getVertexPosition(a,Ls),i.getVertexPosition(l,Is),i.getVertexPosition(c,Us);const u=bu(i,t,e,n,Ls,Is,Us,sl);if(u){const h=new E;Je.getBarycoord(sl,Ls,Is,Us,h),s&&(u.uv=Je.getInterpolatedAttribute(s,a,l,c,h,new ht)),o&&(u.uv1=Je.getInterpolatedAttribute(o,a,l,c,h,new ht)),r&&(u.normal=Je.getInterpolatedAttribute(r,a,l,c,h,new E),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const m={a,b:l,c,normal:new E,materialIndex:0};Je.getNormal(Ls,Is,Us,m.normal),u.face=m,u.barycoord=h}return u}class St extends he{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const l=[],c=[],u=[],h=[];let m=0,d=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(l),this.setAttribute("position",new Yt(c,3)),this.setAttribute("normal",new Yt(u,3)),this.setAttribute("uv",new Yt(h,2));function g(_,f,p,S,y,v,C,T,R,w,M){const x=v/R,P=C/w,U=v/2,I=C/2,B=T/2,N=R+1,z=w+1;let H=0,D=0;const G=new E;for(let j=0;j<z;j++){const nt=j*P-I;for(let dt=0;dt<N;dt++){const xt=dt*x-U;G[_]=xt*S,G[f]=nt*y,G[p]=B,c.push(G.x,G.y,G.z),G[_]=0,G[f]=0,G[p]=T>0?1:-1,u.push(G.x,G.y,G.z),h.push(dt/R),h.push(1-j/w),H+=1}}for(let j=0;j<w;j++)for(let nt=0;nt<R;nt++){const dt=m+nt+N*j,xt=m+nt+N*(j+1),O=m+(nt+1)+N*(j+1),k=m+(nt+1)+N*j;l.push(dt,xt,k),l.push(xt,O,k),D+=6}a.addGroup(d,D,M),d+=D,m+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new St(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Xi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Oe(i){const t={};for(let e=0;e<i.length;e++){const n=Xi(i[e]);for(const s in n)t[s]=n[s]}return t}function Tu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ic(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}const gs={clone:Xi,merge:Oe};var Au=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ye extends Vn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Au,this.fragmentShader=Cu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xi(t.uniforms),this.uniformsGroups=Tu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Uc extends me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Kt,this.projectionMatrix=new Kt,this.projectionMatrixInverse=new Kt,this.coordinateSystem=wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Fn=new E,ol=new ht,rl=new ht;class Ve extends Uc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=ms*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(cs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ms*2*Math.atan(Math.tan(cs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Fn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z),Fn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fn.x,Fn.y).multiplyScalar(-t/Fn.z)}getViewSize(t,e){return this.getViewBounds(t,ol,rl),e.subVectors(rl,ol)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(cs*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;o+=r.offsetX*s/l,e-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const yi=-90,Si=1;class Ru extends me{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ve(yi,Si,t,e);s.layers=this.layers,this.add(s);const o=new Ve(yi,Si,t,e);o.layers=this.layers,this.add(o);const r=new Ve(yi,Si,t,e);r.layers=this.layers,this.add(r);const a=new Ve(yi,Si,t,e);a.layers=this.layers,this.add(a);const l=new Ve(yi,Si,t,e);l.layers=this.layers,this.add(l);const c=new Ve(yi,Si,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,l]=e;for(const c of e)this.remove(c);if(t===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,l,c,u]=this.children,h=t.getRenderTarget(),m=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,u),t.setRenderTarget(h,m,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Nc extends Ie{constructor(t,e,n,s,o,r,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:ki,super(t,e,n,s,o,r,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Pu extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Nc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Qe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new St(5,5,5),o=new ye({name:"CubemapFromEquirect",uniforms:Xi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:En});o.uniforms.tEquirect.value=e;const r=new q(s,o),a=e.minFilter;return e.minFilter===ni&&(e.minFilter=Qe),new Ru(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}class pa{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ot(t),this.density=e}clone(){return new pa(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Fc extends me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Du{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Kr,this.updateRanges=[],this.version=0,this.uuid=Tn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Tn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Fe=new E;class mo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=cn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=cn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=cn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=cn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=cn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),s=se(s,this.array),o=se(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new Ue(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new mo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ma extends Vn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let wi;const ts=new E,Ei=new E,bi=new E,Ti=new ht,es=new ht,Oc=new Kt,zs=new E,ns=new E,Bs=new E,al=new ht,qo=new ht,ll=new ht;class zc extends me{constructor(t=new ma){if(super(),this.isSprite=!0,this.type="Sprite",wi===void 0){wi=new he;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Du(e,5);wi.setIndex([0,1,2,0,2,3]),wi.setAttribute("position",new mo(n,3,0,!1)),wi.setAttribute("uv",new mo(n,2,3,!1))}this.geometry=wi,this.material=t,this.center=new ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ei.setFromMatrixScale(this.matrixWorld),Oc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),bi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ei.multiplyScalar(-bi.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;ks(zs.set(-.5,-.5,0),bi,r,Ei,s,o),ks(ns.set(.5,-.5,0),bi,r,Ei,s,o),ks(Bs.set(.5,.5,0),bi,r,Ei,s,o),al.set(0,0),qo.set(1,0),ll.set(1,1);let a=t.ray.intersectTriangle(zs,ns,Bs,!1,ts);if(a===null&&(ks(ns.set(-.5,.5,0),bi,r,Ei,s,o),qo.set(0,1),a=t.ray.intersectTriangle(zs,Bs,ns,!1,ts),a===null))return;const l=t.ray.origin.distanceTo(ts);l<t.near||l>t.far||e.push({distance:l,point:ts.clone(),uv:Je.getInterpolation(ts,zs,ns,Bs,al,qo,ll,new ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ks(i,t,e,n,s,o){Ti.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(es.x=o*Ti.x-s*Ti.y,es.y=s*Ti.x+o*Ti.y):es.copy(Ti),i.copy(t),i.x+=es.x,i.y+=es.y,i.applyMatrix4(Oc)}class Lu extends Ie{constructor(t=null,e=1,n=1,s,o,r,a,l,c=Ze,u=Ze,h,m){super(null,r,a,l,c,u,s,o,h,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class cl extends Ue{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ai=new Kt,hl=new Kt,Hs=[],ul=new ai,Iu=new Kt,is=new q,ss=new li;class Vs extends q{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new cl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Iu)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ai),ul.copy(t.boundingBox).applyMatrix4(Ai),this.boundingBox.union(ul)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new li),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ai),ss.copy(t.boundingSphere).applyMatrix4(Ai),this.boundingSphere.union(ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(is.geometry=this.geometry,is.material=this.material,is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ss.copy(this.boundingSphere),ss.applyMatrix4(n),t.ray.intersectsSphere(ss)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Ai),hl.multiplyMatrices(n,Ai),is.matrixWorld=hl,is.raycast(t,Hs);for(let r=0,a=Hs.length;r<a;r++){const l=Hs[r];l.instanceId=o,l.object=this,e.push(l)}Hs.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new cl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Lu(new Float32Array(s*this.count),s,this.count,ca,un));const o=this.morphTexture.source.data.data;let r=0;for(let c=0;c<n.length;c++)r+=n[c];const a=this.geometry.morphTargetsRelative?1:1-r,l=s*t;o[l]=a,o.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Zo=new E,Uu=new E,Nu=new kt;class Mn{constructor(t=new E(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Zo.subVectors(n,e).cross(Uu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Zo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Nu.getNormalMatrix(t),s=this.coplanarPoint(Zo).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zn=new li,Gs=new E;class ga{constructor(t=new Mn,e=new Mn,n=new Mn,s=new Mn,o=new Mn,r=new Mn){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=wn){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],m=s[7],d=s[8],g=s[9],_=s[10],f=s[11],p=s[12],S=s[13],y=s[14],v=s[15];if(n[0].setComponents(l-o,m-c,f-d,v-p).normalize(),n[1].setComponents(l+o,m+c,f+d,v+p).normalize(),n[2].setComponents(l+r,m+u,f+g,v+S).normalize(),n[3].setComponents(l-r,m-u,f-g,v-S).normalize(),n[4].setComponents(l-a,m-h,f-_,v-y).normalize(),e===wn)n[5].setComponents(l+a,m+h,f+_,v+y).normalize();else if(e===fo)n[5].setComponents(a,h,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(t){return Zn.center.set(0,0,0),Zn.radius=.7071067811865476,Zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Gs.x=s.normal.x>0?t.max.x:t.min.x,Gs.y=s.normal.y>0?t.max.y:t.min.y,Gs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Gs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class _a extends Vn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const go=new E,_o=new E,dl=new Kt,os=new So,Ws=new li,jo=new E,fl=new E;class Fu extends me{constructor(t=new he,e=new _a){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,o=e.count;s<o;s++)go.fromBufferAttribute(e,s-1),_o.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=go.distanceTo(_o);t.setAttribute("lineDistance",new Yt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Line.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ws.copy(n.boundingSphere),Ws.applyMatrix4(s),Ws.radius+=o,t.ray.intersectsSphere(Ws)===!1)return;dl.copy(s).invert(),os.copy(t.ray).applyMatrix4(dl);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,m=n.attributes.position;if(u!==null){const d=Math.max(0,r.start),g=Math.min(u.count,r.start+r.count);for(let _=d,f=g-1;_<f;_+=c){const p=u.getX(_),S=u.getX(_+1),y=Xs(this,t,os,l,p,S);y&&e.push(y)}if(this.isLineLoop){const _=u.getX(g-1),f=u.getX(d),p=Xs(this,t,os,l,_,f);p&&e.push(p)}}else{const d=Math.max(0,r.start),g=Math.min(m.count,r.start+r.count);for(let _=d,f=g-1;_<f;_+=c){const p=Xs(this,t,os,l,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=Xs(this,t,os,l,g-1,d);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function Xs(i,t,e,n,s,o){const r=i.geometry.attributes.position;if(go.fromBufferAttribute(r,s),_o.fromBufferAttribute(r,o),e.distanceSqToSegment(go,_o,jo,fl)>n)return;jo.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(jo);if(!(l<t.near||l>t.far))return{distance:l,point:fl.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const pl=new E,ml=new E;class Bc extends Fu{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,o=e.count;s<o;s+=2)pl.fromBufferAttribute(e,s),ml.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+pl.distanceTo(ml);t.setAttribute("lineDistance",new Yt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class kc extends Vn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const gl=new Kt,Qr=new So,Ys=new li,qs=new E;class Ou extends me{constructor(t=new he,e=new kc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,o=t.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ys.copy(n.boundingSphere),Ys.applyMatrix4(s),Ys.radius+=o,t.ray.intersectsSphere(Ys)===!1)return;gl.copy(s).invert(),Qr.copy(t.ray).applyMatrix4(gl);const a=o/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const m=Math.max(0,r.start),d=Math.min(c.count,r.start+r.count);for(let g=m,_=d;g<_;g++){const f=c.getX(g);qs.fromBufferAttribute(h,f),_l(qs,f,l,s,t,e,this)}}else{const m=Math.max(0,r.start),d=Math.min(h.count,r.start+r.count);for(let g=m,_=d;g<_;g++)qs.fromBufferAttribute(h,g),_l(qs,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}}function _l(i,t,e,n,s,o,r){const a=Qr.distanceSqToPoint(i);if(a<e){const l=new E;Qr.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;o.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class qt extends me{constructor(){super(),this.isGroup=!0,this.type="Group"}}class ta extends Ie{constructor(t,e,n,s,o,r,a,l,c){super(t,e,n,s,o,r,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hc extends Ie{constructor(t,e,n,s,o,r,a,l,c,u=Ni){if(u!==Ni&&u!==Gi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ni&&(n=ii),n===void 0&&u===Gi&&(n=Vi),super(null,s,o,r,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ze,this.minFilter=l!==void 0?l:Ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Pn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,l=o-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-r,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===r)return s/(o-1);const u=n[s],m=n[s+1]-u,d=(r-u)/m;return(s+d)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),l=e||(r.isVector2?new ht:new E);return l.copy(a).sub(r).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new E,s=[],o=[],r=[],a=new E,l=new Kt;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new E)}o[0]=new E,r[0]=new E;let c=Number.MAX_VALUE;const u=Math.abs(s[0].x),h=Math.abs(s[0].y),m=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),m<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let d=1;d<=t;d++){if(o[d]=o[d-1].clone(),r[d]=r[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(zt(s[d-1].dot(s[d]),-1,1));o[d].applyMatrix4(l.makeRotationAxis(a,g))}r[d].crossVectors(s[d],o[d])}if(e===!0){let d=Math.acos(zt(o[0].dot(o[t]),-1,1));d/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(d=-d);for(let g=1;g<=t;g++)o[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Vc extends Pn{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ht){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),m=l-this.aX,d=c-this.aY;l=m*u-d*h+this.aX,c=m*h+d*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class zu extends Vc{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function va(){let i=0,t=0,e=0,n=0;function s(o,r,a,l){i=o,t=a,e=-3*o+3*r-2*a-l,n=2*o-2*r+a+l}return{initCatmullRom:function(o,r,a,l,c){s(r,a,c*(a-o),c*(l-r))},initNonuniformCatmullRom:function(o,r,a,l,c,u,h){let m=(r-o)/c-(a-o)/(c+u)+(a-r)/u,d=(a-r)/u-(l-r)/(u+h)+(l-a)/h;m*=u,d*=u,s(r,a,m,d)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Zs=new E,$o=new va,Ko=new va,Jo=new va;class Ge extends Pn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new E){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),l=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:l===0&&a===o-1&&(a=o-2,l=1);let c,u;this.closed||a>0?c=s[(a-1)%o]:(Zs.subVectors(s[0],s[1]).add(s[0]),c=Zs);const h=s[a%o],m=s[(a+1)%o];if(this.closed||a+2<o?u=s[(a+2)%o]:(Zs.subVectors(s[o-1],s[o-2]).add(s[o-1]),u=Zs),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(m),d),f=Math.pow(m.distanceToSquared(u),d);_<1e-4&&(_=1),g<1e-4&&(g=_),f<1e-4&&(f=_),$o.initNonuniformCatmullRom(c.x,h.x,m.x,u.x,g,_,f),Ko.initNonuniformCatmullRom(c.y,h.y,m.y,u.y,g,_,f),Jo.initNonuniformCatmullRom(c.z,h.z,m.z,u.z,g,_,f)}else this.curveType==="catmullrom"&&($o.initCatmullRom(c.x,h.x,m.x,u.x,this.tension),Ko.initCatmullRom(c.y,h.y,m.y,u.y,this.tension),Jo.initCatmullRom(c.z,h.z,m.z,u.z,this.tension));return n.set($o.calc(l),Ko.calc(l),Jo.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new E().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function vl(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+o+r)*l+(-3*e+3*n-2*o-r)*a+o*i+e}function Bu(i,t){const e=1-i;return e*e*t}function ku(i,t){return 2*(1-i)*i*t}function Hu(i,t){return i*i*t}function us(i,t,e,n){return Bu(i,t)+ku(i,e)+Hu(i,n)}function Vu(i,t){const e=1-i;return e*e*e*t}function Gu(i,t){const e=1-i;return 3*e*e*i*t}function Wu(i,t){return 3*(1-i)*i*i*t}function Xu(i,t){return i*i*i*t}function ds(i,t,e,n,s){return Vu(i,t)+Gu(i,e)+Wu(i,n)+Xu(i,s)}class Yu extends Pn{constructor(t=new ht,e=new ht,n=new ht,s=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ht){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ds(t,s.x,o.x,r.x,a.x),ds(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class qu extends Pn{constructor(t=new E,e=new E,n=new E,s=new E){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new E){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ds(t,s.x,o.x,r.x,a.x),ds(t,s.y,o.y,r.y,a.y),ds(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zu extends Pn{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Gc extends Pn{constructor(t=new E,e=new E){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new E){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new E){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ju extends Pn{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(us(t,s.x,o.x,r.x),us(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xa extends Pn{constructor(t=new E,e=new E,n=new E){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new E){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(us(t,s.x,o.x,r.x),us(t,s.y,o.y,r.y),us(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $u extends Pn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,l=s[r===0?r:r-1],c=s[r],u=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(vl(a,l.x,c.x,u.x,h.x),vl(a,l.y,c.y,u.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ht().fromArray(s))}return this}}var Ku=Object.freeze({__proto__:null,ArcCurve:zu,CatmullRomCurve3:Ge,CubicBezierCurve:Yu,CubicBezierCurve3:qu,EllipseCurve:Vc,LineCurve:Zu,LineCurve3:Gc,QuadraticBezierCurve:ju,QuadraticBezierCurve3:xa,SplineCurve:$u});class vo extends he{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=zt(s,0,Math.PI*2);const o=[],r=[],a=[],l=[],c=[],u=1/e,h=new E,m=new ht,d=new E,g=new E,_=new E;let f=0,p=0;for(let S=0;S<=t.length-1;S++)switch(S){case 0:f=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-f,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:f=t[S+1].x-t[S].x,p=t[S+1].y-t[S].y,d.x=p*1,d.y=-f,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let S=0;S<=e;S++){const y=n+S*u*s,v=Math.sin(y),C=Math.cos(y);for(let T=0;T<=t.length-1;T++){h.x=t[T].x*v,h.y=t[T].y,h.z=t[T].x*C,r.push(h.x,h.y,h.z),m.x=S/e,m.y=T/(t.length-1),a.push(m.x,m.y);const R=l[3*T+0]*v,w=l[3*T+1],M=l[3*T+0]*C;c.push(R,w,M)}}for(let S=0;S<e;S++)for(let y=0;y<t.length-1;y++){const v=y+S*t.length,C=v,T=v+t.length,R=v+t.length+1,w=v+1;o.push(C,T,w),o.push(R,w,T)}this.setIndex(o),this.setAttribute("position",new Yt(r,3)),this.setAttribute("uv",new Yt(a,2)),this.setAttribute("normal",new Yt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vo(t.points,t.segments,t.phiStart,t.phiLength)}}class Ma extends he{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],l=[],c=new E,u=new ht;r.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,m=3;h<=e;h++,m+=3){const d=n+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),r.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(r[m]/t+1)/2,u.y=(r[m+1]/t+1)/2,l.push(u.x,u.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Yt(r,3)),this.setAttribute("normal",new Yt(a,3)),this.setAttribute("uv",new Yt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ma(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Ut extends he{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),o=Math.floor(o);const u=[],h=[],m=[],d=[];let g=0;const _=[],f=n/2;let p=0;S(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Yt(h,3)),this.setAttribute("normal",new Yt(m,3)),this.setAttribute("uv",new Yt(d,2));function S(){const v=new E,C=new E;let T=0;const R=(e-t)/n;for(let w=0;w<=o;w++){const M=[],x=w/o,P=x*(e-t)+t;for(let U=0;U<=s;U++){const I=U/s,B=I*l+a,N=Math.sin(B),z=Math.cos(B);C.x=P*N,C.y=-x*n+f,C.z=P*z,h.push(C.x,C.y,C.z),v.set(N,R,z).normalize(),m.push(v.x,v.y,v.z),d.push(I,1-x),M.push(g++)}_.push(M)}for(let w=0;w<s;w++)for(let M=0;M<o;M++){const x=_[M][w],P=_[M+1][w],U=_[M+1][w+1],I=_[M][w+1];(t>0||M!==0)&&(u.push(x,P,I),T+=3),(e>0||M!==o-1)&&(u.push(P,U,I),T+=3)}c.addGroup(p,T,0),p+=T}function y(v){const C=g,T=new ht,R=new E;let w=0;const M=v===!0?t:e,x=v===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,f*x,0),m.push(0,x,0),d.push(.5,.5),g++;const P=g;for(let U=0;U<=s;U++){const B=U/s*l+a,N=Math.cos(B),z=Math.sin(B);R.x=M*z,R.y=f*x,R.z=M*N,h.push(R.x,R.y,R.z),m.push(0,x,0),T.x=N*.5+.5,T.y=z*.5*x+.5,d.push(T.x,T.y),g++}for(let U=0;U<s;U++){const I=C+U,B=P+U;v===!0?u.push(B,B+1,I):u.push(B+1,B,I),w+=3}c.addGroup(p,w,v===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ut(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class oi extends Ut{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new oi(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ya extends he{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),c(n),u(),this.setAttribute("position",new Yt(o,3)),this.setAttribute("normal",new Yt(o.slice(),3)),this.setAttribute("uv",new Yt(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){const y=new E,v=new E,C=new E;for(let T=0;T<e.length;T+=3)d(e[T+0],y),d(e[T+1],v),d(e[T+2],C),l(y,v,C,S)}function l(S,y,v,C){const T=C+1,R=[];for(let w=0;w<=T;w++){R[w]=[];const M=S.clone().lerp(v,w/T),x=y.clone().lerp(v,w/T),P=T-w;for(let U=0;U<=P;U++)U===0&&w===T?R[w][U]=M:R[w][U]=M.clone().lerp(x,U/P)}for(let w=0;w<T;w++)for(let M=0;M<2*(T-w)-1;M++){const x=Math.floor(M/2);M%2===0?(m(R[w][x+1]),m(R[w+1][x]),m(R[w][x])):(m(R[w][x+1]),m(R[w+1][x+1]),m(R[w+1][x]))}}function c(S){const y=new E;for(let v=0;v<o.length;v+=3)y.x=o[v+0],y.y=o[v+1],y.z=o[v+2],y.normalize().multiplyScalar(S),o[v+0]=y.x,o[v+1]=y.y,o[v+2]=y.z}function u(){const S=new E;for(let y=0;y<o.length;y+=3){S.x=o[y+0],S.y=o[y+1],S.z=o[y+2];const v=f(S)/2/Math.PI+.5,C=p(S)/Math.PI+.5;r.push(v,1-C)}g(),h()}function h(){for(let S=0;S<r.length;S+=6){const y=r[S+0],v=r[S+2],C=r[S+4],T=Math.max(y,v,C),R=Math.min(y,v,C);T>.9&&R<.1&&(y<.2&&(r[S+0]+=1),v<.2&&(r[S+2]+=1),C<.2&&(r[S+4]+=1))}}function m(S){o.push(S.x,S.y,S.z)}function d(S,y){const v=S*3;y.x=t[v+0],y.y=t[v+1],y.z=t[v+2]}function g(){const S=new E,y=new E,v=new E,C=new E,T=new ht,R=new ht,w=new ht;for(let M=0,x=0;M<o.length;M+=9,x+=6){S.set(o[M+0],o[M+1],o[M+2]),y.set(o[M+3],o[M+4],o[M+5]),v.set(o[M+6],o[M+7],o[M+8]),T.set(r[x+0],r[x+1]),R.set(r[x+2],r[x+3]),w.set(r[x+4],r[x+5]),C.copy(S).add(y).add(v).divideScalar(3);const P=f(C);_(T,x+0,S,P),_(R,x+2,y,P),_(w,x+4,v,P)}}function _(S,y,v,C){C<0&&S.x===1&&(r[y]=S.x-1),v.x===0&&v.z===0&&(r[y]=C/2/Math.PI+.5)}function f(S){return Math.atan2(S.z,-S.x)}function p(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ya(t.vertices,t.indices,t.radius,t.details)}}class Sa extends ya{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Sa(t.radius,t.detail)}}class Te extends he{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,u=l+1,h=t/a,m=e/l,d=[],g=[],_=[],f=[];for(let p=0;p<u;p++){const S=p*m-r;for(let y=0;y<c;y++){const v=y*h-o;g.push(v,-S,0),_.push(0,0,1),f.push(y/a),f.push(1-p/l)}}for(let p=0;p<l;p++)for(let S=0;S<a;S++){const y=S+c*p,v=S+c*(p+1),C=S+1+c*(p+1),T=S+1+c*p;d.push(y,v,T),d.push(v,C,T)}this.setIndex(d),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.width,t.height,t.widthSegments,t.heightSegments)}}class Rn extends he{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(r+a,Math.PI);let c=0;const u=[],h=new E,m=new E,d=[],g=[],_=[],f=[];for(let p=0;p<=n;p++){const S=[],y=p/n;let v=0;p===0&&r===0?v=.5/e:p===n&&l===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){const T=C/e;h.x=-t*Math.cos(s+T*o)*Math.sin(r+y*a),h.y=t*Math.cos(r+y*a),h.z=t*Math.sin(s+T*o)*Math.sin(r+y*a),g.push(h.x,h.y,h.z),m.copy(h).normalize(),_.push(m.x,m.y,m.z),f.push(T+v,1-y),S.push(c++)}u.push(S)}for(let p=0;p<n;p++)for(let S=0;S<e;S++){const y=u[p][S+1],v=u[p][S],C=u[p+1][S],T=u[p+1][S+1];(p!==0||r>0)&&d.push(y,v,T),(p!==n-1||l<Math.PI)&&d.push(v,C,T)}this.setIndex(d),this.setAttribute("position",new Yt(g,3)),this.setAttribute("normal",new Yt(_,3)),this.setAttribute("uv",new Yt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class _s extends he{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],l=[],c=[],u=new E,h=new E,m=new E;for(let d=0;d<=n;d++)for(let g=0;g<=s;g++){const _=g/s*o,f=d/n*Math.PI*2;h.x=(t+e*Math.cos(f))*Math.cos(_),h.y=(t+e*Math.cos(f))*Math.sin(_),h.z=e*Math.sin(f),a.push(h.x,h.y,h.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),m.subVectors(h,u).normalize(),l.push(m.x,m.y,m.z),c.push(g/s),c.push(d/n)}for(let d=1;d<=n;d++)for(let g=1;g<=s;g++){const _=(s+1)*d+g-1,f=(s+1)*(d-1)+g-1,p=(s+1)*(d-1)+g,S=(s+1)*d+g;r.push(_,f,S),r.push(f,p,S)}this.setIndex(r),this.setAttribute("position",new Yt(a,3)),this.setAttribute("normal",new Yt(l,3)),this.setAttribute("uv",new Yt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class We extends he{constructor(t=new xa(new E(-1,-1,0),new E(-1,1,0),new E(1,1,0)),e=64,n=1,s=8,o=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:o};const r=t.computeFrenetFrames(e,o);this.tangents=r.tangents,this.normals=r.normals,this.binormals=r.binormals;const a=new E,l=new E,c=new ht;let u=new E;const h=[],m=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Yt(h,3)),this.setAttribute("normal",new Yt(m,3)),this.setAttribute("uv",new Yt(d,2));function _(){for(let y=0;y<e;y++)f(y);f(o===!1?e:0),S(),p()}function f(y){u=t.getPointAt(y/e,u);const v=r.normals[y],C=r.binormals[y];for(let T=0;T<=s;T++){const R=T/s*Math.PI*2,w=Math.sin(R),M=-Math.cos(R);l.x=M*v.x+w*C.x,l.y=M*v.y+w*C.y,l.z=M*v.z+w*C.z,l.normalize(),m.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,h.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let v=1;v<=s;v++){const C=(s+1)*(y-1)+(v-1),T=(s+1)*y+(v-1),R=(s+1)*y+v,w=(s+1)*(y-1)+v;g.push(C,T,w),g.push(T,R,w)}}function S(){for(let y=0;y<=e;y++)for(let v=0;v<=s;v++)c.x=y/e,c.y=v/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new We(new Ku[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ju extends ye{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class fe extends Vn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ec,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qu extends fe{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ht(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return zt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class td extends Vn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Uh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ed extends Vn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class wa extends me{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class nd extends wa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Qo=new Kt,xl=new E,Ml=new E;class Wc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new Kt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ga,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;xl.setFromMatrixPosition(t.matrixWorld),e.position.copy(xl),Ml.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ml),e.updateMatrixWorld(),Qo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Qo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const yl=new Kt,rs=new E,tr=new E;class id extends Wc{constructor(){super(new Ve(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new ee(2,1,1,1),new ee(0,1,1,1),new ee(3,1,1,1),new ee(1,1,1,1),new ee(3,0,1,1),new ee(1,0,1,1)],this._cubeDirections=[new E(1,0,0),new E(-1,0,0),new E(0,0,1),new E(0,0,-1),new E(0,1,0),new E(0,-1,0)],this._cubeUps=[new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,1,0),new E(0,0,1),new E(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),rs.setFromMatrixPosition(t.matrixWorld),n.position.copy(rs),tr.copy(n.position),tr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(tr),n.updateMatrixWorld(),s.makeTranslation(-rs.x,-rs.y,-rs.z),yl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yl)}}class Ea extends wa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new id}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ba extends Uc{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,r=o+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class sd extends Wc{constructor(){super(new ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Sl extends wa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(me.DEFAULT_UP),this.updateMatrix(),this.target=new me,this.shadow=new sd}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class od extends Ve{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Xc{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=wl(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=wl();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function wl(){return performance.now()}class El{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=zt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(zt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class rd extends ri{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function bl(i,t,e,n){const s=ad(n);switch(e){case vc:return i*t;case Mc:return i*t;case yc:return i*t*2;case ca:return i*t/s.components*s.byteLength;case ha:return i*t/s.components*s.byteLength;case Sc:return i*t*2/s.components*s.byteLength;case ua:return i*t*2/s.components*s.byteLength;case xc:return i*t*3/s.components*s.byteLength;case tn:return i*t*4/s.components*s.byteLength;case da:return i*t*4/s.components*s.byteLength;case so:case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ro:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tr:case Cr:return Math.max(i,16)*Math.max(t,8)/4;case br:case Ar:return Math.max(i,8)*Math.max(t,8)/2;case Rr:case Pr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ir:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ur:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Nr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Fr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Or:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Br:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case kr:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Hr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vr:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Gr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Wr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Xr:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case lo:case Yr:case qr:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wc:case Zr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case jr:case $r:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ad(i){switch(i){case Cn:case mc:return{byteLength:1,components:1};case ps:case gc:case bn:return{byteLength:2,components:1};case aa:case la:return{byteLength:2,components:4};case ii:case ra:case un:return{byteLength:4,components:1};case _c:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sa}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sa);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Yc(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function ld(i){const t=new WeakMap;function e(a,l){const c=a.array,u=a.usage,h=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(i.bindBuffer(c,a),h.length===0)i.bufferSubData(c,0,u);else{h.sort((d,g)=>d.start-g.start);let m=0;for(let d=1;d<h.length;d++){const g=h[m],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++m,h[m]=_)}h.length=m+1;for(let d=0,g=h.length;d<g;d++){const _=h[d];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function r(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:o,update:r}}var cd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hd=`#ifdef USE_ALPHAHASH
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
#endif`,ud=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,fd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,pd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,md=`#ifdef USE_AOMAP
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
#endif`,gd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_d=`#ifdef USE_BATCHING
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
#endif`,vd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Md=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sd=`#ifdef USE_IRIDESCENCE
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
#endif`,wd=`#ifdef USE_BUMPMAP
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
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ld=`#define PI 3.141592653589793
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
} // validated`,Id=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ud=`vec3 transformedNormal = objectNormal;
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
#endif`,Nd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Od=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",kd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Zd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$d=`#ifdef USE_GRADIENTMAP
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
}`,Kd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tf=`uniform bool receiveShadow;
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
#endif`,ef=`#ifdef USE_ENVMAP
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
#endif`,nf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,of=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,af=`PhysicalMaterial material;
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
#endif`,lf=`struct PhysicalMaterial {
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
}`,cf=`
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
#endif`,hf=`#if defined( RE_IndirectDiffuse )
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
#endif`,uf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,df=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ff=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xf=`#if defined( USE_POINTS_UV )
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
#endif`,Mf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ef=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bf=`#ifdef USE_MORPHTARGETS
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
#endif`,Tf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Rf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Lf=`#ifdef USE_NORMALMAP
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
#endif`,If=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Uf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Nf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ff=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Of=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zf=`float getShadowMask() {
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
}`,jf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$f=`#ifdef USE_SKINNING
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
#endif`,Kf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jf=`#ifdef USE_SKINNING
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
#endif`,Qf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ep=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,np=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ip=`#ifdef USE_TRANSMISSION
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
#endif`,sp=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const cp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hp=`uniform sampler2D t2D;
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
}`,up=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mp=`#include <common>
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
}`,gp=`#if DEPTH_PACKING == 3200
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
}`,_p=`#define DISTANCE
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
}`,vp=`#define DISTANCE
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Mp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yp=`uniform float scale;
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
}`,Sp=`uniform vec3 diffuse;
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
}`,wp=`#include <common>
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
}`,Ep=`uniform vec3 diffuse;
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
}`,bp=`#define LAMBERT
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
}`,Tp=`#define LAMBERT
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
}`,Ap=`#define MATCAP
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
}`,Cp=`#define MATCAP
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
}`,Rp=`#define NORMAL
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
}`,Pp=`#define NORMAL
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
}`,Dp=`#define PHONG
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
}`,Lp=`#define PHONG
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
}`,Ip=`#define STANDARD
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
}`,Up=`#define STANDARD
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
}`,Np=`#define TOON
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
}`,Fp=`#define TOON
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
}`,Op=`uniform float size;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Bp=`#include <common>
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
}`,kp=`uniform vec3 color;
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
}`,Hp=`uniform float rotation;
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
}`,Vp=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:cd,alphahash_pars_fragment:hd,alphamap_fragment:ud,alphamap_pars_fragment:dd,alphatest_fragment:fd,alphatest_pars_fragment:pd,aomap_fragment:md,aomap_pars_fragment:gd,batching_pars_vertex:_d,batching_vertex:vd,begin_vertex:xd,beginnormal_vertex:Md,bsdfs:yd,iridescence_fragment:Sd,bumpmap_pars_fragment:wd,clipping_planes_fragment:Ed,clipping_planes_pars_fragment:bd,clipping_planes_pars_vertex:Td,clipping_planes_vertex:Ad,color_fragment:Cd,color_pars_fragment:Rd,color_pars_vertex:Pd,color_vertex:Dd,common:Ld,cube_uv_reflection_fragment:Id,defaultnormal_vertex:Ud,displacementmap_pars_vertex:Nd,displacementmap_vertex:Fd,emissivemap_fragment:Od,emissivemap_pars_fragment:zd,colorspace_fragment:Bd,colorspace_pars_fragment:kd,envmap_fragment:Hd,envmap_common_pars_fragment:Vd,envmap_pars_fragment:Gd,envmap_pars_vertex:Wd,envmap_physical_pars_fragment:ef,envmap_vertex:Xd,fog_vertex:Yd,fog_pars_vertex:qd,fog_fragment:Zd,fog_pars_fragment:jd,gradientmap_pars_fragment:$d,lightmap_pars_fragment:Kd,lights_lambert_fragment:Jd,lights_lambert_pars_fragment:Qd,lights_pars_begin:tf,lights_toon_fragment:nf,lights_toon_pars_fragment:sf,lights_phong_fragment:of,lights_phong_pars_fragment:rf,lights_physical_fragment:af,lights_physical_pars_fragment:lf,lights_fragment_begin:cf,lights_fragment_maps:hf,lights_fragment_end:uf,logdepthbuf_fragment:df,logdepthbuf_pars_fragment:ff,logdepthbuf_pars_vertex:pf,logdepthbuf_vertex:mf,map_fragment:gf,map_pars_fragment:_f,map_particle_fragment:vf,map_particle_pars_fragment:xf,metalnessmap_fragment:Mf,metalnessmap_pars_fragment:yf,morphinstance_vertex:Sf,morphcolor_vertex:wf,morphnormal_vertex:Ef,morphtarget_pars_vertex:bf,morphtarget_vertex:Tf,normal_fragment_begin:Af,normal_fragment_maps:Cf,normal_pars_fragment:Rf,normal_pars_vertex:Pf,normal_vertex:Df,normalmap_pars_fragment:Lf,clearcoat_normal_fragment_begin:If,clearcoat_normal_fragment_maps:Uf,clearcoat_pars_fragment:Nf,iridescence_pars_fragment:Ff,opaque_fragment:Of,packing:zf,premultiplied_alpha_fragment:Bf,project_vertex:kf,dithering_fragment:Hf,dithering_pars_fragment:Vf,roughnessmap_fragment:Gf,roughnessmap_pars_fragment:Wf,shadowmap_pars_fragment:Xf,shadowmap_pars_vertex:Yf,shadowmap_vertex:qf,shadowmask_pars_fragment:Zf,skinbase_vertex:jf,skinning_pars_vertex:$f,skinning_vertex:Kf,skinnormal_vertex:Jf,specularmap_fragment:Qf,specularmap_pars_fragment:tp,tonemapping_fragment:ep,tonemapping_pars_fragment:np,transmission_fragment:ip,transmission_pars_fragment:sp,uv_pars_fragment:op,uv_pars_vertex:rp,uv_vertex:ap,worldpos_vertex:lp,background_vert:cp,background_frag:hp,backgroundCube_vert:up,backgroundCube_frag:dp,cube_vert:fp,cube_frag:pp,depth_vert:mp,depth_frag:gp,distanceRGBA_vert:_p,distanceRGBA_frag:vp,equirect_vert:xp,equirect_frag:Mp,linedashed_vert:yp,linedashed_frag:Sp,meshbasic_vert:wp,meshbasic_frag:Ep,meshlambert_vert:bp,meshlambert_frag:Tp,meshmatcap_vert:Ap,meshmatcap_frag:Cp,meshnormal_vert:Rp,meshnormal_frag:Pp,meshphong_vert:Dp,meshphong_frag:Lp,meshphysical_vert:Ip,meshphysical_frag:Up,meshtoon_vert:Np,meshtoon_frag:Fp,points_vert:Op,points_frag:zp,shadow_vert:Bp,shadow_frag:kp,sprite_vert:Hp,sprite_frag:Vp},mt={common:{diffuse:{value:new ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new ot(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},hn={basic:{uniforms:Oe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Oe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new ot(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Oe([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new ot(0)},specular:{value:new ot(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Oe([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Oe([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new ot(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Oe([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Oe([mt.points,mt.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Oe([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Oe([mt.common,mt.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Oe([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Oe([mt.sprite,mt.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Oe([mt.common,mt.displacementmap,{referencePosition:{value:new E},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Oe([mt.lights,mt.fog,{color:{value:new ot(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};hn.physical={uniforms:Oe([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new ot(0)},specularColor:{value:new ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};const js={r:0,b:0,g:0},jn=new dn,Gp=new Kt;function Wp(i,t,e,n,s,o,r){const a=new ot(0);let l=o===!0?0:1,c,u,h=null,m=0,d=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function _(y){let v=!1;const C=g(y);C===null?p(a,l):C&&C.isColor&&(p(C,1),v=!0);const T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(y,v){const C=g(v);C&&(C.isCubeTexture||C.mapping===yo)?(u===void 0&&(u=new q(new St(1,1,1),new ye({name:"BackgroundCubeMaterial",uniforms:Xi(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,R,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),jn.copy(v.backgroundRotation),jn.x*=-1,jn.y*=-1,jn.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),u.material.uniforms.envMap.value=C,u.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Gp.makeRotationFromEuler(jn)),u.material.toneMapped=jt.getTransfer(C.colorSpace)!==ie,(h!==C||m!==C.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=C,m=C.version,d=i.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new q(new Te(2,2),new ye({name:"BackgroundMaterial",uniforms:Xi(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=jt.getTransfer(C.colorSpace)!==ie,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(h!==C||m!==C.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=C,m=C.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,v){y.getRGB(js,Ic(i)),n.buffers.color.setClear(js.r,js.g,js.b,v,r)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),l=v,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(a,l)},render:_,addToRenderList:f,dispose:S}}function Xp(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null);let o=s,r=!1;function a(x,P,U,I,B){let N=!1;const z=h(I,U,P);o!==z&&(o=z,c(o.object)),N=d(x,I,U,B),N&&g(x,I,U,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(N||r)&&(r=!1,v(x,P,U,I),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(x){return i.bindVertexArray(x)}function u(x){return i.deleteVertexArray(x)}function h(x,P,U){const I=U.wireframe===!0;let B=n[x.id];B===void 0&&(B={},n[x.id]=B);let N=B[P.id];N===void 0&&(N={},B[P.id]=N);let z=N[I];return z===void 0&&(z=m(l()),N[I]=z),z}function m(x){const P=[],U=[],I=[];for(let B=0;B<e;B++)P[B]=0,U[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:U,attributeDivisors:I,object:x,attributes:{},index:null}}function d(x,P,U,I){const B=o.attributes,N=P.attributes;let z=0;const H=U.getAttributes();for(const D in H)if(H[D].location>=0){const j=B[D];let nt=N[D];if(nt===void 0&&(D==="instanceMatrix"&&x.instanceMatrix&&(nt=x.instanceMatrix),D==="instanceColor"&&x.instanceColor&&(nt=x.instanceColor)),j===void 0||j.attribute!==nt||nt&&j.data!==nt.data)return!0;z++}return o.attributesNum!==z||o.index!==I}function g(x,P,U,I){const B={},N=P.attributes;let z=0;const H=U.getAttributes();for(const D in H)if(H[D].location>=0){let j=N[D];j===void 0&&(D==="instanceMatrix"&&x.instanceMatrix&&(j=x.instanceMatrix),D==="instanceColor"&&x.instanceColor&&(j=x.instanceColor));const nt={};nt.attribute=j,j&&j.data&&(nt.data=j.data),B[D]=nt,z++}o.attributes=B,o.attributesNum=z,o.index=I}function _(){const x=o.newAttributes;for(let P=0,U=x.length;P<U;P++)x[P]=0}function f(x){p(x,0)}function p(x,P){const U=o.newAttributes,I=o.enabledAttributes,B=o.attributeDivisors;U[x]=1,I[x]===0&&(i.enableVertexAttribArray(x),I[x]=1),B[x]!==P&&(i.vertexAttribDivisor(x,P),B[x]=P)}function S(){const x=o.newAttributes,P=o.enabledAttributes;for(let U=0,I=P.length;U<I;U++)P[U]!==x[U]&&(i.disableVertexAttribArray(U),P[U]=0)}function y(x,P,U,I,B,N,z){z===!0?i.vertexAttribIPointer(x,P,U,B,N):i.vertexAttribPointer(x,P,U,I,B,N)}function v(x,P,U,I){_();const B=I.attributes,N=U.getAttributes(),z=P.defaultAttributeValues;for(const H in N){const D=N[H];if(D.location>=0){let G=B[H];if(G===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(G=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(G=x.instanceColor)),G!==void 0){const j=G.normalized,nt=G.itemSize,dt=t.get(G);if(dt===void 0)continue;const xt=dt.buffer,O=dt.type,k=dt.bytesPerElement,Q=O===i.INT||O===i.UNSIGNED_INT||G.gpuType===ra;if(G.isInterleavedBufferAttribute){const et=G.data,ft=et.stride,At=G.offset;if(et.isInstancedInterleavedBuffer){for(let Nt=0;Nt<D.locationSize;Nt++)p(D.location+Nt,et.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Nt=0;Nt<D.locationSize;Nt++)f(D.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let Nt=0;Nt<D.locationSize;Nt++)y(D.location+Nt,nt/D.locationSize,O,j,ft*k,(At+nt/D.locationSize*Nt)*k,Q)}else{if(G.isInstancedBufferAttribute){for(let et=0;et<D.locationSize;et++)p(D.location+et,G.meshPerAttribute);x.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let et=0;et<D.locationSize;et++)f(D.location+et);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let et=0;et<D.locationSize;et++)y(D.location+et,nt/D.locationSize,O,j,nt*k,nt/D.locationSize*et*k,Q)}}else if(z!==void 0){const j=z[H];if(j!==void 0)switch(j.length){case 2:i.vertexAttrib2fv(D.location,j);break;case 3:i.vertexAttrib3fv(D.location,j);break;case 4:i.vertexAttrib4fv(D.location,j);break;default:i.vertexAttrib1fv(D.location,j)}}}}S()}function C(){w();for(const x in n){const P=n[x];for(const U in P){const I=P[U];for(const B in I)u(I[B].object),delete I[B];delete P[U]}delete n[x]}}function T(x){if(n[x.id]===void 0)return;const P=n[x.id];for(const U in P){const I=P[U];for(const B in I)u(I[B].object),delete I[B];delete P[U]}delete n[x.id]}function R(x){for(const P in n){const U=n[P];if(U[x.id]===void 0)continue;const I=U[x.id];for(const B in I)u(I[B].object),delete I[B];delete U[x.id]}}function w(){M(),r=!0,o!==s&&(o=s,c(o.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:w,resetDefaultState:M,dispose:C,releaseStatesOfGeometry:T,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:f,disableUnusedAttributes:S}}function Yp(i,t,e){let n;function s(c){n=c}function o(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function r(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function a(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let g=0;g<h;g++)d+=u[g];e.update(d,n,1)}function l(c,u,h,m){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)r(c[g],u[g],m[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,m,0,h);let g=0;for(let _=0;_<h;_++)g+=u[_]*m[_];e.update(g,n,1)}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function qp(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(R){return!(R!==tn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){const w=R===bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==Cn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==un&&!w)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=e.logarithmicDepthBuffer===!0,m=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),S=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:m,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:f,maxAttributes:p,maxVertexUniforms:S,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:C,maxSamples:T}}function Zp(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Mn,a=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,m){const d=h.length!==0||m||n!==0||s;return s=m,n=h.length,d},this.beginShadows=function(){o=!0,u(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,m){e=u(h,m,0)},this.setState=function(h,m,d){const g=h.clippingPlanes,_=h.clipIntersection,f=h.clipShadows,p=i.get(h);if(!s||g===null||g.length===0||o&&!f)o?u(null):c();else{const S=o?0:n,y=S*4;let v=p.clippingState||null;l.value=v,v=u(g,m,y,d);for(let C=0;C!==y;++C)v[C]=e[C];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=S}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,m,d,g){const _=h!==null?h.length:0;let f=null;if(_!==0){if(f=l.value,g!==!0||f===null){const p=d+_*4,S=m.matrixWorldInverse;a.getNormalMatrix(S),(f===null||f.length<p)&&(f=new Float32Array(p));for(let y=0,v=d;y!==_;++y,v+=4)r.copy(h[y]).applyMatrix4(S,a),r.normal.toArray(f,v),f[v+3]=r.constant}l.value=f,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,f}}function jp(i){let t=new WeakMap;function e(r,a){return a===Sr?r.mapping=ki:a===wr&&(r.mapping=Hi),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Sr||a===wr)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Pu(l.height);return c.fromEquirectangularTexture(i,r),t.set(r,c),r.addEventListener("dispose",s),e(c.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}const Di=4,Tl=[.125,.215,.35,.446,.526,.582],ti=20,er=new ba,Al=new ot;let nr=null,ir=0,sr=0,or=!1;const Jn=(1+Math.sqrt(5))/2,Ci=1/Jn,Cl=[new E(-Jn,Ci,0),new E(Jn,Ci,0),new E(-Ci,0,Jn),new E(Ci,0,Jn),new E(0,Jn,-Ci),new E(0,Jn,Ci),new E(-1,1,-1),new E(1,1,-1),new E(-1,1,1),new E(1,1,1)];class ea{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){nr=this._renderer.getRenderTarget(),ir=this._renderer.getActiveCubeFace(),sr=this._renderer.getActiveMipmapLevel(),or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Pl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(nr,ir,sr),this._renderer.xr.enabled=or,t.scissorTest=!1,$s(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ki||t.mapping===Hi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),nr=this._renderer.getRenderTarget(),ir=this._renderer.getActiveCubeFace(),sr=this._renderer.getActiveMipmapLevel(),or=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Qe,minFilter:Qe,generateMipmaps:!1,type:bn,format:tn,colorSpace:Wi,depthBuffer:!1},s=Rl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rl(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$p(o)),this._blurMaterial=Kp(o,t,e)}return s}_compileMaterial(t){const e=new q(this._lodPlanes[0],t);this._renderer.compile(e,er)}_sceneToCubeUV(t,e,n,s){const a=new Ve(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,m=u.toneMapping;u.getClearColor(Al),u.toneMapping=Bn,u.autoClear=!1;const d=new wo({name:"PMREM.Background",side:ze,depthWrite:!1,depthTest:!1}),g=new q(new St,d);let _=!1;const f=t.background;f?f.isColor&&(d.color.copy(f),t.background=null,_=!0):(d.color.copy(Al),_=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):S===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const y=this._cubeSize;$s(s,S*y,p>2?y:0,y,y),u.setRenderTarget(s),_&&u.render(g,a),u.render(t,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=m,u.autoClear=h,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ki||t.mapping===Hi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Pl());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new q(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const l=this._cubeSize;$s(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(r,er)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Cl[(s-o-1)%Cl.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new q(this._lodPlanes[s],c),m=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*d):2*Math.PI/(2*ti-1),_=o/g,f=isFinite(o)?1+Math.floor(u*_):ti;f>ti&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${ti}`);const p=[];let S=0;for(let R=0;R<ti;++R){const w=R/_,M=Math.exp(-w*w/2);p.push(M),R===0?S+=M:R<f&&(S+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/S;m.envMap.value=t.texture,m.samples.value=f,m.weights.value=p,m.latitudinal.value=r==="latitudinal",a&&(m.poleAxis.value=a);const{_lodMax:y}=this;m.dTheta.value=g,m.mipInt.value=y-n;const v=this._sizeLods[s],C=3*v*(s>y-Di?s-y+Di:0),T=4*(this._cubeSize-v);$s(e,C,T,3*v,2*v),l.setRenderTarget(e),l.render(h,er)}}function $p(i){const t=[],e=[],n=[];let s=i;const o=i-Di+1+Tl.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let l=1/a;r>i-Di?l=Tl[r-i+Di-1]:r===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,m=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,g=6,_=3,f=2,p=1,S=new Float32Array(_*g*d),y=new Float32Array(f*g*d),v=new Float32Array(p*g*d);for(let T=0;T<d;T++){const R=T%3*2/3-1,w=T>2?0:-1,M=[R,w,0,R+2/3,w,0,R+2/3,w+1,0,R,w,0,R+2/3,w+1,0,R,w+1,0];S.set(M,_*g*T),y.set(m,f*g*T);const x=[T,T,T,T,T,T];v.set(x,p*g*T)}const C=new he;C.setAttribute("position",new Ue(S,_)),C.setAttribute("uv",new Ue(y,f)),C.setAttribute("faceIndex",new Ue(v,p)),t.push(C),s>Di&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Rl(i,t,e){const n=new en(i,t,e);return n.texture.mapping=yo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function $s(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Kp(i,t,e){const n=new Float32Array(ti),s=new E(0,1,0);return new ye({name:"SphericalGaussianBlur",defines:{n:ti,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ta(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function Pl(){return new ye({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ta(),fragmentShader:`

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
		`,blending:En,depthTest:!1,depthWrite:!1})}function Dl(){return new ye({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ta(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:En,depthTest:!1,depthWrite:!1})}function Ta(){return`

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
	`}function Jp(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Sr||l===wr,u=l===ki||l===Hi;if(c||u){let h=t.get(a);const m=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new ea(i)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const d=a.image;return c&&d&&d.height>0||u&&d&&s(d)?(e===null&&(e=new ea(i)),h=c?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Qp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ri("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function tm(i,t,e,n){const s={},o=new WeakMap;function r(h){const m=h.target;m.index!==null&&t.remove(m.index);for(const g in m.attributes)t.remove(m.attributes[g]);m.removeEventListener("dispose",r),delete s[m.id];const d=o.get(m);d&&(t.remove(d),o.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(h,m){return s[m.id]===!0||(m.addEventListener("dispose",r),s[m.id]=!0,e.memory.geometries++),m}function l(h){const m=h.attributes;for(const d in m)t.update(m[d],i.ARRAY_BUFFER)}function c(h){const m=[],d=h.index,g=h.attributes.position;let _=0;if(d!==null){const S=d.array;_=d.version;for(let y=0,v=S.length;y<v;y+=3){const C=S[y+0],T=S[y+1],R=S[y+2];m.push(C,T,T,R,R,C)}}else if(g!==void 0){const S=g.array;_=g.version;for(let y=0,v=S.length/3-1;y<v;y+=3){const C=y+0,T=y+1,R=y+2;m.push(C,T,T,R,R,C)}}else return;const f=new(Tc(m)?Lc:Dc)(m,1);f.version=_;const p=o.get(h);p&&t.remove(p),o.set(h,f)}function u(h){const m=o.get(h);if(m){const d=h.index;d!==null&&m.version<d.version&&c(h)}else c(h);return o.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function em(i,t,e){let n;function s(m){n=m}let o,r;function a(m){o=m.type,r=m.bytesPerElement}function l(m,d){i.drawElements(n,d,o,m*r),e.update(d,n,1)}function c(m,d,g){g!==0&&(i.drawElementsInstanced(n,d,o,m*r,g),e.update(d,n,g))}function u(m,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,o,m,0,g);let f=0;for(let p=0;p<g;p++)f+=d[p];e.update(f,n,1)}function h(m,d,g,_){if(g===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let p=0;p<m.length;p++)c(m[p]/r,d[p],_[p]);else{f.multiDrawElementsInstancedWEBGL(n,d,0,o,m,0,_,0,g);let p=0;for(let S=0;S<g;S++)p+=d[S]*_[S];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function nm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function im(i,t,e){const n=new WeakMap,s=new ee;function o(r,a,l){const c=r.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let m=n.get(a);if(m===void 0||m.count!==h){let x=function(){w.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var d=x;m!==void 0&&m.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,f=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],S=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;g===!0&&(v=1),_===!0&&(v=2),f===!0&&(v=3);let C=a.attributes.position.count*v,T=1;C>t.maxTextureSize&&(T=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const R=new Float32Array(C*T*4*h),w=new Cc(R,C,T,h);w.type=un,w.needsUpdate=!0;const M=v*4;for(let P=0;P<h;P++){const U=p[P],I=S[P],B=y[P],N=C*T*4*P;for(let z=0;z<U.count;z++){const H=z*M;g===!0&&(s.fromBufferAttribute(U,z),R[N+H+0]=s.x,R[N+H+1]=s.y,R[N+H+2]=s.z,R[N+H+3]=0),_===!0&&(s.fromBufferAttribute(I,z),R[N+H+4]=s.x,R[N+H+5]=s.y,R[N+H+6]=s.z,R[N+H+7]=0),f===!0&&(s.fromBufferAttribute(B,z),R[N+H+8]=s.x,R[N+H+9]=s.y,R[N+H+10]=s.z,R[N+H+11]=B.itemSize===4?s.w:1)}}m={count:h,texture:w,size:new ht(C,T)},n.set(a,m),a.addEventListener("dispose",x)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let g=0;for(let f=0;f<c.length;f++)g+=c[f];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:o}}function sm(i,t,e,n){let s=new WeakMap;function o(l){const c=n.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const m=l.skeleton;s.get(m)!==c&&(m.update(),s.set(m,c))}return h}function r(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:o,dispose:r}}const qc=new Ie,Ll=new Hc(1,1),Zc=new Cc,jc=new mu,$c=new Nc,Il=[],Ul=[],Nl=new Float32Array(16),Fl=new Float32Array(9),Ol=new Float32Array(4);function qi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Il[s];if(o===void 0&&(o=new Float32Array(s),Il[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Se(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function we(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Eo(i,t){let e=Ul[t];e===void 0&&(e=new Int32Array(t),Ul[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function om(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2fv(this.addr,t),we(e,t)}}function am(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Se(e,t))return;i.uniform3fv(this.addr,t),we(e,t)}}function lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4fv(this.addr,t),we(e,t)}}function cm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(Se(e,n))return;Ol.set(n),i.uniformMatrix2fv(this.addr,!1,Ol),we(e,n)}}function hm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(Se(e,n))return;Fl.set(n),i.uniformMatrix3fv(this.addr,!1,Fl),we(e,n)}}function um(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Se(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(Se(e,n))return;Nl.set(n),i.uniformMatrix4fv(this.addr,!1,Nl),we(e,n)}}function dm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2iv(this.addr,t),we(e,t)}}function pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3iv(this.addr,t),we(e,t)}}function mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4iv(this.addr,t),we(e,t)}}function gm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Se(e,t))return;i.uniform2uiv(this.addr,t),we(e,t)}}function vm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Se(e,t))return;i.uniform3uiv(this.addr,t),we(e,t)}}function xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Se(e,t))return;i.uniform4uiv(this.addr,t),we(e,t)}}function Mm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Ll.compareFunction=bc,o=Ll):o=qc,e.setTexture2D(t||o,s)}function ym(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||jc,s)}function Sm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||$c,s)}function wm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zc,s)}function Em(i){switch(i){case 5126:return om;case 35664:return rm;case 35665:return am;case 35666:return lm;case 35674:return cm;case 35675:return hm;case 35676:return um;case 5124:case 35670:return dm;case 35667:case 35671:return fm;case 35668:case 35672:return pm;case 35669:case 35673:return mm;case 5125:return gm;case 36294:return _m;case 36295:return vm;case 36296:return xm;case 35678:case 36198:case 36298:case 36306:case 35682:return Mm;case 35679:case 36299:case 36307:return ym;case 35680:case 36300:case 36308:case 36293:return Sm;case 36289:case 36303:case 36311:case 36292:return wm}}function bm(i,t){i.uniform1fv(this.addr,t)}function Tm(i,t){const e=qi(t,this.size,2);i.uniform2fv(this.addr,e)}function Am(i,t){const e=qi(t,this.size,3);i.uniform3fv(this.addr,e)}function Cm(i,t){const e=qi(t,this.size,4);i.uniform4fv(this.addr,e)}function Rm(i,t){const e=qi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Pm(i,t){const e=qi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Dm(i,t){const e=qi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Lm(i,t){i.uniform1iv(this.addr,t)}function Im(i,t){i.uniform2iv(this.addr,t)}function Um(i,t){i.uniform3iv(this.addr,t)}function Nm(i,t){i.uniform4iv(this.addr,t)}function Fm(i,t){i.uniform1uiv(this.addr,t)}function Om(i,t){i.uniform2uiv(this.addr,t)}function zm(i,t){i.uniform3uiv(this.addr,t)}function Bm(i,t){i.uniform4uiv(this.addr,t)}function km(i,t,e){const n=this.cache,s=t.length,o=Eo(e,s);Se(n,o)||(i.uniform1iv(this.addr,o),we(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||qc,o[r])}function Hm(i,t,e){const n=this.cache,s=t.length,o=Eo(e,s);Se(n,o)||(i.uniform1iv(this.addr,o),we(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||jc,o[r])}function Vm(i,t,e){const n=this.cache,s=t.length,o=Eo(e,s);Se(n,o)||(i.uniform1iv(this.addr,o),we(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||$c,o[r])}function Gm(i,t,e){const n=this.cache,s=t.length,o=Eo(e,s);Se(n,o)||(i.uniform1iv(this.addr,o),we(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Zc,o[r])}function Wm(i){switch(i){case 5126:return bm;case 35664:return Tm;case 35665:return Am;case 35666:return Cm;case 35674:return Rm;case 35675:return Pm;case 35676:return Dm;case 5124:case 35670:return Lm;case 35667:case 35671:return Im;case 35668:case 35672:return Um;case 35669:case 35673:return Nm;case 5125:return Fm;case 36294:return Om;case 36295:return zm;case 36296:return Bm;case 35678:case 36198:case 36298:case 36306:case 35682:return km;case 35679:case 36299:case 36307:return Hm;case 35680:case 36300:case 36308:case 36293:return Vm;case 36289:case 36303:case 36311:case 36292:return Gm}}class Xm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Em(e.type)}}class Ym{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wm(e.type)}}class qm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const rr=/(\w+)(\])?(\[|\.)?/g;function zl(i,t){i.seq.push(t),i.map[t.id]=t}function Zm(i,t,e){const n=i.name,s=n.length;for(rr.lastIndex=0;;){const o=rr.exec(n),r=rr.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&r+2===s){zl(e,c===void 0?new Xm(a,i,t):new Ym(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new qm(a),zl(e,h)),e=h}}}class co{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Zm(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Bl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const jm=37297;let $m=0;function Km(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}const kl=new kt;function Jm(i){jt._getMatrix(kl,jt.workingColorSpace,i);const t=`mat3( ${kl.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(i)){case uo:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Hl(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Km(i.getShaderSource(t),r)}else return s}function Qm(i,t){const e=Jm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function t0(i,t){let e;switch(t){case cc:e="Linear";break;case hc:e="Reinhard";break;case uc:e="Cineon";break;case oa:e="ACESFilmic";break;case dc:e="AgX";break;case fc:e="Neutral";break;case Lh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ks=new E;function e0(){jt.getLuminanceCoefficients(Ks);const i=Ks.x.toFixed(4),t=Ks.y.toFixed(4),e=Ks.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ls).join(`
`)}function i0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function s0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function ls(i){return i!==""}function Vl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Gl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const o0=/^[ \t]*#include +<([\w\d./]+)>/gm;function na(i){return i.replace(o0,a0)}const r0=new Map;function a0(i,t){let e=Vt[t];if(e===void 0){const n=r0.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return na(e)}const l0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wl(i){return i.replace(l0,c0)}function c0(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Xl(i){let t=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function h0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===rc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ac?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===xn&&(t="SHADOWMAP_TYPE_VSM"),t}function u0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ki:case Hi:t="ENVMAP_TYPE_CUBE";break;case yo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function d0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Hi:t="ENVMAP_MODE_REFRACTION";break}return t}function f0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lc:t="ENVMAP_BLENDING_MULTIPLY";break;case Ph:t="ENVMAP_BLENDING_MIX";break;case Dh:t="ENVMAP_BLENDING_ADD";break}return t}function p0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function m0(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const l=h0(e),c=u0(e),u=d0(e),h=f0(e),m=p0(e),d=n0(e),g=i0(o),_=s.createProgram();let f,p,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ls).join(`
`),f.length>0&&(f+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ls).join(`
`),p.length>0&&(p+=`
`)):(f=[Xl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ls).join(`
`),p=[Xl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==Bn?t0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,Qm("linearToOutputTexel",e.outputColorSpace),e0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ls).join(`
`)),r=na(r),r=Vl(r,e),r=Gl(r,e),a=na(a),a=Vl(a,e),a=Gl(a,e),r=Wl(r),a=Wl(a),e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,f=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,p=["#define varying in",e.glslVersion===Va?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Va?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=S+f+r,v=S+p+a,C=Bl(s,s.VERTEX_SHADER,y),T=Bl(s,s.FRAGMENT_SHADER,v);s.attachShader(_,C),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(P){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(_).trim(),I=s.getShaderInfoLog(C).trim(),B=s.getShaderInfoLog(T).trim();let N=!0,z=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,C,T);else{const H=Hl(s,C,"vertex"),D=Hl(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+U+`
`+H+`
`+D)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(I===""||B==="")&&(z=!1);z&&(P.diagnostics={runnable:N,programLog:U,vertexShader:{log:I,prefix:f},fragmentShader:{log:B,prefix:p}})}s.deleteShader(C),s.deleteShader(T),w=new co(s,_),M=s0(s,_)}let w;this.getUniforms=function(){return w===void 0&&R(this),w};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(_,jm)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=$m++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=T,this}let g0=0;class _0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new v0(t),e.set(t,n)),n}}class v0{constructor(t){this.id=g0++,this.code=t,this.usedTimes=0}}function x0(i,t,e,n,s,o,r){const a=new Rc,l=new _0,c=new Set,u=[],h=s.logarithmicDepthBuffer,m=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(M){return c.add(M),M===0?"uv":`uv${M}`}function f(M,x,P,U,I){const B=U.fog,N=I.geometry,z=M.isMeshStandardMaterial?U.environment:null,H=(M.isMeshStandardMaterial?e:t).get(M.envMap||z),D=H&&H.mapping===yo?H.image.height:null,G=g[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));const j=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,nt=j!==void 0?j.length:0;let dt=0;N.morphAttributes.position!==void 0&&(dt=1),N.morphAttributes.normal!==void 0&&(dt=2),N.morphAttributes.color!==void 0&&(dt=3);let xt,O,k,Q;if(G){const ne=hn[G];xt=ne.vertexShader,O=ne.fragmentShader}else xt=M.vertexShader,O=M.fragmentShader,l.update(M),k=l.getVertexShaderID(M),Q=l.getFragmentShaderID(M);const et=i.getRenderTarget(),ft=i.state.buffers.depth.getReversed(),At=I.isInstancedMesh===!0,Nt=I.isBatchedMesh===!0,Jt=!!M.map,Gt=!!M.matcap,ae=!!H,F=!!M.aoMap,Ee=!!M.lightMap,Xt=!!M.bumpMap,It=!!M.normalMap,Rt=!!M.displacementMap,re=!!M.emissiveMap,Ct=!!M.metalnessMap,L=!!M.roughnessMap,b=M.anisotropy>0,$=M.clearcoat>0,rt=M.dispersion>0,Z=M.iridescence>0,X=M.sheen>0,at=M.transmission>0,st=b&&!!M.anisotropyMap,it=$&&!!M.clearcoatMap,Pt=$&&!!M.clearcoatNormalMap,lt=$&&!!M.clearcoatRoughnessMap,pt=Z&&!!M.iridescenceMap,bt=Z&&!!M.iridescenceThicknessMap,Tt=X&&!!M.sheenColorMap,Mt=X&&!!M.sheenRoughnessMap,Wt=!!M.specularMap,Ht=!!M.specularColorMap,le=!!M.specularIntensityMap,V=at&&!!M.transmissionMap,gt=at&&!!M.thicknessMap,tt=!!M.gradientMap,ct=!!M.alphaMap,yt=M.alphaTest>0,vt=!!M.alphaHash,Bt=!!M.extensions;let ue=Bn;M.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ue=i.toneMapping);const Ce={shaderID:G,shaderType:M.type,shaderName:M.name,vertexShader:xt,fragmentShader:O,defines:M.defines,customVertexShaderID:k,customFragmentShaderID:Q,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Nt,batchingColor:Nt&&I._colorsTexture!==null,instancing:At,instancingColor:At&&I.instanceColor!==null,instancingMorph:At&&I.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Wi,alphaToCoverage:!!M.alphaToCoverage,map:Jt,matcap:Gt,envMap:ae,envMapMode:ae&&H.mapping,envMapCubeUVHeight:D,aoMap:F,lightMap:Ee,bumpMap:Xt,normalMap:It,displacementMap:m&&Rt,emissiveMap:re,normalMapObjectSpace:It&&M.normalMapType===Fh,normalMapTangentSpace:It&&M.normalMapType===Ec,metalnessMap:Ct,roughnessMap:L,anisotropy:b,anisotropyMap:st,clearcoat:$,clearcoatMap:it,clearcoatNormalMap:Pt,clearcoatRoughnessMap:lt,dispersion:rt,iridescence:Z,iridescenceMap:pt,iridescenceThicknessMap:bt,sheen:X,sheenColorMap:Tt,sheenRoughnessMap:Mt,specularMap:Wt,specularColorMap:Ht,specularIntensityMap:le,transmission:at,transmissionMap:V,thicknessMap:gt,gradientMap:tt,opaque:M.transparent===!1&&M.blending===Ui&&M.alphaToCoverage===!1,alphaMap:ct,alphaTest:yt,alphaHash:vt,combine:M.combine,mapUv:Jt&&_(M.map.channel),aoMapUv:F&&_(M.aoMap.channel),lightMapUv:Ee&&_(M.lightMap.channel),bumpMapUv:Xt&&_(M.bumpMap.channel),normalMapUv:It&&_(M.normalMap.channel),displacementMapUv:Rt&&_(M.displacementMap.channel),emissiveMapUv:re&&_(M.emissiveMap.channel),metalnessMapUv:Ct&&_(M.metalnessMap.channel),roughnessMapUv:L&&_(M.roughnessMap.channel),anisotropyMapUv:st&&_(M.anisotropyMap.channel),clearcoatMapUv:it&&_(M.clearcoatMap.channel),clearcoatNormalMapUv:Pt&&_(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&_(M.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&_(M.iridescenceMap.channel),iridescenceThicknessMapUv:bt&&_(M.iridescenceThicknessMap.channel),sheenColorMapUv:Tt&&_(M.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&_(M.sheenRoughnessMap.channel),specularMapUv:Wt&&_(M.specularMap.channel),specularColorMapUv:Ht&&_(M.specularColorMap.channel),specularIntensityMapUv:le&&_(M.specularIntensityMap.channel),transmissionMapUv:V&&_(M.transmissionMap.channel),thicknessMapUv:gt&&_(M.thicknessMap.channel),alphaMapUv:ct&&_(M.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(It||b),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!N.attributes.uv&&(Jt||ct),fog:!!B,useFog:M.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ft,skinning:I.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:dt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:ue,decodeVideoTexture:Jt&&M.map.isVideoTexture===!0&&jt.getTransfer(M.map.colorSpace)===ie,decodeVideoTextureEmissive:re&&M.emissiveMap.isVideoTexture===!0&&jt.getTransfer(M.emissiveMap.colorSpace)===ie,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===pe,flipSided:M.side===ze,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Bt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&M.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ce.vertexUv1s=c.has(1),Ce.vertexUv2s=c.has(2),Ce.vertexUv3s=c.has(3),c.clear(),Ce}function p(M){const x=[];if(M.shaderID?x.push(M.shaderID):(x.push(M.customVertexShaderID),x.push(M.customFragmentShaderID)),M.defines!==void 0)for(const P in M.defines)x.push(P),x.push(M.defines[P]);return M.isRawShaderMaterial===!1&&(S(x,M),y(x,M),x.push(i.outputColorSpace)),x.push(M.customProgramCacheKey),x.join()}function S(M,x){M.push(x.precision),M.push(x.outputColorSpace),M.push(x.envMapMode),M.push(x.envMapCubeUVHeight),M.push(x.mapUv),M.push(x.alphaMapUv),M.push(x.lightMapUv),M.push(x.aoMapUv),M.push(x.bumpMapUv),M.push(x.normalMapUv),M.push(x.displacementMapUv),M.push(x.emissiveMapUv),M.push(x.metalnessMapUv),M.push(x.roughnessMapUv),M.push(x.anisotropyMapUv),M.push(x.clearcoatMapUv),M.push(x.clearcoatNormalMapUv),M.push(x.clearcoatRoughnessMapUv),M.push(x.iridescenceMapUv),M.push(x.iridescenceThicknessMapUv),M.push(x.sheenColorMapUv),M.push(x.sheenRoughnessMapUv),M.push(x.specularMapUv),M.push(x.specularColorMapUv),M.push(x.specularIntensityMapUv),M.push(x.transmissionMapUv),M.push(x.thicknessMapUv),M.push(x.combine),M.push(x.fogExp2),M.push(x.sizeAttenuation),M.push(x.morphTargetsCount),M.push(x.morphAttributeCount),M.push(x.numDirLights),M.push(x.numPointLights),M.push(x.numSpotLights),M.push(x.numSpotLightMaps),M.push(x.numHemiLights),M.push(x.numRectAreaLights),M.push(x.numDirLightShadows),M.push(x.numPointLightShadows),M.push(x.numSpotLightShadows),M.push(x.numSpotLightShadowsWithMaps),M.push(x.numLightProbes),M.push(x.shadowMapType),M.push(x.toneMapping),M.push(x.numClippingPlanes),M.push(x.numClipIntersection),M.push(x.depthPacking)}function y(M,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),M.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),M.push(a.mask)}function v(M){const x=g[M.type];let P;if(x){const U=hn[x];P=gs.clone(U.uniforms)}else P=M.uniforms;return P}function C(M,x){let P;for(let U=0,I=u.length;U<I;U++){const B=u[U];if(B.cacheKey===x){P=B,++P.usedTimes;break}}return P===void 0&&(P=new m0(i,x,M,o),u.push(P)),P}function T(M){if(--M.usedTimes===0){const x=u.indexOf(M);u[x]=u[u.length-1],u.pop(),M.destroy()}}function R(M){l.remove(M)}function w(){l.dispose()}return{getParameters:f,getProgramCacheKey:p,getUniforms:v,acquireProgram:C,releaseProgram:T,releaseShaderCache:R,programs:u,dispose:w}}function M0(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,l){i.get(r)[a]=l}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function y0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Yl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ql(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(h,m,d,g,_,f){let p=i[t];return p===void 0?(p={id:h.id,object:h,geometry:m,material:d,groupOrder:g,renderOrder:h.renderOrder,z:_,group:f},i[t]=p):(p.id=h.id,p.object=h,p.geometry=m,p.material=d,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=_,p.group=f),t++,p}function a(h,m,d,g,_,f){const p=r(h,m,d,g,_,f);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(h,m,d,g,_,f){const p=r(h,m,d,g,_,f);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(h,m){e.length>1&&e.sort(h||y0),n.length>1&&n.sort(m||Yl),s.length>1&&s.sort(m||Yl)}function u(){for(let h=t,m=i.length;h<m;h++){const d=i[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:l,finish:u,sort:c}}function S0(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new ql,i.set(n,[r])):s>=o.length?(r=new ql,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function w0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new E,color:new ot};break;case"SpotLight":e={position:new E,direction:new E,color:new ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new E,color:new ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new E,skyColor:new ot,groundColor:new ot};break;case"RectAreaLight":e={color:new ot,position:new E,halfWidth:new E,halfHeight:new E};break}return i[t.id]=e,e}}}function E0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let b0=0;function T0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function A0(i){const t=new w0,e=E0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new E);const s=new E,o=new Kt,r=new Kt;function a(c){let u=0,h=0,m=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,g=0,_=0,f=0,p=0,S=0,y=0,v=0,C=0,T=0,R=0;c.sort(T0);for(let M=0,x=c.length;M<x;M++){const P=c[M],U=P.color,I=P.intensity,B=P.distance,N=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)u+=U.r*I,h+=U.g*I,m+=U.b*I;else if(P.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(P.sh.coefficients[z],I);R++}else if(P.isDirectionalLight){const z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const H=P.shadow,D=e.get(P);D.shadowIntensity=H.intensity,D.shadowBias=H.bias,D.shadowNormalBias=H.normalBias,D.shadowRadius=H.radius,D.shadowMapSize=H.mapSize,n.directionalShadow[d]=D,n.directionalShadowMap[d]=N,n.directionalShadowMatrix[d]=P.shadow.matrix,S++}n.directional[d]=z,d++}else if(P.isSpotLight){const z=t.get(P);z.position.setFromMatrixPosition(P.matrixWorld),z.color.copy(U).multiplyScalar(I),z.distance=B,z.coneCos=Math.cos(P.angle),z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),z.decay=P.decay,n.spot[_]=z;const H=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,H.updateMatrices(P),P.castShadow&&T++),n.spotLightMatrix[_]=H.matrix,P.castShadow){const D=e.get(P);D.shadowIntensity=H.intensity,D.shadowBias=H.bias,D.shadowNormalBias=H.normalBias,D.shadowRadius=H.radius,D.shadowMapSize=H.mapSize,n.spotShadow[_]=D,n.spotShadowMap[_]=N,v++}_++}else if(P.isRectAreaLight){const z=t.get(P);z.color.copy(U).multiplyScalar(I),z.halfWidth.set(P.width*.5,0,0),z.halfHeight.set(0,P.height*.5,0),n.rectArea[f]=z,f++}else if(P.isPointLight){const z=t.get(P);if(z.color.copy(P.color).multiplyScalar(P.intensity),z.distance=P.distance,z.decay=P.decay,P.castShadow){const H=P.shadow,D=e.get(P);D.shadowIntensity=H.intensity,D.shadowBias=H.bias,D.shadowNormalBias=H.normalBias,D.shadowRadius=H.radius,D.shadowMapSize=H.mapSize,D.shadowCameraNear=H.camera.near,D.shadowCameraFar=H.camera.far,n.pointShadow[g]=D,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=P.shadow.matrix,y++}n.point[g]=z,g++}else if(P.isHemisphereLight){const z=t.get(P);z.skyColor.copy(P.color).multiplyScalar(I),z.groundColor.copy(P.groundColor).multiplyScalar(I),n.hemi[p]=z,p++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=m;const w=n.hash;(w.directionalLength!==d||w.pointLength!==g||w.spotLength!==_||w.rectAreaLength!==f||w.hemiLength!==p||w.numDirectionalShadows!==S||w.numPointShadows!==y||w.numSpotShadows!==v||w.numSpotMaps!==C||w.numLightProbes!==R)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=f,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=S,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+C-T,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,w.directionalLength=d,w.pointLength=g,w.spotLength=_,w.rectAreaLength=f,w.hemiLength=p,w.numDirectionalShadows=S,w.numPointShadows=y,w.numSpotShadows=v,w.numSpotMaps=C,w.numLightProbes=R,n.version=b0++)}function l(c,u){let h=0,m=0,d=0,g=0,_=0;const f=u.matrixWorldInverse;for(let p=0,S=c.length;p<S;p++){const y=c[p];if(y.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(f),h++}else if(y.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(f),v.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(f),d++}else if(y.isRectAreaLight){const v=n.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(f),r.identity(),o.copy(y.matrixWorld),o.premultiply(f),r.extractRotation(o),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(r),v.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){const v=n.point[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(f),m++}else if(y.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(f),_++}}}return{setup:a,setupView:l,state:n}}function Zl(i){const t=new A0(i),e=[],n=[];function s(u){c.camera=u,e.length=0,n.length=0}function o(u){e.push(u)}function r(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:r}}function C0(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Zl(i),t.set(s,[a])):o>=r.length?(a=new Zl(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const R0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P0=`uniform sampler2D shadow_pass;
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
}`;function D0(i,t,e){let n=new ga;const s=new ht,o=new ht,r=new ee,a=new td({depthPacking:Nh}),l=new ed,c={},u=e.maxTextureSize,h={[kn]:ze,[ze]:kn,[pe]:pe},m=new ye({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:R0,fragmentShader:P0}),d=m.clone();d.defines.HORIZONTAL_PASS=1;const g=new he;g.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new q(g,m),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=rc;let p=this.type;this.render=function(T,R,w){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||T.length===0)return;const M=i.getRenderTarget(),x=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),U=i.state;U.setBlending(En),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const I=p!==xn&&this.type===xn,B=p===xn&&this.type!==xn;for(let N=0,z=T.length;N<z;N++){const H=T[N],D=H.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);const G=D.getFrameExtents();if(s.multiply(G),o.copy(D.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(o.x=Math.floor(u/G.x),s.x=o.x*G.x,D.mapSize.x=o.x),s.y>u&&(o.y=Math.floor(u/G.y),s.y=o.y*G.y,D.mapSize.y=o.y)),D.map===null||I===!0||B===!0){const nt=this.type!==xn?{minFilter:Ze,magFilter:Ze}:{};D.map!==null&&D.map.dispose(),D.map=new en(s.x,s.y,nt),D.map.texture.name=H.name+".shadowMap",D.camera.updateProjectionMatrix()}i.setRenderTarget(D.map),i.clear();const j=D.getViewportCount();for(let nt=0;nt<j;nt++){const dt=D.getViewport(nt);r.set(o.x*dt.x,o.y*dt.y,o.x*dt.z,o.y*dt.w),U.viewport(r),D.updateMatrices(H,nt),n=D.getFrustum(),v(R,w,D.camera,H,this.type)}D.isPointLightShadow!==!0&&this.type===xn&&S(D,w),D.needsUpdate=!1}p=this.type,f.needsUpdate=!1,i.setRenderTarget(M,x,P)};function S(T,R){const w=t.update(_);m.defines.VSM_SAMPLES!==T.blurSamples&&(m.defines.VSM_SAMPLES=T.blurSamples,d.defines.VSM_SAMPLES=T.blurSamples,m.needsUpdate=!0,d.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new en(s.x,s.y)),m.uniforms.shadow_pass.value=T.map.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(R,null,w,m,_,null),d.uniforms.shadow_pass.value=T.mapPass.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(R,null,w,d,_,null)}function y(T,R,w,M){let x=null;const P=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)x=P;else if(x=w.isPointLight===!0?l:a,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const U=x.uuid,I=R.uuid;let B=c[U];B===void 0&&(B={},c[U]=B);let N=B[I];N===void 0&&(N=x.clone(),B[I]=N,R.addEventListener("dispose",C)),x=N}if(x.visible=R.visible,x.wireframe=R.wireframe,M===xn?x.side=R.shadowSide!==null?R.shadowSide:R.side:x.side=R.shadowSide!==null?R.shadowSide:h[R.side],x.alphaMap=R.alphaMap,x.alphaTest=R.alphaTest,x.map=R.map,x.clipShadows=R.clipShadows,x.clippingPlanes=R.clippingPlanes,x.clipIntersection=R.clipIntersection,x.displacementMap=R.displacementMap,x.displacementScale=R.displacementScale,x.displacementBias=R.displacementBias,x.wireframeLinewidth=R.wireframeLinewidth,x.linewidth=R.linewidth,w.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const U=i.properties.get(x);U.light=w}return x}function v(T,R,w,M,x){if(T.visible===!1)return;if(T.layers.test(R.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&x===xn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const I=t.update(T),B=T.material;if(Array.isArray(B)){const N=I.groups;for(let z=0,H=N.length;z<H;z++){const D=N[z],G=B[D.materialIndex];if(G&&G.visible){const j=y(T,G,M,x);T.onBeforeShadow(i,T,R,w,I,j,D),i.renderBufferDirect(w,null,I,j,T,D),T.onAfterShadow(i,T,R,w,I,j,D)}}}else if(B.visible){const N=y(T,B,M,x);T.onBeforeShadow(i,T,R,w,I,N,null),i.renderBufferDirect(w,null,I,N,T,null),T.onAfterShadow(i,T,R,w,I,N,null)}}const U=T.children;for(let I=0,B=U.length;I<B;I++)v(U[I],R,w,M,x)}function C(T){T.target.removeEventListener("dispose",C);for(const w in c){const M=c[w],x=T.target.uuid;x in M&&(M[x].dispose(),delete M[x])}}}const L0={[mr]:gr,[_r]:Mr,[vr]:yr,[Bi]:xr,[gr]:mr,[Mr]:_r,[yr]:vr,[xr]:Bi};function I0(i,t){function e(){let V=!1;const gt=new ee;let tt=null;const ct=new ee(0,0,0,0);return{setMask:function(yt){tt!==yt&&!V&&(i.colorMask(yt,yt,yt,yt),tt=yt)},setLocked:function(yt){V=yt},setClear:function(yt,vt,Bt,ue,Ce){Ce===!0&&(yt*=ue,vt*=ue,Bt*=ue),gt.set(yt,vt,Bt,ue),ct.equals(gt)===!1&&(i.clearColor(yt,vt,Bt,ue),ct.copy(gt))},reset:function(){V=!1,tt=null,ct.set(-1,0,0,0)}}}function n(){let V=!1,gt=!1,tt=null,ct=null,yt=null;return{setReversed:function(vt){if(gt!==vt){const Bt=t.get("EXT_clip_control");gt?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);const ue=yt;yt=null,this.setClear(ue)}gt=vt},getReversed:function(){return gt},setTest:function(vt){vt?et(i.DEPTH_TEST):ft(i.DEPTH_TEST)},setMask:function(vt){tt!==vt&&!V&&(i.depthMask(vt),tt=vt)},setFunc:function(vt){if(gt&&(vt=L0[vt]),ct!==vt){switch(vt){case mr:i.depthFunc(i.NEVER);break;case gr:i.depthFunc(i.ALWAYS);break;case _r:i.depthFunc(i.LESS);break;case Bi:i.depthFunc(i.LEQUAL);break;case vr:i.depthFunc(i.EQUAL);break;case xr:i.depthFunc(i.GEQUAL);break;case Mr:i.depthFunc(i.GREATER);break;case yr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ct=vt}},setLocked:function(vt){V=vt},setClear:function(vt){yt!==vt&&(gt&&(vt=1-vt),i.clearDepth(vt),yt=vt)},reset:function(){V=!1,tt=null,ct=null,yt=null,gt=!1}}}function s(){let V=!1,gt=null,tt=null,ct=null,yt=null,vt=null,Bt=null,ue=null,Ce=null;return{setTest:function(ne){V||(ne?et(i.STENCIL_TEST):ft(i.STENCIL_TEST))},setMask:function(ne){gt!==ne&&!V&&(i.stencilMask(ne),gt=ne)},setFunc:function(ne,nn,fn){(tt!==ne||ct!==nn||yt!==fn)&&(i.stencilFunc(ne,nn,fn),tt=ne,ct=nn,yt=fn)},setOp:function(ne,nn,fn){(vt!==ne||Bt!==nn||ue!==fn)&&(i.stencilOp(ne,nn,fn),vt=ne,Bt=nn,ue=fn)},setLocked:function(ne){V=ne},setClear:function(ne){Ce!==ne&&(i.clearStencil(ne),Ce=ne)},reset:function(){V=!1,gt=null,tt=null,ct=null,yt=null,vt=null,Bt=null,ue=null,Ce=null}}}const o=new e,r=new n,a=new s,l=new WeakMap,c=new WeakMap;let u={},h={},m=new WeakMap,d=[],g=null,_=!1,f=null,p=null,S=null,y=null,v=null,C=null,T=null,R=new ot(0,0,0),w=0,M=!1,x=null,P=null,U=null,I=null,B=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let z=!1,H=0;const D=i.getParameter(i.VERSION);D.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(D)[1]),z=H>=1):D.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),z=H>=2);let G=null,j={};const nt=i.getParameter(i.SCISSOR_BOX),dt=i.getParameter(i.VIEWPORT),xt=new ee().fromArray(nt),O=new ee().fromArray(dt);function k(V,gt,tt,ct){const yt=new Uint8Array(4),vt=i.createTexture();i.bindTexture(V,vt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<tt;Bt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,ct,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(gt+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return vt}const Q={};Q[i.TEXTURE_2D]=k(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=k(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=k(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=k(i.TEXTURE_3D,i.TEXTURE_3D,1,1),o.setClear(0,0,0,1),r.setClear(1),a.setClear(0),et(i.DEPTH_TEST),r.setFunc(Bi),Xt(!1),It(za),et(i.CULL_FACE),F(En);function et(V){u[V]!==!0&&(i.enable(V),u[V]=!0)}function ft(V){u[V]!==!1&&(i.disable(V),u[V]=!1)}function At(V,gt){return h[V]!==gt?(i.bindFramebuffer(V,gt),h[V]=gt,V===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=gt),V===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function Nt(V,gt){let tt=d,ct=!1;if(V){tt=m.get(gt),tt===void 0&&(tt=[],m.set(gt,tt));const yt=V.textures;if(tt.length!==yt.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,Bt=yt.length;vt<Bt;vt++)tt[vt]=i.COLOR_ATTACHMENT0+vt;tt.length=yt.length,ct=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,ct=!0);ct&&i.drawBuffers(tt)}function Jt(V){return g!==V?(i.useProgram(V),g=V,!0):!1}const Gt={[Qn]:i.FUNC_ADD,[fh]:i.FUNC_SUBTRACT,[ph]:i.FUNC_REVERSE_SUBTRACT};Gt[mh]=i.MIN,Gt[gh]=i.MAX;const ae={[_h]:i.ZERO,[vh]:i.ONE,[xh]:i.SRC_COLOR,[fr]:i.SRC_ALPHA,[bh]:i.SRC_ALPHA_SATURATE,[wh]:i.DST_COLOR,[yh]:i.DST_ALPHA,[Mh]:i.ONE_MINUS_SRC_COLOR,[pr]:i.ONE_MINUS_SRC_ALPHA,[Eh]:i.ONE_MINUS_DST_COLOR,[Sh]:i.ONE_MINUS_DST_ALPHA,[Th]:i.CONSTANT_COLOR,[Ah]:i.ONE_MINUS_CONSTANT_COLOR,[Ch]:i.CONSTANT_ALPHA,[Rh]:i.ONE_MINUS_CONSTANT_ALPHA};function F(V,gt,tt,ct,yt,vt,Bt,ue,Ce,ne){if(V===En){_===!0&&(ft(i.BLEND),_=!1);return}if(_===!1&&(et(i.BLEND),_=!0),V!==dh){if(V!==f||ne!==M){if((p!==Qn||v!==Qn)&&(i.blendEquation(i.FUNC_ADD),p=Qn,v=Qn),ne)switch(V){case Ui:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ho:i.blendFunc(i.ONE,i.ONE);break;case Ba:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ka:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Ui:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ho:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ba:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ka:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}S=null,y=null,C=null,T=null,R.set(0,0,0),w=0,f=V,M=ne}return}yt=yt||gt,vt=vt||tt,Bt=Bt||ct,(gt!==p||yt!==v)&&(i.blendEquationSeparate(Gt[gt],Gt[yt]),p=gt,v=yt),(tt!==S||ct!==y||vt!==C||Bt!==T)&&(i.blendFuncSeparate(ae[tt],ae[ct],ae[vt],ae[Bt]),S=tt,y=ct,C=vt,T=Bt),(ue.equals(R)===!1||Ce!==w)&&(i.blendColor(ue.r,ue.g,ue.b,Ce),R.copy(ue),w=Ce),f=V,M=!1}function Ee(V,gt){V.side===pe?ft(i.CULL_FACE):et(i.CULL_FACE);let tt=V.side===ze;gt&&(tt=!tt),Xt(tt),V.blending===Ui&&V.transparent===!1?F(En):F(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),r.setFunc(V.depthFunc),r.setTest(V.depthTest),r.setMask(V.depthWrite),o.setMask(V.colorWrite);const ct=V.stencilWrite;a.setTest(ct),ct&&(a.setMask(V.stencilWriteMask),a.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),a.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),re(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(V){x!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),x=V)}function It(V){V!==hh?(et(i.CULL_FACE),V!==P&&(V===za?i.cullFace(i.BACK):V===uh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ft(i.CULL_FACE),P=V}function Rt(V){V!==U&&(z&&i.lineWidth(V),U=V)}function re(V,gt,tt){V?(et(i.POLYGON_OFFSET_FILL),(I!==gt||B!==tt)&&(i.polygonOffset(gt,tt),I=gt,B=tt)):ft(i.POLYGON_OFFSET_FILL)}function Ct(V){V?et(i.SCISSOR_TEST):ft(i.SCISSOR_TEST)}function L(V){V===void 0&&(V=i.TEXTURE0+N-1),G!==V&&(i.activeTexture(V),G=V)}function b(V,gt,tt){tt===void 0&&(G===null?tt=i.TEXTURE0+N-1:tt=G);let ct=j[tt];ct===void 0&&(ct={type:void 0,texture:void 0},j[tt]=ct),(ct.type!==V||ct.texture!==gt)&&(G!==tt&&(i.activeTexture(tt),G=tt),i.bindTexture(V,gt||Q[V]),ct.type=V,ct.texture=gt)}function $(){const V=j[G];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Z(){try{i.compressedTexImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function X(){try{i.texSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function at(){try{i.texSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function st(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function it(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Pt(){try{i.texStorage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function lt(){try{i.texStorage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pt(){try{i.texImage2D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function bt(){try{i.texImage3D.apply(i,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Tt(V){xt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),xt.copy(V))}function Mt(V){O.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),O.copy(V))}function Wt(V,gt){let tt=c.get(gt);tt===void 0&&(tt=new WeakMap,c.set(gt,tt));let ct=tt.get(V);ct===void 0&&(ct=i.getUniformBlockIndex(gt,V.name),tt.set(V,ct))}function Ht(V,gt){const ct=c.get(gt).get(V);l.get(gt)!==ct&&(i.uniformBlockBinding(gt,ct,V.__bindingPointIndex),l.set(gt,ct))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},G=null,j={},h={},m=new WeakMap,d=[],g=null,_=!1,f=null,p=null,S=null,y=null,v=null,C=null,T=null,R=new ot(0,0,0),w=0,M=!1,x=null,P=null,U=null,I=null,B=null,xt.set(0,0,i.canvas.width,i.canvas.height),O.set(0,0,i.canvas.width,i.canvas.height),o.reset(),r.reset(),a.reset()}return{buffers:{color:o,depth:r,stencil:a},enable:et,disable:ft,bindFramebuffer:At,drawBuffers:Nt,useProgram:Jt,setBlending:F,setMaterial:Ee,setFlipSided:Xt,setCullFace:It,setLineWidth:Rt,setPolygonOffset:re,setScissorTest:Ct,activeTexture:L,bindTexture:b,unbindTexture:$,compressedTexImage2D:rt,compressedTexImage3D:Z,texImage2D:pt,texImage3D:bt,updateUBOMapping:Wt,uniformBlockBinding:Ht,texStorage2D:Pt,texStorage3D:lt,texSubImage2D:X,texSubImage3D:at,compressedTexSubImage2D:st,compressedTexSubImage3D:it,scissor:Tt,viewport:Mt,reset:le}}function U0(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ht,u=new WeakMap;let h;const m=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(L,b){return d?new OffscreenCanvas(L,b):po("canvas")}function _(L,b,$){let rt=1;const Z=Ct(L);if((Z.width>$||Z.height>$)&&(rt=$/Math.max(Z.width,Z.height)),rt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const X=Math.floor(rt*Z.width),at=Math.floor(rt*Z.height);h===void 0&&(h=g(X,at));const st=b?g(X,at):h;return st.width=X,st.height=at,st.getContext("2d").drawImage(L,0,0,X,at),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Z.width+"x"+Z.height+") to ("+X+"x"+at+")."),st}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Z.width+"x"+Z.height+")."),L;return L}function f(L){return L.generateMipmaps}function p(L){i.generateMipmap(L)}function S(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(L,b,$,rt,Z=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let X=b;if(b===i.RED&&($===i.FLOAT&&(X=i.R32F),$===i.HALF_FLOAT&&(X=i.R16F),$===i.UNSIGNED_BYTE&&(X=i.R8)),b===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(X=i.R8UI),$===i.UNSIGNED_SHORT&&(X=i.R16UI),$===i.UNSIGNED_INT&&(X=i.R32UI),$===i.BYTE&&(X=i.R8I),$===i.SHORT&&(X=i.R16I),$===i.INT&&(X=i.R32I)),b===i.RG&&($===i.FLOAT&&(X=i.RG32F),$===i.HALF_FLOAT&&(X=i.RG16F),$===i.UNSIGNED_BYTE&&(X=i.RG8)),b===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(X=i.RG8UI),$===i.UNSIGNED_SHORT&&(X=i.RG16UI),$===i.UNSIGNED_INT&&(X=i.RG32UI),$===i.BYTE&&(X=i.RG8I),$===i.SHORT&&(X=i.RG16I),$===i.INT&&(X=i.RG32I)),b===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(X=i.RGB8UI),$===i.UNSIGNED_SHORT&&(X=i.RGB16UI),$===i.UNSIGNED_INT&&(X=i.RGB32UI),$===i.BYTE&&(X=i.RGB8I),$===i.SHORT&&(X=i.RGB16I),$===i.INT&&(X=i.RGB32I)),b===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),$===i.UNSIGNED_INT&&(X=i.RGBA32UI),$===i.BYTE&&(X=i.RGBA8I),$===i.SHORT&&(X=i.RGBA16I),$===i.INT&&(X=i.RGBA32I)),b===i.RGB&&$===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),b===i.RGBA){const at=Z?uo:jt.getTransfer(rt);$===i.FLOAT&&(X=i.RGBA32F),$===i.HALF_FLOAT&&(X=i.RGBA16F),$===i.UNSIGNED_BYTE&&(X=at===ie?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function v(L,b){let $;return L?b===null||b===ii||b===Vi?$=i.DEPTH24_STENCIL8:b===un?$=i.DEPTH32F_STENCIL8:b===ps&&($=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ii||b===Vi?$=i.DEPTH_COMPONENT24:b===un?$=i.DEPTH_COMPONENT32F:b===ps&&($=i.DEPTH_COMPONENT16),$}function C(L,b){return f(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ze&&L.minFilter!==Qe?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function T(L){const b=L.target;b.removeEventListener("dispose",T),w(b),b.isVideoTexture&&u.delete(b)}function R(L){const b=L.target;b.removeEventListener("dispose",R),x(b)}function w(L){const b=n.get(L);if(b.__webglInit===void 0)return;const $=L.source,rt=m.get($);if(rt){const Z=rt[b.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&M(L),Object.keys(rt).length===0&&m.delete($)}n.remove(L)}function M(L){const b=n.get(L);i.deleteTexture(b.__webglTexture);const $=L.source,rt=m.get($);delete rt[b.__cacheKey],r.memory.textures--}function x(L){const b=n.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),n.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(b.__webglFramebuffer[rt]))for(let Z=0;Z<b.__webglFramebuffer[rt].length;Z++)i.deleteFramebuffer(b.__webglFramebuffer[rt][Z]);else i.deleteFramebuffer(b.__webglFramebuffer[rt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[rt])}else{if(Array.isArray(b.__webglFramebuffer))for(let rt=0;rt<b.__webglFramebuffer.length;rt++)i.deleteFramebuffer(b.__webglFramebuffer[rt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let rt=0;rt<b.__webglColorRenderbuffer.length;rt++)b.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[rt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const $=L.textures;for(let rt=0,Z=$.length;rt<Z;rt++){const X=n.get($[rt]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),r.memory.textures--),n.remove($[rt])}n.remove(L)}let P=0;function U(){P=0}function I(){const L=P;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),P+=1,L}function B(L){const b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function N(L,b){const $=n.get(L);if(L.isVideoTexture&&Rt(L),L.isRenderTargetTexture===!1&&L.version>0&&$.__version!==L.version){const rt=L.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{O($,L,b);return}}e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+b)}function z(L,b){const $=n.get(L);if(L.version>0&&$.__version!==L.version){O($,L,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+b)}function H(L,b){const $=n.get(L);if(L.version>0&&$.__version!==L.version){O($,L,b);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+b)}function D(L,b){const $=n.get(L);if(L.version>0&&$.__version!==L.version){k($,L,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+b)}const G={[fs]:i.REPEAT,[Sn]:i.CLAMP_TO_EDGE,[Er]:i.MIRRORED_REPEAT},j={[Ze]:i.NEAREST,[Ih]:i.NEAREST_MIPMAP_NEAREST,[ys]:i.NEAREST_MIPMAP_LINEAR,[Qe]:i.LINEAR,[Ao]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},nt={[Oh]:i.NEVER,[Gh]:i.ALWAYS,[zh]:i.LESS,[bc]:i.LEQUAL,[Bh]:i.EQUAL,[Vh]:i.GEQUAL,[kh]:i.GREATER,[Hh]:i.NOTEQUAL};function dt(L,b){if(b.type===un&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Qe||b.magFilter===Ao||b.magFilter===ys||b.magFilter===ni||b.minFilter===Qe||b.minFilter===Ao||b.minFilter===ys||b.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,G[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,G[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,G[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,j[b.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,j[b.minFilter]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,nt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ze||b.minFilter!==ys&&b.minFilter!==ni||b.type===un&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const $=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,$.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function xt(L,b){let $=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",T));const rt=b.source;let Z=m.get(rt);Z===void 0&&(Z={},m.set(rt,Z));const X=B(b);if(X!==L.__cacheKey){Z[X]===void 0&&(Z[X]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,$=!0),Z[X].usedTimes++;const at=Z[L.__cacheKey];at!==void 0&&(Z[L.__cacheKey].usedTimes--,at.usedTimes===0&&M(b)),L.__cacheKey=X,L.__webglTexture=Z[X].texture}return $}function O(L,b,$){let rt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(rt=i.TEXTURE_3D);const Z=xt(L,b),X=b.source;e.bindTexture(rt,L.__webglTexture,i.TEXTURE0+$);const at=n.get(X);if(X.version!==at.__version||Z===!0){e.activeTexture(i.TEXTURE0+$);const st=jt.getPrimaries(jt.workingColorSpace),it=b.colorSpace===yn?null:jt.getPrimaries(b.colorSpace),Pt=b.colorSpace===yn||st===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let lt=_(b.image,!1,s.maxTextureSize);lt=re(b,lt);const pt=o.convert(b.format,b.colorSpace),bt=o.convert(b.type);let Tt=y(b.internalFormat,pt,bt,b.colorSpace,b.isVideoTexture);dt(rt,b);let Mt;const Wt=b.mipmaps,Ht=b.isVideoTexture!==!0,le=at.__version===void 0||Z===!0,V=X.dataReady,gt=C(b,lt);if(b.isDepthTexture)Tt=v(b.format===Gi,b.type),le&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,Tt,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,Tt,lt.width,lt.height,0,pt,bt,null));else if(b.isDataTexture)if(Wt.length>0){Ht&&le&&e.texStorage2D(i.TEXTURE_2D,gt,Tt,Wt[0].width,Wt[0].height);for(let tt=0,ct=Wt.length;tt<ct;tt++)Mt=Wt[tt],Ht?V&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Mt.width,Mt.height,pt,bt,Mt.data):e.texImage2D(i.TEXTURE_2D,tt,Tt,Mt.width,Mt.height,0,pt,bt,Mt.data);b.generateMipmaps=!1}else Ht?(le&&e.texStorage2D(i.TEXTURE_2D,gt,Tt,lt.width,lt.height),V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,lt.width,lt.height,pt,bt,lt.data)):e.texImage2D(i.TEXTURE_2D,0,Tt,lt.width,lt.height,0,pt,bt,lt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ht&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Tt,Wt[0].width,Wt[0].height,lt.depth);for(let tt=0,ct=Wt.length;tt<ct;tt++)if(Mt=Wt[tt],b.format!==tn)if(pt!==null)if(Ht){if(V)if(b.layerUpdates.size>0){const yt=bl(Mt.width,Mt.height,b.format,b.type);for(const vt of b.layerUpdates){const Bt=Mt.data.subarray(vt*yt/Mt.data.BYTES_PER_ELEMENT,(vt+1)*yt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,vt,Mt.width,Mt.height,1,pt,Bt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,Mt.width,Mt.height,lt.depth,pt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,tt,Tt,Mt.width,Mt.height,lt.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?V&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,tt,0,0,0,Mt.width,Mt.height,lt.depth,pt,bt,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,tt,Tt,Mt.width,Mt.height,lt.depth,0,pt,bt,Mt.data)}else{Ht&&le&&e.texStorage2D(i.TEXTURE_2D,gt,Tt,Wt[0].width,Wt[0].height);for(let tt=0,ct=Wt.length;tt<ct;tt++)Mt=Wt[tt],b.format!==tn?pt!==null?Ht?V&&e.compressedTexSubImage2D(i.TEXTURE_2D,tt,0,0,Mt.width,Mt.height,pt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,tt,Tt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?V&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,Mt.width,Mt.height,pt,bt,Mt.data):e.texImage2D(i.TEXTURE_2D,tt,Tt,Mt.width,Mt.height,0,pt,bt,Mt.data)}else if(b.isDataArrayTexture)if(Ht){if(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Tt,lt.width,lt.height,lt.depth),V)if(b.layerUpdates.size>0){const tt=bl(lt.width,lt.height,b.format,b.type);for(const ct of b.layerUpdates){const yt=lt.data.subarray(ct*tt/lt.data.BYTES_PER_ELEMENT,(ct+1)*tt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,lt.width,lt.height,1,pt,bt,yt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,pt,bt,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Tt,lt.width,lt.height,lt.depth,0,pt,bt,lt.data);else if(b.isData3DTexture)Ht?(le&&e.texStorage3D(i.TEXTURE_3D,gt,Tt,lt.width,lt.height,lt.depth),V&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,pt,bt,lt.data)):e.texImage3D(i.TEXTURE_3D,0,Tt,lt.width,lt.height,lt.depth,0,pt,bt,lt.data);else if(b.isFramebufferTexture){if(le)if(Ht)e.texStorage2D(i.TEXTURE_2D,gt,Tt,lt.width,lt.height);else{let tt=lt.width,ct=lt.height;for(let yt=0;yt<gt;yt++)e.texImage2D(i.TEXTURE_2D,yt,Tt,tt,ct,0,pt,bt,null),tt>>=1,ct>>=1}}else if(Wt.length>0){if(Ht&&le){const tt=Ct(Wt[0]);e.texStorage2D(i.TEXTURE_2D,gt,Tt,tt.width,tt.height)}for(let tt=0,ct=Wt.length;tt<ct;tt++)Mt=Wt[tt],Ht?V&&e.texSubImage2D(i.TEXTURE_2D,tt,0,0,pt,bt,Mt):e.texImage2D(i.TEXTURE_2D,tt,Tt,pt,bt,Mt);b.generateMipmaps=!1}else if(Ht){if(le){const tt=Ct(lt);e.texStorage2D(i.TEXTURE_2D,gt,Tt,tt.width,tt.height)}V&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,bt,lt)}else e.texImage2D(i.TEXTURE_2D,0,Tt,pt,bt,lt);f(b)&&p(rt),at.__version=X.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function k(L,b,$){if(b.image.length!==6)return;const rt=xt(L,b),Z=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+$);const X=n.get(Z);if(Z.version!==X.__version||rt===!0){e.activeTexture(i.TEXTURE0+$);const at=jt.getPrimaries(jt.workingColorSpace),st=b.colorSpace===yn?null:jt.getPrimaries(b.colorSpace),it=b.colorSpace===yn||at===st?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);const Pt=b.isCompressedTexture||b.image[0].isCompressedTexture,lt=b.image[0]&&b.image[0].isDataTexture,pt=[];for(let ct=0;ct<6;ct++)!Pt&&!lt?pt[ct]=_(b.image[ct],!0,s.maxCubemapSize):pt[ct]=lt?b.image[ct].image:b.image[ct],pt[ct]=re(b,pt[ct]);const bt=pt[0],Tt=o.convert(b.format,b.colorSpace),Mt=o.convert(b.type),Wt=y(b.internalFormat,Tt,Mt,b.colorSpace),Ht=b.isVideoTexture!==!0,le=X.__version===void 0||rt===!0,V=Z.dataReady;let gt=C(b,bt);dt(i.TEXTURE_CUBE_MAP,b);let tt;if(Pt){Ht&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Wt,bt.width,bt.height);for(let ct=0;ct<6;ct++){tt=pt[ct].mipmaps;for(let yt=0;yt<tt.length;yt++){const vt=tt[yt];b.format!==tn?Tt!==null?Ht?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,yt,0,0,vt.width,vt.height,Tt,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,yt,Wt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,yt,0,0,vt.width,vt.height,Tt,Mt,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,yt,Wt,vt.width,vt.height,0,Tt,Mt,vt.data)}}}else{if(tt=b.mipmaps,Ht&&le){tt.length>0&&gt++;const ct=Ct(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,Wt,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(lt){Ht?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,pt[ct].width,pt[ct].height,Tt,Mt,pt[ct].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Wt,pt[ct].width,pt[ct].height,0,Tt,Mt,pt[ct].data);for(let yt=0;yt<tt.length;yt++){const Bt=tt[yt].image[ct].image;Ht?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,yt+1,0,0,Bt.width,Bt.height,Tt,Mt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,yt+1,Wt,Bt.width,Bt.height,0,Tt,Mt,Bt.data)}}else{Ht?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Tt,Mt,pt[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,Wt,Tt,Mt,pt[ct]);for(let yt=0;yt<tt.length;yt++){const vt=tt[yt];Ht?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,yt+1,0,0,Tt,Mt,vt.image[ct]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,yt+1,Wt,Tt,Mt,vt.image[ct])}}}f(b)&&p(i.TEXTURE_CUBE_MAP),X.__version=Z.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Q(L,b,$,rt,Z,X){const at=o.convert($.format,$.colorSpace),st=o.convert($.type),it=y($.internalFormat,at,st,$.colorSpace),Pt=n.get(b),lt=n.get($);if(lt.__renderTarget=b,!Pt.__hasExternalTextures){const pt=Math.max(1,b.width>>X),bt=Math.max(1,b.height>>X);Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?e.texImage3D(Z,X,it,pt,bt,b.depth,0,at,st,null):e.texImage2D(Z,X,it,pt,bt,0,at,st,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),It(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,Z,lt.__webglTexture,0,Xt(b)):(Z===i.TEXTURE_2D||Z>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,Z,lt.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function et(L,b,$){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){const rt=b.depthTexture,Z=rt&&rt.isDepthTexture?rt.type:null,X=v(b.stencilBuffer,Z),at=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=Xt(b);It(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,st,X,b.width,b.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,st,X,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,X,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,at,i.RENDERBUFFER,L)}else{const rt=b.textures;for(let Z=0;Z<rt.length;Z++){const X=rt[Z],at=o.convert(X.format,X.colorSpace),st=o.convert(X.type),it=y(X.internalFormat,at,st,X.colorSpace),Pt=Xt(b);$&&It(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,it,b.width,b.height):It(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,it,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,it,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ft(L,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const rt=n.get(b.depthTexture);rt.__renderTarget=b,(!rt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),N(b.depthTexture,0);const Z=rt.__webglTexture,X=Xt(b);if(b.depthTexture.format===Ni)It(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Z,0);else if(b.depthTexture.format===Gi)It(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Z,0);else throw new Error("Unknown depthTexture format")}function At(L){const b=n.get(L),$=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){const rt=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),rt){const Z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,rt.removeEventListener("dispose",Z)};rt.addEventListener("dispose",Z),b.__depthDisposeCallback=Z}b.__boundDepthTexture=rt}if(L.depthTexture&&!b.__autoAllocateDepthBuffer){if($)throw new Error("target.depthTexture not supported in Cube render targets");ft(b.__webglFramebuffer,L)}else if($){b.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[rt]),b.__webglDepthbuffer[rt]===void 0)b.__webglDepthbuffer[rt]=i.createRenderbuffer(),et(b.__webglDepthbuffer[rt],L,!1);else{const Z=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,X)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),et(b.__webglDepthbuffer,L,!1);else{const rt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,Z)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(L,b,$){const rt=n.get(L);b!==void 0&&Q(rt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&At(L)}function Jt(L){const b=L.texture,$=n.get(L),rt=n.get(b);L.addEventListener("dispose",R);const Z=L.textures,X=L.isWebGLCubeRenderTarget===!0,at=Z.length>1;if(at||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=b.version,r.memory.textures++),X){$.__webglFramebuffer=[];for(let st=0;st<6;st++)if(b.mipmaps&&b.mipmaps.length>0){$.__webglFramebuffer[st]=[];for(let it=0;it<b.mipmaps.length;it++)$.__webglFramebuffer[st][it]=i.createFramebuffer()}else $.__webglFramebuffer[st]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){$.__webglFramebuffer=[];for(let st=0;st<b.mipmaps.length;st++)$.__webglFramebuffer[st]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(at)for(let st=0,it=Z.length;st<it;st++){const Pt=n.get(Z[st]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),r.memory.textures++)}if(L.samples>0&&It(L)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let st=0;st<Z.length;st++){const it=Z[st];$.__webglColorRenderbuffer[st]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[st]);const Pt=o.convert(it.format,it.colorSpace),lt=o.convert(it.type),pt=y(it.internalFormat,Pt,lt,it.colorSpace,L.isXRRenderTarget===!0),bt=Xt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,pt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+st,i.RENDERBUFFER,$.__webglColorRenderbuffer[st])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),et($.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),dt(i.TEXTURE_CUBE_MAP,b);for(let st=0;st<6;st++)if(b.mipmaps&&b.mipmaps.length>0)for(let it=0;it<b.mipmaps.length;it++)Q($.__webglFramebuffer[st][it],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,it);else Q($.__webglFramebuffer[st],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0);f(b)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(at){for(let st=0,it=Z.length;st<it;st++){const Pt=Z[st],lt=n.get(Pt);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture),dt(i.TEXTURE_2D,Pt),Q($.__webglFramebuffer,L,Pt,i.COLOR_ATTACHMENT0+st,i.TEXTURE_2D,0),f(Pt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let st=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(st=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,rt.__webglTexture),dt(st,b),b.mipmaps&&b.mipmaps.length>0)for(let it=0;it<b.mipmaps.length;it++)Q($.__webglFramebuffer[it],L,b,i.COLOR_ATTACHMENT0,st,it);else Q($.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,st,0);f(b)&&p(st),e.unbindTexture()}L.depthBuffer&&At(L)}function Gt(L){const b=L.textures;for(let $=0,rt=b.length;$<rt;$++){const Z=b[$];if(f(Z)){const X=S(L),at=n.get(Z).__webglTexture;e.bindTexture(X,at),p(X),e.unbindTexture()}}}const ae=[],F=[];function Ee(L){if(L.samples>0){if(It(L)===!1){const b=L.textures,$=L.width,rt=L.height;let Z=i.COLOR_BUFFER_BIT;const X=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=n.get(L),st=b.length>1;if(st)for(let it=0;it<b.length;it++)e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,at.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglFramebuffer);for(let it=0;it<b.length;it++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Z|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Z|=i.STENCIL_BUFFER_BIT)),st){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,at.__webglColorRenderbuffer[it]);const Pt=n.get(b[it]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Pt,0)}i.blitFramebuffer(0,0,$,rt,0,0,$,rt,Z,i.NEAREST),l===!0&&(ae.length=0,F.length=0,ae.push(i.COLOR_ATTACHMENT0+it),L.depthBuffer&&L.resolveDepthBuffer===!1&&(ae.push(X),F.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,F)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),st)for(let it=0;it<b.length;it++){e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.RENDERBUFFER,at.__webglColorRenderbuffer[it]);const Pt=n.get(b[it]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,at.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+it,i.TEXTURE_2D,Pt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,at.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Xt(L){return Math.min(s.maxSamples,L.samples)}function It(L){const b=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Rt(L){const b=r.render.frame;u.get(L)!==b&&(u.set(L,b),L.update())}function re(L,b){const $=L.colorSpace,rt=L.format,Z=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||$!==Wi&&$!==yn&&(jt.getTransfer($)===ie?(rt!==tn||Z!==Cn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",$)),b}function Ct(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=U,this.setTexture2D=N,this.setTexture2DArray=z,this.setTexture3D=H,this.setTextureCube=D,this.rebindTextures=Nt,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=At,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=It}function N0(i,t){function e(n,s=yn){let o;const r=jt.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===aa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===la)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_c)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===mc)return i.BYTE;if(n===gc)return i.SHORT;if(n===ps)return i.UNSIGNED_SHORT;if(n===ra)return i.INT;if(n===ii)return i.UNSIGNED_INT;if(n===un)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===vc)return i.ALPHA;if(n===xc)return i.RGB;if(n===tn)return i.RGBA;if(n===Mc)return i.LUMINANCE;if(n===yc)return i.LUMINANCE_ALPHA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===Gi)return i.DEPTH_STENCIL;if(n===ca)return i.RED;if(n===ha)return i.RED_INTEGER;if(n===Sc)return i.RG;if(n===ua)return i.RG_INTEGER;if(n===da)return i.RGBA_INTEGER;if(n===so||n===oo||n===ro||n===ao)if(r===ie)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===so)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ro)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ao)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===so)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ro)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ao)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===br||n===Tr||n===Ar||n===Cr)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===br)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Tr)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ar)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cr)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Rr||n===Pr||n===Dr)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Rr||n===Pr)return r===ie?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Dr)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Lr||n===Ir||n===Ur||n===Nr||n===Fr||n===Or||n===zr||n===Br||n===kr||n===Hr||n===Vr||n===Gr||n===Wr||n===Xr)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Lr)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ir)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ur)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Nr)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Fr)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Or)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zr)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Br)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kr)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Hr)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vr)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Gr)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Wr)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Xr)return r===ie?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lo||n===Yr||n===qr)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===lo)return r===ie?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yr)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qr)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wc||n===Zr||n===jr||n===$r)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===lo)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Zr)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===jr)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$r)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const F0={type:"move"};class ar{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new E,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new E),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new E,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new E),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const _ of t.hand.values()){const f=e.getJointPose(_,n),p=this._getHandJoint(c,_);f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=f.radius),p.visible=f!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],m=u.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&m>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(F0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const O0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z0=`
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

}`;class B0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ie,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ye({vertexShader:O0,fragmentShader:z0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new q(new Te(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class k0 extends ri{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",l=1,c=null,u=null,h=null,m=null,d=null,g=null;const _=new B0,f=e.getContextAttributes();let p=null,S=null;const y=[],v=[],C=new ht;let T=null;const R=new Ve;R.viewport=new ee;const w=new Ve;w.viewport=new ee;const M=[R,w],x=new od;let P=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let k=y[O];return k===void 0&&(k=new ar,y[O]=k),k.getTargetRaySpace()},this.getControllerGrip=function(O){let k=y[O];return k===void 0&&(k=new ar,y[O]=k),k.getGripSpace()},this.getHand=function(O){let k=y[O];return k===void 0&&(k=new ar,y[O]=k),k.getHandSpace()};function I(O){const k=v.indexOf(O.inputSource);if(k===-1)return;const Q=y[k];Q!==void 0&&(Q.update(O.inputSource,O.frame,c||r),Q.dispatchEvent({type:O.type,data:O.inputSource}))}function B(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",N);for(let O=0;O<y.length;O++){const k=v[O];k!==null&&(v[O]=null,y[O].disconnect(k))}P=null,U=null,_.reset(),t.setRenderTarget(p),d=null,m=null,h=null,s=null,S=null,xt.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){o=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){a=O,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(O){c=O},this.getBaseLayer=function(){return m!==null?m:d},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",B),s.addEventListener("inputsourceschange",N),f.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(C),s.enabledFeatures!==void 0&&s.enabledFeatures.includes("layers")){let Q=null,et=null,ft=null;f.depth&&(ft=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=f.stencil?Gi:Ni,et=f.stencil?Vi:ii);const At={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:o};h=new XRWebGLBinding(s,e),m=h.createProjectionLayer(At),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),S=new en(m.textureWidth,m.textureHeight,{format:tn,type:Cn,depthTexture:new Hc(m.textureWidth,m.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}else{const Q={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:o};d=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),S=new en(d.framebufferWidth,d.framebufferHeight,{format:tn,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(a),xt.setContext(s),xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function N(O){for(let k=0;k<O.removed.length;k++){const Q=O.removed[k],et=v.indexOf(Q);et>=0&&(v[et]=null,y[et].disconnect(Q))}for(let k=0;k<O.added.length;k++){const Q=O.added[k];let et=v.indexOf(Q);if(et===-1){for(let At=0;At<y.length;At++)if(At>=v.length){v.push(Q),et=At;break}else if(v[At]===null){v[At]=Q,et=At;break}if(et===-1)break}const ft=y[et];ft&&ft.connect(Q)}}const z=new E,H=new E;function D(O,k,Q){z.setFromMatrixPosition(k.matrixWorld),H.setFromMatrixPosition(Q.matrixWorld);const et=z.distanceTo(H),ft=k.projectionMatrix.elements,At=Q.projectionMatrix.elements,Nt=ft[14]/(ft[10]-1),Jt=ft[14]/(ft[10]+1),Gt=(ft[9]+1)/ft[5],ae=(ft[9]-1)/ft[5],F=(ft[8]-1)/ft[0],Ee=(At[8]+1)/At[0],Xt=Nt*F,It=Nt*Ee,Rt=et/(-F+Ee),re=Rt*-F;if(k.matrixWorld.decompose(O.position,O.quaternion,O.scale),O.translateX(re),O.translateZ(Rt),O.matrixWorld.compose(O.position,O.quaternion,O.scale),O.matrixWorldInverse.copy(O.matrixWorld).invert(),ft[10]===-1)O.projectionMatrix.copy(k.projectionMatrix),O.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{const Ct=Nt+Rt,L=Jt+Rt,b=Xt-re,$=It+(et-re),rt=Gt*Jt/L*Ct,Z=ae*Jt/L*Ct;O.projectionMatrix.makePerspective(b,$,rt,Z,Ct,L),O.projectionMatrixInverse.copy(O.projectionMatrix).invert()}}function G(O,k){k===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(k.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let k=O.near,Q=O.far;_.texture!==null&&(_.depthNear>0&&(k=_.depthNear),_.depthFar>0&&(Q=_.depthFar)),x.near=w.near=R.near=k,x.far=w.far=R.far=Q,(P!==x.near||U!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),P=x.near,U=x.far),R.layers.mask=O.layers.mask|2,w.layers.mask=O.layers.mask|4,x.layers.mask=R.layers.mask|w.layers.mask;const et=O.parent,ft=x.cameras;G(x,et);for(let At=0;At<ft.length;At++)G(ft[At],et);ft.length===2?D(x,R,w):x.projectionMatrix.copy(R.projectionMatrix),j(O,x,et)};function j(O,k,Q){Q===null?O.matrix.copy(k.matrixWorld):(O.matrix.copy(Q.matrixWorld),O.matrix.invert(),O.matrix.multiply(k.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(k.projectionMatrix),O.projectionMatrixInverse.copy(k.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=ms*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(m===null&&d===null))return l},this.setFoveation=function(O){l=O,m!==null&&(m.fixedFoveation=O),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=O)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(x)};let nt=null;function dt(O,k){if(u=k.getViewerPose(c||r),g=k,u!==null){const Q=u.views;d!==null&&(t.setRenderTargetFramebuffer(S,d.framebuffer),t.setRenderTarget(S));let et=!1;Q.length!==x.cameras.length&&(x.cameras.length=0,et=!0);for(let At=0;At<Q.length;At++){const Nt=Q[At];let Jt=null;if(d!==null)Jt=d.getViewport(Nt);else{const ae=h.getViewSubImage(m,Nt);Jt=ae.viewport,At===0&&(t.setRenderTargetTextures(S,ae.colorTexture,m.ignoreDepthValues?void 0:ae.depthStencilTexture),t.setRenderTarget(S))}let Gt=M[At];Gt===void 0&&(Gt=new Ve,Gt.layers.enable(At),Gt.viewport=new ee,M[At]=Gt),Gt.matrix.fromArray(Nt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Nt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(Jt.x,Jt.y,Jt.width,Jt.height),At===0&&(x.matrix.copy(Gt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),et===!0&&x.cameras.push(Gt)}const ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")){const At=h.getDepthInformation(Q[0]);At&&At.isValid&&At.texture&&_.init(t,At,s.renderState)}}for(let Q=0;Q<y.length;Q++){const et=v[Q],ft=y[Q];et!==null&&ft!==void 0&&ft.update(et,k,c||r)}nt&&nt(O,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),g=null}const xt=new Yc;xt.setAnimationLoop(dt),this.setAnimationLoop=function(O){nt=O},this.dispose=function(){}}}const $n=new dn,H0=new Kt;function V0(i,t){function e(f,p){f.matrixAutoUpdate===!0&&f.updateMatrix(),p.value.copy(f.matrix)}function n(f,p){p.color.getRGB(f.fogColor.value,Ic(i)),p.isFog?(f.fogNear.value=p.near,f.fogFar.value=p.far):p.isFogExp2&&(f.fogDensity.value=p.density)}function s(f,p,S,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?o(f,p):p.isMeshToonMaterial?(o(f,p),h(f,p)):p.isMeshPhongMaterial?(o(f,p),u(f,p)):p.isMeshStandardMaterial?(o(f,p),m(f,p),p.isMeshPhysicalMaterial&&d(f,p,v)):p.isMeshMatcapMaterial?(o(f,p),g(f,p)):p.isMeshDepthMaterial?o(f,p):p.isMeshDistanceMaterial?(o(f,p),_(f,p)):p.isMeshNormalMaterial?o(f,p):p.isLineBasicMaterial?(r(f,p),p.isLineDashedMaterial&&a(f,p)):p.isPointsMaterial?l(f,p,S,y):p.isSpriteMaterial?c(f,p):p.isShadowMaterial?(f.color.value.copy(p.color),f.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function o(f,p){f.opacity.value=p.opacity,p.color&&f.diffuse.value.copy(p.color),p.emissive&&f.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.bumpMap&&(f.bumpMap.value=p.bumpMap,e(p.bumpMap,f.bumpMapTransform),f.bumpScale.value=p.bumpScale,p.side===ze&&(f.bumpScale.value*=-1)),p.normalMap&&(f.normalMap.value=p.normalMap,e(p.normalMap,f.normalMapTransform),f.normalScale.value.copy(p.normalScale),p.side===ze&&f.normalScale.value.negate()),p.displacementMap&&(f.displacementMap.value=p.displacementMap,e(p.displacementMap,f.displacementMapTransform),f.displacementScale.value=p.displacementScale,f.displacementBias.value=p.displacementBias),p.emissiveMap&&(f.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,f.emissiveMapTransform)),p.specularMap&&(f.specularMap.value=p.specularMap,e(p.specularMap,f.specularMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest);const S=t.get(p),y=S.envMap,v=S.envMapRotation;y&&(f.envMap.value=y,$n.copy(v),$n.x*=-1,$n.y*=-1,$n.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),f.envMapRotation.value.setFromMatrix4(H0.makeRotationFromEuler($n)),f.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=p.reflectivity,f.ior.value=p.ior,f.refractionRatio.value=p.refractionRatio),p.lightMap&&(f.lightMap.value=p.lightMap,f.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,f.lightMapTransform)),p.aoMap&&(f.aoMap.value=p.aoMap,f.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,f.aoMapTransform))}function r(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform))}function a(f,p){f.dashSize.value=p.dashSize,f.totalSize.value=p.dashSize+p.gapSize,f.scale.value=p.scale}function l(f,p,S,y){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.size.value=p.size*S,f.scale.value=y*.5,p.map&&(f.map.value=p.map,e(p.map,f.uvTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function c(f,p){f.diffuse.value.copy(p.color),f.opacity.value=p.opacity,f.rotation.value=p.rotation,p.map&&(f.map.value=p.map,e(p.map,f.mapTransform)),p.alphaMap&&(f.alphaMap.value=p.alphaMap,e(p.alphaMap,f.alphaMapTransform)),p.alphaTest>0&&(f.alphaTest.value=p.alphaTest)}function u(f,p){f.specular.value.copy(p.specular),f.shininess.value=Math.max(p.shininess,1e-4)}function h(f,p){p.gradientMap&&(f.gradientMap.value=p.gradientMap)}function m(f,p){f.metalness.value=p.metalness,p.metalnessMap&&(f.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,f.metalnessMapTransform)),f.roughness.value=p.roughness,p.roughnessMap&&(f.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,f.roughnessMapTransform)),p.envMap&&(f.envMapIntensity.value=p.envMapIntensity)}function d(f,p,S){f.ior.value=p.ior,p.sheen>0&&(f.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),f.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(f.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,f.sheenColorMapTransform)),p.sheenRoughnessMap&&(f.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,f.sheenRoughnessMapTransform))),p.clearcoat>0&&(f.clearcoat.value=p.clearcoat,f.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(f.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,f.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(f.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===ze&&f.clearcoatNormalScale.value.negate())),p.dispersion>0&&(f.dispersion.value=p.dispersion),p.iridescence>0&&(f.iridescence.value=p.iridescence,f.iridescenceIOR.value=p.iridescenceIOR,f.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(f.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,f.iridescenceMapTransform)),p.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),p.transmission>0&&(f.transmission.value=p.transmission,f.transmissionSamplerMap.value=S.texture,f.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(f.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,f.transmissionMapTransform)),f.thickness.value=p.thickness,p.thicknessMap&&(f.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=p.attenuationDistance,f.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(f.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(f.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=p.specularIntensity,f.specularColor.value.copy(p.specularColor),p.specularColorMap&&(f.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,f.specularColorMapTransform)),p.specularIntensityMap&&(f.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,p){p.matcap&&(f.matcap.value=p.matcap)}function _(f,p){const S=t.get(p).light;f.referencePosition.value.setFromMatrixPosition(S.matrixWorld),f.nearDistance.value=S.shadow.camera.near,f.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function G0(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(S,y){const v=y.program;n.uniformBlockBinding(S,v)}function c(S,y){let v=s[S.id];v===void 0&&(g(S),v=u(S),s[S.id]=v,S.addEventListener("dispose",f));const C=y.program;n.updateUBOMapping(S,C);const T=t.render.frame;o[S.id]!==T&&(m(S),o[S.id]=T)}function u(S){const y=h();S.__bindingPointIndex=y;const v=i.createBuffer(),C=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,v),v}function h(){for(let S=0;S<a;S++)if(r.indexOf(S)===-1)return r.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(S){const y=s[S.id],v=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let T=0,R=v.length;T<R;T++){const w=Array.isArray(v[T])?v[T]:[v[T]];for(let M=0,x=w.length;M<x;M++){const P=w[M];if(d(P,T,M,C)===!0){const U=P.__offset,I=Array.isArray(P.value)?P.value:[P.value];let B=0;for(let N=0;N<I.length;N++){const z=I[N],H=_(z);typeof z=="number"||typeof z=="boolean"?(P.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,U+B,P.__data)):z.isMatrix3?(P.__data[0]=z.elements[0],P.__data[1]=z.elements[1],P.__data[2]=z.elements[2],P.__data[3]=0,P.__data[4]=z.elements[3],P.__data[5]=z.elements[4],P.__data[6]=z.elements[5],P.__data[7]=0,P.__data[8]=z.elements[6],P.__data[9]=z.elements[7],P.__data[10]=z.elements[8],P.__data[11]=0):(z.toArray(P.__data,B),B+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(S,y,v,C){const T=S.value,R=y+"_"+v;if(C[R]===void 0)return typeof T=="number"||typeof T=="boolean"?C[R]=T:C[R]=T.clone(),!0;{const w=C[R];if(typeof T=="number"||typeof T=="boolean"){if(w!==T)return C[R]=T,!0}else if(w.equals(T)===!1)return w.copy(T),!0}return!1}function g(S){const y=S.uniforms;let v=0;const C=16;for(let R=0,w=y.length;R<w;R++){const M=Array.isArray(y[R])?y[R]:[y[R]];for(let x=0,P=M.length;x<P;x++){const U=M[x],I=Array.isArray(U.value)?U.value:[U.value];for(let B=0,N=I.length;B<N;B++){const z=I[B],H=_(z),D=v%C,G=D%H.boundary,j=D+G;v+=G,j!==0&&C-j<H.storage&&(v+=C-j),U.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=v,v+=H.storage}}}const T=v%C;return T>0&&(v+=C-T),S.__size=v,S.__cache={},this}function _(S){const y={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function f(S){const y=S.target;y.removeEventListener("dispose",f);const v=r.indexOf(y.__bindingPointIndex);r.splice(v,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete o[y.id]}function p(){for(const S in s)i.deleteBuffer(s[S]);r=[],s={},o={}}return{bind:l,update:c,dispose:p}}class W0{constructor(t={}){const{canvas:e=ru(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=r;const g=new Uint32Array(4),_=new Int32Array(4);let f=null,p=null;const S=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Le,this.toneMapping=Bn,this.toneMappingExposure=1;const v=this;let C=!1,T=0,R=0,w=null,M=-1,x=null;const P=new ee,U=new ee;let I=null;const B=new ot(0);let N=0,z=e.width,H=e.height,D=1,G=null,j=null;const nt=new ee(0,0,z,H),dt=new ee(0,0,z,H);let xt=!1;const O=new ga;let k=!1,Q=!1;this.transmissionResolutionScale=1;const et=new Kt,ft=new Kt,At=new E,Nt=new ee,Jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gt=!1;function ae(){return w===null?D:1}let F=n;function Ee(A,W){return e.getContext(A,W)}try{const A={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${sa}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",yt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),F===null){const W="webgl2";if(F=Ee(W,A),F===null)throw Ee(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Xt,It,Rt,re,Ct,L,b,$,rt,Z,X,at,st,it,Pt,lt,pt,bt,Tt,Mt,Wt,Ht,le,V;function gt(){Xt=new Qp(F),Xt.init(),Ht=new N0(F,Xt),It=new qp(F,Xt,t,Ht),Rt=new I0(F,Xt),It.reverseDepthBuffer&&m&&Rt.buffers.depth.setReversed(!0),re=new nm(F),Ct=new M0,L=new U0(F,Xt,Rt,Ct,It,Ht,re),b=new jp(v),$=new Jp(v),rt=new ld(F),le=new Xp(F,rt),Z=new tm(F,rt,re,le),X=new sm(F,Z,rt,re),Tt=new im(F,It,L),lt=new Zp(Ct),at=new x0(v,b,$,Xt,It,le,lt),st=new V0(v,Ct),it=new S0,Pt=new C0(Xt),bt=new Wp(v,b,$,Rt,X,d,l),pt=new D0(v,X,It),V=new G0(F,re,It,Rt),Mt=new Yp(F,Xt,re),Wt=new em(F,Xt,re),re.programs=at.programs,v.capabilities=It,v.extensions=Xt,v.properties=Ct,v.renderLists=it,v.shadowMap=pt,v.state=Rt,v.info=re}gt();const tt=new k0(v,F);this.xr=tt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const A=Xt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Xt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(A){A!==void 0&&(D=A,this.setSize(z,H,!1))},this.getSize=function(A){return A.set(z,H)},this.setSize=function(A,W,K=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=A,H=W,e.width=Math.floor(A*D),e.height=Math.floor(W*D),K===!0&&(e.style.width=A+"px",e.style.height=W+"px"),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(z*D,H*D).floor()},this.setDrawingBufferSize=function(A,W,K){z=A,H=W,D=K,e.width=Math.floor(A*K),e.height=Math.floor(W*K),this.setViewport(0,0,A,W)},this.getCurrentViewport=function(A){return A.copy(P)},this.getViewport=function(A){return A.copy(nt)},this.setViewport=function(A,W,K,J){A.isVector4?nt.set(A.x,A.y,A.z,A.w):nt.set(A,W,K,J),Rt.viewport(P.copy(nt).multiplyScalar(D).round())},this.getScissor=function(A){return A.copy(dt)},this.setScissor=function(A,W,K,J){A.isVector4?dt.set(A.x,A.y,A.z,A.w):dt.set(A,W,K,J),Rt.scissor(U.copy(dt).multiplyScalar(D).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(A){Rt.setScissorTest(xt=A)},this.setOpaqueSort=function(A){G=A},this.setTransparentSort=function(A){j=A},this.getClearColor=function(A){return A.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor.apply(bt,arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha.apply(bt,arguments)},this.clear=function(A=!0,W=!0,K=!0){let J=0;if(A){let Y=!1;if(w!==null){const ut=w.texture.format;Y=ut===da||ut===ua||ut===ha}if(Y){const ut=w.texture.type,_t=ut===Cn||ut===ii||ut===ps||ut===Vi||ut===aa||ut===la,wt=bt.getClearColor(),Et=bt.getClearAlpha(),Ft=wt.r,Ot=wt.g,Dt=wt.b;_t?(g[0]=Ft,g[1]=Ot,g[2]=Dt,g[3]=Et,F.clearBufferuiv(F.COLOR,0,g)):(_[0]=Ft,_[1]=Ot,_[2]=Dt,_[3]=Et,F.clearBufferiv(F.COLOR,0,_))}else J|=F.COLOR_BUFFER_BIT}W&&(J|=F.DEPTH_BUFFER_BIT),K&&(J|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",yt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),bt.dispose(),it.dispose(),Pt.dispose(),Ct.dispose(),b.dispose(),$.dispose(),X.dispose(),le.dispose(),V.dispose(),at.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",Da),tt.removeEventListener("sessionend",La),Gn.stop()};function ct(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function yt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const A=re.autoReset,W=pt.enabled,K=pt.autoUpdate,J=pt.needsUpdate,Y=pt.type;gt(),re.autoReset=A,pt.enabled=W,pt.autoUpdate=K,pt.needsUpdate=J,pt.type=Y}function vt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Bt(A){const W=A.target;W.removeEventListener("dispose",Bt),ue(W)}function ue(A){Ce(A),Ct.remove(A)}function Ce(A){const W=Ct.get(A).programs;W!==void 0&&(W.forEach(function(K){at.releaseProgram(K)}),A.isShaderMaterial&&at.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,K,J,Y,ut){W===null&&(W=Jt);const _t=Y.isMesh&&Y.matrixWorld.determinant()<0,wt=sh(A,W,K,J,Y);Rt.setMaterial(J,_t);let Et=K.index,Ft=1;if(J.wireframe===!0){if(Et=Z.getWireframeAttribute(K),Et===void 0)return;Ft=2}const Ot=K.drawRange,Dt=K.attributes.position;let Zt=Ot.start*Ft,Qt=(Ot.start+Ot.count)*Ft;ut!==null&&(Zt=Math.max(Zt,ut.start*Ft),Qt=Math.min(Qt,(ut.start+ut.count)*Ft)),Et!==null?(Zt=Math.max(Zt,0),Qt=Math.min(Qt,Et.count)):Dt!=null&&(Zt=Math.max(Zt,0),Qt=Math.min(Qt,Dt.count));const ge=Qt-Zt;if(ge<0||ge===1/0)return;le.setup(Y,J,wt,K,Et);let de,$t=Mt;if(Et!==null&&(de=rt.get(Et),$t=Wt,$t.setIndex(de)),Y.isMesh)J.wireframe===!0?(Rt.setLineWidth(J.wireframeLinewidth*ae()),$t.setMode(F.LINES)):$t.setMode(F.TRIANGLES);else if(Y.isLine){let Lt=J.linewidth;Lt===void 0&&(Lt=1),Rt.setLineWidth(Lt*ae()),Y.isLineSegments?$t.setMode(F.LINES):Y.isLineLoop?$t.setMode(F.LINE_LOOP):$t.setMode(F.LINE_STRIP)}else Y.isPoints?$t.setMode(F.POINTS):Y.isSprite&&$t.setMode(F.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)$t.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))$t.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const Lt=Y._multiDrawStarts,Ae=Y._multiDrawCounts,te=Y._multiDrawCount,sn=Et?rt.get(Et).bytesPerElement:1,ci=Ct.get(J).currentProgram.getUniforms();for(let Xe=0;Xe<te;Xe++)ci.setValue(F,"_gl_DrawID",Xe),$t.render(Lt[Xe]/sn,Ae[Xe])}else if(Y.isInstancedMesh)$t.renderInstances(Zt,ge,Y.count);else if(K.isInstancedBufferGeometry){const Lt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ae=Math.min(K.instanceCount,Lt);$t.renderInstances(Zt,ge,Ae)}else $t.render(Zt,ge)};function ne(A,W,K){A.transparent===!0&&A.side===pe&&A.forceSinglePass===!1?(A.side=ze,A.needsUpdate=!0,Ms(A,W,K),A.side=kn,A.needsUpdate=!0,Ms(A,W,K),A.side=pe):Ms(A,W,K)}this.compile=function(A,W,K=null){K===null&&(K=A),p=Pt.get(K),p.init(W),y.push(p),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(W.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),A!==K&&A.traverseVisible(function(Y){Y.isLight&&Y.layers.test(W.layers)&&(p.pushLight(Y),Y.castShadow&&p.pushShadow(Y))}),p.setupLights();const J=new Set;return A.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const ut=Y.material;if(ut)if(Array.isArray(ut))for(let _t=0;_t<ut.length;_t++){const wt=ut[_t];ne(wt,K,Y),J.add(wt)}else ne(ut,K,Y),J.add(ut)}),y.pop(),p=null,J},this.compileAsync=function(A,W,K=null){const J=this.compile(A,W,K);return new Promise(Y=>{function ut(){if(J.forEach(function(_t){Ct.get(_t).currentProgram.isReady()&&J.delete(_t)}),J.size===0){Y(A);return}setTimeout(ut,10)}Xt.get("KHR_parallel_shader_compile")!==null?ut():setTimeout(ut,10)})};let nn=null;function fn(A){nn&&nn(A)}function Da(){Gn.stop()}function La(){Gn.start()}const Gn=new Yc;Gn.setAnimationLoop(fn),typeof self<"u"&&Gn.setContext(self),this.setAnimationLoop=function(A){nn=A,tt.setAnimationLoop(A),A===null?Gn.stop():Gn.start()},tt.addEventListener("sessionstart",Da),tt.addEventListener("sessionend",La),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(W),W=tt.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,W,w),p=Pt.get(A,y.length),p.init(W),y.push(p),ft.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),O.setFromProjectionMatrix(ft),Q=this.localClippingEnabled,k=lt.init(this.clippingPlanes,Q),f=it.get(A,S.length),f.init(),S.push(f),tt.enabled===!0&&tt.isPresenting===!0){const ut=v.xr.getDepthSensingMesh();ut!==null&&bo(ut,W,-1/0,v.sortObjects)}bo(A,W,0,v.sortObjects),f.finish(),v.sortObjects===!0&&f.sort(G,j),Gt=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,Gt&&bt.addToRenderList(f,A),this.info.render.frame++,k===!0&&lt.beginShadows();const K=p.state.shadowsArray;pt.render(K,A,W),k===!0&&lt.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=f.opaque,Y=f.transmissive;if(p.setupLights(),W.isArrayCamera){const ut=W.cameras;if(Y.length>0)for(let _t=0,wt=ut.length;_t<wt;_t++){const Et=ut[_t];Ua(J,Y,A,Et)}Gt&&bt.render(A);for(let _t=0,wt=ut.length;_t<wt;_t++){const Et=ut[_t];Ia(f,A,Et,Et.viewport)}}else Y.length>0&&Ua(J,Y,A,W),Gt&&bt.render(A),Ia(f,A,W);w!==null&&R===0&&(L.updateMultisampleRenderTarget(w),L.updateRenderTargetMipmap(w)),A.isScene===!0&&A.onAfterRender(v,A,W),le.resetDefaultState(),M=-1,x=null,y.pop(),y.length>0?(p=y[y.length-1],k===!0&&lt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?f=S[S.length-1]:f=null};function bo(A,W,K,J){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)K=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||O.intersectsSprite(A)){J&&Nt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ft);const _t=X.update(A),wt=A.material;wt.visible&&f.push(A,_t,wt,K,Nt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||O.intersectsObject(A))){const _t=X.update(A),wt=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Nt.copy(A.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Nt.copy(_t.boundingSphere.center)),Nt.applyMatrix4(A.matrixWorld).applyMatrix4(ft)),Array.isArray(wt)){const Et=_t.groups;for(let Ft=0,Ot=Et.length;Ft<Ot;Ft++){const Dt=Et[Ft],Zt=wt[Dt.materialIndex];Zt&&Zt.visible&&f.push(A,_t,Zt,K,Nt.z,Dt)}}else wt.visible&&f.push(A,_t,wt,K,Nt.z,null)}}const ut=A.children;for(let _t=0,wt=ut.length;_t<wt;_t++)bo(ut[_t],W,K,J)}function Ia(A,W,K,J){const Y=A.opaque,ut=A.transmissive,_t=A.transparent;p.setupLightsView(K),k===!0&&lt.setGlobalState(v.clippingPlanes,K),J&&Rt.viewport(P.copy(J)),Y.length>0&&xs(Y,W,K),ut.length>0&&xs(ut,W,K),_t.length>0&&xs(_t,W,K),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Ua(A,W,K,J){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new en(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?bn:Cn,minFilter:ni,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:jt.workingColorSpace}));const ut=p.state.transmissionRenderTarget[J.id],_t=J.viewport||P;ut.setSize(_t.z*v.transmissionResolutionScale,_t.w*v.transmissionResolutionScale);const wt=v.getRenderTarget();v.setRenderTarget(ut),v.getClearColor(B),N=v.getClearAlpha(),N<1&&v.setClearColor(16777215,.5),v.clear(),Gt&&bt.render(K);const Et=v.toneMapping;v.toneMapping=Bn;const Ft=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),k===!0&&lt.setGlobalState(v.clippingPlanes,J),xs(A,K,J),L.updateMultisampleRenderTarget(ut),L.updateRenderTargetMipmap(ut),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let Dt=0,Zt=W.length;Dt<Zt;Dt++){const Qt=W[Dt],ge=Qt.object,de=Qt.geometry,$t=Qt.material,Lt=Qt.group;if($t.side===pe&&ge.layers.test(J.layers)){const Ae=$t.side;$t.side=ze,$t.needsUpdate=!0,Na(ge,K,J,de,$t,Lt),$t.side=Ae,$t.needsUpdate=!0,Ot=!0}}Ot===!0&&(L.updateMultisampleRenderTarget(ut),L.updateRenderTargetMipmap(ut))}v.setRenderTarget(wt),v.setClearColor(B,N),Ft!==void 0&&(J.viewport=Ft),v.toneMapping=Et}function xs(A,W,K){const J=W.isScene===!0?W.overrideMaterial:null;for(let Y=0,ut=A.length;Y<ut;Y++){const _t=A[Y],wt=_t.object,Et=_t.geometry,Ft=J===null?_t.material:J,Ot=_t.group;wt.layers.test(K.layers)&&Na(wt,W,K,Et,Ft,Ot)}}function Na(A,W,K,J,Y,ut){A.onBeforeRender(v,W,K,J,Y,ut),A.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Y.onBeforeRender(v,W,K,J,A,ut),Y.transparent===!0&&Y.side===pe&&Y.forceSinglePass===!1?(Y.side=ze,Y.needsUpdate=!0,v.renderBufferDirect(K,W,J,Y,A,ut),Y.side=kn,Y.needsUpdate=!0,v.renderBufferDirect(K,W,J,Y,A,ut),Y.side=pe):v.renderBufferDirect(K,W,J,Y,A,ut),A.onAfterRender(v,W,K,J,Y,ut)}function Ms(A,W,K){W.isScene!==!0&&(W=Jt);const J=Ct.get(A),Y=p.state.lights,ut=p.state.shadowsArray,_t=Y.state.version,wt=at.getParameters(A,Y.state,ut,W,K),Et=at.getProgramCacheKey(wt);let Ft=J.programs;J.environment=A.isMeshStandardMaterial?W.environment:null,J.fog=W.fog,J.envMap=(A.isMeshStandardMaterial?$:b).get(A.envMap||J.environment),J.envMapRotation=J.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,Ft===void 0&&(A.addEventListener("dispose",Bt),Ft=new Map,J.programs=Ft);let Ot=Ft.get(Et);if(Ot!==void 0){if(J.currentProgram===Ot&&J.lightsStateVersion===_t)return Oa(A,wt),Ot}else wt.uniforms=at.getUniforms(A),A.onBeforeCompile(wt,v),Ot=at.acquireProgram(wt,Et),Ft.set(Et,Ot),J.uniforms=wt.uniforms;const Dt=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Dt.clippingPlanes=lt.uniform),Oa(A,wt),J.needsLights=rh(A),J.lightsStateVersion=_t,J.needsLights&&(Dt.ambientLightColor.value=Y.state.ambient,Dt.lightProbe.value=Y.state.probe,Dt.directionalLights.value=Y.state.directional,Dt.directionalLightShadows.value=Y.state.directionalShadow,Dt.spotLights.value=Y.state.spot,Dt.spotLightShadows.value=Y.state.spotShadow,Dt.rectAreaLights.value=Y.state.rectArea,Dt.ltc_1.value=Y.state.rectAreaLTC1,Dt.ltc_2.value=Y.state.rectAreaLTC2,Dt.pointLights.value=Y.state.point,Dt.pointLightShadows.value=Y.state.pointShadow,Dt.hemisphereLights.value=Y.state.hemi,Dt.directionalShadowMap.value=Y.state.directionalShadowMap,Dt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Dt.spotShadowMap.value=Y.state.spotShadowMap,Dt.spotLightMatrix.value=Y.state.spotLightMatrix,Dt.spotLightMap.value=Y.state.spotLightMap,Dt.pointShadowMap.value=Y.state.pointShadowMap,Dt.pointShadowMatrix.value=Y.state.pointShadowMatrix),J.currentProgram=Ot,J.uniformsList=null,Ot}function Fa(A){if(A.uniformsList===null){const W=A.currentProgram.getUniforms();A.uniformsList=co.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function Oa(A,W){const K=Ct.get(A);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function sh(A,W,K,J,Y){W.isScene!==!0&&(W=Jt),L.resetTextureUnits();const ut=W.fog,_t=J.isMeshStandardMaterial?W.environment:null,wt=w===null?v.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:Wi,Et=(J.isMeshStandardMaterial?$:b).get(J.envMap||_t),Ft=J.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Ot=!!K.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Dt=!!K.morphAttributes.position,Zt=!!K.morphAttributes.normal,Qt=!!K.morphAttributes.color;let ge=Bn;J.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ge=v.toneMapping);const de=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,$t=de!==void 0?de.length:0,Lt=Ct.get(J),Ae=p.state.lights;if(k===!0&&(Q===!0||A!==x)){const Ne=A===x&&J.id===M;lt.setState(J,A,Ne)}let te=!1;J.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Ae.state.version||Lt.outputColorSpace!==wt||Y.isBatchedMesh&&Lt.batching===!1||!Y.isBatchedMesh&&Lt.batching===!0||Y.isBatchedMesh&&Lt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&Lt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&Lt.instancing===!1||!Y.isInstancedMesh&&Lt.instancing===!0||Y.isSkinnedMesh&&Lt.skinning===!1||!Y.isSkinnedMesh&&Lt.skinning===!0||Y.isInstancedMesh&&Lt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Lt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Lt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Lt.instancingMorph===!1&&Y.morphTexture!==null||Lt.envMap!==Et||J.fog===!0&&Lt.fog!==ut||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==lt.numPlanes||Lt.numIntersection!==lt.numIntersection)||Lt.vertexAlphas!==Ft||Lt.vertexTangents!==Ot||Lt.morphTargets!==Dt||Lt.morphNormals!==Zt||Lt.morphColors!==Qt||Lt.toneMapping!==ge||Lt.morphTargetsCount!==$t)&&(te=!0):(te=!0,Lt.__version=J.version);let sn=Lt.currentProgram;te===!0&&(sn=Ms(J,W,Y));let ci=!1,Xe=!1,ji=!1;const ce=sn.getUniforms(),je=Lt.uniforms;if(Rt.useProgram(sn.program)&&(ci=!0,Xe=!0,ji=!0),J.id!==M&&(M=J.id,Xe=!0),ci||x!==A){Rt.buffers.depth.getReversed()?(et.copy(A.projectionMatrix),lu(et),cu(et),ce.setValue(F,"projectionMatrix",et)):ce.setValue(F,"projectionMatrix",A.projectionMatrix),ce.setValue(F,"viewMatrix",A.matrixWorldInverse);const Be=ce.map.cameraPosition;Be!==void 0&&Be.setValue(F,At.setFromMatrixPosition(A.matrixWorld)),It.logarithmicDepthBuffer&&ce.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ce.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),x!==A&&(x=A,Xe=!0,ji=!0)}if(Y.isSkinnedMesh){ce.setOptional(F,Y,"bindMatrix"),ce.setOptional(F,Y,"bindMatrixInverse");const Ne=Y.skeleton;Ne&&(Ne.boneTexture===null&&Ne.computeBoneTexture(),ce.setValue(F,"boneTexture",Ne.boneTexture,L))}Y.isBatchedMesh&&(ce.setOptional(F,Y,"batchingTexture"),ce.setValue(F,"batchingTexture",Y._matricesTexture,L),ce.setOptional(F,Y,"batchingIdTexture"),ce.setValue(F,"batchingIdTexture",Y._indirectTexture,L),ce.setOptional(F,Y,"batchingColorTexture"),Y._colorsTexture!==null&&ce.setValue(F,"batchingColorTexture",Y._colorsTexture,L));const $e=K.morphAttributes;if(($e.position!==void 0||$e.normal!==void 0||$e.color!==void 0)&&Tt.update(Y,K,sn),(Xe||Lt.receiveShadow!==Y.receiveShadow)&&(Lt.receiveShadow=Y.receiveShadow,ce.setValue(F,"receiveShadow",Y.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(je.envMap.value=Et,je.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&W.environment!==null&&(je.envMapIntensity.value=W.environmentIntensity),Xe&&(ce.setValue(F,"toneMappingExposure",v.toneMappingExposure),Lt.needsLights&&oh(je,ji),ut&&J.fog===!0&&st.refreshFogUniforms(je,ut),st.refreshMaterialUniforms(je,J,D,H,p.state.transmissionRenderTarget[A.id]),co.upload(F,Fa(Lt),je,L)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(co.upload(F,Fa(Lt),je,L),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ce.setValue(F,"center",Y.center),ce.setValue(F,"modelViewMatrix",Y.modelViewMatrix),ce.setValue(F,"normalMatrix",Y.normalMatrix),ce.setValue(F,"modelMatrix",Y.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Ne=J.uniformsGroups;for(let Be=0,To=Ne.length;Be<To;Be++){const Wn=Ne[Be];V.update(Wn,sn),V.bind(Wn,sn)}}return sn}function oh(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function rh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(A,W,K){Ct.get(A.texture).__webglTexture=W,Ct.get(A.depthTexture).__webglTexture=K;const J=Ct.get(A);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=K===void 0,J.__autoAllocateDepthBuffer||Xt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,W){const K=Ct.get(A);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0};const ah=F.createFramebuffer();this.setRenderTarget=function(A,W=0,K=0){w=A,T=W,R=K;let J=!0,Y=null,ut=!1,_t=!1;if(A){const Et=Ct.get(A);if(Et.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(F.FRAMEBUFFER,null),J=!1;else if(Et.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(Et.__hasExternalTextures)L.rebindTextures(A,Ct.get(A.texture).__webglTexture,Ct.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Dt=A.depthTexture;if(Et.__boundDepthTexture!==Dt){if(Dt!==null&&Ct.has(Dt)&&(A.width!==Dt.image.width||A.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const Ft=A.texture;(Ft.isData3DTexture||Ft.isDataArrayTexture||Ft.isCompressedArrayTexture)&&(_t=!0);const Ot=Ct.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ot[W])?Y=Ot[W][K]:Y=Ot[W],ut=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?Y=Ct.get(A).__webglMultisampledFramebuffer:Array.isArray(Ot)?Y=Ot[K]:Y=Ot,P.copy(A.viewport),U.copy(A.scissor),I=A.scissorTest}else P.copy(nt).multiplyScalar(D).floor(),U.copy(dt).multiplyScalar(D).floor(),I=xt;if(K!==0&&(Y=ah),Rt.bindFramebuffer(F.FRAMEBUFFER,Y)&&J&&Rt.drawBuffers(A,Y),Rt.viewport(P),Rt.scissor(U),Rt.setScissorTest(I),ut){const Et=Ct.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+W,Et.__webglTexture,K)}else if(_t){const Et=Ct.get(A.texture),Ft=W;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,Et.__webglTexture,K,Ft)}else if(A!==null&&K!==0){const Et=Ct.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Et.__webglTexture,K)}M=-1},this.readRenderTargetPixels=function(A,W,K,J,Y,ut,_t){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt){Rt.bindFramebuffer(F.FRAMEBUFFER,wt);try{const Et=A.texture,Ft=Et.format,Ot=Et.type;if(!It.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-J&&K>=0&&K<=A.height-Y&&F.readPixels(W,K,J,Y,Ht.convert(Ft),Ht.convert(Ot),ut)}finally{const Et=w!==null?Ct.get(w).__webglFramebuffer:null;Rt.bindFramebuffer(F.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(A,W,K,J,Y,ut,_t){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Ct.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_t!==void 0&&(wt=wt[_t]),wt){const Et=A.texture,Ft=Et.format,Ot=Et.type;if(!It.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=A.width-J&&K>=0&&K<=A.height-Y){Rt.bindFramebuffer(F.FRAMEBUFFER,wt);const Dt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Dt),F.bufferData(F.PIXEL_PACK_BUFFER,ut.byteLength,F.STREAM_READ),F.readPixels(W,K,J,Y,Ht.convert(Ft),Ht.convert(Ot),0);const Zt=w!==null?Ct.get(w).__webglFramebuffer:null;Rt.bindFramebuffer(F.FRAMEBUFFER,Zt);const Qt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await au(F,Qt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Dt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ut),F.deleteBuffer(Dt),F.deleteSync(Qt),ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,W=null,K=0){A.isTexture!==!0&&(Ri("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,A=arguments[1]);const J=Math.pow(2,-K),Y=Math.floor(A.image.width*J),ut=Math.floor(A.image.height*J),_t=W!==null?W.x:0,wt=W!==null?W.y:0;L.setTexture2D(A,0),F.copyTexSubImage2D(F.TEXTURE_2D,K,0,0,_t,wt,Y,ut),Rt.unbindTexture()};const lh=F.createFramebuffer(),ch=F.createFramebuffer();this.copyTextureToTexture=function(A,W,K=null,J=null,Y=0,ut=null){A.isTexture!==!0&&(Ri("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,A=arguments[1],W=arguments[2],ut=arguments[3]||0,K=null),ut===null&&(Y!==0?(Ri("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ut=Y,Y=0):ut=0);let _t,wt,Et,Ft,Ot,Dt,Zt,Qt,ge;const de=A.isCompressedTexture?A.mipmaps[ut]:A.image;if(K!==null)_t=K.max.x-K.min.x,wt=K.max.y-K.min.y,Et=K.isBox3?K.max.z-K.min.z:1,Ft=K.min.x,Ot=K.min.y,Dt=K.isBox3?K.min.z:0;else{const $e=Math.pow(2,-Y);_t=Math.floor(de.width*$e),wt=Math.floor(de.height*$e),A.isDataArrayTexture?Et=de.depth:A.isData3DTexture?Et=Math.floor(de.depth*$e):Et=1,Ft=0,Ot=0,Dt=0}J!==null?(Zt=J.x,Qt=J.y,ge=J.z):(Zt=0,Qt=0,ge=0);const $t=Ht.convert(W.format),Lt=Ht.convert(W.type);let Ae;W.isData3DTexture?(L.setTexture3D(W,0),Ae=F.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(L.setTexture2DArray(W,0),Ae=F.TEXTURE_2D_ARRAY):(L.setTexture2D(W,0),Ae=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,W.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,W.unpackAlignment);const te=F.getParameter(F.UNPACK_ROW_LENGTH),sn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),ci=F.getParameter(F.UNPACK_SKIP_PIXELS),Xe=F.getParameter(F.UNPACK_SKIP_ROWS),ji=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,de.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,de.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ft),F.pixelStorei(F.UNPACK_SKIP_ROWS,Ot),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Dt);const ce=A.isDataArrayTexture||A.isData3DTexture,je=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){const $e=Ct.get(A),Ne=Ct.get(W),Be=Ct.get($e.__renderTarget),To=Ct.get(Ne.__renderTarget);Rt.bindFramebuffer(F.READ_FRAMEBUFFER,Be.__webglFramebuffer),Rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,To.__webglFramebuffer);for(let Wn=0;Wn<Et;Wn++)ce&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ct.get(A).__webglTexture,Y,Dt+Wn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ct.get(W).__webglTexture,ut,ge+Wn)),F.blitFramebuffer(Ft,Ot,_t,wt,Zt,Qt,_t,wt,F.DEPTH_BUFFER_BIT,F.NEAREST);Rt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(Y!==0||A.isRenderTargetTexture||Ct.has(A)){const $e=Ct.get(A),Ne=Ct.get(W);Rt.bindFramebuffer(F.READ_FRAMEBUFFER,lh),Rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ch);for(let Be=0;Be<Et;Be++)ce?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,$e.__webglTexture,Y,Dt+Be):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,$e.__webglTexture,Y),je?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ne.__webglTexture,ut,ge+Be):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ne.__webglTexture,ut),Y!==0?F.blitFramebuffer(Ft,Ot,_t,wt,Zt,Qt,_t,wt,F.COLOR_BUFFER_BIT,F.NEAREST):je?F.copyTexSubImage3D(Ae,ut,Zt,Qt,ge+Be,Ft,Ot,_t,wt):F.copyTexSubImage2D(Ae,ut,Zt,Qt,Ft,Ot,_t,wt);Rt.bindFramebuffer(F.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else je?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Ae,ut,Zt,Qt,ge,_t,wt,Et,$t,Lt,de.data):W.isCompressedArrayTexture?F.compressedTexSubImage3D(Ae,ut,Zt,Qt,ge,_t,wt,Et,$t,de.data):F.texSubImage3D(Ae,ut,Zt,Qt,ge,_t,wt,Et,$t,Lt,de):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ut,Zt,Qt,_t,wt,$t,Lt,de.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ut,Zt,Qt,de.width,de.height,$t,de.data):F.texSubImage2D(F.TEXTURE_2D,ut,Zt,Qt,_t,wt,$t,Lt,de);F.pixelStorei(F.UNPACK_ROW_LENGTH,te),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,sn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,ci),F.pixelStorei(F.UNPACK_SKIP_ROWS,Xe),F.pixelStorei(F.UNPACK_SKIP_IMAGES,ji),ut===0&&W.generateMipmaps&&F.generateMipmap(Ae),Rt.unbindTexture()},this.copyTextureToTexture3D=function(A,W,K=null,J=null,Y=0){return A.isTexture!==!0&&(Ri("WebGLRenderer: copyTextureToTexture3D function signature has changed."),K=arguments[0]||null,J=arguments[1]||null,A=arguments[2],W=arguments[3],Y=arguments[4]||0),Ri('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,W,K,J,Y)},this.initRenderTarget=function(A){Ct.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),Rt.unbindTexture()},this.resetState=function(){T=0,R=0,w=null,Rt.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=jt._getUnpackColorSpace()}}const Kc={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Zi{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const X0=new ba(-1,1,1,-1,0,1);class Y0 extends he{constructor(){super(),this.setAttribute("position",new Yt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Yt([0,2,0,0,2,0],2))}}const q0=new Y0;class Aa{constructor(t){this._mesh=new q(q0,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,X0)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Jc extends Zi{constructor(t,e){super(),this.textureID=e!==void 0?e:"tDiffuse",t instanceof ye?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=gs.clone(t.uniforms),this.material=new ye({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this.fsQuad=new Aa(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class jl extends Zi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){const s=t.getContext(),o=t.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let r,a;this.inverse?(r=0,a=1):(r=1,a=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,r,4294967295),o.buffers.stencil.setClear(a),o.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class Z0 extends Zi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class j0{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const n=t.getSize(new ht);this._width=n.width,this._height=n.height,e=new en(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Jc(Kc),this.copyPass.material.blending=En,this.clock=new Xc}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let n=!1;for(let s=0,o=this.passes.length;s<o;s++){const r=this.passes[s];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),r.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}jl!==void 0&&(r instanceof jl?n=!0:r instanceof Z0&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new ht);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class $0 extends Zi{constructor(t,e,n=null,s=null,o=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ot}render(t,e,n){const s=t.autoClear;t.autoClear=!1;let o,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(o=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=s}}const K0={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ot(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class Yi extends Zi{constructor(t,e,n,s){super(),this.strength=e!==void 0?e:1,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new ht(t.x,t.y):new ht(256,256),this.clearColor=new ot(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new en(o,r,{type:bn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const m=new en(o,r,{type:bn});m.texture.name="UnrealBloomPass.h"+h,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);const d=new en(o,r,{type:bn});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),o=Math.round(o/2),r=Math.round(r/2)}const a=K0;this.highPassUniforms=gs.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ye({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];o=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new ht(1/o,1/r),o=Math.round(o/2),r=Math.round(r/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1),new E(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=Kc;this.copyUniforms=gs.clone(u.uniforms),this.blendMaterial=new ye({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:ho,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new ot,this.oldClearAlpha=1,this.basic=new wo,this.fsQuad=new Aa(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let o=0;o<this.nMips;o++)this.renderTargetsHorizontal[o].setSize(n,s),this.renderTargetsVertical[o].setSize(n,s),this.separableBlurMaterials[o].uniforms.invSize.value=new ht(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,o){t.getClearColor(this._oldClearColor),this.oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),o&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,t.setRenderTarget(null),t.clear(),this.fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this.fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=Yi.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this.fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=Yi.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this.fsQuad.render(t),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this.fsQuad.render(t),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(n),this.fsQuad.render(t)),t.setClearColor(this._oldClearColor,this.oldClearAlpha),t.autoClear=r}getSeparableBlurMaterial(t){const e=[];for(let n=0;n<t;n++)e.push(.39894*Math.exp(-.5*n*n/(t*t))/t);return new ye({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new ht(.5,.5)},direction:{value:new ht(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(t){return new ye({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}Yi.BlurDirectionX=new ht(1,0);Yi.BlurDirectionY=new ht(0,1);const J0={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Q0 extends Zi{constructor(){super();const t=J0;this.uniforms=gs.clone(t.uniforms),this.material=new Ju({name:t.name,uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader}),this.fsQuad=new Aa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},jt.getTransfer(this._outputColorSpace)===ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===cc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===hc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===uc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===oa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===dc?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===fc&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this.fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this.fsQuad.render(t))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}function De(i,t){const e=document.createElement("canvas");return e.width=i,e.height=t,e}function ke(i,{repeatX:t=1,repeatY:e=1,srgb:n=!0,clamp:s=!1}={}){const o=new ta(i);return o.wrapS=s?Sn:fs,o.wrapT=s?Sn:fs,o.repeat.set(t,e),o.anisotropy=8,o.colorSpace=n?Le:yn,o.needsUpdate=!0,o}function tg(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function eg(){const i=tg(1113),t=De(512,512),e=t.getContext("2d"),n=De(512,512),s=n.getContext("2d");e.fillStyle="#735b43",e.fillRect(0,0,512,512),s.fillStyle="#808080",s.fillRect(0,0,512,512);const o=8,r=512/o;for(let Z=0;Z<o;Z++){const X=Z*r,at=(i()-.5)*32,st=Math.min(255,Math.max(55,118+at)),it=Math.min(255,Math.max(44,94+at*.8)),Pt=Math.min(255,Math.max(32,68+at*.65)),lt=e.createLinearGradient(0,X,0,X+r);lt.addColorStop(0,`rgb(${st+12|0},${it+10|0},${Pt+8|0})`),lt.addColorStop(.5,`rgb(${st|0},${it|0},${Pt|0})`),lt.addColorStop(1,`rgb(${st-16|0},${it-14|0},${Pt-10|0})`),e.fillStyle=lt,e.fillRect(0,X,512,r-2);for(let bt=0;bt<90;bt++){const Tt=X+i()*(r-3),Mt=.08+i()*.18;e.strokeStyle=i()>.35?`rgba(34,22,12,${Mt})`:`rgba(182,152,116,${Mt*.65})`,e.lineWidth=.7+i()*1.5,e.beginPath(),e.moveTo(0,Tt);for(let Wt=0;Wt<=512;Wt+=32)e.lineTo(Wt,Tt+Math.sin(Wt*.025+Z*2.1+bt)*1.8);e.stroke(),s.strokeStyle=`rgba(96,96,96,${Mt*1.6})`,s.lineWidth=1.1,s.beginPath(),s.moveTo(0,Tt),s.lineTo(512,Tt),s.stroke()}const pt=(Z*173+90)%420+40;e.fillStyle="rgba(24, 18, 13, 0.78)",e.fillRect(pt,X,2,r),e.beginPath(),e.arc(pt-6,X+r*.3,2.2,0,Math.PI*2),e.arc(pt-6,X+r*.7,2.2,0,Math.PI*2),e.fill(),e.fillStyle="rgba(20, 14, 9, 0.85)",e.fillRect(0,X+r-2.5,512,2.5),s.fillStyle="#121212",s.fillRect(0,X+r-3.5,512,3.5)}const a=ke(t,{repeatX:2,repeatY:2,srgb:!0}),l=ke(n,{repeatX:2,repeatY:2,srgb:!1}),c=De(512,512),u=c.getContext("2d"),h=De(512,512),m=h.getContext("2d");u.fillStyle="#3b464c",u.fillRect(0,0,512,512),m.fillStyle="#404040",m.fillRect(0,0,512,512);const d=18,g=16,_=512/d,f=512/g;for(let Z=0;Z<d;Z++){const X=Z*_,at=u.createLinearGradient(X,0,X+_,0);at.addColorStop(0,"#21282c"),at.addColorStop(.28,"#4e5b62"),at.addColorStop(.52,"#68767d"),at.addColorStop(.82,"#3a444a"),at.addColorStop(1,"#1d2428"),u.fillStyle=at,u.fillRect(X,0,_,512);const st=m.createLinearGradient(X,0,X+_,0);st.addColorStop(0,"#121212"),st.addColorStop(.48,"#f0f0f0"),st.addColorStop(1,"#121212"),m.fillStyle=st,m.fillRect(X,0,_,512);for(let it=0;it<g;it++){const Pt=it*f,lt=(i()-.5)*26;u.fillStyle=lt>0?`rgba(195,208,205,${lt/240})`:`rgba(16,20,22,${-lt/200})`,u.fillRect(X,Pt,_,f),u.fillStyle="rgba(12, 16, 18, 0.72)",u.fillRect(X,Pt+f-2.5,_,2.5),m.fillStyle="#141414",m.fillRect(X,Pt+f-3,_,3)}}for(let Z=0;Z<80;Z++){const X=i()*512,at=i()*512,st=5+i()*18,it=u.createRadialGradient(X,at,1,X,at,st);it.addColorStop(0,"rgba(66, 94, 62, 0.28)"),it.addColorStop(1,"rgba(66, 94, 62, 0)"),u.fillStyle=it,u.fillRect(X-st,at-st,st*2,st*2)}const p=ke(c,{repeatX:2.8,repeatY:2.2,srgb:!0}),S=ke(h,{repeatX:2.8,repeatY:2.2,srgb:!1}),y=De(256,256),v=y.getContext("2d"),C=De(256,256),T=C.getContext("2d"),R=v.createRadialGradient(128,138,12,128,128,135);R.addColorStop(0,"#fff2cf"),R.addColorStop(.55,"#e8c486"),R.addColorStop(1,"#967145"),v.fillStyle=R,v.fillRect(0,0,256,256);const w=T.createRadialGradient(128,138,12,128,128,135);w.addColorStop(0,"#ffdfa0"),w.addColorStop(.55,"#c98e46"),w.addColorStop(1,"#4a3118"),T.fillStyle=w,T.fillRect(0,0,256,256);const M=(Z,X)=>{Z.fillStyle=X,Z.fillRect(0,0,256,16),Z.fillRect(0,240,256,16),Z.fillRect(0,0,16,256),Z.fillRect(240,0,16,256),Z.fillRect(123,0,10,256);for(const at of[68,136,196])Z.fillRect(14,at,228,6);for(let at=34;at<240;at+=22)Z.fillRect(at,14,4,228)};M(v,"#3e2d1f"),M(T,"#000000");const x=ke(y,{srgb:!0,clamp:!0}),P=ke(C,{srgb:!0,clamp:!0}),U=De(512,512),I=U.getContext("2d"),B=De(512,512),N=B.getContext("2d");I.fillStyle="#6c685c",I.fillRect(0,0,512,512),N.fillStyle="#242424",N.fillRect(0,0,512,512);const z=12,H=512/z;for(let Z=0;Z<z;Z++){const X=Z*H;let at=Z%2*-32;for(;at<512;){const st=44+i()*52,it=104+(i()-.5)*38,Pt=(i()-.4)*18;I.fillStyle=`rgb(${it+Pt|0}, ${it+Pt*.45|0}, ${it-8|0})`,I.fillRect(at+2,X+2,st-4,H-4),N.fillStyle=`rgb(${155+i()*80|0},${155+i()*80|0},${155+i()*80|0})`,N.fillRect(at+2,X+2,st-4,H-4),at+=st}}for(let Z=0;Z<650;Z++){const X=i()*512,at=i()*512;I.fillStyle=i()>.62?"rgba(62, 98, 66, 0.30)":"rgba(28, 26, 22, 0.16)",I.beginPath(),I.arc(X,at,1.5+i()*6,0,Math.PI*2),I.fill()}const D=ke(U,{repeatX:2.2,repeatY:2.2,srgb:!0}),G=ke(B,{repeatX:2.2,repeatY:2.2,srgb:!1}),j=De(512,512),nt=j.getContext("2d"),dt=De(512,512),xt=dt.getContext("2d");nt.fillStyle="#ddd3bd",nt.fillRect(0,0,512,512),xt.fillStyle="#808080",xt.fillRect(0,0,512,512);for(let Z=0;Z<240;Z++){const X=i()*512,at=i()*512,st=14+i()*56,it=nt.createRadialGradient(X,at,2,X,at,st);it.addColorStop(0,i()>.45?"rgba(138,124,96,0.14)":"rgba(248,242,226,0.14)"),it.addColorStop(1,"rgba(0,0,0,0)"),nt.fillStyle=it,nt.fillRect(X-st,at-st,st*2,st*2),xt.fillStyle=i()>.5?"rgba(155,155,155,0.12)":"rgba(105,105,105,0.12)",xt.beginPath(),xt.arc(X,at,st*.5,0,Math.PI*2),xt.fill()}const O=nt.createLinearGradient(0,360,0,512);O.addColorStop(0,"rgba(68,76,60,0)"),O.addColorStop(1,"rgba(58,68,52,0.44)"),nt.fillStyle=O,nt.fillRect(0,360,512,152);const k=ke(j,{repeatX:1,repeatY:1,srgb:!0}),Q=ke(dt,{repeatX:1,repeatY:1,srgb:!1}),et=De(256,256),ft=et.getContext("2d");ft.fillStyle="#8c744c",ft.fillRect(0,0,256,256);for(let Z=0;Z<256;Z+=6)for(let X=0;X<256;X+=6){const at=(X+Z)/6%2===0;ft.fillStyle=at?"#a78c5d":"#735c38",ft.fillRect(X,Z,5,5)}const At=ke(et,{repeatX:4,repeatY:4,srgb:!0}),Nt=De(256,256),Jt=Nt.getContext("2d");Jt.clearRect(0,0,256,256);for(let Z=0;Z<20;Z++){const X=128+(i()-.5)*68,at=128+(i()-.5)*50,st=44+i()*56,it=Jt.createRadialGradient(X,at,4,X,at,st);it.addColorStop(0,"rgba(255, 252, 245, 0.22)"),it.addColorStop(.55,"rgba(244, 246, 242, 0.08)"),it.addColorStop(1,"rgba(240, 245, 242, 0)"),Jt.fillStyle=it,Jt.fillRect(0,0,256,256)}const Gt=new ta(Nt);Gt.colorSpace=Le,Gt.needsUpdate=!0;const ae=De(512,512),F=ae.getContext("2d");F.clearRect(0,0,512,512),F.strokeStyle="#3c3024",F.lineWidth=4;for(let Z=0;Z<7;Z++){const X=-Math.PI*.85+Z/6*Math.PI*.7;F.beginPath(),F.moveTo(256,360),F.quadraticCurveTo(256+Math.cos(X)*90,260,256+Math.cos(X)*165,240+Math.sin(X)*110),F.stroke()}for(let Z=0;Z<260;Z++){const X=i()*Math.PI*2,at=Math.pow(i(),.62)*185,st=256+Math.cos(X)*at,it=252+Math.sin(X)*at*.76,Pt=Math.max(0,Math.min(1,(360-it)/230)),lt=26+Pt*58+(i()-.5)*18|0,pt=58+Pt*74+(i()-.5)*20|0,bt=42+Pt*34+(i()-.5)*14|0;F.fillStyle=`rgb(${lt},${pt},${bt})`,F.save(),F.translate(st,it),F.rotate(X+(i()-.5)*1.4),F.beginPath(),F.ellipse(0,0,7+i()*11,15+i()*18,0,0,Math.PI*2),F.fill(),F.restore()}const Ee=ke(ae,{srgb:!0,clamp:!0}),Xt=De(512,512),It=Xt.getContext("2d");It.clearRect(0,0,512,512);const Rt=["#5d7640","#79914f","#4a6236","#92a65d","#677f46"];for(let Z=0;Z<34;Z++){const X=48+Z/33*416+(i()-.5)*16,at=14+i()*48,st=280+i()*195,it=(i()-.5)*48;It.strokeStyle="#4c5b34",It.lineWidth=2,It.beginPath(),It.moveTo(X,at),It.quadraticCurveTo(X+it*.5,at+st*.5,X+it,at+st),It.stroke();const Pt=24;for(let lt=0;lt<Pt;lt++){const pt=lt/Pt,bt=X+it*pt*pt+(i()-.5)*9,Tt=at+st*pt;It.fillStyle=Rt[(Z+lt)%Rt.length],It.save(),It.translate(bt,Tt),It.rotate((i()-.5)*.65+(lt%2===0?.35:-.35)),It.beginPath(),It.ellipse(0,0,4.5,14.5,0,0,Math.PI*2),It.fill(),It.restore()}}const re=ke(Xt,{srgb:!0,clamp:!0}),Ct=De(256,256),L=Ct.getContext("2d");L.clearRect(0,0,256,256);const b=["#4d6639","#667d44","#7e8f4e","#3e5432","#958e52"];for(let Z=0;Z<42;Z++){const X=46+i()*164,at=95+i()*145,st=(i()-.5)*90;L.strokeStyle=b[Z%b.length],L.lineWidth=3.2+i()*3.8,L.lineCap="round",L.beginPath(),L.moveTo(X,254),L.quadraticCurveTo(X+st*.45,254-at*.55,X+st,254-at),L.stroke()}const $=ke(Ct,{srgb:!0,clamp:!0});return{materials:{woodDark:new fe({map:a,bumpMap:l,bumpScale:.12,color:new ot("#9e866c"),roughness:.82,metalness:.04}),woodAged:new fe({map:a,bumpMap:l,bumpScale:.1,color:new ot("#bfa98d"),roughness:.84,metalness:.03}),woodLacquer:new fe({map:a,bumpMap:l,bumpScale:.05,color:new ot("#8e4232"),roughness:.58,metalness:.08}),roofTile:new fe({map:p,bumpMap:S,bumpScale:.2,color:new ot("#bccacc"),roughness:.68,metalness:.12}),stone:new fe({map:D,bumpMap:G,bumpScale:.18,color:new ot("#beb8a8"),roughness:.88,metalness:.03}),plaster:new fe({map:k,bumpMap:Q,bumpScale:.06,color:new ot("#ebe2cf"),roughness:.92,metalness:0}),bamboo:new fe({map:At,color:new ot("#c7ab7c"),roughness:.82,metalness:.02}),windowLattice:new fe({map:x,emissive:new ot("#ffb95c"),emissiveMap:P,emissiveIntensity:1.25,roughness:.65}),celadon:new Qu({color:new ot("#8bc4ae"),roughness:.12,metalness:.02,clearcoat:1,clearcoatRoughness:.08,reflectivity:.9}),bronze:new fe({color:new ot("#5a6554"),roughness:.36,metalness:.72}),lanternGlow:new fe({color:new ot("#fff2d4"),emissive:new ot("#ffb654"),emissiveIntensity:1.4,roughness:.45}),clothWhite:new fe({color:new ot("#e2d8c2"),roughness:.92,side:pe}),clothIndigo:new fe({color:new ot("#3a5568"),roughness:.9,side:pe}),pineCard:new fe({map:Ee,alphaTest:.4,roughness:.88,side:pe}),willowCard:new fe({map:re,alphaTest:.36,roughness:.88,side:pe}),grassCard:new fe({map:$,alphaTest:.35,roughness:.92,side:pe}),mistTexture:Gt},createBannerMaterial(Z,X="#dfd4bb",at="#272926"){const st=De(128,320),it=st.getContext("2d");it.fillStyle=X,it.fillRect(0,0,128,320),it.strokeStyle="rgba(80, 68, 52, 0.08)";for(let Tt=0;Tt<320;Tt+=4)it.beginPath(),it.moveTo(0,Tt),it.lineTo(128,Tt),it.stroke();it.strokeStyle="rgba(45, 42, 36, 0.45)",it.lineWidth=4,it.strokeRect(10,10,108,300),it.fillStyle=at,it.font='bold 58px "Songti SC", "STSong", "KaiTi", serif',it.textAlign="center",it.textBaseline="middle";const Pt=[...Z],lt=220/Math.max(Pt.length,1),pt=160-(Pt.length-1)*lt/2;Pt.forEach((Tt,Mt)=>{it.fillText(Tt,64,pt+Mt*lt)}),it.fillStyle="#9c3728",it.fillRect(52,268,24,24);const bt=new ta(st);return bt.colorSpace=Le,new fe({map:bt,roughness:.92,side:pe})}}}const Oi={morning:{id:"morning",label:"晨雾青绿",sunDir:new E(-.68,.44,.58).normalize(),sunColor:new ot("#fff0d2"),sunIntensity:2.55,hemiSky:new ot("#cfe4e4"),hemiGround:new ot("#665d46"),hemiIntensity:.85,fogColor:new ot("#cddbd5"),fogHorizonWarm:new ot("#e6dec6"),fogDensity:.0021,skyZenith:new ot("#6b97a6"),skyMid:new ot("#b4cfcc"),skyHorizon:new ot("#e4dfd0"),sunHaloColor:new ot("#fff2d4"),waterDeep:new ot("#193838"),waterShallow:new ot("#3f665a"),pigmentBoost:1.15,silkTint:.16,lanternIntensity:1.35,bloomStrength:.2,exposure:1.04,rainAmount:0},sunset:{id:"sunset",label:"金晖暮霭",sunDir:new E(-.74,.24,.63).normalize(),sunColor:new ot("#ffba70"),sunIntensity:2.95,hemiSky:new ot("#d6b698"),hemiGround:new ot("#474540"),hemiIntensity:.75,fogColor:new ot("#d4b696"),fogHorizonWarm:new ot("#eec490"),fogDensity:.0023,skyZenith:new ot("#46647d"),skyMid:new ot("#ad948c"),skyHorizon:new ot("#edc08a"),sunHaloColor:new ot("#ffcf8a"),waterDeep:new ot("#1b313a"),waterShallow:new ot("#505c50"),pigmentBoost:1.12,silkTint:.24,lanternIntensity:2.3,bloomStrength:.26,exposure:1,rainAmount:0},silk:{id:"silk",label:"古绢设色",sunDir:new E(-.62,.52,.58).normalize(),sunColor:new ot("#f7e4ba"),sunIntensity:2.4,hemiSky:new ot("#e4d9be"),hemiGround:new ot("#7a6845"),hemiIntensity:.92,fogColor:new ot("#dcd0b2"),fogHorizonWarm:new ot("#e8dab4"),fogDensity:.0019,skyZenith:new ot("#a4ad9d"),skyMid:new ot("#cfc6aa"),skyHorizon:new ot("#e5d7b4"),sunHaloColor:new ot("#f6e5bc"),waterDeep:new ot("#1e423e"),waterShallow:new ot("#4e705c"),pigmentBoost:1.32,silkTint:.36,lanternIntensity:1.2,bloomStrength:.15,exposure:1.02,rainAmount:0},rain:{id:"rain",label:"烟雨江南",sunDir:new E(-.45,.56,.68).normalize(),sunColor:new ot("#c8d8dc"),sunIntensity:1.45,hemiSky:new ot("#9ab0b3"),hemiGround:new ot("#3b4a48"),hemiIntensity:.9,fogColor:new ot("#a4b8b7"),fogHorizonWarm:new ot("#b8c7c4"),fogDensity:.0042,skyZenith:new ot("#5f7982"),skyMid:new ot("#8ba3a3"),skyHorizon:new ot("#b2c3c0"),sunHaloColor:new ot("#d0dedc"),waterDeep:new ot("#153035"),waterShallow:new ot("#375754"),pigmentBoost:1.04,silkTint:.08,lanternIntensity:2.9,bloomStrength:.24,exposure:1,rainAmount:1}};function ng(i,t=null){const e=Oi.morning,n={uTime:{value:0},uSunDir:{value:e.sunDir.clone()},uSunColor:{value:e.sunColor.clone()},uFogColor:{value:e.fogColor.clone()},uFogWarmColor:{value:e.fogHorizonWarm.clone()},uFogDensity:{value:e.fogDensity},uPigmentBoost:{value:e.pigmentBoost},uSilkTint:{value:e.silkTint},uWaterDeep:{value:e.waterDeep.clone()},uWaterShallow:{value:e.waterShallow.clone()}},s=new Sl(e.sunColor,e.sunIntensity);s.position.copy(e.sunDir).multiplyScalar(200),s.castShadow=!0,s.shadow.mapSize.set(4096,4096),s.shadow.camera.near=20,s.shadow.camera.far=480;const o=175;s.shadow.camera.left=-o,s.shadow.camera.right=o,s.shadow.camera.top=o,s.shadow.camera.bottom=-o,s.shadow.bias=-35e-5,s.shadow.normalBias=.045,i.add(s);const r=new nd(e.hemiSky,e.hemiGround,e.hemiIntensity);i.add(r);const a=new Sl("#a8cbd1",.55);a.position.set(130,62,-120),i.add(a);const l=new pa(e.fogColor.getHex(),e.fogDensity);i.fog=l;const c={uTime:n.uTime,uSunDir:n.uSunDir,uZenithColor:{value:e.skyZenith.clone()},uMidColor:{value:e.skyMid.clone()},uHorizonColor:{value:e.skyHorizon.clone()},uSunHaloColor:{value:e.sunHaloColor.clone()}},u=new ye({uniforms:c,side:ze,depthWrite:!1,fog:!1,vertexShader:`
      varying vec3 vWorldDir;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldDir = normalize(wp.xyz);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uZenithColor;
      uniform vec3 uMidColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunHaloColor;
      varying vec3 vWorldDir;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float vnoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbmCloud(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * vnoise(p);
          p = p * 2.03 + vec2(3.1, -1.7);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 dir = normalize(vWorldDir);
        float h = clamp(dir.y, 0.0, 1.0);

        vec3 col = mix(uHorizonColor, uMidColor, smoothstep(0.0, 0.28, h));
        col = mix(col, uZenithColor, smoothstep(0.22, 0.85, h));

        float sunDot = max(dot(dir, normalize(uSunDir)), 0.0);
        float haloWide = pow(sunDot, 5.0) * 0.22;
        float haloMid = pow(sunDot, 24.0) * 0.26;
        float sunDisc = smoothstep(0.996, 0.9992, sunDot) * 0.45;
        col += uSunHaloColor * (haloWide + haloMid + sunDisc);

        if (dir.y > 0.03) {
          vec2 uv = dir.xz / (dir.y + 0.28);
          uv.x *= 0.55;
          uv += vec2(uTime * 0.004, uTime * 0.0015);
          float c = fbmCloud(uv * 1.4);
          float cloudMask = smoothstep(0.48, 0.78, c) * smoothstep(0.03, 0.24, dir.y) * smoothstep(0.88, 0.32, dir.y);
          vec3 cloudCol = mix(uHorizonColor * 1.03, uSunHaloColor * 1.05, pow(sunDot, 2.0));
          col = mix(col, cloudCol, cloudMask * 0.38);
        }

        float horizonBand = exp(-abs(dir.y) * 14.0);
        col = mix(col, uHorizonColor, horizonBand * 0.55);

        gl_FragColor = vec4(col, 1.0);
      }
    `}),h=new q(new Rn(580,40,24),u);h.frustumCulled=!1,i.add(h);let m=null,d=null;t&&(m=new ea(t),m.compileEquirectangularShader());function g(){if(!m)return;const p=new Fc,S=new q(new Rn(40,24,16),u);p.add(S);const y=new q(new Te(80,80),new wo({color:"#4d5748",side:pe}));y.rotation.x=-Math.PI/2,y.position.y=-4,p.add(y),d&&d.dispose(),d=m.fromScene(p,.04),i.environment=d.texture,i.environmentIntensity=.72}g();let _=e;function f(p,{lanternMaterials:S=[],bloomPass:y=null,renderer:v=null}={}){const C=Oi[p]||Oi.morning;_=C,n.uSunDir.value.copy(C.sunDir),n.uSunColor.value.copy(C.sunColor),n.uFogColor.value.copy(C.fogColor),n.uFogWarmColor.value.copy(C.fogHorizonWarm),n.uFogDensity.value=C.fogDensity,n.uPigmentBoost.value=C.pigmentBoost,n.uSilkTint.value=C.silkTint,n.uWaterDeep.value.copy(C.waterDeep),n.uWaterShallow.value.copy(C.waterShallow),c.uZenithColor.value.copy(C.skyZenith),c.uMidColor.value.copy(C.skyMid),c.uHorizonColor.value.copy(C.skyHorizon),c.uSunHaloColor.value.copy(C.sunHaloColor),s.color.copy(C.sunColor),s.intensity=C.sunIntensity,s.position.copy(C.sunDir).multiplyScalar(200),r.color.copy(C.hemiSky),r.groundColor.copy(C.hemiGround),r.intensity=C.hemiIntensity,l.color.copy(C.fogColor),l.density=C.fogDensity,S.forEach(T=>{T.emissiveIntensity=C.lanternIntensity}),y&&(y.strength=C.bloomStrength),v&&(v.toneMappingExposure=C.exposure),g()}return{sharedUniforms:n,sunLight:s,hemiLight:r,skyDome:h,applyPreset:f,getPreset:()=>_}}const xo=760,Js=0;function Qs(i,t){const e=Math.sin(i*127.1+t*311.7)*43758.5453123;return e-Math.floor(e)}function Qc(i,t){const e=Math.floor(i),n=Math.floor(t),s=i-e,o=t-n,r=s*s*(3-2*s),a=o*o*(3-2*o),l=Qs(e,n),c=Qs(e+1,n),u=Qs(e,n+1),h=Qs(e+1,n+1);return l+(c-l)*r+(u-l)*a+(l-c-u+h)*r*a}function lr(i,t,e=5){let n=0,s=.5,o=1;for(let r=0;r<e;r++){n+=s*Qc(i*o,t*o);const a=i*.8-t*.6,l=i*.6+t*.8;i=a,t=l,o*=2.04,s*=.5}return n}function $l(i,t,e=5){let n=0,s=.52,o=1,r=1;for(let a=0;a<e;a++){let l=1-Math.abs(Qc(i*o,t*o)*2-1);l=l*l*r,r=Math.min(1,Math.max(0,l*1.8)),n+=l*s;const c=i*.8-t*.6,u=i*.6+t*.8;i=c,t=u,o*=2.08,s*=.5}return n}function ei(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function Kn(i,t,e){const n=Math.max(e-Math.abs(i-t),0)/e;return Math.min(i,t)-n*n*e*.25}function ia(i){return 24*Math.sin(i*.014)+6.5*Math.sin(i*.0065)}function ig(i){const t=ei(35,145,i)*24,e=ei(-50,-165,i)*4.5,n=3*Math.sin(i*.028+.8);return 27+t-e+n}function th(i,t){const e=ia(t),n=ig(t);let s=Math.abs(i-e)-n;const o=(Math.hypot((i+48)/17.5,(t+31)/14.5)-1)*14;s=Kn(s,o,9);const r=(Math.hypot((i+31)/11.5,(t-36)/10.5)-1)*10;s=Kn(s,r,7);const a=(Math.hypot((i-148)/62,(t-52)/38)-1)*34;s=Kn(s,a,14);const l=(Math.hypot((i-122)/18,(t-16)/15)-1)*12;s=Kn(s,l,9);const c=(Math.hypot((i+148)/58,(t-56)/40)-1)*34;s=Kn(s,c,14);const u=(Math.hypot((i+118)/16,(t-15)/14)-1)*11;s=Kn(s,u,8);const h=-(t-64)+12*Math.sin(i*.024),m=Math.abs(i)<255?h:h+(Math.abs(i)-255)*.4;return s=Kn(s,m,16),s}const Kl=[{x:-106,z:-48,h:86,rx:56,rz:58,sharp:1.32},{x:-148,z:-96,h:106,rx:70,rz:66,sharp:1.25},{x:-80,z:-32,h:46,rx:28,rz:26,sharp:1.38},{x:112,z:-38,h:82,rx:56,rz:58,sharp:1.3},{x:158,z:-108,h:104,rx:72,rz:68,sharp:1.22},{x:48,z:28,h:14.5,rx:19,rz:18,sharp:1.1},{x:192,z:-34,h:74,rx:52,rz:52,sharp:1.28},{x:245,z:-88,h:98,rx:68,rz:64,sharp:1.22},{x:155,z:-4,h:18,rx:24,rz:18,sharp:1.12},{x:248,z:18,h:66,rx:52,rz:54,sharp:1.18},{x:-188,z:-46,h:94,rx:58,rz:56,sharp:1.3},{x:-242,z:-92,h:114,rx:74,rz:68,sharp:1.22},{x:-154,z:-4,h:24,rx:22,rz:18,sharp:1.18},{x:-246,z:22,h:72,rx:56,rz:56,sharp:1.15},{x:-46,z:-148,h:74,rx:52,rz:44,sharp:1.32},{x:48,z:-156,h:86,rx:60,rz:50,sharp:1.3},{x:-4,z:-218,h:122,rx:86,rz:64,sharp:1.26},{x:-116,z:-212,h:118,rx:84,rz:70,sharp:1.22},{x:114,z:-216,h:116,rx:82,rz:68,sharp:1.22},{x:-220,z:-200,h:126,rx:88,rz:72,sharp:1.18},{x:224,z:-198,h:120,rx:86,rz:70,sharp:1.18},{x:22,z:-282,h:138,rx:110,rz:72,sharp:1.18},{x:-135,z:245,h:66,rx:88,rz:64,sharp:1.08},{x:135,z:245,h:68,rx:88,rz:64,sharp:1.08},{x:0,z:275,h:62,rx:110,rz:62,sharp:1.05}],ln={westBridgehead:{x:-36,z:0,targetY:2.35,rInner:8.5,rOuter:18},eastBridgehead:{x:37,z:0,targetY:2.4,rInner:10.5,rOuter:20},westVillage:{x:-46,z:16,targetY:2.75,rInner:11.5,rOuter:22},watermill:{x:-49,z:-21,targetY:1.65,rInner:6.2,rOuter:13.5},teaPavilion:{x:43,z:26,targetY:11.2,rInner:6.2,rOuter:13.5},mountainTemple:{x:-72,z:-108,targetY:28,rInner:11,rOuter:24},eastVillage:{x:52,z:-18,targetY:3.1,rInner:10,rOuter:20},eastScrollVillage:{x:164,z:8,targetY:3.2,rInner:12,rOuter:24},eastManor:{x:95,z:10,targetY:6.8,rInner:9.5,rOuter:20},westScholarCliff:{x:-152,z:-4,targetY:14.5,rInner:6.5,rOuter:14.5},westScrollVillage:{x:-92,z:16,targetY:2.8,rInner:9,rOuter:18.5}},Jl=Object.values(ln);function ve(i,t){const e=th(i,t),n=ei(-5.5,11.5,e),s=ei(5,32,e),o=(lr(i*.04,t*.04,3)-.5)*1.3,r=-6.2+ei(-16,-2,e)*4.6+o,a=lr(i*.016+4.1,t*.016-2.3,4)*7.2+lr(i*.048,t*.048,3)*2.1;let l=0;for(let g=0;g<Kl.length;g++){const _=Kl[g],f=(i-_.x)/_.rx,p=(t-_.z)/_.rz,S=f*f+p*p;if(S<3.6){const y=Math.exp(-S*1.25),v=Math.max(0,1-Math.sqrt(S)*.58),C=Math.pow(y*.72+v*v*.28,_.sharp);l+=_.h*C}}const c=$l(i*.02+1.7,t*.02-.9,5),u=$l(i*.058-3.2,t*.058+2.1,3),h=l*(.68+.58*c)+Math.min(l*.14,7)*(u-.4);let m=r*(1-n)+(1.4+a)*n;m+=h*s;const d=Math.hypot(i+67,t+35);d<20&&(m+=ei(18,5,d)*17*s);for(let g=0;g<Jl.length;g++){const _=Jl[g],f=Math.hypot(i-_.x,t-_.z);if(f<_.rOuter){const p=1-ei(_.rInner,_.rOuter,f);m=m*(1-p)+_.targetY*p}}return m}function sg(i,t,e=.8){const n=ve(i-e,t),s=ve(i+e,t),o=ve(i,t-e),r=ve(i,t+e),a=n-s,l=2*e,c=o-r,u=1/Math.hypot(a,l,c);return{x:a*u,y:l*u,z:c*u}}function On(i){const e=Math.max(-1,Math.min(1,i/34)),n=Math.cos(e*Math.PI*.5);return 2.35+4.8*Math.pow(n,1.38)}function og(i,t){const n=new Te(xo,xo,340,340);n.rotateX(-Math.PI/2);const s=n.attributes.position;for(let a=0;a<s.count;a++){const l=s.getX(a),c=s.getZ(a);s.setY(a,ve(l,c))}s.needsUpdate=!0,n.computeVertexNormals();const o=new fe({color:16777215,roughness:.92,metalness:.02});o.onBeforeCompile=a=>{a.uniforms.uSunDir=t.uSunDir,a.uniforms.uFogColor=t.uFogColor,a.uniforms.uFogWarmColor=t.uFogWarmColor,a.uniforms.uFogDensity=t.uFogDensity,a.uniforms.uPigmentBoost=t.uPigmentBoost,a.uniforms.uSilkTint=t.uSilkTint,a.vertexShader=a.vertexShader.replace("#include <common>",`
        #include <common>
        varying vec3 vWorldPos;
        varying vec3 vWorldNorm;
        `).replace("#include <begin_vertex>",`
        #include <begin_vertex>
        vec4 wp_t = modelMatrix * vec4(transformed, 1.0);
        vWorldPos = wp_t.xyz;
        vWorldNorm = normalize(mat3(modelMatrix) * objectNormal);
        `),a.fragmentShader=a.fragmentShader.replace("#include <common>",`
        #include <common>
        uniform vec3 uSunDir;
        uniform vec3 uFogColor;
        uniform vec3 uFogWarmColor;
        uniform float uFogDensity;
        uniform float uPigmentBoost;
        uniform float uSilkTint;
        varying vec3 vWorldPos;
        varying vec3 vWorldNorm;

        vec3 toLin(vec3 srgb) {
          return pow(max(srgb, vec3(0.0)), vec3(2.2));
        }

        float tHash(vec2 p) {
          return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
        }

        float tNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          return mix(
            mix(tHash(i), tHash(i + vec2(1.0, 0.0)), u.x),
            mix(tHash(i + vec2(0.0, 1.0)), tHash(i + vec2(1.0, 1.0)), u.x),
            u.y
          );
        }

        float tFbm(vec2 p) {
          float v = 0.0;
          float a = 0.5;
          mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 4; i++) {
            v += a * tNoise(p);
            p = m * p * 2.04 + vec2(1.7, -2.3);
            a *= 0.5;
          }
          return v;
        }

        // Sharp ridged rock fracture noise for 斧劈皴 chiseled cliff normal relief!
        float tRidged(vec2 p) {
          float v = 0.0;
          float a = 0.52;
          mat2 m = mat2(0.8, 0.6, -0.6, 0.8);
          for (int i = 0; i < 4; i++) {
            float n = 1.0 - abs(tNoise(p) * 2.0 - 1.0);
            v += n * n * a;
            p = m * p * 2.12 + vec2(-2.1, 1.3);
            a *= 0.48;
          }
          return v;
        }

        // Triplanar rock & soil bump field evaluated in world space for real 3D normal perturbation!
        float terrainMicroRelief(vec3 wp, float slope) {
          // Chiseled cliff striations & fractured rock facets (斧劈皴)
          vec2 cliffUv = vec2((wp.x + wp.z) * 0.16, wp.y * 0.24);
          float rockFacet = tRidged(cliffUv) * 0.7 + tRidged(cliffUv * 2.6 + vec2(4.2, -1.8)) * 0.3;
          // Organic mossy turf & river-pebble soil grain on gentle ground
          float soilGrain = tFbm(wp.xz * 0.48) * 0.6 + tNoise(wp.xz * 2.4) * 0.4;
          return mix(soilGrain * 0.35, rockFacet * 1.15, smoothstep(0.14, 0.52, slope));
        }
        `).replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        // Procedural screen-space bump mapping (dFdx/dFdy) — transforms smooth hills into chiseled Song cliffs!
        float tSlopeN = 1.0 - clamp(normalize(vWorldNorm).y, 0.0, 1.0);
        float reliefC = terrainMicroRelief(vWorldPos, tSlopeN);
        vec3 dPosX = dFdx(vWorldPos);
        vec3 dPosY = dFdy(vWorldPos);
        float dRelX = dFdx(reliefC);
        float dRelY = dFdy(reliefC);
        float bumpStrength = mix(0.28, 0.72, smoothstep(0.15, 0.55, tSlopeN));
        // Fade micro-bump smoothly at very far horizon distances to prevent shimmering
        float camDistN = length(vWorldPos - cameraPosition);
        bumpStrength *= smoothstep(320.0, 45.0, camDistN);
        vec3 worldPerturb = normalize(
          vWorldNorm - (normalize(dPosX + vec3(1e-5)) * dRelX + normalize(dPosY + vec3(1e-5)) * dRelY) * bumpStrength * 2.4
        );
        normal = normalize((viewMatrix * vec4(worldPerturb, 0.0)).xyz);
        `).replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        // Wet glistening shoreline mud/pebbles near water level (y < 0.75) vs matte mineral rock & moss
        float wetShore = 1.0 - smoothstep(-0.1, 0.85, vWorldPos.y);
        roughnessFactor = mix(roughnessFactor, 0.28, wetShore * 0.85);
        `).replace("#include <color_fragment>",`
        #include <color_fragment>
        vec3 wn = normalize(vWorldNorm);
        float h = vWorldPos.y;
        float slope = 1.0 - clamp(wn.y, 0.0, 1.0);

        // Multi-scale organic mineral pigment & vegetation breakup (ZERO artificial horizontal zebra stripes!)
        float macroN = tFbm(vWorldPos.xz * 0.022 + vec2(2.1, -1.4));
        float midN = tFbm(vWorldPos.xz * 0.085 + vec2(h * 0.07, -h * 0.05));
        float fineN = tFbm(vWorldPos.xz * 0.34 + vec2(h * 0.12, h * 0.09));
        float rockCrag = tRidged(vec2((vWorldPos.x + vWorldPos.z) * 0.14, h * 0.2));
        float microGrain = tNoise(vWorldPos.xz * 1.9);

        // Authentic refined Song 《千里江山图》 natural + mineral palette (linear PBR space):
        vec3 colRiverBed    = toLin(vec3(0.13, 0.18, 0.15));
        vec3 colWetBank     = toLin(vec3(0.26, 0.23, 0.17)); // Rich damp shoreline earth & wet pebbles
        vec3 colOchreEarth  = toLin(vec3(0.55, 0.44, 0.28)); // 赭石 natural footpath & warm foothill earth
        vec3 colMeadowMoss  = toLin(vec3(0.28, 0.39, 0.23)); // Natural Song olive-moss riverside grass
        vec3 colLushGrass   = toLin(vec3(0.37, 0.46, 0.26)); // Sunlit golden-green grass tufts
        vec3 colMalachiteLo = toLin(vec3(0.14, 0.40, 0.28)); // 头绿 Deep mineral malachite
        vec3 colMalachiteHi = toLin(vec3(0.26, 0.56, 0.38)); // 二绿/三绿 Sunlit malachite slope
        vec3 colAzuriteMid  = toLin(vec3(0.12, 0.31, 0.45)); // 二青 Mineral azurite blue
        vec3 colAzuritePeak = toLin(vec3(0.09, 0.22, 0.38)); // 头青 Deep azurite summit rock
        vec3 colWeatheredRk = toLin(vec3(0.36, 0.35, 0.30)); // Exposed weathered mountain granite
        vec3 colInkCrevice  = toLin(vec3(0.07, 0.10, 0.11)); // Deep crevice ink AO (斧劈皴阴面)

        // 1. Wet shoreline stones -> lush varied mossy bank + warm ochre earth paths
        vec3 albedo = mix(colRiverBed, colWetBank, smoothstep(-1.4, 0.35, h));
        float dryShore = smoothstep(0.25, 1.35, h + (fineN - 0.5) * 0.45);
        vec3 meadow = mix(colMeadowMoss, colLushGrass, smoothstep(0.32, 0.74, midN * 0.65 + fineN * 0.35));
        vec3 bankGround = mix(colOchreEarth, meadow, smoothstep(0.26, 0.72, macroN * 0.45 + midN * 0.55));
        albedo = mix(albedo, bankGround, dryShore);

        // Signature warm 赭石 (ochre) foothills peeking along ridge bases & dry terraces
        float ochreBand = smoothstep(1.6, 5.5, h) * (1.0 - smoothstep(10.0, 22.0, h + macroN * 7.0));
        albedo = mix(albedo, colOchreEarth * (0.85 + 0.3 * fineN), ochreBand * 0.48 * (0.4 + 0.6 * slope));

        // 2. Lush Mineral Malachite Green (石绿) sweeping up mid-elevation mountains
        float malachiteZone = smoothstep(4.5, 16.0, h + (macroN - 0.5) * 9.0);
        vec3 malachiteCol = mix(colMalachiteLo, colMalachiteHi, clamp(midN * 0.65 + (1.0 - slope) * 0.38, 0.0, 1.0));
        albedo = mix(albedo, malachiteCol, malachiteZone * 0.90);

        // 3. Noble Azurite Blue (石青) crowning steep crags & upper peaks
        float azuriteH = smoothstep(20.0, 48.0, h + (macroN - 0.5) * 15.0);
        float azuriteS = smoothstep(0.24, 0.62, slope + rockCrag * 0.22) * smoothstep(10.0, 24.0, h);
        float azuriteMask = clamp(azuriteH * 0.9 + azuriteS * 0.52, 0.0, 1.0);
        vec3 azuriteCol = mix(colAzuriteMid, colAzuritePeak, smoothstep(0.3, 0.82, rockCrag * 0.55 + slope * 0.45));
        albedo = mix(albedo, azuriteCol, azuriteMask * 0.92);

        // 4. Exposed chiseled cliff rock faces & dark ink crevice AO (立体岩石质感!)
        float exposedCliff = smoothstep(0.42, 0.76, slope) * smoothstep(2.2, 8.0, h);
        vec3 cliffTone = mix(colWeatheredRk, colAzuritePeak, smoothstep(16.0, 42.0, h) * 0.72);
        albedo = mix(albedo, cliffTone * (0.72 + 0.55 * rockCrag), exposedCliff * 0.62);

        // Natural AO darkening in sharp rock crevices & fissures (replaces cartoon stripes!)
        float creviceAO = smoothstep(0.28, 0.04, rockCrag) * smoothstep(0.22, 0.58, slope);
        albedo = mix(albedo, colInkCrevice, creviceAO * 0.58);

        // Fine soil/moss/mineral micro-texture breakup so even close-up ground looks detailed
        float microMod = 0.80 + 0.28 * fineN + 0.14 * microGrain;
        albedo *= microMod;

        // Mineral pigment boost & subtle warm silk tone
        float luma = dot(albedo, vec3(0.2126, 0.7152, 0.0722));
        albedo = mix(vec3(luma), albedo, uPigmentBoost);
        vec3 silkWash = toLin(vec3(0.95, 0.87, 0.70));
        albedo = mix(albedo, albedo * silkWash * 1.24, uSilkTint * 0.38);

        diffuseColor.rgb *= albedo;
        `).replace("#include <fog_fragment>",`
        #ifdef USE_FOG
          float viewDist = length(vWorldPos - cameraPosition);
          vec3 viewDir = normalize(vWorldPos - cameraPosition);

          float valleyMist = exp(-max(vWorldPos.y - 2.0, 0.0) * 0.028);
          float effDensity = uFogDensity * (0.55 + 0.72 * valleyMist);
          float fogFactor = 1.0 - exp(-pow(viewDist * effDensity, 1.35));
          float farVeil = smoothstep(165.0, 420.0, viewDist) * 0.48;
          fogFactor = clamp(fogFactor + farVeil, 0.0, 0.90);

          float sunAlign = max(dot(viewDir, normalize(uSunDir)), 0.0);
          vec3 aerialFogCol = mix(uFogColor, uFogWarmColor, pow(sunAlign, 2.5) * 0.65);

          gl_FragColor.rgb = mix(gl_FragColor.rgb, aerialFogCol, fogFactor);
        #endif
        `)};const r=new q(n,o);return r.receiveShadow=!0,r.castShadow=!0,i.add(r),r}function rg(i,t){const s=new en(1024,1024,{minFilter:Qe,magFilter:Qe,format:tn}),o=new Kt,r=new Mn(new E(0,1,0),-Js),a=new E(0,1,0),l=new E(0,Js,0),c=new E,u=new Kt,h=new E(0,0,-1),m=new ee,d=new E,g=new E,_=new ee,f=new Ve,p=220,S=new Te(xo,xo,p,p);S.rotateX(-Math.PI/2);const y=S.attributes.position,v=new Float32Array(y.count);for(let w=0;w<y.count;w++){const M=y.getX(w),x=y.getZ(w);v[w]=Math.max(0,Js-ve(M,x))}S.setAttribute("aDepth",new Ue(v,1));const C=new ye({transparent:!1,uniforms:{tReflect:{value:s.texture},uTextureMatrix:{value:o},uTime:t.uTime,uSunDir:t.uSunDir,uSunColor:t.uSunColor,uFogColor:t.uFogColor,uFogWarmColor:t.uFogWarmColor,uFogDensity:t.uFogDensity,uWaterDeep:t.uWaterDeep,uWaterShallow:t.uWaterShallow},vertexShader:`
      uniform mat4 uTextureMatrix;
      attribute float aDepth;
      varying vec4 vReflectUv;
      varying vec3 vWorldPos;
      varying float vDepth;

      void main() {
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vDepth = aDepth;
        vReflectUv = uTextureMatrix * worldPos;
        gl_Position = projectionMatrix * viewMatrix * worldPos;
      }
    `,fragmentShader:`
      uniform sampler2D tReflect;
      uniform float uTime;
      uniform vec3 uSunDir;
      uniform vec3 uSunColor;
      uniform vec3 uFogColor;
      uniform vec3 uFogWarmColor;
      uniform float uFogDensity;
      uniform vec3 uWaterDeep;
      uniform vec3 uWaterShallow;

      varying vec4 vReflectUv;
      varying vec3 vWorldPos;
      varying float vDepth;

      float wHash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float wNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(wHash(i), wHash(i + vec2(1.0, 0.0)), u.x),
          mix(wHash(i + vec2(0.0, 1.0)), wHash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float waveHeight(vec2 p, float t) {
        float w = 0.0;
        w += sin(p.x * 0.45 + p.y * 0.28 - t * 0.92) * 0.20;
        w += sin(p.x * 0.88 - p.y * 0.56 + t * 1.18) * 0.13;
        w += (wNoise(p * 0.55 + vec2(t * 0.16, -t * 0.40)) - 0.5) * 0.46;
        w += (wNoise(p * 1.65 + vec2(-t * 0.30, -t * 0.68)) - 0.5) * 0.22;
        w += (wNoise(p * 3.8 + vec2(t * 0.45, -t * 0.85)) - 0.5) * 0.09;
        return w;
      }

      void main() {
        vec2 p = vWorldPos.xz;
        float dist = length(vWorldPos - cameraPosition);
        vec3 viewDir = normalize(cameraPosition - vWorldPos);

        float eps = 0.18;
        float hC = waveHeight(p, uTime);
        float hX = waveHeight(p + vec2(eps, 0.0), uTime);
        float hZ = waveHeight(p + vec2(0.0, eps), uTime);
        float rippleAmp = mix(0.20, 0.06, smoothstep(15.0, 150.0, dist));
        vec3 N = normalize(vec3((hC - hX) * rippleAmp / eps, 1.0, (hC - hZ) * rippleAmp / eps));

        // Planar reflection lookup distorted smoothly by wave normals
        vec4 projUv = vReflectUv;
        float distortScale = mix(0.052, 0.016, smoothstep(10.0, 140.0, dist));
        vec2 uv = projUv.xy / max(projUv.w, 0.0001);
        uv += N.xz * distortScale * (1.0 + 0.3 * smoothstep(0.0, 60.0, dist));
        uv = clamp(uv, vec2(0.002), vec2(0.998));
        vec3 reflColor = texture2D(tReflect, uv).rgb;

        // Song jade-olive river tint with smooth depth absorption
        float depthNorm = smoothstep(0.0, 4.5, vDepth);
        vec3 waterBody = mix(uWaterShallow, uWaterDeep, depthNorm);

        vec3 sunDir = normalize(uSunDir);
        float sss = pow(max(dot(-viewDir, sunDir), 0.0), 3.0) * (1.0 - depthNorm * 0.6);
        waterBody += vec3(0.07, 0.14, 0.11) * sss;

        // Physical Schlick Fresnel
        float NoV = max(dot(N, viewDir), 0.0);
        float fresnel = 0.16 + 0.78 * pow(1.0 - NoV, 3.4);
        vec3 color = mix(waterBody, reflColor, clamp(fresnel, 0.0, 0.88));

        // Soft golden sun glints (clamped cleanly so no neon bloom blowouts occur!)
        vec3 H = normalize(sunDir + viewDir);
        float NoH = max(dot(N, H), 0.0);
        float specTight = min(pow(NoH, 240.0) * 1.15, 0.95);
        float specBroad = pow(NoH, 36.0) * 0.16;
        color += uSunColor * (specTight + specBroad);

        // Organic delicate shoreline ripples & soft waterfall plunge pool foam (no stark rings!)
        float nFoam = wNoise(p * 1.1 + vec2(0.0, -uTime * 0.5)) * 0.65 + wNoise(p * 2.8 + vec2(uTime * 0.3)) * 0.35;
        float shoreMask = (1.0 - smoothstep(0.0, 0.85, vDepth)) * smoothstep(0.45, 0.82, nFoam);
        float wfDist = length(p - vec2(-54.0, -32.0));
        float wfFroth = smoothstep(10.5, 1.5, wfDist) * smoothstep(0.28, 0.75, nFoam + 0.18 * sin(wfDist * 1.5 - uTime * 2.8));
        float foam = clamp(shoreMask * 0.22 + wfFroth * 0.52, 0.0, 0.62);
        color = mix(color, vec3(0.86, 0.90, 0.88), foam);

        // Matching layered misty horizon perspective
        float fogFactor = 1.0 - exp(-pow(dist * uFogDensity * 1.1, 1.35));
        fogFactor = clamp(fogFactor + smoothstep(155.0, 390.0, dist) * 0.46, 0.0, 0.92);
        float sunAlign = max(dot(-viewDir, sunDir), 0.0);
        vec3 fogCol = mix(uFogColor, uFogWarmColor, pow(sunAlign, 2.5) * 0.65);
        color = mix(color, fogCol, fogFactor);

        gl_FragColor = vec4(color, 1.0);
      }
    `}),T=new q(S,C);T.position.y=Js,T.renderOrder=1,i.add(T);function R(w,M){if(l.setFromMatrixPosition(T.matrixWorld),c.setFromMatrixPosition(M.matrixWorld),u.extractRotation(T.matrixWorld),a.set(0,1,0).applyMatrix4(u),d.subVectors(l,c),d.dot(a)>0)return;d.reflect(a).negate(),d.add(l),u.extractRotation(M.matrixWorld),h.set(0,0,-1).applyMatrix4(u),h.add(c),g.subVectors(l,h),g.reflect(a).negate(),g.add(l),f.position.copy(d),f.up.set(0,1,0).applyMatrix4(u),f.up.reflect(a),f.lookAt(g),f.far=M.far,f.near=M.near,f.fov=M.fov,f.aspect=M.aspect,f.updateMatrixWorld(),f.projectionMatrix.copy(M.projectionMatrix),o.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),o.multiply(f.projectionMatrix),o.multiply(f.matrixWorldInverse),r.setFromNormalAndCoplanarPoint(a,l),r.applyMatrix4(f.matrixWorldInverse),m.set(r.normal.x,r.normal.y,r.normal.z,r.constant);const x=f.projectionMatrix;_.x=(Math.sign(m.x)+x.elements[8])/x.elements[0],_.y=(Math.sign(m.y)+x.elements[9])/x.elements[5],_.z=-1,_.w=(1+x.elements[10])/x.elements[14],m.multiplyScalar(2/m.dot(_)),x.elements[2]=m.x,x.elements[6]=m.y,x.elements[10]=m.z+1-.004,x.elements[14]=m.w;const P=w.getRenderTarget(),U=w.shadowMap.autoUpdate;w.shadowMap.autoUpdate=!1,T.visible=!1,w.setRenderTarget(s),w.state.buffers.depth.setMask(!0),w.clear(),w.render(i,f),T.visible=!0,w.shadowMap.autoUpdate=U,w.setRenderTarget(P)}return{mesh:T,renderReflection:R,dispose(){s.dispose(),S.dispose(),C.dispose()}}}function ag(i,t,e){const n=new qt,s=new ye({transparent:!0,depthWrite:!1,side:pe,uniforms:{uTime:t.uTime,uSunColor:t.uSunColor,uFogColor:t.uFogColor,uFogDensity:t.uFogDensity},vertexShader:`
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uSunColor;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      void main() {
        vec2 flow1 = vec2(vUv.x * 7.5, vUv.y * 3.8 + uTime * 1.45);
        vec2 flow2 = vec2(vUv.x * 15.0 + 2.3, vUv.y * 7.0 + uTime * 2.35);
        float streak1 = noise(flow1);
        float streak2 = noise(flow2);
        float silk = streak1 * 0.62 + streak2 * 0.38;

        // Soft feathered edges on all 4 sides so cascades emerge and dissolve into cliff mist smoothly!
        float edgeMask = smoothstep(0.0, 0.24, vUv.x) * smoothstep(1.0, 0.76, vUv.x);
        float topFade = smoothstep(1.0, 0.84, vUv.y);
        float bottomFade = smoothstep(0.0, 0.16, vUv.y);

        float foam = smoothstep(0.30, 0.78, silk) + (1.0 - vUv.y) * 0.22;
        vec3 baseCol = mix(vec3(0.68, 0.84, 0.82), vec3(0.96, 0.97, 0.95), clamp(foam, 0.0, 1.0));
        baseCol *= mix(vec3(0.92), uSunColor, 0.30);

        float alpha = edgeMask * topFade * bottomFade * (0.45 + 0.50 * foam);

        float dist = length(vWorldPos - cameraPosition);
        float fogF = 1.0 - exp(-pow(dist * uFogDensity, 1.35));
        baseCol = mix(baseCol, uFogColor, clamp(fogF, 0.0, 0.85));

        gl_FragColor = vec4(baseCol, clamp(alpha * 0.88, 0.0, 0.92));
      }
    `});function o(d,g,_,f){const y=new Te(d,1,10,28),v=y.attributes.position,C=new xa(g,_,f),T=new E,R=new E(0,1,0),w=new E;for(let x=0;x<v.count;x++){const P=v.getX(x)/d,I=1-(v.getY(x)+.5),B=C.getPoint(I);C.getTangent(I,T),w.crossVectors(T,R).normalize(),w.lengthSq()<.01&&w.set(0,0,1);const N=d*(.8+.48*I),z=Math.cos(P*Math.PI)*.6;v.setXYZ(x,B.x+w.x*P*N+z*.45,B.y,B.z+w.z*P*N+z*.25)}y.computeVertexNormals();const M=new q(y,s);return M.renderOrder=3,M}const r=o(3.6,new E(-82.5,52,-44.5),new E(-73.5,39.5,-40),new E(-64.5,27,-35.8));n.add(r);const a=o(5.2,new E(-65,29.8,-35.8),new E(-58.6,15.8,-33.6),new E(-54.2,-.5,-32.2));n.add(a);const l=o(2.4,new E(-63.2,23,-29.2),new E(-57.6,11.8,-28.9),new E(-54.8,-.5,-29.4));n.add(l);const c=o(2.2,new E(112,26.5,-15.5),new E(116.5,13,-5.5),new E(120.5,-.3,4));n.add(c);const u=o(2.8,new E(-172,42,-34),new E(-164,23,-22),new E(-156,5,-12));n.add(u);const h=[];return[{x:-54,y:.7,z:-31.8,count:14,lift:6.5,maxScale:10},{x:-65,y:27.5,z:-35.8,count:4,lift:3.8,maxScale:6.5},{x:120.5,y:.6,z:4,count:5,lift:3.8,maxScale:6.5},{x:-156,y:6.2,z:-12,count:4,lift:4.2,maxScale:7}].forEach((d,g)=>{for(let _=0;_<d.count;_++){const f=new ma({map:e,color:new ot("#eef4f0"),transparent:!0,opacity:.34,depthWrite:!1}),p=new zc(f),S=_/d.count,y=new E(d.x+Math.sin(_*2.4+g)*3.4,d.y,d.z+Math.cos(_*1.9+g)*3.2);p.position.copy(y),n.add(p),h.push({sprite:p,basePos:y,phase:S,speed:.16+_%5*.03,lift:d.lift,maxScale:d.maxScale+_%4*2.5})}}),i.add(n),{group:n,update(d){for(let g=0;g<h.length;g++){const _=h[g],f=(d*_.speed+_.phase)%1;_.sprite.position.set(_.basePos.x+Math.sin(d*.4+g)*1.3+f*2.2,_.basePos.y+f*_.lift,_.basePos.z+Math.cos(d*.35+g)*1.1+f*1);const p=4.2+f*_.maxScale;_.sprite.scale.set(p,p*.84,1);const S=Math.sin(f*Math.PI);_.sprite.material.opacity=S*.35}}}}function Hn(i,t,e,n,s,{pyramidal:o=!1}={}){const r=new qt,a=16,l=16,c=new Te(i,t,a,l);c.rotateX(-Math.PI/2);const u=c.attributes.position,h=i*.5,m=t*.5,d=o?0:Math.max(.2,h-m*.72);for(let f=0;f<u.count;f++){const p=u.getX(f),S=u.getZ(f),y=Math.abs(p),v=Math.abs(S);let C;if(o)C=Math.max(y/h,v/m);else{const M=Math.max(0,y-d)/Math.max(.001,h-d),x=v/m;C=Math.max(M,x)}const T=Math.min(1,C);let R=e*Math.pow(1-T,1.48);const w=Math.pow(y/h*(v/m),2.2);R+=w*e*.24,u.setY(f,R)}c.computeVertexNormals();const g=new q(c,n);g.castShadow=!0,g.receiveShadow=!0,r.add(g);const _=new q(new St(i*.88,.14,t*.88),s);if(_.position.y=.06,r.add(_),o){const f=new q(new oi(.18,.65,8),s);f.position.y=e+.28,r.add(f);const p=new q(new Rn(.16,10,8),s);p.position.y=e+.08,r.add(p)}else{const f=d*2.04,p=new q(new St(f,.22,.24),n);p.position.y=e+.06,r.add(p);for(const S of[-1,1]){const y=new q(new St(.22,.42,.22),n);y.position.set(S*(f*.5),e+.2,0),r.add(y)}}return r}function Li(i,t=1,e=!1){const n=new qt,s=new q(new Ut(.015,.015,.45,5),i.woodDark);s.position.y=-.22,n.add(s);const o=new q(new Ut(.14,.18,.07,8),i.woodDark);o.position.y=-.45,n.add(o);const r=new q(new Rn(.24,10,8),i.lanternGlow);r.scale.set(.86,1.15,.86),r.position.y=-.7,n.add(r);const a=new q(new Ut(.16,.12,.07,8),i.woodDark);if(a.position.y=-.96,n.add(a),e){const l=new Ea("#ffbe66",4.2,16,1.8);l.position.y=-.7,n.add(l)}return n.scale.setScalar(t),n}function lg(i,t){const e=new qt,n=34,s=5.4;for(const D of[-1,1]){const G=new q(new St(7.5,7,s+2.2),i.stone);G.position.set(D*(n+2.4),-.9,0),G.castShadow=!0,G.receiveShadow=!0,e.add(G);for(const j of[-1,1]){const nt=new q(new St(5.5,4,.9),i.stone);nt.position.set(D*(n+3.2),.7,j*(s*.5+1)),nt.receiveShadow=!0,e.add(nt)}}const o=92,r=new St(.76,.18,s),a=new St(.28,.36,s+.35),l=new St(.16,1.18,.16),c=new Rn(.11,8,6);for(let D=0;D<=o;D++){const G=D/o,j=-n+G*n*2,nt=On(j),dt=On(j+.5),xt=Math.atan2(dt-nt,.5),O=new q(r,D%3===0?i.woodDark:i.woodAged);if(O.position.set(j,nt,0),O.rotation.z=xt,O.castShadow=!0,O.receiveShadow=!0,e.add(O),D%2===0){const k=new q(a,i.woodDark);k.position.set(j,nt-.28,0),k.rotation.z=xt,k.castShadow=!0,e.add(k)}if(D%4===0&&Math.abs(j)>4.2)for(const k of[-1,1]){const Q=k*(s*.5-.18),et=new q(l,i.woodLacquer);et.position.set(j,nt+.62,Q),et.castShadow=!0,e.add(et);const ft=new q(c,i.woodAged);ft.position.set(j,nt+1.24,Q),e.add(ft)}}const u=[-2.3,-1.15,0,1.15,2.3];for(const D of u){const G=[];for(let xt=0;xt<=36;xt++){const O=-n+xt/36*n*2;G.push(new E(O,On(O)-.44,D))}const j=new Ge(G),nt=new We(j,48,.22,6,!1),dt=new q(nt,i.woodDark);dt.castShadow=!0,e.add(dt)}for(const D of[-2.35,-.8,.8,2.35]){const G=[];for(let nt=0;nt<=20;nt++){const dt=-1+nt/20*2,xt=dt*10.6,O=3.85+Math.cos(dt*Math.PI*.5)*2.55;G.push(new E(xt,O,D))}const j=new q(new We(new Ge(G),28,.18,6,!1),i.woodDark);j.castShadow=!0,e.add(j)}for(const D of[-1,1]){const G=D*(s*.5-.18);for(const j of[.52,1.05])for(const nt of[[-n,-4.3],[4.3,n]]){const dt=[];for(let k=0;k<=16;k++){const Q=nt[0]+k/16*(nt[1]-nt[0]);dt.push(new E(Q,On(Q)+j,G))}const xt=new We(new Ge(dt),24,.07,6,!1),O=new q(xt,i.woodLacquer);O.castShadow=!0,e.add(O)}}const h=[-29,-22,-15.8,-10.6,10.6,15.8,22,29],m=new Ut(.22,.26,13.5,8);for(const D of h){const G=On(D)-.45,j=new q(new St(.55,.45,s+.8),i.woodDark);j.position.set(D,G,0),j.castShadow=!0,e.add(j);for(const xt of[-2.2,-.75,.75,2.2]){const O=new q(m,i.woodDark);O.position.set(D,G-6.75,xt),O.castShadow=!0,e.add(O)}const nt=new q(new St(.16,.2,5.2),i.woodAged);nt.position.set(D,G-1.6,0),nt.rotation.x=.42,e.add(nt);const dt=nt.clone();dt.rotation.x=-.42,e.add(dt)}const d=new qt,g=On(0);d.position.set(0,g,0);const _=new q(new St(9.8,.42,9.2),i.woodDark);_.position.y=-.1,_.castShadow=!0,_.receiveShadow=!0,d.add(_);const f=[[-4,-3.7],[-4,3.7],[4,-3.7],[4,3.7],[-4,-1.7],[-4,1.7],[4,-1.7],[4,1.7]],p=new Ut(.19,.21,4.1,10);for(const[D,G]of f){const j=new q(p,i.woodLacquer);j.position.set(D,2.05,G),j.castShadow=!0,d.add(j)}for(const D of[-1,1]){const G=new q(new St(8.2,.88,.3),i.woodLacquer);G.position.set(0,.48,D*4),d.add(G)}const S=Hn(12.4,11.4,2.15,i.roofTile,i.woodDark,{pyramidal:!1});S.position.y=3.95,d.add(S);const y=new q(new St(6.6,2.45,6),i.woodLacquer);y.position.y=6.2,y.castShadow=!0,d.add(y);const v=new q(new St(4.4,1.38,6.14),i.windowLattice);v.position.y=6.22,d.add(v);const C=new q(new St(6.74,1.38,3.8),i.windowLattice);C.position.y=6.22,d.add(C);for(const D of[-1,1]){const G=new q(new St(7.8,.55,.14),i.woodDark);G.position.set(0,5.2,D*3.55),d.add(G)}for(let D=-4.2;D<=4.2;D+=1.05){const G=new q(new St(.12,.12,11.4),i.woodDark);G.position.set(D,4.02,0),d.add(G)}const T=Hn(10.6,9.6,3.15,i.roofTile,i.woodDark,{pyramidal:!1});T.position.y=7.3,d.add(T),[[-4.9,3.85,-4.4],[4.9,3.85,-4.4],[-4.9,3.85,4.4],[4.9,3.85,4.4]].forEach(([D,G,j],nt)=>{const dt=Li(i,1.1,nt<2);dt.position.set(D,G,j),d.add(dt)}),e.add(d);const w=new qt;w.position.set(31.5,On(31.5),2.15);const M=new q(new Ut(.06,.07,3.15,8),i.bamboo);M.position.y=1.58,w.add(M);const x=new q(new oi(1.85,.62,14),i.clothWhite);x.position.y=3.08,x.castShadow=!0,w.add(x);const P=new q(new St(1.6,.72,.85),i.woodDark);P.position.set(.3,.36,-.35),P.castShadow=!0,w.add(P);const U=new q(new St(1.66,.14,.9),i.clothIndigo);U.position.set(.3,.74,-.35),w.add(U);for(const D of[-.65,1.05]){const G=new q(new Ut(.18,.22,.56,10),i.stone);G.position.set(D,.28,-.2),w.add(G)}e.add(w);const I=new qt;I.position.set(-31.2,On(-31.2),-2.05);const B=new q(new Ut(.06,.07,3,8),i.bamboo);B.position.y=1.5,I.add(B);const N=new q(new oi(1.72,.58,14),i.clothWhite);N.position.y=2.95,N.castShadow=!0,I.add(N),e.add(I);const z=new q(new Ut(.05,.06,4.4,6),i.woodDark);z.position.set(35.2,2.4+2.2,3.3),e.add(z);const H=new q(new Te(.85,2.1),t("清茗","#e5dac2","#262926"));return H.position.set(34.7,2.4+3,3.3),e.add(H),e}function cg(i){const t=new qt;t.position.set(-31,0,35.5),t.rotation.y=.42;const e=14.5,n=30;for(let o=0;o<=n;o++){const r=o/n,a=-e*.5+r*e,c=.58+Math.sin(r*Math.PI)*1.25,u=Math.cos(r*Math.PI)*Math.PI*1.25/e,h=new q(new St(.46,.16,2.45),o%2?i.woodAged:i.woodDark);h.position.set(a,c,0),h.rotation.z=Math.atan(u),h.castShadow=!0,h.receiveShadow=!0,t.add(h)}for(const o of[-.95,.95]){const r=[];for(let l=0;l<=16;l++){const c=l/16,u=-e*.5+c*e;r.push(new E(u,.42+Math.sin(c*Math.PI)*1.22,o))}const a=new q(new We(new Ge(r),24,.14,6,!1),i.woodDark);a.castShadow=!0,t.add(a)}for(const o of[-3.4,0,3.4]){const r=.58+Math.sin((o+e*.5)/e*Math.PI)*1.25;for(const l of[-.9,.9]){const c=new q(new Ut(.11,.13,3.4,7),i.woodDark);c.position.set(o,r-1.75,l),c.castShadow=!0,t.add(c)}const a=new q(new St(.24,.24,2.3),i.woodDark);a.position.set(o,r-.28,0),t.add(a);for(const l of[-1,1]){const c=new q(new St(1.6,.14,.16),i.woodAged);c.position.set(o+l*.72,r-.75,.85),c.rotation.z=l*.65,t.add(c)}}const s=new q(new Ut(.12,.14,2.4,8),i.woodAged);return s.position.set(5.4,.45,2.8),s.rotation.z=.08,t.add(s),t}function hg(i){const t=new qt,e=43,n=26,s=ve(e,n);t.position.set(e,s,n),t.rotation.y=-.62;const o=new q(new Ut(4.6,5.1,1.3,6),i.stone);o.position.y=-.35,o.castShadow=!0,o.receiveShadow=!0,t.add(o);const r=new q(new Ut(4.1,4.3,.28,6),i.stone);r.position.y=.36,r.receiveShadow=!0,t.add(r);const a=3.35,l=3.55;for(let H=0;H<6;H++){const D=H/6*Math.PI*2+Math.PI/6,G=Math.cos(D)*a,j=Math.sin(D)*a,nt=new q(new Ut(.15,.17,l,10),i.woodLacquer);nt.position.set(G,.5+l*.5,j),nt.castShadow=!0,t.add(nt);const dt=new q(new Ut(.24,.28,.22,10),i.stone);if(dt.position.set(G,.56,j),t.add(dt),H!==2&&H!==5){const xt=(H+1)/6*Math.PI*2+Math.PI/6,O=(G+Math.cos(xt)*a)*.5,k=(j+Math.sin(xt)*a)*.5,Q=new q(new St(a*.96,.58,.16),i.woodLacquer);Q.position.set(O,.85,k),Q.rotation.y=-(D+Math.PI/6),t.add(Q)}}const c=Hn(8.9,8.9,2.85,i.roofTile,i.woodDark,{pyramidal:!0});c.position.y=4.02,t.add(c);const u=Li(i,.9,!0);u.position.set(.85,3.95,-.65),t.add(u);const h=new Ea("#fff0d0",3.4,7.5,1.5);h.position.set(.4,2.6,.6),t.add(h);const m=.5,d=m+.78,g=new qt,_=new q(new St(1.78,.08,1.04),i.woodDark);_.position.y=d,_.castShadow=!0,_.receiveShadow=!0,g.add(_);for(const H of[-.74,.74])for(const D of[-.39,.39]){const G=new q(new St(.08,.76,.08),i.woodDark);G.position.set(H,m+.38,D),G.castShadow=!0,g.add(G)}const f=new q(new St(1.52,.1,.82),i.woodLacquer);f.position.y=d-.08,g.add(f);for(const H of[-1.25,1.25]){const D=new q(new Ut(.27,.25,.07,12),i.woodDark);D.position.set(H,m+.46,.15),g.add(D);const G=new q(new Ut(.18,.22,.44,10),i.woodLacquer);G.position.set(H,m+.22,.15),g.add(G)}const p=[new ht(0,0),new ht(.08,0),new ht(.115,.08),new ht(.12,.19),new ht(.06,.27),new ht(.048,.35),new ht(.068,.39),new ht(.04,.42),new ht(0,.44)],S=new q(new vo(p,24),i.celadon);S.position.set(-.22,d+.04,-.08),S.castShadow=!0,g.add(S);const y=new Ge([new E(-.12,d+.18,-.08),new E(-.02,d+.26,-.08),new E(.03,d+.38,-.08)]);g.add(new q(new We(y,12,.015,8,!1),i.celadon));const v=new Ge([new E(-.32,d+.2,-.08),new E(-.41,d+.29,-.08),new E(-.27,d+.37,-.08)]);g.add(new q(new We(v,12,.015,8,!1),i.celadon));const C=[new ht(0,0),new ht(.11,0),new ht(.165,.08),new ht(.175,.15),new ht(.158,.15),new ht(.135,.05),new ht(0,.04)],T=new q(new vo(C,24),i.celadon);T.position.set(-.22,d+.04,-.08),g.add(T);const R=[[.14,.16],[-.12,.22]],w=new fe({color:"#9c672e",roughness:.12});for(const[H,D]of R){const G=new q(new Ut(.11,.07,.024,18),i.celadon);G.position.set(H,d+.052,D),g.add(G);const j=new q(new Ut(.072,.045,.085,18),i.celadon);j.position.set(H,d+.1,D),j.castShadow=!0,g.add(j);const nt=new q(new Ma(.062,16),w);nt.rotation.x=-Math.PI/2,nt.position.set(H,d+.138,D),g.add(nt)}const M=new q(new Ut(.14,.085,.032,18),i.celadon);M.position.set(.32,d+.055,.24),g.add(M);const x=new fe({color:"#b84c35",roughness:.35}),P=[[0,.03,0],[.05,.022,.03],[-.045,.022,.035],[.015,.022,-.048],[-.04,.022,-.03]];for(const[H,D,G]of P){const j=new q(new Rn(.032,10,8),x);j.scale.set(1,.85,1.15),j.position.set(.32+H,d+.068+D,.24+G),g.add(j)}const U=new E(.42,d+.04,-.14),I=new q(new Ut(.092,.078,.11,18),i.celadon);I.position.set(U.x,U.y+.08,U.z),I.castShadow=!0,g.add(I);const B=new q(new oi(.078,.08,16),i.bronze);B.position.set(U.x,U.y+.165,U.z),g.add(B);const N=new q(new St(.46,.012,.28),i.clothWhite);N.position.set(-.56,d+.046,.22),N.rotation.y=.18,g.add(N);for(const H of[-.23,.23]){const D=new q(new Ut(.022,.022,.34,8),i.woodLacquer);D.rotation.x=Math.PI/2,D.position.set(-.56+H*Math.cos(.18),d+.06,.22-H*Math.sin(.18)),D.rotation.z=-.18,g.add(D)}t.add(g),t.updateMatrixWorld(!0);const z=new E(U.x,U.y+.22,U.z);return t.localToWorld(z),{pavilion:t,incenseWorldPos:z}}function vs(i,{w:t=6.2,d:e=4.6,h:n=3.1,twoStory:s=!1,lit:o=!0}={}){const r=new qt,a=new q(new St(t+.85,2.5,e+1.4),i.stone);a.position.set(0,-.82,.28),a.receiveShadow=!0,a.castShadow=!0,r.add(a);const l=new q(new St(2.1,.24,.55),i.stone);l.position.set(0,.28,e*.5+1.05),l.receiveShadow=!0,r.add(l);const c=new q(new St(2.35,.24,.55),i.stone);c.position.set(0,.06,e*.5+1.48),c.receiveShadow=!0,r.add(c);const u=new q(new St(t,n,e),i.plaster);u.position.y=.4+n*.5,u.castShadow=!0,u.receiveShadow=!0,r.add(u);const h=[-t*.5,-t*.18,t*.18,t*.5];for(const S of h)for(const y of[-1,1]){const v=new q(new St(.2,n+.06,.2),i.woodDark);v.position.set(S,.4+n*.5,y*(e*.5+.02)),v.castShadow=!0,r.add(v)}const m=new q(new St(t+.24,.14,e+.24),i.woodDark);m.position.y=.4+n*.34,r.add(m);const d=new q(new St(t+.36,.22,e+.36),i.woodDark);d.position.y=.4+n,r.add(d);const g=e*.5+.85;for(const S of[-t*.46,-t*.16,t*.16,t*.46]){const y=new q(new Ut(.1,.11,n-.15,8),i.woodLacquer);y.position.set(S,.4+(n-.15)*.5,g),y.castShadow=!0,r.add(y);const v=new q(new Ut(.16,.19,.16,8),i.stone);v.position.set(S,.48,g),r.add(v)}const _=new q(new St(t+.2,.18,.18),i.woodDark);_.position.set(0,.4+n-.12,g),r.add(_);const f=Math.max(.55,t/9);for(let S=-t*.48;S<=t*.48;S+=f){const y=new q(new St(.09,.09,e+2.2),i.woodDark);y.position.set(S,.4+n+.04,.25),r.add(y)}if(o){const S=new q(new St(1.42,2.05,.18),i.woodDark);S.position.set(0,1.42,e*.5+.04),r.add(S);const y=new q(new St(1.16,1.88,.22),i.woodLacquer);y.position.set(0,1.38,e*.5+.04),r.add(y);for(const C of[-t*.34,t*.34]){const T=new q(new St(1.18,1.05,.14),i.windowLattice);T.position.set(C,1.98,e*.5+.04),r.add(T);const R=new q(new St(1.34,.1,.26),i.woodDark);R.position.set(C,1.43,e*.5+.09),r.add(R)}const v=new q(new Ut(.18,.22,.48,10),i.stone);v.position.set(t*.32,.66,g-.35),r.add(v)}const p=Hn(t+2.3,e+3,2.05,i.roofTile,i.woodDark);if(p.position.set(0,.4+n-.06,.32),r.add(p),s){const S=t*.74,y=e*.74,v=2.4,C=new q(new St(S,v,y),i.woodLacquer);if(C.position.y=.4+n+1.08+v*.5,C.castShadow=!0,r.add(C),o){const w=new q(new St(S*.7,1.05,y+.1),i.windowLattice);w.position.y=.4+n+1.08+v*.52,r.add(w)}const T=new q(new St(S+.8,.52,.14),i.woodDark);T.position.set(0,.4+n+1.38,y*.5+.42),r.add(T);const R=Hn(S+2.3,y+2.3,2.15,i.roofTile,i.woodDark);R.position.y=.4+n+1.08+v-.08,r.add(R)}return r}function ug(i){const t=new qt,e=-49.2,n=-21.5,s=ve(e,n);t.position.set(e,s,n),t.rotation.y=.35;const o=vs(i,{w:5.4,d:4.2,h:2.9,twoStory:!1,lit:!0});t.add(o);const r=new qt;r.position.set(3.25,.75,-.1);const a=new q(new _s(1.9,.12,8,24),i.woodDark);a.rotation.y=Math.PI/2,a.position.x=-.34,r.add(a);const l=a.clone();l.position.x=.34,r.add(l);const c=new q(new Ut(.18,.18,1.5,10),i.woodDark);c.rotation.z=Math.PI/2,r.add(c);for(let h=0;h<12;h++){const m=h/12*Math.PI*2,d=new q(new St(.11,3.7,.12),i.woodAged);d.rotation.x=m,r.add(d);const g=new q(new St(.82,.09,.46),i.woodDark);g.position.set(0,Math.cos(m)*1.88,Math.sin(m)*1.88),g.rotation.x=m+.35,g.castShadow=!0,r.add(g)}t.add(r);const u=new q(new St(.88,.24,5.4),i.woodAged);return u.position.set(3.25,2.7,-2.6),u.rotation.x=.12,t.add(u),{mill:t,wheel:r}}function dg(i){const t=new qt,e=-72,n=-108,s=ve(e,n);t.position.set(e,s,n),t.rotation.y=.48;const o=vs(i,{w:14,d:9.5,h:4.8,twoStory:!0,lit:!0});t.add(o);const r=vs(i,{w:7.5,d:5,h:3.2,twoStory:!1,lit:!0});r.position.set(-11.5,-.5,4.2),r.rotation.y=.35,t.add(r);const a=new qt;a.position.set(13.5,1,-3.5);const l=new q(new Ut(3.2,3.8,3.2,8),i.stone);l.position.y=-1.4,a.add(l);let c=0;for(let h=0;h<5;h++){const m=1-h*.14,d=4.4*m,g=2.9*m,_=new q(new Ut(d*.52,d*.56,g,8),h%2===0?i.plaster:i.woodLacquer);_.position.y=c+g*.5,_.castShadow=!0,a.add(_);const f=Hn(d*1.72,d*1.72,1.35*m,i.roofTile,i.woodDark,{pyramidal:!0});f.position.y=c+g-.1,a.add(f),c+=g+.55*m}const u=new q(new Ut(.05,.16,3.2,8),i.bronze);return u.position.y=c+1.8,a.add(u),t.add(a),t}function fg(i,t){const{materials:e,createBannerMaterial:n}=t,s=new qt;s.add(lg(e,n)),s.add(cg(e));const{pavilion:o,incenseWorldPos:r}=hg(e);s.add(o);const{mill:a,wheel:l}=ug(e);s.add(a),s.add(dg(e)),[{x:-45.5,z:14.5,rot:.42,w:6.8,d:4.8,h:3.1,twoStory:!0},{x:-52.5,z:21,rot:.22,w:5.6,d:4.2,h:2.8,twoStory:!1},{x:-41,z:23.5,rot:.55,w:5.2,d:3.9,h:2.7,twoStory:!1},{x:-43.5,z:4.8,rot:.12,w:6,d:4.4,h:2.9,twoStory:!1},{x:42.5,z:-5.5,rot:-1.48,w:7.4,d:5,h:3.2,twoStory:!0},{x:44.5,z:5.8,rot:-1.65,w:5.8,d:4.4,h:2.9,twoStory:!1},{x:52.5,z:-17.5,rot:-1.22,w:6.4,d:4.6,h:3,twoStory:!0},{x:47,z:-24.5,rot:-1.05,w:5.4,d:4,h:2.7,twoStory:!1},{x:35.5,z:-64,rot:-1.35,w:5.6,d:4.2,h:2.8,twoStory:!1}].forEach((D,G)=>{const j=vs(e,D),nt=ve(D.x,D.z);if(j.position.set(D.x,nt,D.z),j.rotation.y=D.rot,G===0||G===4||G===6){const dt=Li(e,.95,G===4);dt.position.set(D.w*.35,D.h+.25,D.d*.5+.65),j.add(dt)}s.add(j)});const u=new qt;u.position.set(-34.5,.85,15.5),u.rotation.y=.18;const h=new q(new St(8.2,.22,2.8),e.woodAged);h.castShadow=!0,h.receiveShadow=!0,u.add(h);for(const D of[-3.4,-1.1,1.1,3.4])for(const G of[-1.15,1.15]){const j=new q(new Ut(.11,.13,3.6,7),e.woodDark);j.position.set(D,-1.5,G),u.add(j)}s.add(u);const m=new q(new Ut(.05,.06,4.6,6),e.woodDark),d=ve(-39.5,13);m.position.set(-39.5,d+2.3,13),s.add(m);const g=new q(new Te(.82,2.05),n("山泉","#dfd5be","#263432"));g.position.set(-39,d+3.1,13),g.rotation.y=.35,s.add(g);const _=new qt;_.position.set(146,0,26),_.rotation.y=-.35;const f=new q(new St(6.8,.3,6.2),e.woodAged);f.position.y=1.65,f.castShadow=!0,f.receiveShadow=!0,_.add(f);for(const D of[-2.9,0,2.9])for(const G of[-2.6,2.6]){const j=new q(new Ut(.14,.17,5.2,7),e.woodDark);j.position.set(D,-.7,G),_.add(j)}for(const D of[-2.6,2.6])for(const G of[-2.3,2.3]){const j=new q(new Ut(.15,.17,3.4,8),e.woodLacquer);j.position.set(D,3.35,G),j.castShadow=!0,_.add(j)}const p=Hn(8.8,8.2,2.4,e.roofTile,e.woodDark,{pyramidal:!1});p.position.y=4.95,_.add(p);const S=Li(e,1,!0);S.position.set(0,4.9,2.6),_.add(S);const y=new q(new St(14,.2,2),e.woodAged);y.position.set(8.2,1.65,-2.5),y.rotation.y=.35,_.add(y),s.add(_);const v=new qt;v.position.set(122,0,17.5),v.rotation.y=.14;const C=24;for(let D=0;D<=40;D++){const G=D/40,j=-C*.5+G*C,nt=1.15+Math.sin(G*Math.PI)*2.65,dt=Math.cos(G*Math.PI)*Math.PI*2.65/C,xt=new q(new St(.58,.16,3.4),D%2?e.woodAged:e.woodDark);if(xt.position.set(j,nt,0),xt.rotation.z=Math.atan(dt),xt.castShadow=!0,xt.receiveShadow=!0,v.add(xt),D%5===0)for(const O of[-1,1]){const k=new q(new St(.13,.95,.13),e.woodLacquer);k.position.set(j,nt+.5,O*1.55),v.add(k)}}for(const D of[-7.5,-2.5,2.5,7.5]){const G=1.15+Math.sin((D+C*.5)/C*Math.PI)*2.65;for(const j of[-1.2,1.2]){const nt=new q(new Ut(.15,.18,6.2,7),e.woodDark);nt.position.set(D,G-3.1,j),v.add(nt)}}s.add(v);const T=new qt;T.position.set(-118,0,16),T.rotation.y=-.18;const R=22;for(let D=0;D<=34;D++){const G=D/34,j=-R*.5+G*R,dt=1.25+Math.sin(G*Math.PI)*3.15,xt=Math.cos(G*Math.PI)*Math.PI*3.15/R,O=new q(new St(.72,.65,3.8),e.stone);O.position.set(j,dt-.15,0),O.rotation.z=Math.atan(xt),O.castShadow=!0,O.receiveShadow=!0,T.add(O);for(const k of[-1,1]){const Q=new q(new St(.7,.65,.28),e.stone);Q.position.set(j,dt+.45,k*1.75),Q.rotation.z=Math.atan(xt),T.add(Q)}}for(const D of[-1,1]){const G=new q(new St(6.5,6,4.4),e.stone);G.position.set(D*10.5,-.8,0),G.receiveShadow=!0,T.add(G)}s.add(T);const w=new qt,M=ve(-152,-4);w.position.set(-152,M,-4),w.rotation.y=.35;const x=new q(new Ut(4.2,4.8,2.4,6),e.stone);x.position.y=-.8,w.add(x);for(let D=0;D<6;D++){const G=D/6*Math.PI*2,j=new q(new Ut(.14,.16,3.6,8),e.woodLacquer);j.position.set(Math.cos(G)*3.1,2.2,Math.sin(G)*3.1),j.castShadow=!0,w.add(j)}const P=Hn(8.6,8.6,2.9,e.roofTile,e.woodDark,{pyramidal:!0});P.position.y=3.95,w.add(P);const U=Li(e,1,!1);U.position.set(0,3.85,0),w.add(U),s.add(w),[{x:164,z:7.5,rot:-.25,w:7.2,d:4.8,h:3.1,twoStory:!0},{x:173.5,z:14,rot:-.52,w:5.8,d:4.2,h:2.8,twoStory:!1},{x:155.5,z:1.5,rot:-.15,w:5.6,d:4.2,h:2.8,twoStory:!1},{x:95,z:9.5,rot:.28,w:7.8,d:5.2,h:3.2,twoStory:!0},{x:103.5,z:4.5,rot:.12,w:6,d:4.4,h:2.9,twoStory:!1},{x:87.5,z:15,rot:.42,w:5.4,d:4,h:2.7,twoStory:!1},{x:-91.5,z:15.5,rot:.35,w:6.6,d:4.6,h:3,twoStory:!0},{x:-99.5,z:21,rot:.52,w:5.4,d:4,h:2.8,twoStory:!1},{x:-138,z:11.5,rot:.2,w:5.8,d:4.2,h:2.8,twoStory:!1}].forEach((D,G)=>{const j=vs(e,D);if(j.position.set(D.x,ve(D.x,D.z),D.z),j.rotation.y=D.rot,G===0||G===3||G===6){const nt=Li(e,.95,!1);nt.position.set(D.w*.32,D.h+.25,D.d*.5+.65),j.add(nt)}s.add(j)});const B=new q(new Ut(.05,.06,4.6,6),e.woodDark),N=ve(158,12.5);B.position.set(158,N+2.3,12.5),s.add(B);const z=new q(new Te(.84,2.05),n("渔歌","#e4d8be","#263432"));z.position.set(157.5,N+3.1,12.5),z.rotation.y=-.25,s.add(z);function H(D,G,j,nt,dt){const xt=new qt,O=j-D,k=nt-G,Q=Math.hypot(O,k),et=Math.atan2(O,k),ft=new q(new St(.45,2.1,Q),e.woodDark);ft.position.set((D+j)*.5,.55,(G+nt)*.5),ft.rotation.y=et,ft.castShadow=!0,ft.receiveShadow=!0,xt.add(ft);const At=new q(new St(2.2,1.8,Q),e.stone);At.position.set((D+j)*.5+Math.cos(et)*(D<0?-1.1:1.1),.42,(G+nt)*.5),At.rotation.y=et,At.receiveShadow=!0,xt.add(At);for(let Nt=0;Nt<=dt;Nt++){const Jt=Nt/dt,Gt=D+O*Jt,ae=G+k*Jt,F=2.6+Nt*7%5*.14,Ee=new q(new Ut(.13,.16,F,7),e.woodAged);Ee.position.set(Gt,F*.5-.7,ae),Ee.castShadow=!0,xt.add(Ee)}s.add(xt)}return H(-33.5,3.8,-35.8,22,14),H(-33.5,-3.8,-36.5,-16.5,10),H(33.5,3.8,35.2,16,10),H(33.5,-3.8,37.8,-22,14),H(152,18.5,174,21.5,14),i.add(s),{root:s,incenseWorldPos:r,update(D){l.rotation.x+=D*.95}}}function eh(i,t,e){const o=[],r=[],a=[];for(let u=0;u<=20;u++){const h=u/20,m=(h-.5)*i,d=Math.sin(h*Math.PI),g=t*.5*(.14+.86*Math.pow(d,.65)),_=Math.pow(Math.abs(h-.5)*2,2.3)*e*.55,f=e*(.35+.65*Math.pow(d,.5));for(let p=0;p<=8;p++){const S=p/8,y=(S-.5)*Math.PI,v=Math.sin(y)*g,C=-Math.cos(y)*f+_;o.push(v,C,m),r.push(h*2,S)}}const l=9;for(let u=0;u<20;u++)for(let h=0;h<8;h++){const m=u*l+h,d=(u+1)*l+h,g=(u+1)*l+(h+1),_=u*l+(h+1);a.push(m,d,_,d,g,_)}const c=new he;return c.setAttribute("position",new Yt(o,3)),c.setAttribute("uv",new Yt(r,2)),c.setIndex(a),c.computeVertexNormals(),c}function cr(i){const t=new qt,e=i.woodAged.clone();e.side=pe;const n=new q(eh(5.6,1.58,.68),e);n.position.y=.42,n.castShadow=!0,n.receiveShadow=!0,t.add(n);for(const o of[-1.25,0,1.25]){const r=o===0?1.4:1.14,a=new q(new St(r,.06,.34),i.woodDark);a.position.set(0,.36,o),a.castShadow=!0,t.add(a)}for(const o of[-1,1]){const r=new qt,a=new q(new Ut(.034,.038,3.3,6),i.woodAged);a.rotation.x=Math.PI/2,r.add(a);const l=new q(new St(.16,.03,.72),i.woodDark);l.position.z=-1.65,r.add(l),r.position.set(o*.36,.46,.15),r.rotation.y=o*.12,t.add(r)}const s=new q(new Ut(.24,.18,.34,10),i.bamboo);return s.position.set(-.18,.45,1.75),t.add(s),t}function to(i,{hasMast:t=!0,hasSail:e=!1,lanternLight:n=!1}={}){const s=new qt,o=i.woodDark.clone();o.side=pe;const r=new q(eh(12,3.05,1.35),o);r.position.y=.78,r.castShadow=!0,r.receiveShadow=!0,s.add(r);const a=new q(new St(2.5,.12,9),i.woodAged);a.position.set(0,.62,0),a.receiveShadow=!0,s.add(a);const l=5.3,c=2.24,u=1.38,h=new q(new St(c,u,l),i.woodDark);h.position.set(0,.68+u*.5,-.4),h.castShadow=!0,h.receiveShadow=!0,s.add(h);const m=new q(new St(c+.07,.62,1.95),i.windowLattice);m.position.set(0,1.44,-.35),s.add(m);const d=new q(new Ut(.22,.26,.56,10),i.stone);d.position.set(-.55,.96,3.1),s.add(d);const g=new q(new Ut(.32,.24,.42,10),i.bamboo);g.position.set(.58,.88,2.85),s.add(g);const _=new q(new _s(.24,.07,6,12),i.bamboo);_.rotation.x=Math.PI/2,_.position.set(0,.74,4.15),s.add(_);const f=1.24,p=new Ut(f,f,l+.5,16,1,!0,-Math.PI*.44,Math.PI*.88);p.rotateZ(Math.PI/2),p.rotateY(Math.PI/2);const S=i.bamboo.clone();S.side=pe;const y=new q(p,S);y.position.set(0,1.46,-.4),y.castShadow=!0,s.add(y);for(let T=-2.4;T<=2.4;T+=1.2){const R=new q(new _s(f+.02,.035,6,16,Math.PI*.88),i.woodDark);R.position.set(0,1.46,-.4+T),R.rotation.z=Math.PI*.06,s.add(R)}const v=new q(new Rn(.18,8,8),i.lanternGlow);if(v.scale.set(.85,1.2,.85),v.position.set(0,2.02,2.55),s.add(v),n){const T=new Ea("#ffbe62",3.2,12,1.8);T.position.set(0,2,2.55),s.add(T)}if(t){const T=new q(new Ut(.06,.11,7.6,8),i.woodAged);T.position.set(0,4.3,2.95),T.rotation.x=-.06,T.castShadow=!0,s.add(T);const R=new _a({color:"#463b2d"}),w=[new E(0,7.8,2.7),new E(0,1.2,5.7),new E(0,7.8,2.7),new E(-1.35,1.1,1.4),new E(0,7.8,2.7),new E(1.35,1.1,1.4),new E(0,6.4,2.8),new E(0,2.6,-3)];if(s.add(new Bc(new he().setFromPoints(w),R)),e){const M=new q(new Te(2.6,4.2,6,8),i.clothWhite),x=M.geometry.attributes.position;for(let P=0;P<x.count;P++){const U=x.getX(P),I=x.getY(P);x.setZ(P,Math.cos(U/1.3*Math.PI*.5)*Math.cos(I/2.1*Math.PI*.5)*.36)}M.geometry.computeVertexNormals(),M.position.set(.35,5.1,2.75),M.rotation.y=.25,M.castShadow=!0,s.add(M)}}const C=new q(new Ut(.04,.06,4.8,6),i.woodAged);return C.position.set(.35,.65,-6.3),C.rotation.x=1.22,s.add(C),s}function pg(i,t){const{materials:e}=t,n=new qt,s=[],o=cr(e);o.position.set(-26.8,.04,41.2),o.rotation.y=-.82,n.add(o),s.push({mesh:o,baseY:.04,phase:.3,bobAmp:.05,rollAmp:.024,drift:!1}),[{x:-14.8,z:23,rot:.22,hasMast:!0,hasSail:!1,lanternLight:!0},{x:15.2,z:18,rot:-.18,hasMast:!0,hasSail:!1,lanternLight:!0},{x:-25.2,z:14.5,rot:.14,hasMast:!1,hasSail:!1,lanternLight:!1},{x:19.5,z:-26,rot:-.25,hasMast:!0,hasSail:!0,lanternLight:!1},{x:-17.5,z:-52,rot:.32,hasMast:!0,hasSail:!0,lanternLight:!1}].forEach((h,m)=>{const d=to(e,h);d.position.set(h.x,.04,h.z),d.rotation.y=h.rot,n.add(d),s.push({mesh:d,baseY:.04,phase:m*1.4,bobAmp:.06,rollAmp:.02,drift:!1})});const a=to(e,{hasMast:!1,hasSail:!1,lanternLight:!0});n.add(a),s.push({mesh:a,baseY:.05,phase:2.1,bobAmp:.048,rollAmp:.016,drift:!0,zStart:-34,zEnd:14,zOffset:10,speed:.55,xOffset:0});const l=to(e,{hasMast:!0,hasSail:!0,lanternLight:!1});l.position.set(-4.2,.05,-26),l.rotation.y=.15,n.add(l),s.push({mesh:l,baseY:.05,phase:3.3,bobAmp:.05,rollAmp:.018,drift:!1});const c=cr(e);return n.add(c),s.push({mesh:c,baseY:.04,phase:4,bobAmp:.04,rollAmp:.02,drift:!0,zStart:-115,zEnd:-55,zOffset:25,speed:.78,xOffset:-3.5}),[{type:"canal",x:158,z:48,rot:-1.15,hasMast:!0,hasSail:!0},{type:"canal",x:126,z:54,rot:-1.35,hasMast:!0,hasSail:!1},{type:"row",x:140,z:34,rot:.65},{type:"row",x:168,z:32,rot:-.45},{type:"canal",x:-132,z:44,rot:1.25,hasMast:!0,hasSail:!0},{type:"row",x:-158,z:36,rot:.85},{type:"row",x:-112,z:38,rot:-.6}].forEach((h,m)=>{const d=h.type==="canal"?to(e,{hasMast:h.hasMast,hasSail:h.hasSail,lanternLight:!1}):cr(e);d.position.set(h.x,.04,h.z),d.rotation.y=h.rot,n.add(d),s.push({mesh:d,baseY:.04,phase:5.2+m*.9,bobAmp:.048,rollAmp:.02,drift:!1})}),i.add(n),{group:n,update(h){for(let m=0;m<s.length;m++){const d=s[m];if(d.mesh.position.y=d.baseY+Math.sin(h*1.25+d.phase)*d.bobAmp,d.mesh.rotation.z=Math.sin(h*.95+d.phase*1.3)*d.rollAmp,d.mesh.rotation.x=Math.cos(h*.8+d.phase)*(d.rollAmp*.55),d.drift){const g=d.zEnd-d.zStart,_=d.zStart+(h*d.speed+d.zOffset)%g,f=ia(_)+d.xOffset,p=ia(_+1)+d.xOffset;d.mesh.position.x=f,d.mesh.position.z=_,d.mesh.rotation.y=Math.atan2(p-f,1)}}}}}function Ca(i){let t=i>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function mg(i,t){if(Math.abs(t)<11&&Math.abs(i)<42||Math.hypot(i+28,t-40)<15.5||Math.hypot(i+54,t+27)<17.5||Math.hypot(i+36,t+18)<11||Math.hypot(i-35,t-21)<11||Math.hypot(i-122,t-17)<14||Math.hypot(i+118,t-16)<14)return!1;const e=[ln.teaPavilion,ln.westVillage,ln.watermill,ln.eastBridgehead,ln.eastVillage,ln.mountainTemple,ln.eastScrollVillage,ln.eastManor,ln.westScholarCliff,ln.westScrollVillage];for(const n of e)if(Math.hypot(i-n.x,t-n.z)<n.rInner*.98)return!1;return!0}function Ra(i){const t=[],e=[],n=[],s=[];let o=0;for(const a of i){const l=a.attributes.position,c=a.attributes.normal,u=a.attributes.uv;for(let h=0;h<l.count;h++)t.push(l.getX(h),l.getY(h),l.getZ(h)),e.push(c.getX(h),c.getY(h),c.getZ(h)),n.push(u?u.getX(h):0,u?u.getY(h):0);if(a.index)for(let h=0;h<a.index.count;h++)s.push(a.index.getX(h)+o);else for(let h=0;h<l.count;h++)s.push(h+o);o+=l.count,a.dispose()}const r=new he;return r.setAttribute("position",new Yt(t,3)),r.setAttribute("normal",new Yt(e,3)),r.setAttribute("uv",new Yt(n,2)),r.setIndex(s),r}function gg(){const i=[],t=new Ge([new E(0,-1.8,0),new E(.18,.6,.12),new E(-.12,2.3,.25),new E(.22,4.1,.08)]);i.push(new We(t,8,.21,6,!1));const e=[[new E(-.08,2.2,.22),new E(-1.15,3.05,.85),new E(-1.85,3.3,1.1)],[new E(.08,2.9,.16),new E(1.1,3.65,-.55),new E(1.75,3.85,-.85)],[new E(.14,3.5,.1),new E(-.45,4.35,-1.1),new E(-.85,4.75,-1.55)]];for(const n of e)i.push(new We(new Ge(n),5,.095,5,!1));return Ra(i)}function _g(){const i=[{x:-1.7,y:3.35,z:1,sx:2.8,sy:2.2},{x:1.65,y:3.9,z:-.75,sx:2.9,sy:2.3},{x:-.75,y:4.8,z:-1.35,sx:2.6,sy:2.1},{x:.25,y:4.45,z:.15,sx:3.3,sy:2.5}],t=[];for(let e=0;e<i.length;e++){const n=i[e];for(let s=0;s<3;s++){const o=new Te(n.sx,n.sy);o.rotateX(s===2?-.95:(s-.5)*.28),o.rotateY(s/3*Math.PI+e*.72),o.translate(n.x,n.y+(s===2?.3:0),n.z),t.push(o)}}return Ra(t)}function vg(){const i=[];for(let t=0;t<3;t++){const e=new Te(1.55,1.35);e.translate(0,.62,0),e.rotateY(t/3*Math.PI),i.push(e)}return Ra(i)}function Ql(i,t,e,n=3,s=Math.random){const o=new qt,r=new Te(t*2,e*2);for(let l=0;l<n;l++){const c=new q(r,i);c.rotation.y=l/n*Math.PI+(s()-.5)*.4,c.rotation.x=(s()-.5)*.38,c.castShadow=!0,c.receiveShadow=!0,o.add(c)}const a=new q(r,i);return a.rotation.x=-Math.PI*.44+(s()-.5)*.28,a.rotation.z=s()*Math.PI,a.position.y=e*.22,a.castShadow=!0,o.add(a),o}function xg(i,t,e=1,n=1){const s=Ca(n),o=new qt,r=(s()-.5)*1.8,a=(s()-.5)*1.8,l=5.4+s()*2.4,c=new Ge([new E(0,-1.6,0),new E(r*.35,l*.3,a*.35),new E(r,l*.72,a),new E(r*.75,l,a*.75)]),u=new q(new We(c,10,.24,7,!1),i);u.castShadow=!0,o.add(u);const h=6+Math.floor(s()*3);for(let g=0;g<h;g++){const _=.46+g/h*.5,f=c.getPoint(_),p=g*2.38+s()*.65,S=(1.6+(1-_)*2.4)*(.85+s()*.35),y=new E(f.x+Math.cos(p)*S*.55,f.y+.1+s()*.35,f.z+Math.sin(p)*S*.55),v=new E(f.x+Math.cos(p)*S,f.y+.38+s()*.55,f.z+Math.sin(p)*S),C=new q(new We(new Ge([f,y,v]),5,.09,5,!1),i);C.castShadow=!0,o.add(C);const T=1.65+s()*.9,R=Ql(t,T,T*.78,3,s);R.position.copy(v),o.add(R)}const m=c.getPoint(1),d=Ql(t,2.3,1.75,3,s);return d.position.set(m.x,m.y+.35,m.z),o.add(d),o.scale.setScalar(e),o}function Mg(i,t,e=1,n=10){const s=Ca(n),o=new qt,r=.75+s()*.9,a=new Ge([new E(0,-1.6,0),new E(r*.4,2.1,.15),new E(r,4.4,-.1)]),l=new q(new We(a,8,.25,7,!1),i);l.castShadow=!0,o.add(l);const c=new E(r,4.5,-.1),u=new Te(2.7,3.9);for(let h=0;h<9;h++){const m=h/9*Math.PI*2+s()*.4,d=.65+s()*1.6,g=c.x+Math.cos(m)*d,_=c.z+Math.sin(m)*d,f=c.y+.35+s()*.85,p=new q(new We(new Gc(new E(r*.82,3.5,0),new E(g,f,_)),2,.08,5,!1),i);o.add(p);for(let S=0;S<2;S++){const y=new q(u,t);y.position.set(g,f-1.45,_),y.rotation.y=m+S*(Math.PI*.5)+(s()-.5)*.3;const v=.8+s()*.45;y.scale.set(v,v*(.95+s()*.3),v),y.castShadow=!0,o.add(y)}}return o.scale.setScalar(e),o}function yg(i,t){const e=Ca(1118),n=new qt,s=new fe({map:t.materials.woodDark.map,color:new ot("#665240"),roughness:.94}),o=t.materials.pineCard,r=t.materials.willowCard,a=t.materials.grassCard,l=t.materials.stone.clone();l.color=new ot("#748375"),[{x:48.2,z:22.8,sc:1.25},{x:48.8,z:30.8,sc:1.32},{x:40.5,z:32.8,sc:1.08},{x:-65.5,z:-24.5,sc:1.32},{x:-58.5,z:-42.5,sc:1.25},{x:-37.5,z:-8.8,sc:1.18},{x:37.8,z:9.2,sc:1.2},{x:-39.5,z:9.5,sc:1.12},{x:-39.5,z:36.5,sc:1.18},{x:-24.5,z:27.5,sc:.98},{x:108,z:12,sc:1.32},{x:86,z:8.5,sc:1.22},{x:171,z:2.5,sc:1.25},{x:184,z:16,sc:1.35},{x:-145,z:-10,sc:1.35},{x:-160,z:.5,sc:1.3},{x:-104,z:10.5,sc:1.2}].forEach((N,z)=>{const H=ve(N.x,N.z);if(H>.3){const D=xg(s,o,N.sc,100+z*17);D.position.set(N.x,H,N.z),D.rotation.y=e()*Math.PI*2,n.add(D)}});const u=[{x:-33.2,z:6.2,rot:.2,sc:1.12},{x:-33.5,z:-6.5,rot:-.3,sc:1.1},{x:33.8,z:-6.8,rot:3.1,sc:1.18},{x:33.5,z:6.8,rot:2.9,sc:1.05},{x:-37.5,z:27.5,rot:.4,sc:1.08},{x:-42.5,z:31.5,rot:.5,sc:1.05},{x:38,z:-18,rot:2.8,sc:1.12},{x:154,z:16.5,rot:-.4,sc:1.18},{x:136,z:16,rot:.3,sc:1.12},{x:108.5,z:19,rot:-.2,sc:1.08},{x:-106,z:20.5,rot:.5,sc:1.15},{x:-131,z:18,rot:-.3,sc:1.1}],h=[];u.forEach((N,z)=>{const H=ve(N.x,N.z);if(H>.2){const D=Mg(s,r,N.sc,300+z*13);D.position.set(N.x,H,N.z),D.rotation.y=N.rot,n.add(D),h.push({tree:D,phase:z*1.1})}});const m=540,d=gg(),g=_g(),_=new Vs(d,s,m),f=o.clone(),p=new Vs(g,f,m);p.castShadow=!0,p.receiveShadow=!0;const S=new me,y=new ot,v=["#88b698","#709e86","#9ec288","#689288","#a8af78","#b89a68"];let C=0,T=0;for(;C<m&&T<9500;){T++;const N=(e()-.5)*530,z=(e()-.5)*420;if(th(N,z)<5.5||!mg(N,z))continue;const D=ve(N,z);if(D<1.2||D>48||sg(N,z,1.4).y<.72)continue;const j=(.78+e()*1)*(D>26?.84:1.08);S.position.set(N,D-.35,z),S.rotation.set((e()-.5)*.16,e()*Math.PI*2,(e()-.5)*.16),S.scale.set(j,j*(.88+e()*.36),j),S.updateMatrix(),_.setMatrixAt(C,S.matrix),p.setMatrixAt(C,S.matrix);const nt=e()<.12?v[5]:v[Math.floor(e()*5)];y.set(nt),p.setColorAt(C,y),C++}_.count=C,p.count=C,_.instanceMatrix.needsUpdate=!0,p.instanceMatrix.needsUpdate=!0,p.instanceColor&&(p.instanceColor.needsUpdate=!0),n.add(_,p);const R=new Sa(1,2),w=R.attributes.position;for(let N=0;N<w.count;N++){const z=w.getX(N),H=w.getY(N),D=w.getZ(N),G=.8+.28*Math.sin(z*3.1+H*2.4)*Math.cos(D*2.9);w.setXYZ(N,z*G,H*G*.72,D*G)}R.computeVertexNormals();const M=[{x:-58.2,z:-37.2,sc:4.2},{x:-50.8,z:-35.8,sc:2.6},{x:-57.8,z:-26.8,sc:3.1},{x:-67.5,z:-39.5,sc:4.8},{x:-62.5,z:-31,sc:3.4},{x:117.5,z:3.5,sc:2.3},{x:123.5,z:5,sc:2.5},{x:-37.5,z:39,sc:1.9},{x:-24.2,z:32.5,sc:1.6},{x:-34,z:-4.4,sc:1.8},{x:34.8,z:4.6,sc:1.9}];for(let N=0;N<85;N++){const z=(e()-.5)*390,H=-90+e()*165;if(Math.hypot(z-36,H-22)<14||Math.hypot(z+26,H-41)<14)continue;const D=ve(z,H);D>-.25&&D<2.2&&M.push({x:z,z:H,sc:.75+e()*1.45})}const x=new Vs(R,l,M.length);x.receiveShadow=!0,x.castShadow=!0,M.forEach((N,z)=>{const H=ve(N.x,N.z);S.position.set(N.x,H-N.sc*.2,N.z),S.rotation.set(e()*.35,e()*Math.PI*2,e()*.35),S.scale.set(N.sc*(.95+e()*.38),N.sc*(.58+e()*.32),N.sc),S.updateMatrix(),x.setMatrixAt(z,S.matrix)}),x.instanceMatrix.needsUpdate=!0,n.add(x);const P=680,U=vg(),I=new Vs(U,a,P);I.receiveShadow=!0;let B=0;for(let N=0;N<9e3&&B<P;N++){const z=(e()-.5)*410,H=-85+e()*165;if(Math.hypot(z+24,H-44)<11.5)continue;const D=ve(z,H);if(D>-.15&&D<5.5){S.position.set(z,D-.14,H),S.rotation.set((e()-.5)*.18,e()*Math.PI*2,(e()-.5)*.18);const G=.75+e()*1.15;S.scale.set(G,G*(.8+e()*.65),G),S.updateMatrix(),I.setMatrixAt(B++,S.matrix)}}return I.count=B,I.instanceMatrix.needsUpdate=!0,n.add(I),i.add(n),{group:n,update(N){for(let z=0;z<h.length;z++){const H=h[z];H.tree.rotation.z=Math.sin(N*.85+H.phase)*.022}}}}function Sg(i,t,e,n){const s=new qt,o=[],r=new ye({transparent:!0,depthWrite:!1,side:pe,uniforms:{uTime:t.uTime,uFogColor:t.uFogColor,uFogWarmColor:t.uFogWarmColor,uSunDir:t.uSunDir,tMist:{value:e}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uFogColor;
      uniform vec3 uFogWarmColor;
      uniform vec3 uSunDir;
      uniform sampler2D tMist;
      varying vec2 vUv;
      varying vec3 vWorldPos;

      void main() {
        vec4 tex = texture2D(tMist, vUv);
        // Soft edge fade
        float radial = smoothstep(0.5, 0.14, length(vUv - 0.5));
        float dist = length(vWorldPos - cameraPosition);
        // Fade out gently if camera flies very close to avoid clipping artifacts
        float nearFade = smoothstep(14.0, 38.0, dist);
        vec3 vDir = normalize(vWorldPos - cameraPosition);
        float sunGlow = pow(max(dot(vDir, normalize(uSunDir)), 0.0), 3.0);
        vec3 col = mix(uFogColor * 1.06, uFogWarmColor * 1.1, sunGlow * 0.65);
        float alpha = tex.a * radial * nearFade * 0.52;
        if (alpha < 0.005) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `});[{x:-18,y:15,z:-72,w:96,h:24,speed:.9,rotY:.18},{x:46,y:20,z:-88,w:110,h:28,speed:.7,rotY:-.22},{x:-78,y:26,z:-82,w:105,h:26,speed:.85,rotY:.32},{x:-12,y:34,z:-145,w:165,h:36,speed:1.1,rotY:.06},{x:90,y:38,z:-150,w:155,h:34,speed:.95,rotY:-.14},{x:-102,y:42,z:-135,w:150,h:34,speed:.8,rotY:.25},{x:5,y:46,z:-195,w:220,h:46,speed:1.25,rotY:0},{x:112,y:24,z:12,w:110,h:26,speed:.65,rotY:-.78},{x:-108,y:28,z:20,w:115,h:28,speed:.72,rotY:.72},{x:8,y:5.5,z:-56,w:66,h:11,speed:.55,rotY:.1},{x:-24,y:6.5,z:-98,w:78,h:14,speed:.65,rotY:-.15},{x:162,y:24,z:-55,w:135,h:30,speed:.85,rotY:-.12},{x:215,y:34,z:-110,w:160,h:36,speed:.95,rotY:-.2},{x:-158,y:26,z:-58,w:140,h:32,speed:.88,rotY:.15},{x:-215,y:38,z:-115,w:168,h:38,speed:1,rotY:.2}].forEach((w,M)=>{const x=new q(new Te(w.w,w.h),r);x.position.set(w.x,w.y,w.z),x.rotation.y=w.rotY,x.renderOrder=4,s.add(x),o.push({mesh:x,baseX:w.x,baseY:w.y,speed:w.speed,idx:M})});const l=[];if(n)for(let w=0;w<14;w++){const M=new ma({map:e,color:new ot("#f4f1e6"),transparent:!0,opacity:0,depthWrite:!1}),x=new zc(M);x.renderOrder=5,s.add(x),l.push({sprite:x,phase:w/14,speed:.22+w%3*.03})}const c=[],u=new fe({color:new ot("#f8f6ee"),emissive:new ot("#d8d4c5"),emissiveIntensity:.22,roughness:.7,side:pe}),h=new he;h.setAttribute("position",new Ue(new Float32Array([0,0,.24,0,0,-.28,1.05,.06,-.1,0,0,.24,1.05,.06,-.1,.52,.02,.14]),3)),h.computeVertexNormals();const m=new oi(.1,.85,5);m.rotateX(Math.PI/2);for(let w=0;w<11;w++){const M=new qt,x=new q(m,u);M.add(x);const P=new q(h,u),U=new q(h,u);U.scale.x=-1,M.add(P,U);const I=.68+w%3*.14;M.scale.setScalar(I),s.add(M),c.push({root:M,wingL:P,wingR:U,angleOffset:w/11*Math.PI*2+w%2*.18,radiusX:46+w%4*11,radiusZ:54+w%3*14,centerX:-8+w%3*8,centerZ:-38+w%2*12,altitude:22+w%5*4.5,speed:.11+w%3*.012,flapPhase:w*1.37})}const d=260,g=new Float32Array(d*3);for(let w=0;w<d;w++)g[w*3+0]=(Math.random()-.5)*150,g[w*3+1]=1.5+Math.random()*26,g[w*3+2]=(Math.random()-.5)*130;const _=new he;_.setAttribute("position",new Ue(g,3));const f=new kc({color:"#fff4d6",map:e,size:.42,transparent:!0,opacity:.34,depthWrite:!1,blending:ho}),p=new Ou(_,f);s.add(p);const S=900,y=new Float32Array(S*6);for(let w=0;w<S;w++){const M=(Math.random()-.5)*180,x=Math.random()*65,P=(Math.random()-.5)*180;y[w*6+0]=M,y[w*6+1]=x,y[w*6+2]=P,y[w*6+3]=M-.18,y[w*6+4]=x-1.35,y[w*6+5]=P}const v=new he;v.setAttribute("position",new Ue(y,3));const C=new _a({color:"#dce8e6",transparent:!0,opacity:0,depthWrite:!1}),T=new Bc(v,C);T.visible=!1,s.add(T);let R=0;return i.add(s),{setRain(w){R=w,T.visible=w>.01,C.opacity=w*.28},update(w,M){for(let x=0;x<o.length;x++){const P=o[x];P.mesh.position.x=P.baseX+Math.sin(w*.045*P.speed+P.idx)*14,P.mesh.position.y=P.baseY+Math.cos(w*.06+P.idx*1.7)*1.1}if(n)for(let x=0;x<l.length;x++){const P=l[x],U=(w*P.speed+P.phase)%1,I=Math.sin(w*1.1+U*4.5+x)*(.04+U*.24),B=Math.cos(w*.85+U*3.8+x)*(.03+U*.18);P.sprite.position.set(n.x+I,n.y+.08+U*1.45,n.z+B);const N=.18+U*.72;P.sprite.scale.set(N,N*1.2,1),P.sprite.material.opacity=Math.sin(U*Math.PI)*.34}for(let x=0;x<c.length;x++){const P=c[x],U=w*P.speed+P.angleOffset,I=P.centerX+Math.cos(U)*P.radiusX,B=P.centerZ+Math.sin(U)*P.radiusZ,N=P.altitude+Math.sin(U*2+x)*2.2,z=-Math.sin(U)*P.radiusX,H=Math.cos(U)*P.radiusZ;P.root.position.set(I,N,B),P.root.rotation.y=Math.atan2(z,H);const D=Math.sin(w*5.6+P.flapPhase)*.58;P.wingL.rotation.z=D,P.wingR.rotation.z=-D}if(p.position.y=Math.sin(w*.25)*.5,p.position.x=Math.cos(w*.14)*1.2,R>.01){const x=v.attributes.position.array,P=M*42;for(let U=0;U<S;U++){let I=x[U*6+1]-P;I<0&&(I+=65),x[U*6+1]=I,x[U*6+4]=I-1.35}v.attributes.position.needsUpdate=!0}}}}const tc={type:"change"},Pa={type:"start"},nh={type:"end"},eo=new So,ec=new Mn,wg=Math.cos(70*Jr.DEG2RAD),xe=new E,He=2*Math.PI,oe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},hr=1e-6;class Eg extends rd{constructor(t,e=null){super(t,e),this.state=oe.NONE,this.enabled=!0,this.target=new E,this.cursor=new E,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ii.ROTATE,MIDDLE:Ii.DOLLY,RIGHT:Ii.PAN},this.touches={ONE:Pi.ROTATE,TWO:Pi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new E,this._lastQuaternion=new si,this._lastTargetPosition=new E,this._quat=new si().setFromUnitVectors(t.up,new E(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new El,this._sphericalDelta=new El,this._scale=1,this._panOffset=new E,this._rotateStart=new ht,this._rotateEnd=new ht,this._rotateDelta=new ht,this._panStart=new ht,this._panEnd=new ht,this._panDelta=new ht,this._dollyStart=new ht,this._dollyEnd=new ht,this._dollyDelta=new ht,this._dollyDirection=new E,this._mouse=new ht,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Tg.bind(this),this._onPointerDown=bg.bind(this),this._onPointerUp=Ag.bind(this),this._onContextMenu=Ug.bind(this),this._onMouseWheel=Pg.bind(this),this._onKeyDown=Dg.bind(this),this._onTouchStart=Lg.bind(this),this._onTouchMove=Ig.bind(this),this._onMouseDown=Cg.bind(this),this._onMouseMove=Rg.bind(this),this._interceptControlDown=Ng.bind(this),this._interceptControlUp=Fg.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(tc),this.update(),this.state=oe.NONE}update(t=null){const e=this.object.position;xe.copy(e).sub(this.target),xe.applyQuaternion(this._quat),this._spherical.setFromVector3(xe),this.autoRotate&&this.state===oe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=He:n>Math.PI&&(n-=He),s<-Math.PI?s+=He:s>Math.PI&&(s-=He),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let o=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),o=r!=this._spherical.radius}if(xe.setFromSpherical(this._spherical),xe.applyQuaternion(this._quatInverse),e.copy(this.target).add(xe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const a=xe.length();r=this._clampDistance(a*this._scale);const l=a-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),o=!!l}else if(this.object.isOrthographicCamera){const a=new E(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),o=l!==this.object.zoom;const c=new E(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),r=xe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(eo.origin.copy(this.object.position),eo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(eo.direction))<wg?this.object.lookAt(this.target):(ec.setFromNormalAndCoplanarPoint(this.object.up,this.target),eo.intersectPlane(ec,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),o=!0)}return this._scale=1,this._performCursorZoom=!1,o||this._lastPosition.distanceToSquared(this.object.position)>hr||8*(1-this._lastQuaternion.dot(this.object.quaternion))>hr||this._lastTargetPosition.distanceToSquared(this.target)>hr?(this.dispatchEvent(tc),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?He/60*this.autoRotateSpeed*t:He/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){xe.setFromMatrixColumn(e,0),xe.multiplyScalar(-t),this._panOffset.add(xe)}_panUp(t,e){this.screenSpacePanning===!0?xe.setFromMatrixColumn(e,1):(xe.setFromMatrixColumn(e,0),xe.crossVectors(this.object.up,xe)),xe.multiplyScalar(t),this._panOffset.add(xe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;xe.copy(s).sub(this.target);let o=xe.length();o*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*o/n.clientHeight,this.object.matrix),this._panUp(2*e*o/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,o=e-n.top,r=n.width,a=n.height;this._mouse.x=s/r*2-1,this._mouse.y=-(o/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(He*this._rotateDelta.x/e.clientHeight),this._rotateUp(He*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(He*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-He*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(He*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-He*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyStart.set(0,o)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),o=.5*(t.pageY+n.y);this._rotateEnd.set(s,o)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(He*this._rotateDelta.x/e.clientHeight),this._rotateUp(He*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,o=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,o),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(r,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new ht,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function bg(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Tg(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Ag(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(nh),this.state=oe.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Cg(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ii.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=oe.DOLLY;break;case Ii.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=oe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=oe.ROTATE}break;case Ii.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=oe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=oe.PAN}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(Pa)}function Rg(i){switch(this.state){case oe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case oe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case oe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Pg(i){this.enabled===!1||this.enableZoom===!1||this.state!==oe.NONE||(i.preventDefault(),this.dispatchEvent(Pa),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(nh))}function Dg(i){this.enabled!==!1&&this._handleKeyDown(i)}function Lg(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Pi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=oe.TOUCH_ROTATE;break;case Pi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=oe.TOUCH_PAN;break;default:this.state=oe.NONE}break;case 2:switch(this.touches.TWO){case Pi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=oe.TOUCH_DOLLY_PAN;break;case Pi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=oe.TOUCH_DOLLY_ROTATE;break;default:this.state=oe.NONE}break;default:this.state=oe.NONE}this.state!==oe.NONE&&this.dispatchEvent(Pa)}function Ig(i){switch(this._trackPointer(i),this.state){case oe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case oe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case oe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case oe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=oe.NONE}}function Ug(i){this.enabled!==!1&&i.preventDefault()}function Ng(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Fg(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const zi=[{id:"scroll-1",numeral:"卷一",title:"烟渚渔村",poem:"东渚生烟翠，渔舟傍水阁",progress:0},{id:"scroll-2",numeral:"卷二",title:"青螺叠翠",poem:"飞泉下青壁，松隐半山庄",progress:.25},{id:"scroll-3",numeral:"卷三",title:"长桥卧波",poem:"长虹横碧水，帆影入重峦",progress:.5},{id:"scroll-4",numeral:"卷四",title:"危崖飞瀑",poem:"翠峰悬玉练，水碓响空山",progress:.74},{id:"scroll-5",numeral:"卷五",title:"远山余韵",poem:"石桥通古寺，千里入云烟",progress:.96}],Og=new Ge([new E(172,18.5,80),new E(132,19.5,76),new E(92,21,74),new E(46,20.5,72),new E(2,19.5,70),new E(-44,20.5,72),new E(-82,21.5,75),new E(-120,21.5,78),new E(-154,22.5,82)],!1,"catmullrom",.5),zg=new Ge([new E(164,10.5,4),new E(126,11,2),new E(88,13,-4),new E(42,12,-4),new E(-2,11,-8),new E(-46,12,-10),new E(-80,14.5,-14),new E(-118,12.5,-8),new E(-152,14.5,-14)],!1,"catmullrom",.5),zn=[{id:"boat",indexChar:"一",title:"水畔孤舟",poem:"绿水绕青峦，孤舟泊烟渚",duration:11,fov:43,posStart:new E(-21.6,2.05,46.5),posMid:new E(-22.8,2.15,45.6),posEnd:new E(-24,2.25,44.6),lookStart:new E(-29,1.35,37.2),lookMid:new E(-29.4,1.45,36.4),lookEnd:new E(-29.8,1.55,35.5)},{id:"bridge-approach",indexChar:"二",title:"长桥卧波",poem:"扁舟凌碧浪，飞阁枕长虹",duration:12,fov:44,posStart:new E(1.2,3.3,44),posMid:new E(.8,3.45,35),posEnd:new E(.4,3.6,26),lookStart:new E(0,7.2,-4),lookMid:new E(-.3,7.5,-8),lookEnd:new E(-.6,7.8,-12)},{id:"under-bridge",indexChar:"三",title:"穿桥入画",poem:"舟行拱木下，烟霭入遥峰",duration:11.5,fov:48,posStart:new E(-.6,2.25,11.5),posMid:new E(-.3,2.22,4.8),posEnd:new E(0,2.3,-2.5),lookStart:new E(-1.8,3.9,-24),lookMid:new E(-2.4,4.2,-34),lookEnd:new E(-3.2,4.6,-46)},{id:"waterfall",indexChar:"四",title:"危崖飞瀑",poem:"翠壁悬千尺，溪声转水车",duration:11.5,fov:45,posStart:new E(-31.5,4.8,-17),posMid:new E(-32.2,7.8,-18.5),posEnd:new E(-33.2,11.5,-20),lookStart:new E(-52.5,6,-26.5),lookMid:new E(-55.5,9.5,-28.5),lookEnd:new E(-58.5,13.5,-31)},{id:"tea-pavilion",indexChar:"五",title:"山亭茶席",poem:"青瓷浮篆霭，静坐看江山",duration:11,fov:38,posStart:new E(44.78,13.22,27.22),posMid:new E(44.62,13.19,27.38),posEnd:new E(44.46,13.16,27.54),lookStart:new E(42.8,12.66,25.92),lookMid:new E(42.74,12.67,25.89),lookEnd:new E(42.68,12.68,25.86)},{id:"panorama",indexChar:"六",title:"青绿千峰",poem:"千里青绿卷，万壑入云烟",duration:14,fov:44,posStart:new E(42,34,68),posMid:new E(8,37,74),posEnd:new E(-28,35,70),lookStart:new E(2,12,-16),lookMid:new E(-2,13.5,-22),lookEnd:new E(-6,14.5,-28)}];function nc(i){const t=Math.max(0,Math.min(1,i));return t*t*t*(t*(t*6-15)+10)}function no(i,t,e,n,s){const o=1-n;return s.set(0,0,0).addScaledVector(i,o*o).addScaledVector(t,2*o*n).addScaledVector(e,n*n),s}function Bg(i){let t=0;for(let e=0;e<zi.length;e++)i>=zi[e].progress-.06&&(t=e);return t}function kg(i,t,{onShotChange:e,onModeChange:n,onScrollUpdate:s,onChapterChange:o}={}){const r=new Eg(i,t);r.enableDamping=!0,r.dampingFactor=.07,r.rotateSpeed=.55,r.zoomSpeed=.7,r.panSpeed=.65,r.maxPolarAngle=Math.PI*.492,r.minDistance=1.8,r.maxDistance=240,r.enabled=!1;let a="scroll",l=!0,c=0,u=0,h=!1,m=0,d=0,g=-1;const _=new E,f=new E,p=new E,S=new E,y=new E,v=new Set;window.addEventListener("keydown",I=>{v.add(I.code)}),window.addEventListener("keyup",I=>{v.delete(I.code)});function C(I,B=!1,N=.016){const z=Math.max(0,Math.min(1,I));if(Og.getPointAt(z,_),zg.getPointAt(z,f),B)i.position.copy(_),p.copy(f),i.fov=43,i.updateProjectionMatrix();else{const D=1-Math.exp(-N*4.5);i.position.lerp(_,D),p.lerp(f,D),Math.abs(i.fov-43)>.05&&(i.fov=Jr.lerp(i.fov,43,D),i.updateProjectionMatrix())}i.lookAt(p),r.target.copy(p);const H=Bg(z);H!==g&&(g=H,o&&o(H,zi[H])),s&&s(z,H)}function T(I,B=0){c=(I%zn.length+zn.length)%zn.length;const N=zn[c];u=B*N.duration;const z=nc(B);no(N.posStart,N.posMid,N.posEnd,z,_),no(N.lookStart,N.lookMid,N.lookEnd,z,f),i.position.copy(_),p.copy(f),i.fov=N.fov,i.updateProjectionMatrix(),i.lookAt(p),r.target.copy(p),e&&e(c,N)}function R({camPos:I,camLook:B,fov:N=44}){a="spot",r.enabled=!0,i.position.set(I[0],I[1],I[2]),p.set(B[0],B[1],B[2]),i.fov=N,i.updateProjectionMatrix(),i.lookAt(p),r.target.copy(p),r.update(),n&&n(a)}function w(I){if(a=I,r.enabled=a==="explore"||a==="spot",a==="explore"){const B=new E;i.getWorldDirection(B);const N=Math.min(36,Math.max(8,i.position.y*1.4));r.target.copy(i.position).addScaledVector(B,N),r.update()}else a==="tour"?T(c,0):a==="scroll"&&(g=-1,C(m,!0));n&&n(a)}function M(I,{snap:B=!1,hold:N=!1}={}){const z=Math.max(0,Math.min(1,I));d=z,B&&(m=z),h=N,a!=="scroll"&&(a="scroll",r.enabled=!1,n&&n(a)),C(m,B)}function x(I){l=I,I&&(h=!1)}function P(I,B=0,N=!1){h=N,a="tour",r.enabled=!1,T(I,B),n&&n(a)}function U(I){if(a==="scroll"){const B=1-Math.exp(-I*4.5);m+=(d-m)*B,C(m,!1,I)}else if(a==="tour"){const B=zn[c];if(l&&!h&&(u+=I,u>=B.duration)){T((c+1)%zn.length,0);return}const N=Math.min(1,u/B.duration),z=N*.55+nc(N)*.45;no(B.posStart,B.posMid,B.posEnd,z,_),no(B.lookStart,B.lookMid,B.lookEnd,z,f);const H=1-Math.exp(-I*5);i.position.lerp(_,H),p.lerp(f,H),Math.abs(i.fov-B.fov)>.05&&(i.fov=Jr.lerp(i.fov,B.fov,H),i.updateProjectionMatrix()),i.lookAt(p)}else{const B=(v.has("ShiftLeft")||v.has("ShiftRight")?36:16)*I;i.getWorldDirection(S),S.y=0,S.lengthSq()>1e-4&&S.normalize(),y.crossVectors(S,i.up).normalize();let N=!1;const z=new E;(v.has("KeyW")||v.has("ArrowUp"))&&(z.addScaledVector(S,B),N=!0),(v.has("KeyS")||v.has("ArrowDown"))&&(z.addScaledVector(S,-B),N=!0),(v.has("KeyD")||v.has("ArrowRight"))&&(z.addScaledVector(y,B),N=!0),(v.has("KeyA")||v.has("ArrowLeft"))&&(z.addScaledVector(y,-B),N=!0),v.has("KeyE")&&(z.y+=B*.65,N=!0),v.has("KeyQ")&&(z.y-=B*.65,N=!0),N&&(i.position.add(z),r.target.add(z)),i.position.y<1.3&&(i.position.y=1.3),r.update()}}return C(0,!0),{controls:r,update:U,setMode:w,getMode:()=>a,setPlaying:x,isPlaying:()=>l,jumpToShot:P,focusLandmarkSpot:R,setScrollProgress:M,getScrollProgress:()=>m,getCurrentShotIndex:()=>c}}const Me=[{id:"spot-1",numeral:"一",title:"临水渔阁",poem:"东渚生烟翠，渔舟傍水阁",scrollProgress:.02,box:{left:82,top:70,width:16.5,height:24},pin:{x:90,y:83},camPos:[164,10.5,58],camLook:[152,4.5,22],fov:43},{id:"spot-2",numeral:"二",title:"东溪木桥",poem:"垂柳拂溪桥，轻舟泊浅湾",scrollProgress:.14,box:{left:73.5,top:70,width:16,height:21},pin:{x:81.5,y:79.5},camPos:[128,11,52],camLook:[121,4,16],fov:43},{id:"spot-3",numeral:"三",title:"青螺飞泉",poem:"青螺浮翠霭，银瀑落山庄",scrollProgress:.27,box:{left:60,top:32,width:20.5,height:34},pin:{x:71.5,y:49},camPos:[106,20,56],camLook:[106,14,-8],fov:44},{id:"spot-4",numeral:"四",title:"山亭茶席",poem:"青瓷浮篆霭，静坐看江山",scrollProgress:.39,box:{left:56,top:55,width:15,height:20},pin:{x:64,y:65},camPos:[44.7,13.2,27.3],camLook:[42.7,12.7,25.9],fov:38},{id:"spot-5",numeral:"五",title:"长桥卧波",poem:"长虹横碧水，飞阁枕清江",scrollProgress:.5,box:{left:44,top:64,width:22,height:24},pin:{x:55,y:74.5},camPos:[1.5,11.5,48],camLook:[0,7.5,-2],fov:44},{id:"spot-6",numeral:"六",title:"碧波归帆",poem:"舟行拱木下，烟水渺无穷",scrollProgress:.54,box:{left:52,top:79,width:18,height:18},pin:{x:61.5,y:88},camPos:[-.6,2.35,11.5],camLook:[-1.5,3.8,-28],fov:48},{id:"spot-7",numeral:"七",title:"云中宝塔",poem:"云深藏古刹，高塔入青冥",scrollProgress:.63,box:{left:34.5,top:27,width:16.5,height:24},pin:{x:42.5,y:39},camPos:[-32,38,-56],camLook:[-70,34,-108],fov:42},{id:"spot-8",numeral:"八",title:"翠微主峰",poem:"石青叠翠壁，万壑生云烟",scrollProgress:.72,box:{left:19.5,top:13,width:20,height:32},pin:{x:29.5,y:27.5},camPos:[-16,68,74],camLook:[-106,52,-54],fov:46},{id:"spot-9",numeral:"九",title:"飞瀑水碓",poem:"翠壁悬千尺，溪声转水车",scrollProgress:.78,box:{left:20.5,top:53,width:16.5,height:27},pin:{x:28,y:67.5},camPos:[-31.5,6.8,-17.5],camLook:[-53.5,8.5,-27.5],fov:46},{id:"spot-10",numeral:"十",title:"石桥望岳",poem:"石拱通幽径，孤松护远亭",scrollProgress:.94,box:{left:2,top:53,width:22,height:39},pin:{x:13,y:74},camPos:[-136,18,66],camLook:[-134,10.5,4],fov:44}],ih=[0,2,4,8,9];function Hg(i,t){const e=Math.max(0,Math.min(1,1-i/100)),n=180-e*340,s=Math.max(0,Math.min(1,(88-t)/68)),o=12+s*56,r=82+s*14,a=7+s*40,l=4-s*62;let c=Me[0],u=1/0;for(const m of Me){const d=Math.hypot(m.pin.x-i,m.pin.y-t);d<u&&(u=d,c=m)}return{id:"custom",numeral:"游",title:s>.65?`${c.title} · 高峰云岚`:s<.25?`${c.title} · 碧水近岸`:`${c.title} · 山水远眺`,poem:c.poem,scrollProgress:e,box:{left:Math.max(1,Math.min(82,i-9)),top:Math.max(4,Math.min(74,t-11)),width:18,height:22},pin:{x:i,y:t},camPos:[n,o,r],camLook:[n-4,a,l],fov:44}}function Mo(i){const t=Math.max(0,Math.min(1,i)),e=ih.map(s=>Me[s]);for(let s=0;s<e.length-1;s++){const o=e[s],r=e[s+1];if(t<=r.scrollProgress||s===e.length-2){const a=Math.max(.001,r.scrollProgress-o.scrollProgress),l=Math.max(0,Math.min(1,(t-o.scrollProgress)/a)),c=l<.5?o:r;return{left:o.box.left+(r.box.left-o.box.left)*l,top:o.box.top+(r.box.top-o.box.top)*l,width:o.box.width+(r.box.width-o.box.width)*l,height:o.box.height+(r.box.height-o.box.height)*l,cx:o.pin.x+(r.pin.x-o.pin.x)*l,cy:o.pin.y+(r.pin.y-o.pin.y)*l,chapter:c,regionIndex:Me.indexOf(c)}}}const n=e[e.length-1];return{...n.box,cx:n.pin.x,cy:n.pin.y,chapter:n,regionIndex:Me.length-1}}function Vg({onSelectRegion:i}){const t=document.getElementById("painting-stage"),e=document.getElementById("painting-zoom-wrap"),n=document.querySelector(".painting-artwork-box"),s=document.getElementById("painting-portal-box"),o=document.getElementById("painting-portal-tag"),r=document.getElementById("painting-pins-layer"),a=document.getElementById("painting-journey-path"),l=document.getElementById("painting-banner-title"),c=document.getElementById("painting-banner-hint");if(!t||!e||!s)return{render(){},hide(){}};const u=document.createElement("div");if(u.className="painting-hover-reticle",u.innerHTML='<span class="reticle-ring"></span><span class="reticle-tip">点击此处入画</span>',n&&n.appendChild(u),a){const f=ih.map(S=>Me[S].pin);let p=`M ${f[0].x} ${f[0].y}`;for(let S=0;S<f.length-1;S++){const y=f[S],v=f[S+1],C=(y.x+v.x)*.5,T=(y.y+v.y)*.5;p+=` Q ${y.x*.35+C*.65} ${y.y*.2+T*.8}, ${C} ${T}`,p+=` T ${v.x} ${v.y}`}a.setAttribute("d",p)}const h=[];r&&Me.forEach((f,p)=>{const S=document.createElement("button");S.className="painting-pin",S.style.left=`${f.pin.x}%`,S.style.top=`${f.pin.y}%`,S.innerHTML=`<span class="pin-pulse"></span><span class="pin-label">${f.numeral}·${f.title}</span>`,S.title=`点击潜入「${f.numeral} · ${f.title}」：${f.poem}`,S.addEventListener("click",y=>{y.stopPropagation(),i&&i(f,p)}),r.appendChild(S),h.push(S)}),n&&(n.addEventListener("pointermove",f=>{if(t.classList.contains("is-zooming")){u.classList.remove("visible");return}const p=n.getBoundingClientRect(),S=Math.max(2,Math.min(98,(f.clientX-p.left)/p.width*100)),y=Math.max(6,Math.min(94,(f.clientY-p.top)/p.height*100));u.style.left=`${S}%`,u.style.top=`${y}%`,u.classList.add("visible")}),n.addEventListener("pointerleave",()=>{u.classList.remove("visible")}),n.addEventListener("click",f=>{if(f.target.closest(".painting-pin"))return;const p=n.getBoundingClientRect(),S=Math.max(2,Math.min(98,(f.clientX-p.left)/p.width*100)),y=Math.max(6,Math.min(94,(f.clientY-p.top)/p.height*100)),v=Hg(S,y);i&&i(v,-1)}));let m=null,d=0;s.addEventListener("click",f=>{f.stopPropagation();const p=m||Mo(d).chapter;i&&i(p,Me.indexOf(p))});function g({visible:f=!0,opacity:p=1,zoom:S=1,ratio:y=0,region:v=null,phaseLabel:C="卷首全览 · 即将入画",tagPrefix:T="入画位置",hintText:R="原画已标注十处胜景，点击任意标注或画卷中任意山峰、水岸皆可「由画入景」",showJourneyTrail:w=!1,trailProgress:M=0,interactive:x=!0}={}){d=y,m=v;const P=f&&p>.008;if(t.classList.toggle("stage-hidden",!P),!P)return;t.style.opacity=String(Math.max(0,Math.min(1,p))),t.style.pointerEvents=x&&p>.72?"auto":"none";const U=v?{left:v.box.left,top:v.box.top,width:v.box.width,height:v.box.height,cx:v.pin.x,cy:v.pin.y,chapter:v,regionIndex:Me.indexOf(v)}:Mo(y);e.style.transformOrigin=`${U.cx}% ${U.cy}%`,e.style.transform=`scale(${S.toFixed(4)})`,t.classList.toggle("is-zooming",S>1.06),s.style.left=`${U.left}%`,s.style.top=`${U.top}%`,s.style.width=`${U.width}%`,s.style.height=`${U.height}%`;const I=U.left>65,B=U.top<16;o.classList.toggle("tag-left",I),s.classList.toggle("tag-below",B),o.textContent=`${T} · ${U.chapter.numeral} ${U.chapter.title}`,h.forEach((N,z)=>{N.classList.toggle("active",z===U.regionIndex)}),a&&(a.style.opacity=w?"0.88":"0.3",a.style.strokeDasharray="180",a.style.strokeDashoffset=`${Math.max(0,180*(1-Math.max(.05,M)))}`),l&&(l.textContent=C),c&&(c.textContent=R)}function _(){t.classList.add("stage-hidden"),t.style.opacity="0",t.style.pointerEvents="none"}return{render:g,hide:_}}const ic=195,Gg=-195;function io(i){const t=(ic-i)/(ic-Gg);return Math.max(0,Math.min(1,t))}function Wg({onScrub:i}){const t=document.getElementById("minimap-canvas"),e=document.getElementById("minimap-viewport"),n=document.getElementById("minimap-readout"),s=document.getElementById("minimap-hover-tip");if(!t||!e)return{redraw(){},updateViewport(){}};const o=new Image;o.src="./qianli-scroll.jpg";let r=!1;function a(){const h=Math.min(window.devicePixelRatio||1,2),m=t.clientWidth||620,d=t.clientHeight||54;t.width=Math.round(m*h),t.height=Math.round(d*h);const g=t.getContext("2d");if(g.scale(h,h),g.fillStyle="#d4c8aa",g.fillRect(0,0,m,d),r){const _=o.naturalHeight*.16,f=o.naturalHeight*.82;g.drawImage(o,0,_,o.naturalWidth,f,0,0,m,d)}g.fillStyle="rgba(168, 52, 38, 0.8)",g.fillRect(m-8,4,4.5,7.5),g.fillRect(3.5,d-12,4.5,7.5)}o.onload=()=>{r=!0,a()},a(),window.addEventListener("resize",()=>a());function l(h){const m=t.getBoundingClientRect();return 1-Math.max(0,Math.min(1,(h-m.left)/m.width))}let c=!1;t.addEventListener("pointerdown",h=>{c=!0,t.setPointerCapture(h.pointerId),i&&i(l(h.clientX),!0)}),t.addEventListener("pointermove",h=>{const m=l(h.clientX),d=Mo(m);if(s){const g=t.getBoundingClientRect(),_=Math.max(36,Math.min(g.width-36,h.clientX-g.left));s.style.left=`${_}px`,s.textContent=`${d.chapter.numeral} · ${d.chapter.title}`,s.classList.add("visible")}c&&i&&i(m,!1)}),t.addEventListener("pointerup",h=>{c=!1,t.hasPointerCapture(h.pointerId)&&t.releasePointerCapture(h.pointerId)}),t.addEventListener("pointerleave",()=>{s&&s.classList.remove("visible")});function u(h,{spanRatio:m=.17,isOverview:d=!1,labelOverride:g=null}={}){const _=Math.max(0,Math.min(1,h)),f=d?98:Math.max(8,Math.min(34,m*100)),p=(1-_)*100,S=d?1:Math.max(.5,Math.min(99.5-f,p-f*.5));if(e.style.left=`${S}%`,e.style.width=`${f}%`,e.classList.toggle("overview-span",d),n)if(g)n.textContent=g;else if(d)n.textContent="全卷原画 · 卷首至卷尾";else{const y=Mo(_),v=Math.round(_*100);n.textContent=`${y.chapter.numeral} ${y.chapter.title} · ${v}%`}}return{redraw:a,updateViewport:u}}function Xg({onSelectShot:i,onSelectPreset:t,onSelectMode:e,onTogglePlay:n,onToggleAudio:s,onScrubScroll:o}){const r=document.getElementById("chapter-ticks"),a=document.getElementById("shots-row"),l=document.getElementById("presets-row"),c=document.getElementById("btn-audio"),u=document.getElementById("btn-audio-label"),h=document.getElementById("btn-mode-scroll"),m=document.getElementById("btn-mode-painting"),d=document.getElementById("btn-mode-tour"),g=document.getElementById("btn-mode-explore"),_=document.getElementById("btn-play"),f=document.getElementById("btn-ui"),p=document.getElementById("scroll-colophon"),S=document.getElementById("colophon-numeral"),y=document.getElementById("colophon-title"),v=document.getElementById("colophon-poem"),C=document.getElementById("shot-caption"),T=document.getElementById("caption-index"),R=document.getElementById("caption-title"),w=document.getElementById("caption-poem"),M=document.getElementById("explore-hint"),x=Wg({onScrub(k,Q){o&&o(k,Q)}}),P=[];zi.forEach(k=>{const Q=document.createElement("button");Q.className="chapter-tick",Q.textContent=`${k.numeral} · ${k.title}`,Q.addEventListener("click",()=>{o&&o(k.progress,!0)}),r.appendChild(Q),P.push(Q)});const U=[];zn.forEach((k,Q)=>{const et=document.createElement("button");et.className="dock-btn",et.textContent=`${k.indexChar}·${k.title}`,et.addEventListener("click",()=>i(Q)),a.appendChild(et),U.push(et)});const I={};Object.values(Oi).forEach(k=>{const Q=document.createElement("button");Q.className="dock-btn preset-btn",Q.textContent=k.label,Q.addEventListener("click",()=>t(k.id)),l.appendChild(Q),I[k.id]=Q}),c&&s&&c.addEventListener("click",()=>s()),h.addEventListener("click",()=>e("scroll")),m.addEventListener("click",()=>e("painting")),d.addEventListener("click",()=>e("tour")),g.addEventListener("click",()=>e("explore")),_.addEventListener("click",()=>n());function B(){const k=document.body.classList.toggle("ui-hidden");f.textContent=k?"显屏":"净屏"}f.addEventListener("click",B),window.addEventListener("keydown",k=>{k.code==="KeyH"?B():k.code==="KeyM"&&s?s():k.code==="Space"?(k.preventDefault(),n()):k.key>="1"&&k.key<="6"&&i(Number(k.key)-1)});let N=null;function z(k,Q,et=!0){P.forEach((ft,At)=>ft.classList.toggle("active",At===k)),Q&&(S.textContent=Q.numeral,y.textContent=Q.title,v.textContent=Q.poem,p.classList.toggle("hidden",!et),et&&p.classList.remove("faded"))}function H(k){p.classList.toggle("hidden",!k)}function D(k,Q={}){if(x.updateViewport(k,Q),Q.isOverview)P.forEach(et=>et.classList.remove("active"));else{let et=0;for(let ft=0;ft<zi.length;ft++)k>=zi[ft].progress-.08&&(et=ft);P.forEach((ft,At)=>ft.classList.toggle("active",At===et))}}function G(k,Q,et=!0){U.forEach((ft,At)=>ft.classList.toggle("active",At===k)),T&&(T.textContent=Q.indexChar),R&&(R.textContent=Q.title),w&&(w.textContent=Q.poem),et&&!document.body.classList.contains("ui-hidden")&&(C.classList.remove("hidden","faded"),N&&clearTimeout(N),N=setTimeout(()=>{C.classList.add("faded")},5200))}function j(k){Object.entries(I).forEach(([Q,et])=>{et.classList.toggle("active",Q===k)})}function nt(k){h.classList.toggle("active",k==="scroll"),m.classList.toggle("active",k==="painting"),d.classList.toggle("active",k==="tour"),g.classList.toggle("active",k==="explore"||k==="spot"),a.classList.toggle("hidden",k!=="tour"),k!=="scroll"&&k!=="spot"&&p.classList.add("hidden"),C.classList.toggle("hidden",k!=="tour"),M.classList.toggle("hidden",k!=="explore"&&k!=="spot"),_.style.display=k==="explore"||k==="painting"||k==="spot"?"none":"inline-flex"}function dt(k){_.textContent=k?"暂停":"继续"}function xt(k){!c||!u||(c.classList.toggle("active",k),u.textContent=k?"雅乐 · 开":"开启雅乐")}function O(k){document.body.classList.toggle("ui-hidden",k),f.textContent=k?"显屏":"净屏",k?(C.classList.add("faded"),p.classList.add("faded")):p.classList.remove("faded")}return{minimap:x,setActiveChapter:z,setColophonVisible:H,setMinimapPosition:D,setActiveShot:G,setActivePreset:j,setModeState:nt,setPlayState:dt,setAudioState:xt,setCleanUI:O}}const ur={x:-56,y:12,z:-32},sc=[146.83,164.81,196,220,246.94],as=[293.66,329.63,392,440,493.88],oc=[587.33,659.25,783.99,880,987.77];function Yg(i,t=3.2,e=2.6){const n=i.sampleRate,s=Math.floor(n*t),o=i.createBuffer(2,s,n);for(let r=0;r<2;r++){const a=o.getChannelData(r);let l=0;for(let c=0;c<s;c++){const u=c/s,h=Math.pow(1-u,e)*Math.min(1,c/(n*.025)),m=Math.random()*2-1;l=l*.65+m*.35,a[c]=l*h}}return o}function qg(i,t=6){const e=Math.floor(i.sampleRate*t),n=i.createBuffer(2,e,i.sampleRate);for(let s=0;s<2;s++){const o=n.getChannelData(s);let r=0,a=0,l=0,c=0,u=0,h=0,m=0;for(let g=0;g<e;g++){const _=Math.random()*2-1;r=.99886*r+_*.0555179,a=.99332*a+_*.0750759,l=.969*l+_*.153852,c=.8665*c+_*.3104856,u=.55*u+_*.5329522,h=-.7616*h-_*.016898,o[g]=(r+a+l+c+u+h+m+_*.5362)*.055,m=_*.115926}const d=Math.floor(i.sampleRate*.25);for(let g=0;g<d;g++){const _=g/d;o[e-d+g]=o[e-d+g]*(1-_)+o[g]*_}}return n}function Zg(){let i=null,t=null,e=null,n=null,s=null,o=null,r=null,a=null,l=!1,c=!1,u=0,h=0,m=16,d=0,g=2;function _(){if(c)return;const v=window.AudioContext||window.webkitAudioContext;i=new v,t=i.createGain(),t.gain.value=0,t.connect(i.destination);const C=i.createConvolver();C.buffer=Yg(i,3.4,2.5),e=i.createGain(),e.gain.value=.52,e.connect(C),C.connect(t);const T=qg(i,6),R=i.createBufferSource();R.buffer=T,R.loop=!0;const w=i.createBiquadFilter();w.type="bandpass",w.frequency.value=420,w.Q.value=.75;const M=i.createOscillator();M.frequency.value=.16;const x=i.createGain();x.gain.value=110,M.connect(x),x.connect(w.frequency),M.start(),n=i.createGain(),n.gain.value=.22,R.connect(w),w.connect(n),n.connect(t),R.start();const P=i.createBufferSource();P.buffer=T,P.loop=!0;const U=i.createBiquadFilter();U.type="lowpass",U.frequency.value=2400;const I=i.createBiquadFilter();I.type="highpass",I.frequency.value=220,s=i.createGain(),s.gain.value=.08,P.connect(U),U.connect(I),I.connect(s),s.connect(t),s.connect(e),P.start();const B=i.createBufferSource();B.buffer=T,B.loop=!0,r=i.createBiquadFilter(),r.type="bandpass",r.frequency.value=340,r.Q.value=2.6,o=i.createGain(),o.gain.value=.07,B.connect(r),r.connect(o),o.connect(t),B.start();const N=i.createBufferSource();N.buffer=T,N.loop=!0;const z=i.createBiquadFilter();z.type="highpass",z.frequency.value=1850;const H=i.createBiquadFilter();H.type="lowpass",H.frequency.value=6200,a=i.createGain(),a.gain.value=0,N.connect(z),z.connect(H),H.connect(a),a.connect(t),N.start(),c=!0,h=i.currentTime+.6,m=i.currentTime+18}function f(v,{isHarmonic:C=!1,glideFrom:T=null,volume:R=.16,duration:w=4.2}={}){if(!i||!l)return;const M=i.currentTime,x=i.createGain();x.gain.setValueAtTime(1e-4,M),x.gain.linearRampToValueAtTime(R,M+(C?.018:.012)),x.gain.exponentialRampToValueAtTime(R*.34,M+.45),x.gain.exponentialRampToValueAtTime(1e-4,M+w);const P=i.createBiquadFilter();P.type="lowpass",P.frequency.setValueAtTime(C?v*3.2:v*4.8,M),P.frequency.exponentialRampToValueAtTime(Math.max(320,v*1.45),M+w*.72),P.Q.value=1.6;const U=i.createStereoPanner();U.pan.value=(Math.random()-.5)*.55;const I=C?[{mult:1,amp:.75,type:"sine"},{mult:2,amp:.2,type:"sine"}]:[{mult:1,amp:.65,type:"triangle"},{mult:2,amp:.25,type:"sine"},{mult:3,amp:.09,type:"sine"},{mult:4.02,amp:.04,type:"sine"}];let B=null,N=null;if(!C&&Math.random()>.35&&(B=i.createOscillator(),B.frequency.value=3.2+Math.random()*1.6,N=i.createGain(),N.gain.setValueAtTime(0,M),N.gain.linearRampToValueAtTime(v*.0045,M+.65),N.gain.linearRampToValueAtTime(0,M+w*.85),B.connect(N),B.start(M),B.stop(M+w+.1)),I.forEach(z=>{const H=i.createOscillator();H.type=z.type;const D=v*z.mult;T&&!C?(H.frequency.setValueAtTime(T*z.mult,M),H.frequency.exponentialRampToValueAtTime(D,M+.16)):H.frequency.setValueAtTime(D,M),N&&N.connect(H.frequency);const G=i.createGain();G.gain.value=z.amp,H.connect(G),G.connect(P),H.start(M),H.stop(M+w+.1)}),!C){const z=i.createOscillator();z.type="sine",z.frequency.setValueAtTime(v*2.5,M),z.frequency.exponentialRampToValueAtTime(v*.8,M+.025);const H=i.createGain();H.gain.setValueAtTime(R*.25,M),H.gain.exponentialRampToValueAtTime(1e-4,M+.03),z.connect(H),H.connect(P),z.start(M),z.stop(M+.04)}P.connect(x),x.connect(U),U.connect(t),U.connect(e)}function p(){if(!i||!l)return;const v=i.currentTime,C=110,T=[{mult:1,amp:.45,dur:8.5},{mult:2,amp:.22,dur:6.2},{mult:2.41,amp:.16,dur:4.8},{mult:3.01,amp:.09,dur:3.6},{mult:4.18,amp:.04,dur:2.2}],R=i.createBiquadFilter();R.type="lowpass",R.frequency.value=680;const w=i.createStereoPanner();w.pan.value=-.35,R.connect(w),w.connect(t),w.connect(e),T.forEach(M=>{const x=i.createOscillator();x.type="sine",x.frequency.value=C*M.mult;const P=i.createGain();P.gain.setValueAtTime(1e-4,v),P.gain.linearRampToValueAtTime(M.amp*.095,v+.045),P.gain.exponentialRampToValueAtTime(1e-4,v+M.dur),x.connect(P),P.connect(R),x.start(v),x.stop(v+M.dur+.1)})}function S(v){const C=d>0&&d%6===0,T=Math.random()<.28,R=[-2,-1,-1,1,1,2][Math.floor(Math.random()*6)],w=g;if(g=Math.max(0,Math.min(4,g+R)),T){const x=oc[g];f(x,{isHarmonic:!0,volume:.105,duration:3.8})}else if(d%4===0){const x=sc[g];f(x,{isHarmonic:!1,volume:.17,duration:5.4}),Math.random()>.45&&setTimeout(()=>{l&&f(as[(g+2)%5],{isHarmonic:!0,volume:.09,duration:3.6})},420)}else{const x=as[g],P=Math.random()<.42?as[w]:null;f(x,{isHarmonic:!1,glideFrom:P,volume:.145,duration:4.2})}d++;const M=C?3.2+Math.random()*2.6:1.15+Math.random()*1.45;h=v+M}function y(v){if(v){_(),i.state==="suspended"&&i.resume(),l=!0;const C=i.currentTime;t.gain.cancelScheduledValues(C),t.gain.setValueAtTime(t.gain.value,C),t.gain.linearRampToValueAtTime(.85,C+1.4),h=C+.55,f(sc[0],{isHarmonic:!1,volume:.17,duration:5.6}),setTimeout(()=>{l&&f(as[3],{isHarmonic:!1,glideFrom:as[2],volume:.14,duration:4.4})},380),setTimeout(()=>{l&&f(oc[0],{isHarmonic:!0,volume:.1,duration:4})},860)}else if(l=!1,i&&t){const C=i.currentTime;t.gain.cancelScheduledValues(C),t.gain.setValueAtTime(t.gain.value,C),t.gain.linearRampToValueAtTime(0,C+.65)}return l}return{toggle(){return y(!l)},setEnabled:y,isEnabled:()=>l,setRain(v){u=v},update(v,C){if(!c||!l||!i)return;const T=i.currentTime,R=Math.hypot(v.x-ur.x,v.y-ur.y,v.z-ur.z),w=Math.max(.035,Math.min(.42,16/(R+14)));s.gain.setTargetAtTime(w,T,.25);const M=Math.max(.06,.24-Math.max(0,v.y-3)*.0045);n.gain.setTargetAtTime(M,T,.3);const x=.045+Math.min(.11,Math.max(0,v.y-5)*.0028);o.gain.setTargetAtTime(x,T,.35),r.frequency.setTargetAtTime(290+Math.sin(C*.22)*95+v.y*2.5,T,.25),a.gain.setTargetAtTime(u*.24,T,.4),T>=h&&S(T),T>=m&&(p(),m=T+28+Math.random()*18)}}}const jg={uniforms:{tDiffuse:{value:null},uSilkTint:{value:.16},uVignette:{value:.22}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uSilkTint;
    uniform float uVignette;
    varying vec2 vUv;

    void main() {
      vec4 col = texture2D(tDiffuse, vUv);
      vec3 c = clamp(col.rgb, 0.0, 1.0);
      c = mix(c, c * c * (3.0 - 2.0 * c), 0.10);

      vec3 silkTone = vec3(1.025, 1.00, 0.945);
      c = clamp(mix(c, c * silkTone, uSilkTint * 0.8), 0.0, 1.0);

      vec2 centered = vUv - 0.5;
      float vig = 1.0 - dot(centered, centered) * uVignette * 1.4;
      c *= clamp(vig, 0.72, 1.0);

      gl_FragColor = vec4(c, col.a);
    }
  `};function dr(i){const t=Math.max(0,Math.min(1,i));return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2}function $g(){const i=document.getElementById("canvas-root"),t=new W0({antialias:!0,powerPreference:"high-performance"});t.setPixelRatio(Math.min(window.devicePixelRatio,2)),t.setSize(window.innerWidth,window.innerHeight),t.shadowMap.enabled=!0,t.shadowMap.type=ac,t.toneMapping=oa,t.toneMappingExposure=1.02,t.outputColorSpace=Le,i.appendChild(t.domElement);const e=new Fc,n=new Ve(43,window.innerWidth/window.innerHeight,.25,1150),s=eg(),o=ng(e,t);og(e,o.sharedUniforms);const r=rg(e,o.sharedUniforms),a=ag(e,o.sharedUniforms,s.materials.mistTexture),l=fg(e,s),c=pg(e,s),u=yg(e,s),h=Sg(e,o.sharedUniforms,s.materials.mistTexture,l.incenseWorldPos),m=new j0(t);m.addPass(new $0(e,n));const d=new Yi(new ht(window.innerWidth,window.innerHeight),.22,.5,.88);m.addPass(d),m.addPass(new Q0);const g=new Jc(jg);m.addPass(g);const _=Zg();let f=null;const p=148,S=.055,y=.085,v=.895,C=.925,T=.65;let R="scroll",w=0,M=!0,x=0,P=null,U=null;const I=kg(n,t.domElement,{onShotChange(O,k){f&&f.setActiveShot(O,k,!0)},onChapterChange(O,k){if(f){const Q=R==="scroll"&&w>y&&w<v;f.setActiveChapter(O,k,Q)}}}),B=Vg({onSelectRegion(O){N(O)}});function N(O){P=O,x=O.scrollProgress,R="spot",M=!1,I.focusLandmarkSpot(O),U={dir:"in",ratio:O.scrollProgress,region:O,elapsed:0,duration:.95},f&&(f.setModeState("spot"),f.setActiveChapter(-1,{numeral:O.numeral,title:O.title,poem:O.poem},!1))}function z(){const O=P?P.scrollProgress:io(n.position.x);x=O,R="painting",I.setPlaying(!1),U={dir:"out",ratio:O,region:P,elapsed:0,duration:.85},f&&f.setModeState("painting")}function H(O){const k=Oi[O]||Oi.morning;o.applyPreset(k.id,{lanternMaterials:[s.materials.lanternGlow,s.materials.windowLattice],bloomPass:d,renderer:t}),g.uniforms.uSilkTint.value=k.silkTint,h.setRain(k.rainAmount),_.setRain(k.rainAmount),f&&f.setActivePreset(k.id)}f=Xg({onSelectShot(O){U=null,P=null,R="tour",B.hide(),I.jumpToShot(O,0,!1),I.setPlaying(!0),f.setModeState("tour"),f.setPlayState(!0)},onSelectPreset(O){H(O)},onSelectMode(O){U=null,O==="painting"?z():O==="scroll"?(P=null,R="scroll",w=0,M=!0,I.setScrollProgress(0,{snap:!0,hold:!0}),f.setModeState("scroll"),f.setPlayState(!0)):O==="tour"?(P=null,R="tour",B.hide(),I.setMode("tour"),I.setPlaying(!0),f.setModeState("tour"),f.setPlayState(!0)):O==="explore"&&(P=null,R="explore",B.hide(),I.setMode("explore"),f.setModeState("explore"))},onTogglePlay(){if(R==="scroll")M=!M,f.setPlayState(M);else if(R==="tour"){const O=!I.isPlaying();I.setPlaying(O),f.setPlayState(O)}},onToggleAudio(){const O=_.toggle();f.setAudioState(O)},onScrubScroll(O,k){if(R==="painting"){P=null,x=O,I.setScrollProgress(O,{snap:!0,hold:!0});return}U=null,P=null,R="scroll",w=y+O*(v-y),I.setScrollProgress(O,{snap:k,hold:!0}),f.setModeState("scroll"),f.setPlayState(M)}}),window.addEventListener("wheel",O=>{if(R!=="scroll")return;const k=(Math.abs(O.deltaX)>Math.abs(O.deltaY)?O.deltaX:O.deltaY)*18e-5;w=Math.max(0,Math.min(1,w+k))},{passive:!0});const D=new URLSearchParams(window.location.search);H(D.get("preset")||"morning");const G=D.get("stage");if(G==="opening")R="scroll",w=.02,M=!1,I.setScrollProgress(0,{snap:!0,hold:!0});else if(G==="closing")R="scroll",w=.96,M=!1,I.setScrollProgress(1,{snap:!0,hold:!0});else if(G==="painting"){const O=D.has("p")?Math.max(0,Math.min(1,Number(D.get("p"))||0)):.5;R="painting",x=O,I.setScrollProgress(O,{snap:!0,hold:!0})}else if(D.has("spot")){const O=Math.max(0,Math.min(Me.length-1,Number(D.get("spot"))||0)),k=Me[O];P=k,x=k.scrollProgress,R="spot",M=!1,I.focusLandmarkSpot(k),f.setActiveChapter(-1,{numeral:k.numeral,title:k.title,poem:k.poem},!0)}else if(D.has("shot")){const O=Math.max(0,Math.min(5,Number(D.get("shot"))||0)),k=D.has("t")?Math.max(0,Math.min(1,Number(D.get("t"))||0)):.35,Q=D.get("hold")==="1";R="tour",I.jumpToShot(O,k,Q),Q&&I.setPlaying(!1)}else if(D.has("p")){const O=Math.max(0,Math.min(1,Number(D.get("p"))||0)),k=D.get("hold")==="1";R="scroll",w=y+O*(v-y),M=!k,I.setScrollProgress(O,{snap:!0,hold:!0})}else R="scroll",w=0,M=!0,I.setScrollProgress(0,{snap:!0,hold:!0});D.get("clean")==="1"&&f.setCleanUI(!0),f.setModeState(R),f.setPlayState(R==="scroll"?M:I.isPlaying()),window.addEventListener("resize",()=>{const O=window.innerWidth,k=window.innerHeight;n.aspect=O/k,n.updateProjectionMatrix(),t.setSize(O,k),m.setSize(O,k),d.resolution.set(O,k)}),window.__qianli={goToSpot:O=>{const k=Me[Math.max(0,Math.min(Me.length-1,O))];N(k)},showPaintingAt:O=>{P=null,R="painting",x=Math.max(0,Math.min(1,O)),I.setScrollProgress(x,{snap:!0,hold:!0}),f.setModeState("painting")}};const j=document.getElementById("loading-veil");let nt=!1;const dt=new Xc;function xt(){requestAnimationFrame(xt);const O=Math.min(dt.getDelta(),.05),k=dt.getElapsedTime();if(o.sharedUniforms.uTime.value=k,U){U.elapsed+=O;const Q=Math.min(1,U.elapsed/U.duration),et=dr(Q);U.dir==="in"?(B.render({visible:!0,opacity:1-et,zoom:1+et*T,ratio:U.ratio,region:U.region,phaseLabel:"由画入景 · 步入三维山川",tagPrefix:"正步入此景",hintText:"",showJourneyTrail:!1,trailProgress:U.ratio,interactive:!1}),f.setColophonVisible(!1),Q>=1&&(U=null,B.hide(),f.setColophonVisible(!0))):(B.render({visible:!0,opacity:et,zoom:1+(1-et)*T,ratio:U.ratio,region:U.region,phaseLabel:"原画定位 · 十景胜境与全卷任意探索",tagPrefix:"当前实景位置",hintText:"原画已标注十处胜景，点击任意标注或画卷中任意山峰、水岸皆可「由画入景」",showJourneyTrail:!0,trailProgress:Math.max(.1,U.ratio),interactive:Q>.85}),f.setColophonVisible(!1),Q>=1&&(U=null))}else if(R==="scroll")if(M&&(w+=O/p,w>1&&(w=0)),w<S)I.setScrollProgress(0,{snap:!0,hold:!0}),B.render({visible:!0,opacity:1,zoom:1,ratio:0,region:Me[0],phaseLabel:"卷首全览 · 北宋王希孟《千里江山图》原画",tagPrefix:"卷首入画位置",hintText:"原画已标注十处胜景，点击任意标注或画卷中任意山峰、水岸皆可「由画入景」",showJourneyTrail:!1,trailProgress:.08,interactive:!0}),f.setColophonVisible(!1),f.setMinimapPosition(0,{spanRatio:.16,labelOverride:"卷首原画 · 准备自「临水渔阁」入画"});else if(w<y){const Q=(w-S)/(y-S),et=dr(Q);I.setScrollProgress(0,{snap:!0,hold:!0}),B.render({visible:!0,opacity:1-et,zoom:1+et*T,ratio:0,region:Me[0],phaseLabel:"由画入景 · 潜入《千里江山图》卷首",tagPrefix:"正在潜入",hintText:"",showJourneyTrail:!1,trailProgress:.08,interactive:!1}),f.setColophonVisible(!1),f.setMinimapPosition(0,{spanRatio:.16,labelOverride:"由画入景 · 卷一 烟渚渔村"})}else if(w<v){B.hide();const Q=(w-y)/(v-y);I.setScrollProgress(Q,{snap:!1,hold:!0}),f.setColophonVisible(!0);const et=io(n.position.x);f.setMinimapPosition(et,{spanRatio:.17})}else if(w<C){const Q=(w-v)/(C-v),et=dr(Q);I.setScrollProgress(1,{snap:!0,hold:!0}),B.render({visible:!0,opacity:et,zoom:1+(1-et)*T,ratio:1,region:Me[Me.length-1],phaseLabel:"出画还卷 · 回归《千里江山图》全卷",tagPrefix:"卷尾落位",hintText:"",showJourneyTrail:!0,trailProgress:1,interactive:!1}),f.setColophonVisible(!1),f.setMinimapPosition(1,{spanRatio:.16,labelOverride:"出画还卷 · 卷五 远山余韵"})}else I.setScrollProgress(1,{snap:!0,hold:!0}),B.render({visible:!0,opacity:1,zoom:1,ratio:1,region:Me[Me.length-1],phaseLabel:"卷尾全览 · 千里江山游历全图",tagPrefix:"卷尾落位",hintText:"细金航迹标示游历全图 · 点击原画十景标注或任意山川水岸皆可再度入画",showJourneyTrail:!0,trailProgress:1,interactive:!0}),f.setColophonVisible(!1),f.setMinimapPosition(1,{isOverview:!0,labelOverride:"卷尾全览 · 游毕还卷"});else if(R==="painting")B.render({visible:!0,opacity:1,zoom:1,ratio:x,region:P,phaseLabel:"原画定位 · 十景胜境与全卷任意探索",tagPrefix:"当前实景位置",hintText:"原画已标注十处胜景，点击任意标注或画卷中任意山峰、水岸皆可「由画入景」",showJourneyTrail:!0,trailProgress:Math.max(.1,x),interactive:!0}),f.setColophonVisible(!1),f.setMinimapPosition(x,{spanRatio:.17});else if(R==="spot"){B.hide();const Q=io(n.position.x),et=P?`驻景赏画 · ${P.title}`:"驻景赏画";f.setMinimapPosition(Q,{spanRatio:.13,labelOverride:et})}else{B.hide();const Q=io(n.position.x);if(R==="tour"){const et=zn[I.getCurrentShotIndex()],ft=et.id==="panorama"?.3:et.id==="tea-pavilion"?.08:.14;f.setMinimapPosition(Q,{spanRatio:ft,labelOverride:`特写 · ${et.title}`})}else{const et=Math.max(.08,Math.min(.4,.1+Math.max(0,n.position.y)*.004));f.setMinimapPosition(Q,{spanRatio:et,labelOverride:"自由游览"})}}I.update(O),l.update(O),c.update(k),u.update(k),a.update(k),h.update(k,O),_.update(n.position,k),r.renderReflection(t,n),m.render(),nt||(nt=!0,setTimeout(()=>{j&&j.classList.add("fade-out")},220))}xt()}$g();
