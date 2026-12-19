(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const dd="169",z0=0,Gu=1,k0=2,vp=1,xp=2,Bi=3,vs=0,kn=1,nn=2,ps=0,To=1,Io=2,Wu=3,Xu=4,H0=5,zs=100,V0=101,G0=102,W0=103,X0=104,q0=200,Y0=201,$0=202,K0=203,xl=204,yl=205,Z0=206,J0=207,j0=208,Q0=209,tm=210,em=211,nm=212,im=213,sm=214,wl=0,Ml=1,Sl=2,Lo=3,bl=4,El=5,Tl=6,Al=7,yp=0,om=1,rm=2,ms=0,am=1,cm=2,lm=3,wp=4,dm=5,hm=6,um=7,Mp=300,Do=301,Uo=302,Rl=303,Cl=304,qa=306,Ke=1e3,xn=1001,Pl=1002,si=1003,fm=1004,Vr=1005,fi=1006,Cc=1007,Hs=1008,Xi=1009,Sp=1010,bp=1011,br=1012,hd=1013,Gs=1014,zi=1015,ko=1016,ud=1017,fd=1018,No=1020,Ep=35902,Tp=1021,Ap=1022,mi=1023,Rp=1024,Cp=1025,Ao=1026,Fo=1027,Pp=1028,pd=1029,Ip=1030,md=1031,gd=1033,wa=33776,Ma=33777,Sa=33778,ba=33779,Il=35840,Ll=35841,Dl=35842,Ul=35843,Nl=36196,Fl=37492,Ol=37496,Bl=37808,zl=37809,kl=37810,Hl=37811,Vl=37812,Gl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,$l=37818,Kl=37819,Zl=37820,Jl=37821,Ea=36492,jl=36494,Ql=36495,Lp=36283,td=36284,ed=36285,nd=36286,pm=2200,mm=2201,gm=2202,Da=2300,id=2301,Pc=2302,So=2400,bo=2401,Ua=2402,_d=2500,_m=2501,vm=3200,xm=3201,Dp=0,ym=1,fs="",Se="srgb",ws="srgb-linear",vd="display-p3",Ya="display-p3-linear",Na="linear",Qe="srgb",Fa="rec709",Oa="p3",so=7680,qu=519,wm=512,Mm=513,Sm=514,Up=515,bm=516,Em=517,Tm=518,Am=519,sd=35044,Yu="300 es",ki=2e3,Ba=2001;class qs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $u=1234567;const _r=Math.PI/180,Oo=180/Math.PI;function Mi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function vn(i,t,e){return Math.max(t,Math.min(e,i))}function xd(i,t){return(i%t+t)%t}function Rm(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Cm(i,t,e){return i!==t?(e-i)/(t-i):0}function vr(i,t,e){return(1-e)*i+e*t}function Pm(i,t,e,n){return vr(i,t,1-Math.exp(-e*n))}function Im(i,t=1){return t-Math.abs(xd(i,t*2)-t)}function Lm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Dm(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Um(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Nm(i,t){return i+Math.random()*(t-i)}function Fm(i){return i*(.5-Math.random())}function Om(i){i!==void 0&&($u=i);let t=$u+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bm(i){return i*_r}function zm(i){return i*Oo}function km(i){return(i&i-1)===0&&i!==0}function Hm(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Vm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Gm(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),d=r((t+n)/2),u=o((t-n)/2),h=r((t-n)/2),f=o((n-t)/2),g=r((n-t)/2);switch(s){case"XYX":i.set(a*d,c*u,c*h,a*l);break;case"YZY":i.set(c*h,a*d,c*u,a*l);break;case"ZXZ":i.set(c*u,c*h,a*d,a*l);break;case"XZX":i.set(a*d,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*d,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Hi={DEG2RAD:_r,RAD2DEG:Oo,generateUUID:Mi,clamp:vn,euclideanModulo:xd,mapLinear:Rm,inverseLerp:Cm,lerp:vr,damp:Pm,pingpong:Im,smoothstep:Lm,smootherstep:Dm,randInt:Um,randFloat:Nm,randFloatSpread:Fm,seededRandom:Om,degToRad:Bm,radToDeg:zm,isPowerOfTwo:km,ceilPowerOfTwo:Hm,floorPowerOfTwo:Vm,setQuaternionFromProperEuler:Gm,normalize:ze,denormalize:pi};class kt{constructor(t=0,e=0){kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(vn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ye{constructor(t,e,n,s,o,r,a,c,l){ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],d=n[4],u=n[7],h=n[2],f=n[5],g=n[8],v=s[0],p=s[3],m=s[6],y=s[1],w=s[4],T=s[7],L=s[2],I=s[5],P=s[8];return o[0]=r*v+a*y+c*L,o[3]=r*p+a*w+c*I,o[6]=r*m+a*T+c*P,o[1]=l*v+d*y+u*L,o[4]=l*p+d*w+u*I,o[7]=l*m+d*T+u*P,o[2]=h*v+f*y+g*L,o[5]=h*p+f*w+g*I,o[8]=h*m+f*T+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*r*d-e*a*l-n*o*d+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],u=d*r-a*l,h=a*c-d*o,f=l*o-r*c,g=e*u+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-d*n)*v,t[2]=(a*n-s*r)*v,t[3]=h*v,t[4]=(d*e-s*c)*v,t[5]=(s*o-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ic.makeScale(t,e)),this}rotate(t){return this.premultiply(Ic.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ic=new ye;function Np(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wm(){const i=Er("canvas");return i.style.display="block",i}const Ku={};function Ta(i){i in Ku||(Ku[i]=!0,console.warn(i))}function Xm(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function qm(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ym(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zu=new ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Ju=new ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ir={[ws]:{transfer:Na,primaries:Fa,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Se]:{transfer:Qe,primaries:Fa,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Ya]:{transfer:Na,primaries:Oa,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Ju),fromReference:i=>i.applyMatrix3(Zu)},[vd]:{transfer:Qe,primaries:Oa,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Ju),fromReference:i=>i.applyMatrix3(Zu).convertLinearToSRGB()}},$m=new Set([ws,Ya]),Oe={enabled:!0,_workingColorSpace:ws,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!$m.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=ir[t].toReference,s=ir[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return ir[i].primaries},getTransfer:function(i){return i===fs?Na:ir[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(ir[t].luminanceCoefficients)}};function Ro(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Lc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let oo;class Km{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{oo===void 0&&(oo=Er("canvas")),oo.width=t.width,oo.height=t.height;const n=oo.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=oo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Er("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Ro(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ro(e[n]/255)*255):e[n]=Ro(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Zm=0;class Fp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=Mi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Dc(s[r].image)):o.push(Dc(s[r]))}else o=Dc(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Km.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Jm=0;class Pn extends qs{constructor(t=Pn.DEFAULT_IMAGE,e=Pn.DEFAULT_MAPPING,n=xn,s=xn,o=fi,r=Hs,a=mi,c=Xi,l=Pn.DEFAULT_ANISOTROPY,d=fs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=Mi(),this.name="",this.source=new Fp(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Mp)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ke:t.x=t.x-Math.floor(t.x);break;case xn:t.x=t.x<0?0:1;break;case Pl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ke:t.y=t.y-Math.floor(t.y);break;case xn:t.y=t.y<0?0:1;break;case Pl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=Mp;Pn.DEFAULT_ANISOTROPY=1;class Be{constructor(t=0,e=0,n=0,s=1){Be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],d=c[4],u=c[8],h=c[1],f=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(d-h)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(l+1)/2,T=(f+1)/2,L=(m+1)/2,I=(d+h)/4,P=(u+v)/4,B=(g+p)/4;return w>T&&w>L?w<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(w),s=I/n,o=P/n):T>L?T<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(T),n=I/s,o=B/s):L<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(L),n=P/o,s=B/o),this.set(n,s,o,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(h-d)*(h-d));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-v)/y,this.z=(h-d)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jm extends qs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Pn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Fp(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class xs extends jm{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Op extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qm extends Pn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],d=n[s+2],u=n[s+3];const h=o[r+0],f=o[r+1],g=o[r+2],v=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=u;return}if(a===1){t[e+0]=h,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==h||l!==f||d!==g){let p=1-a;const m=c*h+l*f+d*g+u*v,y=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){const L=Math.sqrt(w),I=Math.atan2(L,m*y);p=Math.sin(p*I)/L,a=Math.sin(a*I)/L}const T=a*y;if(c=c*p+h*T,l=l*p+f*T,d=d*p+g*T,u=u*p+v*T,p===1-a){const L=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=L,l*=L,d*=L,u*=L}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],u=o[r],h=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+d*u+c*f-l*h,t[e+1]=c*g+d*h+l*u-a*f,t[e+2]=l*g+d*f+a*h-c*u,t[e+3]=d*g-a*u-c*h-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),u=a(o/2),h=c(n/2),f=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=h*d*u+l*f*g,this._y=l*f*u-h*d*g,this._z=l*d*g+h*f*u,this._w=l*d*u-h*f*g;break;case"YXZ":this._x=h*d*u+l*f*g,this._y=l*f*u-h*d*g,this._z=l*d*g-h*f*u,this._w=l*d*u+h*f*g;break;case"ZXY":this._x=h*d*u-l*f*g,this._y=l*f*u+h*d*g,this._z=l*d*g+h*f*u,this._w=l*d*u-h*f*g;break;case"ZYX":this._x=h*d*u-l*f*g,this._y=l*f*u+h*d*g,this._z=l*d*g-h*f*u,this._w=l*d*u+h*f*g;break;case"YZX":this._x=h*d*u+l*f*g,this._y=l*f*u+h*d*g,this._z=l*d*g-h*f*u,this._w=l*d*u-h*f*g;break;case"XZY":this._x=h*d*u-l*f*g,this._y=l*f*u-h*d*g,this._z=l*d*g+h*f*u,this._w=l*d*u+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],d=e[6],u=e[10],h=n+a+u;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(d-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(vn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+r*a+s*l-o*c,this._y=s*d+r*c+o*a-n*l,this._z=o*d+r*l+n*c-s*a,this._w=r*d-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),u=Math.sin((1-e)*d)/l,h=Math.sin(e*d)/l;return this._w=r*u+this._w*h,this._x=n*u+this._x*h,this._y=s*u+this._y*h,this._z=o*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ju.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ju.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),d=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+c*l+r*u-a*d,this.y=n+c*d+a*l-o*u,this.z=s+c*u+o*d-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Uc.copy(this).projectOnVector(t),this.sub(Uc)}reflect(t){return this.sub(Uc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(vn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Uc=new D,ju=new Gi;class Pr{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,ci):ci.fromBufferAttribute(o,r),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Gr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Gr.copy(n.boundingBox)),Gr.applyMatrix4(t.matrixWorld),this.union(Gr)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),Wr.subVectors(this.max,sr),ro.subVectors(t.a,sr),ao.subVectors(t.b,sr),co.subVectors(t.c,sr),Zi.subVectors(ao,ro),Ji.subVectors(co,ao),Rs.subVectors(ro,co);let e=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-Rs.z,Rs.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,Rs.z,0,-Rs.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-Rs.y,Rs.x,0];return!Nc(e,ro,ao,co,Wr)||(e=[1,0,0,0,1,0,0,0,1],!Nc(e,ro,ao,co,Wr))?!1:(Xr.crossVectors(Zi,Ji),e=[Xr.x,Xr.y,Xr.z],Nc(e,ro,ao,co,Wr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ii=[new D,new D,new D,new D,new D,new D,new D,new D],ci=new D,Gr=new Pr,ro=new D,ao=new D,co=new D,Zi=new D,Ji=new D,Rs=new D,sr=new D,Wr=new D,Xr=new D,Cs=new D;function Nc(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Cs.fromArray(i,o);const a=s.x*Math.abs(Cs.x)+s.y*Math.abs(Cs.y)+s.z*Math.abs(Cs.z),c=t.dot(Cs),l=e.dot(Cs),d=n.dot(Cs);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const tg=new Pr,or=new D,Fc=new D;class yd{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):tg.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);const e=or.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Fc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add(Fc)),this.expandByPoint(or.copy(t.center).sub(Fc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Li=new D,Oc=new D,qr=new D,ji=new D,Bc=new D,Yr=new D,zc=new D;class eg{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Li.copy(this.origin).addScaledVector(this.direction,e),Li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Oc.copy(t).add(e).multiplyScalar(.5),qr.copy(e).sub(t).normalize(),ji.copy(this.origin).sub(Oc);const o=t.distanceTo(e)*.5,r=-this.direction.dot(qr),a=ji.dot(this.direction),c=-ji.dot(qr),l=ji.lengthSq(),d=Math.abs(1-r*r);let u,h,f,g;if(d>0)if(u=r*c-a,h=r*a-c,g=o*d,u>=0)if(h>=-g)if(h<=g){const v=1/d;u*=v,h*=v,f=u*(u+r*h+2*a)+h*(r*u+h+2*c)+l}else h=o,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*c)+l;else h=-o,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*c)+l;else h<=-g?(u=Math.max(0,-(-r*o+a)),h=u>0?-o:Math.min(Math.max(-o,-c),o),f=-u*u+h*(h+2*c)+l):h<=g?(u=0,h=Math.min(Math.max(-o,-c),o),f=h*(h+2*c)+l):(u=Math.max(0,-(r*o+a)),h=u>0?o:Math.min(Math.max(-o,-c),o),f=-u*u+h*(h+2*c)+l);else h=r>0?-o:o,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Oc).addScaledVector(qr,h),f}intersectSphere(t,e){Li.subVectors(t.center,this.origin);const n=Li.dot(this.direction),s=Li.dot(Li)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),d>=0?(o=(t.min.y-h.y)*d,r=(t.max.y-h.y)*d):(o=(t.max.y-h.y)*d,r=(t.min.y-h.y)*d),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Li)!==null}intersectTriangle(t,e,n,s,o){Bc.subVectors(e,t),Yr.subVectors(n,t),zc.crossVectors(Bc,Yr);let r=this.direction.dot(zc),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;ji.subVectors(this.origin,t);const c=a*this.direction.dot(Yr.crossVectors(ji,Yr));if(c<0)return null;const l=a*this.direction.dot(Bc.cross(ji));if(l<0||c+l>r)return null;const d=-a*ji.dot(zc);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ve{constructor(t,e,n,s,o,r,a,c,l,d,u,h,f,g,v,p){Ve.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,d,u,h,f,g,v,p)}set(t,e,n,s,o,r,a,c,l,d,u,h,f,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=d,m[10]=u,m[14]=h,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ve().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/lo.setFromMatrixColumn(t,0).length(),o=1/lo.setFromMatrixColumn(t,1).length(),r=1/lo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const h=r*d,f=r*u,g=a*d,v=a*u;e[0]=c*d,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=h-v*l,e[9]=-a*c,e[2]=v-h*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const h=c*d,f=c*u,g=l*d,v=l*u;e[0]=h+v*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*u,e[5]=r*d,e[9]=-a,e[2]=f*a-g,e[6]=v+h*a,e[10]=r*c}else if(t.order==="ZXY"){const h=c*d,f=c*u,g=l*d,v=l*u;e[0]=h-v*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*d,e[9]=v-h*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const h=r*d,f=r*u,g=a*d,v=a*u;e[0]=c*d,e[4]=g*l-f,e[8]=h*l+v,e[1]=c*u,e[5]=v*l+h,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const h=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*d,e[4]=v-h*u,e[8]=g*u+f,e[1]=u,e[5]=r*d,e[9]=-a*d,e[2]=-l*d,e[6]=f*u+g,e[10]=h-v*u}else if(t.order==="XZY"){const h=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*d,e[4]=-u,e[8]=l*d,e[1]=h*u+v,e[5]=r*d,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*d,e[10]=v*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ng,t,ig)}lookAt(t,e,n){const s=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Qi.crossVectors(n,Zn),Qi.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Qi.crossVectors(n,Zn)),Qi.normalize(),$r.crossVectors(Zn,Qi),s[0]=Qi.x,s[4]=$r.x,s[8]=Zn.x,s[1]=Qi.y,s[5]=$r.y,s[9]=Zn.y,s[2]=Qi.z,s[6]=$r.z,s[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],d=n[1],u=n[5],h=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],y=n[3],w=n[7],T=n[11],L=n[15],I=s[0],P=s[4],B=s[8],tt=s[12],_=s[1],E=s[5],U=s[9],O=s[13],k=s[2],Z=s[6],F=s[10],Q=s[14],Y=s[3],ht=s[7],St=s[11],Pt=s[15];return o[0]=r*I+a*_+c*k+l*Y,o[4]=r*P+a*E+c*Z+l*ht,o[8]=r*B+a*U+c*F+l*St,o[12]=r*tt+a*O+c*Q+l*Pt,o[1]=d*I+u*_+h*k+f*Y,o[5]=d*P+u*E+h*Z+f*ht,o[9]=d*B+u*U+h*F+f*St,o[13]=d*tt+u*O+h*Q+f*Pt,o[2]=g*I+v*_+p*k+m*Y,o[6]=g*P+v*E+p*Z+m*ht,o[10]=g*B+v*U+p*F+m*St,o[14]=g*tt+v*O+p*Q+m*Pt,o[3]=y*I+w*_+T*k+L*Y,o[7]=y*P+w*E+T*Z+L*ht,o[11]=y*B+w*U+T*F+L*St,o[15]=y*tt+w*O+T*Q+L*Pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],d=t[2],u=t[6],h=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+o*c*u-s*l*u-o*a*h+n*l*h+s*a*f-n*c*f)+v*(+e*c*f-e*l*h+o*r*h-s*r*f+s*l*d-o*c*d)+p*(+e*l*u-e*a*f-o*r*u+n*r*f+o*a*d-n*l*d)+m*(-s*a*d-e*c*u+e*a*h+s*r*u-n*r*h+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],u=t[9],h=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],y=u*p*l-v*h*l+v*c*f-a*p*f-u*c*m+a*h*m,w=g*h*l-d*p*l-g*c*f+r*p*f+d*c*m-r*h*m,T=d*v*l-g*u*l+g*a*f-r*v*f-d*a*m+r*u*m,L=g*u*c-d*v*c-g*a*h+r*v*h+d*a*p-r*u*p,I=e*y+n*w+s*T+o*L;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/I;return t[0]=y*P,t[1]=(v*h*o-u*p*o-v*s*f+n*p*f+u*s*m-n*h*m)*P,t[2]=(a*p*o-v*c*o+v*s*l-n*p*l-a*s*m+n*c*m)*P,t[3]=(u*c*o-a*h*o-u*s*l+n*h*l+a*s*f-n*c*f)*P,t[4]=w*P,t[5]=(d*p*o-g*h*o+g*s*f-e*p*f-d*s*m+e*h*m)*P,t[6]=(g*c*o-r*p*o-g*s*l+e*p*l+r*s*m-e*c*m)*P,t[7]=(r*h*o-d*c*o+d*s*l-e*h*l-r*s*f+e*c*f)*P,t[8]=T*P,t[9]=(g*u*o-d*v*o-g*n*f+e*v*f+d*n*m-e*u*m)*P,t[10]=(r*v*o-g*a*o+g*n*l-e*v*l-r*n*m+e*a*m)*P,t[11]=(d*a*o-r*u*o-d*n*l+e*u*l+r*n*f-e*a*f)*P,t[12]=L*P,t[13]=(d*v*s-g*u*s+g*n*h-e*v*h-d*n*p+e*u*p)*P,t[14]=(g*a*s-r*v*s-g*n*c+e*v*c+r*n*p-e*a*p)*P,t[15]=(r*u*s-d*a*s+d*n*c-e*u*c-r*n*h+e*a*h)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,d=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*r,0,l*c-s*a,d*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,d=r+r,u=a+a,h=o*l,f=o*d,g=o*u,v=r*d,p=r*u,m=a*u,y=c*l,w=c*d,T=c*u,L=n.x,I=n.y,P=n.z;return s[0]=(1-(v+m))*L,s[1]=(f+T)*L,s[2]=(g-w)*L,s[3]=0,s[4]=(f-T)*I,s[5]=(1-(h+m))*I,s[6]=(p+y)*I,s[7]=0,s[8]=(g+w)*P,s[9]=(p-y)*P,s[10]=(1-(h+v))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=lo.set(s[0],s[1],s[2]).length();const r=lo.set(s[4],s[5],s[6]).length(),a=lo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],li.copy(this);const l=1/o,d=1/r,u=1/a;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=d,li.elements[5]*=d,li.elements[6]*=d,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,e.setFromRotationMatrix(li),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=ki){const c=this.elements,l=2*o/(e-t),d=2*o/(n-s),u=(e+t)/(e-t),h=(n+s)/(n-s);let f,g;if(a===ki)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Ba)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=ki){const c=this.elements,l=1/(e-t),d=1/(n-s),u=1/(r-o),h=(e+t)*l,f=(n+s)*d;let g,v;if(a===ki)g=(r+o)*u,v=-2*u;else if(a===Ba)g=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const lo=new D,li=new Ve,ng=new D(0,0,0),ig=new D(1,1,1),Qi=new D,$r=new D,Zn=new D,Qu=new Ve,tf=new Gi;class Si{constructor(t=0,e=0,n=0,s=Si.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],d=s[9],u=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(vn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-vn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(vn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-vn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Qu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tf.setFromEuler(this),this.setFromQuaternion(tf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Si.DEFAULT_ORDER="XYZ";class Bp{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let sg=0;const ef=new D,ho=new Gi,Di=new Ve,Kr=new D,rr=new D,og=new D,rg=new Gi,nf=new D(1,0,0),sf=new D(0,1,0),of=new D(0,0,1),rf={type:"added"},ag={type:"removed"},uo={type:"childadded",child:null},kc={type:"childremoved",child:null};class dn extends qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const t=new D,e=new Si,n=new Gi,s=new D(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new ye}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ho.setFromAxisAngle(t,e),this.quaternion.multiply(ho),this}rotateOnWorldAxis(t,e){return ho.setFromAxisAngle(t,e),this.quaternion.premultiply(ho),this}rotateX(t){return this.rotateOnAxis(nf,t)}rotateY(t){return this.rotateOnAxis(sf,t)}rotateZ(t){return this.rotateOnAxis(of,t)}translateOnAxis(t,e){return ef.copy(t).applyQuaternion(this.quaternion),this.position.add(ef.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nf,t)}translateY(t){return this.translateOnAxis(sf,t)}translateZ(t){return this.translateOnAxis(of,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Kr.copy(t):Kr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(rr,Kr,this.up):Di.lookAt(Kr,rr,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),ho.setFromRotationMatrix(Di),this.quaternion.premultiply(ho.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rf),uo.child=t,this.dispatchEvent(uo),uo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ag),kc.child=t,this.dispatchEvent(kc),kc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rf),uo.child=t,this.dispatchEvent(uo),uo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,t,og),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rr,rg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),d=r(t.images),u=r(t.shapes),h=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}dn.DEFAULT_UP=new D(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const di=new D,Ui=new D,Hc=new D,Ni=new D,fo=new D,po=new D,af=new D,Vc=new D,Gc=new D,Wc=new D,Xc=new Be,qc=new Be,Yc=new Be;class ii{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),di.subVectors(t,e),s.cross(di);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){di.subVectors(s,e),Ui.subVectors(n,e),Hc.subVectors(t,e);const r=di.dot(di),a=di.dot(Ui),c=di.dot(Hc),l=Ui.dot(Ui),d=Ui.dot(Hc),u=r*l-a*a;if(u===0)return o.set(0,0,0),null;const h=1/u,f=(l*c-a*d)*h,g=(r*d-a*c)*h;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,Ni)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Ni.x),c.addScaledVector(r,Ni.y),c.addScaledVector(a,Ni.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Xc.setScalar(0),qc.setScalar(0),Yc.setScalar(0),Xc.fromBufferAttribute(t,e),qc.fromBufferAttribute(t,n),Yc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Xc,o.x),r.addScaledVector(qc,o.y),r.addScaledVector(Yc,o.z),r}static isFrontFacing(t,e,n,s){return di.subVectors(n,e),Ui.subVectors(t,e),di.cross(Ui).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Ui.subVectors(this.a,this.b),di.cross(Ui).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ii.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ii.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return ii.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return ii.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ii.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;fo.subVectors(s,n),po.subVectors(o,n),Vc.subVectors(t,n);const c=fo.dot(Vc),l=po.dot(Vc);if(c<=0&&l<=0)return e.copy(n);Gc.subVectors(t,s);const d=fo.dot(Gc),u=po.dot(Gc);if(d>=0&&u<=d)return e.copy(s);const h=c*u-d*l;if(h<=0&&c>=0&&d<=0)return r=c/(c-d),e.copy(n).addScaledVector(fo,r);Wc.subVectors(t,o);const f=fo.dot(Wc),g=po.dot(Wc);if(g>=0&&f<=g)return e.copy(o);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(po,a);const p=d*g-f*u;if(p<=0&&u-d>=0&&f-g>=0)return af.subVectors(o,s),a=(u-d)/(u-d+(f-g)),e.copy(s).addScaledVector(af,a);const m=1/(p+v+h);return r=v*m,a=h*m,e.copy(n).addScaledVector(fo,r).addScaledVector(po,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ts={h:0,s:0,l:0},Zr={h:0,s:0,l:0};function $c(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ce{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Oe.workingColorSpace){if(t=xd(t,1),e=vn(e,0,1),n=vn(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=$c(r,o,t+1/3),this.g=$c(r,o,t),this.b=$c(r,o,t-1/3)}return Oe.toWorkingColorSpace(this,s),this}setStyle(t,e=Se){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){const n=zp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ro(t.r),this.g=Ro(t.g),this.b=Ro(t.b),this}copyLinearToSRGB(t){return this.r=Lc(t.r),this.g=Lc(t.g),this.b=Lc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return Oe.fromWorkingColorSpace(Rn.copy(this),t),Math.round(vn(Rn.r*255,0,255))*65536+Math.round(vn(Rn.g*255,0,255))*256+Math.round(vn(Rn.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.fromWorkingColorSpace(Rn.copy(this),e);const n=Rn.r,s=Rn.g,o=Rn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const d=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=d<=.5?u/(r+a):u/(2-r-a),r){case n:c=(s-o)/u+(s<o?6:0);break;case s:c=(o-n)/u+2;break;case o:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=Oe.workingColorSpace){return Oe.fromWorkingColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=Se){Oe.fromWorkingColorSpace(Rn.copy(this),t);const e=Rn.r,n=Rn.g,s=Rn.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ts),this.setHSL(ts.h+t,ts.s+e,ts.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ts),t.getHSL(Zr);const n=vr(ts.h,Zr.h,e),s=vr(ts.s,Zr.s,e),o=vr(ts.l,Zr.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rn=new ce;ce.NAMES=zp;let cg=0;class Ho extends qs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=To,this.side=vs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xl,this.blendDst=yl,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ce(0,0,0),this.blendAlpha=0,this.depthFunc=Lo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=so,this.stencilZFail=so,this.stencilZPass=so,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==To&&(n.blending=this.blending),this.side!==vs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==xl&&(n.blendSrc=this.blendSrc),this.blendDst!==yl&&(n.blendDst=this.blendDst),this.blendEquation!==zs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Lo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==qu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==so&&(n.stencilFail=this.stencilFail),this.stencilZFail!==so&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==so&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class He extends Ho{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=yp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const cn=new D,Jr=new kt;class oi{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=sd,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Jr.fromBufferAttribute(this,e),Jr.applyMatrix3(t),this.setXY(e,Jr.x,Jr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),o=ze(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==sd&&(t.usage=this.usage),t}}class kp extends oi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Hp extends oi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Je extends oi{constructor(t,e,n){super(new Float32Array(t),e,n)}}let lg=0;const ei=new Ve,Kc=new dn,mo=new D,Jn=new Pr,ar=new Pr,mn=new D;class Sn extends qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Np(t)?Hp:kp)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ye().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,n){return ei.makeTranslation(t,e,n),this.applyMatrix4(ei),this}scale(t,e,n){return ei.makeScale(t,e,n),this.applyMatrix4(ei),this}lookAt(t){return Kc.lookAt(t),Kc.updateMatrix(),this.applyMatrix4(Kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];e.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new Je(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Jn.setFromBufferAttribute(o),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yd);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];ar.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(Jn.min,ar.min),Jn.expandByPoint(mn),mn.addVectors(Jn.max,ar.max),Jn.expandByPoint(mn)):(Jn.expandByPoint(ar.min),Jn.expandByPoint(ar.max))}Jn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)mn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(mn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)mn.fromBufferAttribute(a,l),c&&(mo.fromBufferAttribute(t,l),mn.add(mo)),s=Math.max(s,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new oi(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let B=0;B<n.count;B++)a[B]=new D,c[B]=new D;const l=new D,d=new D,u=new D,h=new kt,f=new kt,g=new kt,v=new D,p=new D;function m(B,tt,_){l.fromBufferAttribute(n,B),d.fromBufferAttribute(n,tt),u.fromBufferAttribute(n,_),h.fromBufferAttribute(o,B),f.fromBufferAttribute(o,tt),g.fromBufferAttribute(o,_),d.sub(l),u.sub(l),f.sub(h),g.sub(h);const E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(E),p.copy(u).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(E),a[B].add(v),a[tt].add(v),a[_].add(v),c[B].add(p),c[tt].add(p),c[_].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let B=0,tt=y.length;B<tt;++B){const _=y[B],E=_.start,U=_.count;for(let O=E,k=E+U;O<k;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const w=new D,T=new D,L=new D,I=new D;function P(B){L.fromBufferAttribute(s,B),I.copy(L);const tt=a[B];w.copy(tt),w.sub(L.multiplyScalar(L.dot(tt))).normalize(),T.crossVectors(I,tt);const E=T.dot(c[B])<0?-1:1;r.setXYZW(B,w.x,w.y,w.z,E)}for(let B=0,tt=y.length;B<tt;++B){const _=y[B],E=_.start,U=_.count;for(let O=E,k=E+U;O<k;O+=3)P(t.getX(O+0)),P(t.getX(O+1)),P(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new oi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new D,o=new D,r=new D,a=new D,c=new D,l=new D,d=new D,u=new D;if(t)for(let h=0,f=t.count;h<f;h+=3){const g=t.getX(h+0),v=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,p),d.subVectors(r,o),u.subVectors(s,o),d.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),a.add(d),c.add(d),l.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),o.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),d.subVectors(r,o),u.subVectors(s,o),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(a,c){const l=a.array,d=a.itemSize,u=a.normalized,h=new l.constructor(c.length*d);let f=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*d;for(let m=0;m<d;m++)h[g++]=l[f++]}return new oi(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Sn,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let d=0,u=l.length;d<u;d++){const h=l[d],f=t(h,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let u=0,h=l.length;u<h;u++){const f=l[u];d.push(f.toJSON(t.data))}d.length>0&&(s[c]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(e))}const o=t.morphAttributes;for(const l in o){const d=[],u=o[l];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,d=r.length;l<d;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const cf=new Ve,Ps=new eg,jr=new yd,lf=new D,Qr=new D,ta=new D,ea=new D,Zc=new D,na=new D,df=new D,ia=new D;class x extends dn{constructor(t=new Sn,e=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){na.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const d=a[c],u=o[c];d!==0&&(Zc.fromBufferAttribute(u,t),r?na.addScaledVector(Zc,d):na.addScaledVector(Zc.sub(e),d))}e.add(na)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(o),Ps.copy(t.ray).recast(t.near),!(jr.containsPoint(Ps.origin)===!1&&(Ps.intersectSphere(jr,lf)===null||Ps.origin.distanceToSquared(lf)>(t.far-t.near)**2))&&(cf.copy(o).invert(),Ps.copy(t.ray).applyMatrix4(cf),!(n.boundingBox!==null&&Ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ps)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,d=o.attributes.uv1,u=o.attributes.normal,h=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=r[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let T=y,L=w;T<L;T+=3){const I=a.getX(T),P=a.getX(T+1),B=a.getX(T+2);s=sa(this,m,t,n,l,d,u,I,P,B),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const y=a.getX(p),w=a.getX(p+1),T=a.getX(p+2);s=sa(this,r,t,n,l,d,u,y,w,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=r[p.materialIndex],y=Math.max(p.start,f.start),w=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let T=y,L=w;T<L;T+=3){const I=T,P=T+1,B=T+2;s=sa(this,m,t,n,l,d,u,I,P,B),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const y=p,w=p+1,T=p+2;s=sa(this,r,t,n,l,d,u,y,w,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function dg(i,t,e,n,s,o,r,a){let c;if(t.side===kn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===vs,a),c===null)return null;ia.copy(a),ia.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(ia);return l<e.near||l>e.far?null:{distance:l,point:ia.clone(),object:i}}function sa(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Qr),i.getVertexPosition(c,ta),i.getVertexPosition(l,ea);const d=dg(i,t,e,n,Qr,ta,ea,df);if(d){const u=new D;ii.getBarycoord(df,Qr,ta,ea,u),s&&(d.uv=ii.getInterpolatedAttribute(s,a,c,l,u,new kt)),o&&(d.uv1=ii.getInterpolatedAttribute(o,a,c,l,u,new kt)),r&&(d.normal=ii.getInterpolatedAttribute(r,a,c,l,u,new D),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new D,materialIndex:0};ii.getNormal(Qr,ta,ea,h.normal),d.face=h,d.barycoord=u}return d}class J extends Sn{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],d=[],u=[];let h=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(u,2));function g(v,p,m,y,w,T,L,I,P,B,tt){const _=T/P,E=L/B,U=T/2,O=L/2,k=I/2,Z=P+1,F=B+1;let Q=0,Y=0;const ht=new D;for(let St=0;St<F;St++){const Pt=St*E-O;for(let $t=0;$t<Z;$t++){const ne=$t*_-U;ht[v]=ne*y,ht[p]=Pt*w,ht[m]=k,l.push(ht.x,ht.y,ht.z),ht[v]=0,ht[p]=0,ht[m]=I>0?1:-1,d.push(ht.x,ht.y,ht.z),u.push($t/P),u.push(1-St/B),Q+=1}}for(let St=0;St<B;St++)for(let Pt=0;Pt<P;Pt++){const $t=h+Pt+Z*St,ne=h+Pt+Z*(St+1),nt=h+(Pt+1)+Z*(St+1),xt=h+(Pt+1)+Z*St;c.push($t,ne,xt),c.push(ne,nt,xt),Y+=6}a.addGroup(f,Y,tt),f+=Y,h+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new J(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Bo(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function On(i){const t={};for(let e=0;e<i.length;e++){const n=Bo(i[e]);for(const s in n)t[s]=n[s]}return t}function hg(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Vp(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}const Gp={clone:Bo,merge:On};var ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bi extends Ho{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ug,this.fragmentShader=fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bo(t.uniforms),this.uniformsGroups=hg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Wp extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=ki}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const es=new D,hf=new kt,uf=new kt;class Bn extends Wp{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Oo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oo*2*Math.atan(Math.tan(_r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(es.x,es.y).multiplyScalar(-t/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-t/es.z)}getViewSize(t,e){return this.getViewBounds(t,hf,uf),e.subVectors(uf,hf)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(_r*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const go=-90,_o=1;class pg extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Bn(go,_o,t,e);s.layers=this.layers,this.add(s);const o=new Bn(go,_o,t,e);o.layers=this.layers,this.add(o);const r=new Bn(go,_o,t,e);r.layers=this.layers,this.add(r);const a=new Bn(go,_o,t,e);a.layers=this.layers,this.add(a);const c=new Bn(go,_o,t,e);c.layers=this.layers,this.add(c);const l=new Bn(go,_o,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===ki)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,d]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(u,h,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Xp extends Pn{constructor(t,e,n,s,o,r,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:Do,super(t,e,n,s,o,r,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class mg extends xs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Xp(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new J(5,5,5),o=new bi({name:"CubemapFromEquirect",uniforms:Bo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kn,blending:ps});o.uniforms.tEquirect.value=e;const r=new x(s,o),a=e.minFilter;return e.minFilter===Hs&&(e.minFilter=fi),new pg(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const Jc=new D,gg=new D,_g=new ye;class hs{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Jc.subVectors(n,e).cross(gg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Jc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||_g.getNormalMatrix(t),s=this.coplanarPoint(Jc).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Is=new yd,oa=new D;class wd{constructor(t=new hs,e=new hs,n=new hs,s=new hs,o=new hs,r=new hs){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ki){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],d=s[5],u=s[6],h=s[7],f=s[8],g=s[9],v=s[10],p=s[11],m=s[12],y=s[13],w=s[14],T=s[15];if(n[0].setComponents(c-o,h-l,p-f,T-m).normalize(),n[1].setComponents(c+o,h+l,p+f,T+m).normalize(),n[2].setComponents(c+r,h+d,p+g,T+y).normalize(),n[3].setComponents(c-r,h-d,p-g,T-y).normalize(),n[4].setComponents(c-a,h-u,p-v,T-w).normalize(),e===ki)n[5].setComponents(c+a,h+u,p+v,T+w).normalize();else if(e===Ba)n[5].setComponents(a,u,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Is.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Is.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Is)}intersectsSprite(t){return Is.center.set(0,0,0),Is.radius=.7071067811865476,Is.applyMatrix4(t.matrixWorld),this.intersectsSphere(Is)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(oa.x=s.normal.x>0?t.max.x:t.min.x,oa.y=s.normal.y>0?t.max.y:t.min.y,oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oa)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function qp(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function vg(i){const t=new WeakMap;function e(a,c){const l=a.array,d=a.usage,u=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const d=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,d);else{u.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<u.length;f++){const g=u[h],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,u[h]=v)}u.length=h+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class Pe extends Sn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,u=t/a,h=e/c,f=[],g=[],v=[],p=[];for(let m=0;m<d;m++){const y=m*h-r;for(let w=0;w<l;w++){const T=w*u-o;g.push(T,-y,0),v.push(0,0,1),p.push(w/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){const w=y+l*m,T=y+l*(m+1),L=y+1+l*(m+1),I=y+1+l*m;f.push(w,T,I),f.push(T,L,I)}this.setIndex(f),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(v,3)),this.setAttribute("uv",new Je(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pe(t.width,t.height,t.widthSegments,t.heightSegments)}}var xg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yg=`#ifdef USE_ALPHAHASH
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
#endif`,wg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Eg=`#ifdef USE_AOMAP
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
#endif`,Tg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ag=`#ifdef USE_BATCHING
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
#endif`,Rg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ig=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Lg=`#ifdef USE_IRIDESCENCE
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
#endif`,Dg=`#ifdef USE_BUMPMAP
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
#endif`,Ug=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ng=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Og=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Bg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,zg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,kg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Hg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Vg=`#define PI 3.141592653589793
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
} // validated`,Gg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wg=`vec3 transformedNormal = objectNormal;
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
#endif`,Xg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$g=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zg=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qg=`#ifdef USE_ENVMAP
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
#endif`,t_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e_=`#ifdef USE_ENVMAP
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
#endif`,n_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,o_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,r_=`#ifdef USE_GRADIENTMAP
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
}`,a_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,c_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,d_=`uniform bool receiveShadow;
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
#endif`,h_=`#ifdef USE_ENVMAP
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
#endif`,u_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g_=`PhysicalMaterial material;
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
#endif`,__=`struct PhysicalMaterial {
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
}`,v_=`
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
#endif`,x_=`#if defined( RE_IndirectDiffuse )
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
#endif`,y_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R_=`#if defined( USE_POINTS_UV )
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
#endif`,C_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U_=`#ifdef USE_MORPHTARGETS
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
#endif`,N_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,B_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,k_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,H_=`#ifdef USE_NORMALMAP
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
#endif`,V_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,K_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i1=`float getShadowMask() {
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
}`,s1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o1=`#ifdef USE_SKINNING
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
#endif`,r1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a1=`#ifdef USE_SKINNING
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
#endif`,c1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u1=`#ifdef USE_TRANSMISSION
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
#endif`,f1=`#ifdef USE_TRANSMISSION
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
#endif`,p1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const v1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,x1=`uniform sampler2D t2D;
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
}`,y1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,M1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b1=`#include <common>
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
}`,E1=`#if DEPTH_PACKING == 3200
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
}`,T1=`#define DISTANCE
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
}`,A1=`#define DISTANCE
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
}`,R1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,P1=`uniform float scale;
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
}`,I1=`uniform vec3 diffuse;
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
}`,L1=`#include <common>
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
}`,D1=`uniform vec3 diffuse;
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
}`,U1=`#define LAMBERT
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
}`,N1=`#define LAMBERT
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
}`,F1=`#define MATCAP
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
}`,O1=`#define MATCAP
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
}`,B1=`#define NORMAL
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
}`,z1=`#define NORMAL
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
}`,k1=`#define PHONG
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
}`,H1=`#define PHONG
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
}`,V1=`#define STANDARD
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
}`,G1=`#define STANDARD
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
}`,W1=`#define TOON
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
}`,X1=`#define TOON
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
}`,q1=`uniform float size;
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
}`,Y1=`uniform vec3 diffuse;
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
}`,$1=`#include <common>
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
}`,K1=`uniform vec3 color;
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
}`,Z1=`uniform float rotation;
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
}`,J1=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:xg,alphahash_pars_fragment:yg,alphamap_fragment:wg,alphamap_pars_fragment:Mg,alphatest_fragment:Sg,alphatest_pars_fragment:bg,aomap_fragment:Eg,aomap_pars_fragment:Tg,batching_pars_vertex:Ag,batching_vertex:Rg,begin_vertex:Cg,beginnormal_vertex:Pg,bsdfs:Ig,iridescence_fragment:Lg,bumpmap_pars_fragment:Dg,clipping_planes_fragment:Ug,clipping_planes_pars_fragment:Ng,clipping_planes_pars_vertex:Fg,clipping_planes_vertex:Og,color_fragment:Bg,color_pars_fragment:zg,color_pars_vertex:kg,color_vertex:Hg,common:Vg,cube_uv_reflection_fragment:Gg,defaultnormal_vertex:Wg,displacementmap_pars_vertex:Xg,displacementmap_vertex:qg,emissivemap_fragment:Yg,emissivemap_pars_fragment:$g,colorspace_fragment:Kg,colorspace_pars_fragment:Zg,envmap_fragment:Jg,envmap_common_pars_fragment:jg,envmap_pars_fragment:Qg,envmap_pars_vertex:t_,envmap_physical_pars_fragment:h_,envmap_vertex:e_,fog_vertex:n_,fog_pars_vertex:i_,fog_fragment:s_,fog_pars_fragment:o_,gradientmap_pars_fragment:r_,lightmap_pars_fragment:a_,lights_lambert_fragment:c_,lights_lambert_pars_fragment:l_,lights_pars_begin:d_,lights_toon_fragment:u_,lights_toon_pars_fragment:f_,lights_phong_fragment:p_,lights_phong_pars_fragment:m_,lights_physical_fragment:g_,lights_physical_pars_fragment:__,lights_fragment_begin:v_,lights_fragment_maps:x_,lights_fragment_end:y_,logdepthbuf_fragment:w_,logdepthbuf_pars_fragment:M_,logdepthbuf_pars_vertex:S_,logdepthbuf_vertex:b_,map_fragment:E_,map_pars_fragment:T_,map_particle_fragment:A_,map_particle_pars_fragment:R_,metalnessmap_fragment:C_,metalnessmap_pars_fragment:P_,morphinstance_vertex:I_,morphcolor_vertex:L_,morphnormal_vertex:D_,morphtarget_pars_vertex:U_,morphtarget_vertex:N_,normal_fragment_begin:F_,normal_fragment_maps:O_,normal_pars_fragment:B_,normal_pars_vertex:z_,normal_vertex:k_,normalmap_pars_fragment:H_,clearcoat_normal_fragment_begin:V_,clearcoat_normal_fragment_maps:G_,clearcoat_pars_fragment:W_,iridescence_pars_fragment:X_,opaque_fragment:q_,packing:Y_,premultiplied_alpha_fragment:$_,project_vertex:K_,dithering_fragment:Z_,dithering_pars_fragment:J_,roughnessmap_fragment:j_,roughnessmap_pars_fragment:Q_,shadowmap_pars_fragment:t1,shadowmap_pars_vertex:e1,shadowmap_vertex:n1,shadowmask_pars_fragment:i1,skinbase_vertex:s1,skinning_pars_vertex:o1,skinning_vertex:r1,skinnormal_vertex:a1,specularmap_fragment:c1,specularmap_pars_fragment:l1,tonemapping_fragment:d1,tonemapping_pars_fragment:h1,transmission_fragment:u1,transmission_pars_fragment:f1,uv_pars_fragment:p1,uv_pars_vertex:m1,uv_vertex:g1,worldpos_vertex:_1,background_vert:v1,background_frag:x1,backgroundCube_vert:y1,backgroundCube_frag:w1,cube_vert:M1,cube_frag:S1,depth_vert:b1,depth_frag:E1,distanceRGBA_vert:T1,distanceRGBA_frag:A1,equirect_vert:R1,equirect_frag:C1,linedashed_vert:P1,linedashed_frag:I1,meshbasic_vert:L1,meshbasic_frag:D1,meshlambert_vert:U1,meshlambert_frag:N1,meshmatcap_vert:F1,meshmatcap_frag:O1,meshnormal_vert:B1,meshnormal_frag:z1,meshphong_vert:k1,meshphong_frag:H1,meshphysical_vert:V1,meshphysical_frag:G1,meshtoon_vert:W1,meshtoon_frag:X1,points_vert:q1,points_frag:Y1,shadow_vert:$1,shadow_frag:K1,sprite_vert:Z1,sprite_frag:J1},Ft={common:{diffuse:{value:new ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ce(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new ce(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},xi={basic:{uniforms:On([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:On([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ce(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:On([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new ce(0)},specular:{value:new ce(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:On([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:On([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new ce(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:On([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:On([Ft.points,Ft.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:On([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:On([Ft.common,Ft.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:On([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:On([Ft.sprite,Ft.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:On([Ft.common,Ft.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:On([Ft.lights,Ft.fog,{color:{value:new ce(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};xi.physical={uniforms:On([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new ce(0)},specularColor:{value:new ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const ra={r:0,b:0,g:0},Ls=new Si,j1=new Ve;function Q1(i,t,e,n,s,o,r){const a=new ce(0);let c=o===!0?0:1,l,d,u=null,h=0,f=null;function g(y){let w=y.isScene===!0?y.background:null;return w&&w.isTexture&&(w=(y.backgroundBlurriness>0?e:t).get(w)),w}function v(y){let w=!1;const T=g(y);T===null?m(a,c):T&&T.isColor&&(m(T,1),w=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,w){const T=g(w);T&&(T.isCubeTexture||T.mapping===qa)?(d===void 0&&(d=new x(new J(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:Bo(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(L,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Ls.copy(w.backgroundRotation),Ls.x*=-1,Ls.y*=-1,Ls.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ls.y*=-1,Ls.z*=-1),d.material.uniforms.envMap.value=T,d.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(j1.makeRotationFromEuler(Ls)),d.material.toneMapped=Oe.getTransfer(T.colorSpace)!==Qe,(u!==T||h!==T.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,u=T,h=T.version,f=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new x(new Pe(2,2),new bi({name:"BackgroundMaterial",uniforms:Bo(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:vs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(T.colorSpace)!==Qe,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||h!==T.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,h=T.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,w){y.getRGB(ra,Vp(i)),n.buffers.color.setClear(ra.r,ra.g,ra.b,w,r)}return{getClearColor:function(){return a},setClearColor:function(y,w=1){a.set(y),c=w,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:v,addToRenderList:p}}function tv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let o=s,r=!1;function a(_,E,U,O,k){let Z=!1;const F=u(O,U,E);o!==F&&(o=F,l(o.object)),Z=f(_,O,U,k),Z&&g(_,O,U,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,T(_,E,U,O),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function u(_,E,U){const O=U.wireframe===!0;let k=n[_.id];k===void 0&&(k={},n[_.id]=k);let Z=k[E.id];Z===void 0&&(Z={},k[E.id]=Z);let F=Z[O];return F===void 0&&(F=h(c()),Z[O]=F),F}function h(_){const E=[],U=[],O=[];for(let k=0;k<e;k++)E[k]=0,U[k]=0,O[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:U,attributeDivisors:O,object:_,attributes:{},index:null}}function f(_,E,U,O){const k=o.attributes,Z=E.attributes;let F=0;const Q=U.getAttributes();for(const Y in Q)if(Q[Y].location>=0){const St=k[Y];let Pt=Z[Y];if(Pt===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(Pt=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(Pt=_.instanceColor)),St===void 0||St.attribute!==Pt||Pt&&St.data!==Pt.data)return!0;F++}return o.attributesNum!==F||o.index!==O}function g(_,E,U,O){const k={},Z=E.attributes;let F=0;const Q=U.getAttributes();for(const Y in Q)if(Q[Y].location>=0){let St=Z[Y];St===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(St=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(St=_.instanceColor));const Pt={};Pt.attribute=St,St&&St.data&&(Pt.data=St.data),k[Y]=Pt,F++}o.attributes=k,o.attributesNum=F,o.index=O}function v(){const _=o.newAttributes;for(let E=0,U=_.length;E<U;E++)_[E]=0}function p(_){m(_,0)}function m(_,E){const U=o.newAttributes,O=o.enabledAttributes,k=o.attributeDivisors;U[_]=1,O[_]===0&&(i.enableVertexAttribArray(_),O[_]=1),k[_]!==E&&(i.vertexAttribDivisor(_,E),k[_]=E)}function y(){const _=o.newAttributes,E=o.enabledAttributes;for(let U=0,O=E.length;U<O;U++)E[U]!==_[U]&&(i.disableVertexAttribArray(U),E[U]=0)}function w(_,E,U,O,k,Z,F){F===!0?i.vertexAttribIPointer(_,E,U,k,Z):i.vertexAttribPointer(_,E,U,O,k,Z)}function T(_,E,U,O){v();const k=O.attributes,Z=U.getAttributes(),F=E.defaultAttributeValues;for(const Q in Z){const Y=Z[Q];if(Y.location>=0){let ht=k[Q];if(ht===void 0&&(Q==="instanceMatrix"&&_.instanceMatrix&&(ht=_.instanceMatrix),Q==="instanceColor"&&_.instanceColor&&(ht=_.instanceColor)),ht!==void 0){const St=ht.normalized,Pt=ht.itemSize,$t=t.get(ht);if($t===void 0)continue;const ne=$t.buffer,nt=$t.type,xt=$t.bytesPerElement,Lt=nt===i.INT||nt===i.UNSIGNED_INT||ht.gpuType===hd;if(ht.isInterleavedBufferAttribute){const Ot=ht.data,re=Ot.stride,Yt=ht.offset;if(Ot.isInstancedInterleavedBuffer){for(let fe=0;fe<Y.locationSize;fe++)m(Y.location+fe,Ot.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Ot.meshPerAttribute*Ot.count)}else for(let fe=0;fe<Y.locationSize;fe++)p(Y.location+fe);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let fe=0;fe<Y.locationSize;fe++)w(Y.location+fe,Pt/Y.locationSize,nt,St,re*xt,(Yt+Pt/Y.locationSize*fe)*xt,Lt)}else{if(ht.isInstancedBufferAttribute){for(let Ot=0;Ot<Y.locationSize;Ot++)m(Y.location+Ot,ht.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ot=0;Ot<Y.locationSize;Ot++)p(Y.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Ot=0;Ot<Y.locationSize;Ot++)w(Y.location+Ot,Pt/Y.locationSize,nt,St,Pt*xt,Pt/Y.locationSize*Ot*xt,Lt)}}else if(F!==void 0){const St=F[Q];if(St!==void 0)switch(St.length){case 2:i.vertexAttrib2fv(Y.location,St);break;case 3:i.vertexAttrib3fv(Y.location,St);break;case 4:i.vertexAttrib4fv(Y.location,St);break;default:i.vertexAttrib1fv(Y.location,St)}}}}y()}function L(){B();for(const _ in n){const E=n[_];for(const U in E){const O=E[U];for(const k in O)d(O[k].object),delete O[k];delete E[U]}delete n[_]}}function I(_){if(n[_.id]===void 0)return;const E=n[_.id];for(const U in E){const O=E[U];for(const k in O)d(O[k].object),delete O[k];delete E[U]}delete n[_.id]}function P(_){for(const E in n){const U=n[E];if(U[_.id]===void 0)continue;const O=U[_.id];for(const k in O)d(O[k].object),delete O[k];delete U[_.id]}}function B(){tt(),r=!0,o!==s&&(o=s,l(o.object))}function tt(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:tt,dispose:L,releaseStatesOfGeometry:I,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function ev(i,t,e){let n;function s(l){n=l}function o(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function r(l,d,u){u!==0&&(i.drawArraysInstanced(n,l,d,u),e.update(d,n,u))}function a(l,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,u);let f=0;for(let g=0;g<u;g++)f+=d[g];e.update(f,n,1)}function c(l,d,u,h){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],d[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,h,0,u);let g=0;for(let v=0;v<u;v++)g+=d[v];for(let v=0;v<h.length;v++)e.update(g,n,h[v])}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function nv(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(P){return!(P!==mi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const B=P===ko&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Xi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==zi&&!B)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const u=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(h===!0){const P=t.get("EXT_clip_control");P.clipControlEXT(P.LOWER_LEFT_EXT,P.ZERO_TO_ONE_EXT)}const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:T,vertexTextures:L,maxSamples:I}}function iv(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new hs,a=new ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const f=u.length!==0||h||n!==0||s;return s=h,n=u.length,f},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,h){e=d(u,h,0)},this.setState=function(u,h,f){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||o&&!p)o?d(null):l();else{const y=o?0:n,w=y*4;let T=m.clippingState||null;c.value=T,T=d(g,h,w,f);for(let L=0;L!==w;++L)T[L]=e[L];m.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,h,f,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const m=f+v*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,T=f;w!==v;++w,T+=4)r.copy(u[w]).applyMatrix4(y,a),r.normal.toArray(p,T),p[T+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function sv(i){let t=new WeakMap;function e(r,a){return a===Rl?r.mapping=Do:a===Cl&&(r.mapping=Uo),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Rl||a===Cl)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new mg(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class Yp extends Wp{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Eo=4,ff=[.125,.215,.35,.446,.526,.582],ks=20,jc=new Yp,pf=new ce;let Qc=null,tl=0,el=0,nl=!1;const Os=(1+Math.sqrt(5))/2,vo=1/Os,mf=[new D(-Os,vo,0),new D(Os,vo,0),new D(-vo,0,Os),new D(vo,0,Os),new D(0,Os,-vo),new D(0,Os,vo),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class gf{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Qc=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Qc,tl,el),this._renderer.xr.enabled=nl,t.scissorTest=!1,aa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Do||t.mapping===Uo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Qc=this._renderer.getRenderTarget(),tl=this._renderer.getActiveCubeFace(),el=this._renderer.getActiveMipmapLevel(),nl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:ko,format:mi,colorSpace:ws,depthBuffer:!1},s=_f(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_f(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=ov(o)),this._blurMaterial=rv(o,t,e)}return s}_compileMaterial(t){const e=new x(this._lodPlanes[0],t);this._renderer.compile(e,jc)}_sceneToCubeUV(t,e,n,s){const a=new Bn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,h=d.toneMapping;d.getClearColor(pf),d.toneMapping=ms,d.autoClear=!1;const f=new He({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),g=new x(new J,f);let v=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,v=!0):(f.color.copy(pf),v=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):y===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const w=this._cubeSize;aa(s,y*w,m>2?w:0,w,w),d.setRenderTarget(s),v&&d.render(g,a),d.render(t,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=h,d.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Do||t.mapping===Uo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xf()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vf());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new x(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;aa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,jc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=mf[(s-o-1)%mf.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new x(this._lodPlanes[s],l),h=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*ks-1),v=o/g,p=isFinite(o)?1+Math.floor(d*v):ks;p>ks&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${ks}`);const m=[];let y=0;for(let P=0;P<ks;++P){const B=P/v,tt=Math.exp(-B*B/2);m.push(tt),P===0?y+=tt:P<p&&(y+=2*tt)}for(let P=0;P<m.length;P++)m[P]=m[P]/y;h.envMap.value=t.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=r==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:w}=this;h.dTheta.value=g,h.mipInt.value=w-n;const T=this._sizeLods[s],L=3*T*(s>w-Eo?s-w+Eo:0),I=4*(this._cubeSize-T);aa(e,L,I,3*T,2*T),c.setRenderTarget(e),c.render(u,jc)}}function ov(i){const t=[],e=[],n=[];let s=i;const o=i-Eo+1+ff.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-Eo?c=ff[r-i+Eo-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),d=-l,u=1+l,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,g=6,v=3,p=2,m=1,y=new Float32Array(v*g*f),w=new Float32Array(p*g*f),T=new Float32Array(m*g*f);for(let I=0;I<f;I++){const P=I%3*2/3-1,B=I>2?0:-1,tt=[P,B,0,P+2/3,B,0,P+2/3,B+1,0,P,B,0,P+2/3,B+1,0,P,B+1,0];y.set(tt,v*g*I),w.set(h,p*g*I);const _=[I,I,I,I,I,I];T.set(_,m*g*I)}const L=new Sn;L.setAttribute("position",new oi(y,v)),L.setAttribute("uv",new oi(w,p)),L.setAttribute("faceIndex",new oi(T,m)),t.push(L),s>Eo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function _f(i,t,e){const n=new xs(i,t,e);return n.texture.mapping=qa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function aa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function rv(i,t,e){const n=new Float32Array(ks),s=new D(0,1,0);return new bi({name:"SphericalGaussianBlur",defines:{n:ks,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Md(),fragmentShader:`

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
		`,blending:ps,depthTest:!1,depthWrite:!1})}function vf(){return new bi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Md(),fragmentShader:`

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
		`,blending:ps,depthTest:!1,depthWrite:!1})}function xf(){return new bi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Md(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ps,depthTest:!1,depthWrite:!1})}function Md(){return`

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
	`}function av(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Rl||c===Cl,d=c===Do||c===Uo;if(l||d){let u=t.get(a);const h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new gf(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new gf(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function cv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ta("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function lv(i,t,e,n){const s={},o=new WeakMap;function r(u){const h=u.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);for(const g in h.morphAttributes){const v=h.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)t.remove(v[p])}h.removeEventListener("dispose",r),delete s[h.id];const f=o.get(h);f&&(t.remove(f),o.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return s[h.id]===!0||(h.addEventListener("dispose",r),s[h.id]=!0,e.memory.geometries++),h}function c(u){const h=u.attributes;for(const g in h)t.update(h[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const v=f[g];for(let p=0,m=v.length;p<m;p++)t.update(v[p],i.ARRAY_BUFFER)}}function l(u){const h=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let w=0,T=y.length;w<T;w+=3){const L=y[w+0],I=y[w+1],P=y[w+2];h.push(L,I,I,P,P,L)}}else if(g!==void 0){const y=g.array;v=g.version;for(let w=0,T=y.length/3-1;w<T;w+=3){const L=w+0,I=w+1,P=w+2;h.push(L,I,I,P,P,L)}}else return;const p=new(Np(h)?Hp:kp)(h,1);p.version=v;const m=o.get(u);m&&t.remove(m),o.set(u,p)}function d(u){const h=o.get(u);if(h){const f=u.index;f!==null&&h.version<f.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:d}}function dv(i,t,e){let n;function s(h){n=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function c(h,f){i.drawElements(n,f,o,h*r),e.update(f,n,1)}function l(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,o,h*r,g),e.update(f,n,g))}function d(h,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,h,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function u(h,f,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<h.length;m++)l(h[m]/r,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,h,0,v,0,g);let m=0;for(let y=0;y<g;y++)m+=f[y];for(let y=0;y<v.length;y++)e.update(m,n,v[y])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function hv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function uv(i,t,e){const n=new WeakMap,s=new Be;function o(r,a,c){const l=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(a);if(h===void 0||h.count!==u){let tt=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",tt)};h!==void 0&&h.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let w=0;f===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let T=a.attributes.position.count*w,L=1;T>t.maxTextureSize&&(L=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const I=new Float32Array(T*L*4*u),P=new Op(I,T,L,u);P.type=zi,P.needsUpdate=!0;const B=w*4;for(let _=0;_<u;_++){const E=p[_],U=m[_],O=y[_],k=T*L*4*_;for(let Z=0;Z<E.count;Z++){const F=Z*B;f===!0&&(s.fromBufferAttribute(E,Z),I[k+F+0]=s.x,I[k+F+1]=s.y,I[k+F+2]=s.z,I[k+F+3]=0),g===!0&&(s.fromBufferAttribute(U,Z),I[k+F+4]=s.x,I[k+F+5]=s.y,I[k+F+6]=s.z,I[k+F+7]=0),v===!0&&(s.fromBufferAttribute(O,Z),I[k+F+8]=s.x,I[k+F+9]=s.y,I[k+F+10]=s.z,I[k+F+11]=O.itemSize===4?s.w:1)}}h={count:u,texture:P,size:new kt(T,L)},n.set(a,h),a.addEventListener("dispose",tt)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:o}}function fv(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,d=c.geometry,u=t.get(c,d);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return u}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class $p extends Pn{constructor(t,e,n,s,o,r,a,c,l,d=Ao){if(d!==Ao&&d!==Fo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Ao&&(n=Gs),n===void 0&&d===Fo&&(n=No),super(null,s,o,r,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:si,this.minFilter=c!==void 0?c:si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Kp=new Pn,yf=new $p(1,1),Zp=new Op,Jp=new Qm,jp=new Xp,wf=[],Mf=[],Sf=new Float32Array(16),bf=new Float32Array(9),Ef=new Float32Array(4);function Vo(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=wf[s];if(o===void 0&&(o=new Float32Array(s),wf[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function pn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $a(i,t){let e=Mf[t];e===void 0&&(e=new Int32Array(t),Mf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function pv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function mv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2fv(this.addr,t),pn(e,t)}}function gv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;i.uniform3fv(this.addr,t),pn(e,t)}}function _v(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4fv(this.addr,t),pn(e,t)}}function vv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;Ef.set(n),i.uniformMatrix2fv(this.addr,!1,Ef),pn(e,n)}}function xv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;bf.set(n),i.uniformMatrix3fv(this.addr,!1,bf),pn(e,n)}}function yv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;Sf.set(n),i.uniformMatrix4fv(this.addr,!1,Sf),pn(e,n)}}function wv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Mv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2iv(this.addr,t),pn(e,t)}}function Sv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3iv(this.addr,t),pn(e,t)}}function bv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4iv(this.addr,t),pn(e,t)}}function Ev(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Tv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2uiv(this.addr,t),pn(e,t)}}function Av(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3uiv(this.addr,t),pn(e,t)}}function Rv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4uiv(this.addr,t),pn(e,t)}}function Cv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(yf.compareFunction=Up,o=yf):o=Kp,e.setTexture2D(t||o,s)}function Pv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Jp,s)}function Iv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||jp,s)}function Lv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Zp,s)}function Dv(i){switch(i){case 5126:return pv;case 35664:return mv;case 35665:return gv;case 35666:return _v;case 35674:return vv;case 35675:return xv;case 35676:return yv;case 5124:case 35670:return wv;case 35667:case 35671:return Mv;case 35668:case 35672:return Sv;case 35669:case 35673:return bv;case 5125:return Ev;case 36294:return Tv;case 36295:return Av;case 36296:return Rv;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Iv;case 36289:case 36303:case 36311:case 36292:return Lv}}function Uv(i,t){i.uniform1fv(this.addr,t)}function Nv(i,t){const e=Vo(t,this.size,2);i.uniform2fv(this.addr,e)}function Fv(i,t){const e=Vo(t,this.size,3);i.uniform3fv(this.addr,e)}function Ov(i,t){const e=Vo(t,this.size,4);i.uniform4fv(this.addr,e)}function Bv(i,t){const e=Vo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function zv(i,t){const e=Vo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function kv(i,t){const e=Vo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hv(i,t){i.uniform1iv(this.addr,t)}function Vv(i,t){i.uniform2iv(this.addr,t)}function Gv(i,t){i.uniform3iv(this.addr,t)}function Wv(i,t){i.uniform4iv(this.addr,t)}function Xv(i,t){i.uniform1uiv(this.addr,t)}function qv(i,t){i.uniform2uiv(this.addr,t)}function Yv(i,t){i.uniform3uiv(this.addr,t)}function $v(i,t){i.uniform4uiv(this.addr,t)}function Kv(i,t,e){const n=this.cache,s=t.length,o=$a(e,s);fn(n,o)||(i.uniform1iv(this.addr,o),pn(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Kp,o[r])}function Zv(i,t,e){const n=this.cache,s=t.length,o=$a(e,s);fn(n,o)||(i.uniform1iv(this.addr,o),pn(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||Jp,o[r])}function Jv(i,t,e){const n=this.cache,s=t.length,o=$a(e,s);fn(n,o)||(i.uniform1iv(this.addr,o),pn(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||jp,o[r])}function jv(i,t,e){const n=this.cache,s=t.length,o=$a(e,s);fn(n,o)||(i.uniform1iv(this.addr,o),pn(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||Zp,o[r])}function Qv(i){switch(i){case 5126:return Uv;case 35664:return Nv;case 35665:return Fv;case 35666:return Ov;case 35674:return Bv;case 35675:return zv;case 35676:return kv;case 5124:case 35670:return Hv;case 35667:case 35671:return Vv;case 35668:case 35672:return Gv;case 35669:case 35673:return Wv;case 5125:return Xv;case 36294:return qv;case 36295:return Yv;case 36296:return $v;case 35678:case 36198:case 36298:case 36306:case 35682:return Kv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return jv}}class t2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dv(e.type)}}class e2{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qv(e.type)}}class n2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const il=/(\w+)(\])?(\[|\.)?/g;function Tf(i,t){i.seq.push(t),i.map[t.id]=t}function i2(i,t,e){const n=i.name,s=n.length;for(il.lastIndex=0;;){const o=il.exec(n),r=il.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Tf(e,l===void 0?new t2(a,i,t):new e2(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new n2(a),Tf(e,u)),e=u}}}class Aa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);i2(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Af(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const s2=37297;let o2=0;function r2(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}function a2(i){const t=Oe.getPrimaries(Oe.workingColorSpace),e=Oe.getPrimaries(i);let n;switch(t===e?n="":t===Oa&&e===Fa?n="LinearDisplayP3ToLinearSRGB":t===Fa&&e===Oa&&(n="LinearSRGBToLinearDisplayP3"),i){case ws:case Ya:return[n,"LinearTransferOETF"];case Se:case vd:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Rf(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+r2(i.getShaderSource(t),r)}else return s}function c2(i,t){const e=a2(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function l2(i,t){let e;switch(t){case am:e="Linear";break;case cm:e="Reinhard";break;case lm:e="Cineon";break;case wp:e="ACESFilmic";break;case hm:e="AgX";break;case um:e="Neutral";break;case dm:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ca=new D;function d2(){Oe.getLuminanceCoefficients(ca);const i=ca.x.toFixed(4),t=ca.y.toFixed(4),e=ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(mr).join(`
`)}function u2(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function f2(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function mr(i){return i!==""}function Cf(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Pf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const p2=/^[ \t]*#include +<([\w\d./]+)>/gm;function od(i){return i.replace(p2,g2)}const m2=new Map;function g2(i,t){let e=xe[t];if(e===void 0){const n=m2.get(t);if(n!==void 0)e=xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return od(e)}const _2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(i){return i.replace(_2,v2)}function v2(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Lf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function x2(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===vp?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===xp?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Bi&&(t="SHADOWMAP_TYPE_VSM"),t}function y2(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Do:case Uo:t="ENVMAP_TYPE_CUBE";break;case qa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function w2(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Uo:t="ENVMAP_MODE_REFRACTION";break}return t}function M2(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case yp:t="ENVMAP_BLENDING_MULTIPLY";break;case om:t="ENVMAP_BLENDING_MIX";break;case rm:t="ENVMAP_BLENDING_ADD";break}return t}function S2(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function b2(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=x2(e),l=y2(e),d=w2(e),u=M2(e),h=S2(e),f=h2(e),g=u2(o),v=s.createProgram();let p,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(mr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(mr).join(`
`),m.length>0&&(m+=`
`)):(p=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(mr).join(`
`),m=[Lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ms?"#define TONE_MAPPING":"",e.toneMapping!==ms?xe.tonemapping_pars_fragment:"",e.toneMapping!==ms?l2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,c2("linearToOutputTexel",e.outputColorSpace),d2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(mr).join(`
`)),r=od(r),r=Cf(r,e),r=Pf(r,e),a=od(a),a=Cf(a,e),a=Pf(a,e),r=If(r),a=If(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Yu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const w=y+p+r,T=y+m+a,L=Af(s,s.VERTEX_SHADER,w),I=Af(s,s.FRAGMENT_SHADER,T);s.attachShader(v,L),s.attachShader(v,I),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(E){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(L).trim(),k=s.getShaderInfoLog(I).trim();let Z=!0,F=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,L,I);else{const Q=Rf(s,L,"vertex"),Y=Rf(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+Q+`
`+Y)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(O===""||k==="")&&(F=!1);F&&(E.diagnostics={runnable:Z,programLog:U,vertexShader:{log:O,prefix:p},fragmentShader:{log:k,prefix:m}})}s.deleteShader(L),s.deleteShader(I),B=new Aa(s,v),tt=f2(s,v)}let B;this.getUniforms=function(){return B===void 0&&P(this),B};let tt;this.getAttributes=function(){return tt===void 0&&P(this),tt};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,s2)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=o2++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=I,this}let E2=0;class T2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new A2(t),e.set(t,n)),n}}class A2{constructor(t){this.id=E2++,this.code=t,this.usedTimes=0}}function R2(i,t,e,n,s,o,r){const a=new Bp,c=new T2,l=new Set,d=[],u=s.logarithmicDepthBuffer,h=s.reverseDepthBuffer,f=s.vertexTextures;let g=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,E,U,O,k){const Z=O.fog,F=k.geometry,Q=_.isMeshStandardMaterial?O.environment:null,Y=(_.isMeshStandardMaterial?e:t).get(_.envMap||Q),ht=Y&&Y.mapping===qa?Y.image.height:null,St=v[_.type];_.precision!==null&&(g=s.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));const Pt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,$t=Pt!==void 0?Pt.length:0;let ne=0;F.morphAttributes.position!==void 0&&(ne=1),F.morphAttributes.normal!==void 0&&(ne=2),F.morphAttributes.color!==void 0&&(ne=3);let nt,xt,Lt,Ot;if(St){const ue=xi[St];nt=ue.vertexShader,xt=ue.fragmentShader}else nt=_.vertexShader,xt=_.fragmentShader,c.update(_),Lt=c.getVertexShaderID(_),Ot=c.getFragmentShaderID(_);const re=i.getRenderTarget(),Yt=k.isInstancedMesh===!0,fe=k.isBatchedMesh===!0,_e=!!_.map,he=!!_.matcap,A=!!Y,pt=!!_.aoMap,it=!!_.lightMap,ot=!!_.bumpMap,lt=!!_.normalMap,bt=!!_.displacementMap,Ct=!!_.emissiveMap,C=!!_.metalnessMap,S=!!_.roughnessMap,N=_.anisotropy>0,rt=_.clearcoat>0,mt=_.dispersion>0,ct=_.iridescence>0,zt=_.sheen>0,It=_.transmission>0,at=N&&!!_.anisotropyMap,de=rt&&!!_.clearcoatMap,Mt=rt&&!!_.clearcoatNormalMap,dt=rt&&!!_.clearcoatRoughnessMap,st=ct&&!!_.iridescenceMap,yt=ct&&!!_.iridescenceThicknessMap,gt=zt&&!!_.sheenColorMap,Wt=zt&&!!_.sheenRoughnessMap,Ut=!!_.specularMap,ae=!!_.specularColorMap,H=!!_.specularIntensityMap,Et=It&&!!_.transmissionMap,G=It&&!!_.thicknessMap,et=!!_.gradientMap,_t=!!_.alphaMap,K=_.alphaTest>0,vt=!!_.alphaHash,Gt=!!_.extensions;let se=ms;_.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(se=i.toneMapping);const Jt={shaderID:St,shaderType:_.type,shaderName:_.name,vertexShader:nt,fragmentShader:xt,defines:_.defines,customVertexShaderID:Lt,customFragmentShaderID:Ot,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:fe,batchingColor:fe&&k._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&k.instanceColor!==null,instancingMorph:Yt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:ws,alphaToCoverage:!!_.alphaToCoverage,map:_e,matcap:he,envMap:A,envMapMode:A&&Y.mapping,envMapCubeUVHeight:ht,aoMap:pt,lightMap:it,bumpMap:ot,normalMap:lt,displacementMap:f&&bt,emissiveMap:Ct,normalMapObjectSpace:lt&&_.normalMapType===ym,normalMapTangentSpace:lt&&_.normalMapType===Dp,metalnessMap:C,roughnessMap:S,anisotropy:N,anisotropyMap:at,clearcoat:rt,clearcoatMap:de,clearcoatNormalMap:Mt,clearcoatRoughnessMap:dt,dispersion:mt,iridescence:ct,iridescenceMap:st,iridescenceThicknessMap:yt,sheen:zt,sheenColorMap:gt,sheenRoughnessMap:Wt,specularMap:Ut,specularColorMap:ae,specularIntensityMap:H,transmission:It,transmissionMap:Et,thicknessMap:G,gradientMap:et,opaque:_.transparent===!1&&_.blending===To&&_.alphaToCoverage===!1,alphaMap:_t,alphaTest:K,alphaHash:vt,combine:_.combine,mapUv:_e&&p(_.map.channel),aoMapUv:pt&&p(_.aoMap.channel),lightMapUv:it&&p(_.lightMap.channel),bumpMapUv:ot&&p(_.bumpMap.channel),normalMapUv:lt&&p(_.normalMap.channel),displacementMapUv:bt&&p(_.displacementMap.channel),emissiveMapUv:Ct&&p(_.emissiveMap.channel),metalnessMapUv:C&&p(_.metalnessMap.channel),roughnessMapUv:S&&p(_.roughnessMap.channel),anisotropyMapUv:at&&p(_.anisotropyMap.channel),clearcoatMapUv:de&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:Mt&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:yt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&p(_.sheenRoughnessMap.channel),specularMapUv:Ut&&p(_.specularMap.channel),specularColorMapUv:ae&&p(_.specularColorMap.channel),specularIntensityMapUv:H&&p(_.specularIntensityMap.channel),transmissionMapUv:Et&&p(_.transmissionMap.channel),thicknessMapUv:G&&p(_.thicknessMap.channel),alphaMapUv:_t&&p(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(lt||N),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!F.attributes.uv&&(_e||_t),fog:!!Z,useFog:_.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:h,skinning:k.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:$t,morphTextureStride:ne,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:_e&&_.map.isVideoTexture===!0&&Oe.getTransfer(_.map.colorSpace)===Qe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===nn,flipSided:_.side===kn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Gt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&_.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function y(_){const E=[];if(_.shaderID?E.push(_.shaderID):(E.push(_.customVertexShaderID),E.push(_.customFragmentShaderID)),_.defines!==void 0)for(const U in _.defines)E.push(U),E.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(w(E,_),T(E,_),E.push(i.outputColorSpace)),E.push(_.customProgramCacheKey),E.join()}function w(_,E){_.push(E.precision),_.push(E.outputColorSpace),_.push(E.envMapMode),_.push(E.envMapCubeUVHeight),_.push(E.mapUv),_.push(E.alphaMapUv),_.push(E.lightMapUv),_.push(E.aoMapUv),_.push(E.bumpMapUv),_.push(E.normalMapUv),_.push(E.displacementMapUv),_.push(E.emissiveMapUv),_.push(E.metalnessMapUv),_.push(E.roughnessMapUv),_.push(E.anisotropyMapUv),_.push(E.clearcoatMapUv),_.push(E.clearcoatNormalMapUv),_.push(E.clearcoatRoughnessMapUv),_.push(E.iridescenceMapUv),_.push(E.iridescenceThicknessMapUv),_.push(E.sheenColorMapUv),_.push(E.sheenRoughnessMapUv),_.push(E.specularMapUv),_.push(E.specularColorMapUv),_.push(E.specularIntensityMapUv),_.push(E.transmissionMapUv),_.push(E.thicknessMapUv),_.push(E.combine),_.push(E.fogExp2),_.push(E.sizeAttenuation),_.push(E.morphTargetsCount),_.push(E.morphAttributeCount),_.push(E.numDirLights),_.push(E.numPointLights),_.push(E.numSpotLights),_.push(E.numSpotLightMaps),_.push(E.numHemiLights),_.push(E.numRectAreaLights),_.push(E.numDirLightShadows),_.push(E.numPointLightShadows),_.push(E.numSpotLightShadows),_.push(E.numSpotLightShadowsWithMaps),_.push(E.numLightProbes),_.push(E.shadowMapType),_.push(E.toneMapping),_.push(E.numClippingPlanes),_.push(E.numClipIntersection),_.push(E.depthPacking)}function T(_,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.alphaToCoverage&&a.enable(20),_.push(a.mask)}function L(_){const E=v[_.type];let U;if(E){const O=xi[E];U=Gp.clone(O.uniforms)}else U=_.uniforms;return U}function I(_,E){let U;for(let O=0,k=d.length;O<k;O++){const Z=d[O];if(Z.cacheKey===E){U=Z,++U.usedTimes;break}}return U===void 0&&(U=new b2(i,E,_,o),d.push(U)),U}function P(_){if(--_.usedTimes===0){const E=d.indexOf(_);d[E]=d[d.length-1],d.pop(),_.destroy()}}function B(_){c.remove(_)}function tt(){c.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:L,acquireProgram:I,releaseProgram:P,releaseShaderCache:B,programs:d,dispose:tt}}function C2(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function P2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Df(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Uf(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,h,f,g,v,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:h,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=h,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),t++,m}function a(u,h,f,g,v,p){const m=r(u,h,f,g,v,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(u,h,f,g,v,p){const m=r(u,h,f,g,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,h){e.length>1&&e.sort(u||P2),n.length>1&&n.sort(h||Df),s.length>1&&s.sort(h||Df)}function d(){for(let u=t,h=i.length;u<h;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:d,sort:l}}function I2(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Uf,i.set(n,[r])):s>=o.length?(r=new Uf,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function L2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new ce};break;case"SpotLight":e={position:new D,direction:new D,color:new ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ce,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ce,groundColor:new ce};break;case"RectAreaLight":e={color:new ce,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function D2(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let U2=0;function N2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function F2(i){const t=new L2,e=D2(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,o=new Ve,r=new Ve;function a(l){let d=0,u=0,h=0;for(let tt=0;tt<9;tt++)n.probe[tt].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,y=0,w=0,T=0,L=0,I=0,P=0;l.sort(N2);for(let tt=0,_=l.length;tt<_;tt++){const E=l[tt],U=E.color,O=E.intensity,k=E.distance,Z=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)d+=U.r*O,u+=U.g*O,h+=U.b*O;else if(E.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(E.sh.coefficients[F],O);P++}else if(E.isDirectionalLight){const F=t.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const Q=E.shadow,Y=e.get(E);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=E.shadow.matrix,y++}n.directional[f]=F,f++}else if(E.isSpotLight){const F=t.get(E);F.position.setFromMatrixPosition(E.matrixWorld),F.color.copy(U).multiplyScalar(O),F.distance=k,F.coneCos=Math.cos(E.angle),F.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),F.decay=E.decay,n.spot[v]=F;const Q=E.shadow;if(E.map&&(n.spotLightMap[L]=E.map,L++,Q.updateMatrices(E),E.castShadow&&I++),n.spotLightMatrix[v]=Q.matrix,E.castShadow){const Y=e.get(E);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=Z,T++}v++}else if(E.isRectAreaLight){const F=t.get(E);F.color.copy(U).multiplyScalar(O),F.halfWidth.set(E.width*.5,0,0),F.halfHeight.set(0,E.height*.5,0),n.rectArea[p]=F,p++}else if(E.isPointLight){const F=t.get(E);if(F.color.copy(E.color).multiplyScalar(E.intensity),F.distance=E.distance,F.decay=E.decay,E.castShadow){const Q=E.shadow,Y=e.get(E);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,Y.shadowCameraNear=Q.camera.near,Y.shadowCameraFar=Q.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=E.shadow.matrix,w++}n.point[g]=F,g++}else if(E.isHemisphereLight){const F=t.get(E);F.skyColor.copy(E.color).multiplyScalar(O),F.groundColor.copy(E.groundColor).multiplyScalar(O),n.hemi[m]=F,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ft.LTC_FLOAT_1,n.rectAreaLTC2=Ft.LTC_FLOAT_2):(n.rectAreaLTC1=Ft.LTC_HALF_1,n.rectAreaLTC2=Ft.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const B=n.hash;(B.directionalLength!==f||B.pointLength!==g||B.spotLength!==v||B.rectAreaLength!==p||B.hemiLength!==m||B.numDirectionalShadows!==y||B.numPointShadows!==w||B.numSpotShadows!==T||B.numSpotMaps!==L||B.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=T+L-I,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=P,B.directionalLength=f,B.pointLength=g,B.spotLength=v,B.rectAreaLength=p,B.hemiLength=m,B.numDirectionalShadows=y,B.numPointShadows=w,B.numSpotShadows=T,B.numSpotMaps=L,B.numLightProbes=P,n.version=U2++)}function c(l,d){let u=0,h=0,f=0,g=0,v=0;const p=d.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){const w=l[m];if(w.isDirectionalLight){const T=n.directional[u];T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),u++}else if(w.isSpotLight){const T=n.spot[f];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),f++}else if(w.isRectAreaLight){const T=n.rectArea[g];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(p),r.identity(),o.copy(w.matrixWorld),o.premultiply(p),r.extractRotation(o),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),g++}else if(w.isPointLight){const T=n.point[h];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(p),h++}else if(w.isHemisphereLight){const T=n.hemi[v];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:n}}function Nf(i){const t=new F2(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function o(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function O2(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Nf(i),t.set(s,[a])):o>=r.length?(a=new Nf(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class B2 extends Ho{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class z2 extends Ho{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const k2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H2=`uniform sampler2D shadow_pass;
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
}`;function V2(i,t,e){let n=new wd;const s=new kt,o=new kt,r=new Be,a=new B2({depthPacking:xm}),c=new z2,l={},d=e.maxTextureSize,u={[vs]:kn,[kn]:vs,[nn]:nn},h=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:k2,fragmentShader:H2}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new Sn;g.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new x(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vp;let m=this.type;this.render=function(I,P,B){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||I.length===0)return;const tt=i.getRenderTarget(),_=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ps),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const O=m!==Bi&&this.type===Bi,k=m===Bi&&this.type!==Bi;for(let Z=0,F=I.length;Z<F;Z++){const Q=I[Z],Y=Q.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const ht=Y.getFrameExtents();if(s.multiply(ht),o.copy(Y.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/ht.x),s.x=o.x*ht.x,Y.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/ht.y),s.y=o.y*ht.y,Y.mapSize.y=o.y)),Y.map===null||O===!0||k===!0){const Pt=this.type!==Bi?{minFilter:si,magFilter:si}:{};Y.map!==null&&Y.map.dispose(),Y.map=new xs(s.x,s.y,Pt),Y.map.texture.name=Q.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();const St=Y.getViewportCount();for(let Pt=0;Pt<St;Pt++){const $t=Y.getViewport(Pt);r.set(o.x*$t.x,o.y*$t.y,o.x*$t.z,o.y*$t.w),U.viewport(r),Y.updateMatrices(Q,Pt),n=Y.getFrustum(),T(P,B,Y.camera,Q,this.type)}Y.isPointLightShadow!==!0&&this.type===Bi&&y(Y,B),Y.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(tt,_,E)};function y(I,P){const B=t.update(v);h.defines.VSM_SAMPLES!==I.blurSamples&&(h.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new xs(s.x,s.y)),h.uniforms.shadow_pass.value=I.map.texture,h.uniforms.resolution.value=I.mapSize,h.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(P,null,B,h,v,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(P,null,B,f,v,null)}function w(I,P,B,tt){let _=null;const E=B.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(E!==void 0)_=E;else if(_=B.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const U=_.uuid,O=P.uuid;let k=l[U];k===void 0&&(k={},l[U]=k);let Z=k[O];Z===void 0&&(Z=_.clone(),k[O]=Z,P.addEventListener("dispose",L)),_=Z}if(_.visible=P.visible,_.wireframe=P.wireframe,tt===Bi?_.side=P.shadowSide!==null?P.shadowSide:P.side:_.side=P.shadowSide!==null?P.shadowSide:u[P.side],_.alphaMap=P.alphaMap,_.alphaTest=P.alphaTest,_.map=P.map,_.clipShadows=P.clipShadows,_.clippingPlanes=P.clippingPlanes,_.clipIntersection=P.clipIntersection,_.displacementMap=P.displacementMap,_.displacementScale=P.displacementScale,_.displacementBias=P.displacementBias,_.wireframeLinewidth=P.wireframeLinewidth,_.linewidth=P.linewidth,B.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const U=i.properties.get(_);U.light=B}return _}function T(I,P,B,tt,_){if(I.visible===!1)return;if(I.layers.test(P.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&_===Bi)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,I.matrixWorld);const O=t.update(I),k=I.material;if(Array.isArray(k)){const Z=O.groups;for(let F=0,Q=Z.length;F<Q;F++){const Y=Z[F],ht=k[Y.materialIndex];if(ht&&ht.visible){const St=w(I,ht,tt,_);I.onBeforeShadow(i,I,P,B,O,St,Y),i.renderBufferDirect(B,null,O,St,I,Y),I.onAfterShadow(i,I,P,B,O,St,Y)}}}else if(k.visible){const Z=w(I,k,tt,_);I.onBeforeShadow(i,I,P,B,O,Z,null),i.renderBufferDirect(B,null,O,Z,I,null),I.onAfterShadow(i,I,P,B,O,Z,null)}}const U=I.children;for(let O=0,k=U.length;O<k;O++)T(U[O],P,B,tt,_)}function L(I){I.target.removeEventListener("dispose",L);for(const B in l){const tt=l[B],_=I.target.uuid;_ in tt&&(tt[_].dispose(),delete tt[_])}}}const G2={[wl]:Ml,[Sl]:Tl,[bl]:Al,[Lo]:El,[Ml]:wl,[Tl]:Sl,[Al]:bl,[El]:Lo};function W2(i){function t(){let H=!1;const Et=new Be;let G=null;const et=new Be(0,0,0,0);return{setMask:function(_t){G!==_t&&!H&&(i.colorMask(_t,_t,_t,_t),G=_t)},setLocked:function(_t){H=_t},setClear:function(_t,K,vt,Gt,se){se===!0&&(_t*=Gt,K*=Gt,vt*=Gt),Et.set(_t,K,vt,Gt),et.equals(Et)===!1&&(i.clearColor(_t,K,vt,Gt),et.copy(Et))},reset:function(){H=!1,G=null,et.set(-1,0,0,0)}}}function e(){let H=!1,Et=!1,G=null,et=null,_t=null;return{setReversed:function(K){Et=K},setTest:function(K){K?Lt(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(K){G!==K&&!H&&(i.depthMask(K),G=K)},setFunc:function(K){if(Et&&(K=G2[K]),et!==K){switch(K){case wl:i.depthFunc(i.NEVER);break;case Ml:i.depthFunc(i.ALWAYS);break;case Sl:i.depthFunc(i.LESS);break;case Lo:i.depthFunc(i.LEQUAL);break;case bl:i.depthFunc(i.EQUAL);break;case El:i.depthFunc(i.GEQUAL);break;case Tl:i.depthFunc(i.GREATER);break;case Al:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=K}},setLocked:function(K){H=K},setClear:function(K){_t!==K&&(i.clearDepth(K),_t=K)},reset:function(){H=!1,G=null,et=null,_t=null}}}function n(){let H=!1,Et=null,G=null,et=null,_t=null,K=null,vt=null,Gt=null,se=null;return{setTest:function(Jt){H||(Jt?Lt(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Jt){Et!==Jt&&!H&&(i.stencilMask(Jt),Et=Jt)},setFunc:function(Jt,ue,je){(G!==Jt||et!==ue||_t!==je)&&(i.stencilFunc(Jt,ue,je),G=Jt,et=ue,_t=je)},setOp:function(Jt,ue,je){(K!==Jt||vt!==ue||Gt!==je)&&(i.stencilOp(Jt,ue,je),K=Jt,vt=ue,Gt=je)},setLocked:function(Jt){H=Jt},setClear:function(Jt){se!==Jt&&(i.clearStencil(Jt),se=Jt)},reset:function(){H=!1,Et=null,G=null,et=null,_t=null,K=null,vt=null,Gt=null,se=null}}}const s=new t,o=new e,r=new n,a=new WeakMap,c=new WeakMap;let l={},d={},u=new WeakMap,h=[],f=null,g=!1,v=null,p=null,m=null,y=null,w=null,T=null,L=null,I=new ce(0,0,0),P=0,B=!1,tt=null,_=null,E=null,U=null,O=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,F=0;const Q=i.getParameter(i.VERSION);Q.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Z=F>=1):Q.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Z=F>=2);let Y=null,ht={};const St=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),$t=new Be().fromArray(St),ne=new Be().fromArray(Pt);function nt(H,Et,G,et){const _t=new Uint8Array(4),K=i.createTexture();i.bindTexture(H,K),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let vt=0;vt<G;vt++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Et,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(Et+vt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return K}const xt={};xt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),Lt(i.DEPTH_TEST),o.setFunc(Lo),it(!1),ot(Gu),Lt(i.CULL_FACE),A(ps);function Lt(H){l[H]!==!0&&(i.enable(H),l[H]=!0)}function Ot(H){l[H]!==!1&&(i.disable(H),l[H]=!1)}function re(H,Et){return d[H]!==Et?(i.bindFramebuffer(H,Et),d[H]=Et,H===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Et),H===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Et),!0):!1}function Yt(H,Et){let G=h,et=!1;if(H){G=u.get(Et),G===void 0&&(G=[],u.set(Et,G));const _t=H.textures;if(G.length!==_t.length||G[0]!==i.COLOR_ATTACHMENT0){for(let K=0,vt=_t.length;K<vt;K++)G[K]=i.COLOR_ATTACHMENT0+K;G.length=_t.length,et=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,et=!0);et&&i.drawBuffers(G)}function fe(H){return f!==H?(i.useProgram(H),f=H,!0):!1}const _e={[zs]:i.FUNC_ADD,[V0]:i.FUNC_SUBTRACT,[G0]:i.FUNC_REVERSE_SUBTRACT};_e[W0]=i.MIN,_e[X0]=i.MAX;const he={[q0]:i.ZERO,[Y0]:i.ONE,[$0]:i.SRC_COLOR,[xl]:i.SRC_ALPHA,[tm]:i.SRC_ALPHA_SATURATE,[j0]:i.DST_COLOR,[Z0]:i.DST_ALPHA,[K0]:i.ONE_MINUS_SRC_COLOR,[yl]:i.ONE_MINUS_SRC_ALPHA,[Q0]:i.ONE_MINUS_DST_COLOR,[J0]:i.ONE_MINUS_DST_ALPHA,[em]:i.CONSTANT_COLOR,[nm]:i.ONE_MINUS_CONSTANT_COLOR,[im]:i.CONSTANT_ALPHA,[sm]:i.ONE_MINUS_CONSTANT_ALPHA};function A(H,Et,G,et,_t,K,vt,Gt,se,Jt){if(H===ps){g===!0&&(Ot(i.BLEND),g=!1);return}if(g===!1&&(Lt(i.BLEND),g=!0),H!==H0){if(H!==v||Jt!==B){if((p!==zs||w!==zs)&&(i.blendEquation(i.FUNC_ADD),p=zs,w=zs),Jt)switch(H){case To:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Io:i.blendFunc(i.ONE,i.ONE);break;case Wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case To:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Io:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Wu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}m=null,y=null,T=null,L=null,I.set(0,0,0),P=0,v=H,B=Jt}return}_t=_t||Et,K=K||G,vt=vt||et,(Et!==p||_t!==w)&&(i.blendEquationSeparate(_e[Et],_e[_t]),p=Et,w=_t),(G!==m||et!==y||K!==T||vt!==L)&&(i.blendFuncSeparate(he[G],he[et],he[K],he[vt]),m=G,y=et,T=K,L=vt),(Gt.equals(I)===!1||se!==P)&&(i.blendColor(Gt.r,Gt.g,Gt.b,se),I.copy(Gt),P=se),v=H,B=!1}function pt(H,Et){H.side===nn?Ot(i.CULL_FACE):Lt(i.CULL_FACE);let G=H.side===kn;Et&&(G=!G),it(G),H.blending===To&&H.transparent===!1?A(ps):A(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);const et=H.stencilWrite;r.setTest(et),et&&(r.setMask(H.stencilWriteMask),r.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),r.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),bt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?Lt(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(H){tt!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),tt=H)}function ot(H){H!==z0?(Lt(i.CULL_FACE),H!==_&&(H===Gu?i.cullFace(i.BACK):H===k0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),_=H}function lt(H){H!==E&&(Z&&i.lineWidth(H),E=H)}function bt(H,Et,G){H?(Lt(i.POLYGON_OFFSET_FILL),(U!==Et||O!==G)&&(i.polygonOffset(Et,G),U=Et,O=G)):Ot(i.POLYGON_OFFSET_FILL)}function Ct(H){H?Lt(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function C(H){H===void 0&&(H=i.TEXTURE0+k-1),Y!==H&&(i.activeTexture(H),Y=H)}function S(H,Et,G){G===void 0&&(Y===null?G=i.TEXTURE0+k-1:G=Y);let et=ht[G];et===void 0&&(et={type:void 0,texture:void 0},ht[G]=et),(et.type!==H||et.texture!==Et)&&(Y!==G&&(i.activeTexture(G),Y=G),i.bindTexture(H,Et||xt[H]),et.type=H,et.texture=Et)}function N(){const H=ht[Y];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function mt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ct(){try{i.texSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function zt(){try{i.texSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function It(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function at(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function de(){try{i.texStorage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Mt(){try{i.texStorage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function dt(){try{i.texImage2D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function st(){try{i.texImage3D.apply(i,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function yt(H){$t.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),$t.copy(H))}function gt(H){ne.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),ne.copy(H))}function Wt(H,Et){let G=c.get(Et);G===void 0&&(G=new WeakMap,c.set(Et,G));let et=G.get(H);et===void 0&&(et=i.getUniformBlockIndex(Et,H.name),G.set(H,et))}function Ut(H,Et){const et=c.get(Et).get(H);a.get(Et)!==et&&(i.uniformBlockBinding(Et,et,H.__bindingPointIndex),a.set(Et,et))}function ae(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},Y=null,ht={},d={},u=new WeakMap,h=[],f=null,g=!1,v=null,p=null,m=null,y=null,w=null,T=null,L=null,I=new ce(0,0,0),P=0,B=!1,tt=null,_=null,E=null,U=null,O=null,$t.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:Lt,disable:Ot,bindFramebuffer:re,drawBuffers:Yt,useProgram:fe,setBlending:A,setMaterial:pt,setFlipSided:it,setCullFace:ot,setLineWidth:lt,setPolygonOffset:bt,setScissorTest:Ct,activeTexture:C,bindTexture:S,unbindTexture:N,compressedTexImage2D:rt,compressedTexImage3D:mt,texImage2D:dt,texImage3D:st,updateUBOMapping:Wt,uniformBlockBinding:Ut,texStorage2D:de,texStorage3D:Mt,texSubImage2D:ct,texSubImage3D:zt,compressedTexSubImage2D:It,compressedTexSubImage3D:at,scissor:yt,viewport:gt,reset:ae}}function Ff(i,t,e,n){const s=X2(n);switch(e){case Tp:return i*t;case Rp:return i*t;case Cp:return i*t*2;case Pp:return i*t/s.components*s.byteLength;case pd:return i*t/s.components*s.byteLength;case Ip:return i*t*2/s.components*s.byteLength;case md:return i*t*2/s.components*s.byteLength;case Ap:return i*t*3/s.components*s.byteLength;case mi:return i*t*4/s.components*s.byteLength;case gd:return i*t*4/s.components*s.byteLength;case wa:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sa:case ba:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ll:case Ul:return Math.max(i,16)*Math.max(t,8)/4;case Il:case Dl:return Math.max(i,8)*Math.max(t,8)/2;case Nl:case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case $l:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Kl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Jl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ea:case jl:case Ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Lp:case td:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ed:case nd:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function X2(i){switch(i){case Xi:case Sp:return{byteLength:1,components:1};case br:case bp:case ko:return{byteLength:2,components:1};case ud:case fd:return{byteLength:2,components:4};case Gs:case hd:case zi:return{byteLength:4,components:1};case Ep:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function q2(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new kt,d=new WeakMap;let u;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return f?new OffscreenCanvas(C,S):Er("canvas")}function v(C,S,N){let rt=1;const mt=Ct(C);if((mt.width>N||mt.height>N)&&(rt=N/Math.max(mt.width,mt.height)),rt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ct=Math.floor(rt*mt.width),zt=Math.floor(rt*mt.height);u===void 0&&(u=g(ct,zt));const It=S?g(ct,zt):u;return It.width=ct,It.height=zt,It.getContext("2d").drawImage(C,0,0,ct,zt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+mt.width+"x"+mt.height+") to ("+ct+"x"+zt+")."),It}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+mt.width+"x"+mt.height+")."),C;return C}function p(C){return C.generateMipmaps&&C.minFilter!==si&&C.minFilter!==fi}function m(C){i.generateMipmap(C)}function y(C,S,N,rt,mt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ct=S;if(S===i.RED&&(N===i.FLOAT&&(ct=i.R32F),N===i.HALF_FLOAT&&(ct=i.R16F),N===i.UNSIGNED_BYTE&&(ct=i.R8)),S===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(ct=i.R8UI),N===i.UNSIGNED_SHORT&&(ct=i.R16UI),N===i.UNSIGNED_INT&&(ct=i.R32UI),N===i.BYTE&&(ct=i.R8I),N===i.SHORT&&(ct=i.R16I),N===i.INT&&(ct=i.R32I)),S===i.RG&&(N===i.FLOAT&&(ct=i.RG32F),N===i.HALF_FLOAT&&(ct=i.RG16F),N===i.UNSIGNED_BYTE&&(ct=i.RG8)),S===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(ct=i.RG8UI),N===i.UNSIGNED_SHORT&&(ct=i.RG16UI),N===i.UNSIGNED_INT&&(ct=i.RG32UI),N===i.BYTE&&(ct=i.RG8I),N===i.SHORT&&(ct=i.RG16I),N===i.INT&&(ct=i.RG32I)),S===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),N===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),N===i.UNSIGNED_INT&&(ct=i.RGB32UI),N===i.BYTE&&(ct=i.RGB8I),N===i.SHORT&&(ct=i.RGB16I),N===i.INT&&(ct=i.RGB32I)),S===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),N===i.UNSIGNED_INT&&(ct=i.RGBA32UI),N===i.BYTE&&(ct=i.RGBA8I),N===i.SHORT&&(ct=i.RGBA16I),N===i.INT&&(ct=i.RGBA32I)),S===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),S===i.RGBA){const zt=mt?Na:Oe.getTransfer(rt);N===i.FLOAT&&(ct=i.RGBA32F),N===i.HALF_FLOAT&&(ct=i.RGBA16F),N===i.UNSIGNED_BYTE&&(ct=zt===Qe?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function w(C,S){let N;return C?S===null||S===Gs||S===No?N=i.DEPTH24_STENCIL8:S===zi?N=i.DEPTH32F_STENCIL8:S===br&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Gs||S===No?N=i.DEPTH_COMPONENT24:S===zi?N=i.DEPTH_COMPONENT32F:S===br&&(N=i.DEPTH_COMPONENT16),N}function T(C,S){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==si&&C.minFilter!==fi?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function L(C){const S=C.target;S.removeEventListener("dispose",L),P(S),S.isVideoTexture&&d.delete(S)}function I(C){const S=C.target;S.removeEventListener("dispose",I),tt(S)}function P(C){const S=n.get(C);if(S.__webglInit===void 0)return;const N=C.source,rt=h.get(N);if(rt){const mt=rt[S.__cacheKey];mt.usedTimes--,mt.usedTimes===0&&B(C),Object.keys(rt).length===0&&h.delete(N)}n.remove(C)}function B(C){const S=n.get(C);i.deleteTexture(S.__webglTexture);const N=C.source,rt=h.get(N);delete rt[S.__cacheKey],r.memory.textures--}function tt(C){const S=n.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(S.__webglFramebuffer[rt]))for(let mt=0;mt<S.__webglFramebuffer[rt].length;mt++)i.deleteFramebuffer(S.__webglFramebuffer[rt][mt]);else i.deleteFramebuffer(S.__webglFramebuffer[rt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[rt])}else{if(Array.isArray(S.__webglFramebuffer))for(let rt=0;rt<S.__webglFramebuffer.length;rt++)i.deleteFramebuffer(S.__webglFramebuffer[rt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let rt=0;rt<S.__webglColorRenderbuffer.length;rt++)S.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[rt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const N=C.textures;for(let rt=0,mt=N.length;rt<mt;rt++){const ct=n.get(N[rt]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),r.memory.textures--),n.remove(N[rt])}n.remove(C)}let _=0;function E(){_=0}function U(){const C=_;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),_+=1,C}function O(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function k(C,S){const N=n.get(C);if(C.isVideoTexture&&lt(C),C.isRenderTargetTexture===!1&&C.version>0&&N.__version!==C.version){const rt=C.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(N,C,S);return}}e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+S)}function Z(C,S){const N=n.get(C);if(C.version>0&&N.__version!==C.version){ne(N,C,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+S)}function F(C,S){const N=n.get(C);if(C.version>0&&N.__version!==C.version){ne(N,C,S);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+S)}function Q(C,S){const N=n.get(C);if(C.version>0&&N.__version!==C.version){nt(N,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+S)}const Y={[Ke]:i.REPEAT,[xn]:i.CLAMP_TO_EDGE,[Pl]:i.MIRRORED_REPEAT},ht={[si]:i.NEAREST,[fm]:i.NEAREST_MIPMAP_NEAREST,[Vr]:i.NEAREST_MIPMAP_LINEAR,[fi]:i.LINEAR,[Cc]:i.LINEAR_MIPMAP_NEAREST,[Hs]:i.LINEAR_MIPMAP_LINEAR},St={[wm]:i.NEVER,[Am]:i.ALWAYS,[Mm]:i.LESS,[Up]:i.LEQUAL,[Sm]:i.EQUAL,[Tm]:i.GEQUAL,[bm]:i.GREATER,[Em]:i.NOTEQUAL};function Pt(C,S){if(S.type===zi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===fi||S.magFilter===Cc||S.magFilter===Vr||S.magFilter===Hs||S.minFilter===fi||S.minFilter===Cc||S.minFilter===Vr||S.minFilter===Hs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,Y[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Y[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Y[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,ht[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,ht[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,St[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===si||S.minFilter!==Vr&&S.minFilter!==Hs||S.type===zi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function $t(C,S){let N=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",L));const rt=S.source;let mt=h.get(rt);mt===void 0&&(mt={},h.set(rt,mt));const ct=O(S);if(ct!==C.__cacheKey){mt[ct]===void 0&&(mt[ct]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,N=!0),mt[ct].usedTimes++;const zt=mt[C.__cacheKey];zt!==void 0&&(mt[C.__cacheKey].usedTimes--,zt.usedTimes===0&&B(S)),C.__cacheKey=ct,C.__webglTexture=mt[ct].texture}return N}function ne(C,S,N){let rt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(rt=i.TEXTURE_3D);const mt=$t(C,S),ct=S.source;e.bindTexture(rt,C.__webglTexture,i.TEXTURE0+N);const zt=n.get(ct);if(ct.version!==zt.__version||mt===!0){e.activeTexture(i.TEXTURE0+N);const It=Oe.getPrimaries(Oe.workingColorSpace),at=S.colorSpace===fs?null:Oe.getPrimaries(S.colorSpace),de=S.colorSpace===fs||It===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);let Mt=v(S.image,!1,s.maxTextureSize);Mt=bt(S,Mt);const dt=o.convert(S.format,S.colorSpace),st=o.convert(S.type);let yt=y(S.internalFormat,dt,st,S.colorSpace,S.isVideoTexture);Pt(rt,S);let gt;const Wt=S.mipmaps,Ut=S.isVideoTexture!==!0,ae=zt.__version===void 0||mt===!0,H=ct.dataReady,Et=T(S,Mt);if(S.isDepthTexture)yt=w(S.format===Fo,S.type),ae&&(Ut?e.texStorage2D(i.TEXTURE_2D,1,yt,Mt.width,Mt.height):e.texImage2D(i.TEXTURE_2D,0,yt,Mt.width,Mt.height,0,dt,st,null));else if(S.isDataTexture)if(Wt.length>0){Ut&&ae&&e.texStorage2D(i.TEXTURE_2D,Et,yt,Wt[0].width,Wt[0].height);for(let G=0,et=Wt.length;G<et;G++)gt=Wt[G],Ut?H&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,gt.width,gt.height,dt,st,gt.data):e.texImage2D(i.TEXTURE_2D,G,yt,gt.width,gt.height,0,dt,st,gt.data);S.generateMipmaps=!1}else Ut?(ae&&e.texStorage2D(i.TEXTURE_2D,Et,yt,Mt.width,Mt.height),H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt.width,Mt.height,dt,st,Mt.data)):e.texImage2D(i.TEXTURE_2D,0,yt,Mt.width,Mt.height,0,dt,st,Mt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ut&&ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,yt,Wt[0].width,Wt[0].height,Mt.depth);for(let G=0,et=Wt.length;G<et;G++)if(gt=Wt[G],S.format!==mi)if(dt!==null)if(Ut){if(H)if(S.layerUpdates.size>0){const _t=Ff(gt.width,gt.height,S.format,S.type);for(const K of S.layerUpdates){const vt=gt.data.subarray(K*_t/gt.data.BYTES_PER_ELEMENT,(K+1)*_t/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,K,gt.width,gt.height,1,dt,vt,0,0)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,gt.width,gt.height,Mt.depth,dt,gt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,yt,gt.width,gt.height,Mt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?H&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,gt.width,gt.height,Mt.depth,dt,st,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,G,yt,gt.width,gt.height,Mt.depth,0,dt,st,gt.data)}else{Ut&&ae&&e.texStorage2D(i.TEXTURE_2D,Et,yt,Wt[0].width,Wt[0].height);for(let G=0,et=Wt.length;G<et;G++)gt=Wt[G],S.format!==mi?dt!==null?Ut?H&&e.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,gt.width,gt.height,dt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,G,yt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?H&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,gt.width,gt.height,dt,st,gt.data):e.texImage2D(i.TEXTURE_2D,G,yt,gt.width,gt.height,0,dt,st,gt.data)}else if(S.isDataArrayTexture)if(Ut){if(ae&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Et,yt,Mt.width,Mt.height,Mt.depth),H)if(S.layerUpdates.size>0){const G=Ff(Mt.width,Mt.height,S.format,S.type);for(const et of S.layerUpdates){const _t=Mt.data.subarray(et*G/Mt.data.BYTES_PER_ELEMENT,(et+1)*G/Mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,Mt.width,Mt.height,1,dt,st,_t)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,dt,st,Mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,yt,Mt.width,Mt.height,Mt.depth,0,dt,st,Mt.data);else if(S.isData3DTexture)Ut?(ae&&e.texStorage3D(i.TEXTURE_3D,Et,yt,Mt.width,Mt.height,Mt.depth),H&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,dt,st,Mt.data)):e.texImage3D(i.TEXTURE_3D,0,yt,Mt.width,Mt.height,Mt.depth,0,dt,st,Mt.data);else if(S.isFramebufferTexture){if(ae)if(Ut)e.texStorage2D(i.TEXTURE_2D,Et,yt,Mt.width,Mt.height);else{let G=Mt.width,et=Mt.height;for(let _t=0;_t<Et;_t++)e.texImage2D(i.TEXTURE_2D,_t,yt,G,et,0,dt,st,null),G>>=1,et>>=1}}else if(Wt.length>0){if(Ut&&ae){const G=Ct(Wt[0]);e.texStorage2D(i.TEXTURE_2D,Et,yt,G.width,G.height)}for(let G=0,et=Wt.length;G<et;G++)gt=Wt[G],Ut?H&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,dt,st,gt):e.texImage2D(i.TEXTURE_2D,G,yt,dt,st,gt);S.generateMipmaps=!1}else if(Ut){if(ae){const G=Ct(Mt);e.texStorage2D(i.TEXTURE_2D,Et,yt,G.width,G.height)}H&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,st,Mt)}else e.texImage2D(i.TEXTURE_2D,0,yt,dt,st,Mt);p(S)&&m(rt),zt.__version=ct.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function nt(C,S,N){if(S.image.length!==6)return;const rt=$t(C,S),mt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+N);const ct=n.get(mt);if(mt.version!==ct.__version||rt===!0){e.activeTexture(i.TEXTURE0+N);const zt=Oe.getPrimaries(Oe.workingColorSpace),It=S.colorSpace===fs?null:Oe.getPrimaries(S.colorSpace),at=S.colorSpace===fs||zt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);const de=S.isCompressedTexture||S.image[0].isCompressedTexture,Mt=S.image[0]&&S.image[0].isDataTexture,dt=[];for(let et=0;et<6;et++)!de&&!Mt?dt[et]=v(S.image[et],!0,s.maxCubemapSize):dt[et]=Mt?S.image[et].image:S.image[et],dt[et]=bt(S,dt[et]);const st=dt[0],yt=o.convert(S.format,S.colorSpace),gt=o.convert(S.type),Wt=y(S.internalFormat,yt,gt,S.colorSpace),Ut=S.isVideoTexture!==!0,ae=ct.__version===void 0||rt===!0,H=mt.dataReady;let Et=T(S,st);Pt(i.TEXTURE_CUBE_MAP,S);let G;if(de){Ut&&ae&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Wt,st.width,st.height);for(let et=0;et<6;et++){G=dt[et].mipmaps;for(let _t=0;_t<G.length;_t++){const K=G[_t];S.format!==mi?yt!==null?Ut?H&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,0,0,K.width,K.height,yt,K.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,Wt,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,0,0,K.width,K.height,yt,gt,K.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,Wt,K.width,K.height,0,yt,gt,K.data)}}}else{if(G=S.mipmaps,Ut&&ae){G.length>0&&Et++;const et=Ct(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Et,Wt,et.width,et.height)}for(let et=0;et<6;et++)if(Mt){Ut?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,dt[et].width,dt[et].height,yt,gt,dt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Wt,dt[et].width,dt[et].height,0,yt,gt,dt[et].data);for(let _t=0;_t<G.length;_t++){const vt=G[_t].image[et].image;Ut?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,0,0,vt.width,vt.height,yt,gt,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,Wt,vt.width,vt.height,0,yt,gt,vt.data)}}else{Ut?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,yt,gt,dt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Wt,yt,gt,dt[et]);for(let _t=0;_t<G.length;_t++){const K=G[_t];Ut?H&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,0,0,yt,gt,K.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,Wt,yt,gt,K.image[et])}}}p(S)&&m(i.TEXTURE_CUBE_MAP),ct.__version=mt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function xt(C,S,N,rt,mt,ct){const zt=o.convert(N.format,N.colorSpace),It=o.convert(N.type),at=y(N.internalFormat,zt,It,N.colorSpace);if(!n.get(S).__hasExternalTextures){const Mt=Math.max(1,S.width>>ct),dt=Math.max(1,S.height>>ct);mt===i.TEXTURE_3D||mt===i.TEXTURE_2D_ARRAY?e.texImage3D(mt,ct,at,Mt,dt,S.depth,0,zt,It,null):e.texImage2D(mt,ct,at,Mt,dt,0,zt,It,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ot(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,mt,n.get(N).__webglTexture,0,it(S)):(mt===i.TEXTURE_2D||mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,mt,n.get(N).__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(C,S,N){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){const rt=S.depthTexture,mt=rt&&rt.isDepthTexture?rt.type:null,ct=w(S.stencilBuffer,mt),zt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=it(S);ot(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,ct,S.width,S.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ct,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,zt,i.RENDERBUFFER,C)}else{const rt=S.textures;for(let mt=0;mt<rt.length;mt++){const ct=rt[mt],zt=o.convert(ct.format,ct.colorSpace),It=o.convert(ct.type),at=y(ct.internalFormat,zt,It,ct.colorSpace),de=it(S);N&&ot(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,de,at,S.width,S.height):ot(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,de,at,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,at,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ot(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),k(S.depthTexture,0);const rt=n.get(S.depthTexture).__webglTexture,mt=it(S);if(S.depthTexture.format===Ao)ot(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(S.depthTexture.format===Fo)ot(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function re(C){const S=n.get(C),N=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const rt=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),rt){const mt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,rt.removeEventListener("dispose",mt)};rt.addEventListener("dispose",mt),S.__depthDisposeCallback=mt}S.__boundDepthTexture=rt}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");Ot(S.__webglFramebuffer,C)}else if(N){S.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[rt]),S.__webglDepthbuffer[rt]===void 0)S.__webglDepthbuffer[rt]=i.createRenderbuffer(),Lt(S.__webglDepthbuffer[rt],C,!1);else{const mt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Lt(S.__webglDepthbuffer,C,!1);else{const rt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(C,S,N){const rt=n.get(C);S!==void 0&&xt(rt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&re(C)}function fe(C){const S=C.texture,N=n.get(C),rt=n.get(S);C.addEventListener("dispose",I);const mt=C.textures,ct=C.isWebGLCubeRenderTarget===!0,zt=mt.length>1;if(zt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=S.version,r.memory.textures++),ct){N.__webglFramebuffer=[];for(let It=0;It<6;It++)if(S.mipmaps&&S.mipmaps.length>0){N.__webglFramebuffer[It]=[];for(let at=0;at<S.mipmaps.length;at++)N.__webglFramebuffer[It][at]=i.createFramebuffer()}else N.__webglFramebuffer[It]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){N.__webglFramebuffer=[];for(let It=0;It<S.mipmaps.length;It++)N.__webglFramebuffer[It]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(zt)for(let It=0,at=mt.length;It<at;It++){const de=n.get(mt[It]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&ot(C)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let It=0;It<mt.length;It++){const at=mt[It];N.__webglColorRenderbuffer[It]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[It]);const de=o.convert(at.format,at.colorSpace),Mt=o.convert(at.type),dt=y(at.internalFormat,de,Mt,at.colorSpace,C.isXRRenderTarget===!0),st=it(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,dt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,N.__webglColorRenderbuffer[It])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(N.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,S);for(let It=0;It<6;It++)if(S.mipmaps&&S.mipmaps.length>0)for(let at=0;at<S.mipmaps.length;at++)xt(N.__webglFramebuffer[It][at],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+It,at);else xt(N.__webglFramebuffer[It],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);p(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(zt){for(let It=0,at=mt.length;It<at;It++){const de=mt[It],Mt=n.get(de);e.bindTexture(i.TEXTURE_2D,Mt.__webglTexture),Pt(i.TEXTURE_2D,de),xt(N.__webglFramebuffer,C,de,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,0),p(de)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let It=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(It=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(It,rt.__webglTexture),Pt(It,S),S.mipmaps&&S.mipmaps.length>0)for(let at=0;at<S.mipmaps.length;at++)xt(N.__webglFramebuffer[at],C,S,i.COLOR_ATTACHMENT0,It,at);else xt(N.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,It,0);p(S)&&m(It),e.unbindTexture()}C.depthBuffer&&re(C)}function _e(C){const S=C.textures;for(let N=0,rt=S.length;N<rt;N++){const mt=S[N];if(p(mt)){const ct=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,zt=n.get(mt).__webglTexture;e.bindTexture(ct,zt),m(ct),e.unbindTexture()}}}const he=[],A=[];function pt(C){if(C.samples>0){if(ot(C)===!1){const S=C.textures,N=C.width,rt=C.height;let mt=i.COLOR_BUFFER_BIT;const ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,zt=n.get(C),It=S.length>1;if(It)for(let at=0;at<S.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,zt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglFramebuffer);for(let at=0;at<S.length;at++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(mt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(mt|=i.STENCIL_BUFFER_BIT)),It){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,zt.__webglColorRenderbuffer[at]);const de=n.get(S[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,de,0)}i.blitFramebuffer(0,0,N,rt,0,0,N,rt,mt,i.NEAREST),c===!0&&(he.length=0,A.length=0,he.push(i.COLOR_ATTACHMENT0+at),C.depthBuffer&&C.resolveDepthBuffer===!1&&(he.push(ct),A.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),It)for(let at=0;at<S.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,zt.__webglColorRenderbuffer[at]);const de=n.get(S[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,zt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,de,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,zt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function it(C){return Math.min(s.maxSamples,C.samples)}function ot(C){const S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function lt(C){const S=r.render.frame;d.get(C)!==S&&(d.set(C,S),C.update())}function bt(C,S){const N=C.colorSpace,rt=C.format,mt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||N!==ws&&N!==fs&&(Oe.getTransfer(N)===Qe?(rt!==mi||mt!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),S}function Ct(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=E,this.setTexture2D=k,this.setTexture2DArray=Z,this.setTexture3D=F,this.setTextureCube=Q,this.rebindTextures=Yt,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=ot}function Y2(i,t){function e(n,s=fs){let o;const r=Oe.getTransfer(s);if(n===Xi)return i.UNSIGNED_BYTE;if(n===ud)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fd)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ep)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Sp)return i.BYTE;if(n===bp)return i.SHORT;if(n===br)return i.UNSIGNED_SHORT;if(n===hd)return i.INT;if(n===Gs)return i.UNSIGNED_INT;if(n===zi)return i.FLOAT;if(n===ko)return i.HALF_FLOAT;if(n===Tp)return i.ALPHA;if(n===Ap)return i.RGB;if(n===mi)return i.RGBA;if(n===Rp)return i.LUMINANCE;if(n===Cp)return i.LUMINANCE_ALPHA;if(n===Ao)return i.DEPTH_COMPONENT;if(n===Fo)return i.DEPTH_STENCIL;if(n===Pp)return i.RED;if(n===pd)return i.RED_INTEGER;if(n===Ip)return i.RG;if(n===md)return i.RG_INTEGER;if(n===gd)return i.RGBA_INTEGER;if(n===wa||n===Ma||n===Sa||n===ba)if(r===Qe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===wa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ma)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ba)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===wa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ma)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ba)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Il||n===Ll||n===Dl||n===Ul)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Il)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ll)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Dl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ul)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nl||n===Fl||n===Ol)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Nl||n===Fl)return r===Qe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Ol)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Bl||n===zl||n===kl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl||n===ql||n===Yl||n===$l||n===Kl||n===Zl||n===Jl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Bl)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Hl)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vl)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gl)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===$l)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Kl)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Zl)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jl)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ea||n===jl||n===Ql)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Ea)return r===Qe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ql)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lp||n===td||n===ed||n===nd)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Ea)return o.COMPRESSED_RED_RGTC1_EXT;if(n===td)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ed)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===nd)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===No?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class $2 extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Qt extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const K2={type:"move"};class sl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(K2)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Z2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,J2=`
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

}`;class j2{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Pn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new bi({vertexShader:Z2,fragmentShader:J2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new x(new Pe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Q2 extends qs{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,d=null,u=null,h=null,f=null,g=null;const v=new j2,p=e.getContextAttributes();let m=null,y=null;const w=[],T=[],L=new kt;let I=null;const P=new Bn;P.layers.enable(1),P.viewport=new Be;const B=new Bn;B.layers.enable(2),B.viewport=new Be;const tt=[P,B],_=new $2;_.layers.enable(1),_.layers.enable(2);let E=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let xt=w[nt];return xt===void 0&&(xt=new sl,w[nt]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(nt){let xt=w[nt];return xt===void 0&&(xt=new sl,w[nt]=xt),xt.getGripSpace()},this.getHand=function(nt){let xt=w[nt];return xt===void 0&&(xt=new sl,w[nt]=xt),xt.getHandSpace()};function O(nt){const xt=T.indexOf(nt.inputSource);if(xt===-1)return;const Lt=w[xt];Lt!==void 0&&(Lt.update(nt.inputSource,nt.frame,l||r),Lt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function k(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",Z);for(let nt=0;nt<w.length;nt++){const xt=T[nt];xt!==null&&(T[nt]=null,w[nt].disconnect(xt))}E=null,U=null,v.reset(),t.setRenderTarget(m),f=null,h=null,u=null,s=null,y=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){o=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(nt){l=nt},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",k),s.addEventListener("inputsourceschange",Z),p.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){const xt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new xs(f.framebufferWidth,f.framebufferHeight,{format:mi,type:Xi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let xt=null,Lt=null,Ot=null;p.depth&&(Ot=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=p.stencil?Fo:Ao,Lt=p.stencil?No:Gs);const re={colorFormat:e.RGBA8,depthFormat:Ot,scaleFactor:o};u=new XRWebGLBinding(s,e),h=u.createProjectionLayer(re),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),y=new xs(h.textureWidth,h.textureHeight,{format:mi,type:Xi,depthTexture:new $p(h.textureWidth,h.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(nt){for(let xt=0;xt<nt.removed.length;xt++){const Lt=nt.removed[xt],Ot=T.indexOf(Lt);Ot>=0&&(T[Ot]=null,w[Ot].disconnect(Lt))}for(let xt=0;xt<nt.added.length;xt++){const Lt=nt.added[xt];let Ot=T.indexOf(Lt);if(Ot===-1){for(let Yt=0;Yt<w.length;Yt++)if(Yt>=T.length){T.push(Lt),Ot=Yt;break}else if(T[Yt]===null){T[Yt]=Lt,Ot=Yt;break}if(Ot===-1)break}const re=w[Ot];re&&re.connect(Lt)}}const F=new D,Q=new D;function Y(nt,xt,Lt){F.setFromMatrixPosition(xt.matrixWorld),Q.setFromMatrixPosition(Lt.matrixWorld);const Ot=F.distanceTo(Q),re=xt.projectionMatrix.elements,Yt=Lt.projectionMatrix.elements,fe=re[14]/(re[10]-1),_e=re[14]/(re[10]+1),he=(re[9]+1)/re[5],A=(re[9]-1)/re[5],pt=(re[8]-1)/re[0],it=(Yt[8]+1)/Yt[0],ot=fe*pt,lt=fe*it,bt=Ot/(-pt+it),Ct=bt*-pt;if(xt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Ct),nt.translateZ(bt),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),re[10]===-1)nt.projectionMatrix.copy(xt.projectionMatrix),nt.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{const C=fe+bt,S=_e+bt,N=ot-Ct,rt=lt+(Ot-Ct),mt=he*_e/S*C,ct=A*_e/S*C;nt.projectionMatrix.makePerspective(N,rt,mt,ct,C,S),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function ht(nt,xt){xt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(xt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let xt=nt.near,Lt=nt.far;v.texture!==null&&(v.depthNear>0&&(xt=v.depthNear),v.depthFar>0&&(Lt=v.depthFar)),_.near=B.near=P.near=xt,_.far=B.far=P.far=Lt,(E!==_.near||U!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),E=_.near,U=_.far);const Ot=nt.parent,re=_.cameras;ht(_,Ot);for(let Yt=0;Yt<re.length;Yt++)ht(re[Yt],Ot);re.length===2?Y(_,P,B):_.projectionMatrix.copy(P.projectionMatrix),St(nt,_,Ot)};function St(nt,xt,Lt){Lt===null?nt.matrix.copy(xt.matrixWorld):(nt.matrix.copy(Lt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(xt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(xt.projectionMatrix),nt.projectionMatrixInverse.copy(xt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Oo*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(nt){c=nt,h!==null&&(h.fixedFoveation=nt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=nt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Pt=null;function $t(nt,xt){if(d=xt.getViewerPose(l||r),g=xt,d!==null){const Lt=d.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ot=!1;Lt.length!==_.cameras.length&&(_.cameras.length=0,Ot=!0);for(let Yt=0;Yt<Lt.length;Yt++){const fe=Lt[Yt];let _e=null;if(f!==null)_e=f.getViewport(fe);else{const A=u.getViewSubImage(h,fe);_e=A.viewport,Yt===0&&(t.setRenderTargetTextures(y,A.colorTexture,h.ignoreDepthValues?void 0:A.depthStencilTexture),t.setRenderTarget(y))}let he=tt[Yt];he===void 0&&(he=new Bn,he.layers.enable(Yt),he.viewport=new Be,tt[Yt]=he),he.matrix.fromArray(fe.transform.matrix),he.matrix.decompose(he.position,he.quaternion,he.scale),he.projectionMatrix.fromArray(fe.projectionMatrix),he.projectionMatrixInverse.copy(he.projectionMatrix).invert(),he.viewport.set(_e.x,_e.y,_e.width,_e.height),Yt===0&&(_.matrix.copy(he.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Ot===!0&&_.cameras.push(he)}const re=s.enabledFeatures;if(re&&re.includes("depth-sensing")){const Yt=u.getDepthInformation(Lt[0]);Yt&&Yt.isValid&&Yt.texture&&v.init(t,Yt,s.renderState)}}for(let Lt=0;Lt<w.length;Lt++){const Ot=T[Lt],re=w[Lt];Ot!==null&&re!==void 0&&re.update(Ot,xt,l||r)}Pt&&Pt(nt,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),g=null}const ne=new qp;ne.setAnimationLoop($t),this.setAnimationLoop=function(nt){Pt=nt},this.dispose=function(){}}}const Ds=new Si,tx=new Ve;function ex(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Vp(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,w,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),u(p,m)):m.isMeshPhongMaterial?(o(p,m),d(p,m)):m.isMeshStandardMaterial?(o(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,T)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),v(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,w):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===kn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===kn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=t.get(m),w=y.envMap,T=y.envMapRotation;w&&(p.envMap.value=w,Ds.copy(T),Ds.x*=-1,Ds.y*=-1,Ds.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ds.y*=-1,Ds.z*=-1),p.envMapRotation.value.setFromMatrix4(tx.makeRotationFromEuler(Ds)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=w*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===kn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nx(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,w){const T=w.program;n.uniformBlockBinding(y,T)}function l(y,w){let T=s[y.id];T===void 0&&(g(y),T=d(y),s[y.id]=T,y.addEventListener("dispose",p));const L=w.program;n.updateUBOMapping(y,L);const I=t.render.frame;o[y.id]!==I&&(h(y),o[y.id]=I)}function d(y){const w=u();y.__bindingPointIndex=w;const T=i.createBuffer(),L=y.__size,I=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,L,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,T),T}function u(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){const w=s[y.id],T=y.uniforms,L=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let I=0,P=T.length;I<P;I++){const B=Array.isArray(T[I])?T[I]:[T[I]];for(let tt=0,_=B.length;tt<_;tt++){const E=B[tt];if(f(E,I,tt,L)===!0){const U=E.__offset,O=Array.isArray(E.value)?E.value:[E.value];let k=0;for(let Z=0;Z<O.length;Z++){const F=O[Z],Q=v(F);typeof F=="number"||typeof F=="boolean"?(E.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,U+k,E.__data)):F.isMatrix3?(E.__data[0]=F.elements[0],E.__data[1]=F.elements[1],E.__data[2]=F.elements[2],E.__data[3]=0,E.__data[4]=F.elements[3],E.__data[5]=F.elements[4],E.__data[6]=F.elements[5],E.__data[7]=0,E.__data[8]=F.elements[6],E.__data[9]=F.elements[7],E.__data[10]=F.elements[8],E.__data[11]=0):(F.toArray(E.__data,k),k+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,w,T,L){const I=y.value,P=w+"_"+T;if(L[P]===void 0)return typeof I=="number"||typeof I=="boolean"?L[P]=I:L[P]=I.clone(),!0;{const B=L[P];if(typeof I=="number"||typeof I=="boolean"){if(B!==I)return L[P]=I,!0}else if(B.equals(I)===!1)return B.copy(I),!0}return!1}function g(y){const w=y.uniforms;let T=0;const L=16;for(let P=0,B=w.length;P<B;P++){const tt=Array.isArray(w[P])?w[P]:[w[P]];for(let _=0,E=tt.length;_<E;_++){const U=tt[_],O=Array.isArray(U.value)?U.value:[U.value];for(let k=0,Z=O.length;k<Z;k++){const F=O[k],Q=v(F),Y=T%L,ht=Y%Q.boundary,St=Y+ht;T+=ht,St!==0&&L-St<Q.storage&&(T+=L-St),U.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=T,T+=Q.storage}}}const I=T%L;return I>0&&(T+=L-I),y.__size=T,y.__cache={},this}function v(y){const w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=48,w.storage=48):y.isMatrix4?(w.boundary=64,w.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),w}function p(y){const w=y.target;w.removeEventListener("dispose",p);const T=r.indexOf(w.__bindingPointIndex);r.splice(T,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete o[w.id]}function m(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class ix{constructor(t={}){const{canvas:e=Wm(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=r;const f=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this.toneMapping=ms,this.toneMappingExposure=1;const w=this;let T=!1,L=0,I=0,P=null,B=-1,tt=null;const _=new Be,E=new Be;let U=null;const O=new ce(0);let k=0,Z=e.width,F=e.height,Q=1,Y=null,ht=null;const St=new Be(0,0,Z,F),Pt=new Be(0,0,Z,F);let $t=!1;const ne=new wd;let nt=!1,xt=!1;const Lt=new Ve,Ot=new Ve,re=new D,Yt=new Be,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _e=!1;function he(){return P===null?Q:1}let A=n;function pt(M,V){return e.getContext(M,V)}try{const M={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${dd}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",K,!1),A===null){const V="webgl2";if(A=pt(V,M),A===null)throw pt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let it,ot,lt,bt,Ct,C,S,N,rt,mt,ct,zt,It,at,de,Mt,dt,st,yt,gt,Wt,Ut,ae,H;function Et(){it=new cv(A),it.init(),Ut=new Y2(A,it),ot=new nv(A,it,t,Ut),lt=new W2(A),ot.reverseDepthBuffer&&lt.buffers.depth.setReversed(!0),bt=new hv(A),Ct=new C2,C=new q2(A,it,lt,Ct,ot,Ut,bt),S=new sv(w),N=new av(w),rt=new vg(A),ae=new tv(A,rt),mt=new lv(A,rt,bt,ae),ct=new fv(A,mt,rt,bt),yt=new uv(A,ot,C),Mt=new iv(Ct),zt=new R2(w,S,N,it,ot,ae,Mt),It=new ex(w,Ct),at=new I2,de=new O2(it),st=new Q1(w,S,N,lt,ct,h,c),dt=new V2(w,ct,ot),H=new nx(A,bt,ot,lt),gt=new ev(A,it,bt),Wt=new dv(A,it,bt),bt.programs=zt.programs,w.capabilities=ot,w.extensions=it,w.properties=Ct,w.renderLists=at,w.shadowMap=dt,w.state=lt,w.info=bt}Et();const G=new Q2(w,A);this.xr=G,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const M=it.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=it.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(M){M!==void 0&&(Q=M,this.setSize(Z,F,!1))},this.getSize=function(M){return M.set(Z,F)},this.setSize=function(M,V,W=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=M,F=V,e.width=Math.floor(M*Q),e.height=Math.floor(V*Q),W===!0&&(e.style.width=M+"px",e.style.height=V+"px"),this.setViewport(0,0,M,V)},this.getDrawingBufferSize=function(M){return M.set(Z*Q,F*Q).floor()},this.setDrawingBufferSize=function(M,V,W){Z=M,F=V,Q=W,e.width=Math.floor(M*W),e.height=Math.floor(V*W),this.setViewport(0,0,M,V)},this.getCurrentViewport=function(M){return M.copy(_)},this.getViewport=function(M){return M.copy(St)},this.setViewport=function(M,V,W,$){M.isVector4?St.set(M.x,M.y,M.z,M.w):St.set(M,V,W,$),lt.viewport(_.copy(St).multiplyScalar(Q).round())},this.getScissor=function(M){return M.copy(Pt)},this.setScissor=function(M,V,W,$){M.isVector4?Pt.set(M.x,M.y,M.z,M.w):Pt.set(M,V,W,$),lt.scissor(E.copy(Pt).multiplyScalar(Q).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(M){lt.setScissorTest($t=M)},this.setOpaqueSort=function(M){Y=M},this.setTransparentSort=function(M){ht=M},this.getClearColor=function(M){return M.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor.apply(st,arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha.apply(st,arguments)},this.clear=function(M=!0,V=!0,W=!0){let $=0;if(M){let X=!1;if(P!==null){const Tt=P.texture.format;X=Tt===gd||Tt===md||Tt===pd}if(X){const Tt=P.texture.type,Nt=Tt===Xi||Tt===Gs||Tt===br||Tt===No||Tt===ud||Tt===fd,Ht=st.getClearColor(),Vt=st.getClearAlpha(),te=Ht.r,ee=Ht.g,Xt=Ht.b;Nt?(f[0]=te,f[1]=ee,f[2]=Xt,f[3]=Vt,A.clearBufferuiv(A.COLOR,0,f)):(g[0]=te,g[1]=ee,g[2]=Xt,g[3]=Vt,A.clearBufferiv(A.COLOR,0,g))}else $|=A.COLOR_BUFFER_BIT}V&&($|=A.DEPTH_BUFFER_BIT,A.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),W&&($|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",K,!1),at.dispose(),de.dispose(),Ct.dispose(),S.dispose(),N.dispose(),ct.dispose(),ae.dispose(),H.dispose(),zt.dispose(),G.dispose(),G.removeEventListener("sessionstart",Te),G.removeEventListener("sessionend",We),Xe.stop()};function et(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const M=bt.autoReset,V=dt.enabled,W=dt.autoUpdate,$=dt.needsUpdate,X=dt.type;Et(),bt.autoReset=M,dt.enabled=V,dt.autoUpdate=W,dt.needsUpdate=$,dt.type=X}function K(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function vt(M){const V=M.target;V.removeEventListener("dispose",vt),Gt(V)}function Gt(M){se(M),Ct.remove(M)}function se(M){const V=Ct.get(M).programs;V!==void 0&&(V.forEach(function(W){zt.releaseProgram(W)}),M.isShaderMaterial&&zt.releaseShaderCache(M))}this.renderBufferDirect=function(M,V,W,$,X,Tt){V===null&&(V=fe);const Nt=X.isMesh&&X.matrixWorld.determinant()<0,Ht=Ae(M,V,W,$,X);lt.setMaterial($,Nt);let Vt=W.index,te=1;if($.wireframe===!0){if(Vt=mt.getWireframeAttribute(W),Vt===void 0)return;te=2}const ee=W.drawRange,Xt=W.attributes.position;let Me=ee.start*te,Ee=(ee.start+ee.count)*te;Tt!==null&&(Me=Math.max(Me,Tt.start*te),Ee=Math.min(Ee,(Tt.start+Tt.count)*te)),Vt!==null?(Me=Math.max(Me,0),Ee=Math.min(Ee,Vt.count)):Xt!=null&&(Me=Math.max(Me,0),Ee=Math.min(Ee,Xt.count));const Ne=Ee-Me;if(Ne<0||Ne===1/0)return;ae.setup(X,$,Ht,W,Vt);let Ln,Le=gt;if(Vt!==null&&(Ln=rt.get(Vt),Le=Wt,Le.setIndex(Ln)),X.isMesh)$.wireframe===!0?(lt.setLineWidth($.wireframeLinewidth*he()),Le.setMode(A.LINES)):Le.setMode(A.TRIANGLES);else if(X.isLine){let jt=$.linewidth;jt===void 0&&(jt=1),lt.setLineWidth(jt*he()),X.isLineSegments?Le.setMode(A.LINES):X.isLineLoop?Le.setMode(A.LINE_LOOP):Le.setMode(A.LINE_STRIP)}else X.isPoints?Le.setMode(A.POINTS):X.isSprite&&Le.setMode(A.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Le.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))Le.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const jt=X._multiDrawStarts,rn=X._multiDrawCounts,Re=X._multiDrawCount,Gn=Vt?rt.get(Vt).bytesPerElement:1,Ri=Ct.get($).currentProgram.getUniforms();for(let bn=0;bn<Re;bn++)Ri.setValue(A,"_gl_DrawID",bn),Le.render(jt[bn]/Gn,rn[bn])}else if(X.isInstancedMesh)Le.renderInstances(Me,Ne,X.count);else if(W.isInstancedBufferGeometry){const jt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,rn=Math.min(W.instanceCount,jt);Le.renderInstances(Me,Ne,rn)}else Le.render(Me,Ne)};function Jt(M,V,W){M.transparent===!0&&M.side===nn&&M.forceSinglePass===!1?(M.side=kn,M.needsUpdate=!0,tn(M,V,W),M.side=vs,M.needsUpdate=!0,tn(M,V,W),M.side=nn):tn(M,V,W)}this.compile=function(M,V,W=null){W===null&&(W=M),p=de.get(W),p.init(V),y.push(p),W.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),M!==W&&M.traverseVisible(function(X){X.isLight&&X.layers.test(V.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const $=new Set;return M.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const Tt=X.material;if(Tt)if(Array.isArray(Tt))for(let Nt=0;Nt<Tt.length;Nt++){const Ht=Tt[Nt];Jt(Ht,W,X),$.add(Ht)}else Jt(Tt,W,X),$.add(Tt)}),y.pop(),p=null,$},this.compileAsync=function(M,V,W=null){const $=this.compile(M,V,W);return new Promise(X=>{function Tt(){if($.forEach(function(Nt){Ct.get(Nt).currentProgram.isReady()&&$.delete(Nt)}),$.size===0){X(M);return}setTimeout(Tt,10)}it.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let ue=null;function je(M){ue&&ue(M)}function Te(){Xe.stop()}function We(){Xe.start()}const Xe=new qp;Xe.setAnimationLoop(je),typeof self<"u"&&Xe.setContext(self),this.setAnimationLoop=function(M){ue=M,G.setAnimationLoop(M),M===null?Xe.stop():Xe.start()},G.addEventListener("sessionstart",Te),G.addEventListener("sessionend",We),this.render=function(M,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(V),V=G.getCamera()),M.isScene===!0&&M.onBeforeRender(w,M,V,P),p=de.get(M,y.length),p.init(V),y.push(p),Ot.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ne.setFromProjectionMatrix(Ot),xt=this.localClippingEnabled,nt=Mt.init(this.clippingPlanes,xt),v=at.get(M,m.length),v.init(),m.push(v),G.enabled===!0&&G.isPresenting===!0){const Tt=w.xr.getDepthSensingMesh();Tt!==null&&Vn(Tt,V,-1/0,w.sortObjects)}Vn(M,V,0,w.sortObjects),v.finish(),w.sortObjects===!0&&v.sort(Y,ht),_e=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,_e&&st.addToRenderList(v,M),this.info.render.frame++,nt===!0&&Mt.beginShadows();const W=p.state.shadowsArray;dt.render(W,M,V),nt===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=v.opaque,X=v.transmissive;if(p.setupLights(),V.isArrayCamera){const Tt=V.cameras;if(X.length>0)for(let Nt=0,Ht=Tt.length;Nt<Ht;Nt++){const Vt=Tt[Nt];Yn($,X,M,Vt)}_e&&st.render(M);for(let Nt=0,Ht=Tt.length;Nt<Ht;Nt++){const Vt=Tt[Nt];qn(v,M,Vt,Vt.viewport)}}else X.length>0&&Yn($,X,M,V),_e&&st.render(M),qn(v,M,V);P!==null&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),M.isScene===!0&&M.onAfterRender(w,M,V),ae.resetDefaultState(),B=-1,tt=null,y.pop(),y.length>0?(p=y[y.length-1],nt===!0&&Mt.setGlobalState(w.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function Vn(M,V,W,$){if(M.visible===!1)return;if(M.layers.test(V.layers)){if(M.isGroup)W=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(V);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||ne.intersectsSprite(M)){$&&Yt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ot);const Nt=ct.update(M),Ht=M.material;Ht.visible&&v.push(M,Nt,Ht,W,Yt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||ne.intersectsObject(M))){const Nt=ct.update(M),Ht=M.material;if($&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Yt.copy(M.boundingSphere.center)):(Nt.boundingSphere===null&&Nt.computeBoundingSphere(),Yt.copy(Nt.boundingSphere.center)),Yt.applyMatrix4(M.matrixWorld).applyMatrix4(Ot)),Array.isArray(Ht)){const Vt=Nt.groups;for(let te=0,ee=Vt.length;te<ee;te++){const Xt=Vt[te],Me=Ht[Xt.materialIndex];Me&&Me.visible&&v.push(M,Nt,Me,W,Yt.z,Xt)}}else Ht.visible&&v.push(M,Nt,Ht,W,Yt.z,null)}}const Tt=M.children;for(let Nt=0,Ht=Tt.length;Nt<Ht;Nt++)Vn(Tt[Nt],V,W,$)}function qn(M,V,W,$){const X=M.opaque,Tt=M.transmissive,Nt=M.transparent;p.setupLightsView(W),nt===!0&&Mt.setGlobalState(w.clippingPlanes,W),$&&lt.viewport(_.copy($)),X.length>0&&ve(X,V,W),Tt.length>0&&ve(Tt,V,W),Nt.length>0&&ve(Nt,V,W),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Yn(M,V,W,$){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new xs(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?ko:Xi,minFilter:Hs,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const Tt=p.state.transmissionRenderTarget[$.id],Nt=$.viewport||_;Tt.setSize(Nt.z,Nt.w);const Ht=w.getRenderTarget();w.setRenderTarget(Tt),w.getClearColor(O),k=w.getClearAlpha(),k<1&&w.setClearColor(16777215,.5),w.clear(),_e&&st.render(W);const Vt=w.toneMapping;w.toneMapping=ms;const te=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),nt===!0&&Mt.setGlobalState(w.clippingPlanes,$),ve(M,W,$),C.updateMultisampleRenderTarget(Tt),C.updateRenderTargetMipmap(Tt),it.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Xt=0,Me=V.length;Xt<Me;Xt++){const Ee=V[Xt],Ne=Ee.object,Ln=Ee.geometry,Le=Ee.material,jt=Ee.group;if(Le.side===nn&&Ne.layers.test($.layers)){const rn=Le.side;Le.side=kn,Le.needsUpdate=!0,hn(Ne,W,$,Ln,Le,jt),Le.side=rn,Le.needsUpdate=!0,ee=!0}}ee===!0&&(C.updateMultisampleRenderTarget(Tt),C.updateRenderTargetMipmap(Tt))}w.setRenderTarget(Ht),w.setClearColor(O,k),te!==void 0&&($.viewport=te),w.toneMapping=Vt}function ve(M,V,W){const $=V.isScene===!0?V.overrideMaterial:null;for(let X=0,Tt=M.length;X<Tt;X++){const Nt=M[X],Ht=Nt.object,Vt=Nt.geometry,te=$===null?Nt.material:$,ee=Nt.group;Ht.layers.test(W.layers)&&hn(Ht,V,W,Vt,te,ee)}}function hn(M,V,W,$,X,Tt){M.onBeforeRender(w,V,W,$,X,Tt),M.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),X.onBeforeRender(w,V,W,$,M,Tt),X.transparent===!0&&X.side===nn&&X.forceSinglePass===!1?(X.side=kn,X.needsUpdate=!0,w.renderBufferDirect(W,V,$,X,M,Tt),X.side=vs,X.needsUpdate=!0,w.renderBufferDirect(W,V,$,X,M,Tt),X.side=nn):w.renderBufferDirect(W,V,$,X,M,Tt),M.onAfterRender(w,V,W,$,X,Tt)}function tn(M,V,W){V.isScene!==!0&&(V=fe);const $=Ct.get(M),X=p.state.lights,Tt=p.state.shadowsArray,Nt=X.state.version,Ht=zt.getParameters(M,X.state,Tt,V,W),Vt=zt.getProgramCacheKey(Ht);let te=$.programs;$.environment=M.isMeshStandardMaterial?V.environment:null,$.fog=V.fog,$.envMap=(M.isMeshStandardMaterial?N:S).get(M.envMap||$.environment),$.envMapRotation=$.environment!==null&&M.envMap===null?V.environmentRotation:M.envMapRotation,te===void 0&&(M.addEventListener("dispose",vt),te=new Map,$.programs=te);let ee=te.get(Vt);if(ee!==void 0){if($.currentProgram===ee&&$.lightsStateVersion===Nt)return be(M,Ht),ee}else Ht.uniforms=zt.getUniforms(M),M.onBeforeCompile(Ht,w),ee=zt.acquireProgram(Ht,Vt),te.set(Vt,ee),$.uniforms=Ht.uniforms;const Xt=$.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Xt.clippingPlanes=Mt.uniform),be(M,Ht),$.needsLights=Rt(M),$.lightsStateVersion=Nt,$.needsLights&&(Xt.ambientLightColor.value=X.state.ambient,Xt.lightProbe.value=X.state.probe,Xt.directionalLights.value=X.state.directional,Xt.directionalLightShadows.value=X.state.directionalShadow,Xt.spotLights.value=X.state.spot,Xt.spotLightShadows.value=X.state.spotShadow,Xt.rectAreaLights.value=X.state.rectArea,Xt.ltc_1.value=X.state.rectAreaLTC1,Xt.ltc_2.value=X.state.rectAreaLTC2,Xt.pointLights.value=X.state.point,Xt.pointLightShadows.value=X.state.pointShadow,Xt.hemisphereLights.value=X.state.hemi,Xt.directionalShadowMap.value=X.state.directionalShadowMap,Xt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Xt.spotShadowMap.value=X.state.spotShadowMap,Xt.spotLightMatrix.value=X.state.spotLightMatrix,Xt.spotLightMap.value=X.state.spotLightMap,Xt.pointShadowMap.value=X.state.pointShadowMap,Xt.pointShadowMatrix.value=X.state.pointShadowMatrix),$.currentProgram=ee,$.uniformsList=null,ee}function yn(M){if(M.uniformsList===null){const V=M.currentProgram.getUniforms();M.uniformsList=Aa.seqWithValue(V.seq,M.uniforms)}return M.uniformsList}function be(M,V){const W=Ct.get(M);W.outputColorSpace=V.outputColorSpace,W.batching=V.batching,W.batchingColor=V.batchingColor,W.instancing=V.instancing,W.instancingColor=V.instancingColor,W.instancingMorph=V.instancingMorph,W.skinning=V.skinning,W.morphTargets=V.morphTargets,W.morphNormals=V.morphNormals,W.morphColors=V.morphColors,W.morphTargetsCount=V.morphTargetsCount,W.numClippingPlanes=V.numClippingPlanes,W.numIntersection=V.numClipIntersection,W.vertexAlphas=V.vertexAlphas,W.vertexTangents=V.vertexTangents,W.toneMapping=V.toneMapping}function Ae(M,V,W,$,X){V.isScene!==!0&&(V=fe),C.resetTextureUnits();const Tt=V.fog,Nt=$.isMeshStandardMaterial?V.environment:null,Ht=P===null?w.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ws,Vt=($.isMeshStandardMaterial?N:S).get($.envMap||Nt),te=$.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ee=!!W.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Xt=!!W.morphAttributes.position,Me=!!W.morphAttributes.normal,Ee=!!W.morphAttributes.color;let Ne=ms;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ne=w.toneMapping);const Ln=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Le=Ln!==void 0?Ln.length:0,jt=Ct.get($),rn=p.state.lights;if(nt===!0&&(xt===!0||M!==tt)){const Dn=M===tt&&$.id===B;Mt.setState($,M,Dn)}let Re=!1;$.version===jt.__version?(jt.needsLights&&jt.lightsStateVersion!==rn.state.version||jt.outputColorSpace!==Ht||X.isBatchedMesh&&jt.batching===!1||!X.isBatchedMesh&&jt.batching===!0||X.isBatchedMesh&&jt.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&jt.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&jt.instancing===!1||!X.isInstancedMesh&&jt.instancing===!0||X.isSkinnedMesh&&jt.skinning===!1||!X.isSkinnedMesh&&jt.skinning===!0||X.isInstancedMesh&&jt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&jt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&jt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&jt.instancingMorph===!1&&X.morphTexture!==null||jt.envMap!==Vt||$.fog===!0&&jt.fog!==Tt||jt.numClippingPlanes!==void 0&&(jt.numClippingPlanes!==Mt.numPlanes||jt.numIntersection!==Mt.numIntersection)||jt.vertexAlphas!==te||jt.vertexTangents!==ee||jt.morphTargets!==Xt||jt.morphNormals!==Me||jt.morphColors!==Ee||jt.toneMapping!==Ne||jt.morphTargetsCount!==Le)&&(Re=!0):(Re=!0,jt.__version=$.version);let Gn=jt.currentProgram;Re===!0&&(Gn=tn($,V,X));let Ri=!1,bn=!1,Wn=!1;const Fe=Gn.getUniforms(),wn=jt.uniforms;if(lt.useProgram(Gn.program)&&(Ri=!0,bn=!0,Wn=!0),$.id!==B&&(B=$.id,bn=!0),Ri||tt!==M){ot.reverseDepthBuffer?(Lt.copy(M.projectionMatrix),qm(Lt),Ym(Lt),Fe.setValue(A,"projectionMatrix",Lt)):Fe.setValue(A,"projectionMatrix",M.projectionMatrix),Fe.setValue(A,"viewMatrix",M.matrixWorldInverse);const Dn=Fe.map.cameraPosition;Dn!==void 0&&Dn.setValue(A,re.setFromMatrixPosition(M.matrixWorld)),ot.logarithmicDepthBuffer&&Fe.setValue(A,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Fe.setValue(A,"isOrthographic",M.isOrthographicCamera===!0),tt!==M&&(tt=M,bn=!0,Wn=!0)}if(X.isSkinnedMesh){Fe.setOptional(A,X,"bindMatrix"),Fe.setOptional(A,X,"bindMatrixInverse");const Dn=X.skeleton;Dn&&(Dn.boneTexture===null&&Dn.computeBoneTexture(),Fe.setValue(A,"boneTexture",Dn.boneTexture,C))}X.isBatchedMesh&&(Fe.setOptional(A,X,"batchingTexture"),Fe.setValue(A,"batchingTexture",X._matricesTexture,C),Fe.setOptional(A,X,"batchingIdTexture"),Fe.setValue(A,"batchingIdTexture",X._indirectTexture,C),Fe.setOptional(A,X,"batchingColorTexture"),X._colorsTexture!==null&&Fe.setValue(A,"batchingColorTexture",X._colorsTexture,C));const $i=W.morphAttributes;if(($i.position!==void 0||$i.normal!==void 0||$i.color!==void 0)&&yt.update(X,W,Gn),(bn||jt.receiveShadow!==X.receiveShadow)&&(jt.receiveShadow=X.receiveShadow,Fe.setValue(A,"receiveShadow",X.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(wn.envMap.value=Vt,wn.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&V.environment!==null&&(wn.envMapIntensity.value=V.environmentIntensity),bn&&(Fe.setValue(A,"toneMappingExposure",w.toneMappingExposure),jt.needsLights&&Ie(wn,Wn),Tt&&$.fog===!0&&It.refreshFogUniforms(wn,Tt),It.refreshMaterialUniforms(wn,$,Q,F,p.state.transmissionRenderTarget[M.id]),Aa.upload(A,yn(jt),wn,C)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Aa.upload(A,yn(jt),wn,C),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Fe.setValue(A,"center",X.center),Fe.setValue(A,"modelViewMatrix",X.modelViewMatrix),Fe.setValue(A,"normalMatrix",X.normalMatrix),Fe.setValue(A,"modelMatrix",X.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Dn=$.uniformsGroups;for(let $s=0,Dr=Dn.length;$s<Dr;$s++){const Ks=Dn[$s];H.update(Ks,Gn),H.bind(Ks,Gn)}}return Gn}function Ie(M,V){M.ambientLightColor.needsUpdate=V,M.lightProbe.needsUpdate=V,M.directionalLights.needsUpdate=V,M.directionalLightShadows.needsUpdate=V,M.pointLights.needsUpdate=V,M.pointLightShadows.needsUpdate=V,M.spotLights.needsUpdate=V,M.spotLightShadows.needsUpdate=V,M.rectAreaLights.needsUpdate=V,M.hemisphereLights.needsUpdate=V}function Rt(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(M,V,W){Ct.get(M.texture).__webglTexture=V,Ct.get(M.depthTexture).__webglTexture=W;const $=Ct.get(M);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=W===void 0,$.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,V){const W=Ct.get(M);W.__webglFramebuffer=V,W.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(M,V=0,W=0){P=M,L=V,I=W;let $=!0,X=null,Tt=!1,Nt=!1;if(M){const Vt=Ct.get(M);if(Vt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(A.FRAMEBUFFER,null),$=!1;else if(Vt.__webglFramebuffer===void 0)C.setupRenderTarget(M);else if(Vt.__hasExternalTextures)C.rebindTextures(M,Ct.get(M.texture).__webglTexture,Ct.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Xt=M.depthTexture;if(Vt.__boundDepthTexture!==Xt){if(Xt!==null&&Ct.has(Xt)&&(M.width!==Xt.image.width||M.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(M)}}const te=M.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Nt=!0);const ee=Ct.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ee[V])?X=ee[V][W]:X=ee[V],Tt=!0):M.samples>0&&C.useMultisampledRTT(M)===!1?X=Ct.get(M).__webglMultisampledFramebuffer:Array.isArray(ee)?X=ee[W]:X=ee,_.copy(M.viewport),E.copy(M.scissor),U=M.scissorTest}else _.copy(St).multiplyScalar(Q).floor(),E.copy(Pt).multiplyScalar(Q).floor(),U=$t;if(lt.bindFramebuffer(A.FRAMEBUFFER,X)&&$&&lt.drawBuffers(M,X),lt.viewport(_),lt.scissor(E),lt.setScissorTest(U),Tt){const Vt=Ct.get(M.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+V,Vt.__webglTexture,W)}else if(Nt){const Vt=Ct.get(M.texture),te=V||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Vt.__webglTexture,W||0,te)}B=-1},this.readRenderTargetPixels=function(M,V,W,$,X,Tt,Nt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=Ct.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ht=Ht[Nt]),Ht){lt.bindFramebuffer(A.FRAMEBUFFER,Ht);try{const Vt=M.texture,te=Vt.format,ee=Vt.type;if(!ot.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=M.width-$&&W>=0&&W<=M.height-X&&A.readPixels(V,W,$,X,Ut.convert(te),Ut.convert(ee),Tt)}finally{const Vt=P!==null?Ct.get(P).__webglFramebuffer:null;lt.bindFramebuffer(A.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(M,V,W,$,X,Tt,Nt){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=Ct.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Nt!==void 0&&(Ht=Ht[Nt]),Ht){const Vt=M.texture,te=Vt.format,ee=Vt.type;if(!ot.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=M.width-$&&W>=0&&W<=M.height-X){lt.bindFramebuffer(A.FRAMEBUFFER,Ht);const Xt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Xt),A.bufferData(A.PIXEL_PACK_BUFFER,Tt.byteLength,A.STREAM_READ),A.readPixels(V,W,$,X,Ut.convert(te),Ut.convert(ee),0);const Me=P!==null?Ct.get(P).__webglFramebuffer:null;lt.bindFramebuffer(A.FRAMEBUFFER,Me);const Ee=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await Xm(A,Ee,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Xt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Tt),A.deleteBuffer(Xt),A.deleteSync(Ee),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,V=null,W=0){M.isTexture!==!0&&(Ta("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,M=arguments[1]);const $=Math.pow(2,-W),X=Math.floor(M.image.width*$),Tt=Math.floor(M.image.height*$),Nt=V!==null?V.x:0,Ht=V!==null?V.y:0;C.setTexture2D(M,0),A.copyTexSubImage2D(A.TEXTURE_2D,W,0,0,Nt,Ht,X,Tt),lt.unbindTexture()},this.copyTextureToTexture=function(M,V,W=null,$=null,X=0){M.isTexture!==!0&&(Ta("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,M=arguments[1],V=arguments[2],X=arguments[3]||0,W=null);let Tt,Nt,Ht,Vt,te,ee;W!==null?(Tt=W.max.x-W.min.x,Nt=W.max.y-W.min.y,Ht=W.min.x,Vt=W.min.y):(Tt=M.image.width,Nt=M.image.height,Ht=0,Vt=0),$!==null?(te=$.x,ee=$.y):(te=0,ee=0);const Xt=Ut.convert(V.format),Me=Ut.convert(V.type);C.setTexture2D(V,0),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,V.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,V.unpackAlignment);const Ee=A.getParameter(A.UNPACK_ROW_LENGTH),Ne=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Ln=A.getParameter(A.UNPACK_SKIP_PIXELS),Le=A.getParameter(A.UNPACK_SKIP_ROWS),jt=A.getParameter(A.UNPACK_SKIP_IMAGES),rn=M.isCompressedTexture?M.mipmaps[X]:M.image;A.pixelStorei(A.UNPACK_ROW_LENGTH,rn.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,rn.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ht),A.pixelStorei(A.UNPACK_SKIP_ROWS,Vt),M.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,X,te,ee,Tt,Nt,Xt,Me,rn.data):M.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,X,te,ee,rn.width,rn.height,Xt,rn.data):A.texSubImage2D(A.TEXTURE_2D,X,te,ee,Tt,Nt,Xt,Me,rn),A.pixelStorei(A.UNPACK_ROW_LENGTH,Ee),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ne),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ln),A.pixelStorei(A.UNPACK_SKIP_ROWS,Le),A.pixelStorei(A.UNPACK_SKIP_IMAGES,jt),X===0&&V.generateMipmaps&&A.generateMipmap(A.TEXTURE_2D),lt.unbindTexture()},this.copyTextureToTexture3D=function(M,V,W=null,$=null,X=0){M.isTexture!==!0&&(Ta("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,$=arguments[1]||null,M=arguments[2],V=arguments[3],X=arguments[4]||0);let Tt,Nt,Ht,Vt,te,ee,Xt,Me,Ee;const Ne=M.isCompressedTexture?M.mipmaps[X]:M.image;W!==null?(Tt=W.max.x-W.min.x,Nt=W.max.y-W.min.y,Ht=W.max.z-W.min.z,Vt=W.min.x,te=W.min.y,ee=W.min.z):(Tt=Ne.width,Nt=Ne.height,Ht=Ne.depth,Vt=0,te=0,ee=0),$!==null?(Xt=$.x,Me=$.y,Ee=$.z):(Xt=0,Me=0,Ee=0);const Ln=Ut.convert(V.format),Le=Ut.convert(V.type);let jt;if(V.isData3DTexture)C.setTexture3D(V,0),jt=A.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)C.setTexture2DArray(V,0),jt=A.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,V.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,V.unpackAlignment);const rn=A.getParameter(A.UNPACK_ROW_LENGTH),Re=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Gn=A.getParameter(A.UNPACK_SKIP_PIXELS),Ri=A.getParameter(A.UNPACK_SKIP_ROWS),bn=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Ne.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ne.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Vt),A.pixelStorei(A.UNPACK_SKIP_ROWS,te),A.pixelStorei(A.UNPACK_SKIP_IMAGES,ee),M.isDataTexture||M.isData3DTexture?A.texSubImage3D(jt,X,Xt,Me,Ee,Tt,Nt,Ht,Ln,Le,Ne.data):V.isCompressedArrayTexture?A.compressedTexSubImage3D(jt,X,Xt,Me,Ee,Tt,Nt,Ht,Ln,Ne.data):A.texSubImage3D(jt,X,Xt,Me,Ee,Tt,Nt,Ht,Ln,Le,Ne),A.pixelStorei(A.UNPACK_ROW_LENGTH,rn),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Re),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Gn),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ri),A.pixelStorei(A.UNPACK_SKIP_IMAGES,bn),X===0&&V.generateMipmaps&&A.generateMipmap(jt),lt.unbindTexture()},this.initRenderTarget=function(M){Ct.get(M).__webglFramebuffer===void 0&&C.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?C.setTextureCube(M,0):M.isData3DTexture?C.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?C.setTexture2DArray(M,0):C.setTexture2D(M,0),lt.unbindTexture()},this.resetState=function(){L=0,I=0,P=null,lt.reset(),ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===vd?"display-p3":"srgb",e.unpackColorSpace=Oe.workingColorSpace===Ya?"display-p3":"srgb"}}class Ir{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ce(t),this.near=e,this.far=n}clone(){return new Ir(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Sd extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class sx{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=sd,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Nn=new D;class za{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),o=ze(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new oi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new za(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class rd extends Ho{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let xo;const cr=new D,yo=new D,wo=new D,Mo=new kt,lr=new kt,Qp=new Ve,la=new D,dr=new D,da=new D,Of=new kt,ol=new kt,Bf=new kt;class zf extends dn{constructor(t=new rd){if(super(),this.isSprite=!0,this.type="Sprite",xo===void 0){xo=new Sn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sx(e,5);xo.setIndex([0,1,2,0,2,3]),xo.setAttribute("position",new za(n,3,0,!1)),xo.setAttribute("uv",new za(n,2,3,!1))}this.geometry=xo,this.material=t,this.center=new kt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),yo.setFromMatrixScale(this.matrixWorld),Qp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),wo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&yo.multiplyScalar(-wo.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;ha(la.set(-.5,-.5,0),wo,r,yo,s,o),ha(dr.set(.5,-.5,0),wo,r,yo,s,o),ha(da.set(.5,.5,0),wo,r,yo,s,o),Of.set(0,0),ol.set(1,0),Bf.set(1,1);let a=t.ray.intersectTriangle(la,dr,da,!1,cr);if(a===null&&(ha(dr.set(-.5,.5,0),wo,r,yo,s,o),ol.set(0,1),a=t.ray.intersectTriangle(la,da,dr,!1,cr),a===null))return;const c=t.ray.origin.distanceTo(cr);c<t.near||c>t.far||e.push({distance:c,point:cr.clone(),uv:ii.getInterpolation(cr,la,dr,da,Of,ol,Bf,new kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ha(i,t,e,n,s,o){Mo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(lr.x=o*Mo.x-s*Mo.y,lr.y=s*Mo.x+o*Mo.y):lr.copy(Mo),i.copy(t),i.x+=lr.x,i.y+=lr.y,i.applyMatrix4(Qp)}class on extends Pn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ei{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const d=n[s],h=n[s+1]-d,f=(r-d)/h;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new kt:new D);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,s=[],o=[],r=[],a=new D,c=new Ve;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new D)}o[0]=new D,r[0]=new D;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(vn(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(vn(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class bd extends Ei{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new kt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*d-f*u+this.aX,l=h*u+f*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class ox extends bd{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Ed(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,d,u){let h=(r-o)/l-(a-o)/(l+d)+(a-r)/d,f=(a-r)/d-(c-r)/(d+u)+(c-a)/u;h*=d,f*=d,s(r,a,h,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const ua=new D,rl=new Ed,al=new Ed,cl=new Ed;class t0 extends Ei{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%o]:(ua.subVectors(s[0],s[1]).add(s[0]),l=ua);const u=s[a%o],h=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(ua.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=ua),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(d),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),rl.initNonuniformCatmullRom(l.x,u.x,h.x,d.x,g,v,p),al.initNonuniformCatmullRom(l.y,u.y,h.y,d.y,g,v,p),cl.initNonuniformCatmullRom(l.z,u.z,h.z,d.z,g,v,p)}else this.curveType==="catmullrom"&&(rl.initCatmullRom(l.x,u.x,h.x,d.x,this.tension),al.initCatmullRom(l.y,u.y,h.y,d.y,this.tension),cl.initCatmullRom(l.z,u.z,h.z,d.z,this.tension));return n.set(rl.calc(c),al.calc(c),cl.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function kf(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function rx(i,t){const e=1-i;return e*e*t}function ax(i,t){return 2*(1-i)*i*t}function cx(i,t){return i*i*t}function xr(i,t,e,n){return rx(i,t)+ax(i,e)+cx(i,n)}function lx(i,t){const e=1-i;return e*e*e*t}function dx(i,t){const e=1-i;return 3*e*e*i*t}function hx(i,t){return 3*(1-i)*i*i*t}function ux(i,t){return i*i*i*t}function yr(i,t,e,n,s){return lx(i,t)+dx(i,e)+hx(i,n)+ux(i,s)}class e0 extends Ei{constructor(t=new kt,e=new kt,n=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new kt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(yr(t,s.x,o.x,r.x,a.x),yr(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class fx extends Ei{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(yr(t,s.x,o.x,r.x,a.x),yr(t,s.y,o.y,r.y,a.y),yr(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class n0 extends Ei{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class px extends Ei{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class i0 extends Ei{constructor(t=new kt,e=new kt,n=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new kt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(xr(t,s.x,o.x,r.x),xr(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class mx extends Ei{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(xr(t,s.x,o.x,r.x),xr(t,s.y,o.y,r.y),xr(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class s0 extends Ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],d=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(kf(a,c.x,l.x,d.x,u.x),kf(a,c.y,l.y,d.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new kt().fromArray(s))}return this}}var Hf=Object.freeze({__proto__:null,ArcCurve:ox,CatmullRomCurve3:t0,CubicBezierCurve:e0,CubicBezierCurve3:fx,EllipseCurve:bd,LineCurve:n0,LineCurve3:px,QuadraticBezierCurve:i0,QuadraticBezierCurve3:mx,SplineCurve:s0});class gx extends Ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hf[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Hf[s.type]().fromJSON(s))}return this}}class _x extends gx{constructor(t){super(),this.type="Path",this.currentPoint=new kt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new n0(this.currentPoint.clone(),new kt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new i0(this.currentPoint.clone(),new kt(t,e),new kt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new e0(this.currentPoint.clone(),new kt(t,e),new kt(n,s),new kt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new s0(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new bd(t,e,n,s,o,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Td extends Sn{constructor(t=[new kt(0,-.5),new kt(.5,0),new kt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=vn(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],d=1/e,u=new D,h=new kt,f=new D,g=new D,v=new D;let p=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=e;y++){const w=n+y*d*s,T=Math.sin(w),L=Math.cos(w);for(let I=0;I<=t.length-1;I++){u.x=t[I].x*T,u.y=t[I].y,u.z=t[I].x*L,r.push(u.x,u.y,u.z),h.x=y/e,h.y=I/(t.length-1),a.push(h.x,h.y);const P=c[3*I+0]*T,B=c[3*I+1],tt=c[3*I+0]*L;l.push(P,B,tt)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){const T=w+y*t.length,L=T,I=T+t.length,P=T+t.length+1,B=T+1;o.push(L,I,B),o.push(P,B,I)}this.setIndex(o),this.setAttribute("position",new Je(r,3)),this.setAttribute("uv",new Je(a,2)),this.setAttribute("normal",new Je(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Td(t.points,t.segments,t.phiStart,t.phiLength)}}class jn extends Td{constructor(t=1,e=1,n=4,s=8){const o=new _x;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new jn(t.radius,t.length,t.capSegments,t.radialSegments)}}class qi extends Sn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new D,d=new kt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){const f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(r[h]/t+1)/2,d.y=(r[h+1]/t+1)/2,c.push(d.x,d.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(a,3)),this.setAttribute("uv",new Je(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ft extends Sn{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const d=[],u=[],h=[],f=[];let g=0;const v=[],p=n/2;let m=0;y(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(f,2));function y(){const T=new D,L=new D;let I=0;const P=(e-t)/n;for(let B=0;B<=o;B++){const tt=[],_=B/o,E=_*(e-t)+t;for(let U=0;U<=s;U++){const O=U/s,k=O*c+a,Z=Math.sin(k),F=Math.cos(k);L.x=E*Z,L.y=-_*n+p,L.z=E*F,u.push(L.x,L.y,L.z),T.set(Z,P,F).normalize(),h.push(T.x,T.y,T.z),f.push(O,1-_),tt.push(g++)}v.push(tt)}for(let B=0;B<s;B++)for(let tt=0;tt<o;tt++){const _=v[tt][B],E=v[tt+1][B],U=v[tt+1][B+1],O=v[tt][B+1];t>0&&(d.push(_,E,O),I+=3),e>0&&(d.push(E,U,O),I+=3)}l.addGroup(m,I,0),m+=I}function w(T){const L=g,I=new kt,P=new D;let B=0;const tt=T===!0?t:e,_=T===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,p*_,0),h.push(0,_,0),f.push(.5,.5),g++;const E=g;for(let U=0;U<=s;U++){const k=U/s*c+a,Z=Math.cos(k),F=Math.sin(k);P.x=tt*F,P.y=p*_,P.z=tt*Z,u.push(P.x,P.y,P.z),h.push(0,_,0),I.x=Z*.5+.5,I.y=F*.5*_+.5,f.push(I.x,I.y),g++}for(let U=0;U<s;U++){const O=L+U,k=E+U;T===!0?d.push(k,k+1,O):d.push(k+1,k,O),B+=3}l.addGroup(m,B,T===!0?1:2),m+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ft(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xn extends ft{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Xn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ad extends Sn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),d(),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(o.slice(),3)),this.setAttribute("uv",new Je(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const w=new D,T=new D,L=new D;for(let I=0;I<e.length;I+=3)f(e[I+0],w),f(e[I+1],T),f(e[I+2],L),c(w,T,L,y)}function c(y,w,T,L){const I=L+1,P=[];for(let B=0;B<=I;B++){P[B]=[];const tt=y.clone().lerp(T,B/I),_=w.clone().lerp(T,B/I),E=I-B;for(let U=0;U<=E;U++)U===0&&B===I?P[B][U]=tt:P[B][U]=tt.clone().lerp(_,U/E)}for(let B=0;B<I;B++)for(let tt=0;tt<2*(I-B)-1;tt++){const _=Math.floor(tt/2);tt%2===0?(h(P[B][_+1]),h(P[B+1][_]),h(P[B][_])):(h(P[B][_+1]),h(P[B+1][_+1]),h(P[B+1][_]))}}function l(y){const w=new D;for(let T=0;T<o.length;T+=3)w.x=o[T+0],w.y=o[T+1],w.z=o[T+2],w.normalize().multiplyScalar(y),o[T+0]=w.x,o[T+1]=w.y,o[T+2]=w.z}function d(){const y=new D;for(let w=0;w<o.length;w+=3){y.x=o[w+0],y.y=o[w+1],y.z=o[w+2];const T=p(y)/2/Math.PI+.5,L=m(y)/Math.PI+.5;r.push(T,1-L)}g(),u()}function u(){for(let y=0;y<r.length;y+=6){const w=r[y+0],T=r[y+2],L=r[y+4],I=Math.max(w,T,L),P=Math.min(w,T,L);I>.9&&P<.1&&(w<.2&&(r[y+0]+=1),T<.2&&(r[y+2]+=1),L<.2&&(r[y+4]+=1))}}function h(y){o.push(y.x,y.y,y.z)}function f(y,w){const T=y*3;w.x=t[T+0],w.y=t[T+1],w.z=t[T+2]}function g(){const y=new D,w=new D,T=new D,L=new D,I=new kt,P=new kt,B=new kt;for(let tt=0,_=0;tt<o.length;tt+=9,_+=6){y.set(o[tt+0],o[tt+1],o[tt+2]),w.set(o[tt+3],o[tt+4],o[tt+5]),T.set(o[tt+6],o[tt+7],o[tt+8]),I.set(r[_+0],r[_+1]),P.set(r[_+2],r[_+3]),B.set(r[_+4],r[_+5]),L.copy(y).add(w).add(T).divideScalar(3);const E=p(L);v(I,_+0,y,E),v(P,_+2,w,E),v(B,_+4,T,E)}}function v(y,w,T,L){L<0&&y.x===1&&(r[w]=y.x-1),T.x===0&&T.z===0&&(r[w]=L/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ad(t.vertices,t.indices,t.radius,t.details)}}class Ka extends Ad{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ka(t.radius,t.detail)}}class qt extends Sn{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const d=[],u=new D,h=new D,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const y=[],w=m/n;let T=0;m===0&&r===0?T=.5/e:m===n&&c===Math.PI&&(T=-.5/e);for(let L=0;L<=e;L++){const I=L/e;u.x=-t*Math.cos(s+I*o)*Math.sin(r+w*a),u.y=t*Math.cos(r+w*a),u.z=t*Math.sin(s+I*o)*Math.sin(r+w*a),g.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),p.push(I+T,1-w),y.push(l++)}d.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const w=d[m][y+1],T=d[m][y],L=d[m+1][y],I=d[m+1][y+1];(m!==0||r>0)&&f.push(w,T,I),(m!==n-1||c<Math.PI)&&f.push(T,L,I)}this.setIndex(f),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(v,3)),this.setAttribute("uv",new Je(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Cn extends Sn{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],d=new D,u=new D,h=new D;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*o,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),h.subVectors(u,d).normalize(),c.push(h.x,h.y,h.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,y=(s+1)*f+g;r.push(v,p,y),r.push(p,m,y)}this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class pe extends Ho{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Dp,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function fa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function vx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xx(i){function t(s,o){return i[s]-i[o]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Vf(i,t,e){const n=i.length,s=new i.constructor(n);for(let o=0,r=0;r!==n;++o){const a=e[o]*t;for(let c=0;c!==t;++c)s[r++]=i[a+c]}return s}function o0(i,t,e,n){let s=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[s++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(t.push(o.time),e.push.apply(e,r)),o=i[s++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(t.push(o.time),r.toArray(e,e.length)),o=i[s++];while(o!==void 0);else do r=o[n],r!==void 0&&(t.push(o.time),e.push(r)),o=i[s++];while(o!==void 0)}class Za{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],o=e[n-1];t:{e:{let r;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=e[++n],t<s)break e}r=e.length;break n}if(!(t>=o)){const a=e[1];t<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=e[--n-1],t>=o)break e}r=n,n=0;break n}break t}for(;n<r;){const a=n+r>>>1;t<e[a]?r=a:n=a+1}if(s=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s;for(let r=0;r!==s;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class yx extends Za{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:So,endingEnd:So}}intervalChanged_(t,e,n){const s=this.parameterPositions;let o=t-2,r=t+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case bo:o=t,a=2*e-n;break;case Ua:o=s.length-2,a=e+s[o]-s[o+1];break;default:o=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case bo:r=t,c=2*n-e;break;case Ua:r=1,c=n+s[1]-s[0];break;default:r=t-1,c=e}const l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=o*d,this._offsetNext=r*d}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,p=v*g,m=-h*p+2*h*v-h*g,y=(1+h)*p+(-1.5-2*h)*v+(-.5+h)*g+1,w=(-1-f)*p+(1.5+f)*v+.5*g,T=f*p-f*v;for(let L=0;L!==a;++L)o[L]=m*r[d+L]+y*r[l+L]+w*r[c+L]+T*r[u+L];return o}}class r0 extends Za{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),u=1-d;for(let h=0;h!==a;++h)o[h]=r[l+h]*u+r[c+h]*d;return o}}class wx extends Za{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class Ti{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fa(e,this.TimeBufferType),this.values=fa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fa(t.times,Array),values:fa(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wx(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new r0(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new yx(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Da:e=this.InterpolantFactoryMethodDiscrete;break;case id:e=this.InterpolantFactoryMethodLinear;break;case Pc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return id;case this.InterpolantFactoryMethodSmooth:return Pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let o=0,r=s-1;for(;o!==s&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),t=!1;break}r=c}if(s!==void 0&&vx(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pc,o=t.length-1;let r=1;for(let a=1;a<o;++a){let c=!1;const l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{const u=a*n,h=u-n,f=u+n;for(let g=0;g!==n;++g){const v=e[u+g];if(v!==e[h+g]||v!==e[f+g]){c=!0;break}}}if(c){if(a!==r){t[r]=t[a];const u=a*n,h=r*n;for(let f=0;f!==n;++f)e[h+f]=e[u+f]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)e[c+l]=e[a+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=id;class Go extends Ti{constructor(t,e,n){super(t,e,n)}}Go.prototype.ValueTypeName="bool";Go.prototype.ValueBufferType=Array;Go.prototype.DefaultInterpolation=Da;Go.prototype.InterpolantFactoryMethodLinear=void 0;Go.prototype.InterpolantFactoryMethodSmooth=void 0;class a0 extends Ti{}a0.prototype.ValueTypeName="color";class Tr extends Ti{}Tr.prototype.ValueTypeName="number";class Mx extends Za{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e);let l=t*a;for(let d=l+a;l!==d;l+=4)Gi.slerpFlat(o,0,r,l-a,r,l,c);return o}}class Ja extends Ti{InterpolantFactoryMethodLinear(t){return new Mx(this.times,this.values,this.getValueSize(),t)}}Ja.prototype.ValueTypeName="quaternion";Ja.prototype.InterpolantFactoryMethodSmooth=void 0;class Wo extends Ti{constructor(t,e,n){super(t,e,n)}}Wo.prototype.ValueTypeName="string";Wo.prototype.ValueBufferType=Array;Wo.prototype.DefaultInterpolation=Da;Wo.prototype.InterpolantFactoryMethodLinear=void 0;Wo.prototype.InterpolantFactoryMethodSmooth=void 0;class ka extends Ti{}ka.prototype.ValueTypeName="vector";class wr{constructor(t="",e=-1,n=[],s=_d){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Mi(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let r=0,a=n.length;r!==a;++r)e.push(bx(n[r]).scale(s));const o=new this(t.name,t.duration,e,t.blendMode);return o.uuid=t.uuid,o}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let o=0,r=n.length;o!==r;++o)e.push(Ti.toJSON(n[o]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const o=e.length,r=[];for(let a=0;a<o;a++){let c=[],l=[];c.push((a+o-1)%o,a,(a+1)%o),l.push(0,1,0);const d=xx(c);c=Vf(c,1,d),l=Vf(l,1,d),!s&&c[0]===0&&(c.push(o),l.push(l[0])),r.push(new Tr(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],d=l.name.match(o);if(d&&d.length>1){const u=d[1];let h=s[u];h||(s[u]=h=[]),h.push(l)}}const r=[];for(const a in s)r.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return r}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,h,f,g,v){if(f.length!==0){const p=[],m=[];o0(f,p,m,g),p.length!==0&&v.push(new u(h,p,m))}},s=[],o=t.name||"default",r=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let u=0;u<l.length;u++){const h=l[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const f={};let g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let v=0;v<h[g].morphTargets.length;v++)f[h[g].morphTargets[v]]=-1;for(const v in f){const p=[],m=[];for(let y=0;y!==h[g].morphTargets.length;++y){const w=h[g];p.push(w.time),m.push(w.morphTarget===v?1:0)}s.push(new Tr(".morphTargetInfluence["+v+"]",p,m))}c=f.length*r}else{const f=".bones["+e[u].name+"]";n(ka,f+".position",h,"pos",s),n(Ja,f+".quaternion",h,"rot",s),n(ka,f+".scale",h,"scl",s)}}return s.length===0?null:new this(o,c,s,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const o=this.tracks[n];e=Math.max(e,o.times[o.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Sx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Tr;case"vector":case"vector2":case"vector3":case"vector4":return ka;case"color":return a0;case"quaternion":return Ja;case"bool":case"boolean":return Go;case"string":return Wo}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function bx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Sx(i.type);if(i.times===void 0){const e=[],n=[];o0(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const Gf={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Ex{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,o===!1&&s.onStart!==void 0&&s.onStart(d,r,a),o=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return l.push(d,u),this},this.removeHandler=function(d){const u=l.indexOf(d);return u!==-1&&l.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=l.length;u<h;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}}const Tx=new Ex;class Rd{constructor(t){this.manager=t!==void 0?t:Tx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Rd.DEFAULT_MATERIAL_NAME="__DEFAULT";class Ax extends Rd{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Gf.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=Er("img");function c(){d(),Gf.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(u){d(),s&&s(u),o.manager.itemError(t),o.manager.itemEnd(t)}function d(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class Ws extends Rd{constructor(t){super(t)}load(t,e,n,s){const o=new Pn,r=new Ax(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class ja extends dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ce(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Cd extends ja{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ce(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ll=new Ve,Wf=new D,Xf=new D;class Pd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wd,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Wf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wf),Xf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xf),e.updateMatrixWorld(),ll.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ll),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ll)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Rx extends Pd{constructor(){super(new Bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Oo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class qf extends ja{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Rx}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Yf=new Ve,hr=new D,dl=new D;class Cx extends Pd{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new kt(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),hr.setFromMatrixPosition(t.matrixWorld),n.position.copy(hr),dl.copy(n.position),dl.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(dl),n.updateMatrixWorld(),s.makeTranslation(-hr.x,-hr.y,-hr.z),Yf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yf)}}class _n extends ja{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Cx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Px extends Pd{constructor(){super(new Yp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Id extends ja{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new Px}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ix{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$f(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=$f();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function $f(){return performance.now()}class Lx{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,o,r;switch(e){case"quaternion":s=this._slerp,o=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,o=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,o=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=o,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,s=this.valueSize,o=t*s+s;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==s;++a)n[o+a]=n[a];r=e}else{r+=e;const a=e/r;this._mixBufferRegion(n,o,0,a,s)}this.cumulativeWeight=r}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,s=t*e+e,o=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,o<1){const c=e*this._origIndex;this._mixBufferRegion(n,s,c,1-o,e)}r>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let o=n,r=s;o!==r;++o)e[o]=e[s+o%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,o){if(s>=.5)for(let r=0;r!==o;++r)t[e+r]=t[n+r]}_slerp(t,e,n,s){Gi.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,o){const r=this._workIndex*o;Gi.multiplyQuaternionsFlat(t,r,t,e,t,n),Gi.slerpFlat(t,e,t,e,t,r,s)}_lerp(t,e,n,s,o){const r=1-s;for(let a=0;a!==o;++a){const c=e+a;t[c]=t[c]*r+t[n+a]*s}}_lerpAdditive(t,e,n,s,o){for(let r=0;r!==o;++r){const a=e+r;t[a]=t[a]+t[n+r]*s}}}const Ld="\\[\\]\\.:\\/",Dx=new RegExp("["+Ld+"]","g"),Dd="[^"+Ld+"]",Ux="[^"+Ld.replace("\\.","")+"]",Nx=/((?:WC+[\/:])*)/.source.replace("WC",Dd),Fx=/(WCOD+)?/.source.replace("WCOD",Ux),Ox=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dd),Bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dd),zx=new RegExp("^"+Nx+Fx+Ox+Bx+"$"),kx=["material","materials","bones","map"];class Hx{constructor(t,e,n){const s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ke{constructor(t,e,n){this.path=e,this.parsedPath=n||ke.parseTrackName(e),this.node=ke.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ke.Composite(t,e,n):new ke(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dx,"")}static parseTrackName(t){const e=zx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const o=n.nodeName.substring(s+1);kx.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let o=e.propertyIndex;if(t||(t=ke.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const r=t[s];if(r===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ke.Composite=Hx;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Vx{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;const o=e.tracks,r=o.length,a=new Array(r),c={endingStart:So,endingEnd:So};for(let l=0;l!==r;++l){const d=o[l].createInterpolant(null);a[l]=d,d.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=mm,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const s=this._clip.duration,o=t._clip.duration,r=o/s,a=s/o;t.warp(1,r,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const s=this._mixer,o=s.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=o,c[1]=o+n,l[0]=t/r,l[1]=e/r,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}const o=this._startTime;if(o!==null){const c=(t-o)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const r=this._updateTime(e),a=this._updateWeight(t);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case _m:for(let d=0,u=c.length;d!==u;++d)c[d].evaluate(r),l[d].accumulateAdditive(a);break;case _d:default:for(let d=0,u=c.length;d!==u;++d)c[d].evaluate(r),l[d].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let s=this.time+t,o=this._loopCount;const r=n===gm;if(t===0)return o===-1?s:r&&(o&1)===1?e-s:s;if(n===pm){o===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(o===-1&&(t>=0?(o=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),s>=e||s<0){const a=Math.floor(s/e);s-=e*a,o+=Math.abs(a);const c=this.repetitions-o;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,r)}else this._setEndings(!1,!1,r);this._loopCount=o,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(r&&(o&1)===1)return e-s}return s}_setEndings(t,e,n){const s=this._interpolantSettings;n?(s.endingStart=bo,s.endingEnd=bo):(t?s.endingStart=this.zeroSlopeAtStart?bo:So:s.endingStart=Ua,e?s.endingEnd=this.zeroSlopeAtEnd?bo:So:s.endingEnd=Ua)}_scheduleFading(t,e,n){const s=this._mixer,o=s.time;let r=this._weightInterpolant;r===null&&(r=s._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,c=r.sampleValues;return a[0]=o,c[0]=e,a[1]=o+t,c[1]=n,this}}const Gx=new Float32Array(1);class Wx extends qs{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,s=t._clip.tracks,o=s.length,r=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let d=l[c];d===void 0&&(d={},l[c]=d);for(let u=0;u!==o;++u){const h=s[u],f=h.name;let g=d[f];if(g!==void 0)++g.referenceCount,r[u]=g;else{if(g=r[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}const v=e&&e._propertyBindings[u].binding.parsedPath;g=new Lx(ke.create(n,f,v),h.ValueTypeName,h.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),r[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,s=t._clip.uuid,o=this._actionsByClip[s];this._bindAction(t,o&&o.knownActions[0]),this._addInactiveAction(t,s,n)}const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];o.useCount++===0&&(this._lendBinding(o),o.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.useCount===0&&(o.restoreOriginalState(),this._takeBackBinding(o))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const s=this._actions,o=this._actionsByClip;let r=o[e];if(r===void 0)r={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,o[e]=r;else{const a=r.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),r.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;const o=t._clip.uuid,r=this._actionsByClip,a=r[o],c=a.knownActions,l=c[c.length-1],d=t._byClipCacheIndex;l._byClipCacheIndex=d,c[d]=l,c.pop(),t._byClipCacheIndex=null;const u=a.actionByRoot,h=(t._localRoot||this._root).uuid;delete u[h],c.length===0&&delete r[o],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.referenceCount===0&&this._removeInactiveBinding(o)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_addInactiveBinding(t,e,n){const s=this._bindingsByRootAndName,o=this._bindings;let r=s[e];r===void 0&&(r={},s[e]=r),r[n]=t,t._cacheIndex=o.length,o.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,s=n.rootNode.uuid,o=n.path,r=this._bindingsByRootAndName,a=r[s],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[o],Object.keys(a).length===0&&delete r[s]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new r0(new Float32Array(2),new Float32Array(2),1,Gx),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,o=e[s];t.__cacheIndex=s,e[s]=t,o.__cacheIndex=n,e[n]=o}clipAction(t,e,n){const s=e||this._root,o=s.uuid;let r=typeof t=="string"?wr.findByName(s,t):t;const a=r!==null?r.uuid:t,c=this._actionsByClip[a];let l=null;if(n===void 0&&(r!==null?n=r.blendMode:n=_d),c!==void 0){const u=c.actionByRoot[o];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],r===null&&(r=l._clip)}if(r===null)return null;const d=new Vx(this,r,e,n);return this._bindAction(d,l),this._addInactiveAction(d,a,o),d}existingAction(t,e){const n=e||this._root,s=n.uuid,o=typeof t=="string"?wr.findByName(n,t):t,r=o?o.uuid:t,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,s=this.time+=t,o=Math.sign(t),r=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(s,t,o,r);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(r);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,s=this._actionsByClip,o=s[n];if(o!==void 0){const r=o.knownActions;for(let a=0,c=r.length;a!==c;++a){const l=r[a];this._deactivateAction(l);const d=l._cacheIndex,u=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=d,e[d]=u,e.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const r in n){const a=n[r].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,o=s[e];if(o!==void 0)for(const r in o){const a=o[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:dd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=dd);const gs=[{id:"cinema",facade:"art/facade_cinema.webp",interior:"art/int_cinema.webp",name:"سينما ليدو",blurb:"قلب البلد. سينما ليدو على الطريق، والفيلم اللي معروض اسمه «حدوتة».",x:0,z:-16,radius:14,enterLabel:"ادخل القاعة",hotspotLabel:"اتفرج على «حدوتة»",tour:1},{id:"gem",facade:"art/facade_gem.webp",interior:"art/int_museum.webp",name:"المتحف المصري الكبير",blurb:"المتحف بواجهته العالية، والأهرامات وراه على طول.",x:86,z:-64,radius:18,enterLabel:"ادخل القاعات",hotspotLabel:"شوف القناع الذهبي",tour:2},{id:"pyramids",facade:"art/facade_pyramids.webp",interior:"art/int_pyramid.webp",name:"الأهرامات",blurb:"تلات أهرام في الرملة، والقعدة هناك هادية والهوا حلو.",x:90,z:-150,radius:30,enterLabel:"ادخل الهرم",hotspotLabel:"افتح حجرة الملك",tour:3},{id:"mosque",facade:"art/facade_mosque.webp",interior:"art/int_mosque.webp",name:"مسجد نوري خطاب",blurb:"مسجد نوري خطاب بقبته ومنارتين، وساحته واسعة.",x:-56,z:-26,radius:14,enterLabel:"ادخل الجامع",hotspotLabel:"اقرا الفاتحة",tour:4},{id:"uni",facade:"art/facade_uni.webp",name:"جامعة الأزهر",blurb:"جامعة الأزهر بأقواسها وأروقتها، والمدينة الجامعية جنبها.",x:45,z:56,radius:16,enterLabel:"ادخل الجامعة",hotspotLabel:"اقعد في الحوش",tour:5},{id:"dorm",facade:"art/facade_dorm.webp",interior:"art/int_dorm.webp",name:"المدينة الجامعية",blurb:"المدينة الجامعية: عمارة طويلة بنور وبلكونات وشبابيك كتير.",x:95,z:42,radius:14,enterLabel:"ادخل الأوضة",hotspotLabel:"ذاكر شوية",tour:6},{id:"ashrafco",facade:"art/facade_ashrafco.webp",name:"أشرفكو للدهانات",blurb:"أشرفكو للدهانات: مخزن وعلب ألوان ورشّة، وريحة بوية حلوة.",x:24,z:74,radius:12,enterLabel:"ادخل المخزن",hotspotLabel:"اختار لون",tour:7},{id:"villa",facade:"art/facade_villa.webp",name:"فيلا إيمان",blurb:"البيت. فيلا واسعة بحوش وشجر وحمام سباحة، وإيمان قاعدة مستنياك.",x:-58,z:70,radius:16,enterLabel:"ادخل البيت",hotspotLabel:"قعدة في الحوش",tour:8},{id:"cafe",facade:"art/facade_cafe.webp",interior:"art/int_cafe.webp",name:"كافيه إيمي",blurb:"كافيه إيمي على الناصية: طربيزات برة وقعدة هادية مع إيمي.",x:-74,z:20,radius:12,enterLabel:"اقعد في الكافيه",hotspotLabel:"اطلب حاجة ساقعة",tour:9},{id:"park",facade:"art/facade_park.webp",interior:"art/int_park.webp",name:"مدينة الملاهي",blurb:"مدينة الملاهي: عجلة كبيرة بتلف، كاروسيل، وقطار صغير بيلف حوالين الحديقة.",x:-104,z:-58,radius:20,enterLabel:"ادخل المدينة",hotspotLabel:"اركب العجلة",tour:10},{id:"mall",facade:"art/facade_mall.webp",interior:"art/int_mall.webp",name:"مول إيمي",blurb:"مول إيمي: هدوم وإكسسوارات تلبّسها لإيمي وتغيّر شكلها.",x:26,z:130,radius:15,enterLabel:"ادخل المول",hotspotLabel:"غيّر هدوم إيمي",tour:11},{id:"nile",facade:"art/facade_nile.webp",interior:"art/int_nile.webp",name:"مرسى النيل",blurb:"مرسى النيل: فلوكة بشراع تلف بيها وتشوف المعالم من المية.",x:122,z:44,radius:14,enterLabel:"اركب الفلوكة",hotspotLabel:"لفة في النيل",tour:12},{id:"party",facade:"art/facade_party.webp",interior:"art/int_party.webp",name:"حفلة وسط البلد",blurb:"حفلة وسط البلد: مسرح وكشافات وحاجات ملوّنة، والدنيا بتبقى ليل.",x:9,z:16,radius:13,enterLabel:"ادخل الحفلة",hotspotLabel:"اطلع على المسرح",tour:13},{id:"rest",facade:"art/facade_rest.webp",interior:"art/int_rest.webp",name:"مطعم إيمي",blurb:"مطعم إيمي: افتح المطعم، استقبل الزباين، وخلّيه من مطعم صغير لمشهور.",x:-40,z:128,radius:14,enterLabel:"ادخل المطعم",hotspotLabel:"حضّر طلب",tour:null},{id:"zoo",facade:"art/facade_zoo.webp",interior:"art/int_zoo.webp",name:"حديقة الحيوانات",blurb:"حديقة الحيوانات: أسد وفيل وزرافة، تدخل وتتفرج وتطعمهم بإيدك.",x:80,z:124,radius:18,enterLabel:"ادخل الحديقة",hotspotLabel:"اطعم الزرافة",tour:null},{id:"station",facade:"art/facade_station.webp",interior:"art/int_station.webp",name:"محطة بنزين",blurb:"محطة بنزين: عبّي العربية واغسلها، والبنزين بيخلص من السواقة.",x:-20,z:112,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"عبّي بنزين",tour:null},{id:"bday",facade:"art/facade_bday.webp",interior:"art/int_bday.webp",name:"عيد ميلاد إيمي",blurb:"حفلة عيد ميلاد إيمي: كعكة وشموع وهدايا وبالونات.",x:52,z:98,radius:14,enterLabel:"ادخل الحفلة",hotspotLabel:"اطفي الشمع",tour:null},{id:"tower",facade:"art/facade_tower.webp",interior:"art/int_tower.webp",name:"برج القاهرة",blurb:"برج القاهرة: اطلع فوقه وشوف المدينة كلها من فوق.",x:-118,z:24,radius:16,enterLabel:"اطلع البرج",hotspotLabel:"شوف المدينة من فوق",tour:null},{id:"wed",facade:"art/facade_wed.webp",interior:"art/int_wed.webp",name:"جنينة الفرح",blurb:"جنينة الفرح: كوشة وكراسي وورد، ومكان تقول فيه لإيمي اللي في قلبك.",x:-104,z:150,radius:16,enterLabel:"ادخل الجنينة",hotspotLabel:"قول اللي في قلبك",tour:null},{id:"flat",facade:"art/facade_flat.webp",interior:"art/int_flat.webp",name:"شقة أحمد",blurb:"شقتك انت. بتفرشها باللي بتجمعه من اللعبة.",x:60,z:-40,radius:12,enterLabel:"ادخل الشقة",hotspotLabel:"رتّب الشقة",tour:null},{id:"train",facade:"art/facade_train.webp",interior:"art/int_train.webp",name:"محطة مصر",blurb:"محطة مصر: من هنا تركب القطر لإسكندرية، وتلف البحر والكورنيش وترجع.",x:100,z:80,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"اركب القطر",tour:null},{id:"airport",facade:"art/facade_airport.webp",interior:"art/int_airport.webp",name:"مطار القاهرة",blurb:"مطار القاهرة: من هنا تسافر إسكندرية وتشوف القلعة والمكتبة والكورنيش.",x:150,z:118,radius:20,enterLabel:"ادخل المطار",hotspotLabel:"اسافر إسكندرية",tour:null}],Xx=gs.filter(i=>i.tour).sort((i,t)=>i.tour-t.tour),Ud=i=>gs.find(t=>t.id===i),yi={title:"عالم إيمي",intro:["إنت أحمد، وإيمي معاك. امشي بالچويستيك اللي تحت شمال، واجري لو مستعجل.","الجولة ١٣ محطة. امشي على السهم، وكل محطة توصّلها بتاخد ٥ عملات.","تقدمك بيتحفظ لوحده، وتقدر تكمل من نفس المكان."],start:"ابدأ الجولة",resume:"كمّل من حيث ما وقفت؟",resumeYes:"كمّل",resumeNo:"من الأول",emyLines:["هوا الجو هنا حلو أوي، خدني نتمشى؟","بص على الأهرامات، كل مرة بشوفها بحس إني في حدوتة.","إحنا رايحين فين بعد كده؟","بحب المشي معاك في البلد.","لسه فاضل مشوار؟ خد وقتك، أنا مبسوطة."],loveTiers:["أصحاب","قريبين من بعض","إيمي بتحبك","قلب واحد"],exit:"اخرج"};function Ha(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Sn;let l=0;for(let d=0;d<i.length;++d){const u=i[d];let h=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,d),l+=f}}if(e){let d=0;const u=[];for(let h=0;h<i.length;++h){const f=i[h].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+d);d+=i[h].attributes.position.count}c.setIndex(u)}for(const d in o){const u=Kf(o[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,u)}for(const d in r){const u=r[d][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let h=0;h<u;++h){const f=[];for(let v=0;v<r[d].length;++v)f.push(r[d][v][h]);const g=Kf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(g)}}return c}function Kf(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const d=i[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=d.count*e}const r=new t(o),a=new oi(r,e,n);let c=0;for(let l=0;l<i.length;++l){const d=i[l];if(d.isInterleavedBufferAttribute){const u=c/e;for(let h=0,f=d.count;h<f;h++)for(let g=0;g<e;g++){const v=d.getComponent(h,g);a.setComponent(h+u,g,v)}}else r.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}const Us=14995624,hl=12757118,qx=12428156,Yx=2832194,ul=7030054,pa=3813414,Zf=[4156248,3104122,7162671,9062970,4873579];let ur=null;function $x(){if(ur)return ur;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,62);return e.addColorStop(0,"rgba(255,226,180,0.95)"),e.addColorStop(.35,"rgba(255,186,120,0.45)"),e.addColorStop(.7,"rgba(255,160,90,0.14)"),e.addColorStop(1,"rgba(255,150,80,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),ur=new on(i),ur.colorSpace=Se,ur}function Kx(i){let t=i*2654435761%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647)/2147483647}function Zx(i,t){const{w:e,h:n,d:s,kind:o="generic",seed:r=1,mat:a}=t,c=s/2,l=Kx(r),d=new Map,u=(E,U)=>{d.has(U)||d.set(U,[]),d.get(U).push(E)},h=(E,U,O,k,Z,F,Q)=>{const Y=new J(E,U,O);Y.translate(Z,F,Q),u(Y,k)},f=Zf[Math.floor(l()*Zf.length)],g=["cafe","mall","warehouse","gas","hall"].includes(o),v=n>=10;h(e+.24,1,s+.24,qx,0,.5,0);const p=Math.min(2.2,Math.max(1.5,e*.15)),m=2.75,y=(l()<.5?-1:1)*Math.min(e*.24,2.6);h(p,m,.16,4862756,y,m/2+.12,c-.12),h(p*.46,m-.12,.09,ul,y-p*.24,m/2+.12,c-.05),h(p*.46,m-.12,.09,ul,y+p*.24,m/2+.12,c-.05),h(.22,m+.32,.36,Us,y-p/2-.11,(m+.32)/2+.1,c-.06),h(.22,m+.32,.36,Us,y+p/2+.11,(m+.32)/2+.1,c-.06),h(p+.7,.36,.4,Us,y,m+.3,c-.04),h(p+.9,.16,.55,hl,y,.25,c+.2),h(p+1.3,.15,.95,Us,y,.13,c+.5);function w(E,U,O,k,Z){h(O,k,.14,Yx,E,U,c-.11),h(O+.34,.15,.34,Us,E,U-k/2-.075,c-.02),h(O+.26,.18,.28,Us,E,U+k/2+.09,c-.02),Z&&(h(O*.48,k*.98,.07,f,E-O*.73,U,c+.07),h(O*.48,k*.98,.07,f,E+O*.73,U,c+.07))}const T=Math.max(1,Math.floor((n-3.6)/3)),L=1,I=1.45;for(let E=0;E<T;E++){const U=1.75+E*3;if(U+I/2>n-1)break;const O=e-1.4,k=Math.max(2,Math.round(O/2.9));for(let Z=0;Z<k;Z++){const F=-O/2+O/(k-1||1)*Z;E===0&&Math.abs(F-y)<p*.5+L*.9||g&&E===0||w(F,U,L,I,l()>.35)}}if(g){const E=Math.min(e*.72,9);h(E,2,.12,2042419,0,1.35,c-.08),h(E+.4,.24,.34,ul,0,2.5,c+.04);const U=Math.min(e*.84,11);h(U,.12,1.7,10115658,0,2.95,c+.85);for(let O=0;O<5;O++){const k=U/5;h(k*.5,.13,1.72,15260092,-U/2+k*(O+.5),2.95,c+.85)}}if(v){const U=Math.min(e*.52,5.2);h(U,.18,1.25,Us,0,4.6,c+.62),h(U,.1,.12,pa,0,4.6+1.02,c+1.2);for(let O=-2;O<=2;O++)h(.07,.9,.07,pa,O*U/5,4.6+.56,c+1.2);h(.2,.5,1.2,hl,-U/2+.3,4.6-.3,c+.5),h(.2,.5,1.2,hl,U/2-.3,4.6-.3,c+.5)}const P=y+(y>0?-1:1)*(p/2+.95);h(.1,.1,.34,pa,P,3.02,c+.16),h(.26,.06,.26,pa,P,3.24,c+.34);const B=new x(new J(.19,.3,.19),a(16767392,{emissive:16757596,emissiveIntensity:.85,roughness:.4}));B.position.set(P,3.08,c+.34),i.add(B);const tt=$x(),_=new x(new Pe(2.9,3.4),new He({map:tt,color:16758903,transparent:!0,opacity:.55,blending:Io,depthWrite:!1,toneMapped:!1}));_.position.set(P-.35,2.3,c+.05),i.add(_);for(const[E,U]of d){const O=Ha(U,!1);if(!O)continue;const k=new x(O,a(E));k.castShadow=!0,k.receiveShadow=!0,i.add(k)}}class Qa extends x{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Bn;const n=this,s=e.color!==void 0?new ce(e.color):new ce(8355711),o=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,c=e.shader||Qa.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,d=new hs,u=new D,h=new D,f=new D,g=new Ve,v=new D(0,0,-1),p=new Be,m=new D,y=new D,w=new Be,T=new Ve,L=this.camera,I=new xs(o,r,{samples:l,type:ko}),P=new bi({name:c.name!==void 0?c.name:"unspecified",uniforms:Gp.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});P.uniforms.tDiffuse.value=I.texture,P.uniforms.color.value=s,P.uniforms.textureMatrix.value=T,this.material=P,this.onBeforeRender=function(B,tt,_){if(h.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(_.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),m.subVectors(h,f),m.dot(u)>0)return;m.reflect(u).negate(),m.add(h),g.extractRotation(_.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(f),y.subVectors(h,v),y.reflect(u).negate(),y.add(h),L.position.copy(m),L.up.set(0,1,0),L.up.applyMatrix4(g),L.up.reflect(u),L.lookAt(y),L.far=_.far,L.updateMatrixWorld(),L.projectionMatrix.copy(_.projectionMatrix),T.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),T.multiply(L.projectionMatrix),T.multiply(L.matrixWorldInverse),T.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(u,h),d.applyMatrix4(L.matrixWorldInverse),p.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const E=L.projectionMatrix;w.x=(Math.sign(p.x)+E.elements[8])/E.elements[0],w.y=(Math.sign(p.y)+E.elements[9])/E.elements[5],w.z=-1,w.w=(1+E.elements[10])/E.elements[14],p.multiplyScalar(2/p.dot(w)),E.elements[2]=p.x,E.elements[6]=p.y,E.elements[10]=p.z+1-a,E.elements[14]=p.w,n.visible=!1;const U=B.getRenderTarget(),O=B.xr.enabled,k=B.shadowMap.autoUpdate;B.xr.enabled=!1,B.shadowMap.autoUpdate=!1,B.setRenderTarget(I),B.state.buffers.depth.setMask(!0),B.autoClear===!1&&B.clear(),B.render(tt,L),B.xr.enabled=O,B.shadowMap.autoUpdate=k,B.setRenderTarget(U);const Z=_.viewport;Z!==void 0&&B.state.viewport(Z),n.visible=!0},this.getRenderTarget=function(){return I},this.dispose=function(){I.dispose(),n.material.dispose()}}}Qa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};const fl={width:18,streetZ:20,houseFrontZ:8,plateCropBottom:.2285,gateHole:{u0:.4167,u1:.6185,vTop:.453}};function At(i,t={}){return new pe({color:i,roughness:.9,metalness:.02,...t})}function ut(i,t,e,n,s){const o=new x(new J(i,t,e),At(n,s));return o.castShadow=!0,o.receiveShadow=!0,o}let Ns=null;function Jf(){if(Ns)return Ns;const i=512,t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d");e.fillStyle="#cbb08a",e.fillRect(0,0,i,i);for(let n=0;n<90;n++){const s=Math.random()*i,o=Math.random()*i,r=40+Math.random()*90,a=.012+Math.random()*.022,c=Math.random()>.45,l=e.createRadialGradient(s,o,0,s,o,r);l.addColorStop(0,c?`rgba(126,102,72,${a})`:`rgba(230,214,186,${a})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,o,r,0,Math.PI*2),e.fill()}for(let n=0;n<900;n++)e.fillStyle=`rgba(96,78,56,${.015+Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*i,1.4,1.4);return Ns=new on(t),Ns.colorSpace=Se,Ns.wrapS=Ns.wrapT=Ke,Ns}let ns=null;function Jx(){if(ns)return ns;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#a8916f",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*32,o=n*64+s-32,r=e*64,a=158+(e*7+n*5)%4*9;t.fillStyle=`rgb(${a},${a-18},${a-52})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(104,86,62,0.55)",t.fillRect(o,r,64,2),t.fillRect(o,r,2,64)}return ns=new on(i),ns.colorSpace=Se,ns.wrapS=ns.wrapT=Ke,ns.repeat.set(9,7),ns}let is=null;function jx(){if(is)return is;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#d8c7a4",t.fillRect(0,0,128,128);const e=["#4a6f7a","#7d5560","#cdbb98","#41665c","#6f8f96","#a8825f"];let n=7;const s=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<128;o+=8)for(let r=0;r<128;r+=8){const a=e[Math.floor(s()*e.length)];t.fillStyle=s()<.08?"#b9a684":a,t.fillRect(o+1,r+1,6,6),t.fillStyle=`rgba(20,16,12,${.05+s()*.16})`,t.fillRect(o+1,r+1,6,6)}return is=new on(i),is.colorSpace=Se,is.wrapS=is.wrapT=Ke,is.repeat.set(16,3),is}function Qx(i=2.5,t=.62){const n=new Pe(t,i,1,5),s=n.attributes.position;for(let o=0;o<s.count;o++){const a=(s.getY(o)+i/2)/i;s.setX(o,s.getX(o)*(1-a*.72)),s.setZ(o,-a*a*i*.42)}return n.computeVertexNormals(),n.translate(0,i/2,0),n}function jf(i,t,e=6){const n=new Qt;n.position.set(i,0,t);const s=new x(new ft(.17,.3,e,8),At(9071172));s.position.y=e/2,s.castShadow=!0,n.add(s);const o=At(4156218,{side:nn}),r=new x(new qt(.34,8,6),At(4878138));r.position.y=e+.1,r.castShadow=!0,n.add(r);const a=11;for(let c=0;c<a;c++){const l=c/a*Math.PI*2+(c%2?.12:0),d=c%3===0,u=d?3:2.4,h=new Qt;h.position.set(0,e+.12,0),h.rotation.y=l;const f=new x(Qx(u,d?.7:.56),o);f.rotation.x=d?1.25:.85,f.castShadow=!0,h.add(f),n.add(h)}return n}let ss=null;function ty(){if(ss)return ss;const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#3f9fbe",t.fillRect(0,0,256,256);for(let e=0;e<90;e++){const n=e*37%256,s=40+e*53%150,o=e*71%256;t.strokeStyle=e%3===0?"rgba(226,248,252,0.30)":"rgba(28,104,128,0.22)",t.lineWidth=1+e%3,t.beginPath(),t.moveTo(o,n),t.bezierCurveTo(o+s*.3,n-5,o+s*.6,n+5,o+s,n),t.stroke()}return ss=new on(i),ss.colorSpace=Se,ss.wrapS=ss.wrapT=Ke,ss.repeat.set(2.5,3.5),ss}function ey({group:i,addCollider:t,toWorld:e,addInterior:n}){const{width:s,streetZ:o,houseFrontZ:r}=fl,a=s/2,c=s/1.5,l=fl.plateCropBottom,d=c*(1-l),u=fl.gateHole,h=-.01760000000000006*s,f=(u.u0-.5)*s+h,g=(u.u1-.5)*s+h,v=(u.vTop-l)*c,p=-a+h,m=a+h,y=.6,w=new Ws().load("/emy-world-3d/art/villa_front_wide.webp");w.colorSpace=Se,w.wrapS=w.wrapT=xn;const T=At(10980454),L=(R,b,z,q,j,wt,Kt,Zt,Dt,oe)=>{const $e=new Pe(b-R,q-z);let qe;if(oe)qe=new x($e,T),qe.rotation.y=Math.PI;else{const an=w.clone();an.needsUpdate=!0,an.wrapS=an.wrapT=xn,an.repeat.set(wt-j,Zt-Kt),an.offset.set(j,Kt),qe=new x($e,new He({map:an,toneMapped:!1}))}qe.position.set((R+b)/2,(z+q)/2,Dt),qe.receiveShadow=!oe,i.add(qe)};L(p,f,0,d,0,u.u0,l,1,o),L(g,m,0,d,u.u1,1,l,1,o),L(f,g,v,d,u.u0,u.u1,u.vTop,1,o),L(p,f,0,d,0,1,0,1,o-y,!0),L(g,m,0,d,0,1,0,1,o-y,!0),L(f,g,v,d,0,1,0,1,o-y,!0);const I=(R,b,z,q,j)=>{const wt=new x(new Pe(R,b),T);wt.rotation.y=j,wt.position.set(z,q,o-y/2),i.add(wt)};I(y,v,f,v/2,Math.PI/2),I(y,v,g,v/2,-Math.PI/2);const P=new x(new Pe(g-f,y),T);P.rotation.x=Math.PI/2,P.position.set((f+g)/2,v,o-y/2),i.add(P),[[p,f],[g,m]].forEach(([R,b])=>{const z=e((R+b)/2,o-y/2);t(z.x,z.z,b-R,y+.2)});const B=At(2369068,{metalness:.5,roughness:.5}),tt=v-.1,_=(g-f)/2;[-1,1].forEach(R=>{const b=new Qt;b.position.set(R<0?f+.05:g-.05,0,o-.16),b.rotation.y=-R*1.18;for(let z=0;z<7;z++){const q=new x(new J(.05,tt,.05),B);q.position.set(-R*(.14+z*(_-.28)/6),tt/2+.04,0),q.castShadow=!0,b.add(q)}[.3,tt*.55,tt-.16].forEach(z=>{const q=new x(new J(_-.14,.06,.05),B);q.position.set(-R*_/2,z,0),b.add(q)}),i.add(b)});const E=o-r,U=new x(new J(s-1.2,.16,E),new pe({map:Jx(),roughness:1}));U.position.set(0,.08,(o+r)/2),U.receiveShadow=!0,i.add(U);const O=-4.35,k=At(14074266,{roughness:.9}),Z=At(5128233,{roughness:.97}),F=o-y,Q=new x(new Pe(1.7,2),Z);Q.position.set(O,1.05,F+.02),i.add(Q),[-1,1].forEach(R=>{const b=ut(.22,2.15,.14,12560256);b.position.set(O+R*.96,1.075,F-.05),i.add(b);const z=ut(.3,.22,.2,11573874);z.position.set(O+R*.96,.11,F-.08),i.add(z)});const Y=new x(new ft(1.07,1.07,.14,22,1,!1,0,Math.PI),k);Y.rotation.x=Math.PI/2,Y.position.set(O,2.15,F-.05),i.add(Y);const ht=new x(new ft(.86,.86,.1,20,1,!1,0,Math.PI),Z);ht.rotation.x=Math.PI/2,ht.position.set(O,2.15,F+.02),i.add(ht);const St=At(3498031,{roughness:.9}),Pt=At(4485178,{roughness:.9}),$t=At(5340485,{roughness:.9});for(let R=0;R<76;R++){const b=R/75,z=.4+b*2.7,q=1.25*(1-b*.72),j=Math.sin(R*2.3)*q+Math.sin(R*.7)*.25,wt=.062+R*7%6*.015,Kt=new x(new qt(wt,6,4),[St,Pt,$t][R%3]);Kt.position.set(-5.9+j,z,F-.14-R*3%5*.055),Kt.scale.set(1,.72,.5),Kt.rotation.set(.3*Math.sin(R),R*.7,.4*Math.cos(R*1.3)),i.add(Kt)}const ne=ut(1.7,.09,.46,13087114);ne.position.set(O,.45,F-.62),i.add(ne),[-.62,.62].forEach(R=>{const b=ut(.16,.42,.4,11771256);b.position.set(O+R,.21,F-.62),i.add(b)});const nt=O+1.12,xt=F-.34,Lt=3092276,Ot=ut(.05,.44,.3,Lt);Ot.position.set(nt,2.36,F-.14),i.add(Ot);const re=ut(.05,.05,.32,Lt);re.position.set(nt,2.6,F-.26),i.add(re);const Yt=new x(new Xn(.2,.14,4),At(Lt,{metalness:.5,roughness:.6}));Yt.rotation.y=Math.PI/4,Yt.position.set(nt,2.53,xt),i.add(Yt);const fe=ut(.26,.04,.26,Lt);fe.position.set(nt,2.17,xt),i.add(fe),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([R,b])=>{const z=ut(.024,.34,.024,Lt);z.position.set(nt+R*.1,2.35,xt+b*.1),i.add(z)});const _e=new x(new J(.16,.3,.16),new pe({color:16768174,emissive:16755023,emissiveIntensity:.26,roughness:.55,transparent:!0,opacity:.8}));_e.position.set(nt,2.35,xt),i.add(_e);const he=new x(new qt(.028,8,6),At(Lt));he.position.set(nt,2.62,xt),i.add(he);const A=new _n(16761478,2.6,6,2);A.position.set(nt,2.3,xt-.18),i.add(A);const pt=Jf();pt.repeat.set(1.35,.62);const it=new pe({map:pt,roughness:.95}),ot={"-1":3.5,1:1.45};[-1,1].forEach(R=>{const b=ot[String(R)],z=new x(new J(.5,b,E),it);z.position.set(R*(a-.9),b/2,(o+r)/2),z.castShadow=!0,z.receiveShadow=!0,i.add(z);const q=ut(.6,.26,E,10125401);q.position.set(R*(a-.9),.13,(o+r)/2),i.add(q);const j=ut(.66,.12,E,12757892);j.position.set(R*(a-.9),b+.06,(o+r)/2),i.add(j);const wt=e(R*(a-.9),(o+r)/2);t(wt.x,wt.z,.6,E)});const lt=new Qt;lt.position.set(0,0,14.4);const bt=3.6,Ct=5,C=.45,S=new Qa(new Pe(bt,Ct),{clipBias:.004,textureWidth:384,textureHeight:384,color:4025206});S.rotation.x=-Math.PI/2,S.position.y=.26,lt.add(S);const N=new x(new Pe(bt,Ct),new He({map:ty(),transparent:!0,opacity:.34,depthWrite:!1}));N.rotation.x=-Math.PI/2,N.position.y=.272,lt.add(N);const rt=N.material.map,mt=()=>{const R=performance.now();rt.offset.x=R*45e-6%1,rt.offset.y=R*28e-6%1,N.material.opacity=.3+Math.sin(R*7e-4)*.08,requestAnimationFrame(mt)};requestAnimationFrame(mt);const ct=new pe({map:jx(),roughness:.85}),zt=.34;[[C,zt,Ct+C*2,-2.025,0],[C,zt,Ct+C*2,bt/2+C/2,0],[bt,zt,C,0,Ct/2+C/2],[bt,zt,C,0,-2.725]].forEach(([R,b,z,q,j])=>{const wt=new x(new J(R,b,z),ct);wt.position.set(q,b/2,j),wt.castShadow=!0,wt.receiveShadow=!0,lt.add(wt)});const at=new He({color:3099216});[[bt+.1,.06,0,-2.53],[bt+.1,.06,0,Ct/2+.03],[.06,Ct,-1.83,0],[.06,Ct,bt/2+.03,0]].forEach(([R,b,z,q])=>{const j=new x(new J(R,.04,b),at);j.position.set(z,zt-.01,q),lt.add(j)}),i.add(lt);const de=e(0,14.4);t(de.x,de.z,bt+C*2,Ct+C*2),[-1,1].forEach(R=>{const b=ut(1.9,.06,E-.6,13218959);b.position.set(R*3.35,.19,(o+r)/2),i.add(b)}),[[-7.7,16.2],[-7.9,18.9],[7.6,17]].forEach(([R,b])=>{const z=jf(R,b,6.5);i.add(z);const q=e(R,b);t(q.x,q.z,.8,.8)}),[[-4.4,18.6],[4.4,18.6]].forEach(([R,b])=>{const z=new x(new ft(.5,.36,.8,10),At(11036490));z.position.set(R,.4,b),z.castShadow=!0,i.add(z);const q=[4156216,4880962,3498031,5340485];for(let j=0;j<9;j++){const wt=j/9*Math.PI*2+j%3*.3,Kt=.28+j*5%4*.045,Zt=new x(new qt(Kt,8,6),At(q[j%4]));Zt.position.set(R+Math.cos(wt)*.22,1.05+j*3%5*.055,b+Math.sin(wt)*.22),Zt.scale.set(1,.72,1),Zt.rotation.set(.4*Math.sin(wt),wt,.3*Math.cos(wt)),Zt.castShadow=!0,i.add(Zt)}});const Mt=At(11036490),dt=At(5208644);At(11023710);const st=(R,b,z=1)=>{const q=new Qt;q.position.set(R,0,b);const j=new x(new ft(.42*z,.3*z,.72*z,12),Mt);j.position.y=.36*z,j.castShadow=!0,q.add(j);const wt=[4156216,4880962,3498031];for(let Zt=0;Zt<11;Zt++){const Dt=new x(new qt(.22*z,8,6),At(wt[Zt%3])),oe=Zt/11*Math.PI*2+Zt%4*.2,$e=(.78+Zt*7%6/10*.5)*z;Dt.position.set(Math.cos(oe)*(.16+Zt*3%5/40)*z,$e,Math.sin(oe)*(.16+Zt*5%5/40)*z),Dt.scale.set(1,.55,.8),Dt.rotation.set(.5*Math.sin(oe),-oe,.4*Math.cos(oe)),Dt.castShadow=!0,q.add(Dt)}for(let Zt=0;Zt<3;Zt++){const Dt=new x(new qt(.2*z,8,6),dt),oe=Zt/3*Math.PI*2+.6;Dt.position.set(Math.cos(oe)*.13*z,(1.05+Zt%2*.14)*z,Math.sin(oe)*.13*z),Dt.scale.set(1,.75,1),q.add(Dt)}i.add(q);const Kt=e(R,b);t(Kt.x,Kt.z,.9*z,.9*z)};[[-6.4,18.3,1],[-6.7,15.6,.85],[-6.4,12.9,1.1],[6.2,18.2,.9],[6.5,12.4,1]].forEach(([R,b,z])=>st(R,b,z));const yt=13877408,gt=9071172;[[3.4,15.2],[3.4,13.3]].forEach(([R,b])=>{const z=new Qt;z.position.set(R,0,b),z.rotation.y=-.06;const q=ut(.76,.09,2,gt);q.position.y=.34,z.add(q);const j=ut(.66,.1,1.3,yt,{roughness:.95});j.position.set(0,.44,.32),z.add(j);const wt=ut(.66,.1,.82,yt,{roughness:.95});wt.position.set(0,.66,-.66),wt.rotation.x=.62,z.add(wt),[-1,1].forEach(Kt=>{const Zt=ut(.06,.06,2,gt);Zt.position.set(Kt*.36,.44,0),z.add(Zt)}),[[-.3,.86],[.3,.86],[-.3,-.86],[.3,-.86]].forEach(([Kt,Zt])=>{const Dt=ut(.07,.34,.07,gt);Dt.position.set(Kt,.17,Zt),z.add(Dt)}),i.add(z)});const Wt=8,Ut=15,ae=r-Ut,H={uA:.4362,uB:1,vA:.5166,vB:1},et=Wt*2*(H.vB-H.vA)*1024/((H.uB-H.uA)*1536),_t={x0:-5.23,x1:-3.47,top:2.9},K=new Ws().load("/emy-world-3d/art/villa_courtyard.webp");K.colorSpace=Se,K.wrapS=K.wrapT=xn,((R,b,z,q,j,wt,Kt,Zt,Dt,oe,$e,qe,an)=>{const ri=Tn=>Kt+(Tn-b)/(z-b)*(Zt-Kt),Ac=Tn=>Dt+Tn/q*(oe-Dt),tr=(Tn,ai,As,kr,Hr,er,Hu,F0,O0,B0)=>{const Vu=new Pe(ai-Tn,kr-As);let nr;if(B0)nr=new x(Vu,T),nr.rotation.y=Math.PI;else{const io=R.clone();io.needsUpdate=!0,io.wrapS=io.wrapT=xn,io.repeat.set(er-Hr,F0-Hu),io.offset.set(Hr,Hu),nr=new x(Vu,new He({map:io,toneMapped:!1}))}nr.position.set((Tn+ai)/2,(As+kr)/2,O0),i.add(nr)};[!1,!0].forEach(Tn=>{const ai=Tn?j-wt:j;tr(b,$e,0,q,Kt,ri($e),Dt,oe,ai,Tn),tr(qe,z,0,q,ri(qe),Zt,Dt,oe,ai,Tn),tr($e,qe,an,q,ri($e),ri(qe),Ac(an),oe,ai,Tn)});const ku=(Tn,ai,As,kr,Hr)=>{const er=new x(new Pe(Tn,ai),T);er.rotation.y=Hr,er.position.set(As,kr,j-wt/2),i.add(er)};ku(wt,an,$e,an/2,Math.PI/2),ku(wt,an,qe,an/2,-Math.PI/2);const Rc=new x(new Pe(qe-$e,wt),T);Rc.rotation.x=Math.PI/2,Rc.position.set(($e+qe)/2,an,j-wt/2),i.add(Rc),[[b,$e],[qe,z]].forEach(([Tn,ai])=>{const As=e((Tn+ai)/2,j-wt/2);t(As.x,As.z,ai-Tn,wt+.2)})})(K,-Wt,Wt,et,r,.4,H.uA,H.uB,H.vA,H.vB,_t.x0,_t.x1,_t.top);const Gt=Ut+7,se=ut(Wt*2,.35,Gt,10125148);se.position.set(0,et+.15,(r+ae)/2-.35-3.5),i.add(se);const Jt=ut(Wt*2+.1,.4,Gt+.1,15259828);Jt.position.set(0,et-.25,(r+ae)/2-.4-3.5),i.add(Jt);const ue=ut(Wt*2-.4,.2,1.8,14205856);ue.position.set(0,.1,r+.9),ue.receiveShadow=!0,i.add(ue),[-1,1].forEach(R=>{const b=ut(.14,_t.top,.56,12559484);b.position.set(R<0?_t.x0+.07:_t.x1-.07,_t.top/2,r-.2),i.add(b)});const je=ut(_t.x1-_t.x0,.16,.56,12559484);je.position.set((_t.x0+_t.x1)/2,_t.top-.08,r-.2),i.add(je);const Te=_t.x1-_t.x0-.14,We=_t.top-.26,Xe=.07,Vn=6965803,qn=9069112,Yn={roughness:.32,metalness:.72},ve=new Qt;ve.position.set(_t.x0+.07,.02,r-.12),ve.rotation.y=-1.02;const hn=ut(Te,We,Xe,Vn,{roughness:.74});hn.position.set(-Te/2,We/2,0),ve.add(hn),[[Te*.6,We*.3,-Te/2,We*.3],[Te*.6,We*.4,-Te/2,We*.72]].forEach(([R,b,z,q])=>{[-1,1].forEach(j=>{const wt=ut(R,b,.022,qn,{roughness:.8});wt.position.set(z,q,j*(Xe/2+.004)),ve.add(wt)})}),[-1,1].forEach(R=>{const b=R*(Xe/2+.008),z=10516549;[-1,1].forEach(q=>{const j=ut(.075,We,.016,z);j.position.set(q<0?-.037:-1.5830000000000002,We/2,b),ve.add(j)}),[.06,We*.52,We-.05].forEach(q=>{const j=ut(Te,.07,.016,z);j.position.set(-Te/2,q,b),ve.add(j)})});const tn=ut(.014,We-.06,Xe+.02,11569746);tn.position.set(-Te,We/2,0),ve.add(tn),[-1,1].forEach(R=>{const b=ut(.1,.24,.014,11569982,Yn);b.position.set(-1.4700000000000002,1.04,R*(Xe/2+.018)),ve.add(b);const z=ut(.13,.032,.032,11569982,Yn);z.position.set(-1.4100000000000001,1.04,R*(Xe/2+.048)),ve.add(z)}),i.add(ve);const yn=(_t.x0+_t.x1)/2,be=new _n(16770236,42,24,2);be.position.set(yn,4.2,r+6),i.add(be);const Ae=new _n(16767398,12,18,2);Ae.position.set(yn,1.9,r+3.2),i.add(Ae);const Ie=new _n(16765602,3,9,2);Ie.position.set(yn,2.6,r-2.2),i.add(Ie);const Rt=Wt,M=ae,V=r,W=3.9,$=.35;if(n){const R=e(-Rt,M),b=e(Rt,V);n(Math.min(R.x,b.x),Math.max(R.x,b.x),Math.min(R.z,b.z),Math.max(R.z,b.z),3.9)}const X=(()=>{const R=document.createElement("canvas");R.width=R.height=512;const b=R.getContext("2d"),z=7,q=512/z;for(let wt=0;wt<z;wt++){const Kt=.88+Math.random()*.24;b.fillStyle=`rgb(${Math.round(150*Kt)},${Math.round(104*Kt)},${Math.round(66*Kt)})`,b.fillRect(0,wt*q,512,q);for(let Zt=0;Zt<26;Zt++){b.strokeStyle=`rgba(88,58,34,${.04+Math.random()*.07})`,b.lineWidth=1;const Dt=wt*q+Math.random()*q;b.beginPath(),b.moveTo(0,Dt);for(let oe=0;oe<=512;oe+=32)b.lineTo(oe,Dt+Math.sin(oe*.014+wt*2)*1.6);b.stroke()}b.fillStyle="rgba(58,36,20,0.5)",b.fillRect(wt*.29%1*512,wt*q,2,q),b.fillStyle="rgba(52,32,18,0.45)",b.fillRect(0,wt*q,512,2)}const j=new on(R);return j.colorSpace=Se,j.wrapS=j.wrapT=Ke,j.repeat.set(Rt*2/1.4,(V-M)/3),j})(),Tt=new x(new J(Rt*2,.2,V-M),new pe({map:X,roughness:.72}));Tt.position.set(0,.1,(V+M)/2-.3),Tt.receiveShadow=!0,i.add(Tt);const Nt=(()=>{const R=document.createElement("canvas");R.width=R.height=256;const b=R.getContext("2d"),z=b.createRadialGradient(128,128,10,128,128,176);z.addColorStop(0,"#efe0c2"),z.addColorStop(.55,"#d9c6a4"),z.addColorStop(1,"#b39a78"),b.fillStyle=z,b.fillRect(0,0,256,256);const q=new on(R);return q.colorSpace=Se,q})(),Ht=new x(new J(Rt*2+.4,.24,V-M-.9),new pe({map:Nt,roughness:.95,emissive:14272164,emissiveIntensity:.34}));Ht.position.set(0,W,(V+M)/2-.45),i.add(Ht);const Vt=V-M,te=(V+M)/2,ee=Jf().clone();ee.needsUpdate=!0,ee.wrapS=ee.wrapT=Ke,ee.repeat.set(1.1,.9);const Xt=new pe({map:ee,bumpMap:ee,bumpScale:.045,color:16777215,roughness:.95});[-1,1].forEach(R=>{const b=new x(new J($,et,Vt),Xt);b.position.set(R*Rt,et/2,te),b.receiveShadow=!0,i.add(b);const z=e(R*Rt,te);t(z.x,z.z,$+.1,Vt)});const Me=5.7,Ee=1.4,Ne=2.3,Ln=Me-Ee/2,Le=Me+Ee/2;for(const[R,b]of[[-Rt,Ln],[Le,Rt]]){const z=b-R,q=new x(new J(z,et,$),Xt);q.position.set((R+b)/2,et/2,M),q.receiveShadow=!0,i.add(q);const j=e((R+b)/2,M);t(j.x,j.z,z,$+.1)}const jt=new x(new J(Ee,et-Ne,$),Xt);jt.position.set(Me,(et+Ne)/2,M),jt.receiveShadow=!0,i.add(jt);const rn=At(13349261,{roughness:.95});[-1,1].forEach(R=>{const b=new x(new J(.05,Ne,$+.04),rn);b.position.set(Me+R*(Ee/2-.025),Ne/2,M),i.add(b)});const Re=new x(new J(Ee,.05,$+.04),rn);Re.position.set(Me,Ne-.025,M),i.add(Re);const Gn=At(7031342,{roughness:.7});[-1,1].forEach(R=>{const b=new x(new J(.09,Ne+.09,.06),Gn);b.position.set(Me+R*(Ee/2+.045),(Ne+.09)/2,M+$/2+.03),i.add(b)});const Ri=new x(new J(Ee+.18,.09,.06),Gn);Ri.position.set(Me,Ne+.045,M+$/2+.03),i.add(Ri);const bn=new x(new J(Ee+.1,.03,$+.16),At(9069112,{roughness:.6}));bn.position.set(Me,.215,M),i.add(bn);const Wn=2.6,Fe=1.7,wn=1.9,$i=new pe({color:13624554,transparent:!0,opacity:.35,roughness:.1,metalness:.2}),Dn=new x(new J(.06,Fe,Wn),$i);Dn.position.set(-Rt+.235,wn,1.2),i.add(Dn),[-1,1].forEach(R=>{const b=ut(.1,Fe,.1,12559484);b.position.set(-Rt+.26,wn,1.2+R*Wn/2),i.add(b)});const $s=ut(.28,.09,Wn+.3,15919314);$s.position.set(-Rt+.16,wn-Fe/2-.05,1.2),i.add($s);const Dr=(()=>{const R=document.createElement("canvas");R.width=512,R.height=336;const b=R.getContext("2d"),z=b.createLinearGradient(0,0,0,150);z.addColorStop(0,"#efb768"),z.addColorStop(.55,"#f6cf95"),z.addColorStop(1,"#f3d6a6"),b.fillStyle=z,b.fillRect(0,0,512,150),b.fillStyle="#c8a678",b.fillRect(0,132,512,34),b.fillStyle="#a98a60",b.fillRect(0,162,512,6);for(let Dt=0;Dt<30;Dt++){const oe=Dt*43%540-14,$e=120+Dt*31%18;b.fillStyle="rgba(112,142,92,0.75)",b.beginPath(),b.ellipse(oe,$e,30+Dt%3*10,14+Dt%4*4,0,0,Math.PI*2),b.fill()}for(let Dt=0;Dt<22;Dt++){const oe=Dt*61%560-24,$e=150+Dt*47%22;b.fillStyle=Dt%2?"rgba(64,104,58,0.9)":"rgba(78,118,66,0.9)",b.beginPath(),b.ellipse(oe,$e,34+Dt%4*9,17+Dt%3*5,0,0,Math.PI*2),b.fill()}b.strokeStyle="rgba(226,214,150,0.45)",b.lineWidth=3,b.beginPath(),b.moveTo(0,152);for(let Dt=0;Dt<=512;Dt+=32)b.lineTo(Dt,150+Math.sin(Dt*.05)*5);b.stroke(),b.fillStyle="#d9c9a6",b.fillRect(0,176,512,10);const q=b.createLinearGradient(0,186,0,336);q.addColorStop(0,"#7fb0a8"),q.addColorStop(.5,"#5e9490"),q.addColorStop(1,"#3d6f74"),b.fillStyle=q,b.fillRect(0,186,512,150);const j=b.createLinearGradient(0,186,0,280);j.addColorStop(0,"rgba(247,214,164,0.45)"),j.addColorStop(1,"rgba(247,214,164,0)"),b.fillStyle=j,b.fillRect(0,186,512,94);for(let Dt=0;Dt<9;Dt++){const oe=196+Dt*15,$e=.3-Dt*.022;for(let qe=0;qe<7;qe++){const an=26+Dt*6,ri=(qe*79+Dt*37)%512-20;b.fillStyle=`rgba(250,240,220,${$e})`,b.fillRect(ri,oe+qe*13%7,an,2+Dt*.4)}}const wt=b.createLinearGradient(0,0,512,0);wt.addColorStop(0,"rgba(40,26,14,0.34)"),wt.addColorStop(.14,"rgba(40,26,14,0)"),wt.addColorStop(.86,"rgba(40,26,14,0)"),wt.addColorStop(1,"rgba(40,26,14,0.34)"),b.fillStyle=wt,b.fillRect(0,0,512,336);const Kt=b.createLinearGradient(0,0,0,336);Kt.addColorStop(0,"rgba(40,26,14,0.30)"),Kt.addColorStop(.18,"rgba(40,26,14,0)"),Kt.addColorStop(.84,"rgba(40,26,14,0)"),Kt.addColorStop(1,"rgba(40,26,14,0.28)"),b.fillStyle=Kt,b.fillRect(0,0,512,336);const Zt=new on(R);return Zt.colorSpace=Se,Zt})(),Ks=new x(new Pe(Wn,Fe),new He({map:Dr}));Ks.rotation.y=Math.PI/2,Ks.position.set(-Rt+.215,wn,1.2),i.add(Ks),[[0,Fe/2+.05,Wn+.3,.1],[0,-Fe/2-.05,Wn+.3,.1]].forEach(([R,b,z,q])=>{const j=ut(.12,q,z,12559484);j.position.set(-Rt+.25,wn+R,1.2+b),i.add(j)}),[-1,1].forEach(R=>{const b=ut(.12,Fe+.2,.1,12559484);b.position.set(-Rt+.25,wn,1.2+R*(Wn/2+.05)),i.add(b)});const kd=ut(.08,.07,Wn,12559484);kd.position.set(-Rt+.265,wn+Fe/2-.22,1.2),i.add(kd);const Hd=new x(new J(.05,.04,.12),At(12163672,{metalness:.25,roughness:.55}));Hd.position.set(-Rt+.25,wn-.1,1.2),i.add(Hd);const Vd=(R,b,z,q,j)=>{const wt=new x(new Pe(z,q),new He({map:Dr}));wt.rotation.y=R>0?Math.PI/2:-Math.PI/2,wt.position.set(R*(-Rt+.215),j,b),i.add(wt);const Kt=new x(new J(.05,q,z),$i);Kt.position.set(R*(-Rt+.235),j,b),i.add(Kt),[-1,1].forEach(Dt=>{const oe=ut(.12,q+.2,.1,12559484);oe.position.set(R*(-Rt+.25),j,b+Dt*(z/2+.05)),i.add(oe)}),[-1,1].forEach(Dt=>{const oe=ut(.12,.1,z+.3,12559484);oe.position.set(R*(-Rt+.25),j+Dt*(q/2+.05),b),i.add(oe)});const Zt=ut(.3,.09,z+.3,15919314);Zt.position.set(R*(-Rt+.16),j-q/2-.05,b),i.add(Zt)},M0=(()=>{const z=document.createElement("canvas");z.width=768,z.height=512;const q=z.getContext("2d"),j=q.createLinearGradient(0,0,0,512*.72);j.addColorStop(0,"#8c5f74"),j.addColorStop(.42,"#e08a4e"),j.addColorStop(.72,"#f6c884"),j.addColorStop(1,"#f3d9a8"),q.fillStyle=j,q.fillRect(0,0,768,512*.72);const wt=q.createRadialGradient(768*.68,512*.6,4,768*.68,512*.6,512*.4);wt.addColorStop(0,"rgba(255,244,208,0.95)"),wt.addColorStop(.25,"rgba(255,206,130,0.55)"),wt.addColorStop(1,"rgba(255,190,120,0)"),q.fillStyle=wt,q.fillRect(0,0,768,512),q.fillStyle="rgba(126,86,84,0.55)",q.beginPath(),q.moveTo(0,512*.7);for(let Dt=0;Dt<=768;Dt+=24)q.lineTo(Dt,512*.7-Math.sin(Dt*.006)*26-Math.sin(Dt*.017)*12);q.lineTo(768,512),q.lineTo(0,512),q.closePath(),q.fill(),q.fillStyle="#6f5a44",q.fillRect(0,512*.78,768,512*.22);const Kt=q.createLinearGradient(0,512*.78,0,512);Kt.addColorStop(0,"rgba(240,196,132,0.85)"),Kt.addColorStop(1,"rgba(150,120,96,0.6)"),q.fillStyle=Kt,q.fillRect(0,512*.79,768,512*.1),[[.24,1],[.34,.78]].forEach(([Dt,oe])=>{const $e=768*Dt,qe=512*.79;q.strokeStyle="#4a3524",q.lineWidth=5*oe,q.beginPath(),q.moveTo($e,qe),q.quadraticCurveTo($e+8*oe,qe-90*oe,$e+2*oe,qe-170*oe),q.stroke();for(let an=0;an<7;an++){const ri=-Math.PI*.9+an/6*Math.PI*1.8,Ac=$e+2*oe+Math.cos(ri)*70*oe,tr=qe-170*oe+Math.sin(ri)*46*oe+26*oe;q.strokeStyle="#3f5b3a",q.lineWidth=3*oe,q.beginPath(),q.moveTo($e+2*oe,qe-170*oe),q.quadraticCurveTo($e+Math.cos(ri)*40*oe,qe-180*oe+Math.sin(ri)*24*oe,Ac,tr),q.stroke()}});const Zt=new on(z);return Zt.colorSpace=Se,Zt})(),Zs=2.9,Xo=Zs*512/768,Gd=new x(new Pe(Zs,Xo),new pe({map:M0,roughness:.9,metalness:0}));Gd.position.set(0,2.15,M+.2),i.add(Gd);const S0=At(7031342);[[0,Xo/2+.07,Zs+.3,.14],[0,-Xo/2-.07,Zs+.3,.14],[Zs/2+.07,0,.14,Xo+.28],[-Zs/2-.07,0,.14,Xo+.28]].forEach(([R,b,z,q])=>{const j=new x(new J(z,q,.1),S0);j.position.set(R,2.15+b,M+.22),i.add(j)});const Ms=new Qt;Ms.position.set(0,0,M+.55);const Wd=ut(2.6,.82,.62,7031342);Wd.position.y=.55,Ms.add(Wd);const Xd=ut(2.72,.07,.68,8215096);Xd.position.y=.99,Ms.add(Xd),[-1,1].forEach(R=>{const b=new x(new qt(.045,8,6),At(12163672,{metalness:.25,roughness:.55}));b.position.set(R*.32,.6,.33),Ms.add(b)}),[[-.9,9071178,.34],[-.5,3103338,.3],[.7,9058890,.28]].forEach(([R,b,z])=>{const q=ut(.1,z,.22,b);q.position.set(R,1.06+z/2,0),Ms.add(q)});const qd=new x(new ft(.13,.09,.34,10),At(10465448,{roughness:.5}));qd.position.set(.25,1.2,0),Ms.add(qd),i.add(Ms);const Yd=e(0,M+.55);t(Yd.x,Yd.z,2.7,.7);const $n=new Qt;$n.position.set(.4,0,-4.6);const nc=13208212,$d=ut(3.4,.5,1.1,nc);$d.position.y=.45,$n.add($d);const Kd=ut(3.4,1.05,.3,nc);Kd.position.set(0,1.02,-.4),$n.add(Kd),[-.82,.82].forEach(R=>{const b=ut(1.5,.72,.2,14262438);b.position.set(R,1.02,-.24),b.rotation.x=-.06,$n.add(b)}),[[-1.05,3103338],[1.05,14203e3]].forEach(([R,b])=>{const z=ut(.44,.44,.16,b);z.position.set(R,.86,-.1),z.rotation.z=.12*Math.sign(R),$n.add(z)}),At(12090243),[-.82,.82].forEach(R=>{const b=ut(1.52,.16,1,14262438);b.position.set(R,.76,.02),$n.add(b),[[0,.505],[0,-.505]].forEach(([,z])=>{const q=ut(1.52,.018,.018,12090243);q.position.set(R,.845,.02+z),$n.add(q)}),[-.76,.76].forEach(z=>{const q=ut(.018,.018,1,12090243);q.position.set(R+z,.845,.02),$n.add(q)})}),[-1,1].forEach(R=>{const b=ut(.32,.74,1.1,nc);b.position.set(R*1.65,.7,0);const z=ut(.38,.1,1.16,14262438);z.position.set(R*1.65,1.06,0),$n.add(z),$n.add(b);const q=ut(.7,.18,.8,15255236);q.position.set(R*.75,.78,.05),$n.add(q)}),[[-1.5,-.42],[1.5,-.42],[-1.5,.42],[1.5,.42]].forEach(([R,b])=>{const z=ut(.12,.2,.12,5914406);z.position.set(R,.1,b),$n.add(z)}),i.add($n);const b0=(()=>{const R=document.createElement("canvas");R.width=384,R.height=256;const b=R.getContext("2d");b.fillStyle="#8a3a3a",b.fillRect(0,0,384,256),b.fillStyle="#2f5a6a",b.fillRect(0,0,384,26),b.fillRect(0,230,384,26),b.fillStyle="#d8b878",b.fillRect(0,26,384,5),b.fillRect(0,225,384,5);for(let q=0;q<5;q++){const j=44+q*74;b.beginPath(),b.moveTo(j,128),b.lineTo(j+26,92),b.lineTo(j+52,128),b.lineTo(j+26,164),b.closePath(),b.fill(),b.fillStyle="#8a3a3a",b.beginPath(),b.moveTo(j+13,128),b.lineTo(j+26,110),b.lineTo(j+39,128),b.lineTo(j+26,146),b.closePath(),b.fill(),b.fillStyle="#d8b878"}for(let q=0;q<2600;q++)b.fillStyle=`rgba(40,20,16,${.03+Math.random()*.05})`,b.fillRect(Math.random()*384,Math.random()*256,2,1);const z=new on(R);return z.colorSpace=Se,z})(),Zd=new x(new J(5.4,.05,3.6),new pe({map:b0,roughness:.95}));Zd.position.set(0,.245,-2.4),i.add(Zd);const Jd=new x(new J(5.52,.03,3.72),At(7286575));Jd.position.set(0,.225,-2.4),i.add(Jd);const Ur=At(15524038);[[0,Rt-.19,Rt*2,.06],[0,-Rt+.19,Rt*2,.06]].forEach(([R,b,z,q])=>{const j=new x(new J(z,.14,q),Ur);j.position.set(R,.24,b),i.add(j)}),[-1,1].forEach(R=>{const b=new x(new J(.06,.14,V-M-.4),Ur);b.position.set(R*(Rt-.19),.24,te),i.add(b)});const E0=At(14272932);[-1,1].forEach(R=>{const b=new x(new J(.14,2.5,.6),E0);b.position.set(-Rt+.32,1.55,1.2+R*(Wn/2+.28)),i.add(b)});const ic=new x(new ft(.035,.035,Wn+1.5,8),At(7031342));ic.rotation.x=Math.PI/2,ic.position.set(-Rt+.32,2.88,1.2),i.add(ic);const Js=new Qt;Js.position.set(0,0,-2.2);const jd=ut(1.8,.08,.95,8017462);jd.position.y=.44,Js.add(jd),[[-.78,.36],[.78,.36],[-.78,-.36],[.78,-.36]].forEach(([R,b])=>{const z=ut(.08,.42,.08,5914406);z.position.set(R,.21,b),Js.add(z)});const sc=ut(.42,.05,.3,3829642);sc.position.set(-.35,.5,.05),sc.rotation.y=.2,Js.add(sc);const Qd=new x(new ft(.17,.1,.09,12),At(13214812,{metalness:.6,roughness:.4}));Qd.position.set(.4,.51,-.05),Js.add(Qd),i.add(Js);const th=jf(-Rt+.9,-M-.9+0,2.1);th.position.set(-Rt+.95,.2,-M-.9),i.add(th);const eh=new x(new ft(.42,.32,.62,12),At(11036490));eh.position.set(-Rt+.95,.51,-M-.9),i.add(eh);const qo=new Qt;qo.position.set(Rt-.55,0,-3.2),[-1.4,0,1.4].forEach(R=>{const b=ut(.35,2,.08,7031342);b.position.set(0,1,R),qo.add(b)}),[.6,1.2,1.8].forEach(R=>{const b=ut(.42,.07,3,8018488);b.position.set(0,R,0),qo.add(b)}),[3829642,9058890,14203e3,4880962].forEach((R,b)=>{const z=ut(.26,.3,.2,R);z.position.set(0,.78+b%2*.6,-1.2+b*.6),qo.add(z)}),i.add(qo);const nh=e(Rt-.55,-3.2);t(nh.x,nh.z,.5,3);const T0=8017203,Yo=6045478,A0=(()=>{const R=document.createElement("canvas");R.width=256,R.height=256;const b=R.getContext("2d");b.fillStyle="#8a6238",b.fillRect(0,0,256,256);for(let q=0;q<90;q++){const j=Math.random()*256;b.strokeStyle=`rgba(70,44,22,${.05+Math.random()*.12})`,b.lineWidth=.6+Math.random()*1.6,b.beginPath(),b.moveTo(0,j);for(let wt=0;wt<=256;wt+=24)b.lineTo(wt,j+Math.sin(wt*.03+q)*2.4);b.stroke()}for(let q=0;q<5;q++){const j=Math.random()*256;b.strokeStyle="rgba(60,36,18,0.18)",b.lineWidth=2,b.beginPath(),b.moveTo(j,0);for(let wt=0;wt<=256;wt+=24)b.lineTo(j+Math.sin(wt*.04+q)*3,wt);b.stroke()}const z=new on(R);return z.colorSpace=Se,z.wrapS=z.wrapT=Ke,z})(),R0=new pe({color:16777215,map:A0,roughness:.62}),Un=new Qt;Un.position.set(-Rt+1.1,0,1.2);const Nr=new x(new J(1.18,.055,1.9),R0);Nr.position.y=.76,Nr.castShadow=!0,Nr.receiveShadow=!0,Un.add(Nr);const ih=new x(new J(1.24,.03,1.96),At(Yo,{roughness:.7}));ih.position.y=.727,Un.add(ih);const sh=ut(.05,.11,1.86,Yo);sh.position.set(.575,.665,0),Un.add(sh),[-1,1].forEach(R=>{const b=ut(1.14,.11,.05,Yo);b.position.set(0,.665,R*.905),Un.add(b)});const oh=ut(.04,.15,.62,T0);oh.position.set(.6,.66,.34),Un.add(oh);const rh=new x(new qt(.016,12,10),At(11569982,{metalness:.72,roughness:.3}));rh.position.set(.635,.66,.34),Un.add(rh),[[-.5,.84],[.5,.84],[-.5,-.84],[.5,-.84]].forEach(([R,b])=>{const z=ut(.065,.7,.065,Yo);z.position.set(R,.35,b),Un.add(z);const q=ut(.085,.05,.085,Yo);q.position.set(R,.025,b),Un.add(q)});const oc=ut(.24,.035,.32,9383724);oc.position.set(-.05,.805,-.52),oc.rotation.y=.18,Un.add(oc);const rc=ut(.22,.03,.3,3099243);rc.position.set(-.03,.838,-.5),rc.rotation.y=-.12,Un.add(rc);const ah=new x(new ft(.075,.09,.03,16),At(11569982,{metalness:.7,roughness:.35}));ah.position.set(-.28,.8,.55),Un.add(ah);const ch=new x(new ft(.012,.014,.34,10),At(11569982,{metalness:.7,roughness:.35}));ch.position.set(-.28,.98,.55),Un.add(ch);const ac=new x(new Xn(.15,.16,18,1,!0),At(3104082,{roughness:.8,side:nn}));ac.position.set(-.28,1.2,.55),ac.rotation.x=Math.PI,Un.add(ac),i.add(Un);const lh=e(-Rt+1.1,1.2);t(lh.x,lh.z,1.3,2.1);const Ss=new Qt;Ss.position.set(-Rt+2.15,0,1.2),Ss.rotation.y=-Math.PI/2;const dh=ut(.44,.05,.42,7031342);dh.position.y=.45,Ss.add(dh),[[-.18,.17],[.18,.17],[-.18,-.17],[.18,-.17]].forEach(([R,b])=>{const z=ut(.045,.45,.045,6045478);z.position.set(R,.225,b),Ss.add(z)}),[-1,1].forEach(R=>{const b=ut(.045,.55,.045,6045478);b.position.set(R*.19,.72,-.185),Ss.add(b)}),[.86,1.02].forEach((R,b)=>{const z=ut(.34,b===0?.09:.07,.03,7031342);z.position.set(0,R,-.185),Ss.add(z)}),i.add(Ss);const hh=e(-Rt+2.15,1.2);t(hh.x,hh.z,.6,.6);const bs=new Qt;bs.position.set(Rt-.66,0,1.9);const uh=11043663,fh=ut(.08,2.2,1.7,7032624);fh.position.set(.21,1.1,0),bs.add(fh),[-1,1].forEach(R=>{const b=ut(.5,2.2,.06,uh);b.position.set(0,1.1,R*.82),bs.add(b)}),[.04,2.16].forEach(R=>{const b=ut(.5,.08,1.7,uh);b.position.set(0,R,0),bs.add(b)});const ph=[9058890,3103338,14203e3,4880962,8017462,3829642];for(let R=0;R<4;R++){const b=.42+R*.52,z=ut(.46,.05,1.6,9399362);z.position.set(0,b,0),bs.add(z);let q=-.66,j=0;for(;q<.6;){const wt=.26+(R*7+j*3)%5*.03,Kt=.06+(R+j)%3*.02,Zt=ut(.26,wt,Kt,ph[(R*3+j)%ph.length]);Zt.position.set(-.07,b+.03+wt/2,q+Kt/2),bs.add(Zt),q+=Kt+.02,j+=1}}i.add(bs);const mh=e(Rt-.66,1.9);t(mh.x,mh.z,.6,1.8);const Es=new Qt;Es.position.set(Rt-.95,.2,3.6);const gh=new x(new ft(.26,.19,.42,14),At(11565650));gh.position.y=.21,Es.add(gh);const _h=new x(new ft(.28,.27,.06,14),At(10250821));_h.position.y=.42,Es.add(_h);const vh=new x(new ft(.24,.24,.04,12),At(4863526));vh.position.y=.43,Es.add(vh);const C0=[4156218,4880962,3498031],P0=new qt(1,8,6);for(let R=0;R<16;R++){const b=R/16*Math.PI*2+R%3*.2,z=.55+R*7%10/10*.75,q=new x(P0,At(C0[R%3]));q.scale.set(.1,.03,.19),q.position.set(Math.cos(b)*(.1+R*3%7/20),z,Math.sin(b)*(.1+R*5%7/20)),q.rotation.set(.5*Math.sin(b),-b,.35),q.castShadow=!0,Es.add(q)}const xh=new x(new ft(.035,.05,.9,6),At(5925690));xh.position.y=.85,Es.add(xh),i.add(Es);const Ki=new Qt;Ki.position.set(3.5,0,-1.4),Ki.rotation.y=-1.9;const yh=ut(.95,.42,.9,3103338);yh.position.y=.46,Ki.add(yh);const cc=ut(.95,.85,.22,3103338);cc.position.set(0,.92,-.36),cc.rotation.x=-.1,Ki.add(cc),[-1,1].forEach(R=>{const b=ut(.18,.3,.9,3103338);b.position.set(R*.47,.66,0),Ki.add(b)}),[[-.38,-.32],[.38,-.32],[-.38,.32],[.38,.32]].forEach(([R,b])=>{const z=ut(.09,.26,.09,5914406);z.position.set(R,.13,b),Ki.add(z)});const lc=ut(.4,.4,.14,14203e3);lc.position.set(.1,.78,-.18),lc.rotation.z=.16,Ki.add(lc),i.add(Ki);const wh=e(3.5,-1.4);t(wh.x,wh.z,1,1);const js=new Qt;js.position.set(3.6,0,-2.6);const Mh=new x(new ft(.38,.38,.06,16),At(8215096));Mh.position.y=.56,js.add(Mh);const Sh=new x(new ft(.06,.08,.56,10),At(5914406));Sh.position.y=.28,js.add(Sh);const bh=new x(new ft(.26,.3,.05,12),At(5914406));bh.position.y=.03,js.add(bh);const Eh=new x(new ft(.07,.06,.11,10),At(15261128));Eh.position.set(.12,.65,.05),js.add(Eh),i.add(js);const Th=new x(new ft(.22,.28,.06,12),At(12163672,{metalness:.25,roughness:.55}));Th.position.set(2.9,.24,-4.9),i.add(Th);const Ah=new x(new ft(.04,.04,1.5,8),At(12163672,{metalness:.25,roughness:.55}));Ah.position.set(2.9,1,-4.9),i.add(Ah);const I0=At(16179900,{side:nn,emissive:16757575,emissiveIntensity:.28,roughness:.95}),Rh=new x(new ft(.27,.42,.36,24,1,!0),I0);Rh.position.set(2.9,1.85,-4.9),i.add(Rh);const dc=new x(new Cn(.27,.012,6,24),At(12163672,{metalness:.25,roughness:.55}));dc.rotation.x=Math.PI/2,dc.position.set(2.9,2.03,-4.9),i.add(dc);const hc=new x(new Cn(.42,.012,6,28),At(12163672,{metalness:.25,roughness:.55}));hc.rotation.x=Math.PI/2,hc.position.set(2.9,1.67,-4.9),i.add(hc);const Ch=new x(new qt(.07,10,8),new pe({color:16774096,emissive:16764810,emissiveIntensity:.85}));Ch.position.set(2.9,1.78,-4.9),i.add(Ch);const Ph=new _n(16763274,9,9,2);Ph.position.set(2.9,1.8,-4.9),i.add(Ph);const _i=new Qt,uc=W-.62;_i.position.set(0,uc,-1.6);const Fr=3813416,Ih=new x(new ft(.11,.14,.07,12),At(Fr));Ih.position.y=W-.16-uc,_i.add(Ih);const Lh=new x(new ft(.028,.028,.42,8),At(Fr));Lh.position.y=W-.36-uc,_i.add(Lh);const Dh=new x(new ft(.135,.115,.2,16),At(Fr));Dh.position.y=0,_i.add(Dh);const Uh=new x(new ft(.06,.1,.06,14),At(Fr));Uh.position.y=-.13,_i.add(Uh);for(let R=0;R<4;R++){const b=R/4*Math.PI*2,z=ut(.24,.022,.05,4864556);z.position.set(Math.cos(b)*.2,-.04,Math.sin(b)*.2),z.rotation.y=-b,_i.add(z);const q=ut(.86,.024,.2,8017462);q.position.set(Math.cos(b)*.66,-.04,Math.sin(b)*.66),q.rotation.y=-b,q.rotation.z=.08,_i.add(q)}const fc=new x(new qt(.11,14,10),new pe({color:16773842,emissive:16763526,emissiveIntensity:.55,roughness:.5}));fc.position.y=-.2,fc.scale.set(1,.8,1),_i.add(fc),i.add(_i);const pc=new _n(16768176,19,13,2);pc.position.set(0,W-.5,.5),i.add(pc);const Nh=new x(new ft(.3,.22,.14,12),At(3813416));Nh.position.set(0,W-.55,.5),i.add(Nh);const $o=At(15260866,{roughness:.92});[-1,1].forEach(R=>{const b=new x(new J(.14,.16,V-M-.1),$o);b.position.set(R*(Rt-.07),W-.22,te),i.add(b)}),[M+.07,V-.07].forEach(R=>{const b=new x(new J(Rt*2-.1,.16,.14),$o);b.position.set(0,W-.22,R),i.add(b)});const Fh=new x(new ft(.42,.46,.06,20),$o);Fh.position.set(0,W-.145,.5),i.add(Fh);const Oh=(R,b,z)=>{const q=document.createElement("canvas");q.width=160,q.height=210;const j=q.getContext("2d"),wt=j.createLinearGradient(0,0,0,150);wt.addColorStop(0,R),wt.addColorStop(1,b),j.fillStyle=wt,j.fillRect(0,0,160,150),j.fillStyle="rgba(255,238,200,0.85)",j.beginPath(),j.arc(104,96,15,0,Math.PI*2),j.fill(),j.fillStyle=z,j.beginPath(),j.moveTo(0,150),j.bezierCurveTo(40,132,92,156,160,138),j.lineTo(160,210),j.lineTo(0,210),j.closePath(),j.fill(),j.fillStyle="rgba(60,40,24,0.55)",j.beginPath(),j.moveTo(0,168),j.bezierCurveTo(50,158,100,178,160,164),j.lineTo(160,210),j.lineTo(0,210),j.closePath(),j.fill(),j.strokeStyle="rgba(48,32,20,0.8)",j.lineWidth=3,j.beginPath(),j.moveTo(44,168),j.quadraticCurveTo(40,140,46,122),j.stroke(),j.lineWidth=2;for(let Zt=0;Zt<6;Zt++){const Dt=-.35-Zt*.42;j.beginPath(),j.moveTo(46,122),j.quadraticCurveTo(46+Math.cos(Dt)*16,122+Math.sin(Dt)*16,46+Math.cos(Dt)*26,122+Math.sin(Dt)*26+7),j.stroke()}const Kt=new on(q);return Kt.colorSpace=Se,Kt};[[-1.5,1.05,"#e8c489","#f0d6a6","#b98d5c"],[.9,.85,"#d9b98a","#e6cfa4","#a97f52"]].forEach(([R,b,z,q,j])=>{const wt=.9*b,Kt=1.18*b,Zt=new x(new J(wt,Kt,.06),At(11569982,{metalness:.45,roughness:.45}));Zt.position.set(R,2.12,M+.21),i.add(Zt);const Dt=new x(new Pe(wt-.14,Kt-.14),new pe({map:Oh(z,q,j),roughness:.9}));Dt.position.set(R,2.12,M+.245),i.add(Dt)});const Ts=7,Ci=M-Ts,En=(M+Ci)/2,mc=new x(new J(Rt*2,.2,Ts),new pe({map:X,roughness:.72}));mc.position.set(0,.1,En),mc.receiveShadow=!0,i.add(mc);const Bh=new x(new J(Rt*2+.4,.24,Ts),new pe({map:Nt,roughness:.95,emissive:14272164,emissiveIntensity:.34}));Bh.position.set(0,W,En),i.add(Bh),[-1,1].forEach(R=>{const b=new x(new J($,et,Ts),Xt);b.position.set(R*Rt,et/2,En),b.receiveShadow=!0,i.add(b);const z=e(R*Rt,En);t(z.x,z.z,$+.1,Ts)});const gc=new x(new J(Rt*2,et,$),Xt);gc.position.set(0,et/2,Ci),gc.receiveShadow=!0,i.add(gc);const zh=e(0,Ci);if(t(zh.x,zh.z,Rt*2,$+.1),[[0,M-.19,Rt*2,.06],[0,Ci+.19,Rt*2,.06]].forEach(([R,b,z,q])=>{const j=new x(new J(z,.14,q),Ur);j.position.set(R,.07,b),i.add(j)}),[-1,1].forEach(R=>{const b=new x(new J(.06,.14,Ts),Ur);b.position.set(R*(Rt-.19),.07,En),i.add(b)}),n){const R=e(-Rt,Ci),b=e(Rt,M);n(Math.min(R.x,b.x),Math.max(R.x,b.x),Math.min(R.z,b.z),Math.max(R.z,b.z),3.9)}const kh=7031342,ti=new Qt;ti.position.set(-4.4,0,En-.6);const Hh=ut(2,.34,2.3,kh);Hh.position.y=.2,ti.add(Hh);const Vh=ut(2.14,1.05,.12,kh);Vh.position.set(0,.75,-1.16),ti.add(Vh);const Gh=ut(1.9,.24,2.16,15919832);Gh.position.y=.48,ti.add(Gh);const Wh=ut(2.02,.2,1.62,13208163);Wh.position.set(0,.62,.34),ti.add(Wh);const Xh=ut(2.02,.3,.06,12089941);Xh.position.set(0,.52,1.16),ti.add(Xh);const qh=ut(1.98,.1,.34,16249316);qh.position.set(0,.73,-.5),ti.add(qh);const Yh=ut(2.04,.08,.5,3104090);Yh.position.set(0,.73,.86),ti.add(Yh),[-.46,.46].forEach(R=>{const b=ut(.8,.22,.44,16249316);b.position.set(R,.74,-.92),b.rotation.x=-.3,ti.add(b)});const _c=ut(.52,.3,.14,11891279);_c.position.set(.02,.79,-.62),_c.rotation.x=-.22,ti.add(_c),[[-.92,-1.05],[.92,-1.05],[-.92,1.05],[.92,1.05]].forEach(([R,b])=>{const z=ut(.12,.2,.12,4862496);z.position.set(R,.1,b),ti.add(z)}),i.add(ti);const $h=e(-4.4,En-.6);t($h.x,$h.z,2.1,2.4);const L0=8017203;[[-6.05,-11.35],[-2.75,-11.35]].forEach(([R,b])=>{const z=ut(.48,.52,.42,L0);z.position.set(R,.26,b),i.add(z);const q=new x(new qt(.025,8,6),At(12163672,{metalness:.3,roughness:.5}));q.position.set(R,.34,b+.22),i.add(q);const j=new x(new ft(.09,.11,.04,12),At(12163672,{metalness:.3,roughness:.5}));j.position.set(R,.54,b),i.add(j);const wt=new x(new ft(.018,.018,.26,8),At(12163672,{metalness:.3,roughness:.5}));wt.position.set(R,.68,b),i.add(wt);const Kt=new x(new ft(.13,.17,.18,16,1,!0),At(16179900,{side:nn,emissive:16757575,emissiveIntensity:.25,roughness:.95}));Kt.position.set(R,.86,b),i.add(Kt);const Zt=e(R,b);t(Zt.x,Zt.z,.5,.45)});const Qs=new Qt;Qs.position.set(-Rt+.42,0,En-1.6);const Kh=ut(.72,2.3,2.2,9069112);Kh.position.y=1.15,Qs.add(Kh),[-.54,.54].forEach(R=>{const b=ut(.06,2.14,1,10252352);b.position.set(.38,1.15,R),Qs.add(b);const z=new x(new ft(.016,.016,.16,8),At(12163672,{metalness:.5,roughness:.4}));z.position.set(.44,1.15,R+(R<0?.42:-.42)),Qs.add(z)});const Zh=ut(.8,.06,2.26,8017203);Zh.position.y=2.33,Qs.add(Zh),i.add(Qs);const Jh=e(-Rt+.42,En-1.6);t(Jh.x,Jh.z,.8,2.3);const jh=new x(new J(3.4,.03,3),new pe({color:9067082,roughness:.95}));jh.position.set(-4.4,.225,En-.4),i.add(jh);const Qh=ut(1.5,.36,.46,7031342);Qh.position.set(-4.4,.34,En+1.15),i.add(Qh);const tu=new _n(16768176,13,11,2);tu.position.set(-4.4,W-.6,En-.4),i.add(tu);const eu=new x(new ft(.02,.02,.5,6),At(3813416));eu.position.set(-4.4,W-.3,En-.4),i.add(eu);const nu=new x(new ft(.24,.3,.26,18,1,!0),At(16179900,{side:nn,emissive:16757575,emissiveIntensity:.3,roughness:.95}));nu.position.set(-4.4,W-.62,En-.4),i.add(nu),[-1,1].forEach(R=>{const b=new x(new J(.14,.16,Ts-.1),$o);b.position.set(R*(Rt-.07),W-.22,En),i.add(b)}),[Ci+.07,M-.07].forEach(R=>{const b=new x(new J(Rt*2-.1,.16,.14),$o);b.position.set(0,W-.22,R),i.add(b)}),[[-6.3,.95,"#e6cfa4","#f2dcb6","#b98d5c"],[-2.5,.8,"#dfc39a","#efd9b0","#a97f52"]].forEach(([R,b,z,q,j])=>{const wt=.9*b,Kt=1.18*b,Zt=new x(new J(wt,Kt,.06),At(11569982,{metalness:.45,roughness:.45}));Zt.position.set(R,2.05,Ci+.21),i.add(Zt);const Dt=new x(new Pe(wt-.14,Kt-.14),new pe({map:Oh(z,q,j),roughness:.9}));Dt.position.set(R,2.05,Ci+.245),i.add(Dt)});const to=.6,eo=Rt,iu=Ci,su=M,vi=(to+eo)/2,Ge=(iu+su)/2,Ko=Ge-.2,Zo=1.15;{const R=Ko-Zo/2,b=Ko+Zo/2;for(const[wt,Kt]of[[iu,R],[b,su]]){const Zt=Kt-wt,Dt=new x(new J($,et,Zt),Xt);Dt.position.set(to,et/2,(wt+Kt)/2),Dt.receiveShadow=!0,i.add(Dt);const oe=e(to,(wt+Kt)/2);t(oe.x,oe.z,$+.1,Zt)}const z=new x(new J($,et-2.3,Zo),Xt);z.position.set(to,(et+2.3)/2,Ko),z.receiveShadow=!0,i.add(z);const q=At(13349261,{roughness:.95});[-1,1].forEach(wt=>{const Kt=new x(new J($+.04,2.3,.05),q);Kt.position.set(to,1.15,Ko+wt*(Zo/2-.025)),i.add(Kt)});const j=new x(new J($+.04,.05,Zo),q);j.position.set(to,2.275,Ko),i.add(j)}const ou=At(8215100,{roughness:.7}),D0=At(14275268,{roughness:.5}),U0=At(15393750,{roughness:.45}),Kn=eo-.35,vc=new x(new J(.6,.82,4.4),ou);vc.position.set(Kn,.41,Ge-.3),vc.castShadow=!0,i.add(vc);const xc=new x(new J(.66,.06,4.5),D0);xc.position.set(Kn,.85,Ge-.3),xc.receiveShadow=!0,i.add(xc);const ru=new x(new J(.04,.55,4.4),U0);ru.position.set(eo-.08,1.16,Ge-.3),i.add(ru);{const R=e(Kn,Ge-.3);t(R.x,R.z,.7,4.5)}for(let R=0;R<5;R++){const b=Ge-2.4+R*.9,z=new x(new J(.03,.72,.8),At(9069892,{roughness:.6}));z.position.set(Kn-.31,.43,b),i.add(z);const q=new x(new J(.03,.03,.12),At(4011568,{metalness:.5,roughness:.4}));q.position.set(Kn-.34,.62,b+.3),i.add(q)}const au=new x(new J(.42,.04,.5),At(12172994,{metalness:.6,roughness:.35}));au.position.set(Kn,.83,Ge-1.5),i.add(au);const cu=new x(new ft(.018,.018,.26,8),At(13225682,{metalness:.7,roughness:.3}));cu.position.set(eo-.2,.98,Ge-1.5),i.add(cu);const lu=new x(new J(.55,.04,.55),At(3025962,{roughness:.4}));lu.position.set(Kn,.88,Ge+.7),i.add(lu);for(const[R,b]of[[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]]){const z=new x(new ft(.075,.075,.015,12),At(1776153,{roughness:.5}));z.position.set(Kn+R,.905,Ge+.7+b),i.add(z)}const du=new x(new J(.5,.16,.62),At(13159632,{metalness:.5,roughness:.4}));du.position.set(Kn,1.9,Ge+.7),i.add(du);const hu=new x(new J(.24,.55,.24),At(13159632,{metalness:.5,roughness:.4}));hu.position.set(Kn,2.25,Ge+.7),i.add(hu);const yc=new x(new J(.34,.72,1.9),ou);yc.position.set(eo-.2,1.85,Ge-1.9),yc.castShadow=!0,i.add(yc);for(let R=0;R<2;R++){const b=new x(new J(.03,.62,.9),At(9069892,{roughness:.6}));b.position.set(eo-.38,1.85,Ge-2.35+R*.92),i.add(b)}const wc=new x(new J(.72,1.75,.72),At(14673126,{roughness:.35,metalness:.25}));wc.position.set(Kn,.88,Ge+1.35),wc.castShadow=!0,i.add(wc);const uu=new x(new J(.74,.02,.74),At(11120820,{metalness:.4,roughness:.4}));uu.position.set(Kn,1.12,Ge+1.35),i.add(uu);{const R=e(Kn,Ge+1.35);t(R.x,R.z,.8,.8)}const Mc=new x(new J(1.05,.06,.85),At(9135168,{roughness:.55}));Mc.position.set(vi-.5,.74,Ge-.2),Mc.castShadow=!0,i.add(Mc);for(const[R,b]of[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]]){const z=new x(new J(.06,.72,.06),At(7294771,{roughness:.6}));z.position.set(vi-.5+R,.36,Ge-.2+b),i.add(z)}{const R=e(vi-.5,Ge-.2);t(R.x,R.z,1.1,.9)}[-1,1].forEach(R=>{const b=new x(new J(.42,.05,.42),At(10122576,{roughness:.6}));b.position.set(vi-.5,.45,Ge-.2+R*.72),i.add(b);const z=new x(new J(.42,.45,.05),At(10122576,{roughness:.6}));z.position.set(vi-.5,.68,Ge-.2+R*.93),i.add(z),[-1,1].forEach(q=>{const j=new x(new J(.04,.44,.04),At(7294771,{roughness:.6}));j.position.set(vi-.5+q*.18,.22,Ge-.2+R*.72),i.add(j)})}),[-.55,.35].forEach(R=>{const b=new x(new ft(.008,.008,.5,6),At(2827808));b.position.set(vi-.5+R,W-.35,Ge-.2),i.add(b);const z=new x(new Xn(.14,.16,12,1,!0),At(12083514,{roughness:.6,side:nn}));z.position.set(vi-.5+R,W-.62,Ge-.2),i.add(z);const q=new x(new qt(.045,10,8),new pe({color:16774102,emissive:16767392,emissiveIntensity:1.6}));q.position.set(vi-.5+R,W-.68,Ge-.2),i.add(q)});const fu=new _n(16768176,10,8,2);fu.position.set(vi-.3,W-.75,Ge-.2),i.add(fu);const no=-2.6,Or=.6,Pi=-9.8,Jo=-7,Sc=(no+Or)/2,jo=(Pi+Jo)/2,bc=15002087,pu=ut(Or-no,.02,Jo-Pi,13883864);pu.position.set(Sc,.215,jo),i.add(pu);const mu=ut(.1,W,Jo-Pi,bc);mu.position.set(no-.05,W/2,jo),i.add(mu);const Br=.9,zr=-.6;[[no,zr-Br/2],[zr+Br/2,Or]].forEach(([R,b])=>{const z=ut(b-R,W,.1,bc);z.position.set((R+b)/2,W/2,Pi-.05),i.add(z);const q=e((R+b)/2,Pi-.05);t(q.x,q.z,b-R,.2)});const gu=ut(Br,W-2.1,.1,bc);gu.position.set(zr,2.1+(W-2.1)/2,Pi-.05),i.add(gu),[-1,1].forEach(R=>{const b=ut(.07,2.1,.15,15262422);b.position.set(zr+R*(Br/2),1.05,Pi-.05),i.add(b)});const _u=e(no-.05,jo);t(_u.x,_u.z,.2,Jo-Pi),n(no,Or,Pi,Jo,W);const Ec=16250867,vu=ut(.26,.36,.4,Ec);vu.position.set(.36,.3,-8.9),i.add(vu);const xu=ut(.36,.14,.44,Ec);xu.position.set(.34,.47,-8.9),i.add(xu);const yu=ut(.4,.05,.46,16777215);yu.position.set(.34,.56,-8.9),i.add(yu);const wu=ut(.16,.52,.42,Ec);wu.position.set(.52,.62,-8.9),i.add(wu);const Mu=ut(.2,.04,.44,15526628);Mu.position.set(.52,.9,-8.9),i.add(Mu);const Su=ut(.62,.48,.42,9069112);Su.position.set(-1.9,.52,-9.55),i.add(Su);const bu=ut(.68,.06,.46,15921386);bu.position.set(-1.9,.79,-9.55),i.add(bu);const Eu=ut(.44,.1,.3,16777215);Eu.position.set(-1.9,.87,-9.55),i.add(Eu);const Tu=new x(new ft(.022,.022,.22,10),At(13159630,{metalness:.8,roughness:.25}));Tu.position.set(-1.9,1,-9.72),i.add(Tu);const Au=ut(.05,.04,.16,13159630,{metalness:.8,roughness:.25});Au.position.set(-1.9,1.11,-9.64),i.add(Au);const Ru=ut(.62,.82,.04,14149354,{metalness:.9,roughness:.08});Ru.position.set(-1.9,1.78,-9.76),i.add(Ru);const Cu=ut(.7,.9,.03,12559484);Cu.position.set(-1.9,1.78,-9.79),i.add(Cu);const Pu=ut(1.1,.08,1,15659762);Pu.position.set(-2.05,.18,-7.5),i.add(Pu);const Iu=ut(.03,1.9,1,13360352);Iu.position.set(-2.56,1.35,-7.5),i.add(Iu);const Lu=new x(new J(.04,1.9,1),$i);Lu.position.set(-1.5,1.15,-7.5),i.add(Lu);const Du=new x(new J(1.1,1.9,.04),$i);Du.position.set(-2.05,1.15,-8),i.add(Du);const Uu=ut(.3,.04,.04,13159630,{metalness:.8,roughness:.25});Uu.position.set(-2.42,2.1,-7.5),i.add(Uu);const Nu=new x(new ft(.09,.07,.06,14),At(13159630,{metalness:.8,roughness:.25}));Nu.position.set(-2.28,2.06,-7.5),i.add(Nu);const Tc=new x(new ft(.018,.018,.6,8),At(13159630,{metalness:.8,roughness:.25}));Tc.rotation.x=Math.PI/2,Tc.position.set(-2.5,1.35,-8.9),i.add(Tc),[10467504,14205864].forEach((R,b)=>{const z=ut(.08,.5,.22,R);z.position.set(-2.5,1.1,-8.72-b*.26),i.add(z)});const Fu=new x(new ft(.22,.22,.05,16),At(16643810,{emissive:16773840,emissiveIntensity:.5}));Fu.position.set(Sc,W-.04,jo),i.add(Fu);const Ou=new _n(15397631,7,6,2);Ou.position.set(Sc,W-.35,jo),i.add(Ou),Vd(1,En+2,2.2,1.5,1.95),Vd(-1,Ge+2.65,1.4,1.4,1.95),i.updateMatrixWorld(!0);const N0=new Ve().copy(i.matrixWorld).invert(),Qo=new Map,Bu=[];i.traverse(R=>{if(!R.isMesh||!R.geometry||R.userData.keepMesh)return;const b=R.material;if(!b||Array.isArray(b)||b.map||b.transparent||b.uniforms||!R.geometry.getAttribute("uv")||!R.geometry.getAttribute("normal"))return;Qo.has(b.uuid)||Qo.set(b.uuid,{mat:b,geos:[],meshes:[]});const z=R.geometry.clone();z.applyMatrix4(new Ve().multiplyMatrices(N0,R.matrixWorld)),Qo.get(b.uuid).geos.push(z),Qo.get(b.uuid).meshes.push(R)});let zu=0;return Qo.forEach(({mat:R,geos:b,meshes:z})=>{if(b.length<2){b.forEach(wt=>wt.dispose());return}const q=Ha(b,!1);if(b.forEach(wt=>wt.dispose()),!q)return;const j=new x(q,R);j.castShadow=!0,j.receiveShadow=!0,i.add(j),zu+=z.length,z.forEach(wt=>Bu.push(wt))}),Bu.forEach(R=>{R.parent&&R.parent.remove(R)}),i.userData.mergedFrom=zu,{fan:_i,roomLight:pc}}const Hn=new Map,Qf='Tajawal, "Noto Kufi Arabic", "Geeza Pro", "Segoe UI", system-ui, sans-serif';function Lr(i,t){const e=new on(i);return e.colorSpace=Se,e.anisotropy=4,t&&(e.wrapS=e.wrapT=Ke,e.repeat.set(t[0],t[1])),e}function c0(i,t={}){const{w:e=512,h:n=160,bg:s="#FFF6E2",fg:o="#2B1B3A",border:r="#E2B25F"}=t,a=`s|${i}|${e}|${n}|${s}|${o}|${r}`;if(Hn.has(a))return Hn.get(a);const c=document.createElement("canvas");c.width=e,c.height=n;const l=c.getContext("2d");l.fillStyle=s,l.fillRect(0,0,e,n);const d=Math.max(6,n*.055);l.strokeStyle=r,l.lineWidth=d,l.strokeRect(d/2,d/2,e-d,n-d),l.fillStyle=o,l.textAlign="center",l.textBaseline="middle",l.direction="rtl";let u=Math.floor(n*.52);for(l.font=`700 ${u}px ${Qf}`;l.measureText(i).width>e*.86&&u>14;)u-=2,l.font=`700 ${u}px ${Qf}`;l.fillText(i,e/2,n/2+n*.04);const h=Lr(c);return Hn.set(a,h),h}function ny(){const i="sand";if(Hn.has(i))return Hn.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#E7D2A8",e.fillRect(0,0,128,128);for(let s=0;s<900;s++){const o=Math.random()*128,r=Math.random()*128;e.fillStyle=Math.random()>.5?"rgba(196,166,116,0.35)":"rgba(255,246,226,0.35)",e.fillRect(o,r,2,2)}const n=Lr(t,[40,40]);return Hn.set(i,n),n}function tp(){const i="stone";if(Hn.has(i))return Hn.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#D8C6A4",e.fillRect(0,0,128,128),e.strokeStyle="rgba(150,126,94,0.5)",e.lineWidth=2;for(let s=0;s<=128;s+=32){e.beginPath(),e.moveTo(0,s),e.lineTo(128,s),e.stroke();const o=s/32%2?32:0;for(let r=o;r<=128;r+=64)e.beginPath(),e.moveTo(r,s),e.lineTo(r,s+32),e.stroke()}const n=Lr(t,[1,1]);return n.wrapS=n.wrapT=Ke,Hn.set(i,n),n}function ep(i="plain"){const t=`sidewin-${i}`;if(Hn.has(t))return Hn.get(t);const e=128,n=192,s=document.createElement("canvas");s.width=e,s.height=n;const o=s.getContext("2d");o.fillStyle="#E3CFAC",o.fillRect(0,0,e,n);const r=26,a=18,c=76,l=132;o.fillStyle="#8d7654",o.fillRect(r-5,a-5,c+10,l+10);const d=o.createLinearGradient(0,a,0,a+l);if(d.addColorStop(0,"#6f6194"),d.addColorStop(.45,"#8a7a9c"),d.addColorStop(1,"#b9906f"),o.fillStyle=d,o.fillRect(r,a,c,l),o.save(),o.globalAlpha=.18,o.fillStyle="#ffffff",o.beginPath(),o.moveTo(r,a+l*.55),o.lineTo(r+c,a+l*.12),o.lineTo(r+c,a+l*.3),o.lineTo(r,a+l*.78),o.closePath(),o.fill(),o.restore(),o.strokeStyle="#8a6b4a",o.lineWidth=6,o.strokeRect(r,a,c,l),o.lineWidth=4,o.beginPath(),o.moveTo(r+c/2,a),o.lineTo(r+c/2,a+l),o.moveTo(r,a+l*.42),o.lineTo(r+c,a+l*.42),o.stroke(),i==="shutters")for(const h of[4,e-22]){o.fillStyle="#6b4630",o.fillRect(h,a-2,18,l+4),o.fillStyle="#57381f";for(let f=0;f<9;f+=1)o.fillRect(h+3,a+6+f*(l/9),12,4)}else if(i==="mashrabiya"){o.save(),o.beginPath(),o.rect(r,a+l*.42,c,l*.58),o.clip(),o.strokeStyle="#4a2f1f",o.lineWidth=3;for(let h=-6;h<12;h+=1)o.beginPath(),o.moveTo(r+h*12,a+l*.42),o.lineTo(r+h*12+60,a+l),o.stroke(),o.beginPath(),o.moveTo(r+h*12,a+l),o.lineTo(r+h*12+60,a+l*.42),o.stroke();o.restore()}o.save(),o.globalAlpha=.22,o.fillStyle="#6b5540";for(let h=0;h<7;h+=1){const f=r+4+h*11,g=12+h*7%20;o.fillRect(f,a+l+6,3+h%3,g)}o.restore(),o.save(),o.globalAlpha=.35,o.fillStyle="#4a3524",o.fillRect(r-6,a+l+2,c+12,5),o.restore();const u=Lr(s);return Hn.set(t,u),u}function pl(){const i="plaster";if(Hn.has(i))return Hn.get(i);const t=512,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#dcc49a"),s.addColorStop(.5,"#d3b98d"),s.addColorStop(1,"#c9ad82"),n.fillStyle=s,n.fillRect(0,0,t,t);for(let r=0;r<90;r+=1){const a=Math.random()*t,c=Math.random()*t,l=24+Math.random()*90,d=Math.random()>.5,u=n.createRadialGradient(a,c,0,a,c,l);u.addColorStop(0,d?"rgba(238,222,190,0.30)":"rgba(160,132,96,0.24)"),u.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=u,n.beginPath(),n.arc(a,c,l,0,Math.PI*2),n.fill()}for(let r=0;r<26;r+=1){const a=Math.random()*t,c=3+Math.random()*14,l=40+Math.random()*200,d=Math.random()*(t-l),u=n.createLinearGradient(0,d,0,d+l);u.addColorStop(0,"rgba(120,95,66,0.20)"),u.addColorStop(1,"rgba(120,95,66,0)"),n.fillStyle=u,n.fillRect(a,d,c,l)}for(let r=0;r<6;r+=1){const a=Math.random()*(t-120),c=Math.random()*(t-90),l=40+Math.random()*90,d=30+Math.random()*70;n.fillStyle=Math.random()>.5?"rgba(226,206,172,0.55)":"rgba(188,160,120,0.45)",n.fillRect(a,c,l,d),n.strokeStyle="rgba(150,124,88,0.35)",n.lineWidth=1.5,n.strokeRect(a,c,l,d)}const o=Lr(e,[1,1]);return o.wrapS=o.wrapT=Ke,Hn.set(i,o),o}const iy={cinema:12823696,gem:13809039,pyramids:13349007,mosque:13217677,uni:13086094,dorm:13480077,ashrafco:13612440,villa:12560265,cafe:12888459,mall:12099713,rest:12822664,zoo:13020558,station:12953741,bday:14268049,tower:13086349,wed:13218192,flat:12493700,train:13809302,airport:12298643},sy={airport:13693439,ashrafco:16777215,bday:16777215,cafe:16777215,cinema:15204351,dorm:16777215,flat:14285311,gem:16777215,mall:12174002,mosque:16777215,rest:15728639,tower:16121855,train:16777215,uni:15925247,villa:15859711},np=1,Ra=.15,Bs=.22,ma=.8/(1-Ra-Bs),Fs=3.8,ip=3.1,sp=3,op={cinema:"stone3",gem:"stone3",uni:"stone3",train:"stone3",tower:"stone3",ashrafco:"stone3",dorm:"apart70",flat:"apart70",station:"apart70",rest:"apart70",cafe:"plaster3",mosque:"plaster3",villa:"plaster3",bday:"plaster3",mall:"modern3",airport:"modern3",nile:"nileside"},oy={cinema:"roof_cairo",gem:"roof_cairo",mosque:"roof_cairo",uni:"roof_cairo",dorm:"roof_cairo",ashrafco:"roof_cairo",villa:"roof_cairo",cafe:"roof_cairo",rest:"roof_cairo",bday:"roof_cairo",tower:"roof_cairo",wed:"roof_cairo",flat:"roof_cairo",train:"roof_cairo",mall:"roof_modern",airport:"roof_modern",park:"roof_cairo",nile:"roof_cairo",party:"roof_cairo"},rp=.46,ry=.86,ay=new Ws;let Ca=0,Nd;const cy=new Promise(i=>{Nd=i});function fr(i,t){Ca+=1;const e=ay.load(i,()=>{Ca-=1,t&&t(e),Ca===0&&Nd()});return e.colorSpace=Se,e.anisotropy=4,e}const ml=new Map;function Ue(i,t={}){const e=i+JSON.stringify(t);return ml.has(e)||ml.set(e,new pe({color:i,roughness:.9,metalness:0,...t})),ml.get(e)}function ie(i,t,e,n,s){return new x(new J(i,t,e),Ue(n,s))}const ni={sand:15390382,wall:14996402,ink:2825018,gold:14856799,cream:16774882,rose:14048384},ap={cinema:{w:16,d:14,h:9,color:14267266,kind:"cinema"},gem:{w:26,d:20,h:14,color:15128248,kind:"museum"},pyramids:{w:38,d:28,h:0,color:ni.sand,kind:"pyramids",open:!0},mosque:{w:16,d:16,h:9,color:15392708,kind:"mosque"},uni:{w:20,d:14,h:10,color:14732200,kind:"arches"},dorm:{w:14,d:12,h:18,color:14272166,kind:"tower"},ashrafco:{w:14,d:12,h:7,color:13220774,kind:"warehouse"},villa:{w:24,d:15,h:9.5,color:15786696,kind:"villa",slot:24,setback:12.5},cafe:{w:12,d:10,h:6,color:14264698,kind:"cafe"},park:{w:34,d:16,h:6.1,kind:"fair",band:1.6},mall:{w:18,d:14,h:12,color:15128252,kind:"mall"},nile:{w:34,d:16,h:6.1,kind:"nile",band:1.6},party:{w:26,d:16,h:7.5,kind:"party",band:1.6},rest:{w:14,d:12,h:7,color:14465172,kind:"generic"},zoo:{w:24,d:18,h:5,color:14075556,kind:"zoo",open:!0},station:{w:16,d:14,h:6,color:13616820,kind:"gas",open:!0},bday:{w:13,d:11,h:7,color:15257012,kind:"generic"},tower:{w:12,d:12,h:40,color:14734006,kind:"cairoTower"},wed:{w:20,d:16,h:5,color:15128248,kind:"garden",open:!0},flat:{w:13,d:11,h:14,color:14207148,kind:"tower"},train:{w:24,d:16,h:11,color:14865334,kind:"hall"},airport:{w:28,d:18,h:11,color:14602944,kind:"hall"}};function cp(i,t=6,e=1.5,n={}){const s=c0(i,n);return new x(new Pe(t,e),new He({map:s,toneMapped:!1}))}function ly(i=5){const t=new Qt,e=new x(new ft(.16,.26,i,6),Ue(10122576));e.position.y=i/2,t.add(e);const n=Ue(6261317,{side:nn});for(let s=0;s<6;s++){const o=new x(new Xn(.42,2.6,4),n);o.position.y=i-.2,o.rotation.z=Math.PI*.42,o.rotation.y=s/6*Math.PI*2,o.position.x=Math.cos(s/6*Math.PI*2)*.9,o.position.z=Math.sin(s/6*Math.PI*2)*.9,o.rotation.x=0,t.add(o)}return t}function dy(){const i=new Qt,t=Ue(3354682),e=new x(new ft(.16,.22,.34,10),t);e.position.y=.17,i.add(e);const n=new x(new ft(.05,.075,2.45,10),t);n.position.y=1.52,i.add(n);const s=new x(new ft(.105,.105,.1,10),t);s.position.y=2.7,i.add(s);const o=new x(new ft(.075,.105,.2,6),new pe({color:8011538,emissive:16751932,emissiveIntensity:1.15,roughness:.45,metalness:0})),r=new x(new qi(1.5,18),new He({color:16757854,transparent:!0,opacity:.1,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.02,o.position.y=2.86,i.add(o);const a=new x(new Xn(.13,.12,6),t);a.position.y=3.01,i.add(a);const c=new x(new qt(.035,8,6),t);return c.position.y=3.1,i.add(c),i.add(r),i}function hy(i){const t=[],e=[],n=(A,pt,it,ot,lt)=>e.push({minX:A,maxX:pt,minZ:it,maxZ:ot,ceilY:lt}),s=[],o=new Map,r=[],a=new x(new Pe(900,900),new pe({color:ni.sand,map:ny(),roughness:1}));a.rotation.x=-Math.PI/2,a.name="ground",a.receiveShadow=!0,i.add(a);const c=(A,pt,it,ot)=>{t.push({minX:A-it/2,maxX:A+it/2,minZ:pt-ot/2,maxZ:pt+ot/2})},l=5.2,d=3,u=2.4,h={w:14,d:12,h:8,color:ni.wall,kind:"generic"},f=(A,pt)=>pt.slot||(pt.h>0&&A.facade?Math.min(pt.h,Fs)*ma:pt.w),g=[],v=[],p=[];gs.forEach((A,pt)=>{const it=ap[A.id]||h,ot={pl:A,cf:it,w:f(A,it)};it.h>0?(pt%2===0?g:v).push(ot):p.push(ot)});const m=new Map,y=[];let w=0,T=0;function L(A,pt){let ot=-(A.reduce((lt,bt)=>lt+bt.w,0)+u*Math.max(0,A.length-1))/2;w=Math.min(w,ot);for(const lt of A){const bt=ot+lt.w/2,Ct=pt===0?-1:1;m.set(lt.pl.id,{x:bt,z:Ct*(l+d+(lt.cf.setback||0)+lt.cf.d/2),facing:pt}),ot+=lt.w+u,T=Math.max(T,ot)}}L(g,Math.PI),L(v,0),p.forEach((A,pt)=>{const it=pt%2===0?1:-1;m.set(A.pl.id,{x:-70+pt*42,z:it*(l+d+A.cf.d/2+46),facing:it>0?Math.PI:0})});for(const A of gs){const pt=ap[A.id]||h,it=m.get(A.id)||{x:A.x*np,z:A.z*np,facing:0},ot=it.x,lt=it.z,bt=it.facing,Ct=Math.cos(bt),C=Math.sin(bt),S=(K,vt)=>({x:ot+K*Ct+vt*C,z:lt-K*C+vt*Ct}),N=new Qt;if(N.position.set(ot,.12,lt),N.rotation.y=bt,i.add(N),A.id==="villa"){ey({group:N,addCollider:c,toWorld:S,addInterior:n}),y.push({x:ot,side:Math.sign(lt)||1,gap:17.5}),y.push({x:ot,side:-(Math.sign(lt)||1),gap:6.5});const K=S(0,22.5);o.set(A.id,{place:A,center:{x:ot,z:lt},entrance:{x:K.x,z:K.z},group:N});continue}const rt=pt.w+6,mt=pt.d+6,ct=tp().clone();ct.needsUpdate=!0,ct.wrapS=ct.wrapT=Ke,ct.repeat.set(rt/2,mt/4);const zt=new x(new J(rt,.12,mt),new pe({color:13349778,map:ct,roughness:1}));zt.position.set(ot,.06,lt),i.add(zt),s.push({minX:ot-rt/2,maxX:ot+rt/2,minZ:lt-mt/2,maxZ:lt+mt/2,h:.12});const It=new x(new J(rt+.4,.18,mt+.4),Ue(12889734));It.position.set(ot,.09,lt),It.renderOrder=-1,i.add(It);const at=pt.d,de=A.facade?op[A.id]:null,Mt=de?ip*sp:0,dt=de?Math.max(1,Math.min(3,Math.round((pt.h-Fs)/Mt))):0,st=de?Fs+dt*Mt+.5:pt.h;st>0&&y.push({x:ot,side:Math.sign(lt)||1});const yt=st>0&&A.facade?fr("/emy-world-3d/"+A.facade):null,gt=de?fr("/emy-world-3d/art/storeys/g_"+A.id+".webp"):null,Wt=A.facade?oy[A.id]:null,Ut=Wt?fr("/emy-world-3d/art/storeys/"+Wt+".webp"):null,ae=Fs*(pt.band||1),H=yt?Math.min(st,ae):0,Et=H*ma,G=pt.slot||(yt?Et:pt.w);if(yt&&(yt.wrapS=yt.wrapT=xn,yt.repeat.set(1,1-Ra-Bs),yt.offset.set(0,Bs)),st>0){if(yt){const K=pl().clone();K.needsUpdate=!0,K.wrapS=K.wrapT=Ke,K.repeat.set(Math.max(1,at/9),Math.max(1,st/9));const vt=iy[A.id]||15786178,Gt=[0,.16,.3,.09,.22][A.id.length%5],se=new ce(vt).lerp(new ce(8019778),Gt).getHex(),Jt=se,ue=new pe({color:se,map:K,roughness:.95}),je=Ue(10125148),Te=new x(new J(G,st,at),[ue,ue,je,ue,ue,ue]);Te.position.y=st/2,Te.castShadow=!0,Te.receiveShadow=!0,N.add(Te);const We=new x(new Pe(Et,H),new He({map:yt,toneMapped:!1}));We.position.set(0,H/2,at/2+.01),N.add(We),[-1,1].forEach(be=>{for(let Ae=.7;Ae<st-.3;Ae+=1.3){const Ie=ie(.28,1.05,.3,14271131);Ie.position.set(be*(G/2-.04),Ae,at/2-.15),N.add(Ie)}});const Xe=ie(G+.2,.8,at+.2,new ce(se).multiplyScalar(.82).getHex());Xe.position.y=.4,N.add(Xe),[-1,1].forEach(be=>{const Ae=ie(.32,.3,at+.34,Jt);Ae.position.set(be*(G/2+.05),st-.15,0),N.add(Ae)});const Vn=st>12?5:4,qn=Math.max(2,Math.round(at/2.7)),Yn=14996142,ve=[7307116,9068354,6254458,10123854];if([-1,1].forEach(be=>{for(let Rt=0;Rt<Vn;Rt++){const M=2.4+Rt*((st-3.4)/Math.max(1,Vn-1));for(let V=0;V<qn;V++){const W=-at/2+at/(qn+1)*(V+1),$=(Rt*3+V)%5,X=ie(.12,1.66,1.26,Yn);X.position.set(be*(G/2+.06),M,W),N.add(X);const Tt=new pe({map:ep($===0?"shutters":$===1?"mashrabiya":"plain"),color:10132118,roughness:.45,metalness:.1}),Nt=new x(new J(.08,1.4,1),Tt);Nt.position.set(be*(G/2+.035),M,W),N.add(Nt);const Ht=ie(.34,.12,1.42,14206108);if(Ht.position.set(be*(G/2+.1),M-.9,W),N.add(Ht),$===2||$===3){const Vt=ve[(Rt+V)%ve.length];[-1,1].forEach(te=>{const ee=ie(.07,1.4,.44,Vt);ee.position.set(be*(G/2+.1),M,W+te*.42),N.add(ee)})}if($===4){const Vt=ie(.4,.42,.66,14078922);Vt.position.set(be*(G/2+.26),M-.58,W),N.add(Vt);const te=ie(.03,.34,.58,9407620);te.position.set(be*(G/2+.47),M-.58,W),N.add(te)}}}const Ae=new x(new ft(.07,.07,st,6),Ue(9274488));Ae.position.set(be*(G/2+.1),st/2,at/2-.3),N.add(Ae);const Ie=ie(.02,2.2+st%1.7,1.5,7034176,{transparent:!0,opacity:.1});Ie.position.set(be*(G/2+.02),1.2,-at/2+1.6),N.add(Ie)}),gt){const be=Mt*.8,Ae=Math.min(1,Et/be);for(let Ie=0;Ie<dt;Ie++){const Rt=Ie===0?gt:gt.clone();Rt.needsUpdate=!0,Rt.wrapS=Rt.wrapT=xn;const M=Ie%2===1;Rt.repeat.set(M?-Ae:Ae,1),Rt.offset.set(M?(1+Ae)/2:(1-Ae)/2,0);const V=new x(new Pe(Et,Mt),new He({map:Rt,toneMapped:!1}));V.position.set(0,H+Mt*(Ie+.5),at/2+.012+Ie*.002),N.add(V)}}if(!gt&&st>H+1.4){const be=Math.max(2,Math.round(G/2.2));for(let Ae=H+1.5;Ae+1.2<st;Ae+=3)for(let Ie=0;Ie<be;Ie++){const Rt=-G/2+G/(be+1)*(Ie+1),M=(Math.round(Ae)+Ie)%3===1?"shutters":"plain",V=ep(M),W=new pe({map:V,roughness:.55,metalness:.05}),$=new x(new J(1.15,1.55,.1),W);$.position.set(Rt,Ae,at/2+.05),N.add($);const X=ie(1.35,.12,.3,15258798);X.position.set(Rt,Ae-.84,at/2+.09),N.add(X)}}if(Ut){Ut.wrapS=Ut.wrapT=xn;const be=ry-rp;Ut.repeat.set(1,be),Ut.offset.set(0,rp);const Ae=1.5/be,Ie=Et/Ae,Rt=new x(new Pe(Et,Ie),new pe({map:Ut,color:sy[A.id]||16777215,roughness:1,metalness:0}));Rt.position.set(0,st-.1+Ie/2,at/2+.02),N.add(Rt)}const hn=ie(G-.24,.25,at-.24,9137997);hn.position.y=st+.45,N.add(hn);const tn=ie(Et+1.2,.3,1.6,14469540);tn.position.set(0,.15,at/2+.7),N.add(tn);const yn=ie(Et+1.2,.06,1.65,9270096);yn.position.set(0,.03,at/2+.7),N.add(yn)}else{const K=pl().clone();K.needsUpdate=!0,K.wrapS=K.wrapT=Ke,K.repeat.set(Math.max(1,G/9),Math.max(1,st/9));const vt=new pe({color:pt.color,map:K,roughness:.95}),Gt=new x(new J(G,st,at),vt);Gt.position.y=st/2,Gt.castShadow=!0,Gt.receiveShadow=!0,N.add(Gt);const se=ie(G+.6,.5,at+.6,15984328);se.position.y=st+.2,N.add(se);const Jt=[...A.id].reduce((ue,je)=>ue+je.charCodeAt(0),7);Zx(N,{w:G,h:st,d:at,kind:pt.kind,seed:Jt,mat:Ue})}c(ot,lt,G,at)}if(st===0&&A.facade){const K=Fs,vt=5,Gt=Fs*ma,se=fr("/emy-world-3d/"+A.facade);se.wrapS=se.wrapT=xn,se.repeat.set(.94,1-Ra-Bs),se.offset.set(.03,Bs);const Jt=lt>0?Math.PI:0,ue=new Qt;ue.position.set(ot,.12,lt-Math.sign(lt)*(at/2+3.2)),ue.rotation.y=Jt,i.add(ue);const je=pl().clone();je.needsUpdate=!0,je.wrapS=je.wrapT=Ke,je.repeat.set(Math.max(1,vt/9),Math.max(1,K/9));const Te=new pe({color:15786178,map:je,roughness:.95}),We=Ue(10125148),Xe=new x(new J(Gt,K,vt),[Te,Te,We,Te,Te,Te]);Xe.position.y=K/2,Xe.castShadow=!0,Xe.receiveShadow=!0,ue.add(Xe);const Vn=new x(new Pe(Gt*1.16,K*1.16),new He({map:se,toneMapped:!1}));Vn.position.set(0,K/2,vt/2+.01),ue.add(Vn),[-1,1].forEach(Ie=>{for(let Rt=.7;Rt<K-.3;Rt+=1.3){const M=ie(.26,1.05,.28,14271131);M.position.set(Ie*(Gt/2-.04),Rt,vt/2-.14),ue.add(M)}});const qn=ie(Gt+.1,.16,vt+.1,14271648);qn.position.y=K+.08,ue.add(qn);const Yn=ie(Gt+.06,.18,vt+.06,9137997);Yn.position.y=K+.25,ue.add(Yn);const ve=ie(Gt+.5,.16,1,14469540);ve.position.set(0,.08,vt/2+.5),ue.add(ve);const hn=1.15,tn=2.15,yn=14205856,be=ie(hn,tn,.26,2365970);be.position.set(0,tn/2,vt/2+.02),ue.add(be),[-1,1].forEach(Ie=>{const Rt=ie(.14,tn+.12,.34,yn);Rt.position.set(Ie*(hn/2+.07),(tn+.12)/2,vt/2+.05),ue.add(Rt)});const Ae=ie(hn+.42,.2,.38,yn);Ae.position.set(0,tn+.22,vt/2+.05),ue.add(Ae),c(ue.position.x,ue.position.z,Gt,vt)}if(!yt){const K=Math.min(G*.2,2.6),vt=cp(A.name,K,K*.26);vt.position.set(0,st>0?Math.min(st*.62,st-1.6):2.2,at/2+.22),N.add(vt);const Gt=ie(K+.3,K*.26+.3,.12,ni.ink);Gt.position.set(0,vt.position.y,at/2+.06),N.add(Gt),st===0&&[-1,1].forEach(se=>{const Jt=ie(.1,vt.position.y,.1,9071172);Jt.position.set(se*(K/2-.08),vt.position.y/2,at/2+.2),N.add(Jt)})}if(!yt||pt.kind==="villa")switch(pt.kind){case"cinema":{const K=ie(G*.8,2.2,1.2,ni.ink);K.position.set(0,3.4,at/2+.7),N.add(K);const vt=cp(A.name,Math.min(G*.34,4.4),1.1,{bg:"#2B1B3A",fg:"#E2B25F",border:"#E2B25F"});vt.position.set(0,3.4,at/2+1.32),N.add(vt);for(let se=0;se<4;se++){const Jt=ie(G*.16,.12,1.6,se%2?ni.cream:ni.rose);Jt.position.set(-G*.28+se*G*.19,2.1,at/2+1),N.add(Jt)}const Gt=ie(3.4,2.4,.2,3811908);Gt.position.set(0,1.2,at/2+.08),N.add(Gt);break}case"museum":{for(let K=0;K<4;K++){const vt=ie(G*.9-K*1.6,.3,1.4,15786950);vt.position.set(0,.15+K*.3,at/2+1.6-K*1.2),N.add(vt)}for(let K=0;K<6;K++){const vt=new x(new ft(.45,.5,st*.8,10),Ue(15918794));vt.position.set(-G*.36+K*(G*.72)/5,st*.4,at/2+.9),N.add(vt)}break}case"pyramids":{[[15,22],[11,16],[7,11]].forEach(([vt,Gt],se)=>{const Jt=new x(new Xn(vt,Gt,4),Ue(14469020));Jt.rotation.y=Math.PI/4,Jt.position.set(-12+se*13,Gt/2,-4+se*3),N.add(Jt)});break}case"mosque":{const K=new x(new qt(4.4,16,10,0,Math.PI*2,0,Math.PI/2),Ue(15326400));K.position.set(0,st,0),N.add(K);const vt=new x(new Xn(.25,1.6,8),Ue(ni.gold));vt.position.set(0,st+4.7,0),N.add(vt),[-1,1].forEach(Gt=>{const se=new x(new ft(.55,.75,16,8),Ue(15524036));se.position.set(Gt*(G/2+1.2),8,at/2-1),N.add(se);const Jt=new x(new Xn(.8,1.8,8),Ue(ni.gold));Jt.position.set(Gt*(G/2+1.2),16.8,at/2-1),N.add(Jt)});break}case"arches":{for(let K=0;K<5;K++){const vt=ie(1,st*.7,1,15918794);vt.position.set(-G*.36+K*(G*.72)/4,st*.35,at/2+1),N.add(vt)}break}case"cairoTower":{const K=new x(new ft(2.2,3.2,40,12),Ue(15129021));K.position.y=20,N.add(K);const vt=new x(new ft(4.4,3.4,3.2,12),Ue(15787208));vt.position.y=33,N.add(vt);const Gt=new x(new ft(.6,1.2,8,8),Ue(ni.gold));Gt.position.y=39,N.add(Gt);break}case"warehouse":{for(let K=0;K<3;K++){const vt=new x(new ft(.55,.55,1.2,10),Ue([14048384,7317718,16767370][K]));vt.position.set(-3+K*2.2,.6,at/2+2.2),N.add(vt)}break}case"villa":{const K=pt.setback||0,vt=at/2+K,Gt=14207400,se=15260864,Jt=1.15,ue=ie(G-.8,.12,K-.6,Gt);ue.position.set(0,.06,at/2+K/2),N.add(ue);const je=ie(3.2,.14,K-.4,se);je.position.set(0,.08,at/2+K/2),N.add(je);const Te=2.4,We=(G-2*Te)/2;[-1,1].forEach(ve=>{const hn=ie(We,Jt,.45,se);hn.position.set(ve*(Te+We/2),Jt/2,vt-.3),N.add(hn);const tn=ie(We+.16,.14,.62,14470575);tn.position.set(ve*(Te+We/2),Jt+.07,vt-.3),N.add(tn);const yn=S(ve*(Te+We/2),vt-.3);c(yn.x,yn.z,We,.5);const be=ie(.9,2.7,.9,se);be.position.set(ve*Te,1.35,vt-.3),N.add(be);const Ae=ie(1.1,.16,1.1,14470575);Ae.position.set(ve*Te,2.76,vt-.3),N.add(Ae);const Ie=new x(new qt(.22,10,8),Ue(15128762));Ie.position.set(ve*Te,3,vt-.3),N.add(Ie);const Rt=S(ve*Te,vt-.3);c(Rt.x,Rt.z,1,1);const M=new Qt;M.position.set(ve*Te,0,vt-.35),M.rotation.y=ve*1.15;for(let X=0;X<5;X++){const Tt=ie(.05,2.1,.05,2828848);Tt.position.set(ve*(.25+X*.32),1.1,0),M.add(Tt)}[.25,2.05].forEach(X=>{const Tt=ie(1.7,.06,.05,2828848);Tt.position.set(ve*1.05,X,0),M.add(Tt)}),N.add(M);const V=ie(.45,1.7,K,se);V.position.set(ve*(G/2-.25),.85,at/2+K/2),N.add(V);const W=ie(.6,.14,K,14470575);W.position.set(ve*(G/2-.25),1.75,at/2+K/2),N.add(W);const $=S(ve*(G/2-.25),at/2+K/2);c($.x,$.z,.55,K)});const Xe=new Qt;Xe.position.set(6.6,0,at/2+K*.55);const Vn=ie(6.2,.1,4,6271186,{roughness:.15,metalness:.15});Vn.position.y=.05,Xe.add(Vn),[[0,2.2,6.6,.4],[0,-2.2,6.6,.4],[3.3,0,.4,4.4],[-3.3,0,.4,4.4]].forEach(([ve,hn,tn,yn])=>{const be=ie(tn,.34,yn,14997434);be.position.set(ve,.17,hn),Xe.add(be)}),N.add(Xe);const qn=S(6.6,at/2+K*.55);c(qn.x,qn.z,6.8,4.6),[[-6.6,.45],[6.4,.85],[-7.6,.85]].forEach(([ve,hn])=>{const tn=S(ve,at/2+K*hn);$t(tn.x,tn.z,5)});const Yn=new x(new qt(.18,10,8),Ue(16769968,{emissive:16757575,emissiveIntensity:1.2}));Yn.position.set(2.6,2.9,at/2+.3),N.add(Yn);break}case"cafe":{const K=ie(G*.9,.2,2.4,ni.rose);K.position.set(0,3.2,at/2+1.1),N.add(K);for(let vt=0;vt<3;vt++){const Gt=new x(new ft(.55,.55,.1,12),Ue(16182488));Gt.position.set(-3.2+vt*3.2,.85,at/2+2.6),N.add(Gt);const se=new x(new ft(.08,.08,.85,6),Ue(7034176));se.position.set(-3.2+vt*3.2,.42,at/2+2.6),N.add(se)}break}case"fair":break;case"nile":break;case"stage":break;case"zoo":{const K=Ue(13482904);[[0,-9,24,.4],[0,9,24,.4],[-12,0,.4,18],[12,0,.4,18]].forEach(([vt,Gt,se,Jt])=>{const ue=new x(new J(se||.4,1.2,Jt||.4),K);ue.position.set(vt,.6,Gt),N.add(ue)});break}case"gas":{const K=ie(12,.5,8,15918794);K.position.set(0,4.6,0),N.add(K),[-3,3].forEach(vt=>{const Gt=ie(.9,1.8,.6,14048384);Gt.position.set(vt,.9,0),N.add(Gt)});break}case"garden":{const K=new x(new Cn(2.6,.25,6,16,Math.PI),Ue(ni.rose));K.position.set(0,2.6,0),N.add(K);for(let vt=0;vt<4;vt++){const Gt=ie(.8,.1,.8,16182488);Gt.position.set(-6+vt*4,.55,5),N.add(Gt)}break}case"hall":{const K=new x(new ft(6,6,G*.9,16,1,!0,0,Math.PI),Ue(15260864,{side:nn}));K.rotation.z=Math.PI/2,K.position.set(0,st*.8,0),N.add(K);break}}const et=S(0,at/2+2.5),_t={x:et.x,z:et.z};o.set(A.id,{place:A,center:{x:ot,z:lt},entrance:_t,group:N})}const P=T-w+26+54*2,B=(w+T)/2,tt=tp().clone();tt.needsUpdate=!0,tt.wrapS=tt.wrapT=Ke,tt.repeat.set(P/4,l*2/4);const _=new x(new J(P,.12,l*2),new pe({color:10129539,map:tt,roughness:1}));_.position.set(B,0,0),_.receiveShadow=!0,i.add(_),s.push({minX:B-P/2,maxX:B+P/2,minZ:-l,maxZ:l,h:.06});const E=1.15;[-1,1].forEach(A=>{const pt=[];for(let lt=B-P/2;lt<B+P/2;lt+=E+.06){const bt=new J(E,.2,.36);bt.translate(lt+E/2,.1,A*(l+.18)),pt.push(bt)}const it=Ha(pt,!1),ot=new x(it,Ue(13616038));ot.receiveShadow=!0,ot.castShadow=!0,i.add(ot)});const U=new Map;function O(A,pt,it,ot){const lt=A.uuid+"|"+pt+"|"+it+"|"+ot;let bt=U.get(lt);return bt||(bt=A.clone(),bt.needsUpdate=!0,bt.wrapS=Ke,bt.wrapT=xn,bt.repeat.set(pt,it),bt.offset.set(0,ot),U.set(lt,bt)),bt}const k=new Map;function Z(A,pt){let it=k.get(A);it||(it={done:!1,subs:[],tex:null},k.set(A,it),fr(A,ot=>{it.tex=ot,it.done=!0,it.subs.forEach(lt=>lt(ot)),it.subs.length=0})),it.done?pt(it.tex):it.subs.push(pt)}const F=gs.filter(A=>A.facade&&op[A.id]);[1,-1].forEach(A=>{let pt=A>0?T+u:w-u;for(let it=0;it<15;it++){const ot=8+it*7%6,lt=8+it*5%9+it%4*2,bt=10+it*3%5;[-1,1].forEach(Ct=>{const C=pt+A*ot/2,S=Ct*(l+d+bt/2+it%3*1.4),N=new Qt;N.position.set(C,.12,S),N.rotation.y=Ct>0?Math.PI:0,i.add(N);const rt=F[(it*5+(Ct>0?3:0)+(A>0?7:0))%F.length],mt="/emy-world-3d/"+rt.facade,ct="/emy-world-3d/art/storeys/g_"+rt.id+".webp",zt=[16777215,16182492,15391942,16643302,15720909,15918290],It=zt[(it+(Ct>0?2:0)+(A>0?4:0))%zt.length],at=Math.min(Fs,Math.max(2.6,lt-2.2)),de=ip*sp,Mt=Math.max(1,Math.min(3,Math.round((lt-at)/de))),dt=Mt*de,st=at+dt,yt=at*ma,gt=Ue(10125148),Wt=[{i:0,w:bt},{i:1,w:bt},{i:4,w:ot},{i:5,w:ot}],Ut=[gt,gt,gt,gt,gt,gt],ae=[gt,gt,gt,gt,gt,gt];Wt.forEach(G=>{Ut[G.i]=new He({color:It,toneMapped:!1}),ae[G.i]=new He({color:It,toneMapped:!1})});const H=new x(new J(ot,at,bt),Ut);if(H.position.y=at/2,N.add(H),dt>.4){const G=new x(new J(ot,dt,bt),ae);G.position.y=at+dt/2,N.add(G)}Z(mt,G=>{Wt.forEach(et=>{const _t=Ut[et.i];_t.map=O(G,Math.max(1,Math.round(et.w/yt)),1-Ra-Bs,Bs),_t.needsUpdate=!0})}),Z(ct,G=>{Wt.forEach(et=>{const _t=ae[et.i];_t.map=O(G,Math.max(1,Math.round(et.w/(de*.8))),Mt,0),_t.needsUpdate=!0})});const Et=ie(ot+.4,.42,bt+.4,11047290);Et.position.set(C,st+.21,S),i.add(Et),c(C,S,ot,bt)}),pt+=A*(ot+u)}});const Q=9071172,Y=7032625;function ht(A,pt,it=.62,ot=0){const lt=new Qt,bt=ie(it,it,it,Q);bt.position.y=it/2,lt.add(bt),[-1,1].forEach(C=>{const S=ie(it*.08,it*.9,it*1.02,Y);S.position.set(C*it*.32,it/2,0),lt.add(S)});const Ct=ie(it*1.02,it*.08,it*1.02,Y);return Ct.position.y=it*.96,lt.add(Ct),lt.position.set(A,.12,pt),lt.rotation.y=ot,i.add(lt),c(A,pt,it,it),lt}function St(A,pt,it){const ot=new Qt,lt=ie(1.7,.09,.46,Q);lt.position.y=.45,ot.add(lt);const bt=ie(1.7,.42,.08,Q);return bt.position.set(0,.72,-.19),ot.add(bt),[-.72,.72].forEach(Ct=>{const C=ie(.1,.45,.42,Y);C.position.set(Ct,.22,0),ot.add(C)}),ot.position.set(A,.12,pt),ot.rotation.y=it,i.add(ot),c(A,pt,1.7,.6),ot}function Pt(A,pt,it){const ot=new Qt,lt=ie(2,.16,1.1,Q);lt.position.y=.78,ot.add(lt),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([Ct,C])=>{const S=ie(.08,.34,.08,Y);S.position.set(Ct*.92,.98,C*.48),ot.add(S)}),[-.72,.72].forEach(Ct=>{const C=new x(new ft(.42,.42,.1,14),Ue(4863268));C.rotation.z=Math.PI/2,C.position.set(Ct,.42,.6),ot.add(C)});const bt=ie(.08,.08,1.5,Y);return bt.position.set(0,.62,-1.2),bt.rotation.x=-.16,ot.add(bt),[[-.4,0],[.15,.1],[.6,-.05]].forEach(([Ct,C],S)=>{const N=new x(new qt(.24,10,8),Ue(S%2?13215864:14205850));N.scale.set(1,.8,.9),N.position.set(Ct,.98,C),ot.add(N)}),ot.position.set(A,.12,pt),ot.rotation.y=it,i.add(ot),c(A,pt,2,1.2),ot}function $t(A,pt,it=4.4){const ot=new Qt,lt=new x(new ft(.13,.2,it*.55,8),Ue(8018490));lt.position.y=it*.28,ot.add(lt);const bt=Ue(6061890,{roughness:1});return[[0,.8,0,.78],[-.45,.72,.2,.58],[.45,.74,-.15,.62],[.1,.92,.1,.5]].forEach(([Ct,C,S,N])=>{const rt=new x(new qt(1*N,10,8),bt);rt.position.set(Ct,it*C,S),rt.scale.set(1.1,.9,1.1),ot.add(rt)}),ot.position.set(A,.12,pt),i.add(ot),c(A,pt,.5,.5),ot}const ne=(A,pt,it=2.4)=>{let ot=A;for(let lt=0;lt<12;lt++){const bt=y.find(Ct=>Ct.side===pt&&Math.abs(Ct.x-ot)<(Ct.gap||it));if(!bt)break;ot=bt.x+(bt.gap||it)}return ot},nt=14,xt=Math.ceil((B-P/2+6)/nt)*nt;for(let A=xt;A<B+P/2-6;A+=nt)[-1,1].forEach(pt=>{const it=dy(),ot=pt*(l+.75);it.position.set(ne(A+(pt>0?0:nt/2),pt),.12,ot),i.add(it),c(it.position.x,ot,.5,.5)});for(let A=xt-5;A<B+P/2-8;A+=27)[-1,1].forEach(pt=>{const it=ly(5.2),ot=pt*(l+.9);it.position.set(ne(A+(pt>0?9:0),pt),.12,ot),i.add(it),c(it.position.x,ot,.6,.6)});const Lt=l+1,Ot=[["crate",-34,1,.2],["cart",-27,-1,0],["bench",-21,-1,0],["tree",-19.6,1,4.6],["crate",-9,1,.6],["tree",3,-1,4.2],["bench",9,1,0],["crate",15,-1,.1],["cart",22,1,0],["tree",30,-1,4.8],["bench",37,-1,0],["crate",44,1,.4]];for(const[A,pt,it,ot]of Ot){const lt=it*Lt,bt=ne(pt,it);A==="crate"?ht(bt,lt,.6,ot):A==="bench"?St(bt,lt,it>0?Math.PI:0):A==="cart"?Pt(bt,lt,it>0?Math.PI:0):$t(bt,lt,ot)}const re=(A,pt)=>{let it=0;for(const ot of s)A>ot.minX&&A<ot.maxX&&pt>ot.minZ&&pt<ot.maxZ&&(it=Math.max(it,ot.h));return it};i.updateMatrixWorld(!0);const Yt=new Map;i.traverse(A=>{if(!A.isMesh||!A.geometry||A.userData.dynamic)return;const pt=A.material;if(!pt||Array.isArray(pt)||pt.transparent||pt.uniforms||pt.map||!A.geometry.getAttribute("uv")||!A.geometry.getAttribute("normal"))return;Yt.has(pt.uuid)||Yt.set(pt.uuid,{mat:pt,geos:[],meshes:[]});const it=Yt.get(pt.uuid),ot=A.geometry.clone();ot.applyMatrix4(A.matrixWorld),it.geos.push(ot),it.meshes.push(A)});let fe=0,_e=0;Yt.forEach(({mat:A,geos:pt,meshes:it})=>{if(pt.length<2){pt.forEach(bt=>bt.dispose());return}const ot=Ha(pt,!1);if(!ot){pt.forEach(bt=>bt.dispose());return}pt.forEach(bt=>bt.dispose());const lt=new x(ot,A);lt.castShadow=!0,lt.receiveShadow=!0,lt.name="merged-static",i.add(lt),it.forEach(bt=>{bt.parent&&bt.parent.remove(bt)}),fe+=it.length,_e+=it.length-1}),i.userData.mergeReport={mergedMeshes:fe,savedCalls:_e};const he=A=>r.forEach(pt=>pt(A));return Ca===0&&Nd(),{colliders:t,walkables:s,places:o,interiors:e,heightAt:re,update:he,ready:cy}}const lp={skin:15779488,hair:7161134};function Mn(i,t={}){return new pe({color:i,roughness:.85,metalness:0,...t})}function uy(i=1){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,128);let n=i*9301+49297;const s=()=>(n=(n*9301+49297)%233280)/233280;for(let r=0;r<22;r++){const a=s()*128,c=3+s()*8,l=.74+s()*.18,d=e.createLinearGradient(a-c,0,a+c,0);d.addColorStop(0,"rgba(255,255,255,0)"),d.addColorStop(.5,`rgba(${Math.round(255*l)},${Math.round(252*l)},${Math.round(248*l)},0.6)`),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.fillRect(a-c,0,c*2,128)}for(let r=0;r<2200;r++){const a=.04+s()*.07;e.fillStyle=s()>.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a*.85})`,e.fillRect(s()*128,s()*128,1,1)}const o=new on(t);return o.wrapS=o.wrapT=Ke,o.repeat.set(2.2,2.2),o.anisotropy=4,o}function Fi(i,t,e,n,s){const o=new Qt;return o.name=t,o.position.set(e,n,s),i.add(o),o}function gn(i,t,e,n=0,s=0,o=0){const r=new x(t,e);return r.position.set(s,n,o),i.add(r),r}function l0(i={}){const{height:t=1,skin:e=lp.skin,hair:n=lp.hair,top:s=15312814,lower:o=15312814,shoe:r=8014386,bag:a=null,girl:c=!0,hairLength:l=.13}=i,d=new Qt,u=new Qt;u.name="body",d.add(u);const h=Mn(e,{roughness:.72}),f=Mn(n,{roughness:.9}),g=uy(3),v=Mn(s,{roughness:.92,map:g}),p=Mn(o,{roughness:.92,map:g}),m=Mn(r,{roughness:.6}),y=Mn(new ce(s).multiplyScalar(.82).getHex(),{roughness:.9,map:g}),w=Mn(new ce(o).multiplyScalar(.84).getHex(),{roughness:.9,map:g}),T=Fi(u,"hips",0,.62,0),L=Fi(T,"torso",0,0,0),I=new x(new ft(.08,.076,.12,16),v);I.position.y=.06,L.add(I);const P=new x(new ft(.104,.08,.19,16),v);P.position.y=.195,P.scale.set(1,1,.7),L.add(P);for(const dt of[1,-1]){const st=new x(new qt(.03,12,10),v);st.position.set(.088*dt,.262,0),st.scale.set(1.1,.75,.85),L.add(st)}const B=new x(new ft(.04,.055,.045,14),v);B.position.y=.286,L.add(B);const tt=new x(new Cn(.041,.007,6,16),y);tt.position.y=.306,tt.rotation.x=Math.PI/2,L.add(tt);const _=new x(new J(.012,.1,.008),y);_.position.set(0,.225,.07),L.add(_);const E=Mn(3090982,{roughness:.4});for(let dt=0;dt<3;dt++){const st=new x(new qt(.0055,10,8),E);st.position.set(0,.19+dt*.033,.075),st.scale.set(1,1,.55),L.add(st)}const U=new x(new ft(.085,.082,.026,16),y);if(U.position.y=.004,L.add(U),c){const dt=new ft(.084,.168,.27,40,6,!0),st=dt.attributes.position;for(let Ut=0;Ut<st.count;Ut++){const ae=st.getX(Ut),H=st.getY(Ut),Et=st.getZ(Ut),G=Math.atan2(Et,ae),et=(.135-H)/.27,_t=1+.045*Math.sin(G*11)*et+.02*Math.sin(G*23)*et;st.setX(Ut,ae*_t),st.setZ(Ut,Et*_t),st.setY(Ut,H-.012*et*et)}dt.computeVertexNormals();const yt=new x(dt,p);yt.position.y=-.115,yt.material.side=nn,T.add(yt);const gt=new x(new ft(.099,.096,.04,28),w);gt.position.y=.014,T.add(gt);const Wt=new x(new Cn(.169,.006,6,28),w);Wt.rotation.x=Math.PI/2,Wt.position.y=-.252,T.add(Wt)}else{const dt=new x(new ft(.079,.098,.17,14),p);dt.position.y=-.072,T.add(dt)}const O=Fi(L,"neck",0,.3,0);gn(O,new ft(.026,.03,.055,10),h,.018);const k=Fi(O,"head",0,.055,0),Z=.075,F=Z*.9;gn(k,new qt(Z,22,18),h,F).scale.set(.9,1.06,.94);const Y=Math.PI/2,ht=1.5,St=new x(new qt(Z*1.045,30,20,0,Math.PI*2,0,Math.PI*.3),f);St.position.y=F+.001,St.scale.set(.94,1.06,.97),k.add(St);const Pt=new x(new qt(Z*1.045,30,20,Y+ht/2,Math.PI*2-ht,Math.PI*.26,Math.PI*.2),f);Pt.position.y=F+.001,Pt.scale.set(.94,1.06,.97),k.add(Pt);const $t=new x(new qt(Z*1.045,30,20,Y+ht/2,Math.PI*2-ht,Math.PI*.4,Math.PI*.46),f);$t.position.y=F,$t.scale.set(.94,1.06,.97),k.add($t);const ne=new x(new qt(Z*.86,26,16),f);ne.position.set(0,F+.029,.02),ne.scale.set(1.06,.4,1),ne.rotation.x=-.22,k.add(ne);for(const dt of[1,-1]){const st=new x(new qt(.016,8,6),h);st.position.set(.07*dt,F-.004,-.004),st.scale.set(.5,1,.8),k.add(st)}if(c){const dt=Math.PI*(.72+l*2.2),st=new x(new qt(Z*.99,30,24,Y+ht/2,Math.PI*2-ht,0,dt),f);st.position.set(0,F-.004,-.01),st.scale.set(1,1.42,1.03),st.material.side=nn,k.add(st)}const nt=(dt,st)=>{const yt=dt/.0675,gt=(st-F)/.0795;return .0705*Math.sqrt(Math.max(.02,1-yt*yt-gt*gt))},xt=Mn(16183783,{roughness:.26}),Lt=Mn(4861724,{roughness:.22}),Ot=Mn(1707784,{roughness:.18}),re=Mn(16776696,{roughness:.08}),Yt=Mn(2824720,{roughness:.5}),fe=Mn(new ce(e).multiplyScalar(.9).getHex(),{roughness:.6}),_e=Mn(new ce(e).multiplyScalar(.46).getHex(),{roughness:.65}),he=Mn(new ce(e).multiplyScalar(.84).getHex(),{roughness:.8}),A=F+.009,pt=.027;for(const dt of[1,-1]){const st=pt*dt,yt=nt(pt,A)-.0075;gn(k,new qt(.0185,14,10),he,A+.001,st,yt-.006).scale.set(1.05,.86,.5),gn(k,new qt(.0155,16,12),xt,A,st,yt).scale.set(1,.86,.56),gn(k,new qt(.009,14,12),Lt,A-4e-4,st,yt+.0145).scale.set(1,1,.35),gn(k,new qt(.005,12,10),Ot,A-4e-4,st,yt+.017).scale.set(1,1,.3),gn(k,new qt(.0022,8,8),re,A+.004,st-.003,yt+.0182).scale.set(1,1,.6);const Et=gn(k,new qt(.0136,16,12,0,Math.PI*2,0,Math.PI*.46),h,A+.0016,st,yt+.0012);Et.scale.set(1.08,.92,.74),Et.rotation.x=-.44,gn(k,new qt(.0135,12,10),he,A+.0135,st,yt+.002).scale.set(1.15,.34,.42);const et=gn(k,new Cn(.0138,.0019,5,14,Math.PI*.95),Yt,A+.0092,st,yt+.0062);et.rotation.z=Math.PI*.04;const _t=gn(k,new Cn(.0114,.0024,5,12,Math.PI*.62),Yt,A+.0182,st,yt+.0015);_t.scale.set(1.25,1,.55),_t.rotation.z=Math.PI*.19}const it=nt(0,F+.002);gn(k,new jn(.0055,.02,3,8),h,F-.004,0,it-.001).scale.set(.9,1,.8),gn(k,new qt(.0066,14,12),h,F-.0155,0,it+.0025).scale.set(1.3,.52,.85),gn(k,new qt(.0072,10,8),he,F-.0225,0,it+.001).scale.set(1.15,.4,.6);const Ct=F-.0335,C=nt(0,Ct)-.001;gn(k,new qt(.0105,14,12),fe,Ct+.0022,0,C+.001).scale.set(1.36,.21,.28),gn(k,new qt(.0105,14,12),fe,Ct-.0026,0,C+.0015).scale.set(1.24,.26,.3),gn(k,new J(.03,.0034,.005),_e,Ct,0,C+.0026);for(const dt of[1,-1])gn(k,new qt(.0037,8,8),_e,Ct+.0016,.0148*dt,C+.0015).scale.set(1,.7,.6);function rt(dt){const st=dt==="L"?1:-1,yt=Fi(L,`shoulder${dt}`,.086*st,.252,0);yt.rotation.z=.13*st;const gt=new x(new qt(.032,16,12),v);gt.position.set(0,.004,0),gt.scale.set(1.15,.95,1.05),yt.add(gt);const Wt=new x(new jn(.028,.085,3,10),v);Wt.position.y=-.062,yt.add(Wt);const Ut=new x(new ft(.0315,.0305,.028,14),y);Ut.position.y=-.114,yt.add(Ut);const ae=Fi(yt,`elbow${dt}`,0,-.126,0);ae.rotation.x=.16;const H=new x(new jn(.0235,.105,3,10),h);H.position.y=-.078,ae.add(H);const Et=new Qt;Et.name=`hand${dt}`,Et.position.y=-.152;const G=new x(new jn(.0195,.03,3,10),h);G.position.y=-.014,G.scale.set(1.05,1,.66),Et.add(G);for(let _t=0;_t<4;_t++){const K=new x(new jn(.0062,.032,2,6),h);K.position.set(-.0125+_t*.0086,-.05,.001),K.rotation.z=(_t-1.5)*.06,K.rotation.x=.1,Et.add(K)}const et=new x(new jn(.0072,.024,2,6),h);return et.position.set(.02,-.026,.007),et.rotation.z=-.95,Et.add(et),ae.add(Et),{shoulder:yt,elbow:ae}}rt("L"),rt("R");function mt(dt){const st=dt==="L"?1:-1,yt=Fi(T,`hip${dt}`,.046*st,-.02,0),gt=new x(new jn(.04,.2,3,9),c?h:p);if(gt.position.y=-.12,yt.add(gt),!c){const Et=new x(new ft(.038,.036,.02,12),w);Et.position.y=-.255,yt.add(Et)}const Wt=Fi(yt,`knee${dt}`,0,-.28,0),Ut=new x(new jn(.032,.2,3,9),h);Ut.position.y=-.11,Wt.add(Ut);const ae=Fi(Wt,`ankle${dt}`,0,-.28,0),H=new x(new J(.07,.045,.125),m);return H.position.set(0,-.014,.028),ae.add(H),{hip:yt,knee:Wt,ankle:ae}}if(mt("L"),mt("R"),a){const dt=Mn(a,{roughness:.7}),st=new J(.036,.36,.018),yt=new x(st,dt);yt.position.set(.046,.148,.061),yt.rotation.z=-.6,yt.rotation.x=.04,L.add(yt);const gt=new x(st,dt);gt.position.set(.046,.148,-.061),gt.rotation.z=.6,gt.rotation.x=-.04,L.add(gt);const Wt=new x(new J(.036,.022,.15),dt);Wt.position.set(-.057,.297,0),Wt.rotation.z=.06,L.add(Wt);const Ut=new x(new J(.15,.13,.07),dt);Ut.position.set(.155,-.055,-.015),Ut.rotation.z=-.08,T.add(Ut);const ae=new x(new J(.155,.045,.075),dt);ae.position.set(.155,.008,-.015),ae.rotation.z=-.08,T.add(ae)}const ct=new x(new qi(.34,18),new He({color:2825018,transparent:!0,opacity:.22,depthWrite:!1}));ct.rotation.x=-Math.PI/2,ct.position.y=.015,d.add(ct),d.scale.setScalar(t);const zt=new Wx(u),It=fy(),at={idle:zt.clipAction(It.idle),walk:zt.clipAction(It.walk),run:zt.clipAction(It.run)};at.idle.play();let de="idle";function Mt(dt,st=.18){if(de===dt)return;const yt=at[dt];if(!yt)return;const gt=at[de];yt.reset(),yt.setEffectiveWeight(1),yt.play(),gt&&gt.crossFadeTo(yt,st,!1),de=dt}return{root:d,mixer:zt,actions:at,play:Mt,get current(){return de},shadow:ct}}function De(i,t,e,n){const s=[];return n.forEach(o=>s.push(o)),new Tr(`${i}.${t}`,e,s)}function fy(){const i=[0,.25,.5,.75,1],t=[0,.125,.25,.375,.5,.625,.75,.875,1],e=y=>y.slice(4,8).concat(y.slice(0,5)),n=[.6,.44,.18,-.16,-.44,-.2,.08,.42,.6],s=e(n),o=[.1,.16,.12,.26,.52,.95,.72,.22,.1],r=e(o),a=[-.16,.02,.06,.2,.38,-.1,-.22,-.16,-.16],c=e(a),l=[-.34,-.2,-.02,.18,.34,.2,.02,-.18,-.34],d=e(l),u=[-.3,-.24,-.2,-.26,-.34,-.4,-.42,-.36,-.3],h=e(u),f=[.598,.614,.606,.594,.598,.614,.606,.594,.598],g=[.03,.012,0,-.012,-.03,-.012,0,.012,.03],v=new wr("walk",.95,[De("hipL","rotation[x]",t,n),De("hipR","rotation[x]",t,s),De("kneeL","rotation[x]",t,o),De("kneeR","rotation[x]",t,r),De("ankleL","rotation[x]",t,a),De("ankleR","rotation[x]",t,c),De("shoulderL","rotation[x]",t,l),De("shoulderR","rotation[x]",t,d),De("elbowL","rotation[x]",t,u),De("elbowR","rotation[x]",t,h),De("hips","position[y]",t,f),De("hips","rotation[z]",t,g),De("torso","rotation[y]",t,[.07,.035,0,-.035,-.07,-.035,0,.035,.07]),De("torso","rotation[x]",t,[.03,.03,.03,.03,.03,.03,.03,.03,.03]),De("head","rotation[y]",t,[-.04,-.02,0,.02,.04,.02,0,-.02,-.04])]),p=new wr("run",.62,[De("hipL","rotation[x]",i,[.85,0,-.85,0,.85]),De("hipR","rotation[x]",i,[-.85,0,.85,0,-.85]),De("kneeL","rotation[x]",i,[.2,.15,.7,1.5,.2]),De("kneeR","rotation[x]",i,[.7,1.5,.2,.15,.7]),De("shoulderL","rotation[x]",i,[-.8,0,.8,0,-.8]),De("shoulderR","rotation[x]",i,[.8,0,-.8,0,.8]),De("elbowL","rotation[x]",i,[-1.2,-1,-1.2,-1.4,-1.2]),De("elbowR","rotation[x]",i,[-1.2,-1.4,-1.2,-1,-1.2]),De("hips","position[y]",i,[.6,.65,.6,.65,.6]),De("torso","rotation[x]",i,[.16,.16,.16,.16,.16]),De("torso","rotation[z]",i,[.07,0,-.07,0,.07]),De("head","rotation[x]",i,[-.1,-.1,-.1,-.1,-.1])]),m=new wr("idle",3.6,[De("torso","rotation[x]",[0,1.8,3.6],[.02,.05,.02]),De("head","rotation[y]",[0,1.2,2.4,3.6],[.05,-.08,.06,.05]),De("shoulderL","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),De("shoulderR","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),De("hips","position[y]",[0,1.8,3.6],[.6,.606,.6])]);return{walk:v,run:p,idle:m}}const Fn=18,ln=17,un=6;function Ce(i,t={}){return new pe({color:i,roughness:.9,metalness:.02,...t})}let os=null;function py(){if(os)return os;const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#9c8a70",t.fillRect(0,0,512,512);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*64,o=n*128+s-64,r=e*128,a=168+(e*5+n*11)%4*10;t.fillStyle=`rgb(${a},${a-16},${a-46})`,t.fillRect(o+3,r+3,122,122),t.fillStyle="rgba(120,100,74,0.35)",t.fillRect(o,r,128,3),t.fillRect(o,r,3,128)}return os=new on(i),os.colorSpace=Se,os.wrapS=os.wrapT=Ke,os.repeat.set(3,3),os}function ga(i,t,e){const n=new Qt;n.position.set(i,0,t);const s=new x(new J(1.1,1,1.1),Ce(14998472));s.position.y=.5,n.add(s);const o=new x(new J(1.2,.06,1.2),Ce(13352870));o.position.y=1.03,n.add(o);const r=new x(new J(1.04,1,1.04),new pe({color:14675698,transparent:!0,opacity:.16,roughness:.1,metalness:.1,depthWrite:!1}));r.position.y=1.56,n.add(r);const a=new x(new J(1.08,.05,1.08),Ce(9075298));return a.position.y=2.07,n.add(a),e&&(e.position.y=1.12,n.add(e)),n}function my(){const i=new Qt,t=new x(new ft(.14,.1,.34,12),Ce(11822394));t.position.y=.17,i.add(t);const e=new x(new ft(.07,.12,.12,12),Ce(11033138));return e.position.y=.38,i.add(e),i}function gy(){const i=new Qt,t=new x(new ft(.11,.15,.36,8),Ce(3095108));t.position.y=.18,i.add(t);const e=new x(new qt(.1,10,8),Ce(3819088));return e.position.y=.42,i.add(e),i}function _y(){const i=new Qt,t=new x(new qt(.16,12,10),Ce(3112298));return t.scale.set(1,.6,1.3),t.position.y=.12,i.add(t),i}function vy(){const i=new Qt,t=new x(new ft(.2,.12,.14,14),Ce(9071162));return t.position.y=.08,i.add(t),i}function dp(i,t,e,n){const s=new Qt;s.position.set(i,0,t),s.rotation.y=n||0;const o=new x(new J(.9,1.1,.9),Ce(14208438));o.position.y=.55,s.add(o);const r=new x(new ft(.22,.3,1.1,10),Ce(e));r.position.y=1.65,s.add(r);const a=new x(new qt(.2,12,10),Ce(e));return a.position.y=2.32,s.add(a),s}function xy(i){const t=new Sd;t.background=new ce(2760984),t.fog=new Ir(2760984,34,70);const e={minX:-Fn/2+.6,maxX:Fn/2-.6,minZ:-ln/2+.6,maxZ:ln/2-.6},n=new x(new J(Fn,.2,ln),new pe({map:py(),roughness:.95}));n.position.y=-.1,t.add(n);const s=new x(new J(Fn,.24,ln),Ce(7035464));s.position.y=un,t.add(s);for(let F=-2;F<=2;F++){const Q=new x(new J(Fn,.34,.4),Ce(6048828));Q.position.set(0,un-.2,F*3.4),t.add(Q)}for(let F=-2;F<=2;F++){const Q=new x(new J(.4,.3,ln),Ce(6048828));Q.position.set(F*3.6,un-.22,0),t.add(Q)}const o=Ce(12364428),r=Ce(9402974),a=(F,Q,Y,ht,St,Pt)=>{const $t=new x(new J(F,Q,Y),o);return $t.position.set(ht,St,Pt),t.add($t),$t};a(Fn,un,.3,0,un/2,-ln/2),a(.3,un,ln,-Fn/2,un/2,0),a(.3,un,ln,Fn/2,un/2,0);const c=3;[[-10.5/2,0],[(Fn/2+c/2)/2,0]].forEach(([F])=>{a(Fn/2-c/2,un,.3,F,un/2,ln/2)});const l=new x(new J(c,un-2.9,.3),o);l.position.set(0,un-(un-2.9)/2,ln/2),t.add(l),[[-Fn/2+.2,0],[Fn/2-.2,0]].forEach(([F])=>{const Q=new x(new J(.12,.5,ln),r);Q.position.set(F,.25,0),t.add(Q)});const d=new x(new J(Fn,.5,.12),r);d.position.set(0,.25,-ln/2+.2),t.add(d);const u=new x(new J(Fn/2-c/2,.5,.12),r);u.position.set(-10.5/2,.25,ln/2-.2),t.add(u);const h=u.clone();if(h.position.x=(Fn/2+c/2)/2,t.add(h),i.facade){const F=new Ws().load("/emy-world-3d/"+i.facade);F.colorSpace=Se,F.wrapS=F.wrapT=xn;const Q=5.8,Y=Q/.8,ht=new x(new Pe(Q,Y),new He({map:F,toneMapped:!1}));ht.position.set(0,Y/2-.35,ln/2+.2),ht.rotation.y=Math.PI,t.add(ht)}const f=3.4,g=f*(1200/960),v=.85+g/2;if(i.interior){const F=new Ws().load("/emy-world-3d/"+i.interior);F.colorSpace=Se;const Q=new x(new Pe(f,g),new He({map:F,toneMapped:!1}));Q.position.set(0,v,-ln/2+.19),t.add(Q);const Y=Ce(3811868,{roughness:.6});[[0,g/2+.09,f+.36,.18],[0,-g/2-.09,f+.36,.18]].forEach(([St,Pt,$t,ne])=>{const nt=new x(new J($t,ne,.14),Y);nt.position.set(St,v+Pt,-ln/2+.22),t.add(nt)}),[[-f/2-.09,0],[f/2+.09,0]].forEach(([St])=>{const Pt=new x(new J(.18,g+.36,.14),Y);Pt.position.set(St,v,-ln/2+.22),t.add(Pt)});const ht=new x(new J(.7,.34,.05),Ce(2761504));ht.position.set(f/2+.9,1.9,-ln/2+.18),t.add(ht)}t.add(ga(-6.4,-4.6,my())),t.add(ga(-6.4,-1.2,gy())),t.add(ga(6.4,-4.6,_y())),t.add(ga(6.4,-1.2,vy())),t.add(dp(-5.2,3.4,4871520,.5)),t.add(dp(5.2,3.4,5917244,-.5));const p=new Qt;p.position.set(0,0,1.6);const m=new x(new J(1.4,.35,3),Ce(9073488));m.position.y=.18,p.add(m);const y=new x(new J(1.15,.85,2.7),Ce(12163683));y.position.y=.78,p.add(y);const w=new x(new J(1.2,.16,2.78),Ce(10256204));w.position.y=1.28,p.add(w);for(let F=0;F<3;F++){const Q=new x(new J(1.2,.09,.14),Ce(14203e3));Q.position.set(0,.95,-.9+F*.9),p.add(Q)}t.add(p);const T=new Qt;T.position.set(0,0,-5.8);const L=new x(new ft(.55,.65,1.1,12),Ce(14208438));L.position.y=.55,T.add(L);const I=new x(new qt(.42,16,12,0,Math.PI*2,0,Math.PI*.62),Ce(14263610,{metalness:.7,roughness:.35,emissive:4862472,emissiveIntensity:.35}));I.position.y=1.55,I.rotation.x=Math.PI,I.scale.set(1,1.15,.8),T.add(I),t.add(T);const P=Ce(3813416,{metalness:.5,roughness:.5}),B=Ce(8003368);for(let F=0;F<5;F++){const Q=new x(new ft(.05,.06,.95,8),P);Q.position.set(-3.2+F*1.6,.47,-4.3),t.add(Q);const Y=new x(new qt(.08,8,6),Ce(13214812,{metalness:.6,roughness:.4}));if(Y.position.set(-3.2+F*1.6,.98,-4.3),t.add(Y),F<4){const ht=new x(new ft(.03,.03,1.6,6),B);ht.rotation.z=Math.PI/2,ht.position.set(-3.2+F*1.6+.8,.86,-4.3),t.add(ht)}}[-1,1].forEach(F=>{const Q=new Qt;Q.position.set(F*7.4,0,5.6);const Y=new x(new J(.6,.14,2.4),Ce(7031344));Y.position.y=.46,Q.add(Y),[-.9,.9].forEach(ht=>{const St=new x(new J(.5,.44,.16),Ce(4862752));St.position.set(0,.22,ht),Q.add(St)}),t.add(Q)});const tt=new Cd(16771532,6969930,1.15);t.add(tt),[-5.2,0,5.2].forEach(F=>{const Q=new _n(16769720,26,20,2);Q.position.set(0,un-.9,F),t.add(Q);const Y=new x(new ft(.42,.3,.16,12),Ce(3813416));Y.position.set(0,un-.62,F),t.add(Y);const ht=new x(new qt(.16,10,8),Ce(16773328,{emissive:16767392,emissiveIntensity:1.8}));ht.position.set(0,un-.78,F),t.add(ht)});const _=new qf(16770752,40,12,.62,.7,1.6);_.position.set(0,un-.7,-4.6),_.target.position.set(0,v,-ln/2),t.add(_),t.add(_.target);const E=new qf(16768160,34,10,.5,.75,1.6);E.position.set(0,un-.8,-3.6),E.target.position.set(0,1.5,-5.8),t.add(E),t.add(E.target);const U=new Qt;U.position.set(0,0,-4);const O=new x(new Cn(1,.07,8,26),Ce(16767370,{emissive:16767370,emissiveIntensity:.5}));O.rotation.x=-Math.PI/2,O.position.y=.05,U.add(O),t.add(U);let k=0;const Z=F=>{k+=F,O.scale.setScalar(1+Math.sin(k*3)*.04),I.rotation.y=Math.sin(k*.6)*.15};return{scene:t,bounds:e,camDist:8.5,hotspot:{x:0,z:-4,r:2.4},door:{x:0,z:ln/2-1.2,r:1.6},update:Z}}const yy={cinema:"auditorium",gem:"gallery",pyramids:"gallery",mosque:"room",uni:"room",dorm:"room",ashrafco:"room",villa:"room",cafe:"room",park:"midway",mall:"room",nile:"terrace",party:"hall"};function me(i,t={}){return new pe({color:i,roughness:.9,metalness:0,...t})}let rs=null;function wy(){if(rs)return rs;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#8a7256",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*16,o=n*64+s-32,r=e*64,a=150+(e*7+n*13)%5*9;t.fillStyle=`rgb(${a+22},${a},${a-34})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(255,240,210,0.10)",t.fillRect(o+2,r+2,60,6)}return rs=new on(i),rs.colorSpace=Se,rs.wrapS=rs.wrapT=Ke,rs.repeat.set(5,12),rs}let as=null;function My(){if(as)return as;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#6b4a30",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=118+e*11%4*10;t.fillStyle=`rgb(${n+26},${n-6},${n-40})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(40,24,14,0.45)",t.fillRect(0,e*32,256,2),t.fillStyle="rgba(255,226,180,0.07)",t.fillRect(0,e*32+3,256,3)}return as=new on(i),as.colorSpace=Se,as.wrapS=as.wrapT=Ke,as.repeat.set(4,14),as}let cs=null;function Sy(){if(cs)return cs;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#3d241c",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=70+e*13%4*7;t.fillStyle=`rgb(${n+18},${n-8},${n-20})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(24,10,8,0.5)",t.fillRect(0,e*32,256,2)}return cs=new on(i),cs.colorSpace=Se,cs.wrapS=cs.wrapT=Ke,cs.repeat.set(4,14),cs}let ls=null;function by(){if(ls)return ls;const i=document.createElement("canvas");i.width=128,i.height=512;const t=i.getContext("2d");t.fillStyle="#7d1a22",t.fillRect(0,0,128,512),t.fillStyle="#b98a3a",t.fillRect(0,0,8,512),t.fillRect(120,0,8,512),t.fillStyle="#c9a45c",t.fillRect(14,0,3,512),t.fillRect(111,0,3,512);for(let e=0;e<512;e+=64)t.fillStyle="rgba(190,140,70,0.55)",t.beginPath(),t.moveTo(64,e+14),t.lineTo(94,e+32),t.lineTo(64,e+50),t.lineTo(34,e+32),t.closePath(),t.fill(),t.fillStyle="rgba(120,20,28,0.9)",t.beginPath(),t.moveTo(64,e+24),t.lineTo(80,e+32),t.lineTo(64,e+40),t.lineTo(48,e+32),t.closePath(),t.fill();return ls=new on(i),ls.colorSpace=Se,ls.wrapS=ls.wrapT=Ke,ls.repeat.set(1,6),ls}function Ey(i){if(i.id==="gem")return xy(i);const t=new Sd;t.background=new ce(2365478),t.fog=new Ir(2365478,26,48);const e=yy[i.id]||"room",n=e==="midway",s=e==="terrace",o=e==="hall",r=n||s||o,a=11,c=r?26:13,l=r?7:6.5,d={minX:-a/2+.5,maxX:a/2-.5,minZ:-c/2+.5,maxZ:c/2-.5},u=new x(new J(a,.2,c),me(5521978)),h=new x(new J(2.4,.04,c-1),me(6235185));h.position.y=.02,u.position.y=-.1,t.add(u),(!r||o)&&(o&&(h.material=new pe({map:by(),roughness:1})),t.add(h));const f=me(r?o?6965828:s?7297604:7033152:7033152);r||[[0,l/2,-c/2,a,l,.3],[-a/2,l/2,0,.3,l,c],[a/2,l/2,0,.3,l,c]].forEach(([O,k,Z,F,Q,Y])=>{const ht=new x(new J(F,Q,Y),f);ht.position.set(O,k,Z),t.add(ht)});const g=3;[[-7/2,c/2],[(a/2+g/2)/2,c/2]].forEach(([U,O])=>{const k=new x(new J(a/2-g/2,l,.3),f);k.position.set(U,l/2,O),t.add(k)});const v=new x(new J(g,.8,.3),f);if(v.position.set(0,l-.4,c/2),t.add(v),i.facade){const U=new Ws().load("/emy-world-3d/"+i.facade);U.colorSpace=Se,U.wrapS=U.wrapT=xn;const O=5.8,k=O/.8,Z=new x(new Pe(O,k),new He({map:U,toneMapped:!1}));Z.position.set(0,k/2-.35,c/2+.2),Z.rotation.y=Math.PI,t.add(Z)}const p=new x(new J(a,.2,c),me(r?4140842:2365984));if(p.position.y=l,t.add(p),r){for(let U=0;U<5;U++){const O=new x(new J(a,.22,.3),me(2760218));O.position.set(0,l-.16,-c/2+2.6+U*5.2),t.add(O)}[6,-2,-9].forEach(U=>{const O=new _n(16763274,7,14,2);O.position.set(0,l-.8,U),t.add(O)}),[-1,1].forEach(U=>{for(let O=0;O<9;O++){const k=new x(new qt(.07,6,5),me(16767392,{emissive:16757575,emissiveIntensity:1.6}));k.position.set(U*(a/2-1.9),l-.7,-c/2+2+O*2.8),t.add(k)}})}if(i.interior){const U=new Ws().load("/emy-world-3d/"+i.interior);U.colorSpace=Se;const O=960/1200,k=a/l;o?(U.repeat.set(1,l/a*O),U.offset.set(0,.22)):s?(U.repeat.set(1,l/a*O),U.offset.set(0,.3)):n?(U.repeat.set(1,l/a*O),U.offset.set(0,.47)):k>O?(U.repeat.set(O/k,1),U.offset.set((1-O/k)/2,0)):(U.repeat.set(1,k/O),U.offset.set(0,(1-k/O)/2));const Z=new x(new Pe(a-.3,l-.2),new He({map:U,toneMapped:!1}));Z.position.set(0,(l-.2)/2,-c/2+.19),t.add(Z)}const m=new x(new Pe(6,1.7),new He({map:c0(i.name),toneMapped:!1}));if(m.position.set(0,l-.9,c/2-.16),m.rotation.y=Math.PI,e==="auditorium"){if(!i.interior){const St=new x(new Pe(11,5.4),new He({color:16773839}));St.position.set(0,2.6,-c/2+.3),t.add(St);const Pt=new x(new J(11.8,6.2,.3),me(1774112));Pt.position.set(0,2.6,-c/2+.05),t.add(Pt)}const U=me(6039090),O=me(6958138),k=me(2756632),Z=5,F=4,Q=new Set(["1-1-0","2-1-2","2-0-1","3-0-3","3-1-1"]),Y=me(2831696),ht=me(9068357);for(let St=0;St<Z;St++)for(const Pt of[-1,1])for(let $t=0;$t<F;$t++){const ne=Pt*(1.7+$t*.92),nt=-4.9+St*1.5,xt=.06+St*.13,Lt=new Qt;Lt.position.set(ne,xt,nt),t.add(Lt);const Ot=new x(new J(.66,xt+.06,.7),k);Ot.position.y=-(xt+.06)/2+.02,Lt.add(Ot);const re=new x(new J(.64,.16,.6),U);re.position.set(0,.3,.02),Lt.add(re);const Yt=new x(new J(.64,.62,.13),O);Yt.position.set(0,.6,-.24),Yt.rotation.x=-.14,Lt.add(Yt);const fe=new x(new J(.5,.16,.14),U);fe.position.set(0,.92,-.28),fe.rotation.x=-.14,Lt.add(fe);for(const _e of[-1,1]){const he=new x(new J(.09,.12,.58),k);he.position.set(_e*.365,.44,0),Lt.add(he)}if(Q.has(`${St}-${Pt>0?1:0}-${$t}`)){const _e=new x(new jn(.16,.22,3,10),Y);_e.position.set(0,.62,-.06),_e.scale.set(1,1,.7),Lt.add(_e);const he=new x(new qt(.095,12,10),ht);he.position.set(0,.94,-.08),Lt.add(he);const A=new x(new qt(.098,12,10,0,Math.PI*2,0,Math.PI*.6),me(2759700));A.position.set(0,.95,-.09),Lt.add(A);for(const pt of[-1,1]){const it=new x(new jn(.075,.22,3,8),Y);it.position.set(pt*.1,.4,.2),it.rotation.x=Math.PI*.42,Lt.add(it)}}}}else if(r){u.material=new pe({map:o?Sy():s?My():wy(),roughness:1});const U=me(8217159);[{z0:c/2,z1:6,x:a/2},{z0:6,z1:-4,x:a/2-1.2},{z0:-4,z1:-c/2,x:a/2-2.2}].forEach(Z=>{[-1,1].forEach(F=>{const Q=Z.z0-Z.z1,Y=new x(new J(.4,l,Q),U);if(Y.position.set(F*Z.x,l/2,(Z.z0+Z.z1)/2),t.add(Y),Z.x>a/2-2.5){const ht=new x(new J(.1,.5,Q-.4),me(o?9187130:s?3108730:12077119));ht.position.set(F*(Z.x-.24),2.9,(Z.z0+Z.z1)/2),t.add(ht)}})});const k=new x(new J(a,l,.4),U);if(k.position.set(0,l/2,-c/2-.1),t.add(k),n){const Z=new Qt;Z.position.set(-3.1,0,7.5);const F=new x(new J(2.6,2.5,2.2),me(15786696));F.position.y=1.25,Z.add(F);for(let $t=0;$t<5;$t++){const ne=new x(new J(.5,2.5,2.22),me($t%2?12077119:15786696));ne.position.set(-1.04+$t*.52,1.25,0),Z.add(ne)}const Q=new x(new J(2.8,.14,2.4),me(15258798));Q.position.y=1.05,Z.add(Q);const Y=new x(new J(2.9,.12,1.1),me(12077119));Y.position.set(0,2.7,1.5),Y.rotation.x=-.22,Z.add(Y),t.add(Z);const ht=new Qt;ht.position.set(3.2,0,5.5);const St=new x(new J(1.8,.1,.5),me(9071172));St.position.y=.45,ht.add(St);const Pt=new x(new J(1.8,.45,.1),me(9071172));Pt.position.set(0,.75,-.2),ht.add(Pt),[-.7,.7].forEach($t=>{const ne=new x(new J(.12,.45,.42),me(7032625));ne.position.set($t,.22,0),ht.add(ne)}),t.add(ht)}(s||o)&&([-2.6,2.6].forEach((Z,F)=>{const Q=new Qt;Q.position.set(Z,0,o?F?.4:3.8:F?4.6:8.4);const Y=new x(new ft(.72,.72,.08,20),me(15127472));Y.position.y=.74,Q.add(Y);const ht=new x(new ft(.07,.09,.74,8),me(4864556));ht.position.y=.37,Q.add(ht);const St=new x(new ft(.34,.34,.06,12),me(3812900));St.position.y=.03,Q.add(St),[-1,1].forEach(Pt=>{const $t=new x(new J(.5,.06,.5),me(9071172));$t.position.set(Pt*.95,.46,0),Q.add($t);const ne=new x(new J(.06,.5,.5),me(9071172));ne.position.set(Pt*1.18,.72,0),Q.add(ne);const nt=new x(new J(.44,.44,.06),me(7032625));nt.position.set(Pt*.95,.22,0),Q.add(nt)}),t.add(Q)}),[-1,1].forEach(Z=>{const F=new x(new ft(.42,.32,.7,10),me(11037002));F.position.set(Z*(a/2-1.6),.35,2.2),t.add(F);const Q=new x(new qt(.55,10,8),me(4156218));Q.position.set(Z*(a/2-1.6),1.05,2.2),t.add(Q)})),[8,1,-6].forEach(Z=>{[-1,1].forEach(F=>{const Q=new x(new ft(.07,.09,3.2,8),me(3813414));Q.position.set(F*(a/2-.9),1.6,Z),t.add(Q);const Y=new x(new qt(.16,10,8),me(16767392,{emissive:16757575,emissiveIntensity:1.4}));Y.position.set(F*(a/2-.9),3.3,Z),t.add(Y);const ht=new _n(16760954,5,11,2);ht.position.set(F*(a/2-.9),3.2,Z),t.add(ht)})})}else if(e==="gallery"){for(let U=0;U<4;U++){const O=new x(new J(1.6,1.1,1.6),me(15128248));O.position.set(-3.9+U*2.6,.55,-4.6),t.add(O);const k=new x(new J(1.2,1.2,1.2),me(10475240,{transparent:!0,opacity:.35,roughness:.1}));k.position.set(-3.9+U*2.6,1.8,-4.6),t.add(k);const Z=new x(new Ka(.32,0),me(16767370,{emissive:6967840}));Z.position.set(-3.9+U*2.6,1.8,-4.6),t.add(Z)}[-1,1].forEach(U=>{const O=new x(new ft(.5,.55,l,10),me(15128248));O.position.set(U*(a/2-.8),l/2,2),t.add(O)})}else{const U=new x(new ft(1.4,1.4,.15,16),me(15128248));U.position.set(0,.9,-4.5),t.add(U);const O=new x(new ft(.16,.16,.9,8),me(7034176));O.position.set(0,.45,-4.5),t.add(O);const k=new x(new J(5,2.4,.5),me(9136970));k.position.set(-5,1.2,-c/2+.5),t.add(k);const Z=new x(new qi(2.4,20),me(14048384));Z.rotation.x=-Math.PI/2,Z.position.set(0,.02,-2.5),t.add(Z)}const y=new Qt;y.position.set(r?-2.7:0,0,r?-c/2+3.4:-c/2+1.7);const w=new x(new Cn(r?.9:1.2,r?.07:.09,8,24),me(16767370,{emissive:16767370,emissiveIntensity:r?.5:1.2}));w.rotation.x=-Math.PI/2,w.position.y=.06,y.add(w);const T=new x(new qi(r?.55:.75,20),me(16767370,{emissive:16757575,emissiveIntensity:r?.35:.9}));T.rotation.x=-Math.PI/2,T.position.y=.03,y.add(T);const L=new _n(16763274,n?2.5:5,6,2);if(L.position.set(0,1.2,0),y.add(L),r){const U=new x(new ft(.02,.02,2.2,6),me(2761504));U.position.y=l-1.1,y.add(U);const O=new x(new Xn(.5,.42,12,1,!0),me(9071162,{side:nn}));O.position.y=l-2.3,y.add(O);const k=new x(new qt(.15,10,8),me(16769968,{emissive:16760944,emissiveIntensity:1.6}));k.position.y=l-2.45,y.add(k)}t.add(y);const I=new Cd(16770756,4864564,1.25);t.add(I);const P=new _n(16763274,15,r?22:20,2);if(P.position.set(0,l-.6,r?6:1),t.add(P),!r){const U=new _n(16765600,12,16,2);U.position.set(0,l-1.4,c/2-3.2),t.add(U)}const B=new _n(11059455,40,20,2);B.position.set(0,3,-c/2+1.4),t.add(B);const tt=new _n(16752320,24,18,2);tt.position.set(-5,2.6,-4),t.add(tt);let _=0;const E=U=>{_+=U,T.scale.setScalar(1+Math.sin(_*2.2)*.08),w.scale.setScalar(1+Math.sin(_*3)*.04),L.intensity=11+Math.sin(_*2.2)*2.5};return{scene:t,bounds:d,hotspot:{x:y.position.x,z:y.position.z,r:2.6},door:{x:0,z:c/2-1.2,r:1.6},update:E}}const Pa=[{id:"lantern",name:"فانوس رمضان",color:4160511,kind:"lantern",street:{near:"mosque",side:1}},{id:"tea",name:"كوباية شاي",color:16726866,kind:"tea",street:{near:"cafe",side:-1}},{id:"fez",name:"طربوش",color:14229562,kind:"fez",street:{near:"cinema",side:1}},{id:"rug",name:"سجادة ملفوفة",color:9060336,kind:"rug",street:{near:"mall",side:-1}},{id:"ball",name:"كورة قدم",color:16053492,kind:"ball",street:{near:"uni",side:1}},{id:"cat",name:"تمثال قط",color:2279608,kind:"cat",place:"gem",depth:.55,side:1},{id:"scroll",name:"بردية",color:2080618,kind:"scroll",place:"pyramids",depth:.5,side:-1},{id:"clock",name:"ساعة منبّه",color:10149935,kind:"clock",place:"dorm",depth:.6,side:1},{id:"fan",name:"مروحة ورقية",color:16732058,kind:"fan",place:"park",depth:.55,side:-1},{id:"float",name:"كرة زجاج عائمة",color:3135208,kind:"float",place:"nile",depth:.5,side:1},{id:"drum",name:"طبل",color:13709270,kind:"drum",place:"party",depth:.45,side:-1},{id:"reel",name:"بكرة فيلم",color:14213098,kind:"reel",place:"cinema",depth:.62,side:1}],Ar=Pa.length;let _a=null;function hp(){if(_a)return _a;const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.32,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),_a=new on(i),_a}function Oi(i,t={}){return new pe({color:i,emissive:i,emissiveIntensity:.42,roughness:.42,metalness:.08,flatShading:!0,...t})}function Ty(i,t){const e=new Qt,n=Oi(t),s=Oi(new ce(t).multiplyScalar(.62).getHex());if(i==="lantern"){const o=Oi(1781611),r=Oi(t,{transparent:!0,opacity:.62,depthWrite:!1}),a=new x(new ft(.12,.14,.3,8),r);a.position.y=.2,e.add(a);const c=new x(new qt(.055,8,6),Oi(16771496));c.position.y=.2,c.material.emissiveIntensity=1.6,e.add(c);for(let f=0;f<8;f++){const g=f/8*Math.PI*2,v=new x(new J(.014,.3,.014),o);v.position.set(Math.sin(g)*.128,.2,Math.cos(g)*.128),e.add(v)}const l=new x(new Xn(.15,.1,8),o);l.position.y=.4,e.add(l);const d=new x(new qt(.03,8,6),o);d.position.y=.47,e.add(d);const u=new x(new ft(.16,.17,.04,8),o);u.position.y=.03,e.add(u);const h=new x(new Cn(.05,.012,6,12),o);h.position.y=.53,e.add(h)}else if(i==="tea"){const o=new x(new ft(.085,.058,.16,14),n);o.position.y=.1,e.add(o);const r=new x(new ft(.078,.078,.06,14),Oi(8004624));r.position.y=.12,e.add(r);const a=new x(new ft(.15,.15,.014,16),s);a.position.y=.007,e.add(a)}else if(i==="fez"){const o=new x(new ft(.125,.15,.17,14),n);o.position.y=.085,e.add(o);const r=new x(new ft(.125,.125,.012,14),s);r.position.y=.175,e.add(r);const a=new x(new ft(.006,.006,.07,5),s);a.position.set(.02,.215,0),e.add(a);const c=new x(new qt(.03,8,6),s);c.position.set(.02,.255,0),e.add(c)}else if(i==="rug"){const o=new x(new ft(.11,.11,.5,14),n);o.rotation.z=Math.PI/2,o.position.y=.11,e.add(o),[-.25,.25].forEach(r=>{const a=new x(new ft(.115,.115,.02,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.11,0),e.add(a)})}else if(i==="ball"){const o=new x(new qt(.19,18,14),n);o.position.y=.19,e.add(o);const r=Oi(2367272);[[0,1,0],[.9,.35,.3],[-.8,.3,-.5],[.2,-.9,.35],[-.3,.2,.95]].forEach(([c,l,d])=>{const u=new x(new Ka(.072,0),r),h=new D(c,l,d).normalize().multiplyScalar(.175);u.position.set(h.x,.19+h.y,h.z),e.add(u)})}else if(i==="cat"){const o=new x(new jn(.085,.14,4,10),n);o.position.y=.2,e.add(o);const r=new x(new qt(.078,12,10),n);r.position.y=.36,e.add(r),[-1,1].forEach(l=>{const d=new x(new Xn(.032,.07,4),s);d.position.set(l*.045,.425,0),e.add(d)});const a=new x(new Cn(.07,.014,5,10,Math.PI*1.1),s);a.position.set(0,.13,-.07),a.rotation.set(Math.PI/2,0,.6),e.add(a);const c=new x(new J(.2,.05,.14),s);c.position.y=.025,e.add(c)}else if(i==="scroll"){const o=new x(new ft(.05,.05,.4,14),n);o.rotation.z=Math.PI/2,o.position.y=.16,e.add(o),[-.2,.2].forEach(r=>{const a=new x(new ft(.062,.062,.03,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.16,0),e.add(a)})}else if(i==="clock"){const o=new x(new ft(.13,.13,.09,18),n);o.rotation.x=Math.PI/2,o.position.y=.18,e.add(o);const r=new x(new qi(.105,20),Oi(16250086));r.position.set(0,.18,.048),e.add(r),[-1,1].forEach(a=>{const c=new x(new qt(.042,10,8),s);c.position.set(a*.06,.3,0),e.add(c);const l=new x(new ft(.012,.012,.05,6),s);l.position.set(a*.06,.03,.02),e.add(l)})}else if(i==="fan"){const o=new x(new ft(.28,.28,.012,16,1,!1,-.5,1),n);o.rotation.x=Math.PI/2,o.position.y=.24,e.add(o);for(let r=0;r<5;r++){const a=new x(new J(.008,.27,.008),s),c=-.5+r/4*1;a.position.set(Math.sin(c)*.13,.11+Math.cos(c)*.13,0),a.rotation.z=-c,e.add(a)}}else if(i==="float"){const o=new x(new qt(.17,18,14),n);o.position.y=.19,e.add(o);const r=new x(new Cn(.17,.013,6,18),s);r.position.y=.19,r.rotation.x=Math.PI/2,e.add(r)}else if(i==="drum"){const o=new x(new ft(.16,.16,.2,16),n);o.position.y=.16,e.add(o);const r=new x(new ft(.155,.155,.012,16),Oi(16250086));r.position.y=.265,e.add(r);const a=new x(new Cn(.16,.014,6,20),s);a.position.y=.26,a.rotation.x=Math.PI/2,e.add(a)}else if(i==="reel"){[-.03,.03].forEach(r=>{const a=new x(new ft(.19,.19,.016,20),n);a.rotation.x=Math.PI/2,a.position.set(0,.22,r),e.add(a)});const o=new x(new ft(.05,.05,.08,12),s);o.rotation.x=Math.PI/2,o.position.y=.22,e.add(o);for(let r=0;r<3;r++){const a=new x(new J(.3,.03,.012),s);a.position.y=.22,a.rotation.z=r/3*Math.PI,e.add(a)}}return e}let ds=null;function Ay(i){try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;ds=ds||new t,ds.state==="suspended"&&ds.resume();const e=ds.currentTime;[880,1320].forEach((n,s)=>{const o=ds.createOscillator(),r=ds.createGain();o.type="sine",o.frequency.value=n*(1+i%12*.015);const a=e+s*.07;r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.16,a+.02),r.gain.exponentialRampToValueAtTime(1e-4,a+.34),o.connect(r),r.connect(ds.destination),o.start(a),o.stop(a+.36)})}catch{}}function Ry({onPick:i,onAllFound:t}={}){const e=new Set,n=[],s=[];let o=0,r=!1;function a(v,p,m,y,w){const T=new Qt;T.position.set(p,m,y);const L=Ty(v.kind,v.color);L.scale.setScalar(.75),T.add(L);const I=[];L.traverse(tt=>{tt.isMesh&&tt.material&&tt.material.emissiveIntensity!==void 0&&I.push(tt.material)});const P=new zf(new rd({map:hp(),color:v.color,transparent:!0,blending:Io,depthWrite:!1,opacity:.32}));P.scale.setScalar(.8),P.position.y=.18,T.add(P),w.add(T);const B={def:v,group:T,glow:P,mats:I,baseY:m,phase:Math.random()*6.28,scene:w};return n.push(B),B}function c(v){v.scene.remove(v.group),v.group.traverse(m=>{m.isMesh&&m.geometry.dispose()});const p=n.indexOf(v);p>=0&&n.splice(p,1)}function l(v,p,m){const y=[];for(let w=0;w<14;w++){const T=new zf(new rd({map:hp(),color:m,transparent:!0,blending:Io,depthWrite:!1,opacity:1})),L=Math.random()*Math.PI*2,I=.6+Math.random()*1.4;T.position.copy(p),T.scale.setScalar(.14+Math.random()*.1),T.userData.v=new D(Math.cos(L)*(.6+Math.random()),I,Math.sin(L)*(.6+Math.random())),v.add(T),y.push(T)}s.push({sprites:y,life:0})}function d(v){const p=v.group.position.clone();p.y+=.25;const m=v.scene,y=v.def.color;c(v),l(m,p,y),Ay(e.size),e.has(v.def.id)||e.add(v.def.id),i&&i(v.def,e.size),e.size>=Ar&&!r&&(r=!0,t&&t())}function u(v,p){Pa.filter(m=>m.street).forEach(m=>{if(e.has(m.id))return;const y=p.places.get(m.street.near);if(!y)return;const w=y.entrance.x-y.center.x,T=y.entrance.z-y.center.z,L=Math.hypot(w,T)||1,I=w/L,P=T/L,B=y.entrance.x+I*2.6-P*m.street.side*3.4,tt=y.entrance.z+P*2.6+I*m.street.side*3.4,_=(p.heightAt(B,tt)||0)+.78;a(m,B,_,tt,v)})}function h(v,p){Pa.filter(m=>m.place===v).forEach(m=>{if(e.has(m.id)||n.some(L=>L.def.id===m.id))return;const y=p.bounds,w=m.side*Math.max(1.2,y.maxX-1.9),T=y.minZ+m.depth*(y.maxZ-y.minZ);a(m,w,.78,T,p.scene)})}function f(v,p,m){o+=v;for(let y=n.length-1;y>=0;y--){const w=n[y];if(!(w.scene===m))continue;w.group.position.y=w.baseY+Math.sin(o*1.7+w.phase)*.07,w.group.rotation.y+=v*.9;const L=.55+.45*Math.sin(o*2.4+w.phase);w.glow.scale.setScalar(.72+L*.3),w.glow.material.opacity=.22+L*.22;for(const B of w.mats)B.emissiveIntensity=.34+L*.42;const I=w.group.position.x-p.x,P=w.group.position.z-p.z;I*I+P*P<1.15*1.15&&d(w)}for(let y=s.length-1;y>=0;y--){const w=s[y];w.life+=v;const T=w.life/.85;for(const L of w.sprites)L.position.addScaledVector(L.userData.v,v),L.userData.v.y-=v*2.2,L.material.opacity=Math.max(0,1-T);if(T>=1){for(const L of w.sprites)L.parent&&L.parent.remove(L),L.material.dispose();s.splice(y,1)}}}function g(v){e.clear(),(v||[]).forEach(p=>e.add(p));for(let p=n.length-1;p>=0;p--)e.has(n[p].def.id)&&c(n[p]);r=e.size>=Ar}return{addStreet:u,addInterior:h,update:f,setFound:g,get found(){return e},get count(){return e.size},get items(){return Pa},live:n}}function Cy(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#2c5a72"),e.addColorStop(.5,"#356c85"),e.addColorStop(1,"#2a5468"),t.fillStyle=e,t.fillRect(0,0,256,256);for(let s=0;s<90;s++){const o=Math.random()*256,r=20+Math.random()*90,a=Math.random()*256;t.fillStyle=`rgba(255, 214, 160, ${.03+Math.random()*.09})`,t.fillRect(a,o,r,1.5+Math.random()*1.5)}const n=new on(i);return n.colorSpace=Se,n.wrapS=n.wrapT=Ke,n.repeat.set(18,18),n}function Py(){const i=new Qt,t=new pe({color:7031342,roughness:.85}),e=new pe({color:14272676,roughness:.8}),n=new pe({color:15918797,roughness:.95,side:nn,emissive:16767392,emissiveIntensity:.12}),s=new x(new J(2.2,.62,5.4),t);s.position.y=.2,i.add(s),[-1,1].forEach(f=>{const g=new x(new Xn(1.05,1.6,8,1,!1,0,Math.PI),t);g.rotation.x=-Math.PI/2,g.rotation.y=Math.PI/2,g.position.set(0,.2,f*3.4),i.add(g)});const o=new x(new J(1.9,.08,5),e);o.position.y=.52,i.add(o),[-1,1].forEach(f=>{const g=new x(new J(.1,.16,5.2),e);g.position.set(f*1.1,.6,0),i.add(g)});const r=new x(new ft(.06,.08,6.4,8),t);r.position.set(0,3.6,-.6),i.add(r);const a=new x(new ft(.045,.045,4.6,6),t);a.position.set(0,5.2,-.9),a.rotation.z=.42,a.rotation.x=-.12,i.add(a);const c=new x(new Sn,n),l=new Sn;l.setAttribute("position",new Je([0,6,-1.1,0,1.3,-1.6,-2,2.4,-1],3)),l.setIndex([0,1,2]),l.computeVertexNormals(),c.geometry=l,i.add(c);const d=new x(new qt(.14,10,8),new pe({color:16769968,emissive:16757575,emissiveIntensity:1.4}));d.position.set(0,1.5,-3),i.add(d);const u=new x(new ft(.04,.04,.9,6),t);u.position.set(0,1,-3),i.add(u);const h=new _n(16763274,8,9,2);return h.position.set(0,1.6,-3),i.add(h),i}function Iy({scene:i,dockX:t,groundHeight:e=0}){const n=new x(new Pe(300,340),new pe({map:Cy(),roughness:.35,metalness:.25,color:10405592}));n.rotation.x=-Math.PI/2,n.position.set(t+140,e-.35,0),i.add(n);const s=new pe({color:12428926,roughness:1}),o=new x(new J(4,1.1,60),s);o.position.set(t-2,e-.2,0),i.add(o);const r=new pe({color:8018490,roughness:.95}),a=new x(new J(14,.25,3.2),r);a.position.set(t+5,e+.35,0),i.add(a);for(let v=0;v<4;v++)[-1,1].forEach(p=>{const m=new x(new ft(.13,.13,1.6,7),r);m.position.set(t+1.5+v*4,e+.1,p*1.5),i.add(m)});const c=Py();c.visible=!1,i.add(c);const l=new t0([new D(t+8,0,0),new D(t+26,0,6),new D(t+48,0,-18),new D(t+40,0,-52),new D(t+10,0,-46),new D(t+2,0,-8),new D(t+8,0,0)]);let d=0,u=!1;const h=42,f=new D,g=new D;return{get active(){return u},get dock(){return{x:t+5,z:0}},start(){u=!0,d=0,c.visible=!0,c.position.copy(l.getPoint(0)),c.position.y=e-.18},stop(){u=!1,c.visible=!1},update(v,p,m){if(!u)return null;d=Math.min(1,d+v/h),l.getPoint(d,f),l.getPoint(Math.min(1,d+.002),g),c.position.set(f.x,e-.18+Math.sin(performance.now()/900)*.04,f.z);const y=Math.atan2(g.x-f.x,g.z-f.z);c.rotation.y=y,c.rotation.z=Math.sin(performance.now()/1400)*.012;const w=new D(Math.sin(y),0,Math.cos(y)),T=c.position.y+.56;return p.position.set(f.x+w.x*.6,T,f.z+w.z*.6),p.rotation.y=y,m&&(m.position.set(f.x-w.x*1.1+w.z*.5,T,f.z-w.z*1.1-w.x*.5),m.rotation.y=y),d>=1?(u=!1,c.visible=!1,{done:!0}):{done:!1,progress:d}}}}await document.fonts.load("700 64px Tajawal").catch(()=>{});const Ze=i=>document.getElementById(i),d0="emyworld3d.save.v1",Vi=i=>Number(i).toLocaleString("ar-EG",{useGrouping:!1}),le={coins:0,love:0,stopsDone:0,visited:[],found:[],inside:null,introSeen:!1};let gr=!1;const zo=Ze("game"),Ai=new ix({canvas:zo,antialias:!0,powerPreference:"high-performance"});Ai.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));Ai.setSize(window.innerWidth,window.innerHeight);Ai.outputColorSpace=Se;Ai.toneMapping=wp;Ai.toneMappingExposure=1.12;Ai.shadowMap.enabled=!0;Ai.shadowMap.type=xp;const zn=new Bn(58,window.innerWidth/window.innerHeight,.1,500),Ye=new Sd;Ye.background=new ce(16238224);Ye.fog=new Ir(16238224,110,420);const Mr=new D(-.62,.3,-.72).normalize(),h0=new x(new qt(320,32,20),new bi({side:kn,depthWrite:!1,uniforms:{top:{value:new ce(3878758)},mid:{value:new ce(13197662)},low:{value:new ce(16758906)},bot:{value:new ce(16769200)},sunDir:{value:Mr}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
      uniform vec3 top; uniform vec3 mid; uniform vec3 low; uniform vec3 bot; uniform vec3 sunDir;
      varying vec3 vP;
      void main(){
        vec3 dir = normalize(vP);
        float h = clamp(dir.y * 0.5 + 0.5, 0.0, 1.0);
        vec3 c = mix(bot, low, smoothstep(0.500, 0.525, h));
        c = mix(c, mid, smoothstep(0.525, 0.575, h));
        c = mix(c, top, smoothstep(0.575, 0.660, h));
        float sd = max(dot(dir, sunDir), 0.0);
        c += vec3(1.0, 0.58, 0.24) * pow(sd, 3.0) * 0.55;
        c += vec3(1.0, 0.86, 0.62) * pow(sd, 60.0) * 0.8;
        float band = smoothstep(0.505, 0.545, h) * (1.0 - smoothstep(0.575, 0.660, h));
        float n = 0.5 + 0.5 * sin(dir.x * 8.0 + sin(dir.z * 4.5) * 2.2);
        c = mix(c, vec3(1.0, 0.82, 0.70), band * n * 0.30);
        gl_FragColor = vec4(c, 1.0);
      }`}));Ye.add(h0);const Va=new x(new qi(7,32),new He({color:16774351,transparent:!0,opacity:.95,fog:!1,depthWrite:!1})),Ga=new x(new qi(15,32),new He({color:16756838,transparent:!0,opacity:.16,fog:!1,depthWrite:!1,blending:Io}));Va.renderOrder=-2;Ga.renderOrder=-3;Ye.add(Ga);Ye.add(Va);const Ly=new Cd(16769725,11044703,1.75);Ye.add(Ly);const In=new Id(16761466,2.4);In.position.copy(Mr).multiplyScalar(90);In.castShadow=!0;In.shadow.mapSize.set(1024,1024);In.shadow.camera.left=-42;In.shadow.camera.right=42;In.shadow.camera.top=42;In.shadow.camera.bottom=-42;In.shadow.camera.near=1;In.shadow.camera.far=220;In.shadow.bias=-8e-4;In.shadow.normalBias=.04;Ye.add(In);Ye.add(In.target);const u0=new Id(10467040,.5);u0.position.set(30,18,40);Ye.add(u0);const f0=new Id(16760970,.95);f0.position.set(34,26,88);Ye.add(f0);const ad=new Qt,Dy=new He({color:8215122,fog:!0}),up=new He({color:6702399,fog:!0});for(let i=0;i<120;i++){const t=i/120*Math.PI*2+.11;if(Math.abs(Math.sin(t))<.2)continue;const e=260+i*29%9*18,n=8+i*37%22,s=9+i*13%16,o=new x(new J(s,n,s),i%3===0?up:Dy);if(o.position.set(Math.cos(t)*e,n/2-1.5,Math.sin(t)*e),o.rotation.y=-t,ad.add(o),i%7===0){const r=new x(new ft(.9,1.5,n+14,8),up);r.position.set(Math.cos(t)*e+6,(n+14)/2-1.5,Math.sin(t)*e),ad.add(r)}}Ye.add(ad);const en=hy(Ye),Ys=Ry({onPick:(i,t)=>{le.found.push(i.id),ys(),Qn(),Yi(`وجدت ${i.name} — ${Vi(t)} من ${Vi(Ar)}`,3e3)},onAllFound:()=>{le.unlockedRide=!0,Qn(),Yi("لقيت التلاتة عشر كلهم! الفلوكة بقت مستنياك عند المرسى",5200)}});function Fd(i,{cast:t=!0}={}){i.traverse(e=>{if(!e.isMesh||e.name==="ground")return;(Array.isArray(e.material)?e.material:[e.material]).some(s=>s&&s.isMeshStandardMaterial)&&(e.castShadow=t,e.receiveShadow=!0)})}Fd(Ye);await Promise.race([en.ready,new Promise(i=>setTimeout(i,5e3))]);Ys.addStreet(Ye,en);let cd=-1/0;en.places.forEach(i=>{cd=Math.max(cd,i.center.x)});const Rr=Iy({scene:Ye,dockX:cd+18}),Bt=l0({height:1.49,girl:!1,skin:15318679,hair:4861984,top:8366296,lower:4082795,shoe:6243376}),ge=l0({height:1.42,girl:!0,skin:15977124,hair:5978662,top:15312814,lower:15312814,shoe:8014386,bag:9133628,hairLength:.15});Ye.add(Bt.root);Ye.add(ge.root);Fd(Bt.root);Fd(ge.root);const Wa=Math.PI/2,wi=new D(-20,.06,0);Bt.root.position.copy(wi);Bt.root.rotation.y=Wa;ge.root.position.set(wi.x+1.2,.12,wi.z+1.6);const Vs=new Qt,tc=new x(new Cn(1.6,.1,8,30),new He({color:16767370,transparent:!0,opacity:.95}));tc.rotation.x=-Math.PI/2;tc.position.y=.16;const Od=new x(new ft(.8,.8,8,14,1,!0),new He({color:16767370,transparent:!0,opacity:.14,side:nn,depthWrite:!1}));Od.position.y=4;Vs.add(tc,Od);Ye.add(Vs);const we={yaw:Wa+Math.PI,pitch:.33,dist:10.5},sn=new D(wi.x,1.2,wi.z);let p0=-10,Co="third";const hi=new URLSearchParams(location.search);if(hi.has("px")){const i=parseFloat(hi.get("px")),t=parseFloat(hi.get("pz")),e=en.heightAt(i,t);Bt.root.position.set(i,e,t),ge.root.position.set(i+1.3,e,t+1.7),we.yaw=parseFloat(hi.get("yaw")||"0"),we.pitch=parseFloat(hi.get("pitch")||"0.33"),we.dist=parseFloat(hi.get("dist")||"10.5"),sn.set(i,1.2,t),hi.has("pyaw")&&(Bt.root.rotation.y=parseFloat(hi.get("pyaw")))}const fp=hi.has("pyaw")?parseFloat(hi.get("pyaw")):null;function gl(i){for(const t of en.colliders)if(i.x>t.minX-.4&&i.x<t.maxX+.4&&i.z>t.minZ-.4&&i.z<t.maxZ+.4)return!0;return!1}const va={x:-14.45,z:-28.2},Uy={living:{pos:[.2,1.55,1.9],target:[0,1.05,-6.2]},living_back:{pos:[5,1.55,-2.4],target:[-2,1.1,-6.6]},bedroom:{pos:[1.6,1.5,-10.7],target:[-5.2,1,-11.3]},bedroom_back:{pos:[-7,1.5,-7.6],target:[1,1.05,-11.8]},kitchen:{pos:[1.9,1.55,-7.9],target:[7.4,.95,-10.9]},kitchen_back:{pos:[6.2,1.55,-13.3],target:[2.2,1,-8.2]},bathroom:{pos:[-.6,1.55,-11.1],target:[-1.7,1.05,-8.2]},bathroom_in:{pos:[.3,1.5,-9.4],target:[-2.3,1.15,-8]}};window.__views=Object.fromEntries(Object.entries(Uy).map(([i,t])=>[i,{pos:[t.pos[0]+va.x,t.pos[1],t.pos[2]+va.z],target:[t.target[0]+va.x,t.target[1],t.target[2]+va.z]}]));window.__setView=i=>{const t=window.__views[i];return t?(window.__freeCam=t,i):"no view named "+i+"; have "+Object.keys(window.__views).join(",")};window.__clearView=()=>(window.__freeCam=null,"follow");function Ny(i){if(window.__freeCam){const r=window.__freeCam;zn.position.set(r.pos[0],r.pos[1],r.pos[2]),zn.lookAt(r.target[0],r.target[1],r.target[2]),Bt.root.visible=!0;return}if(Co==="first"){const r=Bt.root.position.clone();r.y+=1.62;const a=new D(Math.sin(Bt.root.rotation.y),0,Math.cos(Bt.root.rotation.y));r.addScaledVector(a,.14),zn.position.copy(r);const c=new D(-Math.sin(we.yaw)*Math.cos(we.pitch),-Math.sin(we.pitch),-Math.cos(we.yaw)*Math.cos(we.pitch));zn.lookAt(r.clone().add(c)),Bt.root.visible=!1;return}Bt.root.visible=!0;const t=(en.interiors||[]).find(r=>sn.x>r.minX&&sn.x<r.maxX&&sn.z>r.minZ&&sn.z<r.maxZ),e=t?Math.min(we.dist,4.4):we.dist,n=new D(Math.sin(we.yaw)*Math.cos(we.pitch),Math.sin(we.pitch),Math.cos(we.yaw)*Math.cos(we.pitch)).multiplyScalar(e);let s=sn.clone().add(n);if(Xs==="street"){const r=n.clone().normalize();let a=null;for(let c=.22;c<=1.0001;c+=.04){const l=sn.clone().add(r.clone().multiplyScalar(e*c));if(gl(l))break;a=l}a?s=a:(s=sn.clone().add(r.clone().multiplyScalar(e*.22)),s.y=sn.y+.9)}if(s.y=Math.max(s.y,1),t&&(s.x=Hi.clamp(s.x,t.minX+.45,t.maxX-.45),s.z=Hi.clamp(s.z,t.minZ+.45,t.maxZ-.45),s.y=Math.min(s.y,t.ceilY-.3)),Xs==="interior"&&gi){const r=gi.bounds,a=Hi.clamp(s.x,r.minX+.4,r.maxX-.4),c=Hi.clamp(s.z,r.minZ+.4,r.maxZ-.4),l=Math.hypot(s.x-a,s.z-c);s.x=a,s.z=c,s.y=Math.min(s.y+l*.45,3.9)}if(gl(s)){const r=s.clone().sub(sn),a=r.length();if(a>.001){r.divideScalar(a);for(let c=a;c>.5;c-=.15){const l=sn.clone().add(r.clone().multiplyScalar(c));if(!gl(l)){s=l;break}}}}const o=1-Math.pow(.0015,i);zn.position.lerp(s,o),zn.lookAt(sn)}const Wi={x:0,y:0,active:!1},ui=new Set,Po=Ze("joyBase"),Fy=Ze("joyKnob");let Xa=null,ld={x:0,y:0};const pr=46;function m0(i,t){Fy.style.transform=`translate(${i}px, ${t}px)`}Po.addEventListener("pointerdown",i=>{Xa=i.pointerId;const t=Po.getBoundingClientRect();ld={x:t.left+t.width/2,y:t.top+t.height/2},Po.setPointerCapture(i.pointerId),_0(i),i.preventDefault()});Po.addEventListener("pointermove",i=>{i.pointerId===Xa&&_0(i)});function g0(i){i.pointerId===Xa&&(Xa=null,Wi.x=0,Wi.y=0,Wi.active=!1,m0(0,0))}Po.addEventListener("pointerup",g0);Po.addEventListener("pointercancel",g0);function _0(i){let t=i.clientX-ld.x,e=i.clientY-ld.y;const n=Math.hypot(t,e);n>pr&&(t=t/n*pr,e=e/n*pr),m0(t,e),Wi.x=t/pr,Wi.y=-e/pr,Wi.active=!0}let Cr=null,Ia={x:0,y:0};zo.addEventListener("pointerdown",i=>{Cr=i.pointerId,Ia={x:i.clientX,y:i.clientY},zo.setPointerCapture(i.pointerId)});zo.addEventListener("pointermove",i=>{if(i.pointerId!==Cr)return;const t=i.clientX-Ia.x,e=i.clientY-Ia.y;Ia={x:i.clientX,y:i.clientY},we.yaw-=t*.006,we.pitch=Hi.clamp(we.pitch+e*.004,.08,1),p0=performance.now()/1e3});zo.addEventListener("pointerup",i=>{i.pointerId===Cr&&(Cr=null)});zo.addEventListener("pointercancel",()=>{Cr=null});window.addEventListener("keydown",i=>ui.add(i.key.toLowerCase()));window.addEventListener("keyup",i=>ui.delete(i.key.toLowerCase()));function Oy(i,t,e){for(const n of e){const s=n.minX-t,o=n.maxX+t,r=n.minZ-t,a=n.maxZ+t;if(i.x>s&&i.x<o&&i.z>r&&i.z<a){const c=i.x-s,l=o-i.x,d=i.z-r,u=a-i.z,h=Math.min(c,l,d,u);h===c?i.x=s:h===l?i.x=o:h===d?i.z=r:i.z=a}}}let pp=null;function Yi(i,t=3600){const e=Ze("toast");e.textContent=i,e.classList.remove("hidden"),clearTimeout(pp),pp=setTimeout(()=>e.classList.add("hidden"),t)}function ys(){Ze("coins").textContent=Vi(le.coins),Ze("stops").textContent=`محطة ${Vi(le.stopsDone)} / ١٣`;const i=le.love>=15?3:le.love>=10?2:le.love>=5?1:0;Ze("love").textContent=`القرب: ${yi.loveTiers[i]}`,Ze("found").textContent=`${Vi(le.found.length)} / ${Vi(Ar)}`}function _s(i,t){const e=Ze("actionBtn");if(!i){e.classList.add("hidden"),e.onclick=null;return}e.textContent=i,e.classList.remove("hidden"),e.onclick=t}function Qn(){if(gr)try{localStorage.setItem(d0,JSON.stringify({v:1,coins:le.coins,love:le.love,stopsDone:le.stopsDone,visited:le.visited,found:le.found,x:Bt.root.position.x,z:Bt.root.position.z,inside:le.inside,cam:Co,introSeen:le.introSeen,savedAt:Date.now()}))}catch{}}function By(){try{const i=localStorage.getItem(d0);if(!i)return null;const t=JSON.parse(i);return!t||t.v!==1?null:t}catch{return null}}function zy(i){le.coins=i.coins||0,le.love=i.love||0,le.stopsDone=i.stopsDone||0,le.visited=Array.isArray(i.visited)?i.visited.slice():[],le.found=Array.isArray(i.found)?i.found.slice():[],Ys.setFound(le.found),le.introSeen=!!i.introSeen,i.cam&&x0(i.cam,!0),typeof i.x=="number"&&typeof i.z=="number"&&(Bt.root.position.set(i.x,en.heightAt(i.x,i.z),i.z),ge.root.position.set(i.x+1.2,en.heightAt(i.x+1.2,i.z+1.4),i.z+1.4),sn.set(i.x,1.2,i.z)),ys(),i.inside&&Ud(i.inside)&&zd(i.inside,!0)}function ky(){le.coins=0,le.love=0,le.stopsDone=0,le.visited=[],le.found=[],Ys.setFound([]),Bt.root.position.copy(wi),ge.root.position.set(wi.x+1.2,.12,wi.z+1.6),sn.set(wi.x,1.2,wi.z),Bt.root.rotation.y=Wa,we.yaw=Wa+Math.PI,ys()}function mp({title:i,lines:t=[],buttons:e=[]}){Ze("ovTitle").textContent=i;const n=Ze("ovLines");n.innerHTML="",t.forEach(o=>{const r=document.createElement("p");r.className="line",r.textContent=o,n.appendChild(r)});const s=Ze("ovButtons");s.innerHTML="",e.forEach(o=>{const r=document.createElement("button");r.className=o.cls||"primary",r.textContent=o.label,r.onclick=o.onClick,s.appendChild(r)}),Ze("overlay").classList.remove("hidden")}function xa(){Ze("overlay").classList.add("hidden")}function Hy(){const i=Ze("placesList");i.innerHTML="";let t=null,e=null;if(le.inside)t=le.inside,e="in";else{let s=1/0;gs.forEach(o=>{const r=en.places.get(o.id);if(!r)return;const a=Math.hypot(r.entrance.x-Bt.root.position.x,r.entrance.z-Bt.root.position.z);a<s&&(s=a,t=o.id)}),e=s<3?"in":"near"}let n=null;if(gs.forEach(s=>{const o=s.id===t,r=document.createElement("button");r.className="place-item"+(le.visited.includes(s.id)?" done":"")+(o?e==="in"?" here":" near":""),o&&(n=r);const a=document.createElement("span");if(a.textContent=s.name,o){const l=document.createElement("span");l.className="hereTag",l.textContent=e==="in"?"إنت هنا":"أقرب مكان ليك",a.appendChild(l)}const c=document.createElement("span");c.className="num",c.textContent=s.tour?Vi(s.tour):"•",r.appendChild(a),r.appendChild(c),r.onclick=()=>{Ze("placesPanel").classList.add("hidden"),le.inside&&ec(!0);const l=en.places.get(s.id);Bt.root.position.set(l.entrance.x,en.heightAt(l.entrance.x,l.entrance.z),l.entrance.z),ge.root.position.set(l.entrance.x+1.5,.12,l.entrance.z+1.6),sn.set(l.entrance.x,1.2,l.entrance.z),Bd(l,l.entrance.x,l.entrance.z),Yi(s.blurb,5200),Qn()},i.appendChild(r)}),n){const s=i.getBoundingClientRect(),o=n.getBoundingClientRect();(o.top<s.top||o.bottom>s.bottom)&&(i.scrollTop+=o.top-s.top-i.clientHeight/2+o.height/2)}}Ze("placesBtn").onclick=()=>{Ze("placesPanel").classList.remove("hidden"),Hy()};Ze("closePlaces").onclick=()=>Ze("placesPanel").classList.add("hidden");const _l=new Map;let gi=null,Xs="street";function Bd(i,t,e){const n=i.center.x-t,s=i.center.z-e;!n&&!s||(Bt.root.rotation.y=Math.atan2(n,s),we.yaw=Math.atan2(-n,-s))}function zd(i,t=!1){const e=Ud(i);if(!e)return;if(!_l.has(i)){const s=Ey(e);Ys.addInterior(i,s),_l.set(i,s)}const n=_l.get(i);gi=n,Xs="interior",le.inside=i,Ye.remove(Bt.root),Ye.remove(ge.root),Ye.remove(Vs),n.scene.add(Bt.root),n.scene.add(ge.root),Bt.root.position.set(0,0,1.6),Bt.root.rotation.y=Math.PI,ge.root.position.set(1.7,0,2.7),sn.set(0,1.6,1.6),we.dist=n.camDist||11,we.yaw=0,we.pitch=.33,Ze("exitBtn").classList.remove("hidden"),_s(null),t||Yi(e.blurb,4200),Qn()}function ec(i=!1){const t=le.inside;if(!t)return;const e=en.places.get(t);gi.scene.remove(Bt.root),gi.scene.remove(ge.root),Ye.add(Bt.root),Ye.add(ge.root),Ye.add(Vs),Bt.root.position.set(e.entrance.x,en.heightAt(e.entrance.x,e.entrance.z),e.entrance.z+2.2),ge.root.position.set(e.entrance.x+1.5,.12,e.entrance.z+2.4),sn.set(e.entrance.x,1.2,e.entrance.z),Bd(e,e.entrance.x,e.entrance.z+2.2),we.dist=11,Xs="street",le.inside=null,gi=null,Ze("exitBtn").classList.add("hidden"),_s(null),i||Qn()}Ze("exitBtn").onclick=()=>ec(!1);function v0(){Rr.active||(Xs==="interior"&&ec(!0),Rr.start(),we.yaw=-Math.PI/2,we.pitch=.26,we.dist=9.5,Yi("الفلوكة بقت ليك — اتفرج على البلد من المية",4600))}function Vy(){const i=en.places.get("nile");i&&(Bt.root.position.set(i.entrance.x,en.heightAt(i.entrance.x,i.entrance.z),i.entrance.z+2.2),ge.root.position.set(i.entrance.x+1.5,.12,i.entrance.z+2.4),sn.set(i.entrance.x,1.2,i.entrance.z),Bd(i,i.entrance.x,i.entrance.z+2.2),we.dist=11,Yi("وصلنا المرسى تاني",3600),Qn())}function x0(i,t){Co=i==="first"?"first":"third",Bt.root.visible=Co==="third",Ze("camBtn").textContent=Co==="third"?"أول شخص":"خلف الشخص",t||Qn()}Ze("camBtn").onclick=()=>x0(Co==="third"?"first":"third",!1);function Gy(){return Xx.find(i=>!le.visited.includes(i.id))||null}function Wy(i){if(le.visited.includes(i.id))return;le.visited.push(i.id),le.stopsDone=le.visited.length,le.coins+=5,ys();const t=13-le.stopsDone;Yi(`محطة ${Vi(i.tour)}: ${i.name} — ٥ عملات${t>0?` · فاضل ${Vi(t)}`:" · خلصت الجولة!"}`,4200),Qn()}const us=new D;let gp=0,ya=0,vl=0;function y0(){let i=Wi.x,t=Wi.y,e=Math.hypot(i,t);return e<.12&&(i=(ui.has("d")||ui.has("arrowright")?1:0)-(ui.has("a")||ui.has("arrowleft")?1:0),t=(ui.has("w")||ui.has("arrowup")?1:0)-(ui.has("s")||ui.has("arrowdown")?1:0),e=Math.hypot(i,t)),{ix:i,iy:t,mag:e}}function Sr(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}function La(i,t,e,n,s,o){i.root.position.x+=t.x*e*n,i.root.position.z+=t.z*e*n,Oy(i.root.position,.34,s),i.root.position.y=o(i.root.position.x,i.root.position.z);const r=Math.atan2(t.x,t.z);i.root.rotation.y=Sr(i.root.rotation.y,r,Math.min(1,n*12))}function Xy(i){const{ix:t,iy:e,mag:n}=y0(),s=n>.12;let o=!1;if(s){const l=t/n,d=e/n,u=new D(-Math.sin(we.yaw),0,-Math.cos(we.yaw)),h=new D(Math.cos(we.yaw),0,-Math.sin(we.yaw));us.copy(u).multiplyScalar(d).add(h.clone().multiplyScalar(l)).normalize(),o=n>.86||ui.has("shift");const f=o?5.2:2.3;La(Bt,us,f,i,en.colliders,en.heightAt),Bt.play(o?"run":"walk"),Bt.mixer.timeScale=Hi.clamp(f/(o?3.23:1.6),.7,1.9),vl+=f*i,performance.now()/1e3-p0>1.1&&(we.yaw=Sr(we.yaw,Bt.root.rotation.y+Math.PI,Math.min(1,i*1.4)));const g=new D(-us.x,0,-us.z).multiplyScalar(.35),v=new D(us.z,0,-us.x).multiplyScalar(.5),p=Bt.root.position.clone().add(g).add(v),m=p.clone().sub(ge.root.position);m.y=0;const y=m.length();if(y>14)ge.root.position.set(p.x,Bt.root.position.y,p.z),ge.play("idle");else if(y>.35){const w=m.normalize(),T=Math.min(f*1.15,6.2);La(ge,w,T,i,en.colliders,en.heightAt),ge.play(o?"run":"walk"),ge.mixer.timeScale=ge.current==="run"?1.05:.95+Math.min(n,1)*.35}else ge.play("idle"),ge.root.rotation.y=Sr(ge.root.rotation.y,Bt.root.rotation.y,Math.min(1,i*4));ya+=i,ya>17&&(ya=0,Yi(yi.emyLines[gp%yi.emyLines.length],4200),gp+=1)}else{Bt.play("idle");const l=new D(Math.sin(Bt.root.rotation.y),0,Math.cos(Bt.root.rotation.y)),d=Bt.root.position.clone().add(l.clone().multiplyScalar(-.35)).add(new D(l.z,0,-l.x).multiplyScalar(.5)),u=d.clone().sub(ge.root.position);u.y=0;const h=u.length();if(h>8)ge.root.position.set(d.x,Bt.root.position.y,d.z),ge.root.rotation.y=Bt.root.rotation.y,ge.play("idle");else if(h>.26){const f=u.normalize();La(ge,f,1.9,i,en.colliders,en.heightAt),ge.play("walk"),ge.mixer.timeScale=1.15}else ge.play("idle"),ge.root.rotation.y=Sr(ge.root.rotation.y,Bt.root.rotation.y,Math.min(1,i*4));ya=0}sn.lerp(new D(Bt.root.position.x,Bt.root.position.y+1.25,Bt.root.position.z),Math.min(1,i*8));const r=Gy();if(r){const l=en.places.get(r.id);Vs.position.set(l.entrance.x,.12,l.entrance.z);const d=1+Math.sin(vl*1.6)*.06;tc.scale.setScalar(d),Od.material.opacity=.1+Math.sin(vl*1.6)*.03,Vs.visible=!0}else Vs.visible=!1;let a=null,c=1e9;for(const l of gs){const d=en.places.get(l.id),u=Math.hypot(d.entrance.x-Bt.root.position.x,d.entrance.z-Bt.root.position.z);u<12&&u<c&&(c=u,a={place:l,spot:d})}a?(c<9&&Wy(a.place),a.place.id==="villa"?_s(null):_s(a.place.enterLabel,()=>zd(a.place.id))):_s(null),Ys.update(i,Bt.root.position,Ye),en.update(i)}function qy(i){const{ix:t,iy:e,mag:n}=y0();if(n>.12){const c=t/n,l=e/n,d=new D(-Math.sin(we.yaw),0,-Math.cos(we.yaw)),u=new D(Math.cos(we.yaw),0,-Math.sin(we.yaw));us.copy(d).multiplyScalar(l).add(u.clone().multiplyScalar(c)).normalize();const h=2.4,f=Bt.root.position.clone();La(Bt,us,h,i,[],()=>0);const g=gi.bounds;Bt.root.position.x=Hi.clamp(Bt.root.position.x,g.minX,g.maxX),Bt.root.position.z=Hi.clamp(Bt.root.position.z,g.minZ,g.maxZ-1.6),Bt.play("walk"),Bt.mixer.timeScale=Hi.clamp(h/1.6,.7,1.9);const v=f.clone().sub(ge.root.position);if(v.y=0,v.length()>.5){const p=v.normalize();ge.root.position.addScaledVector(p,Math.min(h*1.1,4)*i),ge.root.rotation.y=Sr(ge.root.rotation.y,Math.atan2(p.x,p.z),Math.min(1,i*10)),ge.play("walk")}else ge.play("idle")}else Bt.play("idle"),ge.play("idle");sn.lerp(new D(Bt.root.position.x,Bt.root.position.y+1.15,Bt.root.position.z),Math.min(1,i*8));const o=gi.hotspot,r=Math.hypot(Bt.root.position.x-o.x,Bt.root.position.z-o.z),a=Ud(le.inside);r<o.r+.8?le.inside==="nile"&&le.found.length>=Ar?_s("اركب الفلوكة",()=>v0()):_s(a.hotspotLabel,()=>{le.coins+=2,le.love+=1,ys(),Yi(`${a.hotspotLabel} — +٢ عملة`,3200),Qn()}):_s(yi.exit,()=>ec(!1)),Ys.update(i,Bt.root.position,gi.scene),gi.update(i)}const Yy=new Ix;let _p=!1;function w0(){const i=Math.min(Yy.getDelta(),.05);if(Rr.active){const e=Rr.update(i,Bt.root,ge.root);sn.lerp(new D(Bt.root.position.x,Bt.root.position.y+1.15,Bt.root.position.z),Math.min(1,i*8)),Bt.play("idle"),ge.play("idle"),e&&e.done&&Vy()}else Xs==="street"?Xy(i):qy(i);fp!==null&&(Bt.root.rotation.y=fp),Ny(i),Bt.mixer.update(i),ge.mixer.update(i);const t=Bt.root.position;In.position.copy(t).addScaledVector(Mr,90),In.target.position.copy(t),In.target.updateMatrixWorld(),h0.position.copy(zn.position),Ga.position.copy(zn.position).addScaledVector(Mr,300),Va.position.copy(zn.position).addScaledVector(Mr,300),Ga.lookAt(zn.position),Va.lookAt(zn.position),Ai.render(Xs==="street"?Ye:gi.scene,zn),_p||(_p=!0,Ze("loading").classList.add("hidden"),$y()),requestAnimationFrame(w0)}function $y(){if(hi.has("px")){xa(),le.introSeen=!0,gr=!0,ys();return}const i=By();i&&i.introSeen?mp({title:yi.resume,lines:[],buttons:[{label:yi.resumeYes,cls:"primary",onClick:()=>{xa(),gr=!0,zy(i)}},{label:yi.resumeNo,cls:"ghost",onClick:()=>{xa(),ky(),le.introSeen=!0,gr=!0,Qn()}}]}):mp({title:yi.title,lines:yi.intro,buttons:[{label:yi.start,cls:"primary",onClick:()=>{xa(),le.introSeen=!0,gr=!0,Qn()}}]}),ys()}window.__dbg={player:Bt,emy:ge,cam:we,camera:zn,scene:Ye,renderer:Ai,input:Wi,enterPlace:zd,collectibles:Ys,ride:Rr,startRide:v0,state:le,exitPlace:typeof exitPlace=="function"?exitPlace:null};window.addEventListener("resize",()=>{zn.aspect=window.innerWidth/window.innerHeight,zn.updateProjectionMatrix(),Ai.setSize(window.innerWidth,window.innerHeight)});document.addEventListener("visibilitychange",()=>{document.hidden&&Qn()});window.addEventListener("pagehide",Qn);ys();w0();
