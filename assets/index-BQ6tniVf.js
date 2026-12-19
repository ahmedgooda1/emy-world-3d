(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const zl="169",Ap=0,Lh=1,Rp=2,af=1,cf=2,Ui=3,fs=0,On=1,rn=2,ls=0,_o=1,wo=2,Dh=3,Uh=4,Cp=5,Ds=100,Pp=101,Ip=102,Lp=103,Dp=104,Up=200,Np=201,Fp=202,Op=203,Yc=204,$c=205,Bp=206,zp=207,kp=208,Hp=209,Vp=210,Gp=211,Wp=212,Xp=213,qp=214,Kc=0,Zc=1,Jc=2,So=3,jc=4,Qc=5,tl=6,el=7,lf=0,Yp=1,$p=2,ds=0,Kp=1,Zp=2,Jp=3,df=4,jp=5,Qp=6,t0=7,hf=300,bo=301,Eo=302,nl=303,il=304,Aa=306,Ye=1e3,xn=1001,sl=1002,ei=1003,e0=1004,Er=1005,hi=1006,ic=1007,Ns=1008,Hi=1009,uf=1010,ff=1011,hr=1012,kl=1013,Os=1014,Ni=1015,Io=1016,Hl=1017,Vl=1018,To=1020,pf=35902,mf=1021,gf=1022,fi=1023,_f=1024,vf=1025,vo=1026,Ao=1027,xf=1028,Gl=1029,yf=1030,Wl=1031,Xl=1033,ia=33776,sa=33777,oa=33778,ra=33779,ol=35840,rl=35841,al=35842,cl=35843,ll=36196,dl=37492,hl=37496,ul=37808,fl=37809,pl=37810,ml=37811,gl=37812,_l=37813,vl=37814,xl=37815,yl=37816,Ml=37817,wl=37818,Sl=37819,bl=37820,El=37821,aa=36492,Tl=36494,Al=36495,Mf=36283,Rl=36284,Cl=36285,Pl=36286,n0=2200,i0=2201,s0=2202,ma=2300,Il=2301,sc=2302,po=2400,mo=2401,ga=2402,ql=2500,o0=2501,r0=3200,a0=3201,wf=0,c0=1,cs="",Se="srgb",gs="srgb-linear",Yl="display-p3",Ra="display-p3-linear",_a="linear",Je="srgb",va="rec709",xa="p3",Ks=7680,Nh=519,l0=512,d0=513,h0=514,Sf=515,u0=516,f0=517,p0=518,m0=519,Ll=35044,Fh="300 es",Fi=2e3,ya=2001;class ks{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Oh=1234567;const sr=Math.PI/180,Ro=180/Math.PI;function xi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[t&255]+En[t>>8&255]+"-"+En[t>>16&15|64]+En[t>>24&255]+"-"+En[e&63|128]+En[e>>8&255]+"-"+En[e>>16&255]+En[e>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function vn(i,t,e){return Math.max(t,Math.min(e,i))}function $l(i,t){return(i%t+t)%t}function g0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function _0(i,t,e){return i!==t?(e-i)/(t-i):0}function or(i,t,e){return(1-e)*i+e*t}function v0(i,t,e,n){return or(i,t,1-Math.exp(-e*n))}function x0(i,t=1){return t-Math.abs($l(i,t*2)-t)}function y0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function M0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function w0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function S0(i,t){return i+Math.random()*(t-i)}function b0(i){return i*(.5-Math.random())}function E0(i){i!==void 0&&(Oh=i);let t=Oh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function T0(i){return i*sr}function A0(i){return i*Ro}function R0(i){return(i&i-1)===0&&i!==0}function C0(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function P0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function I0(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),d=r((t+n)/2),u=o((t-n)/2),h=r((t-n)/2),f=o((n-t)/2),g=r((n-t)/2);switch(s){case"XYX":i.set(a*d,c*u,c*h,a*l);break;case"YZY":i.set(c*h,a*d,c*u,a*l);break;case"ZXZ":i.set(c*u,c*h,a*d,a*l);break;case"XZX":i.set(a*d,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*d,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ui(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Oe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Oi={DEG2RAD:sr,RAD2DEG:Ro,generateUUID:xi,clamp:vn,euclideanModulo:$l,mapLinear:g0,inverseLerp:_0,lerp:or,damp:v0,pingpong:x0,smoothstep:y0,smootherstep:M0,randInt:w0,randFloat:S0,randFloatSpread:b0,seededRandom:E0,degToRad:T0,radToDeg:A0,isPowerOfTwo:R0,ceilPowerOfTwo:C0,floorPowerOfTwo:P0,setQuaternionFromProperEuler:I0,normalize:Oe,denormalize:ui};class Bt{constructor(t=0,e=0){Bt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(vn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ye{constructor(t,e,n,s,o,r,a,c,l){ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],d=n[4],u=n[7],h=n[2],f=n[5],g=n[8],v=s[0],p=s[3],m=s[6],x=s[1],y=s[4],E=s[7],I=s[2],P=s[5],C=s[8];return o[0]=r*v+a*x+c*I,o[3]=r*p+a*y+c*P,o[6]=r*m+a*E+c*C,o[1]=l*v+d*x+u*I,o[4]=l*p+d*y+u*P,o[7]=l*m+d*E+u*C,o[2]=h*v+f*x+g*I,o[5]=h*p+f*y+g*P,o[8]=h*m+f*E+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*r*d-e*a*l-n*o*d+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],u=d*r-a*l,h=a*c-d*o,f=l*o-r*c,g=e*u+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-d*n)*v,t[2]=(a*n-s*r)*v,t[3]=h*v,t[4]=(d*e-s*c)*v,t[5]=(s*o-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(oc.makeScale(t,e)),this}rotate(t){return this.premultiply(oc.makeRotation(-t)),this}translate(t,e){return this.premultiply(oc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const oc=new ye;function bf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function L0(){const i=ur("canvas");return i.style.display="block",i}const Bh={};function ca(i){i in Bh||(Bh[i]=!0,console.warn(i))}function D0(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function U0(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function N0(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const zh=new ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),kh=new ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Wo={[gs]:{transfer:_a,primaries:va,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Se]:{transfer:Je,primaries:va,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Ra]:{transfer:_a,primaries:xa,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(kh),fromReference:i=>i.applyMatrix3(zh)},[Yl]:{transfer:Je,primaries:xa,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(kh),fromReference:i=>i.applyMatrix3(zh).convertLinearToSRGB()}},F0=new Set([gs,Ra]),Ne={enabled:!0,_workingColorSpace:gs,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!F0.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Wo[t].toReference,s=Wo[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Wo[i].primaries},getTransfer:function(i){return i===cs?_a:Wo[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(Wo[t].luminanceCoefficients)}};function xo(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Zs;class O0{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Zs===void 0&&(Zs=ur("canvas")),Zs.width=t.width,Zs.height=t.height;const n=Zs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Zs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=ur("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=xo(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xo(e[n]/255)*255):e[n]=xo(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let B0=0;class Ef{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:B0++}),this.uuid=xi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(ac(s[r].image)):o.push(ac(s[r]))}else o=ac(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function ac(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?O0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let z0=0;class Cn extends ks{constructor(t=Cn.DEFAULT_IMAGE,e=Cn.DEFAULT_MAPPING,n=xn,s=xn,o=hi,r=Ns,a=fi,c=Hi,l=Cn.DEFAULT_ANISOTROPY,d=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=xi(),this.name="",this.source=new Ef(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ye:t.x=t.x-Math.floor(t.x);break;case xn:t.x=t.x<0?0:1;break;case sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ye:t.y=t.y-Math.floor(t.y);break;case xn:t.y=t.y<0?0:1;break;case sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=hf;Cn.DEFAULT_ANISOTROPY=1;class Fe{constructor(t=0,e=0,n=0,s=1){Fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],d=c[4],u=c[8],h=c[1],f=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(d-h)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,E=(f+1)/2,I=(m+1)/2,P=(d+h)/4,C=(u+v)/4,B=(g+p)/4;return y>E&&y>I?y<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(y),s=P/n,o=C/n):E>I?E<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(E),n=P/s,o=B/s):I<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(I),n=C/o,s=B/o),this.set(n,s,o,e),this}let x=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(h-d)*(h-d));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(u-v)/x,this.z=(h-d)/x,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class k0 extends ks{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:hi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Ef(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ps extends k0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Tf extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class H0 extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ei,this.minFilter=ei,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class zi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],d=n[s+2],u=n[s+3];const h=o[r+0],f=o[r+1],g=o[r+2],v=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=u;return}if(a===1){t[e+0]=h,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==h||l!==f||d!==g){let p=1-a;const m=c*h+l*f+d*g+u*v,x=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){const I=Math.sqrt(y),P=Math.atan2(I,m*x);p=Math.sin(p*P)/I,a=Math.sin(a*P)/I}const E=a*x;if(c=c*p+h*E,l=l*p+f*E,d=d*p+g*E,u=u*p+v*E,p===1-a){const I=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=I,l*=I,d*=I,u*=I}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],u=o[r],h=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+d*u+c*f-l*h,t[e+1]=c*g+d*h+l*u-a*f,t[e+2]=l*g+d*f+a*h-c*u,t[e+3]=d*g-a*u-c*h-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),u=a(o/2),h=c(n/2),f=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=h*d*u+l*f*g,this._y=l*f*u-h*d*g,this._z=l*d*g+h*f*u,this._w=l*d*u-h*f*g;break;case"YXZ":this._x=h*d*u+l*f*g,this._y=l*f*u-h*d*g,this._z=l*d*g-h*f*u,this._w=l*d*u+h*f*g;break;case"ZXY":this._x=h*d*u-l*f*g,this._y=l*f*u+h*d*g,this._z=l*d*g+h*f*u,this._w=l*d*u-h*f*g;break;case"ZYX":this._x=h*d*u-l*f*g,this._y=l*f*u+h*d*g,this._z=l*d*g-h*f*u,this._w=l*d*u+h*f*g;break;case"YZX":this._x=h*d*u+l*f*g,this._y=l*f*u+h*d*g,this._z=l*d*g-h*f*u,this._w=l*d*u-h*f*g;break;case"XZY":this._x=h*d*u-l*f*g,this._y=l*f*u-h*d*g,this._z=l*d*g+h*f*u,this._w=l*d*u+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],d=e[6],u=e[10],h=n+a+u;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(d-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(vn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+r*a+s*l-o*c,this._y=s*d+r*c+o*a-n*l,this._z=o*d+r*l+n*c-s*a,this._w=r*d-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),u=Math.sin((1-e)*d)/l,h=Math.sin(e*d)/l;return this._w=r*u+this._w*h,this._x=n*u+this._x*h,this._y=s*u+this._y*h,this._z=o*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),d=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+c*l+r*u-a*d,this.y=n+c*d+a*l-o*u,this.z=s+c*u+o*d-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return cc.copy(this).projectOnVector(t),this.sub(cc)}reflect(t){return this.sub(cc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(vn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const cc=new L,Hh=new zi;class _r{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ri.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ri.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ri.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,ri):ri.fromBufferAttribute(o,r),ri.applyMatrix4(t.matrixWorld),this.expandByPoint(ri);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Tr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Tr.copy(n.boundingBox)),Tr.applyMatrix4(t.matrixWorld),this.union(Tr)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ri),ri.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Xo),Ar.subVectors(this.max,Xo),Js.subVectors(t.a,Xo),js.subVectors(t.b,Xo),Qs.subVectors(t.c,Xo),Xi.subVectors(js,Js),qi.subVectors(Qs,js),ws.subVectors(Js,Qs);let e=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-ws.z,ws.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,ws.z,0,-ws.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-ws.y,ws.x,0];return!lc(e,Js,js,Qs,Ar)||(e=[1,0,0,0,1,0,0,0,1],!lc(e,Js,js,Qs,Ar))?!1:(Rr.crossVectors(Xi,qi),e=[Rr.x,Rr.y,Rr.z],lc(e,Js,js,Qs,Ar))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ri).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ri).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ai=[new L,new L,new L,new L,new L,new L,new L,new L],ri=new L,Tr=new _r,Js=new L,js=new L,Qs=new L,Xi=new L,qi=new L,ws=new L,Xo=new L,Ar=new L,Rr=new L,Ss=new L;function lc(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Ss.fromArray(i,o);const a=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),c=t.dot(Ss),l=e.dot(Ss),d=n.dot(Ss);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const V0=new _r,qo=new L,dc=new L;class Kl{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):V0.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;qo.subVectors(t,this.center);const e=qo.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(qo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(qo.copy(t.center).add(dc)),this.expandByPoint(qo.copy(t.center).sub(dc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ri=new L,hc=new L,Cr=new L,Yi=new L,uc=new L,Pr=new L,fc=new L;class G0{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hc.copy(t).add(e).multiplyScalar(.5),Cr.copy(e).sub(t).normalize(),Yi.copy(this.origin).sub(hc);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Cr),a=Yi.dot(this.direction),c=-Yi.dot(Cr),l=Yi.lengthSq(),d=Math.abs(1-r*r);let u,h,f,g;if(d>0)if(u=r*c-a,h=r*a-c,g=o*d,u>=0)if(h>=-g)if(h<=g){const v=1/d;u*=v,h*=v,f=u*(u+r*h+2*a)+h*(r*u+h+2*c)+l}else h=o,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*c)+l;else h=-o,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*c)+l;else h<=-g?(u=Math.max(0,-(-r*o+a)),h=u>0?-o:Math.min(Math.max(-o,-c),o),f=-u*u+h*(h+2*c)+l):h<=g?(u=0,h=Math.min(Math.max(-o,-c),o),f=h*(h+2*c)+l):(u=Math.max(0,-(r*o+a)),h=u>0?o:Math.min(Math.max(-o,-c),o),f=-u*u+h*(h+2*c)+l);else h=r>0?-o:o,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(hc).addScaledVector(Cr,h),f}intersectSphere(t,e){Ri.subVectors(t.center,this.origin);const n=Ri.dot(this.direction),s=Ri.dot(Ri)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),d>=0?(o=(t.min.y-h.y)*d,r=(t.max.y-h.y)*d):(o=(t.max.y-h.y)*d,r=(t.min.y-h.y)*d),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,n,s,o){uc.subVectors(e,t),Pr.subVectors(n,t),fc.crossVectors(uc,Pr);let r=this.direction.dot(fc),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Yi.subVectors(this.origin,t);const c=a*this.direction.dot(Pr.crossVectors(Yi,Pr));if(c<0)return null;const l=a*this.direction.dot(uc.cross(Yi));if(l<0||c+l>r)return null;const d=-a*Yi.dot(fc);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class We{constructor(t,e,n,s,o,r,a,c,l,d,u,h,f,g,v,p){We.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,d,u,h,f,g,v,p)}set(t,e,n,s,o,r,a,c,l,d,u,h,f,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=d,m[10]=u,m[14]=h,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new We().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/to.setFromMatrixColumn(t,0).length(),o=1/to.setFromMatrixColumn(t,1).length(),r=1/to.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const h=r*d,f=r*u,g=a*d,v=a*u;e[0]=c*d,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=h-v*l,e[9]=-a*c,e[2]=v-h*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const h=c*d,f=c*u,g=l*d,v=l*u;e[0]=h+v*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*u,e[5]=r*d,e[9]=-a,e[2]=f*a-g,e[6]=v+h*a,e[10]=r*c}else if(t.order==="ZXY"){const h=c*d,f=c*u,g=l*d,v=l*u;e[0]=h-v*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*d,e[9]=v-h*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const h=r*d,f=r*u,g=a*d,v=a*u;e[0]=c*d,e[4]=g*l-f,e[8]=h*l+v,e[1]=c*u,e[5]=v*l+h,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const h=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*d,e[4]=v-h*u,e[8]=g*u+f,e[1]=u,e[5]=r*d,e[9]=-a*d,e[2]=-l*d,e[6]=f*u+g,e[10]=h-v*u}else if(t.order==="XZY"){const h=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*d,e[4]=-u,e[8]=l*d,e[1]=h*u+v,e[5]=r*d,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*d,e[10]=v*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(W0,t,X0)}lookAt(t,e,n){const s=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),$i.crossVectors(n,Xn),$i.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),$i.crossVectors(n,Xn)),$i.normalize(),Ir.crossVectors(Xn,$i),s[0]=$i.x,s[4]=Ir.x,s[8]=Xn.x,s[1]=$i.y,s[5]=Ir.y,s[9]=Xn.y,s[2]=$i.z,s[6]=Ir.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],d=n[1],u=n[5],h=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],x=n[3],y=n[7],E=n[11],I=n[15],P=s[0],C=s[4],B=s[8],j=s[12],_=s[1],b=s[5],D=s[9],O=s[13],z=s[2],K=s[6],F=s[10],J=s[14],W=s[3],ht=s[7],Mt=s[11],Ct=s[15];return o[0]=r*P+a*_+c*z+l*W,o[4]=r*C+a*b+c*K+l*ht,o[8]=r*B+a*D+c*F+l*Mt,o[12]=r*j+a*O+c*J+l*Ct,o[1]=d*P+u*_+h*z+f*W,o[5]=d*C+u*b+h*K+f*ht,o[9]=d*B+u*D+h*F+f*Mt,o[13]=d*j+u*O+h*J+f*Ct,o[2]=g*P+v*_+p*z+m*W,o[6]=g*C+v*b+p*K+m*ht,o[10]=g*B+v*D+p*F+m*Mt,o[14]=g*j+v*O+p*J+m*Ct,o[3]=x*P+y*_+E*z+I*W,o[7]=x*C+y*b+E*K+I*ht,o[11]=x*B+y*D+E*F+I*Mt,o[15]=x*j+y*O+E*J+I*Ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],d=t[2],u=t[6],h=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+o*c*u-s*l*u-o*a*h+n*l*h+s*a*f-n*c*f)+v*(+e*c*f-e*l*h+o*r*h-s*r*f+s*l*d-o*c*d)+p*(+e*l*u-e*a*f-o*r*u+n*r*f+o*a*d-n*l*d)+m*(-s*a*d-e*c*u+e*a*h+s*r*u-n*r*h+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],u=t[9],h=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],x=u*p*l-v*h*l+v*c*f-a*p*f-u*c*m+a*h*m,y=g*h*l-d*p*l-g*c*f+r*p*f+d*c*m-r*h*m,E=d*v*l-g*u*l+g*a*f-r*v*f-d*a*m+r*u*m,I=g*u*c-d*v*c-g*a*h+r*v*h+d*a*p-r*u*p,P=e*x+n*y+s*E+o*I;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/P;return t[0]=x*C,t[1]=(v*h*o-u*p*o-v*s*f+n*p*f+u*s*m-n*h*m)*C,t[2]=(a*p*o-v*c*o+v*s*l-n*p*l-a*s*m+n*c*m)*C,t[3]=(u*c*o-a*h*o-u*s*l+n*h*l+a*s*f-n*c*f)*C,t[4]=y*C,t[5]=(d*p*o-g*h*o+g*s*f-e*p*f-d*s*m+e*h*m)*C,t[6]=(g*c*o-r*p*o-g*s*l+e*p*l+r*s*m-e*c*m)*C,t[7]=(r*h*o-d*c*o+d*s*l-e*h*l-r*s*f+e*c*f)*C,t[8]=E*C,t[9]=(g*u*o-d*v*o-g*n*f+e*v*f+d*n*m-e*u*m)*C,t[10]=(r*v*o-g*a*o+g*n*l-e*v*l-r*n*m+e*a*m)*C,t[11]=(d*a*o-r*u*o-d*n*l+e*u*l+r*n*f-e*a*f)*C,t[12]=I*C,t[13]=(d*v*s-g*u*s+g*n*h-e*v*h-d*n*p+e*u*p)*C,t[14]=(g*a*s-r*v*s-g*n*c+e*v*c+r*n*p-e*a*p)*C,t[15]=(r*u*s-d*a*s+d*n*c-e*u*c-r*n*h+e*a*h)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,d=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*r,0,l*c-s*a,d*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,d=r+r,u=a+a,h=o*l,f=o*d,g=o*u,v=r*d,p=r*u,m=a*u,x=c*l,y=c*d,E=c*u,I=n.x,P=n.y,C=n.z;return s[0]=(1-(v+m))*I,s[1]=(f+E)*I,s[2]=(g-y)*I,s[3]=0,s[4]=(f-E)*P,s[5]=(1-(h+m))*P,s[6]=(p+x)*P,s[7]=0,s[8]=(g+y)*C,s[9]=(p-x)*C,s[10]=(1-(h+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=to.set(s[0],s[1],s[2]).length();const r=to.set(s[4],s[5],s[6]).length(),a=to.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],ai.copy(this);const l=1/o,d=1/r,u=1/a;return ai.elements[0]*=l,ai.elements[1]*=l,ai.elements[2]*=l,ai.elements[4]*=d,ai.elements[5]*=d,ai.elements[6]*=d,ai.elements[8]*=u,ai.elements[9]*=u,ai.elements[10]*=u,e.setFromRotationMatrix(ai),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Fi){const c=this.elements,l=2*o/(e-t),d=2*o/(n-s),u=(e+t)/(e-t),h=(n+s)/(n-s);let f,g;if(a===Fi)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===ya)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Fi){const c=this.elements,l=1/(e-t),d=1/(n-s),u=1/(r-o),h=(e+t)*l,f=(n+s)*d;let g,v;if(a===Fi)g=(r+o)*u,v=-2*u;else if(a===ya)g=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const to=new L,ai=new We,W0=new L(0,0,0),X0=new L(1,1,1),$i=new L,Ir=new L,Xn=new L,Vh=new We,Gh=new zi;class yi{constructor(t=0,e=0,n=0,s=yi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],d=s[9],u=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(vn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-vn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(vn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-vn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Vh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Vh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}yi.DEFAULT_ORDER="XYZ";class Af{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let q0=0;const Wh=new L,eo=new zi,Ci=new We,Lr=new L,Yo=new L,Y0=new L,$0=new zi,Xh=new L(1,0,0),qh=new L(0,1,0),Yh=new L(0,0,1),$h={type:"added"},K0={type:"removed"},no={type:"childadded",child:null},pc={type:"childremoved",child:null};class dn extends ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q0++}),this.uuid=xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const t=new L,e=new yi,n=new zi,s=new L(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new ye}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Af,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return eo.setFromAxisAngle(t,e),this.quaternion.multiply(eo),this}rotateOnWorldAxis(t,e){return eo.setFromAxisAngle(t,e),this.quaternion.premultiply(eo),this}rotateX(t){return this.rotateOnAxis(Xh,t)}rotateY(t){return this.rotateOnAxis(qh,t)}rotateZ(t){return this.rotateOnAxis(Yh,t)}translateOnAxis(t,e){return Wh.copy(t).applyQuaternion(this.quaternion),this.position.add(Wh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Xh,t)}translateY(t){return this.translateOnAxis(qh,t)}translateZ(t){return this.translateOnAxis(Yh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lr.copy(t):Lr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Yo,Lr,this.up):Ci.lookAt(Lr,Yo,this.up),this.quaternion.setFromRotationMatrix(Ci),s&&(Ci.extractRotation(s.matrixWorld),eo.setFromRotationMatrix(Ci),this.quaternion.premultiply(eo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent($h),no.child=t,this.dispatchEvent(no),no.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(K0),pc.child=t,this.dispatchEvent(pc),pc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent($h),no.child=t,this.dispatchEvent(no),no.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,t,Y0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yo,$0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),d=r(t.images),u=r(t.shapes),h=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}dn.DEFAULT_UP=new L(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ci=new L,Pi=new L,mc=new L,Ii=new L,io=new L,so=new L,Kh=new L,gc=new L,_c=new L,vc=new L,xc=new Fe,yc=new Fe,Mc=new Fe;class ti{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ci.subVectors(t,e),s.cross(ci);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){ci.subVectors(s,e),Pi.subVectors(n,e),mc.subVectors(t,e);const r=ci.dot(ci),a=ci.dot(Pi),c=ci.dot(mc),l=Pi.dot(Pi),d=Pi.dot(mc),u=r*l-a*a;if(u===0)return o.set(0,0,0),null;const h=1/u,f=(l*c-a*d)*h,g=(r*d-a*c)*h;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,Ii)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Ii.x),c.addScaledVector(r,Ii.y),c.addScaledVector(a,Ii.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return xc.setScalar(0),yc.setScalar(0),Mc.setScalar(0),xc.fromBufferAttribute(t,e),yc.fromBufferAttribute(t,n),Mc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(xc,o.x),r.addScaledVector(yc,o.y),r.addScaledVector(Mc,o.z),r}static isFrontFacing(t,e,n,s){return ci.subVectors(n,e),Pi.subVectors(t,e),ci.cross(Pi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ci.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),ci.cross(Pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ti.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ti.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return ti.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return ti.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ti.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;io.subVectors(s,n),so.subVectors(o,n),gc.subVectors(t,n);const c=io.dot(gc),l=so.dot(gc);if(c<=0&&l<=0)return e.copy(n);_c.subVectors(t,s);const d=io.dot(_c),u=so.dot(_c);if(d>=0&&u<=d)return e.copy(s);const h=c*u-d*l;if(h<=0&&c>=0&&d<=0)return r=c/(c-d),e.copy(n).addScaledVector(io,r);vc.subVectors(t,o);const f=io.dot(vc),g=so.dot(vc);if(g>=0&&f<=g)return e.copy(o);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(so,a);const p=d*g-f*u;if(p<=0&&u-d>=0&&f-g>=0)return Kh.subVectors(o,s),a=(u-d)/(u-d+(f-g)),e.copy(s).addScaledVector(Kh,a);const m=1/(p+v+h);return r=v*m,a=h*m,e.copy(n).addScaledVector(io,r).addScaledVector(so,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Rf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ki={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function wc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ae{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ne.workingColorSpace){if(t=$l(t,1),e=vn(e,0,1),n=vn(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=wc(r,o,t+1/3),this.g=wc(r,o,t),this.b=wc(r,o,t-1/3)}return Ne.toWorkingColorSpace(this,s),this}setStyle(t,e=Se){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){const n=Rf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xo(t.r),this.g=xo(t.g),this.b=xo(t.b),this}copyLinearToSRGB(t){return this.r=rc(t.r),this.g=rc(t.g),this.b=rc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return Ne.fromWorkingColorSpace(Tn.copy(this),t),Math.round(vn(Tn.r*255,0,255))*65536+Math.round(vn(Tn.g*255,0,255))*256+Math.round(vn(Tn.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.fromWorkingColorSpace(Tn.copy(this),e);const n=Tn.r,s=Tn.g,o=Tn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const d=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=d<=.5?u/(r+a):u/(2-r-a),r){case n:c=(s-o)/u+(s<o?6:0);break;case s:c=(o-n)/u+2;break;case o:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=Ne.workingColorSpace){return Ne.fromWorkingColorSpace(Tn.copy(this),e),t.r=Tn.r,t.g=Tn.g,t.b=Tn.b,t}getStyle(t=Se){Ne.fromWorkingColorSpace(Tn.copy(this),t);const e=Tn.r,n=Tn.g,s=Tn.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ki),this.setHSL(Ki.h+t,Ki.s+e,Ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ki),t.getHSL(Dr);const n=or(Ki.h,Dr.h,e),s=or(Ki.s,Dr.s,e),o=or(Ki.l,Dr.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new ae;ae.NAMES=Rf;let Z0=0;class Lo extends ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Z0++}),this.uuid=xi(),this.name="",this.type="Material",this.blending=_o,this.side=fs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yc,this.blendDst=$c,this.blendEquation=Ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=So,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ks,this.stencilZFail=Ks,this.stencilZPass=Ks,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==_o&&(n.blending=this.blending),this.side!==fs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Yc&&(n.blendSrc=this.blendSrc),this.blendDst!==$c&&(n.blendDst=this.blendDst),this.blendEquation!==Ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==So&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ks&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ks&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ks&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ke extends Lo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=lf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const cn=new L,Ur=new Bt;class ni{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ll,this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ur.fromBufferAttribute(this,e),Ur.applyMatrix3(t),this.setXY(e,Ur.x,Ur.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),o=Oe(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ll&&(t.usage=this.usage),t}}class Cf extends ni{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Pf extends ni{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ke extends ni{constructor(t,e,n){super(new Float32Array(t),e,n)}}let J0=0;const jn=new We,Sc=new dn,oo=new L,qn=new _r,$o=new _r,gn=new L;class wn extends ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:J0++}),this.uuid=xi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(bf(t)?Pf:Cf)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ye().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return jn.makeRotationFromQuaternion(t),this.applyMatrix4(jn),this}rotateX(t){return jn.makeRotationX(t),this.applyMatrix4(jn),this}rotateY(t){return jn.makeRotationY(t),this.applyMatrix4(jn),this}rotateZ(t){return jn.makeRotationZ(t),this.applyMatrix4(jn),this}translate(t,e,n){return jn.makeTranslation(t,e,n),this.applyMatrix4(jn),this}scale(t,e,n){return jn.makeScale(t,e,n),this.applyMatrix4(jn),this}lookAt(t){return Sc.lookAt(t),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];e.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new Ke(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _r);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];qn.setFromBufferAttribute(o),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Kl);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];$o.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors(qn.min,$o.min),qn.expandByPoint(gn),gn.addVectors(qn.max,$o.max),qn.expandByPoint(gn)):(qn.expandByPoint($o.min),qn.expandByPoint($o.max))}qn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)gn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(gn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)gn.fromBufferAttribute(a,l),c&&(oo.fromBufferAttribute(t,l),gn.add(oo)),s=Math.max(s,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ni(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let B=0;B<n.count;B++)a[B]=new L,c[B]=new L;const l=new L,d=new L,u=new L,h=new Bt,f=new Bt,g=new Bt,v=new L,p=new L;function m(B,j,_){l.fromBufferAttribute(n,B),d.fromBufferAttribute(n,j),u.fromBufferAttribute(n,_),h.fromBufferAttribute(o,B),f.fromBufferAttribute(o,j),g.fromBufferAttribute(o,_),d.sub(l),u.sub(l),f.sub(h),g.sub(h);const b=1/(f.x*g.y-g.x*f.y);isFinite(b)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(b),p.copy(u).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(b),a[B].add(v),a[j].add(v),a[_].add(v),c[B].add(p),c[j].add(p),c[_].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let B=0,j=x.length;B<j;++B){const _=x[B],b=_.start,D=_.count;for(let O=b,z=b+D;O<z;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const y=new L,E=new L,I=new L,P=new L;function C(B){I.fromBufferAttribute(s,B),P.copy(I);const j=a[B];y.copy(j),y.sub(I.multiplyScalar(I.dot(j))).normalize(),E.crossVectors(P,j);const b=E.dot(c[B])<0?-1:1;r.setXYZW(B,y.x,y.y,y.z,b)}for(let B=0,j=x.length;B<j;++B){const _=x[B],b=_.start,D=_.count;for(let O=b,z=b+D;O<z;O+=3)C(t.getX(O+0)),C(t.getX(O+1)),C(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ni(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new L,o=new L,r=new L,a=new L,c=new L,l=new L,d=new L,u=new L;if(t)for(let h=0,f=t.count;h<f;h+=3){const g=t.getX(h+0),v=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,p),d.subVectors(r,o),u.subVectors(s,o),d.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),a.add(d),c.add(d),l.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),o.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),d.subVectors(r,o),u.subVectors(s,o),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)gn.fromBufferAttribute(t,e),gn.normalize(),t.setXYZ(e,gn.x,gn.y,gn.z)}toNonIndexed(){function t(a,c){const l=a.array,d=a.itemSize,u=a.normalized,h=new l.constructor(c.length*d);let f=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*d;for(let m=0;m<d;m++)h[g++]=l[f++]}return new ni(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new wn,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let d=0,u=l.length;d<u;d++){const h=l[d],f=t(h,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let u=0,h=l.length;u<h;u++){const f=l[u];d.push(f.toJSON(t.data))}d.length>0&&(s[c]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(e))}const o=t.morphAttributes;for(const l in o){const d=[],u=o[l];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,d=r.length;l<d;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Zh=new We,bs=new G0,Nr=new Kl,Jh=new L,Fr=new L,Or=new L,Br=new L,bc=new L,zr=new L,jh=new L,kr=new L;class S extends dn{constructor(t=new wn,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){zr.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const d=a[c],u=o[c];d!==0&&(bc.fromBufferAttribute(u,t),r?zr.addScaledVector(bc,d):zr.addScaledVector(bc.sub(e),d))}e.add(zr)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(o),bs.copy(t.ray).recast(t.near),!(Nr.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Nr,Jh)===null||bs.origin.distanceToSquared(Jh)>(t.far-t.near)**2))&&(Zh.copy(o).invert(),bs.copy(t.ray).applyMatrix4(Zh),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,d=o.attributes.uv1,u=o.attributes.normal,h=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=r[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let E=x,I=y;E<I;E+=3){const P=a.getX(E),C=a.getX(E+1),B=a.getX(E+2);s=Hr(this,m,t,n,l,d,u,P,C,B),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=a.getX(p),y=a.getX(p+1),E=a.getX(p+2);s=Hr(this,r,t,n,l,d,u,x,y,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=r[p.materialIndex],x=Math.max(p.start,f.start),y=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let E=x,I=y;E<I;E+=3){const P=E,C=E+1,B=E+2;s=Hr(this,m,t,n,l,d,u,P,C,B),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=p,y=p+1,E=p+2;s=Hr(this,r,t,n,l,d,u,x,y,E),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function j0(i,t,e,n,s,o,r,a){let c;if(t.side===On?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===fs,a),c===null)return null;kr.copy(a),kr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(kr);return l<e.near||l>e.far?null:{distance:l,point:kr.clone(),object:i}}function Hr(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Fr),i.getVertexPosition(c,Or),i.getVertexPosition(l,Br);const d=j0(i,t,e,n,Fr,Or,Br,jh);if(d){const u=new L;ti.getBarycoord(jh,Fr,Or,Br,u),s&&(d.uv=ti.getInterpolatedAttribute(s,a,c,l,u,new Bt)),o&&(d.uv1=ti.getInterpolatedAttribute(o,a,c,l,u,new Bt)),r&&(d.normal=ti.getInterpolatedAttribute(r,a,c,l,u,new L),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new L,materialIndex:0};ti.getNormal(Fr,Or,Br,h.normal),d.face=h,d.barycoord=u}return d}class ot extends wn{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],d=[],u=[];let h=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(u,2));function g(v,p,m,x,y,E,I,P,C,B,j){const _=E/C,b=I/B,D=E/2,O=I/2,z=P/2,K=C+1,F=B+1;let J=0,W=0;const ht=new L;for(let Mt=0;Mt<F;Mt++){const Ct=Mt*b-O;for(let Kt=0;Kt<K;Kt++){const te=Kt*_-D;ht[v]=te*x,ht[p]=Ct*y,ht[m]=z,l.push(ht.x,ht.y,ht.z),ht[v]=0,ht[p]=0,ht[m]=P>0?1:-1,d.push(ht.x,ht.y,ht.z),u.push(Kt/C),u.push(1-Mt/B),J+=1}}for(let Mt=0;Mt<B;Mt++)for(let Ct=0;Ct<C;Ct++){const Kt=h+Ct+K*Mt,te=h+Ct+K*(Mt+1),tt=h+(Ct+1)+K*(Mt+1),vt=h+(Ct+1)+K*Mt;c.push(Kt,te,vt),c.push(te,tt,vt),W+=6}a.addGroup(f,W,j),f+=W,h+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ot(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Co(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Nn(i){const t={};for(let e=0;e<i.length;e++){const n=Co(i[e]);for(const s in n)t[s]=n[s]}return t}function Q0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function If(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}const Lf={clone:Co,merge:Nn};var tm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Mi extends Lo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tm,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Co(t.uniforms),this.uniformsGroups=Q0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Df extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Zi=new L,Qh=new Bt,tu=new Bt;class Fn extends Df{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ro*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ro*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z),Zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zi.x,Zi.y).multiplyScalar(-t/Zi.z)}getViewSize(t,e){return this.getViewBounds(t,Qh,tu),e.subVectors(tu,Qh)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(sr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ro=-90,ao=1;class nm extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Fn(ro,ao,t,e);s.layers=this.layers,this.add(s);const o=new Fn(ro,ao,t,e);o.layers=this.layers,this.add(o);const r=new Fn(ro,ao,t,e);r.layers=this.layers,this.add(r);const a=new Fn(ro,ao,t,e);a.layers=this.layers,this.add(a);const c=new Fn(ro,ao,t,e);c.layers=this.layers,this.add(c);const l=new Fn(ro,ao,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,d]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(u,h,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Uf extends Cn{constructor(t,e,n,s,o,r,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:bo,super(t,e,n,s,o,r,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class im extends ps{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Uf(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:hi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ot(5,5,5),o=new Mi({name:"CubemapFromEquirect",uniforms:Co(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:On,blending:ls});o.uniforms.tEquirect.value=e;const r=new S(s,o),a=e.minFilter;return e.minFilter===Ns&&(e.minFilter=hi),new nm(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const Ec=new L,sm=new L,om=new ye;class rs{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ec.subVectors(n,e).cross(sm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ec),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||om.getNormalMatrix(t),s=this.coplanarPoint(Ec).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Es=new Kl,Vr=new L;class Zl{constructor(t=new rs,e=new rs,n=new rs,s=new rs,o=new rs,r=new rs){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Fi){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],d=s[5],u=s[6],h=s[7],f=s[8],g=s[9],v=s[10],p=s[11],m=s[12],x=s[13],y=s[14],E=s[15];if(n[0].setComponents(c-o,h-l,p-f,E-m).normalize(),n[1].setComponents(c+o,h+l,p+f,E+m).normalize(),n[2].setComponents(c+r,h+d,p+g,E+x).normalize(),n[3].setComponents(c-r,h-d,p-g,E-x).normalize(),n[4].setComponents(c-a,h-u,p-v,E-y).normalize(),e===Fi)n[5].setComponents(c+a,h+u,p+v,E+y).normalize();else if(e===ya)n[5].setComponents(a,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){return Es.center.set(0,0,0),Es.radius=.7071067811865476,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Vr.x=s.normal.x>0?t.max.x:t.min.x,Vr.y=s.normal.y>0?t.max.y:t.min.y,Vr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Nf(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function rm(i){const t=new WeakMap;function e(a,c){const l=a.array,d=a.usage,u=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const d=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,d);else{u.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<u.length;f++){const g=u[h],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,u[h]=v)}u.length=h+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class Ue extends wn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,u=t/a,h=e/c,f=[],g=[],v=[],p=[];for(let m=0;m<d;m++){const x=m*h-r;for(let y=0;y<l;y++){const E=y*u-o;g.push(E,-x,0),v.push(0,0,1),p.push(y/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){const y=x+l*m,E=x+l*(m+1),I=x+1+l*(m+1),P=x+1+l*m;f.push(y,E,P),f.push(E,I,P)}this.setIndex(f),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.width,t.height,t.widthSegments,t.heightSegments)}}var am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cm=`#ifdef USE_ALPHAHASH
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
#endif`,lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,fm=`#ifdef USE_AOMAP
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
#endif`,pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mm=`#ifdef USE_BATCHING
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
#endif`,gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_m=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ym=`#ifdef USE_IRIDESCENCE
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
#endif`,Mm=`#ifdef USE_BUMPMAP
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Am=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Rm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Pm=`#define PI 3.141592653589793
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
} // validated`,Im=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Lm=`vec3 transformedNormal = objectNormal;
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
#endif`,Dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Fm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Om="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bm=`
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
}`,zm=`#ifdef USE_ENVMAP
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
#endif`,km=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,qm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ym=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$m=`#ifdef USE_GRADIENTMAP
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
}`,Km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jm=`uniform bool receiveShadow;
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
#endif`,Qm=`#ifdef USE_ENVMAP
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
#endif`,tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sg=`PhysicalMaterial material;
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
#endif`,og=`struct PhysicalMaterial {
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
}`,rg=`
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gg=`#if defined( USE_POINTS_UV )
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
#endif`,_g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wg=`#ifdef USE_MORPHTARGETS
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
#endif`,Sg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Eg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cg=`#ifdef USE_NORMALMAP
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
#endif`,Pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xg=`float getShadowMask() {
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
}`,qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yg=`#ifdef USE_SKINNING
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
#endif`,$g=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kg=`#ifdef USE_SKINNING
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
#endif`,Zg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t_=`#ifdef USE_TRANSMISSION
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
#endif`,e_=`#ifdef USE_TRANSMISSION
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
#endif`,n_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const r_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a_=`uniform sampler2D t2D;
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,d_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,u_=`#include <common>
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
}`,f_=`#if DEPTH_PACKING == 3200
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
}`,p_=`#define DISTANCE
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
}`,m_=`#define DISTANCE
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
}`,g_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,__=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v_=`uniform float scale;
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
}`,x_=`uniform vec3 diffuse;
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
}`,y_=`#include <common>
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
}`,M_=`uniform vec3 diffuse;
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
}`,w_=`#define LAMBERT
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
}`,S_=`#define LAMBERT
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
}`,b_=`#define MATCAP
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
}`,E_=`#define MATCAP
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
}`,T_=`#define NORMAL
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
}`,A_=`#define NORMAL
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
}`,R_=`#define PHONG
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
}`,C_=`#define PHONG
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
}`,P_=`#define STANDARD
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
}`,I_=`#define STANDARD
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
}`,L_=`#define TOON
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
}`,D_=`#define TOON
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
}`,U_=`uniform float size;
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
}`,N_=`uniform vec3 diffuse;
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
}`,F_=`#include <common>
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
}`,O_=`uniform vec3 color;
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
}`,B_=`uniform float rotation;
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
}`,z_=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:am,alphahash_pars_fragment:cm,alphamap_fragment:lm,alphamap_pars_fragment:dm,alphatest_fragment:hm,alphatest_pars_fragment:um,aomap_fragment:fm,aomap_pars_fragment:pm,batching_pars_vertex:mm,batching_vertex:gm,begin_vertex:_m,beginnormal_vertex:vm,bsdfs:xm,iridescence_fragment:ym,bumpmap_pars_fragment:Mm,clipping_planes_fragment:wm,clipping_planes_pars_fragment:Sm,clipping_planes_pars_vertex:bm,clipping_planes_vertex:Em,color_fragment:Tm,color_pars_fragment:Am,color_pars_vertex:Rm,color_vertex:Cm,common:Pm,cube_uv_reflection_fragment:Im,defaultnormal_vertex:Lm,displacementmap_pars_vertex:Dm,displacementmap_vertex:Um,emissivemap_fragment:Nm,emissivemap_pars_fragment:Fm,colorspace_fragment:Om,colorspace_pars_fragment:Bm,envmap_fragment:zm,envmap_common_pars_fragment:km,envmap_pars_fragment:Hm,envmap_pars_vertex:Vm,envmap_physical_pars_fragment:Qm,envmap_vertex:Gm,fog_vertex:Wm,fog_pars_vertex:Xm,fog_fragment:qm,fog_pars_fragment:Ym,gradientmap_pars_fragment:$m,lightmap_pars_fragment:Km,lights_lambert_fragment:Zm,lights_lambert_pars_fragment:Jm,lights_pars_begin:jm,lights_toon_fragment:tg,lights_toon_pars_fragment:eg,lights_phong_fragment:ng,lights_phong_pars_fragment:ig,lights_physical_fragment:sg,lights_physical_pars_fragment:og,lights_fragment_begin:rg,lights_fragment_maps:ag,lights_fragment_end:cg,logdepthbuf_fragment:lg,logdepthbuf_pars_fragment:dg,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:ug,map_fragment:fg,map_pars_fragment:pg,map_particle_fragment:mg,map_particle_pars_fragment:gg,metalnessmap_fragment:_g,metalnessmap_pars_fragment:vg,morphinstance_vertex:xg,morphcolor_vertex:yg,morphnormal_vertex:Mg,morphtarget_pars_vertex:wg,morphtarget_vertex:Sg,normal_fragment_begin:bg,normal_fragment_maps:Eg,normal_pars_fragment:Tg,normal_pars_vertex:Ag,normal_vertex:Rg,normalmap_pars_fragment:Cg,clearcoat_normal_fragment_begin:Pg,clearcoat_normal_fragment_maps:Ig,clearcoat_pars_fragment:Lg,iridescence_pars_fragment:Dg,opaque_fragment:Ug,packing:Ng,premultiplied_alpha_fragment:Fg,project_vertex:Og,dithering_fragment:Bg,dithering_pars_fragment:zg,roughnessmap_fragment:kg,roughnessmap_pars_fragment:Hg,shadowmap_pars_fragment:Vg,shadowmap_pars_vertex:Gg,shadowmap_vertex:Wg,shadowmask_pars_fragment:Xg,skinbase_vertex:qg,skinning_pars_vertex:Yg,skinning_vertex:$g,skinnormal_vertex:Kg,specularmap_fragment:Zg,specularmap_pars_fragment:Jg,tonemapping_fragment:jg,tonemapping_pars_fragment:Qg,transmission_fragment:t_,transmission_pars_fragment:e_,uv_pars_fragment:n_,uv_pars_vertex:i_,uv_vertex:s_,worldpos_vertex:o_,background_vert:r_,background_frag:a_,backgroundCube_vert:c_,backgroundCube_frag:l_,cube_vert:d_,cube_frag:h_,depth_vert:u_,depth_frag:f_,distanceRGBA_vert:p_,distanceRGBA_frag:m_,equirect_vert:g_,equirect_frag:__,linedashed_vert:v_,linedashed_frag:x_,meshbasic_vert:y_,meshbasic_frag:M_,meshlambert_vert:w_,meshlambert_frag:S_,meshmatcap_vert:b_,meshmatcap_frag:E_,meshnormal_vert:T_,meshnormal_frag:A_,meshphong_vert:R_,meshphong_frag:C_,meshphysical_vert:P_,meshphysical_frag:I_,meshtoon_vert:L_,meshtoon_frag:D_,points_vert:U_,points_frag:N_,shadow_vert:F_,shadow_frag:O_,sprite_vert:B_,sprite_frag:z_},Ut={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},gi={basic:{uniforms:Nn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Nn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ae(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Nn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Nn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Nn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ae(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Nn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Nn([Ut.points,Ut.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Nn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Nn([Ut.common,Ut.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Nn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Nn([Ut.sprite,Ut.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Nn([Ut.common,Ut.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Nn([Ut.lights,Ut.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};gi.physical={uniforms:Nn([gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const Gr={r:0,b:0,g:0},Ts=new yi,k_=new We;function H_(i,t,e,n,s,o,r){const a=new ae(0);let c=o===!0?0:1,l,d,u=null,h=0,f=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1;const E=g(x);E===null?m(a,c):E&&E.isColor&&(m(E,1),y=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,r):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(x,y){const E=g(y);E&&(E.isCubeTexture||E.mapping===Aa)?(d===void 0&&(d=new S(new ot(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:Co(gi.backgroundCube.uniforms),vertexShader:gi.backgroundCube.vertexShader,fragmentShader:gi.backgroundCube.fragmentShader,side:On,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(I,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Ts.copy(y.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),d.material.uniforms.envMap.value=E,d.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(k_.makeRotationFromEuler(Ts)),d.material.toneMapped=Ne.getTransfer(E.colorSpace)!==Je,(u!==E||h!==E.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,u=E,h=E.version,f=i.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new S(new Ue(2,2),new Mi({name:"BackgroundMaterial",uniforms:Co(gi.background.uniforms),vertexShader:gi.background.vertexShader,fragmentShader:gi.background.fragmentShader,side:fs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ne.getTransfer(E.colorSpace)!==Je,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(u!==E||h!==E.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=E,h=E.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,y){x.getRGB(Gr,If(i)),n.buffers.color.setClear(Gr.r,Gr.g,Gr.b,y,r)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),c=y,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:v,addToRenderList:p}}function V_(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let o=s,r=!1;function a(_,b,D,O,z){let K=!1;const F=u(O,D,b);o!==F&&(o=F,l(o.object)),K=f(_,O,D,z),K&&g(_,O,D,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(K||r)&&(r=!1,E(_,b,D,O),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function u(_,b,D){const O=D.wireframe===!0;let z=n[_.id];z===void 0&&(z={},n[_.id]=z);let K=z[b.id];K===void 0&&(K={},z[b.id]=K);let F=K[O];return F===void 0&&(F=h(c()),K[O]=F),F}function h(_){const b=[],D=[],O=[];for(let z=0;z<e;z++)b[z]=0,D[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:D,attributeDivisors:O,object:_,attributes:{},index:null}}function f(_,b,D,O){const z=o.attributes,K=b.attributes;let F=0;const J=D.getAttributes();for(const W in J)if(J[W].location>=0){const Mt=z[W];let Ct=K[W];if(Ct===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(Ct=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(Ct=_.instanceColor)),Mt===void 0||Mt.attribute!==Ct||Ct&&Mt.data!==Ct.data)return!0;F++}return o.attributesNum!==F||o.index!==O}function g(_,b,D,O){const z={},K=b.attributes;let F=0;const J=D.getAttributes();for(const W in J)if(J[W].location>=0){let Mt=K[W];Mt===void 0&&(W==="instanceMatrix"&&_.instanceMatrix&&(Mt=_.instanceMatrix),W==="instanceColor"&&_.instanceColor&&(Mt=_.instanceColor));const Ct={};Ct.attribute=Mt,Mt&&Mt.data&&(Ct.data=Mt.data),z[W]=Ct,F++}o.attributes=z,o.attributesNum=F,o.index=O}function v(){const _=o.newAttributes;for(let b=0,D=_.length;b<D;b++)_[b]=0}function p(_){m(_,0)}function m(_,b){const D=o.newAttributes,O=o.enabledAttributes,z=o.attributeDivisors;D[_]=1,O[_]===0&&(i.enableVertexAttribArray(_),O[_]=1),z[_]!==b&&(i.vertexAttribDivisor(_,b),z[_]=b)}function x(){const _=o.newAttributes,b=o.enabledAttributes;for(let D=0,O=b.length;D<O;D++)b[D]!==_[D]&&(i.disableVertexAttribArray(D),b[D]=0)}function y(_,b,D,O,z,K,F){F===!0?i.vertexAttribIPointer(_,b,D,z,K):i.vertexAttribPointer(_,b,D,O,z,K)}function E(_,b,D,O){v();const z=O.attributes,K=D.getAttributes(),F=b.defaultAttributeValues;for(const J in K){const W=K[J];if(W.location>=0){let ht=z[J];if(ht===void 0&&(J==="instanceMatrix"&&_.instanceMatrix&&(ht=_.instanceMatrix),J==="instanceColor"&&_.instanceColor&&(ht=_.instanceColor)),ht!==void 0){const Mt=ht.normalized,Ct=ht.itemSize,Kt=t.get(ht);if(Kt===void 0)continue;const te=Kt.buffer,tt=Kt.type,vt=Kt.bytesPerElement,It=tt===i.INT||tt===i.UNSIGNED_INT||ht.gpuType===kl;if(ht.isInterleavedBufferAttribute){const Nt=ht.data,oe=Nt.stride,$t=ht.offset;if(Nt.isInstancedInterleavedBuffer){for(let fe=0;fe<W.locationSize;fe++)m(W.location+fe,Nt.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Nt.meshPerAttribute*Nt.count)}else for(let fe=0;fe<W.locationSize;fe++)p(W.location+fe);i.bindBuffer(i.ARRAY_BUFFER,te);for(let fe=0;fe<W.locationSize;fe++)y(W.location+fe,Ct/W.locationSize,tt,Mt,oe*vt,($t+Ct/W.locationSize*fe)*vt,It)}else{if(ht.isInstancedBufferAttribute){for(let Nt=0;Nt<W.locationSize;Nt++)m(W.location+Nt,ht.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Nt=0;Nt<W.locationSize;Nt++)p(W.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Nt=0;Nt<W.locationSize;Nt++)y(W.location+Nt,Ct/W.locationSize,tt,Mt,Ct*vt,Ct/W.locationSize*Nt*vt,It)}}else if(F!==void 0){const Mt=F[J];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv(W.location,Mt);break;case 3:i.vertexAttrib3fv(W.location,Mt);break;case 4:i.vertexAttrib4fv(W.location,Mt);break;default:i.vertexAttrib1fv(W.location,Mt)}}}}x()}function I(){B();for(const _ in n){const b=n[_];for(const D in b){const O=b[D];for(const z in O)d(O[z].object),delete O[z];delete b[D]}delete n[_]}}function P(_){if(n[_.id]===void 0)return;const b=n[_.id];for(const D in b){const O=b[D];for(const z in O)d(O[z].object),delete O[z];delete b[D]}delete n[_.id]}function C(_){for(const b in n){const D=n[b];if(D[_.id]===void 0)continue;const O=D[_.id];for(const z in O)d(O[z].object),delete O[z];delete D[_.id]}}function B(){j(),r=!0,o!==s&&(o=s,l(o.object))}function j(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:j,dispose:I,releaseStatesOfGeometry:P,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function G_(i,t,e){let n;function s(l){n=l}function o(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function r(l,d,u){u!==0&&(i.drawArraysInstanced(n,l,d,u),e.update(d,n,u))}function a(l,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,u);let f=0;for(let g=0;g<u;g++)f+=d[g];e.update(f,n,1)}function c(l,d,u,h){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],d[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,h,0,u);let g=0;for(let v=0;v<u;v++)g+=d[v];for(let v=0;v<h.length;v++)e.update(g,n,h[v])}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function W_(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(C){return!(C!==fi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const B=C===Io&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Hi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ni&&!B)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const u=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(h===!0){const C=t.get("EXT_clip_control");C.clipControlEXT(C.LOWER_LEFT_EXT,C.ZERO_TO_ONE_EXT)}const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:E,vertexTextures:I,maxSamples:P}}function X_(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new rs,a=new ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const f=u.length!==0||h||n!==0||s;return s=h,n=u.length,f},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,h){e=d(u,h,0)},this.setState=function(u,h,f){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||o&&!p)o?d(null):l();else{const x=o?0:n,y=x*4;let E=m.clippingState||null;c.value=E,E=d(g,h,y,f);for(let I=0;I!==y;++I)E[I]=e[I];m.clippingState=E,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,h,f,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const m=f+v*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let y=0,E=f;y!==v;++y,E+=4)r.copy(u[y]).applyMatrix4(x,a),r.normal.toArray(p,E),p[E+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function q_(i){let t=new WeakMap;function e(r,a){return a===nl?r.mapping=bo:a===il&&(r.mapping=Eo),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===nl||a===il)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new im(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class Ff extends Df{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const go=4,eu=[.125,.215,.35,.446,.526,.582],Us=20,Tc=new Ff,nu=new ae;let Ac=null,Rc=0,Cc=0,Pc=!1;const Is=(1+Math.sqrt(5))/2,co=1/Is,iu=[new L(-Is,co,0),new L(Is,co,0),new L(-co,0,Is),new L(co,0,Is),new L(0,Is,-co),new L(0,Is,co),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class su{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ac=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=au(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ru(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ac,Rc,Cc),this._renderer.xr.enabled=Pc,t.scissorTest=!1,Wr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bo||t.mapping===Eo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ac=this._renderer.getRenderTarget(),Rc=this._renderer.getActiveCubeFace(),Cc=this._renderer.getActiveMipmapLevel(),Pc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:hi,minFilter:hi,generateMipmaps:!1,type:Io,format:fi,colorSpace:gs,depthBuffer:!1},s=ou(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ou(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Y_(o)),this._blurMaterial=$_(o,t,e)}return s}_compileMaterial(t){const e=new S(this._lodPlanes[0],t);this._renderer.compile(e,Tc)}_sceneToCubeUV(t,e,n,s){const a=new Fn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,h=d.toneMapping;d.getClearColor(nu),d.toneMapping=ds,d.autoClear=!1;const f=new ke({name:"PMREM.Background",side:On,depthWrite:!1,depthTest:!1}),g=new S(new ot,f);let v=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,v=!0):(f.color.copy(nu),v=!0);for(let m=0;m<6;m++){const x=m%3;x===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):x===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const y=this._cubeSize;Wr(s,x*y,m>2?y:0,y,y),d.setRenderTarget(s),v&&d.render(g,a),d.render(t,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=h,d.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===bo||t.mapping===Eo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=au()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ru());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new S(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Wr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Tc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=iu[(s-o-1)%iu.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new S(this._lodPlanes[s],l),h=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Us-1),v=o/g,p=isFinite(o)?1+Math.floor(d*v):Us;p>Us&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Us}`);const m=[];let x=0;for(let C=0;C<Us;++C){const B=C/v,j=Math.exp(-B*B/2);m.push(j),C===0?x+=j:C<p&&(x+=2*j)}for(let C=0;C<m.length;C++)m[C]=m[C]/x;h.envMap.value=t.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=r==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:y}=this;h.dTheta.value=g,h.mipInt.value=y-n;const E=this._sizeLods[s],I=3*E*(s>y-go?s-y+go:0),P=4*(this._cubeSize-E);Wr(e,I,P,3*E,2*E),c.setRenderTarget(e),c.render(u,Tc)}}function Y_(i){const t=[],e=[],n=[];let s=i;const o=i-go+1+eu.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-go?c=eu[r-i+go-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),d=-l,u=1+l,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,g=6,v=3,p=2,m=1,x=new Float32Array(v*g*f),y=new Float32Array(p*g*f),E=new Float32Array(m*g*f);for(let P=0;P<f;P++){const C=P%3*2/3-1,B=P>2?0:-1,j=[C,B,0,C+2/3,B,0,C+2/3,B+1,0,C,B,0,C+2/3,B+1,0,C,B+1,0];x.set(j,v*g*P),y.set(h,p*g*P);const _=[P,P,P,P,P,P];E.set(_,m*g*P)}const I=new wn;I.setAttribute("position",new ni(x,v)),I.setAttribute("uv",new ni(y,p)),I.setAttribute("faceIndex",new ni(E,m)),t.push(I),s>go&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ou(i,t,e){const n=new ps(i,t,e);return n.texture.mapping=Aa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Wr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function $_(i,t,e){const n=new Float32Array(Us),s=new L(0,1,0);return new Mi({name:"SphericalGaussianBlur",defines:{n:Us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function ru(){return new Mi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jl(),fragmentShader:`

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
		`,blending:ls,depthTest:!1,depthWrite:!1})}function au(){return new Mi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function Jl(){return`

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
	`}function K_(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===nl||c===il,d=c===bo||c===Eo;if(l||d){let u=t.get(a);const h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new su(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new su(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Z_(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ca("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function J_(i,t,e,n){const s={},o=new WeakMap;function r(u){const h=u.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);for(const g in h.morphAttributes){const v=h.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)t.remove(v[p])}h.removeEventListener("dispose",r),delete s[h.id];const f=o.get(h);f&&(t.remove(f),o.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return s[h.id]===!0||(h.addEventListener("dispose",r),s[h.id]=!0,e.memory.geometries++),h}function c(u){const h=u.attributes;for(const g in h)t.update(h[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const v=f[g];for(let p=0,m=v.length;p<m;p++)t.update(v[p],i.ARRAY_BUFFER)}}function l(u){const h=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let y=0,E=x.length;y<E;y+=3){const I=x[y+0],P=x[y+1],C=x[y+2];h.push(I,P,P,C,C,I)}}else if(g!==void 0){const x=g.array;v=g.version;for(let y=0,E=x.length/3-1;y<E;y+=3){const I=y+0,P=y+1,C=y+2;h.push(I,P,P,C,C,I)}}else return;const p=new(bf(h)?Pf:Cf)(h,1);p.version=v;const m=o.get(u);m&&t.remove(m),o.set(u,p)}function d(u){const h=o.get(u);if(h){const f=u.index;f!==null&&h.version<f.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:d}}function j_(i,t,e){let n;function s(h){n=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function c(h,f){i.drawElements(n,f,o,h*r),e.update(f,n,1)}function l(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,o,h*r,g),e.update(f,n,g))}function d(h,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,h,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function u(h,f,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<h.length;m++)l(h[m]/r,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,h,0,v,0,g);let m=0;for(let x=0;x<g;x++)m+=f[x];for(let x=0;x<v.length;x++)e.update(m,n,v[x])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function Q_(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function t1(i,t,e){const n=new WeakMap,s=new Fe;function o(r,a,c){const l=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(a);if(h===void 0||h.count!==u){let j=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",j)};h!==void 0&&h.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let E=a.attributes.position.count*y,I=1;E>t.maxTextureSize&&(I=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const P=new Float32Array(E*I*4*u),C=new Tf(P,E,I,u);C.type=Ni,C.needsUpdate=!0;const B=y*4;for(let _=0;_<u;_++){const b=p[_],D=m[_],O=x[_],z=E*I*4*_;for(let K=0;K<b.count;K++){const F=K*B;f===!0&&(s.fromBufferAttribute(b,K),P[z+F+0]=s.x,P[z+F+1]=s.y,P[z+F+2]=s.z,P[z+F+3]=0),g===!0&&(s.fromBufferAttribute(D,K),P[z+F+4]=s.x,P[z+F+5]=s.y,P[z+F+6]=s.z,P[z+F+7]=0),v===!0&&(s.fromBufferAttribute(O,K),P[z+F+8]=s.x,P[z+F+9]=s.y,P[z+F+10]=s.z,P[z+F+11]=O.itemSize===4?s.w:1)}}h={count:u,texture:C,size:new Bt(E,I)},n.set(a,h),a.addEventListener("dispose",j)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:o}}function e1(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,d=c.geometry,u=t.get(c,d);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return u}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class Of extends Cn{constructor(t,e,n,s,o,r,a,c,l,d=vo){if(d!==vo&&d!==Ao)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===vo&&(n=Os),n===void 0&&d===Ao&&(n=To),super(null,s,o,r,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ei,this.minFilter=c!==void 0?c:ei,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Bf=new Cn,cu=new Of(1,1),zf=new Tf,kf=new H0,Hf=new Uf,lu=[],du=[],hu=new Float32Array(16),uu=new Float32Array(9),fu=new Float32Array(4);function Do(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=lu[s];if(o===void 0&&(o=new Float32Array(s),lu[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function pn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function mn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ca(i,t){let e=du[t];e===void 0&&(e=new Int32Array(t),du[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function n1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function i1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2fv(this.addr,t),mn(e,t)}}function s1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pn(e,t))return;i.uniform3fv(this.addr,t),mn(e,t)}}function o1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4fv(this.addr,t),mn(e,t)}}function r1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;fu.set(n),i.uniformMatrix2fv(this.addr,!1,fu),mn(e,n)}}function a1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;uu.set(n),i.uniformMatrix3fv(this.addr,!1,uu),mn(e,n)}}function c1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(pn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),mn(e,t)}else{if(pn(e,n))return;hu.set(n),i.uniformMatrix4fv(this.addr,!1,hu),mn(e,n)}}function l1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function d1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2iv(this.addr,t),mn(e,t)}}function h1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3iv(this.addr,t),mn(e,t)}}function u1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4iv(this.addr,t),mn(e,t)}}function f1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function p1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pn(e,t))return;i.uniform2uiv(this.addr,t),mn(e,t)}}function m1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pn(e,t))return;i.uniform3uiv(this.addr,t),mn(e,t)}}function g1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pn(e,t))return;i.uniform4uiv(this.addr,t),mn(e,t)}}function _1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(cu.compareFunction=Sf,o=cu):o=Bf,e.setTexture2D(t||o,s)}function v1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||kf,s)}function x1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Hf,s)}function y1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zf,s)}function M1(i){switch(i){case 5126:return n1;case 35664:return i1;case 35665:return s1;case 35666:return o1;case 35674:return r1;case 35675:return a1;case 35676:return c1;case 5124:case 35670:return l1;case 35667:case 35671:return d1;case 35668:case 35672:return h1;case 35669:case 35673:return u1;case 5125:return f1;case 36294:return p1;case 36295:return m1;case 36296:return g1;case 35678:case 36198:case 36298:case 36306:case 35682:return _1;case 35679:case 36299:case 36307:return v1;case 35680:case 36300:case 36308:case 36293:return x1;case 36289:case 36303:case 36311:case 36292:return y1}}function w1(i,t){i.uniform1fv(this.addr,t)}function S1(i,t){const e=Do(t,this.size,2);i.uniform2fv(this.addr,e)}function b1(i,t){const e=Do(t,this.size,3);i.uniform3fv(this.addr,e)}function E1(i,t){const e=Do(t,this.size,4);i.uniform4fv(this.addr,e)}function T1(i,t){const e=Do(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function A1(i,t){const e=Do(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function R1(i,t){const e=Do(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function C1(i,t){i.uniform1iv(this.addr,t)}function P1(i,t){i.uniform2iv(this.addr,t)}function I1(i,t){i.uniform3iv(this.addr,t)}function L1(i,t){i.uniform4iv(this.addr,t)}function D1(i,t){i.uniform1uiv(this.addr,t)}function U1(i,t){i.uniform2uiv(this.addr,t)}function N1(i,t){i.uniform3uiv(this.addr,t)}function F1(i,t){i.uniform4uiv(this.addr,t)}function O1(i,t,e){const n=this.cache,s=t.length,o=Ca(e,s);pn(n,o)||(i.uniform1iv(this.addr,o),mn(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Bf,o[r])}function B1(i,t,e){const n=this.cache,s=t.length,o=Ca(e,s);pn(n,o)||(i.uniform1iv(this.addr,o),mn(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||kf,o[r])}function z1(i,t,e){const n=this.cache,s=t.length,o=Ca(e,s);pn(n,o)||(i.uniform1iv(this.addr,o),mn(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||Hf,o[r])}function k1(i,t,e){const n=this.cache,s=t.length,o=Ca(e,s);pn(n,o)||(i.uniform1iv(this.addr,o),mn(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||zf,o[r])}function H1(i){switch(i){case 5126:return w1;case 35664:return S1;case 35665:return b1;case 35666:return E1;case 35674:return T1;case 35675:return A1;case 35676:return R1;case 5124:case 35670:return C1;case 35667:case 35671:return P1;case 35668:case 35672:return I1;case 35669:case 35673:return L1;case 5125:return D1;case 36294:return U1;case 36295:return N1;case 36296:return F1;case 35678:case 36198:case 36298:case 36306:case 35682:return O1;case 35679:case 36299:case 36307:return B1;case 35680:case 36300:case 36308:case 36293:return z1;case 36289:case 36303:case 36311:case 36292:return k1}}class V1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=M1(e.type)}}class G1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=H1(e.type)}}class W1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Ic=/(\w+)(\])?(\[|\.)?/g;function pu(i,t){i.seq.push(t),i.map[t.id]=t}function X1(i,t,e){const n=i.name,s=n.length;for(Ic.lastIndex=0;;){const o=Ic.exec(n),r=Ic.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){pu(e,l===void 0?new V1(a,i,t):new G1(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new W1(a),pu(e,u)),e=u}}}class la{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);X1(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function mu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const q1=37297;let Y1=0;function $1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}function K1(i){const t=Ne.getPrimaries(Ne.workingColorSpace),e=Ne.getPrimaries(i);let n;switch(t===e?n="":t===xa&&e===va?n="LinearDisplayP3ToLinearSRGB":t===va&&e===xa&&(n="LinearSRGBToLinearDisplayP3"),i){case gs:case Ra:return[n,"LinearTransferOETF"];case Se:case Yl:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function gu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+$1(i.getShaderSource(t),r)}else return s}function Z1(i,t){const e=K1(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function J1(i,t){let e;switch(t){case Kp:e="Linear";break;case Zp:e="Reinhard";break;case Jp:e="Cineon";break;case df:e="ACESFilmic";break;case Qp:e="AgX";break;case t0:e="Neutral";break;case jp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Xr=new L;function j1(){Ne.getLuminanceCoefficients(Xr);const i=Xr.x.toFixed(4),t=Xr.y.toFixed(4),e=Xr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Q1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nr).join(`
`)}function tv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ev(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function nr(i){return i!==""}function _u(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const nv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dl(i){return i.replace(nv,sv)}const iv=new Map;function sv(i,t){let e=xe[t];if(e===void 0){const n=iv.get(t);if(n!==void 0)e=xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Dl(e)}const ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xu(i){return i.replace(ov,rv)}function rv(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function yu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function av(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===af?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===cf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ui&&(t="SHADOWMAP_TYPE_VSM"),t}function cv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case bo:case Eo:t="ENVMAP_TYPE_CUBE";break;case Aa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Eo:t="ENVMAP_MODE_REFRACTION";break}return t}function dv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lf:t="ENVMAP_BLENDING_MULTIPLY";break;case Yp:t="ENVMAP_BLENDING_MIX";break;case $p:t="ENVMAP_BLENDING_ADD";break}return t}function hv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function uv(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=av(e),l=cv(e),d=lv(e),u=dv(e),h=hv(e),f=Q1(e),g=tv(o),v=s.createProgram();let p,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(nr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(nr).join(`
`),m.length>0&&(m+=`
`)):(p=[yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nr).join(`
`),m=[yu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ds?"#define TONE_MAPPING":"",e.toneMapping!==ds?xe.tonemapping_pars_fragment:"",e.toneMapping!==ds?J1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,Z1("linearToOutputTexel",e.outputColorSpace),j1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(nr).join(`
`)),r=Dl(r),r=_u(r,e),r=vu(r,e),a=Dl(a),a=_u(a,e),a=vu(a,e),r=xu(r),a=xu(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const y=x+p+r,E=x+m+a,I=mu(s,s.VERTEX_SHADER,y),P=mu(s,s.FRAGMENT_SHADER,E);s.attachShader(v,I),s.attachShader(v,P),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(b){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(I).trim(),z=s.getShaderInfoLog(P).trim();let K=!0,F=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(K=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,I,P);else{const J=gu(s,I,"vertex"),W=gu(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+D+`
`+J+`
`+W)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(O===""||z==="")&&(F=!1);F&&(b.diagnostics={runnable:K,programLog:D,vertexShader:{log:O,prefix:p},fragmentShader:{log:z,prefix:m}})}s.deleteShader(I),s.deleteShader(P),B=new la(s,v),j=ev(s,v)}let B;this.getUniforms=function(){return B===void 0&&C(this),B};let j;this.getAttributes=function(){return j===void 0&&C(this),j};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,q1)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Y1++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=I,this.fragmentShader=P,this}let fv=0;class pv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new mv(t),e.set(t,n)),n}}class mv{constructor(t){this.id=fv++,this.code=t,this.usedTimes=0}}function gv(i,t,e,n,s,o,r){const a=new Af,c=new pv,l=new Set,d=[],u=s.logarithmicDepthBuffer,h=s.reverseDepthBuffer,f=s.vertexTextures;let g=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,b,D,O,z){const K=O.fog,F=z.geometry,J=_.isMeshStandardMaterial?O.environment:null,W=(_.isMeshStandardMaterial?e:t).get(_.envMap||J),ht=W&&W.mapping===Aa?W.image.height:null,Mt=v[_.type];_.precision!==null&&(g=s.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));const Ct=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Kt=Ct!==void 0?Ct.length:0;let te=0;F.morphAttributes.position!==void 0&&(te=1),F.morphAttributes.normal!==void 0&&(te=2),F.morphAttributes.color!==void 0&&(te=3);let tt,vt,It,Nt;if(Mt){const he=gi[Mt];tt=he.vertexShader,vt=he.fragmentShader}else tt=_.vertexShader,vt=_.fragmentShader,c.update(_),It=c.getVertexShaderID(_),Nt=c.getFragmentShaderID(_);const oe=i.getRenderTarget(),$t=z.isInstancedMesh===!0,fe=z.isBatchedMesh===!0,_e=!!_.map,de=!!_.matcap,T=!!W,ut=!!_.aoMap,et=!!_.lightMap,st=!!_.bumpMap,lt=!!_.normalMap,wt=!!_.displacementMap,At=!!_.emissiveMap,R=!!_.metalnessMap,w=!!_.roughnessMap,U=_.anisotropy>0,rt=_.clearcoat>0,ft=_.dispersion>0,ct=_.iridescence>0,Ft=_.sheen>0,Pt=_.transmission>0,at=U&&!!_.anisotropyMap,le=rt&&!!_.clearcoatMap,yt=rt&&!!_.clearcoatNormalMap,dt=rt&&!!_.clearcoatRoughnessMap,it=ct&&!!_.iridescenceMap,xt=ct&&!!_.iridescenceThicknessMap,pt=Ft&&!!_.sheenColorMap,Wt=Ft&&!!_.sheenRoughnessMap,Lt=!!_.specularMap,re=!!_.specularColorMap,k=!!_.specularIntensityMap,St=Pt&&!!_.transmissionMap,V=Pt&&!!_.thicknessMap,Q=!!_.gradientMap,mt=!!_.alphaMap,$=_.alphaTest>0,_t=!!_.alphaHash,Gt=!!_.extensions;let se=ds;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(se=i.toneMapping);const Zt={shaderID:Mt,shaderType:_.type,shaderName:_.name,vertexShader:tt,fragmentShader:vt,defines:_.defines,customVertexShaderID:It,customFragmentShaderID:Nt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:fe,batchingColor:fe&&z._colorsTexture!==null,instancing:$t,instancingColor:$t&&z.instanceColor!==null,instancingMorph:$t&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:gs,alphaToCoverage:!!_.alphaToCoverage,map:_e,matcap:de,envMap:T,envMapMode:T&&W.mapping,envMapCubeUVHeight:ht,aoMap:ut,lightMap:et,bumpMap:st,normalMap:lt,displacementMap:f&&wt,emissiveMap:At,normalMapObjectSpace:lt&&_.normalMapType===c0,normalMapTangentSpace:lt&&_.normalMapType===wf,metalnessMap:R,roughnessMap:w,anisotropy:U,anisotropyMap:at,clearcoat:rt,clearcoatMap:le,clearcoatNormalMap:yt,clearcoatRoughnessMap:dt,dispersion:ft,iridescence:ct,iridescenceMap:it,iridescenceThicknessMap:xt,sheen:Ft,sheenColorMap:pt,sheenRoughnessMap:Wt,specularMap:Lt,specularColorMap:re,specularIntensityMap:k,transmission:Pt,transmissionMap:St,thicknessMap:V,gradientMap:Q,opaque:_.transparent===!1&&_.blending===_o&&_.alphaToCoverage===!1,alphaMap:mt,alphaTest:$,alphaHash:_t,combine:_.combine,mapUv:_e&&p(_.map.channel),aoMapUv:ut&&p(_.aoMap.channel),lightMapUv:et&&p(_.lightMap.channel),bumpMapUv:st&&p(_.bumpMap.channel),normalMapUv:lt&&p(_.normalMap.channel),displacementMapUv:wt&&p(_.displacementMap.channel),emissiveMapUv:At&&p(_.emissiveMap.channel),metalnessMapUv:R&&p(_.metalnessMap.channel),roughnessMapUv:w&&p(_.roughnessMap.channel),anisotropyMapUv:at&&p(_.anisotropyMap.channel),clearcoatMapUv:le&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:yt&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:it&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:pt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&p(_.sheenRoughnessMap.channel),specularMapUv:Lt&&p(_.specularMap.channel),specularColorMapUv:re&&p(_.specularColorMap.channel),specularIntensityMapUv:k&&p(_.specularIntensityMap.channel),transmissionMapUv:St&&p(_.transmissionMap.channel),thicknessMapUv:V&&p(_.thicknessMap.channel),alphaMapUv:mt&&p(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(lt||U),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!F.attributes.uv&&(_e||mt),fog:!!K,useFog:_.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:h,skinning:z.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Kt,morphTextureStride:te,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:_e&&_.map.isVideoTexture===!0&&Ne.getTransfer(_.map.colorSpace)===Je,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===rn,flipSided:_.side===On,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Gt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&_.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const D in _.defines)b.push(D),b.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(y(b,_),E(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function y(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function E(_,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.alphaToCoverage&&a.enable(20),_.push(a.mask)}function I(_){const b=v[_.type];let D;if(b){const O=gi[b];D=Lf.clone(O.uniforms)}else D=_.uniforms;return D}function P(_,b){let D;for(let O=0,z=d.length;O<z;O++){const K=d[O];if(K.cacheKey===b){D=K,++D.usedTimes;break}}return D===void 0&&(D=new uv(i,b,_,o),d.push(D)),D}function C(_){if(--_.usedTimes===0){const b=d.indexOf(_);d[b]=d[d.length-1],d.pop(),_.destroy()}}function B(_){c.remove(_)}function j(){c.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:I,acquireProgram:P,releaseProgram:C,releaseShaderCache:B,programs:d,dispose:j}}function _v(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function vv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Mu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function wu(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,h,f,g,v,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:h,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=h,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),t++,m}function a(u,h,f,g,v,p){const m=r(u,h,f,g,v,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(u,h,f,g,v,p){const m=r(u,h,f,g,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,h){e.length>1&&e.sort(u||vv),n.length>1&&n.sort(h||Mu),s.length>1&&s.sort(h||Mu)}function d(){for(let u=t,h=i.length;u<h;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:d,sort:l}}function xv(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new wu,i.set(n,[r])):s>=o.length?(r=new wu,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function yv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new ae};break;case"SpotLight":e={position:new L,direction:new L,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function Mv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let wv=0;function Sv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function bv(i){const t=new yv,e=Mv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,o=new We,r=new We;function a(l){let d=0,u=0,h=0;for(let j=0;j<9;j++)n.probe[j].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,x=0,y=0,E=0,I=0,P=0,C=0;l.sort(Sv);for(let j=0,_=l.length;j<_;j++){const b=l[j],D=b.color,O=b.intensity,z=b.distance,K=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)d+=D.r*O,u+=D.g*O,h+=D.b*O;else if(b.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(b.sh.coefficients[F],O);C++}else if(b.isDirectionalLight){const F=t.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const J=b.shadow,W=e.get(b);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=K,n.directionalShadowMatrix[f]=b.shadow.matrix,x++}n.directional[f]=F,f++}else if(b.isSpotLight){const F=t.get(b);F.position.setFromMatrixPosition(b.matrixWorld),F.color.copy(D).multiplyScalar(O),F.distance=z,F.coneCos=Math.cos(b.angle),F.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),F.decay=b.decay,n.spot[v]=F;const J=b.shadow;if(b.map&&(n.spotLightMap[I]=b.map,I++,J.updateMatrices(b),b.castShadow&&P++),n.spotLightMatrix[v]=J.matrix,b.castShadow){const W=e.get(b);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,n.spotShadow[v]=W,n.spotShadowMap[v]=K,E++}v++}else if(b.isRectAreaLight){const F=t.get(b);F.color.copy(D).multiplyScalar(O),F.halfWidth.set(b.width*.5,0,0),F.halfHeight.set(0,b.height*.5,0),n.rectArea[p]=F,p++}else if(b.isPointLight){const F=t.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),F.distance=b.distance,F.decay=b.decay,b.castShadow){const J=b.shadow,W=e.get(b);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=K,n.pointShadowMatrix[g]=b.shadow.matrix,y++}n.point[g]=F,g++}else if(b.isHemisphereLight){const F=t.get(b);F.skyColor.copy(b.color).multiplyScalar(O),F.groundColor.copy(b.groundColor).multiplyScalar(O),n.hemi[m]=F,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ut.LTC_FLOAT_1,n.rectAreaLTC2=Ut.LTC_FLOAT_2):(n.rectAreaLTC1=Ut.LTC_HALF_1,n.rectAreaLTC2=Ut.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const B=n.hash;(B.directionalLength!==f||B.pointLength!==g||B.spotLength!==v||B.rectAreaLength!==p||B.hemiLength!==m||B.numDirectionalShadows!==x||B.numPointShadows!==y||B.numSpotShadows!==E||B.numSpotMaps!==I||B.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=E+I-P,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=C,B.directionalLength=f,B.pointLength=g,B.spotLength=v,B.rectAreaLength=p,B.hemiLength=m,B.numDirectionalShadows=x,B.numPointShadows=y,B.numSpotShadows=E,B.numSpotMaps=I,B.numLightProbes=C,n.version=wv++)}function c(l,d){let u=0,h=0,f=0,g=0,v=0;const p=d.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){const y=l[m];if(y.isDirectionalLight){const E=n.directional[u];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),u++}else if(y.isSpotLight){const E=n.spot[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(p),f++}else if(y.isRectAreaLight){const E=n.rectArea[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),r.identity(),o.copy(y.matrixWorld),o.premultiply(p),r.extractRotation(o),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(r),E.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){const E=n.point[h];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(p),h++}else if(y.isHemisphereLight){const E=n.hemi[v];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:n}}function Su(i){const t=new bv(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function o(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Ev(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Su(i),t.set(s,[a])):o>=r.length?(a=new Su(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Tv extends Lo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=r0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Av extends Lo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Rv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Cv=`uniform sampler2D shadow_pass;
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
}`;function Pv(i,t,e){let n=new Zl;const s=new Bt,o=new Bt,r=new Fe,a=new Tv({depthPacking:a0}),c=new Av,l={},d=e.maxTextureSize,u={[fs]:On,[On]:fs,[rn]:rn},h=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:Rv,fragmentShader:Cv}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new wn;g.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new S(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=af;let m=this.type;this.render=function(P,C,B){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||P.length===0)return;const j=i.getRenderTarget(),_=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ls),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const O=m!==Ui&&this.type===Ui,z=m===Ui&&this.type!==Ui;for(let K=0,F=P.length;K<F;K++){const J=P[K],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const ht=W.getFrameExtents();if(s.multiply(ht),o.copy(W.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/ht.x),s.x=o.x*ht.x,W.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/ht.y),s.y=o.y*ht.y,W.mapSize.y=o.y)),W.map===null||O===!0||z===!0){const Ct=this.type!==Ui?{minFilter:ei,magFilter:ei}:{};W.map!==null&&W.map.dispose(),W.map=new ps(s.x,s.y,Ct),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const Mt=W.getViewportCount();for(let Ct=0;Ct<Mt;Ct++){const Kt=W.getViewport(Ct);r.set(o.x*Kt.x,o.y*Kt.y,o.x*Kt.z,o.y*Kt.w),D.viewport(r),W.updateMatrices(J,Ct),n=W.getFrustum(),E(C,B,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===Ui&&x(W,B),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(j,_,b)};function x(P,C){const B=t.update(v);h.defines.VSM_SAMPLES!==P.blurSamples&&(h.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new ps(s.x,s.y)),h.uniforms.shadow_pass.value=P.map.texture,h.uniforms.resolution.value=P.mapSize,h.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(C,null,B,h,v,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(C,null,B,f,v,null)}function y(P,C,B,j){let _=null;const b=B.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(b!==void 0)_=b;else if(_=B.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const D=_.uuid,O=C.uuid;let z=l[D];z===void 0&&(z={},l[D]=z);let K=z[O];K===void 0&&(K=_.clone(),z[O]=K,C.addEventListener("dispose",I)),_=K}if(_.visible=C.visible,_.wireframe=C.wireframe,j===Ui?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,B.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const D=i.properties.get(_);D.light=B}return _}function E(P,C,B,j,_){if(P.visible===!1)return;if(P.layers.test(C.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&_===Ui)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,P.matrixWorld);const O=t.update(P),z=P.material;if(Array.isArray(z)){const K=O.groups;for(let F=0,J=K.length;F<J;F++){const W=K[F],ht=z[W.materialIndex];if(ht&&ht.visible){const Mt=y(P,ht,j,_);P.onBeforeShadow(i,P,C,B,O,Mt,W),i.renderBufferDirect(B,null,O,Mt,P,W),P.onAfterShadow(i,P,C,B,O,Mt,W)}}}else if(z.visible){const K=y(P,z,j,_);P.onBeforeShadow(i,P,C,B,O,K,null),i.renderBufferDirect(B,null,O,K,P,null),P.onAfterShadow(i,P,C,B,O,K,null)}}const D=P.children;for(let O=0,z=D.length;O<z;O++)E(D[O],C,B,j,_)}function I(P){P.target.removeEventListener("dispose",I);for(const B in l){const j=l[B],_=P.target.uuid;_ in j&&(j[_].dispose(),delete j[_])}}}const Iv={[Kc]:Zc,[Jc]:tl,[jc]:el,[So]:Qc,[Zc]:Kc,[tl]:Jc,[el]:jc,[Qc]:So};function Lv(i){function t(){let k=!1;const St=new Fe;let V=null;const Q=new Fe(0,0,0,0);return{setMask:function(mt){V!==mt&&!k&&(i.colorMask(mt,mt,mt,mt),V=mt)},setLocked:function(mt){k=mt},setClear:function(mt,$,_t,Gt,se){se===!0&&(mt*=Gt,$*=Gt,_t*=Gt),St.set(mt,$,_t,Gt),Q.equals(St)===!1&&(i.clearColor(mt,$,_t,Gt),Q.copy(St))},reset:function(){k=!1,V=null,Q.set(-1,0,0,0)}}}function e(){let k=!1,St=!1,V=null,Q=null,mt=null;return{setReversed:function($){St=$},setTest:function($){$?It(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function($){V!==$&&!k&&(i.depthMask($),V=$)},setFunc:function($){if(St&&($=Iv[$]),Q!==$){switch($){case Kc:i.depthFunc(i.NEVER);break;case Zc:i.depthFunc(i.ALWAYS);break;case Jc:i.depthFunc(i.LESS);break;case So:i.depthFunc(i.LEQUAL);break;case jc:i.depthFunc(i.EQUAL);break;case Qc:i.depthFunc(i.GEQUAL);break;case tl:i.depthFunc(i.GREATER);break;case el:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=$}},setLocked:function($){k=$},setClear:function($){mt!==$&&(i.clearDepth($),mt=$)},reset:function(){k=!1,V=null,Q=null,mt=null}}}function n(){let k=!1,St=null,V=null,Q=null,mt=null,$=null,_t=null,Gt=null,se=null;return{setTest:function(Zt){k||(Zt?It(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(Zt){St!==Zt&&!k&&(i.stencilMask(Zt),St=Zt)},setFunc:function(Zt,he,Ze){(V!==Zt||Q!==he||mt!==Ze)&&(i.stencilFunc(Zt,he,Ze),V=Zt,Q=he,mt=Ze)},setOp:function(Zt,he,Ze){($!==Zt||_t!==he||Gt!==Ze)&&(i.stencilOp(Zt,he,Ze),$=Zt,_t=he,Gt=Ze)},setLocked:function(Zt){k=Zt},setClear:function(Zt){se!==Zt&&(i.clearStencil(Zt),se=Zt)},reset:function(){k=!1,St=null,V=null,Q=null,mt=null,$=null,_t=null,Gt=null,se=null}}}const s=new t,o=new e,r=new n,a=new WeakMap,c=new WeakMap;let l={},d={},u=new WeakMap,h=[],f=null,g=!1,v=null,p=null,m=null,x=null,y=null,E=null,I=null,P=new ae(0,0,0),C=0,B=!1,j=null,_=null,b=null,D=null,O=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,F=0;const J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(J)[1]),K=F>=1):J.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),K=F>=2);let W=null,ht={};const Mt=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),Kt=new Fe().fromArray(Mt),te=new Fe().fromArray(Ct);function tt(k,St,V,Q){const mt=new Uint8Array(4),$=i.createTexture();i.bindTexture(k,$),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _t=0;_t<V;_t++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(St,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,mt):i.texImage2D(St+_t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,mt);return $}const vt={};vt[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),It(i.DEPTH_TEST),o.setFunc(So),et(!1),st(Lh),It(i.CULL_FACE),T(ls);function It(k){l[k]!==!0&&(i.enable(k),l[k]=!0)}function Nt(k){l[k]!==!1&&(i.disable(k),l[k]=!1)}function oe(k,St){return d[k]!==St?(i.bindFramebuffer(k,St),d[k]=St,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=St),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=St),!0):!1}function $t(k,St){let V=h,Q=!1;if(k){V=u.get(St),V===void 0&&(V=[],u.set(St,V));const mt=k.textures;if(V.length!==mt.length||V[0]!==i.COLOR_ATTACHMENT0){for(let $=0,_t=mt.length;$<_t;$++)V[$]=i.COLOR_ATTACHMENT0+$;V.length=mt.length,Q=!0}}else V[0]!==i.BACK&&(V[0]=i.BACK,Q=!0);Q&&i.drawBuffers(V)}function fe(k){return f!==k?(i.useProgram(k),f=k,!0):!1}const _e={[Ds]:i.FUNC_ADD,[Pp]:i.FUNC_SUBTRACT,[Ip]:i.FUNC_REVERSE_SUBTRACT};_e[Lp]=i.MIN,_e[Dp]=i.MAX;const de={[Up]:i.ZERO,[Np]:i.ONE,[Fp]:i.SRC_COLOR,[Yc]:i.SRC_ALPHA,[Vp]:i.SRC_ALPHA_SATURATE,[kp]:i.DST_COLOR,[Bp]:i.DST_ALPHA,[Op]:i.ONE_MINUS_SRC_COLOR,[$c]:i.ONE_MINUS_SRC_ALPHA,[Hp]:i.ONE_MINUS_DST_COLOR,[zp]:i.ONE_MINUS_DST_ALPHA,[Gp]:i.CONSTANT_COLOR,[Wp]:i.ONE_MINUS_CONSTANT_COLOR,[Xp]:i.CONSTANT_ALPHA,[qp]:i.ONE_MINUS_CONSTANT_ALPHA};function T(k,St,V,Q,mt,$,_t,Gt,se,Zt){if(k===ls){g===!0&&(Nt(i.BLEND),g=!1);return}if(g===!1&&(It(i.BLEND),g=!0),k!==Cp){if(k!==v||Zt!==B){if((p!==Ds||y!==Ds)&&(i.blendEquation(i.FUNC_ADD),p=Ds,y=Ds),Zt)switch(k){case _o:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wo:i.blendFunc(i.ONE,i.ONE);break;case Dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case _o:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wo:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Dh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}m=null,x=null,E=null,I=null,P.set(0,0,0),C=0,v=k,B=Zt}return}mt=mt||St,$=$||V,_t=_t||Q,(St!==p||mt!==y)&&(i.blendEquationSeparate(_e[St],_e[mt]),p=St,y=mt),(V!==m||Q!==x||$!==E||_t!==I)&&(i.blendFuncSeparate(de[V],de[Q],de[$],de[_t]),m=V,x=Q,E=$,I=_t),(Gt.equals(P)===!1||se!==C)&&(i.blendColor(Gt.r,Gt.g,Gt.b,se),P.copy(Gt),C=se),v=k,B=!1}function ut(k,St){k.side===rn?Nt(i.CULL_FACE):It(i.CULL_FACE);let V=k.side===On;St&&(V=!V),et(V),k.blending===_o&&k.transparent===!1?T(ls):T(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);const Q=k.stencilWrite;r.setTest(Q),Q&&(r.setMask(k.stencilWriteMask),r.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),r.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),wt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?It(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(k){j!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),j=k)}function st(k){k!==Ap?(It(i.CULL_FACE),k!==_&&(k===Lh?i.cullFace(i.BACK):k===Rp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),_=k}function lt(k){k!==b&&(K&&i.lineWidth(k),b=k)}function wt(k,St,V){k?(It(i.POLYGON_OFFSET_FILL),(D!==St||O!==V)&&(i.polygonOffset(St,V),D=St,O=V)):Nt(i.POLYGON_OFFSET_FILL)}function At(k){k?It(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function R(k){k===void 0&&(k=i.TEXTURE0+z-1),W!==k&&(i.activeTexture(k),W=k)}function w(k,St,V){V===void 0&&(W===null?V=i.TEXTURE0+z-1:V=W);let Q=ht[V];Q===void 0&&(Q={type:void 0,texture:void 0},ht[V]=Q),(Q.type!==k||Q.texture!==St)&&(W!==V&&(i.activeTexture(V),W=V),i.bindTexture(k,St||vt[k]),Q.type=k,Q.texture=St)}function U(){const k=ht[W];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ft(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ct(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ft(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function it(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xt(k){Kt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),Kt.copy(k))}function pt(k){te.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),te.copy(k))}function Wt(k,St){let V=c.get(St);V===void 0&&(V=new WeakMap,c.set(St,V));let Q=V.get(k);Q===void 0&&(Q=i.getUniformBlockIndex(St,k.name),V.set(k,Q))}function Lt(k,St){const Q=c.get(St).get(k);a.get(St)!==Q&&(i.uniformBlockBinding(St,Q,k.__bindingPointIndex),a.set(St,Q))}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},W=null,ht={},d={},u=new WeakMap,h=[],f=null,g=!1,v=null,p=null,m=null,x=null,y=null,E=null,I=null,P=new ae(0,0,0),C=0,B=!1,j=null,_=null,b=null,D=null,O=null,Kt.set(0,0,i.canvas.width,i.canvas.height),te.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:It,disable:Nt,bindFramebuffer:oe,drawBuffers:$t,useProgram:fe,setBlending:T,setMaterial:ut,setFlipSided:et,setCullFace:st,setLineWidth:lt,setPolygonOffset:wt,setScissorTest:At,activeTexture:R,bindTexture:w,unbindTexture:U,compressedTexImage2D:rt,compressedTexImage3D:ft,texImage2D:dt,texImage3D:it,updateUBOMapping:Wt,uniformBlockBinding:Lt,texStorage2D:le,texStorage3D:yt,texSubImage2D:ct,texSubImage3D:Ft,compressedTexSubImage2D:Pt,compressedTexSubImage3D:at,scissor:xt,viewport:pt,reset:re}}function bu(i,t,e,n){const s=Dv(n);switch(e){case mf:return i*t;case _f:return i*t;case vf:return i*t*2;case xf:return i*t/s.components*s.byteLength;case Gl:return i*t/s.components*s.byteLength;case yf:return i*t*2/s.components*s.byteLength;case Wl:return i*t*2/s.components*s.byteLength;case gf:return i*t*3/s.components*s.byteLength;case fi:return i*t*4/s.components*s.byteLength;case Xl:return i*t*4/s.components*s.byteLength;case ia:case sa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oa:case ra:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case rl:case cl:return Math.max(i,16)*Math.max(t,8)/4;case ol:case al:return Math.max(i,8)*Math.max(t,8)/2;case ll:case dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case pl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case gl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _l:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case vl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Sl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case aa:case Tl:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mf:case Rl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Cl:case Pl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Dv(i){switch(i){case Hi:case uf:return{byteLength:1,components:1};case hr:case ff:case Io:return{byteLength:2,components:1};case Hl:case Vl:return{byteLength:2,components:4};case Os:case kl:case Ni:return{byteLength:4,components:1};case pf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Uv(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Bt,d=new WeakMap;let u;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return f?new OffscreenCanvas(R,w):ur("canvas")}function v(R,w,U){let rt=1;const ft=At(R);if((ft.width>U||ft.height>U)&&(rt=U/Math.max(ft.width,ft.height)),rt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ct=Math.floor(rt*ft.width),Ft=Math.floor(rt*ft.height);u===void 0&&(u=g(ct,Ft));const Pt=w?g(ct,Ft):u;return Pt.width=ct,Pt.height=Ft,Pt.getContext("2d").drawImage(R,0,0,ct,Ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ct+"x"+Ft+")."),Pt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),R;return R}function p(R){return R.generateMipmaps&&R.minFilter!==ei&&R.minFilter!==hi}function m(R){i.generateMipmap(R)}function x(R,w,U,rt,ft=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ct=w;if(w===i.RED&&(U===i.FLOAT&&(ct=i.R32F),U===i.HALF_FLOAT&&(ct=i.R16F),U===i.UNSIGNED_BYTE&&(ct=i.R8)),w===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(ct=i.R8UI),U===i.UNSIGNED_SHORT&&(ct=i.R16UI),U===i.UNSIGNED_INT&&(ct=i.R32UI),U===i.BYTE&&(ct=i.R8I),U===i.SHORT&&(ct=i.R16I),U===i.INT&&(ct=i.R32I)),w===i.RG&&(U===i.FLOAT&&(ct=i.RG32F),U===i.HALF_FLOAT&&(ct=i.RG16F),U===i.UNSIGNED_BYTE&&(ct=i.RG8)),w===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(ct=i.RG8UI),U===i.UNSIGNED_SHORT&&(ct=i.RG16UI),U===i.UNSIGNED_INT&&(ct=i.RG32UI),U===i.BYTE&&(ct=i.RG8I),U===i.SHORT&&(ct=i.RG16I),U===i.INT&&(ct=i.RG32I)),w===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),U===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),U===i.UNSIGNED_INT&&(ct=i.RGB32UI),U===i.BYTE&&(ct=i.RGB8I),U===i.SHORT&&(ct=i.RGB16I),U===i.INT&&(ct=i.RGB32I)),w===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),U===i.UNSIGNED_INT&&(ct=i.RGBA32UI),U===i.BYTE&&(ct=i.RGBA8I),U===i.SHORT&&(ct=i.RGBA16I),U===i.INT&&(ct=i.RGBA32I)),w===i.RGB&&U===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),w===i.RGBA){const Ft=ft?_a:Ne.getTransfer(rt);U===i.FLOAT&&(ct=i.RGBA32F),U===i.HALF_FLOAT&&(ct=i.RGBA16F),U===i.UNSIGNED_BYTE&&(ct=Ft===Je?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function y(R,w){let U;return R?w===null||w===Os||w===To?U=i.DEPTH24_STENCIL8:w===Ni?U=i.DEPTH32F_STENCIL8:w===hr&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Os||w===To?U=i.DEPTH_COMPONENT24:w===Ni?U=i.DEPTH_COMPONENT32F:w===hr&&(U=i.DEPTH_COMPONENT16),U}function E(R,w){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==ei&&R.minFilter!==hi?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function I(R){const w=R.target;w.removeEventListener("dispose",I),C(w),w.isVideoTexture&&d.delete(w)}function P(R){const w=R.target;w.removeEventListener("dispose",P),j(w)}function C(R){const w=n.get(R);if(w.__webglInit===void 0)return;const U=R.source,rt=h.get(U);if(rt){const ft=rt[w.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&B(R),Object.keys(rt).length===0&&h.delete(U)}n.remove(R)}function B(R){const w=n.get(R);i.deleteTexture(w.__webglTexture);const U=R.source,rt=h.get(U);delete rt[w.__cacheKey],r.memory.textures--}function j(R){const w=n.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(w.__webglFramebuffer[rt]))for(let ft=0;ft<w.__webglFramebuffer[rt].length;ft++)i.deleteFramebuffer(w.__webglFramebuffer[rt][ft]);else i.deleteFramebuffer(w.__webglFramebuffer[rt]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[rt])}else{if(Array.isArray(w.__webglFramebuffer))for(let rt=0;rt<w.__webglFramebuffer.length;rt++)i.deleteFramebuffer(w.__webglFramebuffer[rt]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let rt=0;rt<w.__webglColorRenderbuffer.length;rt++)w.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[rt]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const U=R.textures;for(let rt=0,ft=U.length;rt<ft;rt++){const ct=n.get(U[rt]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),r.memory.textures--),n.remove(U[rt])}n.remove(R)}let _=0;function b(){_=0}function D(){const R=_;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),_+=1,R}function O(R){const w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function z(R,w){const U=n.get(R);if(R.isVideoTexture&&lt(R),R.isRenderTargetTexture===!1&&R.version>0&&U.__version!==R.version){const rt=R.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(U,R,w);return}}e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+w)}function K(R,w){const U=n.get(R);if(R.version>0&&U.__version!==R.version){te(U,R,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+w)}function F(R,w){const U=n.get(R);if(R.version>0&&U.__version!==R.version){te(U,R,w);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+w)}function J(R,w){const U=n.get(R);if(R.version>0&&U.__version!==R.version){tt(U,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+w)}const W={[Ye]:i.REPEAT,[xn]:i.CLAMP_TO_EDGE,[sl]:i.MIRRORED_REPEAT},ht={[ei]:i.NEAREST,[e0]:i.NEAREST_MIPMAP_NEAREST,[Er]:i.NEAREST_MIPMAP_LINEAR,[hi]:i.LINEAR,[ic]:i.LINEAR_MIPMAP_NEAREST,[Ns]:i.LINEAR_MIPMAP_LINEAR},Mt={[l0]:i.NEVER,[m0]:i.ALWAYS,[d0]:i.LESS,[Sf]:i.LEQUAL,[h0]:i.EQUAL,[p0]:i.GEQUAL,[u0]:i.GREATER,[f0]:i.NOTEQUAL};function Ct(R,w){if(w.type===Ni&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===hi||w.magFilter===ic||w.magFilter===Er||w.magFilter===Ns||w.minFilter===hi||w.minFilter===ic||w.minFilter===Er||w.minFilter===Ns)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,W[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,W[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,W[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ht[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ht[w.minFilter]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Mt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===ei||w.minFilter!==Er&&w.minFilter!==Ns||w.type===Ni&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){const U=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Kt(R,w){let U=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",I));const rt=w.source;let ft=h.get(rt);ft===void 0&&(ft={},h.set(rt,ft));const ct=O(w);if(ct!==R.__cacheKey){ft[ct]===void 0&&(ft[ct]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,U=!0),ft[ct].usedTimes++;const Ft=ft[R.__cacheKey];Ft!==void 0&&(ft[R.__cacheKey].usedTimes--,Ft.usedTimes===0&&B(w)),R.__cacheKey=ct,R.__webglTexture=ft[ct].texture}return U}function te(R,w,U){let rt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(rt=i.TEXTURE_3D);const ft=Kt(R,w),ct=w.source;e.bindTexture(rt,R.__webglTexture,i.TEXTURE0+U);const Ft=n.get(ct);if(ct.version!==Ft.__version||ft===!0){e.activeTexture(i.TEXTURE0+U);const Pt=Ne.getPrimaries(Ne.workingColorSpace),at=w.colorSpace===cs?null:Ne.getPrimaries(w.colorSpace),le=w.colorSpace===cs||Pt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let yt=v(w.image,!1,s.maxTextureSize);yt=wt(w,yt);const dt=o.convert(w.format,w.colorSpace),it=o.convert(w.type);let xt=x(w.internalFormat,dt,it,w.colorSpace,w.isVideoTexture);Ct(rt,w);let pt;const Wt=w.mipmaps,Lt=w.isVideoTexture!==!0,re=Ft.__version===void 0||ft===!0,k=ct.dataReady,St=E(w,yt);if(w.isDepthTexture)xt=y(w.format===Ao,w.type),re&&(Lt?e.texStorage2D(i.TEXTURE_2D,1,xt,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,xt,yt.width,yt.height,0,dt,it,null));else if(w.isDataTexture)if(Wt.length>0){Lt&&re&&e.texStorage2D(i.TEXTURE_2D,St,xt,Wt[0].width,Wt[0].height);for(let V=0,Q=Wt.length;V<Q;V++)pt=Wt[V],Lt?k&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,pt.width,pt.height,dt,it,pt.data):e.texImage2D(i.TEXTURE_2D,V,xt,pt.width,pt.height,0,dt,it,pt.data);w.generateMipmaps=!1}else Lt?(re&&e.texStorage2D(i.TEXTURE_2D,St,xt,yt.width,yt.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt.width,yt.height,dt,it,yt.data)):e.texImage2D(i.TEXTURE_2D,0,xt,yt.width,yt.height,0,dt,it,yt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Lt&&re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,xt,Wt[0].width,Wt[0].height,yt.depth);for(let V=0,Q=Wt.length;V<Q;V++)if(pt=Wt[V],w.format!==fi)if(dt!==null)if(Lt){if(k)if(w.layerUpdates.size>0){const mt=bu(pt.width,pt.height,w.format,w.type);for(const $ of w.layerUpdates){const _t=pt.data.subarray($*mt/pt.data.BYTES_PER_ELEMENT,($+1)*mt/pt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,$,pt.width,pt.height,1,dt,_t,0,0)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,pt.width,pt.height,yt.depth,dt,pt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,xt,pt.width,pt.height,yt.depth,0,pt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Lt?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,pt.width,pt.height,yt.depth,dt,it,pt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,V,xt,pt.width,pt.height,yt.depth,0,dt,it,pt.data)}else{Lt&&re&&e.texStorage2D(i.TEXTURE_2D,St,xt,Wt[0].width,Wt[0].height);for(let V=0,Q=Wt.length;V<Q;V++)pt=Wt[V],w.format!==fi?dt!==null?Lt?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,pt.width,pt.height,dt,pt.data):e.compressedTexImage2D(i.TEXTURE_2D,V,xt,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Lt?k&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,pt.width,pt.height,dt,it,pt.data):e.texImage2D(i.TEXTURE_2D,V,xt,pt.width,pt.height,0,dt,it,pt.data)}else if(w.isDataArrayTexture)if(Lt){if(re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,xt,yt.width,yt.height,yt.depth),k)if(w.layerUpdates.size>0){const V=bu(yt.width,yt.height,w.format,w.type);for(const Q of w.layerUpdates){const mt=yt.data.subarray(Q*V/yt.data.BYTES_PER_ELEMENT,(Q+1)*V/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,yt.width,yt.height,1,dt,it,mt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,dt,it,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xt,yt.width,yt.height,yt.depth,0,dt,it,yt.data);else if(w.isData3DTexture)Lt?(re&&e.texStorage3D(i.TEXTURE_3D,St,xt,yt.width,yt.height,yt.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,dt,it,yt.data)):e.texImage3D(i.TEXTURE_3D,0,xt,yt.width,yt.height,yt.depth,0,dt,it,yt.data);else if(w.isFramebufferTexture){if(re)if(Lt)e.texStorage2D(i.TEXTURE_2D,St,xt,yt.width,yt.height);else{let V=yt.width,Q=yt.height;for(let mt=0;mt<St;mt++)e.texImage2D(i.TEXTURE_2D,mt,xt,V,Q,0,dt,it,null),V>>=1,Q>>=1}}else if(Wt.length>0){if(Lt&&re){const V=At(Wt[0]);e.texStorage2D(i.TEXTURE_2D,St,xt,V.width,V.height)}for(let V=0,Q=Wt.length;V<Q;V++)pt=Wt[V],Lt?k&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,dt,it,pt):e.texImage2D(i.TEXTURE_2D,V,xt,dt,it,pt);w.generateMipmaps=!1}else if(Lt){if(re){const V=At(yt);e.texStorage2D(i.TEXTURE_2D,St,xt,V.width,V.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,it,yt)}else e.texImage2D(i.TEXTURE_2D,0,xt,dt,it,yt);p(w)&&m(rt),Ft.__version=ct.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function tt(R,w,U){if(w.image.length!==6)return;const rt=Kt(R,w),ft=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+U);const ct=n.get(ft);if(ft.version!==ct.__version||rt===!0){e.activeTexture(i.TEXTURE0+U);const Ft=Ne.getPrimaries(Ne.workingColorSpace),Pt=w.colorSpace===cs?null:Ne.getPrimaries(w.colorSpace),at=w.colorSpace===cs||Ft===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);const le=w.isCompressedTexture||w.image[0].isCompressedTexture,yt=w.image[0]&&w.image[0].isDataTexture,dt=[];for(let Q=0;Q<6;Q++)!le&&!yt?dt[Q]=v(w.image[Q],!0,s.maxCubemapSize):dt[Q]=yt?w.image[Q].image:w.image[Q],dt[Q]=wt(w,dt[Q]);const it=dt[0],xt=o.convert(w.format,w.colorSpace),pt=o.convert(w.type),Wt=x(w.internalFormat,xt,pt,w.colorSpace),Lt=w.isVideoTexture!==!0,re=ct.__version===void 0||rt===!0,k=ft.dataReady;let St=E(w,it);Ct(i.TEXTURE_CUBE_MAP,w);let V;if(le){Lt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,St,Wt,it.width,it.height);for(let Q=0;Q<6;Q++){V=dt[Q].mipmaps;for(let mt=0;mt<V.length;mt++){const $=V[mt];w.format!==fi?xt!==null?Lt?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,0,0,$.width,$.height,xt,$.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,Wt,$.width,$.height,0,$.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Lt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,0,0,$.width,$.height,xt,pt,$.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt,Wt,$.width,$.height,0,xt,pt,$.data)}}}else{if(V=w.mipmaps,Lt&&re){V.length>0&&St++;const Q=At(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,St,Wt,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(yt){Lt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,dt[Q].width,dt[Q].height,xt,pt,dt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Wt,dt[Q].width,dt[Q].height,0,xt,pt,dt[Q].data);for(let mt=0;mt<V.length;mt++){const _t=V[mt].image[Q].image;Lt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,0,0,_t.width,_t.height,xt,pt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,Wt,_t.width,_t.height,0,xt,pt,_t.data)}}else{Lt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,xt,pt,dt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,Wt,xt,pt,dt[Q]);for(let mt=0;mt<V.length;mt++){const $=V[mt];Lt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,0,0,xt,pt,$.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,mt+1,Wt,xt,pt,$.image[Q])}}}p(w)&&m(i.TEXTURE_CUBE_MAP),ct.__version=ft.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function vt(R,w,U,rt,ft,ct){const Ft=o.convert(U.format,U.colorSpace),Pt=o.convert(U.type),at=x(U.internalFormat,Ft,Pt,U.colorSpace);if(!n.get(w).__hasExternalTextures){const yt=Math.max(1,w.width>>ct),dt=Math.max(1,w.height>>ct);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,ct,at,yt,dt,w.depth,0,Ft,Pt,null):e.texImage2D(ft,ct,at,yt,dt,0,Ft,Pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),st(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,ft,n.get(U).__webglTexture,0,et(w)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,ft,n.get(U).__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function It(R,w,U){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){const rt=w.depthTexture,ft=rt&&rt.isDepthTexture?rt.type:null,ct=y(w.stencilBuffer,ft),Ft=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=et(w);st(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Pt,ct,w.width,w.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,ct,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ct,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ft,i.RENDERBUFFER,R)}else{const rt=w.textures;for(let ft=0;ft<rt.length;ft++){const ct=rt[ft],Ft=o.convert(ct.format,ct.colorSpace),Pt=o.convert(ct.type),at=x(ct.internalFormat,Ft,Pt,ct.colorSpace),le=et(w);U&&st(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,at,w.width,w.height):st(w)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,at,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,at,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Nt(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(w.depthTexture).__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),z(w.depthTexture,0);const rt=n.get(w.depthTexture).__webglTexture,ft=et(w);if(w.depthTexture.format===vo)st(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(w.depthTexture.format===Ao)st(w)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,ft):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function oe(R){const w=n.get(R),U=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){const rt=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),rt){const ft=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,rt.removeEventListener("dispose",ft)};rt.addEventListener("dispose",ft),w.__depthDisposeCallback=ft}w.__boundDepthTexture=rt}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");Nt(w.__webglFramebuffer,R)}else if(U){w.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[rt]),w.__webglDepthbuffer[rt]===void 0)w.__webglDepthbuffer[rt]=i.createRenderbuffer(),It(w.__webglDepthbuffer[rt],R,!1);else{const ft=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=w.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),It(w.__webglDepthbuffer,R,!1);else{const rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $t(R,w,U){const rt=n.get(R);w!==void 0&&vt(rt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&oe(R)}function fe(R){const w=R.texture,U=n.get(R),rt=n.get(w);R.addEventListener("dispose",P);const ft=R.textures,ct=R.isWebGLCubeRenderTarget===!0,Ft=ft.length>1;if(Ft||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=w.version,r.memory.textures++),ct){U.__webglFramebuffer=[];for(let Pt=0;Pt<6;Pt++)if(w.mipmaps&&w.mipmaps.length>0){U.__webglFramebuffer[Pt]=[];for(let at=0;at<w.mipmaps.length;at++)U.__webglFramebuffer[Pt][at]=i.createFramebuffer()}else U.__webglFramebuffer[Pt]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){U.__webglFramebuffer=[];for(let Pt=0;Pt<w.mipmaps.length;Pt++)U.__webglFramebuffer[Pt]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(Ft)for(let Pt=0,at=ft.length;Pt<at;Pt++){const le=n.get(ft[Pt]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),r.memory.textures++)}if(R.samples>0&&st(R)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let Pt=0;Pt<ft.length;Pt++){const at=ft[Pt];U.__webglColorRenderbuffer[Pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[Pt]);const le=o.convert(at.format,at.colorSpace),yt=o.convert(at.type),dt=x(at.internalFormat,le,yt,at.colorSpace,R.isXRRenderTarget===!0),it=et(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,it,dt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,U.__webglColorRenderbuffer[Pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),It(U.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,w);for(let Pt=0;Pt<6;Pt++)if(w.mipmaps&&w.mipmaps.length>0)for(let at=0;at<w.mipmaps.length;at++)vt(U.__webglFramebuffer[Pt][at],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,at);else vt(U.__webglFramebuffer[Pt],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Pt,0);p(w)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ft){for(let Pt=0,at=ft.length;Pt<at;Pt++){const le=ft[Pt],yt=n.get(le);e.bindTexture(i.TEXTURE_2D,yt.__webglTexture),Ct(i.TEXTURE_2D,le),vt(U.__webglFramebuffer,R,le,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,0),p(le)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Pt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Pt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Pt,rt.__webglTexture),Ct(Pt,w),w.mipmaps&&w.mipmaps.length>0)for(let at=0;at<w.mipmaps.length;at++)vt(U.__webglFramebuffer[at],R,w,i.COLOR_ATTACHMENT0,Pt,at);else vt(U.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,Pt,0);p(w)&&m(Pt),e.unbindTexture()}R.depthBuffer&&oe(R)}function _e(R){const w=R.textures;for(let U=0,rt=w.length;U<rt;U++){const ft=w[U];if(p(ft)){const ct=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ft=n.get(ft).__webglTexture;e.bindTexture(ct,Ft),m(ct),e.unbindTexture()}}}const de=[],T=[];function ut(R){if(R.samples>0){if(st(R)===!1){const w=R.textures,U=R.width,rt=R.height;let ft=i.COLOR_BUFFER_BIT;const ct=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ft=n.get(R),Pt=w.length>1;if(Pt)for(let at=0;at<w.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglFramebuffer);for(let at=0;at<w.length;at++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),Pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[at]);const le=n.get(w[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,U,rt,0,0,U,rt,ft,i.NEAREST),c===!0&&(de.length=0,T.length=0,de.push(i.COLOR_ATTACHMENT0+at),R.depthBuffer&&R.resolveDepthBuffer===!1&&(de.push(ct),T.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,T)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Pt)for(let at=0;at<w.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,Ft.__webglColorRenderbuffer[at]);const le=n.get(w[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ft.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,le,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ft.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function et(R){return Math.min(s.maxSamples,R.samples)}function st(R){const w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function lt(R){const w=r.render.frame;d.get(R)!==w&&(d.set(R,w),R.update())}function wt(R,w){const U=R.colorSpace,rt=R.format,ft=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||U!==gs&&U!==cs&&(Ne.getTransfer(U)===Je?(rt!==fi||ft!==Hi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),w}function At(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=b,this.setTexture2D=z,this.setTexture2DArray=K,this.setTexture3D=F,this.setTextureCube=J,this.rebindTextures=$t,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=st}function Nv(i,t){function e(n,s=cs){let o;const r=Ne.getTransfer(s);if(n===Hi)return i.UNSIGNED_BYTE;if(n===Hl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Vl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===pf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uf)return i.BYTE;if(n===ff)return i.SHORT;if(n===hr)return i.UNSIGNED_SHORT;if(n===kl)return i.INT;if(n===Os)return i.UNSIGNED_INT;if(n===Ni)return i.FLOAT;if(n===Io)return i.HALF_FLOAT;if(n===mf)return i.ALPHA;if(n===gf)return i.RGB;if(n===fi)return i.RGBA;if(n===_f)return i.LUMINANCE;if(n===vf)return i.LUMINANCE_ALPHA;if(n===vo)return i.DEPTH_COMPONENT;if(n===Ao)return i.DEPTH_STENCIL;if(n===xf)return i.RED;if(n===Gl)return i.RED_INTEGER;if(n===yf)return i.RG;if(n===Wl)return i.RG_INTEGER;if(n===Xl)return i.RGBA_INTEGER;if(n===ia||n===sa||n===oa||n===ra)if(r===Je)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===ia)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===sa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ra)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===ia)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===sa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ra)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===rl||n===al||n===cl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===ol)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===rl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===al)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ll||n===dl||n===hl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===ll||n===dl)return r===Je?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===hl)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ul||n===fl||n===pl||n===ml||n===gl||n===_l||n===vl||n===xl||n===yl||n===Ml||n===wl||n===Sl||n===bl||n===El)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===ul)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fl)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===pl)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ml)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===gl)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===_l)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===vl)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xl)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ml)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wl)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sl)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bl)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===El)return r===Je?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===aa||n===Tl||n===Al)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===aa)return r===Je?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Al)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mf||n===Rl||n===Cl||n===Pl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===aa)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Rl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Cl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Pl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===To?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Fv extends Fn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Jt extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ov={type:"move"};class Lc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ov)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zv=`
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

}`;class kv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Cn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Mi({vertexShader:Bv,fragmentShader:zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new S(new Ue(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Hv extends ks{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,d=null,u=null,h=null,f=null,g=null;const v=new kv,p=e.getContextAttributes();let m=null,x=null;const y=[],E=[],I=new Bt;let P=null;const C=new Fn;C.layers.enable(1),C.viewport=new Fe;const B=new Fn;B.layers.enable(2),B.viewport=new Fe;const j=[C,B],_=new Fv;_.layers.enable(1),_.layers.enable(2);let b=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let vt=y[tt];return vt===void 0&&(vt=new Lc,y[tt]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(tt){let vt=y[tt];return vt===void 0&&(vt=new Lc,y[tt]=vt),vt.getGripSpace()},this.getHand=function(tt){let vt=y[tt];return vt===void 0&&(vt=new Lc,y[tt]=vt),vt.getHandSpace()};function O(tt){const vt=E.indexOf(tt.inputSource);if(vt===-1)return;const It=y[vt];It!==void 0&&(It.update(tt.inputSource,tt.frame,l||r),It.dispatchEvent({type:tt.type,data:tt.inputSource}))}function z(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",K);for(let tt=0;tt<y.length;tt++){const vt=E[tt];vt!==null&&(E[tt]=null,y[tt].disconnect(vt))}b=null,D=null,v.reset(),t.setRenderTarget(m),f=null,h=null,u=null,s=null,x=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){o=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){a=tt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(tt){l=tt},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(tt){if(s=tt,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",z),s.addEventListener("inputsourceschange",K),p.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){const vt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ps(f.framebufferWidth,f.framebufferHeight,{format:fi,type:Hi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let vt=null,It=null,Nt=null;p.depth&&(Nt=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=p.stencil?Ao:vo,It=p.stencil?To:Os);const oe={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:o};u=new XRWebGLBinding(s,e),h=u.createProjectionLayer(oe),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new ps(h.textureWidth,h.textureHeight,{format:fi,type:Hi,depthTexture:new Of(h.textureWidth,h.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(tt){for(let vt=0;vt<tt.removed.length;vt++){const It=tt.removed[vt],Nt=E.indexOf(It);Nt>=0&&(E[Nt]=null,y[Nt].disconnect(It))}for(let vt=0;vt<tt.added.length;vt++){const It=tt.added[vt];let Nt=E.indexOf(It);if(Nt===-1){for(let $t=0;$t<y.length;$t++)if($t>=E.length){E.push(It),Nt=$t;break}else if(E[$t]===null){E[$t]=It,Nt=$t;break}if(Nt===-1)break}const oe=y[Nt];oe&&oe.connect(It)}}const F=new L,J=new L;function W(tt,vt,It){F.setFromMatrixPosition(vt.matrixWorld),J.setFromMatrixPosition(It.matrixWorld);const Nt=F.distanceTo(J),oe=vt.projectionMatrix.elements,$t=It.projectionMatrix.elements,fe=oe[14]/(oe[10]-1),_e=oe[14]/(oe[10]+1),de=(oe[9]+1)/oe[5],T=(oe[9]-1)/oe[5],ut=(oe[8]-1)/oe[0],et=($t[8]+1)/$t[0],st=fe*ut,lt=fe*et,wt=Nt/(-ut+et),At=wt*-ut;if(vt.matrixWorld.decompose(tt.position,tt.quaternion,tt.scale),tt.translateX(At),tt.translateZ(wt),tt.matrixWorld.compose(tt.position,tt.quaternion,tt.scale),tt.matrixWorldInverse.copy(tt.matrixWorld).invert(),oe[10]===-1)tt.projectionMatrix.copy(vt.projectionMatrix),tt.projectionMatrixInverse.copy(vt.projectionMatrixInverse);else{const R=fe+wt,w=_e+wt,U=st-At,rt=lt+(Nt-At),ft=de*_e/w*R,ct=T*_e/w*R;tt.projectionMatrix.makePerspective(U,rt,ft,ct,R,w),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert()}}function ht(tt,vt){vt===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(vt.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(s===null)return;let vt=tt.near,It=tt.far;v.texture!==null&&(v.depthNear>0&&(vt=v.depthNear),v.depthFar>0&&(It=v.depthFar)),_.near=B.near=C.near=vt,_.far=B.far=C.far=It,(b!==_.near||D!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),b=_.near,D=_.far);const Nt=tt.parent,oe=_.cameras;ht(_,Nt);for(let $t=0;$t<oe.length;$t++)ht(oe[$t],Nt);oe.length===2?W(_,C,B):_.projectionMatrix.copy(C.projectionMatrix),Mt(tt,_,Nt)};function Mt(tt,vt,It){It===null?tt.matrix.copy(vt.matrixWorld):(tt.matrix.copy(It.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(vt.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(vt.projectionMatrix),tt.projectionMatrixInverse.copy(vt.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Ro*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(tt){c=tt,h!==null&&(h.fixedFoveation=tt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=tt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Ct=null;function Kt(tt,vt){if(d=vt.getViewerPose(l||r),g=vt,d!==null){const It=d.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Nt=!1;It.length!==_.cameras.length&&(_.cameras.length=0,Nt=!0);for(let $t=0;$t<It.length;$t++){const fe=It[$t];let _e=null;if(f!==null)_e=f.getViewport(fe);else{const T=u.getViewSubImage(h,fe);_e=T.viewport,$t===0&&(t.setRenderTargetTextures(x,T.colorTexture,h.ignoreDepthValues?void 0:T.depthStencilTexture),t.setRenderTarget(x))}let de=j[$t];de===void 0&&(de=new Fn,de.layers.enable($t),de.viewport=new Fe,j[$t]=de),de.matrix.fromArray(fe.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(fe.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(_e.x,_e.y,_e.width,_e.height),$t===0&&(_.matrix.copy(de.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Nt===!0&&_.cameras.push(de)}const oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")){const $t=u.getDepthInformation(It[0]);$t&&$t.isValid&&$t.texture&&v.init(t,$t,s.renderState)}}for(let It=0;It<y.length;It++){const Nt=E[It],oe=y[It];Nt!==null&&oe!==void 0&&oe.update(Nt,vt,l||r)}Ct&&Ct(tt,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),g=null}const te=new Nf;te.setAnimationLoop(Kt),this.setAnimationLoop=function(tt){Ct=tt},this.dispose=function(){}}}const As=new yi,Vv=new We;function Gv(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,If(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,y,E){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),u(p,m)):m.isMeshPhongMaterial?(o(p,m),d(p,m)):m.isMeshStandardMaterial?(o(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,E)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),v(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,x,y):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===On&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===On&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=t.get(m),y=x.envMap,E=x.envMapRotation;y&&(p.envMap.value=y,As.copy(E),As.x*=-1,As.y*=-1,As.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),p.envMapRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(As)),p.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,y){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=y*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===On&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wv(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){const E=y.program;n.uniformBlockBinding(x,E)}function l(x,y){let E=s[x.id];E===void 0&&(g(x),E=d(x),s[x.id]=E,x.addEventListener("dispose",p));const I=y.program;n.updateUBOMapping(x,I);const P=t.render.frame;o[x.id]!==P&&(h(x),o[x.id]=P)}function d(x){const y=u();x.__bindingPointIndex=y;const E=i.createBuffer(),I=x.__size,P=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,I,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,E),E}function u(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const y=s[x.id],E=x.uniforms,I=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let P=0,C=E.length;P<C;P++){const B=Array.isArray(E[P])?E[P]:[E[P]];for(let j=0,_=B.length;j<_;j++){const b=B[j];if(f(b,P,j,I)===!0){const D=b.__offset,O=Array.isArray(b.value)?b.value:[b.value];let z=0;for(let K=0;K<O.length;K++){const F=O[K],J=v(F);typeof F=="number"||typeof F=="boolean"?(b.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,D+z,b.__data)):F.isMatrix3?(b.__data[0]=F.elements[0],b.__data[1]=F.elements[1],b.__data[2]=F.elements[2],b.__data[3]=0,b.__data[4]=F.elements[3],b.__data[5]=F.elements[4],b.__data[6]=F.elements[5],b.__data[7]=0,b.__data[8]=F.elements[6],b.__data[9]=F.elements[7],b.__data[10]=F.elements[8],b.__data[11]=0):(F.toArray(b.__data,z),z+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,y,E,I){const P=x.value,C=y+"_"+E;if(I[C]===void 0)return typeof P=="number"||typeof P=="boolean"?I[C]=P:I[C]=P.clone(),!0;{const B=I[C];if(typeof P=="number"||typeof P=="boolean"){if(B!==P)return I[C]=P,!0}else if(B.equals(P)===!1)return B.copy(P),!0}return!1}function g(x){const y=x.uniforms;let E=0;const I=16;for(let C=0,B=y.length;C<B;C++){const j=Array.isArray(y[C])?y[C]:[y[C]];for(let _=0,b=j.length;_<b;_++){const D=j[_],O=Array.isArray(D.value)?D.value:[D.value];for(let z=0,K=O.length;z<K;z++){const F=O[z],J=v(F),W=E%I,ht=W%J.boundary,Mt=W+ht;E+=ht,Mt!==0&&I-Mt<J.storage&&(E+=I-Mt),D.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=E,E+=J.storage}}}const P=E%I;return P>0&&(E+=I-P),x.__size=E,x.__cache={},this}function v(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function p(x){const y=x.target;y.removeEventListener("dispose",p);const E=r.indexOf(y.__bindingPointIndex);r.splice(E,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete o[y.id]}function m(){for(const x in s)i.deleteBuffer(s[x]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class Xv{constructor(t={}){const{canvas:e=L0(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=r;const f=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const m=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this.toneMapping=ds,this.toneMappingExposure=1;const y=this;let E=!1,I=0,P=0,C=null,B=-1,j=null;const _=new Fe,b=new Fe;let D=null;const O=new ae(0);let z=0,K=e.width,F=e.height,J=1,W=null,ht=null;const Mt=new Fe(0,0,K,F),Ct=new Fe(0,0,K,F);let Kt=!1;const te=new Zl;let tt=!1,vt=!1;const It=new We,Nt=new We,oe=new L,$t=new Fe,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _e=!1;function de(){return C===null?J:1}let T=n;function ut(M,H){return e.getContext(M,H)}try{const M={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${zl}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",mt,!1),e.addEventListener("webglcontextcreationerror",$,!1),T===null){const H="webgl2";if(T=ut(H,M),T===null)throw ut(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let et,st,lt,wt,At,R,w,U,rt,ft,ct,Ft,Pt,at,le,yt,dt,it,xt,pt,Wt,Lt,re,k;function St(){et=new Z_(T),et.init(),Lt=new Nv(T,et),st=new W_(T,et,t,Lt),lt=new Lv(T),st.reverseDepthBuffer&&lt.buffers.depth.setReversed(!0),wt=new Q_(T),At=new _v,R=new Uv(T,et,lt,At,st,Lt,wt),w=new q_(y),U=new K_(y),rt=new rm(T),re=new V_(T,rt),ft=new J_(T,rt,wt,re),ct=new e1(T,ft,rt,wt),xt=new t1(T,st,R),yt=new X_(At),Ft=new gv(y,w,U,et,st,re,yt),Pt=new Gv(y,At),at=new xv,le=new Ev(et),it=new H_(y,w,U,lt,ct,h,c),dt=new Pv(y,ct,st),k=new Wv(T,wt,st,lt),pt=new G_(T,et,wt),Wt=new j_(T,et,wt),wt.programs=Ft.programs,y.capabilities=st,y.extensions=et,y.properties=At,y.renderLists=at,y.shadowMap=dt,y.state=lt,y.info=wt}St();const V=new Hv(y,T);this.xr=V,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){const M=et.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=et.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return J},this.setPixelRatio=function(M){M!==void 0&&(J=M,this.setSize(K,F,!1))},this.getSize=function(M){return M.set(K,F)},this.setSize=function(M,H,Y=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=M,F=H,e.width=Math.floor(M*J),e.height=Math.floor(H*J),Y===!0&&(e.style.width=M+"px",e.style.height=H+"px"),this.setViewport(0,0,M,H)},this.getDrawingBufferSize=function(M){return M.set(K*J,F*J).floor()},this.setDrawingBufferSize=function(M,H,Y){K=M,F=H,J=Y,e.width=Math.floor(M*Y),e.height=Math.floor(H*Y),this.setViewport(0,0,M,H)},this.getCurrentViewport=function(M){return M.copy(_)},this.getViewport=function(M){return M.copy(Mt)},this.setViewport=function(M,H,Y,X){M.isVector4?Mt.set(M.x,M.y,M.z,M.w):Mt.set(M,H,Y,X),lt.viewport(_.copy(Mt).multiplyScalar(J).round())},this.getScissor=function(M){return M.copy(Ct)},this.setScissor=function(M,H,Y,X){M.isVector4?Ct.set(M.x,M.y,M.z,M.w):Ct.set(M,H,Y,X),lt.scissor(b.copy(Ct).multiplyScalar(J).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(M){lt.setScissorTest(Kt=M)},this.setOpaqueSort=function(M){W=M},this.setTransparentSort=function(M){ht=M},this.getClearColor=function(M){return M.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor.apply(it,arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha.apply(it,arguments)},this.clear=function(M=!0,H=!0,Y=!0){let X=0;if(M){let G=!1;if(C!==null){const bt=C.texture.format;G=bt===Xl||bt===Wl||bt===Gl}if(G){const bt=C.texture.type,Dt=bt===Hi||bt===Os||bt===hr||bt===To||bt===Hl||bt===Vl,kt=it.getClearColor(),Ht=it.getClearAlpha(),jt=kt.r,Qt=kt.g,Xt=kt.b;Dt?(f[0]=jt,f[1]=Qt,f[2]=Xt,f[3]=Ht,T.clearBufferuiv(T.COLOR,0,f)):(g[0]=jt,g[1]=Qt,g[2]=Xt,g[3]=Ht,T.clearBufferiv(T.COLOR,0,g))}else X|=T.COLOR_BUFFER_BIT}H&&(X|=T.DEPTH_BUFFER_BIT,T.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),Y&&(X|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",mt,!1),e.removeEventListener("webglcontextcreationerror",$,!1),at.dispose(),le.dispose(),At.dispose(),w.dispose(),U.dispose(),ct.dispose(),re.dispose(),k.dispose(),Ft.dispose(),V.dispose(),V.removeEventListener("sessionstart",Te),V.removeEventListener("sessionend",He),Ve.stop()};function Q(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),E=!0}function mt(){console.log("THREE.WebGLRenderer: Context Restored."),E=!1;const M=wt.autoReset,H=dt.enabled,Y=dt.autoUpdate,X=dt.needsUpdate,G=dt.type;St(),wt.autoReset=M,dt.enabled=H,dt.autoUpdate=Y,dt.needsUpdate=X,dt.type=G}function $(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function _t(M){const H=M.target;H.removeEventListener("dispose",_t),Gt(H)}function Gt(M){se(M),At.remove(M)}function se(M){const H=At.get(M).programs;H!==void 0&&(H.forEach(function(Y){Ft.releaseProgram(Y)}),M.isShaderMaterial&&Ft.releaseShaderCache(M))}this.renderBufferDirect=function(M,H,Y,X,G,bt){H===null&&(H=fe);const Dt=G.isMesh&&G.matrixWorld.determinant()<0,kt=Ae(M,H,Y,X,G);lt.setMaterial(X,Dt);let Ht=Y.index,jt=1;if(X.wireframe===!0){if(Ht=ft.getWireframeAttribute(Y),Ht===void 0)return;jt=2}const Qt=Y.drawRange,Xt=Y.attributes.position;let Ee=Qt.start*jt,De=(Qt.start+Qt.count)*jt;bt!==null&&(Ee=Math.max(Ee,bt.start*jt),De=Math.min(De,(bt.start+bt.count)*jt)),Ht!==null?(Ee=Math.max(Ee,0),De=Math.min(De,Ht.count)):Xt!=null&&(Ee=Math.max(Ee,0),De=Math.min(De,Xt.count));const ze=De-Ee;if(ze<0||ze===1/0)return;re.setup(G,X,kt,Y,Ht);let en,Me=pt;if(Ht!==null&&(en=rt.get(Ht),Me=Wt,Me.setIndex(en)),G.isMesh)X.wireframe===!0?(lt.setLineWidth(X.wireframeLinewidth*de()),Me.setMode(T.LINES)):Me.setMode(T.TRIANGLES);else if(G.isLine){let qt=X.linewidth;qt===void 0&&(qt=1),lt.setLineWidth(qt*de()),G.isLineSegments?Me.setMode(T.LINES):G.isLineLoop?Me.setMode(T.LINE_LOOP):Me.setMode(T.LINE_STRIP)}else G.isPoints?Me.setMode(T.POINTS):G.isSprite&&Me.setMode(T.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)Me.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))Me.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const qt=G._multiDrawStarts,un=G._multiDrawCounts,Pe=G._multiDrawCount,In=Ht?rt.get(Ht).bytesPerElement:1,Ei=At.get(X).currentProgram.getUniforms();for(let Sn=0;Sn<Pe;Sn++)Ei.setValue(T,"_gl_DrawID",Sn),Me.render(qt[Sn]/In,un[Sn])}else if(G.isInstancedMesh)Me.renderInstances(Ee,ze,G.count);else if(Y.isInstancedBufferGeometry){const qt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,un=Math.min(Y.instanceCount,qt);Me.renderInstances(Ee,ze,un)}else Me.render(Ee,ze)};function Zt(M,H,Y){M.transparent===!0&&M.side===rn&&M.forceSinglePass===!1?(M.side=On,M.needsUpdate=!0,je(M,H,Y),M.side=fs,M.needsUpdate=!0,je(M,H,Y),M.side=rn):je(M,H,Y)}this.compile=function(M,H,Y=null){Y===null&&(Y=M),p=le.get(Y),p.init(H),x.push(p),Y.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),M!==Y&&M.traverseVisible(function(G){G.isLight&&G.layers.test(H.layers)&&(p.pushLight(G),G.castShadow&&p.pushShadow(G))}),p.setupLights();const X=new Set;return M.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const bt=G.material;if(bt)if(Array.isArray(bt))for(let Dt=0;Dt<bt.length;Dt++){const kt=bt[Dt];Zt(kt,Y,G),X.add(kt)}else Zt(bt,Y,G),X.add(bt)}),x.pop(),p=null,X},this.compileAsync=function(M,H,Y=null){const X=this.compile(M,H,Y);return new Promise(G=>{function bt(){if(X.forEach(function(Dt){At.get(Dt).currentProgram.isReady()&&X.delete(Dt)}),X.size===0){G(M);return}setTimeout(bt,10)}et.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let he=null;function Ze(M){he&&he(M)}function Te(){Ve.stop()}function He(){Ve.start()}const Ve=new Nf;Ve.setAnimationLoop(Ze),typeof self<"u"&&Ve.setContext(self),this.setAnimationLoop=function(M){he=M,V.setAnimationLoop(M),M===null?Ve.stop():Ve.start()},V.addEventListener("sessionstart",Te),V.addEventListener("sessionend",He),this.render=function(M,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(H),H=V.getCamera()),M.isScene===!0&&M.onBeforeRender(y,M,H,C),p=le.get(M,x.length),p.init(H),x.push(p),Nt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),te.setFromProjectionMatrix(Nt),vt=this.localClippingEnabled,tt=yt.init(this.clippingPlanes,vt),v=at.get(M,m.length),v.init(),m.push(v),V.enabled===!0&&V.isPresenting===!0){const bt=y.xr.getDepthSensingMesh();bt!==null&&zn(bt,H,-1/0,y.sortObjects)}zn(M,H,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(W,ht),_e=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,_e&&it.addToRenderList(v,M),this.info.render.frame++,tt===!0&&yt.beginShadows();const Y=p.state.shadowsArray;dt.render(Y,M,H),tt===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=v.opaque,G=v.transmissive;if(p.setupLights(),H.isArrayCamera){const bt=H.cameras;if(G.length>0)for(let Dt=0,kt=bt.length;Dt<kt;Dt++){const Ht=bt[Dt];Gn(X,G,M,Ht)}_e&&it.render(M);for(let Dt=0,kt=bt.length;Dt<kt;Dt++){const Ht=bt[Dt];Vn(v,M,Ht,Ht.viewport)}}else G.length>0&&Gn(X,G,M,H),_e&&it.render(M),Vn(v,M,H);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),M.isScene===!0&&M.onAfterRender(y,M,H),re.resetDefaultState(),B=-1,j=null,x.pop(),x.length>0?(p=x[x.length-1],tt===!0&&yt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function zn(M,H,Y,X){if(M.visible===!1)return;if(M.layers.test(H.layers)){if(M.isGroup)Y=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(H);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||te.intersectsSprite(M)){X&&$t.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Nt);const Dt=ct.update(M),kt=M.material;kt.visible&&v.push(M,Dt,kt,Y,$t.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||te.intersectsObject(M))){const Dt=ct.update(M),kt=M.material;if(X&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),$t.copy(M.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),$t.copy(Dt.boundingSphere.center)),$t.applyMatrix4(M.matrixWorld).applyMatrix4(Nt)),Array.isArray(kt)){const Ht=Dt.groups;for(let jt=0,Qt=Ht.length;jt<Qt;jt++){const Xt=Ht[jt],Ee=kt[Xt.materialIndex];Ee&&Ee.visible&&v.push(M,Dt,Ee,Y,$t.z,Xt)}}else kt.visible&&v.push(M,Dt,kt,Y,$t.z,null)}}const bt=M.children;for(let Dt=0,kt=bt.length;Dt<kt;Dt++)zn(bt[Dt],H,Y,X)}function Vn(M,H,Y,X){const G=M.opaque,bt=M.transmissive,Dt=M.transparent;p.setupLightsView(Y),tt===!0&&yt.setGlobalState(y.clippingPlanes,Y),X&&lt.viewport(_.copy(X)),G.length>0&&ve(G,H,Y),bt.length>0&&ve(bt,H,Y),Dt.length>0&&ve(Dt,H,Y),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Gn(M,H,Y,X){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new ps(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?Io:Hi,minFilter:Ns,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));const bt=p.state.transmissionRenderTarget[X.id],Dt=X.viewport||_;bt.setSize(Dt.z,Dt.w);const kt=y.getRenderTarget();y.setRenderTarget(bt),y.getClearColor(O),z=y.getClearAlpha(),z<1&&y.setClearColor(16777215,.5),y.clear(),_e&&it.render(Y);const Ht=y.toneMapping;y.toneMapping=ds;const jt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),tt===!0&&yt.setGlobalState(y.clippingPlanes,X),ve(M,Y,X),R.updateMultisampleRenderTarget(bt),R.updateRenderTargetMipmap(bt),et.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Xt=0,Ee=H.length;Xt<Ee;Xt++){const De=H[Xt],ze=De.object,en=De.geometry,Me=De.material,qt=De.group;if(Me.side===rn&&ze.layers.test(X.layers)){const un=Me.side;Me.side=On,Me.needsUpdate=!0,hn(ze,Y,X,en,Me,qt),Me.side=un,Me.needsUpdate=!0,Qt=!0}}Qt===!0&&(R.updateMultisampleRenderTarget(bt),R.updateRenderTargetMipmap(bt))}y.setRenderTarget(kt),y.setClearColor(O,z),jt!==void 0&&(X.viewport=jt),y.toneMapping=Ht}function ve(M,H,Y){const X=H.isScene===!0?H.overrideMaterial:null;for(let G=0,bt=M.length;G<bt;G++){const Dt=M[G],kt=Dt.object,Ht=Dt.geometry,jt=X===null?Dt.material:X,Qt=Dt.group;kt.layers.test(Y.layers)&&hn(kt,H,Y,Ht,jt,Qt)}}function hn(M,H,Y,X,G,bt){M.onBeforeRender(y,H,Y,X,G,bt),M.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),G.onBeforeRender(y,H,Y,X,M,bt),G.transparent===!0&&G.side===rn&&G.forceSinglePass===!1?(G.side=On,G.needsUpdate=!0,y.renderBufferDirect(Y,H,X,G,M,bt),G.side=fs,G.needsUpdate=!0,y.renderBufferDirect(Y,H,X,G,M,bt),G.side=rn):y.renderBufferDirect(Y,H,X,G,M,bt),M.onAfterRender(y,H,Y,X,G,bt)}function je(M,H,Y){H.isScene!==!0&&(H=fe);const X=At.get(M),G=p.state.lights,bt=p.state.shadowsArray,Dt=G.state.version,kt=Ft.getParameters(M,G.state,bt,H,Y),Ht=Ft.getProgramCacheKey(kt);let jt=X.programs;X.environment=M.isMeshStandardMaterial?H.environment:null,X.fog=H.fog,X.envMap=(M.isMeshStandardMaterial?U:w).get(M.envMap||X.environment),X.envMapRotation=X.environment!==null&&M.envMap===null?H.environmentRotation:M.envMapRotation,jt===void 0&&(M.addEventListener("dispose",_t),jt=new Map,X.programs=jt);let Qt=jt.get(Ht);if(Qt!==void 0){if(X.currentProgram===Qt&&X.lightsStateVersion===Dt)return be(M,kt),Qt}else kt.uniforms=Ft.getUniforms(M),M.onBeforeCompile(kt,y),Qt=Ft.acquireProgram(kt,Ht),jt.set(Ht,Qt),X.uniforms=kt.uniforms;const Xt=X.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Xt.clippingPlanes=yt.uniform),be(M,kt),X.needsLights=Rt(M),X.lightsStateVersion=Dt,X.needsLights&&(Xt.ambientLightColor.value=G.state.ambient,Xt.lightProbe.value=G.state.probe,Xt.directionalLights.value=G.state.directional,Xt.directionalLightShadows.value=G.state.directionalShadow,Xt.spotLights.value=G.state.spot,Xt.spotLightShadows.value=G.state.spotShadow,Xt.rectAreaLights.value=G.state.rectArea,Xt.ltc_1.value=G.state.rectAreaLTC1,Xt.ltc_2.value=G.state.rectAreaLTC2,Xt.pointLights.value=G.state.point,Xt.pointLightShadows.value=G.state.pointShadow,Xt.hemisphereLights.value=G.state.hemi,Xt.directionalShadowMap.value=G.state.directionalShadowMap,Xt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Xt.spotShadowMap.value=G.state.spotShadowMap,Xt.spotLightMatrix.value=G.state.spotLightMatrix,Xt.spotLightMap.value=G.state.spotLightMap,Xt.pointShadowMap.value=G.state.pointShadowMap,Xt.pointShadowMatrix.value=G.state.pointShadowMatrix),X.currentProgram=Qt,X.uniformsList=null,Qt}function yn(M){if(M.uniformsList===null){const H=M.currentProgram.getUniforms();M.uniformsList=la.seqWithValue(H.seq,M.uniforms)}return M.uniformsList}function be(M,H){const Y=At.get(M);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function Ae(M,H,Y,X,G){H.isScene!==!0&&(H=fe),R.resetTextureUnits();const bt=H.fog,Dt=X.isMeshStandardMaterial?H.environment:null,kt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:gs,Ht=(X.isMeshStandardMaterial?U:w).get(X.envMap||Dt),jt=X.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Qt=!!Y.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Xt=!!Y.morphAttributes.position,Ee=!!Y.morphAttributes.normal,De=!!Y.morphAttributes.color;let ze=ds;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ze=y.toneMapping);const en=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Me=en!==void 0?en.length:0,qt=At.get(X),un=p.state.lights;if(tt===!0&&(vt===!0||M!==j)){const nn=M===j&&X.id===B;yt.setState(X,M,nn)}let Pe=!1;X.version===qt.__version?(qt.needsLights&&qt.lightsStateVersion!==un.state.version||qt.outputColorSpace!==kt||G.isBatchedMesh&&qt.batching===!1||!G.isBatchedMesh&&qt.batching===!0||G.isBatchedMesh&&qt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&qt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&qt.instancing===!1||!G.isInstancedMesh&&qt.instancing===!0||G.isSkinnedMesh&&qt.skinning===!1||!G.isSkinnedMesh&&qt.skinning===!0||G.isInstancedMesh&&qt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&qt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&qt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&qt.instancingMorph===!1&&G.morphTexture!==null||qt.envMap!==Ht||X.fog===!0&&qt.fog!==bt||qt.numClippingPlanes!==void 0&&(qt.numClippingPlanes!==yt.numPlanes||qt.numIntersection!==yt.numIntersection)||qt.vertexAlphas!==jt||qt.vertexTangents!==Qt||qt.morphTargets!==Xt||qt.morphNormals!==Ee||qt.morphColors!==De||qt.toneMapping!==ze||qt.morphTargetsCount!==Me)&&(Pe=!0):(Pe=!0,qt.__version=X.version);let In=qt.currentProgram;Pe===!0&&(In=je(X,H,G));let Ei=!1,Sn=!1,Vs=!1;const Qe=In.getUniforms(),ii=qt.uniforms;if(lt.useProgram(In.program)&&(Ei=!0,Sn=!0,Vs=!0),X.id!==B&&(B=X.id,Sn=!0),Ei||j!==M){st.reverseDepthBuffer?(It.copy(M.projectionMatrix),U0(It),N0(It),Qe.setValue(T,"projectionMatrix",It)):Qe.setValue(T,"projectionMatrix",M.projectionMatrix),Qe.setValue(T,"viewMatrix",M.matrixWorldInverse);const nn=Qe.map.cameraPosition;nn!==void 0&&nn.setValue(T,oe.setFromMatrixPosition(M.matrixWorld)),st.logarithmicDepthBuffer&&Qe.setValue(T,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Qe.setValue(T,"isOrthographic",M.isOrthographicCamera===!0),j!==M&&(j=M,Sn=!0,Vs=!0)}if(G.isSkinnedMesh){Qe.setOptional(T,G,"bindMatrix"),Qe.setOptional(T,G,"bindMatrixInverse");const nn=G.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Qe.setValue(T,"boneTexture",nn.boneTexture,R))}G.isBatchedMesh&&(Qe.setOptional(T,G,"batchingTexture"),Qe.setValue(T,"batchingTexture",G._matricesTexture,R),Qe.setOptional(T,G,"batchingIdTexture"),Qe.setValue(T,"batchingIdTexture",G._indirectTexture,R),Qe.setOptional(T,G,"batchingColorTexture"),G._colorsTexture!==null&&Qe.setValue(T,"batchingColorTexture",G._colorsTexture,R));const kn=Y.morphAttributes;if((kn.position!==void 0||kn.normal!==void 0||kn.color!==void 0)&&xt.update(G,Y,In),(Sn||qt.receiveShadow!==G.receiveShadow)&&(qt.receiveShadow=G.receiveShadow,Qe.setValue(T,"receiveShadow",G.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(ii.envMap.value=Ht,ii.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&H.environment!==null&&(ii.envMapIntensity.value=H.environmentIntensity),Sn&&(Qe.setValue(T,"toneMappingExposure",y.toneMappingExposure),qt.needsLights&&Ce(ii,Vs),bt&&X.fog===!0&&Pt.refreshFogUniforms(ii,bt),Pt.refreshMaterialUniforms(ii,X,J,F,p.state.transmissionRenderTarget[M.id]),la.upload(T,yn(qt),ii,R)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(la.upload(T,yn(qt),ii,R),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Qe.setValue(T,"center",G.center),Qe.setValue(T,"modelViewMatrix",G.modelViewMatrix),Qe.setValue(T,"normalMatrix",G.normalMatrix),Qe.setValue(T,"modelMatrix",G.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const nn=X.uniformsGroups;for(let Jn=0,Oa=nn.length;Jn<Oa;Jn++){const Fo=nn[Jn];k.update(Fo,In),k.bind(Fo,In)}}return In}function Ce(M,H){M.ambientLightColor.needsUpdate=H,M.lightProbe.needsUpdate=H,M.directionalLights.needsUpdate=H,M.directionalLightShadows.needsUpdate=H,M.pointLights.needsUpdate=H,M.pointLightShadows.needsUpdate=H,M.spotLights.needsUpdate=H,M.spotLightShadows.needsUpdate=H,M.rectAreaLights.needsUpdate=H,M.hemisphereLights.needsUpdate=H}function Rt(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(M,H,Y){At.get(M.texture).__webglTexture=H,At.get(M.depthTexture).__webglTexture=Y;const X=At.get(M);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=Y===void 0,X.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,H){const Y=At.get(M);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(M,H=0,Y=0){C=M,I=H,P=Y;let X=!0,G=null,bt=!1,Dt=!1;if(M){const Ht=At.get(M);if(Ht.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(T.FRAMEBUFFER,null),X=!1;else if(Ht.__webglFramebuffer===void 0)R.setupRenderTarget(M);else if(Ht.__hasExternalTextures)R.rebindTextures(M,At.get(M.texture).__webglTexture,At.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Xt=M.depthTexture;if(Ht.__boundDepthTexture!==Xt){if(Xt!==null&&At.has(Xt)&&(M.width!==Xt.image.width||M.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(M)}}const jt=M.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Dt=!0);const Qt=At.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Qt[H])?G=Qt[H][Y]:G=Qt[H],bt=!0):M.samples>0&&R.useMultisampledRTT(M)===!1?G=At.get(M).__webglMultisampledFramebuffer:Array.isArray(Qt)?G=Qt[Y]:G=Qt,_.copy(M.viewport),b.copy(M.scissor),D=M.scissorTest}else _.copy(Mt).multiplyScalar(J).floor(),b.copy(Ct).multiplyScalar(J).floor(),D=Kt;if(lt.bindFramebuffer(T.FRAMEBUFFER,G)&&X&&lt.drawBuffers(M,G),lt.viewport(_),lt.scissor(b),lt.setScissorTest(D),bt){const Ht=At.get(M.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ht.__webglTexture,Y)}else if(Dt){const Ht=At.get(M.texture),jt=H||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,Ht.__webglTexture,Y||0,jt)}B=-1},this.readRenderTargetPixels=function(M,H,Y,X,G,bt,Dt){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=At.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Dt!==void 0&&(kt=kt[Dt]),kt){lt.bindFramebuffer(T.FRAMEBUFFER,kt);try{const Ht=M.texture,jt=Ht.format,Qt=Ht.type;if(!st.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!st.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=M.width-X&&Y>=0&&Y<=M.height-G&&T.readPixels(H,Y,X,G,Lt.convert(jt),Lt.convert(Qt),bt)}finally{const Ht=C!==null?At.get(C).__webglFramebuffer:null;lt.bindFramebuffer(T.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(M,H,Y,X,G,bt,Dt){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=At.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Dt!==void 0&&(kt=kt[Dt]),kt){const Ht=M.texture,jt=Ht.format,Qt=Ht.type;if(!st.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!st.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=M.width-X&&Y>=0&&Y<=M.height-G){lt.bindFramebuffer(T.FRAMEBUFFER,kt);const Xt=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,Xt),T.bufferData(T.PIXEL_PACK_BUFFER,bt.byteLength,T.STREAM_READ),T.readPixels(H,Y,X,G,Lt.convert(jt),Lt.convert(Qt),0);const Ee=C!==null?At.get(C).__webglFramebuffer:null;lt.bindFramebuffer(T.FRAMEBUFFER,Ee);const De=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await D0(T,De,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,Xt),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,bt),T.deleteBuffer(Xt),T.deleteSync(De),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,H=null,Y=0){M.isTexture!==!0&&(ca("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,M=arguments[1]);const X=Math.pow(2,-Y),G=Math.floor(M.image.width*X),bt=Math.floor(M.image.height*X),Dt=H!==null?H.x:0,kt=H!==null?H.y:0;R.setTexture2D(M,0),T.copyTexSubImage2D(T.TEXTURE_2D,Y,0,0,Dt,kt,G,bt),lt.unbindTexture()},this.copyTextureToTexture=function(M,H,Y=null,X=null,G=0){M.isTexture!==!0&&(ca("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,M=arguments[1],H=arguments[2],G=arguments[3]||0,Y=null);let bt,Dt,kt,Ht,jt,Qt;Y!==null?(bt=Y.max.x-Y.min.x,Dt=Y.max.y-Y.min.y,kt=Y.min.x,Ht=Y.min.y):(bt=M.image.width,Dt=M.image.height,kt=0,Ht=0),X!==null?(jt=X.x,Qt=X.y):(jt=0,Qt=0);const Xt=Lt.convert(H.format),Ee=Lt.convert(H.type);R.setTexture2D(H,0),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,H.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,H.unpackAlignment);const De=T.getParameter(T.UNPACK_ROW_LENGTH),ze=T.getParameter(T.UNPACK_IMAGE_HEIGHT),en=T.getParameter(T.UNPACK_SKIP_PIXELS),Me=T.getParameter(T.UNPACK_SKIP_ROWS),qt=T.getParameter(T.UNPACK_SKIP_IMAGES),un=M.isCompressedTexture?M.mipmaps[G]:M.image;T.pixelStorei(T.UNPACK_ROW_LENGTH,un.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,un.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,kt),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ht),M.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,G,jt,Qt,bt,Dt,Xt,Ee,un.data):M.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,G,jt,Qt,un.width,un.height,Xt,un.data):T.texSubImage2D(T.TEXTURE_2D,G,jt,Qt,bt,Dt,Xt,Ee,un),T.pixelStorei(T.UNPACK_ROW_LENGTH,De),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ze),T.pixelStorei(T.UNPACK_SKIP_PIXELS,en),T.pixelStorei(T.UNPACK_SKIP_ROWS,Me),T.pixelStorei(T.UNPACK_SKIP_IMAGES,qt),G===0&&H.generateMipmaps&&T.generateMipmap(T.TEXTURE_2D),lt.unbindTexture()},this.copyTextureToTexture3D=function(M,H,Y=null,X=null,G=0){M.isTexture!==!0&&(ca("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,X=arguments[1]||null,M=arguments[2],H=arguments[3],G=arguments[4]||0);let bt,Dt,kt,Ht,jt,Qt,Xt,Ee,De;const ze=M.isCompressedTexture?M.mipmaps[G]:M.image;Y!==null?(bt=Y.max.x-Y.min.x,Dt=Y.max.y-Y.min.y,kt=Y.max.z-Y.min.z,Ht=Y.min.x,jt=Y.min.y,Qt=Y.min.z):(bt=ze.width,Dt=ze.height,kt=ze.depth,Ht=0,jt=0,Qt=0),X!==null?(Xt=X.x,Ee=X.y,De=X.z):(Xt=0,Ee=0,De=0);const en=Lt.convert(H.format),Me=Lt.convert(H.type);let qt;if(H.isData3DTexture)R.setTexture3D(H,0),qt=T.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)R.setTexture2DArray(H,0),qt=T.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,H.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,H.unpackAlignment);const un=T.getParameter(T.UNPACK_ROW_LENGTH),Pe=T.getParameter(T.UNPACK_IMAGE_HEIGHT),In=T.getParameter(T.UNPACK_SKIP_PIXELS),Ei=T.getParameter(T.UNPACK_SKIP_ROWS),Sn=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,ze.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,ze.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Ht),T.pixelStorei(T.UNPACK_SKIP_ROWS,jt),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Qt),M.isDataTexture||M.isData3DTexture?T.texSubImage3D(qt,G,Xt,Ee,De,bt,Dt,kt,en,Me,ze.data):H.isCompressedArrayTexture?T.compressedTexSubImage3D(qt,G,Xt,Ee,De,bt,Dt,kt,en,ze.data):T.texSubImage3D(qt,G,Xt,Ee,De,bt,Dt,kt,en,Me,ze),T.pixelStorei(T.UNPACK_ROW_LENGTH,un),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,Pe),T.pixelStorei(T.UNPACK_SKIP_PIXELS,In),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ei),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Sn),G===0&&H.generateMipmaps&&T.generateMipmap(qt),lt.unbindTexture()},this.initRenderTarget=function(M){At.get(M).__webglFramebuffer===void 0&&R.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?R.setTextureCube(M,0):M.isData3DTexture?R.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?R.setTexture2DArray(M,0):R.setTexture2D(M,0),lt.unbindTexture()},this.resetState=function(){I=0,P=0,C=null,lt.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Yl?"display-p3":"srgb",e.unpackColorSpace=Ne.workingColorSpace===Ra?"display-p3":"srgb"}}class vr{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ae(t),this.near=e,this.far=n}clone(){return new vr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class jl extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class qv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ll,this.updateRanges=[],this.version=0,this.uuid=xi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=xi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Dn=new L;class Ma{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Oe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Oe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ui(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Oe(e,this.array),n=Oe(n,this.array),s=Oe(s,this.array),o=Oe(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new ni(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ma(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ul extends Lo{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let lo;const Ko=new L,ho=new L,uo=new L,fo=new Bt,Zo=new Bt,Vf=new We,qr=new L,Jo=new L,Yr=new L,Eu=new Bt,Dc=new Bt,Tu=new Bt;class Au extends dn{constructor(t=new Ul){if(super(),this.isSprite=!0,this.type="Sprite",lo===void 0){lo=new wn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qv(e,5);lo.setIndex([0,1,2,0,2,3]),lo.setAttribute("position",new Ma(n,3,0,!1)),lo.setAttribute("uv",new Ma(n,2,3,!1))}this.geometry=lo,this.material=t,this.center=new Bt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ho.setFromMatrixScale(this.matrixWorld),Vf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),uo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ho.multiplyScalar(-uo.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;$r(qr.set(-.5,-.5,0),uo,r,ho,s,o),$r(Jo.set(.5,-.5,0),uo,r,ho,s,o),$r(Yr.set(.5,.5,0),uo,r,ho,s,o),Eu.set(0,0),Dc.set(1,0),Tu.set(1,1);let a=t.ray.intersectTriangle(qr,Jo,Yr,!1,Ko);if(a===null&&($r(Jo.set(-.5,.5,0),uo,r,ho,s,o),Dc.set(0,1),a=t.ray.intersectTriangle(qr,Yr,Jo,!1,Ko),a===null))return;const c=t.ray.origin.distanceTo(Ko);c<t.near||c>t.far||e.push({distance:c,point:Ko.clone(),uv:ti.getInterpolation(Ko,qr,Jo,Yr,Eu,Dc,Tu,new Bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function $r(i,t,e,n,s,o){fo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Zo.x=o*fo.x-s*fo.y,Zo.y=s*fo.x+o*fo.y):Zo.copy(fo),i.copy(t),i.x+=Zo.x,i.y+=Zo.y,i.applyMatrix4(Vf)}class on extends Cn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const d=n[s],h=n[s+1]-d,f=(r-d)/h;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new Bt:new L);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,s=[],o=[],r=[],a=new L,c=new We;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new L)}o[0]=new L,r[0]=new L;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(vn(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(vn(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ql extends wi{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Bt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*d-f*u+this.aX,l=h*u+f*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Yv extends Ql{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function td(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,d,u){let h=(r-o)/l-(a-o)/(l+d)+(a-r)/d,f=(a-r)/d-(c-r)/(d+u)+(c-a)/u;h*=d,f*=d,s(r,a,h,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Kr=new L,Uc=new td,Nc=new td,Fc=new td;class Gf extends wi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%o]:(Kr.subVectors(s[0],s[1]).add(s[0]),l=Kr);const u=s[a%o],h=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(Kr.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=Kr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(d),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Uc.initNonuniformCatmullRom(l.x,u.x,h.x,d.x,g,v,p),Nc.initNonuniformCatmullRom(l.y,u.y,h.y,d.y,g,v,p),Fc.initNonuniformCatmullRom(l.z,u.z,h.z,d.z,g,v,p)}else this.curveType==="catmullrom"&&(Uc.initCatmullRom(l.x,u.x,h.x,d.x,this.tension),Nc.initCatmullRom(l.y,u.y,h.y,d.y,this.tension),Fc.initCatmullRom(l.z,u.z,h.z,d.z,this.tension));return n.set(Uc.calc(c),Nc.calc(c),Fc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Ru(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function $v(i,t){const e=1-i;return e*e*t}function Kv(i,t){return 2*(1-i)*i*t}function Zv(i,t){return i*i*t}function rr(i,t,e,n){return $v(i,t)+Kv(i,e)+Zv(i,n)}function Jv(i,t){const e=1-i;return e*e*e*t}function jv(i,t){const e=1-i;return 3*e*e*i*t}function Qv(i,t){return 3*(1-i)*i*i*t}function tx(i,t){return i*i*i*t}function ar(i,t,e,n,s){return Jv(i,t)+jv(i,e)+Qv(i,n)+tx(i,s)}class Wf extends wi{constructor(t=new Bt,e=new Bt,n=new Bt,s=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Bt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ar(t,s.x,o.x,r.x,a.x),ar(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ex extends wi{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ar(t,s.x,o.x,r.x,a.x),ar(t,s.y,o.y,r.y,a.y),ar(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xf extends wi{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class nx extends wi{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qf extends wi{constructor(t=new Bt,e=new Bt,n=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Bt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(rr(t,s.x,o.x,r.x),rr(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ix extends wi{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(rr(t,s.x,o.x,r.x),rr(t,s.y,o.y,r.y),rr(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yf extends wi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],d=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(Ru(a,c.x,l.x,d.x,u.x),Ru(a,c.y,l.y,d.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Bt().fromArray(s))}return this}}var Cu=Object.freeze({__proto__:null,ArcCurve:Yv,CatmullRomCurve3:Gf,CubicBezierCurve:Wf,CubicBezierCurve3:ex,EllipseCurve:Ql,LineCurve:Xf,LineCurve3:nx,QuadraticBezierCurve:qf,QuadraticBezierCurve3:ix,SplineCurve:Yf});class sx extends wi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cu[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Cu[s.type]().fromJSON(s))}return this}}class ox extends sx{constructor(t){super(),this.type="Path",this.currentPoint=new Bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Xf(this.currentPoint.clone(),new Bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new qf(this.currentPoint.clone(),new Bt(t,e),new Bt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new Wf(this.currentPoint.clone(),new Bt(t,e),new Bt(n,s),new Bt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Yf(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new Ql(t,e,n,s,o,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ed extends wn{constructor(t=[new Bt(0,-.5),new Bt(.5,0),new Bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=vn(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],d=1/e,u=new L,h=new Bt,f=new L,g=new L,v=new L;let p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=e;x++){const y=n+x*d*s,E=Math.sin(y),I=Math.cos(y);for(let P=0;P<=t.length-1;P++){u.x=t[P].x*E,u.y=t[P].y,u.z=t[P].x*I,r.push(u.x,u.y,u.z),h.x=x/e,h.y=P/(t.length-1),a.push(h.x,h.y);const C=c[3*P+0]*E,B=c[3*P+1],j=c[3*P+0]*I;l.push(C,B,j)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const E=y+x*t.length,I=E,P=E+t.length,C=E+t.length+1,B=E+1;o.push(I,P,B),o.push(C,B,P)}this.setIndex(o),this.setAttribute("position",new Ke(r,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ed(t.points,t.segments,t.phiStart,t.phiLength)}}class Yn extends ed{constructor(t=1,e=1,n=4,s=8){const o=new ox;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Yn(t.radius,t.length,t.capSegments,t.radialSegments)}}class Vi extends wn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new L,d=new Bt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){const f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(r[h]/t+1)/2,d.y=(r[h+1]/t+1)/2,c.push(d.x,d.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class gt extends wn{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const d=[],u=[],h=[],f=[];let g=0;const v=[],p=n/2;let m=0;x(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(f,2));function x(){const E=new L,I=new L;let P=0;const C=(e-t)/n;for(let B=0;B<=o;B++){const j=[],_=B/o,b=_*(e-t)+t;for(let D=0;D<=s;D++){const O=D/s,z=O*c+a,K=Math.sin(z),F=Math.cos(z);I.x=b*K,I.y=-_*n+p,I.z=b*F,u.push(I.x,I.y,I.z),E.set(K,C,F).normalize(),h.push(E.x,E.y,E.z),f.push(O,1-_),j.push(g++)}v.push(j)}for(let B=0;B<s;B++)for(let j=0;j<o;j++){const _=v[j][B],b=v[j+1][B],D=v[j+1][B+1],O=v[j][B+1];t>0&&(d.push(_,b,O),P+=3),e>0&&(d.push(b,D,O),P+=3)}l.addGroup(m,P,0),m+=P}function y(E){const I=g,P=new Bt,C=new L;let B=0;const j=E===!0?t:e,_=E===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,p*_,0),h.push(0,_,0),f.push(.5,.5),g++;const b=g;for(let D=0;D<=s;D++){const z=D/s*c+a,K=Math.cos(z),F=Math.sin(z);C.x=j*F,C.y=p*_,C.z=j*K,u.push(C.x,C.y,C.z),h.push(0,_,0),P.x=K*.5+.5,P.y=F*.5*_+.5,f.push(P.x,P.y),g++}for(let D=0;D<s;D++){const O=I+D,z=b+D;E===!0?d.push(z,z+1,O):d.push(z+1,z,O),B+=3}l.addGroup(m,B,E===!0?1:2),m+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Kn extends gt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Kn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class nd extends wn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),d(),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(o.slice(),3)),this.setAttribute("uv",new Ke(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new L,E=new L,I=new L;for(let P=0;P<e.length;P+=3)f(e[P+0],y),f(e[P+1],E),f(e[P+2],I),c(y,E,I,x)}function c(x,y,E,I){const P=I+1,C=[];for(let B=0;B<=P;B++){C[B]=[];const j=x.clone().lerp(E,B/P),_=y.clone().lerp(E,B/P),b=P-B;for(let D=0;D<=b;D++)D===0&&B===P?C[B][D]=j:C[B][D]=j.clone().lerp(_,D/b)}for(let B=0;B<P;B++)for(let j=0;j<2*(P-B)-1;j++){const _=Math.floor(j/2);j%2===0?(h(C[B][_+1]),h(C[B+1][_]),h(C[B][_])):(h(C[B][_+1]),h(C[B+1][_+1]),h(C[B+1][_]))}}function l(x){const y=new L;for(let E=0;E<o.length;E+=3)y.x=o[E+0],y.y=o[E+1],y.z=o[E+2],y.normalize().multiplyScalar(x),o[E+0]=y.x,o[E+1]=y.y,o[E+2]=y.z}function d(){const x=new L;for(let y=0;y<o.length;y+=3){x.x=o[y+0],x.y=o[y+1],x.z=o[y+2];const E=p(x)/2/Math.PI+.5,I=m(x)/Math.PI+.5;r.push(E,1-I)}g(),u()}function u(){for(let x=0;x<r.length;x+=6){const y=r[x+0],E=r[x+2],I=r[x+4],P=Math.max(y,E,I),C=Math.min(y,E,I);P>.9&&C<.1&&(y<.2&&(r[x+0]+=1),E<.2&&(r[x+2]+=1),I<.2&&(r[x+4]+=1))}}function h(x){o.push(x.x,x.y,x.z)}function f(x,y){const E=x*3;y.x=t[E+0],y.y=t[E+1],y.z=t[E+2]}function g(){const x=new L,y=new L,E=new L,I=new L,P=new Bt,C=new Bt,B=new Bt;for(let j=0,_=0;j<o.length;j+=9,_+=6){x.set(o[j+0],o[j+1],o[j+2]),y.set(o[j+3],o[j+4],o[j+5]),E.set(o[j+6],o[j+7],o[j+8]),P.set(r[_+0],r[_+1]),C.set(r[_+2],r[_+3]),B.set(r[_+4],r[_+5]),I.copy(x).add(y).add(E).divideScalar(3);const b=p(I);v(P,_+0,x,b),v(C,_+2,y,b),v(B,_+4,E,b)}}function v(x,y,E,I){I<0&&x.x===1&&(r[y]=x.x-1),E.x===0&&E.z===0&&(r[y]=I/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nd(t.vertices,t.indices,t.radius,t.details)}}class Pa extends nd{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Pa(t.radius,t.detail)}}class Yt extends wn{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const d=[],u=new L,h=new L,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const x=[],y=m/n;let E=0;m===0&&r===0?E=.5/e:m===n&&c===Math.PI&&(E=-.5/e);for(let I=0;I<=e;I++){const P=I/e;u.x=-t*Math.cos(s+P*o)*Math.sin(r+y*a),u.y=t*Math.cos(r+y*a),u.z=t*Math.sin(s+P*o)*Math.sin(r+y*a),g.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),p.push(P+E,1-y),x.push(l++)}d.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const y=d[m][x+1],E=d[m][x],I=d[m+1][x],P=d[m+1][x+1];(m!==0||r>0)&&f.push(y,E,P),(m!==n-1||c<Math.PI)&&f.push(E,I,P)}this.setIndex(f),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Yt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Rn extends wn{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],d=new L,u=new L,h=new L;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*o,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),h.subVectors(u,d).normalize(),c.push(h.x,h.y,h.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,x=(s+1)*f+g;r.push(v,p,x),r.push(p,m,x)}this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ge extends Lo{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wf,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function Zr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function rx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ax(i){function t(s,o){return i[s]-i[o]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Pu(i,t,e){const n=i.length,s=new i.constructor(n);for(let o=0,r=0;r!==n;++o){const a=e[o]*t;for(let c=0;c!==t;++c)s[r++]=i[a+c]}return s}function $f(i,t,e,n){let s=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[s++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(t.push(o.time),e.push.apply(e,r)),o=i[s++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(t.push(o.time),r.toArray(e,e.length)),o=i[s++];while(o!==void 0);else do r=o[n],r!==void 0&&(t.push(o.time),e.push(r)),o=i[s++];while(o!==void 0)}class Ia{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],o=e[n-1];t:{e:{let r;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=e[++n],t<s)break e}r=e.length;break n}if(!(t>=o)){const a=e[1];t<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=e[--n-1],t>=o)break e}r=n,n=0;break n}break t}for(;n<r;){const a=n+r>>>1;t<e[a]?r=a:n=a+1}if(s=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s;for(let r=0;r!==s;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class cx extends Ia{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:po,endingEnd:po}}intervalChanged_(t,e,n){const s=this.parameterPositions;let o=t-2,r=t+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case mo:o=t,a=2*e-n;break;case ga:o=s.length-2,a=e+s[o]-s[o+1];break;default:o=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case mo:r=t,c=2*n-e;break;case ga:r=1,c=n+s[1]-s[0];break;default:r=t-1,c=e}const l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=o*d,this._offsetNext=r*d}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,p=v*g,m=-h*p+2*h*v-h*g,x=(1+h)*p+(-1.5-2*h)*v+(-.5+h)*g+1,y=(-1-f)*p+(1.5+f)*v+.5*g,E=f*p-f*v;for(let I=0;I!==a;++I)o[I]=m*r[d+I]+x*r[l+I]+y*r[c+I]+E*r[u+I];return o}}class Kf extends Ia{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),u=1-d;for(let h=0;h!==a;++h)o[h]=r[l+h]*u+r[c+h]*d;return o}}class lx extends Ia{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class Si{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zr(e,this.TimeBufferType),this.values=Zr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zr(t.times,Array),values:Zr(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new lx(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new cx(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ma:e=this.InterpolantFactoryMethodDiscrete;break;case Il:e=this.InterpolantFactoryMethodLinear;break;case sc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return Il;case this.InterpolantFactoryMethodSmooth:return sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let o=0,r=s-1;for(;o!==s&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),t=!1;break}r=c}if(s!==void 0&&rx(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===sc,o=t.length-1;let r=1;for(let a=1;a<o;++a){let c=!1;const l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{const u=a*n,h=u-n,f=u+n;for(let g=0;g!==n;++g){const v=e[u+g];if(v!==e[h+g]||v!==e[f+g]){c=!0;break}}}if(c){if(a!==r){t[r]=t[a];const u=a*n,h=r*n;for(let f=0;f!==n;++f)e[h+f]=e[u+f]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)e[c+l]=e[a+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}Si.prototype.TimeBufferType=Float32Array;Si.prototype.ValueBufferType=Float32Array;Si.prototype.DefaultInterpolation=Il;class Uo extends Si{constructor(t,e,n){super(t,e,n)}}Uo.prototype.ValueTypeName="bool";Uo.prototype.ValueBufferType=Array;Uo.prototype.DefaultInterpolation=ma;Uo.prototype.InterpolantFactoryMethodLinear=void 0;Uo.prototype.InterpolantFactoryMethodSmooth=void 0;class Zf extends Si{}Zf.prototype.ValueTypeName="color";class fr extends Si{}fr.prototype.ValueTypeName="number";class dx extends Ia{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e);let l=t*a;for(let d=l+a;l!==d;l+=4)zi.slerpFlat(o,0,r,l-a,r,l,c);return o}}class La extends Si{InterpolantFactoryMethodLinear(t){return new dx(this.times,this.values,this.getValueSize(),t)}}La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;class No extends Si{constructor(t,e,n){super(t,e,n)}}No.prototype.ValueTypeName="string";No.prototype.ValueBufferType=Array;No.prototype.DefaultInterpolation=ma;No.prototype.InterpolantFactoryMethodLinear=void 0;No.prototype.InterpolantFactoryMethodSmooth=void 0;class wa extends Si{}wa.prototype.ValueTypeName="vector";class cr{constructor(t="",e=-1,n=[],s=ql){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=xi(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let r=0,a=n.length;r!==a;++r)e.push(ux(n[r]).scale(s));const o=new this(t.name,t.duration,e,t.blendMode);return o.uuid=t.uuid,o}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let o=0,r=n.length;o!==r;++o)e.push(Si.toJSON(n[o]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const o=e.length,r=[];for(let a=0;a<o;a++){let c=[],l=[];c.push((a+o-1)%o,a,(a+1)%o),l.push(0,1,0);const d=ax(c);c=Pu(c,1,d),l=Pu(l,1,d),!s&&c[0]===0&&(c.push(o),l.push(l[0])),r.push(new fr(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],d=l.name.match(o);if(d&&d.length>1){const u=d[1];let h=s[u];h||(s[u]=h=[]),h.push(l)}}const r=[];for(const a in s)r.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return r}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,h,f,g,v){if(f.length!==0){const p=[],m=[];$f(f,p,m,g),p.length!==0&&v.push(new u(h,p,m))}},s=[],o=t.name||"default",r=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let u=0;u<l.length;u++){const h=l[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const f={};let g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let v=0;v<h[g].morphTargets.length;v++)f[h[g].morphTargets[v]]=-1;for(const v in f){const p=[],m=[];for(let x=0;x!==h[g].morphTargets.length;++x){const y=h[g];p.push(y.time),m.push(y.morphTarget===v?1:0)}s.push(new fr(".morphTargetInfluence["+v+"]",p,m))}c=f.length*r}else{const f=".bones["+e[u].name+"]";n(wa,f+".position",h,"pos",s),n(La,f+".quaternion",h,"rot",s),n(wa,f+".scale",h,"scl",s)}}return s.length===0?null:new this(o,c,s,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const o=this.tracks[n];e=Math.max(e,o.times[o.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function hx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fr;case"vector":case"vector2":case"vector3":case"vector4":return wa;case"color":return Zf;case"quaternion":return La;case"bool":case"boolean":return Uo;case"string":return No}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ux(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=hx(i.type);if(i.times===void 0){const e=[],n=[];$f(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const Iu={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class fx{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,o===!1&&s.onStart!==void 0&&s.onStart(d,r,a),o=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return l.push(d,u),this},this.removeHandler=function(d){const u=l.indexOf(d);return u!==-1&&l.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=l.length;u<h;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}}const px=new fx;class id{constructor(t){this.manager=t!==void 0?t:px,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}id.DEFAULT_MATERIAL_NAME="__DEFAULT";class mx extends id{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Iu.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=ur("img");function c(){d(),Iu.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(u){d(),s&&s(u),o.manager.itemError(t),o.manager.itemEnd(t)}function d(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class Bs extends id{constructor(t){super(t)}load(t,e,n,s){const o=new Cn,r=new mx(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class Da extends dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class sd extends Da{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Oc=new We,Lu=new L,Du=new L;class od{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zl,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Lu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lu),Du.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Du),e.updateMatrixWorld(),Oc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Oc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class gx extends od{constructor(){super(new Fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Ro*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Uu extends Da{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new gx}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Nu=new We,jo=new L,Bc=new L;class _x extends od{constructor(){super(new Fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Bt(4,2),this._viewportCount=6,this._viewports=[new Fe(2,1,1,1),new Fe(0,1,1,1),new Fe(3,1,1,1),new Fe(1,1,1,1),new Fe(3,0,1,1),new Fe(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),jo.setFromMatrixPosition(t.matrixWorld),n.position.copy(jo),Bc.copy(n.position),Bc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Bc),n.updateMatrixWorld(),s.makeTranslation(-jo.x,-jo.y,-jo.z),Nu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Nu)}}class An extends Da{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new _x}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class vx extends od{constructor(){super(new Ff(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rd extends Da{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new vx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class xx{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Fu(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Fu();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Fu(){return performance.now()}class yx{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,o,r;switch(e){case"quaternion":s=this._slerp,o=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,o=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,o=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=o,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,s=this.valueSize,o=t*s+s;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==s;++a)n[o+a]=n[a];r=e}else{r+=e;const a=e/r;this._mixBufferRegion(n,o,0,a,s)}this.cumulativeWeight=r}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,s=t*e+e,o=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,o<1){const c=e*this._origIndex;this._mixBufferRegion(n,s,c,1-o,e)}r>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let o=n,r=s;o!==r;++o)e[o]=e[s+o%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,o){if(s>=.5)for(let r=0;r!==o;++r)t[e+r]=t[n+r]}_slerp(t,e,n,s){zi.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,o){const r=this._workIndex*o;zi.multiplyQuaternionsFlat(t,r,t,e,t,n),zi.slerpFlat(t,e,t,e,t,r,s)}_lerp(t,e,n,s,o){const r=1-s;for(let a=0;a!==o;++a){const c=e+a;t[c]=t[c]*r+t[n+a]*s}}_lerpAdditive(t,e,n,s,o){for(let r=0;r!==o;++r){const a=e+r;t[a]=t[a]+t[n+r]*s}}}const ad="\\[\\]\\.:\\/",Mx=new RegExp("["+ad+"]","g"),cd="[^"+ad+"]",wx="[^"+ad.replace("\\.","")+"]",Sx=/((?:WC+[\/:])*)/.source.replace("WC",cd),bx=/(WCOD+)?/.source.replace("WCOD",wx),Ex=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cd),Tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cd),Ax=new RegExp("^"+Sx+bx+Ex+Tx+"$"),Rx=["material","materials","bones","map"];class Cx{constructor(t,e,n){const s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Be{constructor(t,e,n){this.path=e,this.parsedPath=n||Be.parseTrackName(e),this.node=Be.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Be.Composite(t,e,n):new Be(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mx,"")}static parseTrackName(t){const e=Ax.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const o=n.nodeName.substring(s+1);Rx.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let o=e.propertyIndex;if(t||(t=Be.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const r=t[s];if(r===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Be.Composite=Cx;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class Px{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;const o=e.tracks,r=o.length,a=new Array(r),c={endingStart:po,endingEnd:po};for(let l=0;l!==r;++l){const d=o[l].createInterpolant(null);a[l]=d,d.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=i0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const s=this._clip.duration,o=t._clip.duration,r=o/s,a=s/o;t.warp(1,r,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const s=this._mixer,o=s.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=o,c[1]=o+n,l[0]=t/r,l[1]=e/r,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}const o=this._startTime;if(o!==null){const c=(t-o)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const r=this._updateTime(e),a=this._updateWeight(t);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case o0:for(let d=0,u=c.length;d!==u;++d)c[d].evaluate(r),l[d].accumulateAdditive(a);break;case ql:default:for(let d=0,u=c.length;d!==u;++d)c[d].evaluate(r),l[d].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let s=this.time+t,o=this._loopCount;const r=n===s0;if(t===0)return o===-1?s:r&&(o&1)===1?e-s:s;if(n===n0){o===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(o===-1&&(t>=0?(o=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),s>=e||s<0){const a=Math.floor(s/e);s-=e*a,o+=Math.abs(a);const c=this.repetitions-o;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,r)}else this._setEndings(!1,!1,r);this._loopCount=o,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(r&&(o&1)===1)return e-s}return s}_setEndings(t,e,n){const s=this._interpolantSettings;n?(s.endingStart=mo,s.endingEnd=mo):(t?s.endingStart=this.zeroSlopeAtStart?mo:po:s.endingStart=ga,e?s.endingEnd=this.zeroSlopeAtEnd?mo:po:s.endingEnd=ga)}_scheduleFading(t,e,n){const s=this._mixer,o=s.time;let r=this._weightInterpolant;r===null&&(r=s._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,c=r.sampleValues;return a[0]=o,c[0]=e,a[1]=o+t,c[1]=n,this}}const Ix=new Float32Array(1);class Lx extends ks{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,s=t._clip.tracks,o=s.length,r=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let d=l[c];d===void 0&&(d={},l[c]=d);for(let u=0;u!==o;++u){const h=s[u],f=h.name;let g=d[f];if(g!==void 0)++g.referenceCount,r[u]=g;else{if(g=r[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}const v=e&&e._propertyBindings[u].binding.parsedPath;g=new yx(Be.create(n,f,v),h.ValueTypeName,h.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),r[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,s=t._clip.uuid,o=this._actionsByClip[s];this._bindAction(t,o&&o.knownActions[0]),this._addInactiveAction(t,s,n)}const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];o.useCount++===0&&(this._lendBinding(o),o.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.useCount===0&&(o.restoreOriginalState(),this._takeBackBinding(o))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const s=this._actions,o=this._actionsByClip;let r=o[e];if(r===void 0)r={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,o[e]=r;else{const a=r.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),r.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;const o=t._clip.uuid,r=this._actionsByClip,a=r[o],c=a.knownActions,l=c[c.length-1],d=t._byClipCacheIndex;l._byClipCacheIndex=d,c[d]=l,c.pop(),t._byClipCacheIndex=null;const u=a.actionByRoot,h=(t._localRoot||this._root).uuid;delete u[h],c.length===0&&delete r[o],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.referenceCount===0&&this._removeInactiveBinding(o)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_addInactiveBinding(t,e,n){const s=this._bindingsByRootAndName,o=this._bindings;let r=s[e];r===void 0&&(r={},s[e]=r),r[n]=t,t._cacheIndex=o.length,o.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,s=n.rootNode.uuid,o=n.path,r=this._bindingsByRootAndName,a=r[s],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[o],Object.keys(a).length===0&&delete r[s]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new Kf(new Float32Array(2),new Float32Array(2),1,Ix),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,o=e[s];t.__cacheIndex=s,e[s]=t,o.__cacheIndex=n,e[n]=o}clipAction(t,e,n){const s=e||this._root,o=s.uuid;let r=typeof t=="string"?cr.findByName(s,t):t;const a=r!==null?r.uuid:t,c=this._actionsByClip[a];let l=null;if(n===void 0&&(r!==null?n=r.blendMode:n=ql),c!==void 0){const u=c.actionByRoot[o];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],r===null&&(r=l._clip)}if(r===null)return null;const d=new Px(this,r,e,n);return this._bindAction(d,l),this._addInactiveAction(d,a,o),d}existingAction(t,e){const n=e||this._root,s=n.uuid,o=typeof t=="string"?cr.findByName(n,t):t,r=o?o.uuid:t,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,s=this.time+=t,o=Math.sign(t),r=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(s,t,o,r);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(r);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,s=this._actionsByClip,o=s[n];if(o!==void 0){const r=o.knownActions;for(let a=0,c=r.length;a!==c;++a){const l=r[a];this._deactivateAction(l);const d=l._cacheIndex,u=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=d,e[d]=u,e.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const r in n){const a=n[r].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,o=s[e];if(o!==void 0)for(const r in o){const a=o[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zl);const hs=[{id:"cinema",facade:"art/facade_cinema.webp",interior:"art/int_cinema.webp",name:"سينما ليدو",blurb:"قلب البلد. سينما ليدو على الطريق، والفيلم اللي معروض اسمه «حدوتة».",x:0,z:-16,radius:14,enterLabel:"ادخل القاعة",hotspotLabel:"اتفرج على «حدوتة»",tour:1},{id:"gem",facade:"art/facade_gem.webp",interior:"art/int_museum.webp",name:"المتحف المصري الكبير",blurb:"المتحف بواجهته العالية، والأهرامات وراه على طول.",x:86,z:-64,radius:18,enterLabel:"ادخل القاعات",hotspotLabel:"شوف القناع الذهبي",tour:2},{id:"pyramids",facade:"art/facade_pyramids.webp",interior:"art/int_pyramid.webp",name:"الأهرامات",blurb:"تلات أهرام في الرملة، والقعدة هناك هادية والهوا حلو.",x:90,z:-150,radius:30,enterLabel:"ادخل الهرم",hotspotLabel:"افتح حجرة الملك",tour:3},{id:"mosque",facade:"art/facade_mosque.webp",interior:"art/int_mosque.webp",name:"مسجد نوري خطاب",blurb:"مسجد نوري خطاب بقبته ومنارتين، وساحته واسعة.",x:-56,z:-26,radius:14,enterLabel:"ادخل الجامع",hotspotLabel:"اقرا الفاتحة",tour:4},{id:"uni",facade:"art/facade_uni.webp",name:"جامعة الأزهر",blurb:"جامعة الأزهر بأقواسها وأروقتها، والمدينة الجامعية جنبها.",x:45,z:56,radius:16,enterLabel:"ادخل الجامعة",hotspotLabel:"اقعد في الحوش",tour:5},{id:"dorm",facade:"art/facade_dorm.webp",interior:"art/int_dorm.webp",name:"المدينة الجامعية",blurb:"المدينة الجامعية: عمارة طويلة بنور وبلكونات وشبابيك كتير.",x:95,z:42,radius:14,enterLabel:"ادخل الأوضة",hotspotLabel:"ذاكر شوية",tour:6},{id:"ashrafco",facade:"art/facade_ashrafco.webp",name:"أشرفكو للدهانات",blurb:"أشرفكو للدهانات: مخزن وعلب ألوان ورشّة، وريحة بوية حلوة.",x:24,z:74,radius:12,enterLabel:"ادخل المخزن",hotspotLabel:"اختار لون",tour:7},{id:"villa",facade:"art/facade_villa.webp",name:"فيلا إيمان",blurb:"البيت. فيلا واسعة بحوش وشجر وحمام سباحة، وإيمان قاعدة مستنياك.",x:-58,z:70,radius:16,enterLabel:"ادخل البيت",hotspotLabel:"قعدة في الحوش",tour:8},{id:"cafe",facade:"art/facade_cafe.webp",interior:"art/int_cafe.webp",name:"كافيه إيمي",blurb:"كافيه إيمي على الناصية: طربيزات برة وقعدة هادية مع إيمي.",x:-74,z:20,radius:12,enterLabel:"اقعد في الكافيه",hotspotLabel:"اطلب حاجة ساقعة",tour:9},{id:"park",facade:"art/facade_park.webp",interior:"art/int_park.webp",name:"مدينة الملاهي",blurb:"مدينة الملاهي: عجلة كبيرة بتلف، كاروسيل، وقطار صغير بيلف حوالين الحديقة.",x:-104,z:-58,radius:20,enterLabel:"ادخل المدينة",hotspotLabel:"اركب العجلة",tour:10},{id:"mall",facade:"art/facade_mall.webp",interior:"art/int_mall.webp",name:"مول إيمي",blurb:"مول إيمي: هدوم وإكسسوارات تلبّسها لإيمي وتغيّر شكلها.",x:26,z:130,radius:15,enterLabel:"ادخل المول",hotspotLabel:"غيّر هدوم إيمي",tour:11},{id:"nile",facade:"art/facade_nile.webp",interior:"art/int_nile.webp",name:"مرسى النيل",blurb:"مرسى النيل: فلوكة بشراع تلف بيها وتشوف المعالم من المية.",x:122,z:44,radius:14,enterLabel:"اركب الفلوكة",hotspotLabel:"لفة في النيل",tour:12},{id:"party",facade:"art/facade_party.webp",interior:"art/int_party.webp",name:"حفلة وسط البلد",blurb:"حفلة وسط البلد: مسرح وكشافات وحاجات ملوّنة، والدنيا بتبقى ليل.",x:9,z:16,radius:13,enterLabel:"ادخل الحفلة",hotspotLabel:"اطلع على المسرح",tour:13},{id:"rest",facade:"art/facade_rest.webp",interior:"art/int_rest.webp",name:"مطعم إيمي",blurb:"مطعم إيمي: افتح المطعم، استقبل الزباين، وخلّيه من مطعم صغير لمشهور.",x:-40,z:128,radius:14,enterLabel:"ادخل المطعم",hotspotLabel:"حضّر طلب",tour:null},{id:"zoo",facade:"art/facade_zoo.webp",interior:"art/int_zoo.webp",name:"حديقة الحيوانات",blurb:"حديقة الحيوانات: أسد وفيل وزرافة، تدخل وتتفرج وتطعمهم بإيدك.",x:80,z:124,radius:18,enterLabel:"ادخل الحديقة",hotspotLabel:"اطعم الزرافة",tour:null},{id:"station",facade:"art/facade_station.webp",interior:"art/int_station.webp",name:"محطة بنزين",blurb:"محطة بنزين: عبّي العربية واغسلها، والبنزين بيخلص من السواقة.",x:-20,z:112,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"عبّي بنزين",tour:null},{id:"bday",facade:"art/facade_bday.webp",interior:"art/int_bday.webp",name:"عيد ميلاد إيمي",blurb:"حفلة عيد ميلاد إيمي: كعكة وشموع وهدايا وبالونات.",x:52,z:98,radius:14,enterLabel:"ادخل الحفلة",hotspotLabel:"اطفي الشمع",tour:null},{id:"tower",facade:"art/facade_tower.webp",interior:"art/int_tower.webp",name:"برج القاهرة",blurb:"برج القاهرة: اطلع فوقه وشوف المدينة كلها من فوق.",x:-118,z:24,radius:16,enterLabel:"اطلع البرج",hotspotLabel:"شوف المدينة من فوق",tour:null},{id:"wed",facade:"art/facade_wed.webp",interior:"art/int_wed.webp",name:"جنينة الفرح",blurb:"جنينة الفرح: كوشة وكراسي وورد، ومكان تقول فيه لإيمي اللي في قلبك.",x:-104,z:150,radius:16,enterLabel:"ادخل الجنينة",hotspotLabel:"قول اللي في قلبك",tour:null},{id:"flat",facade:"art/facade_flat.webp",interior:"art/int_flat.webp",name:"شقة أحمد",blurb:"شقتك انت. بتفرشها باللي بتجمعه من اللعبة.",x:60,z:-40,radius:12,enterLabel:"ادخل الشقة",hotspotLabel:"رتّب الشقة",tour:null},{id:"train",facade:"art/facade_train.webp",interior:"art/int_train.webp",name:"محطة مصر",blurb:"محطة مصر: من هنا تركب القطر لإسكندرية، وتلف البحر والكورنيش وترجع.",x:100,z:80,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"اركب القطر",tour:null},{id:"airport",facade:"art/facade_airport.webp",interior:"art/int_airport.webp",name:"مطار القاهرة",blurb:"مطار القاهرة: من هنا تسافر إسكندرية وتشوف القلعة والمكتبة والكورنيش.",x:150,z:118,radius:20,enterLabel:"ادخل المطار",hotspotLabel:"اسافر إسكندرية",tour:null}],Dx=hs.filter(i=>i.tour).sort((i,t)=>i.tour-t.tour),ld=i=>hs.find(t=>t.id===i),_i={title:"عالم إيمي",intro:["إنت أحمد، وإيمي معاك. امشي بالچويستيك اللي تحت شمال، واجري لو مستعجل.","الجولة ١٣ محطة. امشي على السهم، وكل محطة توصّلها بتاخد ٥ عملات.","تقدمك بيتحفظ لوحده، وتقدر تكمل من نفس المكان."],start:"ابدأ الجولة",resume:"كمّل من حيث ما وقفت؟",resumeYes:"كمّل",resumeNo:"من الأول",emyLines:["هوا الجو هنا حلو أوي، خدني نتمشى؟","بص على الأهرامات، كل مرة بشوفها بحس إني في حدوتة.","إحنا رايحين فين بعد كده؟","بحب المشي معاك في البلد.","لسه فاضل مشوار؟ خد وقتك، أنا مبسوطة."],loveTiers:["أصحاب","قريبين من بعض","إيمي بتحبك","قلب واحد"],exit:"اخرج"};function Nl(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new wn;let l=0;for(let d=0;d<i.length;++d){const u=i[d];let h=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,d),l+=f}}if(e){let d=0;const u=[];for(let h=0;h<i.length;++h){const f=i[h].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+d);d+=i[h].attributes.position.count}c.setIndex(u)}for(const d in o){const u=Ou(o[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,u)}for(const d in r){const u=r[d][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let h=0;h<u;++h){const f=[];for(let v=0;v<r[d].length;++v)f.push(r[d][v][h]);const g=Ou(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(g)}}return c}function Ou(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const d=i[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=d.count*e}const r=new t(o),a=new ni(r,e,n);let c=0;for(let l=0;l<i.length;++l){const d=i[l];if(d.isInterleavedBufferAttribute){const u=c/e;for(let h=0,f=d.count;h<f;h++)for(let g=0;g<e;g++){const v=d.getComponent(h,g);a.setComponent(h+u,g,v)}}else r.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}const Rs=14995624,zc=12757118,Ux=12428156,Nx=2832194,kc=7030054,Jr=3813414,Bu=[4156248,3104122,7162671,9062970,4873579];let Qo=null;function Fx(){if(Qo)return Qo;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,62);return e.addColorStop(0,"rgba(255,226,180,0.95)"),e.addColorStop(.35,"rgba(255,186,120,0.45)"),e.addColorStop(.7,"rgba(255,160,90,0.14)"),e.addColorStop(1,"rgba(255,150,80,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Qo=new on(i),Qo.colorSpace=Se,Qo}function Ox(i){let t=i*2654435761%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647)/2147483647}function Bx(i,t){const{w:e,h:n,d:s,kind:o="generic",seed:r=1,mat:a}=t,c=s/2,l=Ox(r),d=new Map,u=(b,D)=>{d.has(D)||d.set(D,[]),d.get(D).push(b)},h=(b,D,O,z,K,F,J)=>{const W=new ot(b,D,O);W.translate(K,F,J),u(W,z)},f=Bu[Math.floor(l()*Bu.length)],g=["cafe","mall","warehouse","gas","hall"].includes(o),v=n>=10;h(e+.24,1,s+.24,Ux,0,.5,0);const p=Math.min(2.2,Math.max(1.5,e*.15)),m=2.75,x=(l()<.5?-1:1)*Math.min(e*.24,2.6);h(p,m,.16,4862756,x,m/2+.12,c-.12),h(p*.46,m-.12,.09,kc,x-p*.24,m/2+.12,c-.05),h(p*.46,m-.12,.09,kc,x+p*.24,m/2+.12,c-.05),h(.22,m+.32,.36,Rs,x-p/2-.11,(m+.32)/2+.1,c-.06),h(.22,m+.32,.36,Rs,x+p/2+.11,(m+.32)/2+.1,c-.06),h(p+.7,.36,.4,Rs,x,m+.3,c-.04),h(p+.9,.16,.55,zc,x,.25,c+.2),h(p+1.3,.15,.95,Rs,x,.13,c+.5);function y(b,D,O,z,K){h(O,z,.14,Nx,b,D,c-.11),h(O+.34,.15,.34,Rs,b,D-z/2-.075,c-.02),h(O+.26,.18,.28,Rs,b,D+z/2+.09,c-.02),K&&(h(O*.48,z*.98,.07,f,b-O*.73,D,c+.07),h(O*.48,z*.98,.07,f,b+O*.73,D,c+.07))}const E=Math.max(1,Math.floor((n-3.6)/3)),I=1,P=1.45;for(let b=0;b<E;b++){const D=1.75+b*3;if(D+P/2>n-1)break;const O=e-1.4,z=Math.max(2,Math.round(O/2.9));for(let K=0;K<z;K++){const F=-O/2+O/(z-1||1)*K;b===0&&Math.abs(F-x)<p*.5+I*.9||g&&b===0||y(F,D,I,P,l()>.35)}}if(g){const b=Math.min(e*.72,9);h(b,2,.12,2042419,0,1.35,c-.08),h(b+.4,.24,.34,kc,0,2.5,c+.04);const D=Math.min(e*.84,11);h(D,.12,1.7,10115658,0,2.95,c+.85);for(let O=0;O<5;O++){const z=D/5;h(z*.5,.13,1.72,15260092,-D/2+z*(O+.5),2.95,c+.85)}}if(v){const D=Math.min(e*.52,5.2);h(D,.18,1.25,Rs,0,4.6,c+.62),h(D,.1,.12,Jr,0,4.6+1.02,c+1.2);for(let O=-2;O<=2;O++)h(.07,.9,.07,Jr,O*D/5,4.6+.56,c+1.2);h(.2,.5,1.2,zc,-D/2+.3,4.6-.3,c+.5),h(.2,.5,1.2,zc,D/2-.3,4.6-.3,c+.5)}const C=x+(x>0?-1:1)*(p/2+.95);h(.1,.1,.34,Jr,C,3.02,c+.16),h(.26,.06,.26,Jr,C,3.24,c+.34);const B=new S(new ot(.19,.3,.19),a(16767392,{emissive:16757596,emissiveIntensity:.85,roughness:.4}));B.position.set(C,3.08,c+.34),i.add(B);const j=Fx(),_=new S(new Ue(2.9,3.4),new ke({map:j,color:16758903,transparent:!0,opacity:.55,blending:wo,depthWrite:!1,toneMapped:!1}));_.position.set(C-.35,2.3,c+.05),i.add(_);for(const[b,D]of d){const O=Nl(D,!1);if(!O)continue;const z=new S(O,a(b));z.castShadow=!0,z.receiveShadow=!0,i.add(z)}}class Ua extends S{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Fn;const n=this,s=e.color!==void 0?new ae(e.color):new ae(8355711),o=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,c=e.shader||Ua.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,d=new rs,u=new L,h=new L,f=new L,g=new We,v=new L(0,0,-1),p=new Fe,m=new L,x=new L,y=new Fe,E=new We,I=this.camera,P=new ps(o,r,{samples:l,type:Io}),C=new Mi({name:c.name!==void 0?c.name:"unspecified",uniforms:Lf.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});C.uniforms.tDiffuse.value=P.texture,C.uniforms.color.value=s,C.uniforms.textureMatrix.value=E,this.material=C,this.onBeforeRender=function(B,j,_){if(h.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(_.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),m.subVectors(h,f),m.dot(u)>0)return;m.reflect(u).negate(),m.add(h),g.extractRotation(_.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(f),x.subVectors(h,v),x.reflect(u).negate(),x.add(h),I.position.copy(m),I.up.set(0,1,0),I.up.applyMatrix4(g),I.up.reflect(u),I.lookAt(x),I.far=_.far,I.updateMatrixWorld(),I.projectionMatrix.copy(_.projectionMatrix),E.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),E.multiply(I.projectionMatrix),E.multiply(I.matrixWorldInverse),E.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(u,h),d.applyMatrix4(I.matrixWorldInverse),p.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const b=I.projectionMatrix;y.x=(Math.sign(p.x)+b.elements[8])/b.elements[0],y.y=(Math.sign(p.y)+b.elements[9])/b.elements[5],y.z=-1,y.w=(1+b.elements[10])/b.elements[14],p.multiplyScalar(2/p.dot(y)),b.elements[2]=p.x,b.elements[6]=p.y,b.elements[10]=p.z+1-a,b.elements[14]=p.w,n.visible=!1;const D=B.getRenderTarget(),O=B.xr.enabled,z=B.shadowMap.autoUpdate;B.xr.enabled=!1,B.shadowMap.autoUpdate=!1,B.setRenderTarget(P),B.state.buffers.depth.setMask(!0),B.autoClear===!1&&B.clear(),B.render(j,I),B.xr.enabled=O,B.shadowMap.autoUpdate=z,B.setRenderTarget(D);const K=_.viewport;K!==void 0&&B.state.viewport(K),n.visible=!0},this.getRenderTarget=function(){return P},this.dispose=function(){P.dispose(),n.material.dispose()}}}Ua.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Hc={width:18,streetZ:20,houseFrontZ:8,plateCropBottom:.2285,gateHole:{u0:.4167,u1:.6185,vTop:.453}};function Vt(i,t={}){return new ge({color:i,roughness:.9,metalness:.02,...t})}function Tt(i,t,e,n,s){const o=new S(new ot(i,t,e),Vt(n,s));return o.castShadow=!0,o.receiveShadow=!0,o}let Cs=null;function zu(){if(Cs)return Cs;const i=512,t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d");e.fillStyle="#cbb08a",e.fillRect(0,0,i,i);for(let n=0;n<90;n++){const s=Math.random()*i,o=Math.random()*i,r=40+Math.random()*90,a=.012+Math.random()*.022,c=Math.random()>.45,l=e.createRadialGradient(s,o,0,s,o,r);l.addColorStop(0,c?`rgba(126,102,72,${a})`:`rgba(230,214,186,${a})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,o,r,0,Math.PI*2),e.fill()}for(let n=0;n<900;n++)e.fillStyle=`rgba(96,78,56,${.015+Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*i,1.4,1.4);return Cs=new on(t),Cs.colorSpace=Se,Cs.wrapS=Cs.wrapT=Ye,Cs}let Ji=null;function zx(){if(Ji)return Ji;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#a8916f",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*32,o=n*64+s-32,r=e*64,a=158+(e*7+n*5)%4*9;t.fillStyle=`rgb(${a},${a-18},${a-52})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(104,86,62,0.55)",t.fillRect(o,r,64,2),t.fillRect(o,r,2,64)}return Ji=new on(i),Ji.colorSpace=Se,Ji.wrapS=Ji.wrapT=Ye,Ji.repeat.set(9,7),Ji}let ji=null;function kx(){if(ji)return ji;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#d8c7a4",t.fillRect(0,0,128,128);const e=["#4a6f7a","#7d5560","#cdbb98","#41665c","#6f8f96","#a8825f"];let n=7;const s=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<128;o+=8)for(let r=0;r<128;r+=8){const a=e[Math.floor(s()*e.length)];t.fillStyle=s()<.08?"#b9a684":a,t.fillRect(o+1,r+1,6,6),t.fillStyle=`rgba(20,16,12,${.05+s()*.16})`,t.fillRect(o+1,r+1,6,6)}return ji=new on(i),ji.colorSpace=Se,ji.wrapS=ji.wrapT=Ye,ji.repeat.set(16,3),ji}function Hx(i=2.5,t=.62){const n=new Ue(t,i,1,5),s=n.attributes.position;for(let o=0;o<s.count;o++){const a=(s.getY(o)+i/2)/i;s.setX(o,s.getX(o)*(1-a*.72)),s.setZ(o,-a*a*i*.42)}return n.computeVertexNormals(),n.translate(0,i/2,0),n}function ku(i,t,e=6){const n=new Jt;n.position.set(i,0,t);const s=new S(new gt(.17,.3,e,8),Vt(9071172));s.position.y=e/2,s.castShadow=!0,n.add(s);const o=Vt(4156218,{side:rn}),r=new S(new Yt(.34,8,6),Vt(4878138));r.position.y=e+.1,r.castShadow=!0,n.add(r);const a=11;for(let c=0;c<a;c++){const l=c/a*Math.PI*2+(c%2?.12:0),d=c%3===0,u=d?3:2.4,h=new Jt;h.position.set(0,e+.12,0),h.rotation.y=l;const f=new S(Hx(u,d?.7:.56),o);f.rotation.x=d?1.25:.85,f.castShadow=!0,h.add(f),n.add(h)}return n}let Qi=null;function Vx(){if(Qi)return Qi;const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#3f9fbe",t.fillRect(0,0,256,256);for(let e=0;e<90;e++){const n=e*37%256,s=40+e*53%150,o=e*71%256;t.strokeStyle=e%3===0?"rgba(226,248,252,0.30)":"rgba(28,104,128,0.22)",t.lineWidth=1+e%3,t.beginPath(),t.moveTo(o,n),t.bezierCurveTo(o+s*.3,n-5,o+s*.6,n+5,o+s,n),t.stroke()}return Qi=new on(i),Qi.colorSpace=Se,Qi.wrapS=Qi.wrapT=Ye,Qi.repeat.set(2.5,3.5),Qi}function Gx({group:i,addCollider:t,toWorld:e,addInterior:n}){const{width:s,streetZ:o,houseFrontZ:r}=Hc,a=s/2,c=s/1.5,l=Hc.plateCropBottom,d=c*(1-l),u=Hc.gateHole,h=-.01760000000000006*s,f=(u.u0-.5)*s+h,g=(u.u1-.5)*s+h,v=(u.vTop-l)*c,p=-a+h,m=a+h,x=.6,y=new Bs().load("/emy-world-3d/art/villa_front_wide.webp");y.colorSpace=Se,y.wrapS=y.wrapT=xn;const E=Vt(10980454),I=(N,A,q,Z,nt,Et,ee,ne,zt,ue)=>{const qe=new Ue(A-N,Z-q);let Ge;if(ue)Ge=new S(qe,E),Ge.rotation.y=Math.PI;else{const an=y.clone();an.needsUpdate=!0,an.wrapS=an.wrapT=xn,an.repeat.set(Et-nt,ne-ee),an.offset.set(nt,ee),Ge=new S(qe,new ke({map:an,toneMapped:!1}))}Ge.position.set((N+A)/2,(q+Z)/2,zt),Ge.receiveShadow=!ue,i.add(Ge)};I(p,f,0,d,0,u.u0,l,1,o),I(g,m,0,d,u.u1,1,l,1,o),I(f,g,v,d,u.u0,u.u1,u.vTop,1,o),I(p,f,0,d,0,1,0,1,o-x,!0),I(g,m,0,d,0,1,0,1,o-x,!0),I(f,g,v,d,0,1,0,1,o-x,!0);const P=(N,A,q,Z,nt)=>{const Et=new S(new Ue(N,A),E);Et.rotation.y=nt,Et.position.set(q,Z,o-x/2),i.add(Et)};P(x,v,f,v/2,Math.PI/2),P(x,v,g,v/2,-Math.PI/2);const C=new S(new Ue(g-f,x),E);C.rotation.x=Math.PI/2,C.position.set((f+g)/2,v,o-x/2),i.add(C),[[p,f],[g,m]].forEach(([N,A])=>{const q=e((N+A)/2,o-x/2);t(q.x,q.z,A-N,x+.2)});const B=Vt(2369068,{metalness:.5,roughness:.5}),j=v-.1,_=(g-f)/2;[-1,1].forEach(N=>{const A=new Jt;A.position.set(N<0?f+.05:g-.05,0,o-.16),A.rotation.y=-N*1.18;for(let q=0;q<7;q++){const Z=new S(new ot(.05,j,.05),B);Z.position.set(-N*(.14+q*(_-.28)/6),j/2+.04,0),Z.castShadow=!0,A.add(Z)}[.3,j*.55,j-.16].forEach(q=>{const Z=new S(new ot(_-.14,.06,.05),B);Z.position.set(-N*_/2,q,0),A.add(Z)}),i.add(A)});const b=o-r,D=new S(new ot(s-1.2,.16,b),new ge({map:zx(),roughness:1}));D.position.set(0,.08,(o+r)/2),D.receiveShadow=!0,i.add(D);const O=-4.35,z=Vt(14074266,{roughness:.9}),K=Vt(5128233,{roughness:.97}),F=o-x,J=new S(new Ue(1.7,2),K);J.position.set(O,1.05,F+.02),i.add(J),[-1,1].forEach(N=>{const A=Tt(.22,2.15,.14,12560256);A.position.set(O+N*.96,1.075,F-.05),i.add(A);const q=Tt(.3,.22,.2,11573874);q.position.set(O+N*.96,.11,F-.08),i.add(q)});const W=new S(new gt(1.07,1.07,.14,22,1,!1,0,Math.PI),z);W.rotation.x=Math.PI/2,W.position.set(O,2.15,F-.05),i.add(W);const ht=new S(new gt(.86,.86,.1,20,1,!1,0,Math.PI),K);ht.rotation.x=Math.PI/2,ht.position.set(O,2.15,F+.02),i.add(ht);const Mt=Vt(3498031,{roughness:.9}),Ct=Vt(4485178,{roughness:.9}),Kt=Vt(5340485,{roughness:.9});for(let N=0;N<76;N++){const A=N/75,q=.4+A*2.7,Z=1.25*(1-A*.72),nt=Math.sin(N*2.3)*Z+Math.sin(N*.7)*.25,Et=.062+N*7%6*.015,ee=new S(new Yt(Et,6,4),[Mt,Ct,Kt][N%3]);ee.position.set(-5.9+nt,q,F-.14-N*3%5*.055),ee.scale.set(1,.72,.5),ee.rotation.set(.3*Math.sin(N),N*.7,.4*Math.cos(N*1.3)),i.add(ee)}const te=Tt(1.7,.09,.46,13087114);te.position.set(O,.45,F-.62),i.add(te),[-.62,.62].forEach(N=>{const A=Tt(.16,.42,.4,11771256);A.position.set(O+N,.21,F-.62),i.add(A)});const tt=O+1.12,vt=F-.34,It=3092276,Nt=Tt(.05,.44,.3,It);Nt.position.set(tt,2.36,F-.14),i.add(Nt);const oe=Tt(.05,.05,.32,It);oe.position.set(tt,2.6,F-.26),i.add(oe);const $t=new S(new Kn(.2,.14,4),Vt(It,{metalness:.5,roughness:.6}));$t.rotation.y=Math.PI/4,$t.position.set(tt,2.53,vt),i.add($t);const fe=Tt(.26,.04,.26,It);fe.position.set(tt,2.17,vt),i.add(fe),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([N,A])=>{const q=Tt(.024,.34,.024,It);q.position.set(tt+N*.1,2.35,vt+A*.1),i.add(q)});const _e=new S(new ot(.16,.3,.16),new ge({color:16768174,emissive:16755023,emissiveIntensity:.26,roughness:.55,transparent:!0,opacity:.8}));_e.position.set(tt,2.35,vt),i.add(_e);const de=new S(new Yt(.028,8,6),Vt(It));de.position.set(tt,2.62,vt),i.add(de);const T=new An(16761478,2.6,6,2);T.position.set(tt,2.3,vt-.18),i.add(T);const ut=zu();ut.repeat.set(1.35,.62);const et=new ge({map:ut,roughness:.95}),st={"-1":3.5,1:1.45};[-1,1].forEach(N=>{const A=st[String(N)],q=new S(new ot(.5,A,b),et);q.position.set(N*(a-.9),A/2,(o+r)/2),q.castShadow=!0,q.receiveShadow=!0,i.add(q);const Z=Tt(.6,.26,b,10125401);Z.position.set(N*(a-.9),.13,(o+r)/2),i.add(Z);const nt=Tt(.66,.12,b,12757892);nt.position.set(N*(a-.9),A+.06,(o+r)/2),i.add(nt);const Et=e(N*(a-.9),(o+r)/2);t(Et.x,Et.z,.6,b)});const lt=new Jt;lt.position.set(0,0,14.4);const wt=3.6,At=5,R=.45,w=new Ua(new Ue(wt,At),{clipBias:.004,textureWidth:384,textureHeight:384,color:4025206});w.rotation.x=-Math.PI/2,w.position.y=.26,lt.add(w);const U=new S(new Ue(wt,At),new ke({map:Vx(),transparent:!0,opacity:.34,depthWrite:!1}));U.rotation.x=-Math.PI/2,U.position.y=.272,lt.add(U);const rt=U.material.map,ft=()=>{const N=performance.now();rt.offset.x=N*45e-6%1,rt.offset.y=N*28e-6%1,U.material.opacity=.3+Math.sin(N*7e-4)*.08,requestAnimationFrame(ft)};requestAnimationFrame(ft);const ct=new ge({map:kx(),roughness:.85}),Ft=.34;[[R,Ft,At+R*2,-2.025,0],[R,Ft,At+R*2,wt/2+R/2,0],[wt,Ft,R,0,At/2+R/2],[wt,Ft,R,0,-2.725]].forEach(([N,A,q,Z,nt])=>{const Et=new S(new ot(N,A,q),ct);Et.position.set(Z,A/2,nt),Et.castShadow=!0,Et.receiveShadow=!0,lt.add(Et)});const at=new ke({color:3099216});[[wt+.1,.06,0,-2.53],[wt+.1,.06,0,At/2+.03],[.06,At,-1.83,0],[.06,At,wt/2+.03,0]].forEach(([N,A,q,Z])=>{const nt=new S(new ot(N,.04,A),at);nt.position.set(q,Ft-.01,Z),lt.add(nt)}),i.add(lt);const le=e(0,14.4);t(le.x,le.z,wt+R*2,At+R*2),[-1,1].forEach(N=>{const A=Tt(1.9,.06,b-.6,13218959);A.position.set(N*3.35,.19,(o+r)/2),i.add(A)}),[[-7.7,16.2],[-7.9,18.9],[7.6,17]].forEach(([N,A])=>{const q=ku(N,A,6.5);i.add(q);const Z=e(N,A);t(Z.x,Z.z,.8,.8)}),[[-4.4,18.6],[4.4,18.6]].forEach(([N,A])=>{const q=new S(new gt(.5,.36,.8,10),Vt(11036490));q.position.set(N,.4,A),q.castShadow=!0,i.add(q);const Z=[4156216,4880962,3498031,5340485];for(let nt=0;nt<9;nt++){const Et=nt/9*Math.PI*2+nt%3*.3,ee=.28+nt*5%4*.045,ne=new S(new Yt(ee,8,6),Vt(Z[nt%4]));ne.position.set(N+Math.cos(Et)*.22,1.05+nt*3%5*.055,A+Math.sin(Et)*.22),ne.scale.set(1,.72,1),ne.rotation.set(.4*Math.sin(Et),Et,.3*Math.cos(Et)),ne.castShadow=!0,i.add(ne)}});const yt=Vt(11036490),dt=Vt(5208644);Vt(11023710);const it=(N,A,q=1)=>{const Z=new Jt;Z.position.set(N,0,A);const nt=new S(new gt(.42*q,.3*q,.72*q,12),yt);nt.position.y=.36*q,nt.castShadow=!0,Z.add(nt);const Et=[4156216,4880962,3498031];for(let ne=0;ne<11;ne++){const zt=new S(new Yt(.22*q,8,6),Vt(Et[ne%3])),ue=ne/11*Math.PI*2+ne%4*.2,qe=(.78+ne*7%6/10*.5)*q;zt.position.set(Math.cos(ue)*(.16+ne*3%5/40)*q,qe,Math.sin(ue)*(.16+ne*5%5/40)*q),zt.scale.set(1,.55,.8),zt.rotation.set(.5*Math.sin(ue),-ue,.4*Math.cos(ue)),zt.castShadow=!0,Z.add(zt)}for(let ne=0;ne<3;ne++){const zt=new S(new Yt(.2*q,8,6),dt),ue=ne/3*Math.PI*2+.6;zt.position.set(Math.cos(ue)*.13*q,(1.05+ne%2*.14)*q,Math.sin(ue)*.13*q),zt.scale.set(1,.75,1),Z.add(zt)}i.add(Z);const ee=e(N,A);t(ee.x,ee.z,.9*q,.9*q)};[[-6.4,18.3,1],[-6.7,15.6,.85],[-6.4,12.9,1.1],[6.2,18.2,.9],[6.5,12.4,1]].forEach(([N,A,q])=>it(N,A,q));const xt=13877408,pt=9071172;[[3.4,15.2],[3.4,13.3]].forEach(([N,A])=>{const q=new Jt;q.position.set(N,0,A),q.rotation.y=-.06;const Z=Tt(.76,.09,2,pt);Z.position.y=.34,q.add(Z);const nt=Tt(.66,.1,1.3,xt,{roughness:.95});nt.position.set(0,.44,.32),q.add(nt);const Et=Tt(.66,.1,.82,xt,{roughness:.95});Et.position.set(0,.66,-.66),Et.rotation.x=.62,q.add(Et),[-1,1].forEach(ee=>{const ne=Tt(.06,.06,2,pt);ne.position.set(ee*.36,.44,0),q.add(ne)}),[[-.3,.86],[.3,.86],[-.3,-.86],[.3,-.86]].forEach(([ee,ne])=>{const zt=Tt(.07,.34,.07,pt);zt.position.set(ee,.17,ne),q.add(zt)}),i.add(q)});const Wt=8,Lt=15,re=r-Lt,k={uA:.4362,uB:1,vA:.5166,vB:1},Q=Wt*2*(k.vB-k.vA)*1024/((k.uB-k.uA)*1536),mt={x0:-5.23,x1:-3.47,top:2.9},$=new Bs().load("/emy-world-3d/art/villa_courtyard.webp");$.colorSpace=Se,$.wrapS=$.wrapT=xn,((N,A,q,Z,nt,Et,ee,ne,zt,ue,qe,Ge,an)=>{const si=bn=>ee+(bn-A)/(q-A)*(ne-ee),ec=bn=>zt+bn/Z*(ue-zt),Ho=(bn,oi,Ms,Sr,br,Vo,Ph,bp,Ep,Tp)=>{const Ih=new Ue(oi-bn,Sr-Ms);let Go;if(Tp)Go=new S(Ih,E),Go.rotation.y=Math.PI;else{const $s=N.clone();$s.needsUpdate=!0,$s.wrapS=$s.wrapT=xn,$s.repeat.set(Vo-br,bp-Ph),$s.offset.set(br,Ph),Go=new S(Ih,new ke({map:$s,toneMapped:!1}))}Go.position.set((bn+oi)/2,(Ms+Sr)/2,Ep),i.add(Go)};[!1,!0].forEach(bn=>{const oi=bn?nt-Et:nt;Ho(A,qe,0,Z,ee,si(qe),zt,ue,oi,bn),Ho(Ge,q,0,Z,si(Ge),ne,zt,ue,oi,bn),Ho(qe,Ge,an,Z,si(qe),si(Ge),ec(an),ue,oi,bn)});const Ch=(bn,oi,Ms,Sr,br)=>{const Vo=new S(new Ue(bn,oi),E);Vo.rotation.y=br,Vo.position.set(Ms,Sr,nt-Et/2),i.add(Vo)};Ch(Et,an,qe,an/2,Math.PI/2),Ch(Et,an,Ge,an/2,-Math.PI/2);const nc=new S(new Ue(Ge-qe,Et),E);nc.rotation.x=Math.PI/2,nc.position.set((qe+Ge)/2,an,nt-Et/2),i.add(nc),[[A,qe],[Ge,q]].forEach(([bn,oi])=>{const Ms=e((bn+oi)/2,nt-Et/2);t(Ms.x,Ms.z,oi-bn,Et+.2)})})($,-Wt,Wt,Q,r,.4,k.uA,k.uB,k.vA,k.vB,mt.x0,mt.x1,mt.top);const Gt=Lt+7,se=Tt(Wt*2,.35,Gt,10125148);se.position.set(0,Q+.15,(r+re)/2-.35-3.5),i.add(se);const Zt=Tt(Wt*2+.1,.4,Gt+.1,15259828);Zt.position.set(0,Q-.25,(r+re)/2-.4-3.5),i.add(Zt);const he=Tt(Wt*2-.4,.2,1.8,14205856);he.position.set(0,.1,r+.9),he.receiveShadow=!0,i.add(he),[-1,1].forEach(N=>{const A=Tt(.14,mt.top,.56,12559484);A.position.set(N<0?mt.x0+.07:mt.x1-.07,mt.top/2,r-.2),i.add(A)});const Ze=Tt(mt.x1-mt.x0,.16,.56,12559484);Ze.position.set((mt.x0+mt.x1)/2,mt.top-.08,r-.2),i.add(Ze);const Te=mt.x1-mt.x0-.14,He=mt.top-.26,Ve=.07,zn=6965803,Vn=9069112,Gn={roughness:.32,metalness:.72},ve=new Jt;ve.position.set(mt.x0+.07,.02,r-.12),ve.rotation.y=-1.02;const hn=Tt(Te,He,Ve,zn,{roughness:.74});hn.position.set(-Te/2,He/2,0),ve.add(hn),[[Te*.6,He*.3,-Te/2,He*.3],[Te*.6,He*.4,-Te/2,He*.72]].forEach(([N,A,q,Z])=>{[-1,1].forEach(nt=>{const Et=Tt(N,A,.022,Vn,{roughness:.8});Et.position.set(q,Z,nt*(Ve/2+.004)),ve.add(Et)})}),[-1,1].forEach(N=>{const A=N*(Ve/2+.008),q=10516549;[-1,1].forEach(Z=>{const nt=Tt(.075,He,.016,q);nt.position.set(Z<0?-.037:-1.5830000000000002,He/2,A),ve.add(nt)}),[.06,He*.52,He-.05].forEach(Z=>{const nt=Tt(Te,.07,.016,q);nt.position.set(-Te/2,Z,A),ve.add(nt)})});const je=Tt(.014,He-.06,Ve+.02,11569746);je.position.set(-Te,He/2,0),ve.add(je),[-1,1].forEach(N=>{const A=Tt(.1,.24,.014,11569982,Gn);A.position.set(-1.4700000000000002,1.04,N*(Ve/2+.018)),ve.add(A);const q=Tt(.13,.032,.032,11569982,Gn);q.position.set(-1.4100000000000001,1.04,N*(Ve/2+.048)),ve.add(q)}),i.add(ve);const yn=(mt.x0+mt.x1)/2,be=new An(16770236,42,24,2);be.position.set(yn,4.2,r+6),i.add(be);const Ae=new An(16767398,12,18,2);Ae.position.set(yn,1.9,r+3.2),i.add(Ae);const Ce=new An(16765602,3,9,2);Ce.position.set(yn,2.6,r-2.2),i.add(Ce);const Rt=Wt,M=re,H=r,Y=3.9,X=.35;if(n){const N=e(-Rt,M),A=e(Rt,H);n(Math.min(N.x,A.x),Math.max(N.x,A.x),Math.min(N.z,A.z),Math.max(N.z,A.z),3.9)}const G=(()=>{const N=document.createElement("canvas");N.width=N.height=512;const A=N.getContext("2d"),q=7,Z=512/q;for(let Et=0;Et<q;Et++){const ee=.88+Math.random()*.24;A.fillStyle=`rgb(${Math.round(150*ee)},${Math.round(104*ee)},${Math.round(66*ee)})`,A.fillRect(0,Et*Z,512,Z);for(let ne=0;ne<26;ne++){A.strokeStyle=`rgba(88,58,34,${.04+Math.random()*.07})`,A.lineWidth=1;const zt=Et*Z+Math.random()*Z;A.beginPath(),A.moveTo(0,zt);for(let ue=0;ue<=512;ue+=32)A.lineTo(ue,zt+Math.sin(ue*.014+Et*2)*1.6);A.stroke()}A.fillStyle="rgba(58,36,20,0.5)",A.fillRect(Et*.29%1*512,Et*Z,2,Z),A.fillStyle="rgba(52,32,18,0.45)",A.fillRect(0,Et*Z,512,2)}const nt=new on(N);return nt.colorSpace=Se,nt.wrapS=nt.wrapT=Ye,nt.repeat.set(Rt*2/1.4,(H-M)/3),nt})(),bt=new S(new ot(Rt*2,.2,H-M),new ge({map:G,roughness:.72}));bt.position.set(0,.1,(H+M)/2-.3),bt.receiveShadow=!0,i.add(bt);const Dt=(()=>{const N=document.createElement("canvas");N.width=N.height=256;const A=N.getContext("2d"),q=A.createRadialGradient(128,128,10,128,128,176);q.addColorStop(0,"#efe0c2"),q.addColorStop(.55,"#d9c6a4"),q.addColorStop(1,"#b39a78"),A.fillStyle=q,A.fillRect(0,0,256,256);const Z=new on(N);return Z.colorSpace=Se,Z})(),kt=new S(new ot(Rt*2+.4,.24,H-M-.9),new ge({map:Dt,roughness:.95,emissive:14272164,emissiveIntensity:.34}));kt.position.set(0,Y,(H+M)/2-.45),i.add(kt);const Ht=H-M,jt=(H+M)/2,Qt=zu().clone();Qt.needsUpdate=!0,Qt.wrapS=Qt.wrapT=Ye,Qt.repeat.set(1.1,.9);const Xt=new ge({map:Qt,bumpMap:Qt,bumpScale:.045,color:16777215,roughness:.95}),Ee=-4.6,De=1.3,ze=2.3;{const N=new S(new ot(X,Q,Ht),Xt);N.position.set(-Rt,Q/2,jt),N.receiveShadow=!0,i.add(N);const A=e(-Rt,jt);t(A.x,A.z,X+.1,Ht)}{const N=Ee-De/2,A=Ee+De/2;for(const[Et,ee]of[[M,N],[A,H]]){const ne=ee-Et,zt=new S(new ot(X,Q,ne),Xt);zt.position.set(Rt,Q/2,(Et+ee)/2),zt.receiveShadow=!0,i.add(zt);const ue=e(Rt,(Et+ee)/2);t(ue.x,ue.z,X+.1,ne)}const q=new S(new ot(X,Q-ze,De),Xt);q.position.set(Rt,(Q+ze)/2,Ee),q.receiveShadow=!0,i.add(q);const Z=Vt(13349261,{roughness:.95});[-1,1].forEach(Et=>{const ee=new S(new ot(X+.04,ze,.05),Z);ee.position.set(Rt,ze/2,Ee+Et*(De/2-.025)),i.add(ee)});const nt=new S(new ot(X+.04,.05,De),Z);nt.position.set(Rt,ze-.025,Ee),i.add(nt)}const en=5.7,Me=1.4,qt=2.3,un=en-Me/2,Pe=en+Me/2;for(const[N,A]of[[-Rt,un],[Pe,Rt]]){const q=A-N,Z=new S(new ot(q,Q,X),Xt);Z.position.set((N+A)/2,Q/2,M),Z.receiveShadow=!0,i.add(Z);const nt=e((N+A)/2,M);t(nt.x,nt.z,q,X+.1)}const In=new S(new ot(Me,Q-qt,X),Xt);In.position.set(en,(Q+qt)/2,M),In.receiveShadow=!0,i.add(In);const Ei=Vt(13349261,{roughness:.95});[-1,1].forEach(N=>{const A=new S(new ot(.05,qt,X+.04),Ei);A.position.set(en+N*(Me/2-.025),qt/2,M),i.add(A)});const Sn=new S(new ot(Me,.05,X+.04),Ei);Sn.position.set(en,qt-.025,M),i.add(Sn);const Vs=Vt(7031342,{roughness:.7});[-1,1].forEach(N=>{const A=new S(new ot(.09,qt+.09,.06),Vs);A.position.set(en+N*(Me/2+.045),(qt+.09)/2,M+X/2+.03),i.add(A)});const Qe=new S(new ot(Me+.18,.09,.06),Vs);Qe.position.set(en,qt+.045,M+X/2+.03),i.add(Qe);const ii=new S(new ot(Me+.1,.03,X+.16),Vt(9069112,{roughness:.6}));ii.position.set(en,.215,M),i.add(ii);const kn=2.6,nn=1.7,Jn=1.9,Oa=new ge({color:13624554,transparent:!0,opacity:.35,roughness:.1,metalness:.2}),Fo=new S(new ot(.06,nn,kn),Oa);Fo.position.set(-Rt+.235,Jn,1.2),i.add(Fo),[-1,1].forEach(N=>{const A=Tt(.1,nn,.1,12559484);A.position.set(-Rt+.26,Jn,1.2+N*kn/2),i.add(A)});const md=Tt(.28,.09,kn+.3,15919314);md.position.set(-Rt+.16,Jn-nn/2-.05,1.2),i.add(md);const hp=(()=>{const N=document.createElement("canvas");N.width=512,N.height=336;const A=N.getContext("2d"),q=A.createLinearGradient(0,0,0,150);q.addColorStop(0,"#efb768"),q.addColorStop(.55,"#f6cf95"),q.addColorStop(1,"#f3d6a6"),A.fillStyle=q,A.fillRect(0,0,512,150),A.fillStyle="#c8a678",A.fillRect(0,132,512,34),A.fillStyle="#a98a60",A.fillRect(0,162,512,6);for(let zt=0;zt<30;zt++){const ue=zt*43%540-14,qe=120+zt*31%18;A.fillStyle="rgba(112,142,92,0.75)",A.beginPath(),A.ellipse(ue,qe,30+zt%3*10,14+zt%4*4,0,0,Math.PI*2),A.fill()}for(let zt=0;zt<22;zt++){const ue=zt*61%560-24,qe=150+zt*47%22;A.fillStyle=zt%2?"rgba(64,104,58,0.9)":"rgba(78,118,66,0.9)",A.beginPath(),A.ellipse(ue,qe,34+zt%4*9,17+zt%3*5,0,0,Math.PI*2),A.fill()}A.strokeStyle="rgba(226,214,150,0.45)",A.lineWidth=3,A.beginPath(),A.moveTo(0,152);for(let zt=0;zt<=512;zt+=32)A.lineTo(zt,150+Math.sin(zt*.05)*5);A.stroke(),A.fillStyle="#d9c9a6",A.fillRect(0,176,512,10);const Z=A.createLinearGradient(0,186,0,336);Z.addColorStop(0,"#7fb0a8"),Z.addColorStop(.5,"#5e9490"),Z.addColorStop(1,"#3d6f74"),A.fillStyle=Z,A.fillRect(0,186,512,150);const nt=A.createLinearGradient(0,186,0,280);nt.addColorStop(0,"rgba(247,214,164,0.45)"),nt.addColorStop(1,"rgba(247,214,164,0)"),A.fillStyle=nt,A.fillRect(0,186,512,94);for(let zt=0;zt<9;zt++){const ue=196+zt*15,qe=.3-zt*.022;for(let Ge=0;Ge<7;Ge++){const an=26+zt*6,si=(Ge*79+zt*37)%512-20;A.fillStyle=`rgba(250,240,220,${qe})`,A.fillRect(si,ue+Ge*13%7,an,2+zt*.4)}}const Et=A.createLinearGradient(0,0,512,0);Et.addColorStop(0,"rgba(40,26,14,0.34)"),Et.addColorStop(.14,"rgba(40,26,14,0)"),Et.addColorStop(.86,"rgba(40,26,14,0)"),Et.addColorStop(1,"rgba(40,26,14,0.34)"),A.fillStyle=Et,A.fillRect(0,0,512,336);const ee=A.createLinearGradient(0,0,0,336);ee.addColorStop(0,"rgba(40,26,14,0.30)"),ee.addColorStop(.18,"rgba(40,26,14,0)"),ee.addColorStop(.84,"rgba(40,26,14,0)"),ee.addColorStop(1,"rgba(40,26,14,0.28)"),A.fillStyle=ee,A.fillRect(0,0,512,336);const ne=new on(N);return ne.colorSpace=Se,ne})(),Ba=new S(new Ue(kn,nn),new ke({map:hp}));Ba.rotation.y=Math.PI/2,Ba.position.set(-Rt+.215,Jn,1.2),i.add(Ba),[[0,nn/2+.05,kn+.3,.1],[0,-nn/2-.05,kn+.3,.1]].forEach(([N,A,q,Z])=>{const nt=Tt(.12,Z,q,12559484);nt.position.set(-Rt+.25,Jn+N,1.2+A),i.add(nt)}),[-1,1].forEach(N=>{const A=Tt(.12,nn+.2,.1,12559484);A.position.set(-Rt+.25,Jn,1.2+N*(kn/2+.05)),i.add(A)});const gd=Tt(.08,.07,kn,12559484);gd.position.set(-Rt+.265,Jn+nn/2-.22,1.2),i.add(gd);const _d=new S(new ot(.05,.04,.12),Vt(12163672,{metalness:.25,roughness:.55}));_d.position.set(-Rt+.25,Jn-.1,1.2),i.add(_d);const up=(()=>{const q=document.createElement("canvas");q.width=768,q.height=512;const Z=q.getContext("2d"),nt=Z.createLinearGradient(0,0,0,512*.72);nt.addColorStop(0,"#8c5f74"),nt.addColorStop(.42,"#e08a4e"),nt.addColorStop(.72,"#f6c884"),nt.addColorStop(1,"#f3d9a8"),Z.fillStyle=nt,Z.fillRect(0,0,768,512*.72);const Et=Z.createRadialGradient(768*.68,512*.6,4,768*.68,512*.6,512*.4);Et.addColorStop(0,"rgba(255,244,208,0.95)"),Et.addColorStop(.25,"rgba(255,206,130,0.55)"),Et.addColorStop(1,"rgba(255,190,120,0)"),Z.fillStyle=Et,Z.fillRect(0,0,768,512),Z.fillStyle="rgba(126,86,84,0.55)",Z.beginPath(),Z.moveTo(0,512*.7);for(let zt=0;zt<=768;zt+=24)Z.lineTo(zt,512*.7-Math.sin(zt*.006)*26-Math.sin(zt*.017)*12);Z.lineTo(768,512),Z.lineTo(0,512),Z.closePath(),Z.fill(),Z.fillStyle="#6f5a44",Z.fillRect(0,512*.78,768,512*.22);const ee=Z.createLinearGradient(0,512*.78,0,512);ee.addColorStop(0,"rgba(240,196,132,0.85)"),ee.addColorStop(1,"rgba(150,120,96,0.6)"),Z.fillStyle=ee,Z.fillRect(0,512*.79,768,512*.1),[[.24,1],[.34,.78]].forEach(([zt,ue])=>{const qe=768*zt,Ge=512*.79;Z.strokeStyle="#4a3524",Z.lineWidth=5*ue,Z.beginPath(),Z.moveTo(qe,Ge),Z.quadraticCurveTo(qe+8*ue,Ge-90*ue,qe+2*ue,Ge-170*ue),Z.stroke();for(let an=0;an<7;an++){const si=-Math.PI*.9+an/6*Math.PI*1.8,ec=qe+2*ue+Math.cos(si)*70*ue,Ho=Ge-170*ue+Math.sin(si)*46*ue+26*ue;Z.strokeStyle="#3f5b3a",Z.lineWidth=3*ue,Z.beginPath(),Z.moveTo(qe+2*ue,Ge-170*ue),Z.quadraticCurveTo(qe+Math.cos(si)*40*ue,Ge-180*ue+Math.sin(si)*24*ue,ec,Ho),Z.stroke()}});const ne=new on(q);return ne.colorSpace=Se,ne})(),Gs=2.9,Oo=Gs*512/768,vd=new S(new Ue(Gs,Oo),new ge({map:up,roughness:.9,metalness:0}));vd.position.set(0,2.15,M+.2),i.add(vd);const fp=Vt(7031342);[[0,Oo/2+.07,Gs+.3,.14],[0,-Oo/2-.07,Gs+.3,.14],[Gs/2+.07,0,.14,Oo+.28],[-Gs/2-.07,0,.14,Oo+.28]].forEach(([N,A,q,Z])=>{const nt=new S(new ot(q,Z,.1),fp);nt.position.set(N,2.15+A,M+.22),i.add(nt)});const _s=new Jt;_s.position.set(0,0,M+.55);const xd=Tt(2.6,.82,.62,7031342);xd.position.y=.55,_s.add(xd);const yd=Tt(2.72,.07,.68,8215096);yd.position.y=.99,_s.add(yd),[-1,1].forEach(N=>{const A=new S(new Yt(.045,8,6),Vt(12163672,{metalness:.25,roughness:.55}));A.position.set(N*.32,.6,.33),_s.add(A)}),[[-.9,9071178,.34],[-.5,3103338,.3],[.7,9058890,.28]].forEach(([N,A,q])=>{const Z=Tt(.1,q,.22,A);Z.position.set(N,1.06+q/2,0),_s.add(Z)});const Md=new S(new gt(.13,.09,.34,10),Vt(10465448,{roughness:.5}));Md.position.set(.25,1.2,0),_s.add(Md),i.add(_s);const wd=e(0,M+.55);t(wd.x,wd.z,2.7,.7);const Wn=new Jt;Wn.position.set(.4,0,-4.6);const za=13208212,Sd=Tt(3.4,.5,1.1,za);Sd.position.y=.45,Wn.add(Sd);const bd=Tt(3.4,1.05,.3,za);bd.position.set(0,1.02,-.4),Wn.add(bd),[-.82,.82].forEach(N=>{const A=Tt(1.5,.72,.2,14262438);A.position.set(N,1.02,-.24),A.rotation.x=-.06,Wn.add(A)}),[[-1.05,3103338],[1.05,14203e3]].forEach(([N,A])=>{const q=Tt(.44,.44,.16,A);q.position.set(N,.86,-.1),q.rotation.z=.12*Math.sign(N),Wn.add(q)}),Vt(12090243),[-.82,.82].forEach(N=>{const A=Tt(1.52,.16,1,14262438);A.position.set(N,.76,.02),Wn.add(A),[[0,.505],[0,-.505]].forEach(([,q])=>{const Z=Tt(1.52,.018,.018,12090243);Z.position.set(N,.845,.02+q),Wn.add(Z)}),[-.76,.76].forEach(q=>{const Z=Tt(.018,.018,1,12090243);Z.position.set(N+q,.845,.02),Wn.add(Z)})}),[-1,1].forEach(N=>{const A=Tt(.32,.74,1.1,za);A.position.set(N*1.65,.7,0);const q=Tt(.38,.1,1.16,14262438);q.position.set(N*1.65,1.06,0),Wn.add(q),Wn.add(A);const Z=Tt(.7,.18,.8,15255236);Z.position.set(N*.75,.78,.05),Wn.add(Z)}),[[-1.5,-.42],[1.5,-.42],[-1.5,.42],[1.5,.42]].forEach(([N,A])=>{const q=Tt(.12,.2,.12,5914406);q.position.set(N,.1,A),Wn.add(q)}),i.add(Wn);const pp=(()=>{const N=document.createElement("canvas");N.width=384,N.height=256;const A=N.getContext("2d");A.fillStyle="#8a3a3a",A.fillRect(0,0,384,256),A.fillStyle="#2f5a6a",A.fillRect(0,0,384,26),A.fillRect(0,230,384,26),A.fillStyle="#d8b878",A.fillRect(0,26,384,5),A.fillRect(0,225,384,5);for(let Z=0;Z<5;Z++){const nt=44+Z*74;A.beginPath(),A.moveTo(nt,128),A.lineTo(nt+26,92),A.lineTo(nt+52,128),A.lineTo(nt+26,164),A.closePath(),A.fill(),A.fillStyle="#8a3a3a",A.beginPath(),A.moveTo(nt+13,128),A.lineTo(nt+26,110),A.lineTo(nt+39,128),A.lineTo(nt+26,146),A.closePath(),A.fill(),A.fillStyle="#d8b878"}for(let Z=0;Z<2600;Z++)A.fillStyle=`rgba(40,20,16,${.03+Math.random()*.05})`,A.fillRect(Math.random()*384,Math.random()*256,2,1);const q=new on(N);return q.colorSpace=Se,q})(),Ed=new S(new ot(5.4,.05,3.6),new ge({map:pp,roughness:.95}));Ed.position.set(0,.245,-2.4),i.add(Ed);const Td=new S(new ot(5.52,.03,3.72),Vt(7286575));Td.position.set(0,.225,-2.4),i.add(Td);const yr=Vt(15524038);[[0,Rt-.19,Rt*2,.06],[0,-Rt+.19,Rt*2,.06]].forEach(([N,A,q,Z])=>{const nt=new S(new ot(q,.14,Z),yr);nt.position.set(N,.24,A),i.add(nt)}),[-1,1].forEach(N=>{const A=new S(new ot(.06,.14,H-M-.4),yr);A.position.set(N*(Rt-.19),.24,jt),i.add(A)});const mp=Vt(14272932);[-1,1].forEach(N=>{const A=new S(new ot(.14,2.5,.6),mp);A.position.set(-Rt+.32,1.55,1.2+N*(kn/2+.28)),i.add(A)});const ka=new S(new gt(.035,.035,kn+1.5,8),Vt(7031342));ka.rotation.x=Math.PI/2,ka.position.set(-Rt+.32,2.88,1.2),i.add(ka);const Ws=new Jt;Ws.position.set(0,0,-2.2);const Ad=Tt(1.8,.08,.95,8017462);Ad.position.y=.44,Ws.add(Ad),[[-.78,.36],[.78,.36],[-.78,-.36],[.78,-.36]].forEach(([N,A])=>{const q=Tt(.08,.42,.08,5914406);q.position.set(N,.21,A),Ws.add(q)});const Ha=Tt(.42,.05,.3,3829642);Ha.position.set(-.35,.5,.05),Ha.rotation.y=.2,Ws.add(Ha);const Rd=new S(new gt(.17,.1,.09,12),Vt(13214812,{metalness:.6,roughness:.4}));Rd.position.set(.4,.51,-.05),Ws.add(Rd),i.add(Ws);const Cd=ku(-Rt+.9,-M-.9+0,2.1);Cd.position.set(-Rt+.95,.2,-M-.9),i.add(Cd);const Pd=new S(new gt(.42,.32,.62,12),Vt(11036490));Pd.position.set(-Rt+.95,.51,-M-.9),i.add(Pd);const Bo=new Jt;Bo.position.set(Rt-.55,0,-3.2),[-1.4,0,1.4].forEach(N=>{const A=Tt(.35,2,.08,7031342);A.position.set(0,1,N),Bo.add(A)}),[.6,1.2,1.8].forEach(N=>{const A=Tt(.42,.07,3,8018488);A.position.set(0,N,0),Bo.add(A)}),[3829642,9058890,14203e3,4880962].forEach((N,A)=>{const q=Tt(.26,.3,.2,N);q.position.set(0,.78+A%2*.6,-1.2+A*.6),Bo.add(q)}),i.add(Bo);const Id=e(Rt-.55,-3.2);t(Id.x,Id.z,.5,3);const gp=8017203,zo=6045478,_p=(()=>{const N=document.createElement("canvas");N.width=256,N.height=256;const A=N.getContext("2d");A.fillStyle="#8a6238",A.fillRect(0,0,256,256);for(let Z=0;Z<90;Z++){const nt=Math.random()*256;A.strokeStyle=`rgba(70,44,22,${.05+Math.random()*.12})`,A.lineWidth=.6+Math.random()*1.6,A.beginPath(),A.moveTo(0,nt);for(let Et=0;Et<=256;Et+=24)A.lineTo(Et,nt+Math.sin(Et*.03+Z)*2.4);A.stroke()}for(let Z=0;Z<5;Z++){const nt=Math.random()*256;A.strokeStyle="rgba(60,36,18,0.18)",A.lineWidth=2,A.beginPath(),A.moveTo(nt,0);for(let Et=0;Et<=256;Et+=24)A.lineTo(nt+Math.sin(Et*.04+Z)*3,Et);A.stroke()}const q=new on(N);return q.colorSpace=Se,q.wrapS=q.wrapT=Ye,q})(),vp=new ge({color:16777215,map:_p,roughness:.62}),Ln=new Jt;Ln.position.set(-Rt+1.1,0,1.2);const Mr=new S(new ot(1.18,.055,1.9),vp);Mr.position.y=.76,Mr.castShadow=!0,Mr.receiveShadow=!0,Ln.add(Mr);const Ld=new S(new ot(1.24,.03,1.96),Vt(zo,{roughness:.7}));Ld.position.y=.727,Ln.add(Ld);const Dd=Tt(.05,.11,1.86,zo);Dd.position.set(.575,.665,0),Ln.add(Dd),[-1,1].forEach(N=>{const A=Tt(1.14,.11,.05,zo);A.position.set(0,.665,N*.905),Ln.add(A)});const Ud=Tt(.04,.15,.62,gp);Ud.position.set(.6,.66,.34),Ln.add(Ud);const Nd=new S(new Yt(.016,12,10),Vt(11569982,{metalness:.72,roughness:.3}));Nd.position.set(.635,.66,.34),Ln.add(Nd),[[-.5,.84],[.5,.84],[-.5,-.84],[.5,-.84]].forEach(([N,A])=>{const q=Tt(.065,.7,.065,zo);q.position.set(N,.35,A),Ln.add(q);const Z=Tt(.085,.05,.085,zo);Z.position.set(N,.025,A),Ln.add(Z)});const Va=Tt(.24,.035,.32,9383724);Va.position.set(-.05,.805,-.52),Va.rotation.y=.18,Ln.add(Va);const Ga=Tt(.22,.03,.3,3099243);Ga.position.set(-.03,.838,-.5),Ga.rotation.y=-.12,Ln.add(Ga);const Fd=new S(new gt(.075,.09,.03,16),Vt(11569982,{metalness:.7,roughness:.35}));Fd.position.set(-.28,.8,.55),Ln.add(Fd);const Od=new S(new gt(.012,.014,.34,10),Vt(11569982,{metalness:.7,roughness:.35}));Od.position.set(-.28,.98,.55),Ln.add(Od);const Wa=new S(new Kn(.15,.16,18,1,!0),Vt(3104082,{roughness:.8,side:rn}));Wa.position.set(-.28,1.2,.55),Wa.rotation.x=Math.PI,Ln.add(Wa),i.add(Ln);const Bd=e(-Rt+1.1,1.2);t(Bd.x,Bd.z,1.3,2.1);const vs=new Jt;vs.position.set(-Rt+2.15,0,1.2),vs.rotation.y=-Math.PI/2;const zd=Tt(.44,.05,.42,7031342);zd.position.y=.45,vs.add(zd),[[-.18,.17],[.18,.17],[-.18,-.17],[.18,-.17]].forEach(([N,A])=>{const q=Tt(.045,.45,.045,6045478);q.position.set(N,.225,A),vs.add(q)}),[-1,1].forEach(N=>{const A=Tt(.045,.55,.045,6045478);A.position.set(N*.19,.72,-.185),vs.add(A)}),[.86,1.02].forEach((N,A)=>{const q=Tt(.34,A===0?.09:.07,.03,7031342);q.position.set(0,N,-.185),vs.add(q)}),i.add(vs);const kd=e(-Rt+2.15,1.2);t(kd.x,kd.z,.6,.6);const xs=new Jt;xs.position.set(Rt-.66,0,1.9);const Hd=11043663,Vd=Tt(.08,2.2,1.7,7032624);Vd.position.set(.21,1.1,0),xs.add(Vd),[-1,1].forEach(N=>{const A=Tt(.5,2.2,.06,Hd);A.position.set(0,1.1,N*.82),xs.add(A)}),[.04,2.16].forEach(N=>{const A=Tt(.5,.08,1.7,Hd);A.position.set(0,N,0),xs.add(A)});const Gd=[9058890,3103338,14203e3,4880962,8017462,3829642];for(let N=0;N<4;N++){const A=.42+N*.52,q=Tt(.46,.05,1.6,9399362);q.position.set(0,A,0),xs.add(q);let Z=-.66,nt=0;for(;Z<.6;){const Et=.26+(N*7+nt*3)%5*.03,ee=.06+(N+nt)%3*.02,ne=Tt(.26,Et,ee,Gd[(N*3+nt)%Gd.length]);ne.position.set(-.07,A+.03+Et/2,Z+ee/2),xs.add(ne),Z+=ee+.02,nt+=1}}i.add(xs);const Wd=e(Rt-.66,1.9);t(Wd.x,Wd.z,.6,1.8);const ys=new Jt;ys.position.set(Rt-.95,.2,3.6);const Xd=new S(new gt(.26,.19,.42,14),Vt(11565650));Xd.position.y=.21,ys.add(Xd);const qd=new S(new gt(.28,.27,.06,14),Vt(10250821));qd.position.y=.42,ys.add(qd);const Yd=new S(new gt(.24,.24,.04,12),Vt(4863526));Yd.position.y=.43,ys.add(Yd);const xp=[4156218,4880962,3498031],yp=new Yt(1,8,6);for(let N=0;N<16;N++){const A=N/16*Math.PI*2+N%3*.2,q=.55+N*7%10/10*.75,Z=new S(yp,Vt(xp[N%3]));Z.scale.set(.1,.03,.19),Z.position.set(Math.cos(A)*(.1+N*3%7/20),q,Math.sin(A)*(.1+N*5%7/20)),Z.rotation.set(.5*Math.sin(A),-A,.35),Z.castShadow=!0,ys.add(Z)}const $d=new S(new gt(.035,.05,.9,6),Vt(5925690));$d.position.y=.85,ys.add($d),i.add(ys);const Wi=new Jt;Wi.position.set(3.5,0,-1.4),Wi.rotation.y=-1.9;const Kd=Tt(.95,.42,.9,3103338);Kd.position.y=.46,Wi.add(Kd);const Xa=Tt(.95,.85,.22,3103338);Xa.position.set(0,.92,-.36),Xa.rotation.x=-.1,Wi.add(Xa),[-1,1].forEach(N=>{const A=Tt(.18,.3,.9,3103338);A.position.set(N*.47,.66,0),Wi.add(A)}),[[-.38,-.32],[.38,-.32],[-.38,.32],[.38,.32]].forEach(([N,A])=>{const q=Tt(.09,.26,.09,5914406);q.position.set(N,.13,A),Wi.add(q)});const qa=Tt(.4,.4,.14,14203e3);qa.position.set(.1,.78,-.18),qa.rotation.z=.16,Wi.add(qa),i.add(Wi);const Zd=e(3.5,-1.4);t(Zd.x,Zd.z,1,1);const Xs=new Jt;Xs.position.set(3.6,0,-2.6);const Jd=new S(new gt(.38,.38,.06,16),Vt(8215096));Jd.position.y=.56,Xs.add(Jd);const jd=new S(new gt(.06,.08,.56,10),Vt(5914406));jd.position.y=.28,Xs.add(jd);const Qd=new S(new gt(.26,.3,.05,12),Vt(5914406));Qd.position.y=.03,Xs.add(Qd);const th=new S(new gt(.07,.06,.11,10),Vt(15261128));th.position.set(.12,.65,.05),Xs.add(th),i.add(Xs);const eh=new S(new gt(.22,.28,.06,12),Vt(12163672,{metalness:.25,roughness:.55}));eh.position.set(2.9,.24,-4.9),i.add(eh);const nh=new S(new gt(.04,.04,1.5,8),Vt(12163672,{metalness:.25,roughness:.55}));nh.position.set(2.9,1,-4.9),i.add(nh);const Mp=Vt(16179900,{side:rn,emissive:16757575,emissiveIntensity:.28,roughness:.95}),ih=new S(new gt(.27,.42,.36,24,1,!0),Mp);ih.position.set(2.9,1.85,-4.9),i.add(ih);const Ya=new S(new Rn(.27,.012,6,24),Vt(12163672,{metalness:.25,roughness:.55}));Ya.rotation.x=Math.PI/2,Ya.position.set(2.9,2.03,-4.9),i.add(Ya);const $a=new S(new Rn(.42,.012,6,28),Vt(12163672,{metalness:.25,roughness:.55}));$a.rotation.x=Math.PI/2,$a.position.set(2.9,1.67,-4.9),i.add($a);const sh=new S(new Yt(.07,10,8),new ge({color:16774096,emissive:16764810,emissiveIntensity:.85}));sh.position.set(2.9,1.78,-4.9),i.add(sh);const oh=new An(16763274,9,9,2);oh.position.set(2.9,1.8,-4.9),i.add(oh);const mi=new Jt,Ka=Y-.62;mi.position.set(0,Ka,-1.6);const wr=3813416,rh=new S(new gt(.11,.14,.07,12),Vt(wr));rh.position.y=Y-.16-Ka,mi.add(rh);const ah=new S(new gt(.028,.028,.42,8),Vt(wr));ah.position.y=Y-.36-Ka,mi.add(ah);const ch=new S(new gt(.135,.115,.2,16),Vt(wr));ch.position.y=0,mi.add(ch);const lh=new S(new gt(.06,.1,.06,14),Vt(wr));lh.position.y=-.13,mi.add(lh);for(let N=0;N<4;N++){const A=N/4*Math.PI*2,q=Tt(.24,.022,.05,4864556);q.position.set(Math.cos(A)*.2,-.04,Math.sin(A)*.2),q.rotation.y=-A,mi.add(q);const Z=Tt(.86,.024,.2,8017462);Z.position.set(Math.cos(A)*.66,-.04,Math.sin(A)*.66),Z.rotation.y=-A,Z.rotation.z=.08,mi.add(Z)}const Za=new S(new Yt(.11,14,10),new ge({color:16773842,emissive:16763526,emissiveIntensity:.55,roughness:.5}));Za.position.y=-.2,Za.scale.set(1,.8,1),mi.add(Za),i.add(mi);const Ja=new An(16768176,19,13,2);Ja.position.set(0,Y-.5,.5),i.add(Ja);const dh=new S(new gt(.3,.22,.14,12),Vt(3813416));dh.position.set(0,Y-.55,.5),i.add(dh);const ja=Vt(15260866,{roughness:.92});[-1,1].forEach(N=>{const A=new S(new ot(.14,.16,H-M-.1),ja);A.position.set(N*(Rt-.07),Y-.22,jt),i.add(A)}),[M+.07,H-.07].forEach(N=>{const A=new S(new ot(Rt*2-.1,.16,.14),ja);A.position.set(0,Y-.22,N),i.add(A)});const hh=new S(new gt(.42,.46,.06,20),ja);hh.position.set(0,Y-.145,.5),i.add(hh);const wp=(N,A,q)=>{const Z=document.createElement("canvas");Z.width=160,Z.height=210;const nt=Z.getContext("2d"),Et=nt.createLinearGradient(0,0,0,150);Et.addColorStop(0,N),Et.addColorStop(1,A),nt.fillStyle=Et,nt.fillRect(0,0,160,150),nt.fillStyle="rgba(255,238,200,0.85)",nt.beginPath(),nt.arc(104,96,15,0,Math.PI*2),nt.fill(),nt.fillStyle=q,nt.beginPath(),nt.moveTo(0,150),nt.bezierCurveTo(40,132,92,156,160,138),nt.lineTo(160,210),nt.lineTo(0,210),nt.closePath(),nt.fill(),nt.fillStyle="rgba(60,40,24,0.55)",nt.beginPath(),nt.moveTo(0,168),nt.bezierCurveTo(50,158,100,178,160,164),nt.lineTo(160,210),nt.lineTo(0,210),nt.closePath(),nt.fill(),nt.strokeStyle="rgba(48,32,20,0.8)",nt.lineWidth=3,nt.beginPath(),nt.moveTo(44,168),nt.quadraticCurveTo(40,140,46,122),nt.stroke(),nt.lineWidth=2;for(let ne=0;ne<6;ne++){const zt=-.35-ne*.42;nt.beginPath(),nt.moveTo(46,122),nt.quadraticCurveTo(46+Math.cos(zt)*16,122+Math.sin(zt)*16,46+Math.cos(zt)*26,122+Math.sin(zt)*26+7),nt.stroke()}const ee=new on(Z);return ee.colorSpace=Se,ee};[[-1.5,1.05,"#e8c489","#f0d6a6","#b98d5c"],[.9,.85,"#d9b98a","#e6cfa4","#a97f52"]].forEach(([N,A,q,Z,nt])=>{const Et=.9*A,ee=1.18*A,ne=new S(new ot(Et,ee,.06),Vt(11569982,{metalness:.45,roughness:.45}));ne.position.set(N,2.12,M+.21),i.add(ne);const zt=new S(new Ue(Et-.14,ee-.14),new ge({map:wp(q,Z,nt),roughness:.9}));zt.position.set(N,2.12,M+.245),i.add(zt)});const qs=7,ko=M-qs,Hn=(M+ko)/2,Qa=new S(new ot(Rt*2,.2,qs),new ge({map:G,roughness:.72}));Qa.position.set(0,.1,Hn),Qa.receiveShadow=!0,i.add(Qa);const uh=new S(new ot(Rt*2+.4,.24,qs),new ge({map:Dt,roughness:.95,emissive:14272164,emissiveIntensity:.34}));uh.position.set(0,Y,Hn),i.add(uh),[-1,1].forEach(N=>{const A=new S(new ot(X,Q,qs),Xt);A.position.set(N*Rt,Q/2,Hn),A.receiveShadow=!0,i.add(A);const q=e(N*Rt,Hn);t(q.x,q.z,X+.1,qs)});const tc=new S(new ot(Rt*2,Q,X),Xt);tc.position.set(0,Q/2,ko),tc.receiveShadow=!0,i.add(tc);const fh=e(0,ko);if(t(fh.x,fh.z,Rt*2,X+.1),[[0,M-.19,Rt*2,.06],[0,ko+.19,Rt*2,.06]].forEach(([N,A,q,Z])=>{const nt=new S(new ot(q,.14,Z),yr);nt.position.set(N,.07,A),i.add(nt)}),[-1,1].forEach(N=>{const A=new S(new ot(.06,.14,qs),yr);A.position.set(N*(Rt-.19),.07,Hn),i.add(A)}),n){const N=e(-Rt,ko),A=e(Rt,M);n(Math.min(N.x,A.x),Math.max(N.x,A.x),Math.min(N.z,A.z),Math.max(N.z,A.z),3.9)}const ph=7031342,Ti=new Jt;Ti.position.set(-4.4,0,Hn-.6);const mh=Tt(2,.34,2.3,ph);mh.position.y=.2,Ti.add(mh);const gh=Tt(2.14,1.05,.12,ph);gh.position.set(0,.75,-1.16),Ti.add(gh);const _h=Tt(1.9,.24,2.16,15919832);_h.position.y=.48,Ti.add(_h);const vh=Tt(1.94,.16,1.5,13621469);vh.position.set(0,.63,.28),Ti.add(vh);const xh=Tt(1.94,.1,.22,15134449);xh.position.set(0,.7,-.5),Ti.add(xh),[-.46,.46].forEach(N=>{const A=Tt(.78,.16,.42,16249316);A.position.set(N,.66,-.92),A.rotation.x=-.12,Ti.add(A)}),[[-.92,-1.05],[.92,-1.05],[-.92,1.05],[.92,1.05]].forEach(([N,A])=>{const q=Tt(.12,.2,.12,4862496);q.position.set(N,.1,A),Ti.add(q)}),i.add(Ti);const yh=e(-4.4,Hn-.6);t(yh.x,yh.z,2.1,2.4);const Sp=8017203;[[-6.05,-11.35],[-2.75,-11.35]].forEach(([N,A])=>{const q=Tt(.48,.52,.42,Sp);q.position.set(N,.26,A),i.add(q);const Z=new S(new Yt(.025,8,6),Vt(12163672,{metalness:.3,roughness:.5}));Z.position.set(N,.34,A+.22),i.add(Z);const nt=new S(new gt(.09,.11,.04,12),Vt(12163672,{metalness:.3,roughness:.5}));nt.position.set(N,.54,A),i.add(nt);const Et=new S(new gt(.018,.018,.26,8),Vt(12163672,{metalness:.3,roughness:.5}));Et.position.set(N,.68,A),i.add(Et);const ee=new S(new gt(.13,.17,.18,16,1,!0),Vt(16179900,{side:rn,emissive:16757575,emissiveIntensity:.25,roughness:.95}));ee.position.set(N,.86,A),i.add(ee);const ne=e(N,A);t(ne.x,ne.z,.5,.45)});const Ys=new Jt;Ys.position.set(Rt-.42,0,Hn-1.6);const Mh=Tt(.72,2.3,2.2,9069112);Mh.position.y=1.15,Ys.add(Mh),[-.54,.54].forEach(N=>{const A=Tt(.06,2.14,1,10252352);A.position.set(-.38,1.15,N),Ys.add(A);const q=new S(new gt(.016,.016,.16,8),Vt(12163672,{metalness:.5,roughness:.4}));q.position.set(-.44,1.15,N+(N<0?.42:-.42)),Ys.add(q)});const wh=Tt(.8,.06,2.26,8017203);wh.position.y=2.33,Ys.add(wh),i.add(Ys);const Sh=e(Rt-.42,Hn+.4);t(Sh.x,Sh.z,.8,2.3);const bh=new S(new ot(3.4,.03,3),new ge({color:9067082,roughness:.95}));bh.position.set(-4.4,.225,Hn-.4),i.add(bh);const Eh=Tt(1.5,.36,.46,7031342);Eh.position.set(-4.4,.34,Hn+1.15),i.add(Eh);const Th=new An(16768176,13,11,2);Th.position.set(-4.4,Y-.6,Hn-.4),i.add(Th);const Ah=new S(new gt(.02,.02,.5,6),Vt(3813416));Ah.position.set(-4.4,Y-.3,Hn-.4),i.add(Ah);const Rh=new S(new gt(.24,.3,.26,18,1,!0),Vt(16179900,{side:rn,emissive:16757575,emissiveIntensity:.3,roughness:.95}));return Rh.position.set(-4.4,Y-.62,Hn-.4),i.add(Rh),{fan:mi,roomLight:Ja}}const Bn=new Map,Hu='Tajawal, "Noto Kufi Arabic", "Geeza Pro", "Segoe UI", system-ui, sans-serif';function xr(i,t){const e=new on(i);return e.colorSpace=Se,e.anisotropy=4,t&&(e.wrapS=e.wrapT=Ye,e.repeat.set(t[0],t[1])),e}function Jf(i,t={}){const{w:e=512,h:n=160,bg:s="#FFF6E2",fg:o="#2B1B3A",border:r="#E2B25F"}=t,a=`s|${i}|${e}|${n}|${s}|${o}|${r}`;if(Bn.has(a))return Bn.get(a);const c=document.createElement("canvas");c.width=e,c.height=n;const l=c.getContext("2d");l.fillStyle=s,l.fillRect(0,0,e,n);const d=Math.max(6,n*.055);l.strokeStyle=r,l.lineWidth=d,l.strokeRect(d/2,d/2,e-d,n-d),l.fillStyle=o,l.textAlign="center",l.textBaseline="middle",l.direction="rtl";let u=Math.floor(n*.52);for(l.font=`700 ${u}px ${Hu}`;l.measureText(i).width>e*.86&&u>14;)u-=2,l.font=`700 ${u}px ${Hu}`;l.fillText(i,e/2,n/2+n*.04);const h=xr(c);return Bn.set(a,h),h}function Wx(){const i="sand";if(Bn.has(i))return Bn.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#E7D2A8",e.fillRect(0,0,128,128);for(let s=0;s<900;s++){const o=Math.random()*128,r=Math.random()*128;e.fillStyle=Math.random()>.5?"rgba(196,166,116,0.35)":"rgba(255,246,226,0.35)",e.fillRect(o,r,2,2)}const n=xr(t,[40,40]);return Bn.set(i,n),n}function Vu(){const i="stone";if(Bn.has(i))return Bn.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#D8C6A4",e.fillRect(0,0,128,128),e.strokeStyle="rgba(150,126,94,0.5)",e.lineWidth=2;for(let s=0;s<=128;s+=32){e.beginPath(),e.moveTo(0,s),e.lineTo(128,s),e.stroke();const o=s/32%2?32:0;for(let r=o;r<=128;r+=64)e.beginPath(),e.moveTo(r,s),e.lineTo(r,s+32),e.stroke()}const n=xr(t,[1,1]);return n.wrapS=n.wrapT=Ye,Bn.set(i,n),n}function Gu(i="plain"){const t=`sidewin-${i}`;if(Bn.has(t))return Bn.get(t);const e=128,n=192,s=document.createElement("canvas");s.width=e,s.height=n;const o=s.getContext("2d");o.fillStyle="#E3CFAC",o.fillRect(0,0,e,n);const r=26,a=18,c=76,l=132;o.fillStyle="#8d7654",o.fillRect(r-5,a-5,c+10,l+10);const d=o.createLinearGradient(0,a,0,a+l);if(d.addColorStop(0,"#6f6194"),d.addColorStop(.45,"#8a7a9c"),d.addColorStop(1,"#b9906f"),o.fillStyle=d,o.fillRect(r,a,c,l),o.save(),o.globalAlpha=.18,o.fillStyle="#ffffff",o.beginPath(),o.moveTo(r,a+l*.55),o.lineTo(r+c,a+l*.12),o.lineTo(r+c,a+l*.3),o.lineTo(r,a+l*.78),o.closePath(),o.fill(),o.restore(),o.strokeStyle="#8a6b4a",o.lineWidth=6,o.strokeRect(r,a,c,l),o.lineWidth=4,o.beginPath(),o.moveTo(r+c/2,a),o.lineTo(r+c/2,a+l),o.moveTo(r,a+l*.42),o.lineTo(r+c,a+l*.42),o.stroke(),i==="shutters")for(const h of[4,e-22]){o.fillStyle="#6b4630",o.fillRect(h,a-2,18,l+4),o.fillStyle="#57381f";for(let f=0;f<9;f+=1)o.fillRect(h+3,a+6+f*(l/9),12,4)}else if(i==="mashrabiya"){o.save(),o.beginPath(),o.rect(r,a+l*.42,c,l*.58),o.clip(),o.strokeStyle="#4a2f1f",o.lineWidth=3;for(let h=-6;h<12;h+=1)o.beginPath(),o.moveTo(r+h*12,a+l*.42),o.lineTo(r+h*12+60,a+l),o.stroke(),o.beginPath(),o.moveTo(r+h*12,a+l),o.lineTo(r+h*12+60,a+l*.42),o.stroke();o.restore()}o.save(),o.globalAlpha=.22,o.fillStyle="#6b5540";for(let h=0;h<7;h+=1){const f=r+4+h*11,g=12+h*7%20;o.fillRect(f,a+l+6,3+h%3,g)}o.restore(),o.save(),o.globalAlpha=.35,o.fillStyle="#4a3524",o.fillRect(r-6,a+l+2,c+12,5),o.restore();const u=xr(s);return Bn.set(t,u),u}function Vc(){const i="plaster";if(Bn.has(i))return Bn.get(i);const t=512,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#dcc49a"),s.addColorStop(.5,"#d3b98d"),s.addColorStop(1,"#c9ad82"),n.fillStyle=s,n.fillRect(0,0,t,t);for(let r=0;r<90;r+=1){const a=Math.random()*t,c=Math.random()*t,l=24+Math.random()*90,d=Math.random()>.5,u=n.createRadialGradient(a,c,0,a,c,l);u.addColorStop(0,d?"rgba(238,222,190,0.30)":"rgba(160,132,96,0.24)"),u.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=u,n.beginPath(),n.arc(a,c,l,0,Math.PI*2),n.fill()}for(let r=0;r<26;r+=1){const a=Math.random()*t,c=3+Math.random()*14,l=40+Math.random()*200,d=Math.random()*(t-l),u=n.createLinearGradient(0,d,0,d+l);u.addColorStop(0,"rgba(120,95,66,0.20)"),u.addColorStop(1,"rgba(120,95,66,0)"),n.fillStyle=u,n.fillRect(a,d,c,l)}for(let r=0;r<6;r+=1){const a=Math.random()*(t-120),c=Math.random()*(t-90),l=40+Math.random()*90,d=30+Math.random()*70;n.fillStyle=Math.random()>.5?"rgba(226,206,172,0.55)":"rgba(188,160,120,0.45)",n.fillRect(a,c,l,d),n.strokeStyle="rgba(150,124,88,0.35)",n.lineWidth=1.5,n.strokeRect(a,c,l,d)}const o=xr(e,[1,1]);return o.wrapS=o.wrapT=Ye,Bn.set(i,o),o}const Xx={cinema:12823696,gem:13809039,pyramids:13349007,mosque:13217677,uni:13086094,dorm:13480077,ashrafco:13612440,villa:12560265,cafe:12888459,mall:12099713,rest:12822664,zoo:13020558,station:12953741,bday:14268049,tower:13086349,wed:13218192,flat:12493700,train:13809302,airport:12298643},qx={airport:13693439,ashrafco:16777215,bday:16777215,cafe:16777215,cinema:15204351,dorm:16777215,flat:14285311,gem:16777215,mall:12174002,mosque:16777215,rest:15728639,tower:16121855,train:16777215,uni:15925247,villa:15859711},Wu=1,da=.15,Ls=.22,jr=.8/(1-da-Ls),Ps=3.8,Xu=3.1,qu=3,Yu={cinema:"stone3",gem:"stone3",uni:"stone3",train:"stone3",tower:"stone3",ashrafco:"stone3",dorm:"apart70",flat:"apart70",station:"apart70",rest:"apart70",cafe:"plaster3",mosque:"plaster3",villa:"plaster3",bday:"plaster3",mall:"modern3",airport:"modern3",nile:"nileside"},Yx={cinema:"roof_cairo",gem:"roof_cairo",mosque:"roof_cairo",uni:"roof_cairo",dorm:"roof_cairo",ashrafco:"roof_cairo",villa:"roof_cairo",cafe:"roof_cairo",rest:"roof_cairo",bday:"roof_cairo",tower:"roof_cairo",wed:"roof_cairo",flat:"roof_cairo",train:"roof_cairo",mall:"roof_modern",airport:"roof_modern",park:"roof_cairo",nile:"roof_cairo",party:"roof_cairo"},$u=.46,$x=.86,Kx=new Bs;let ha=0,dd;const Zx=new Promise(i=>{dd=i});function tr(i,t){ha+=1;const e=Kx.load(i,()=>{ha-=1,t&&t(e),ha===0&&dd()});return e.colorSpace=Se,e.anisotropy=4,e}const Gc=new Map;function Le(i,t={}){const e=i+JSON.stringify(t);return Gc.has(e)||Gc.set(e,new ge({color:i,roughness:.9,metalness:0,...t})),Gc.get(e)}function ie(i,t,e,n,s){return new S(new ot(i,t,e),Le(n,s))}const Qn={sand:15390382,wall:14996402,ink:2825018,gold:14856799,cream:16774882,rose:14048384},Ku={cinema:{w:16,d:14,h:9,color:14267266,kind:"cinema"},gem:{w:26,d:20,h:14,color:15128248,kind:"museum"},pyramids:{w:38,d:28,h:0,color:Qn.sand,kind:"pyramids",open:!0},mosque:{w:16,d:16,h:9,color:15392708,kind:"mosque"},uni:{w:20,d:14,h:10,color:14732200,kind:"arches"},dorm:{w:14,d:12,h:18,color:14272166,kind:"tower"},ashrafco:{w:14,d:12,h:7,color:13220774,kind:"warehouse"},villa:{w:24,d:15,h:9.5,color:15786696,kind:"villa",slot:24,setback:12.5},cafe:{w:12,d:10,h:6,color:14264698,kind:"cafe"},park:{w:34,d:16,h:6.1,kind:"fair",band:1.6},mall:{w:18,d:14,h:12,color:15128252,kind:"mall"},nile:{w:34,d:16,h:6.1,kind:"nile",band:1.6},party:{w:26,d:16,h:7.5,kind:"party",band:1.6},rest:{w:14,d:12,h:7,color:14465172,kind:"generic"},zoo:{w:24,d:18,h:5,color:14075556,kind:"zoo",open:!0},station:{w:16,d:14,h:6,color:13616820,kind:"gas",open:!0},bday:{w:13,d:11,h:7,color:15257012,kind:"generic"},tower:{w:12,d:12,h:40,color:14734006,kind:"cairoTower"},wed:{w:20,d:16,h:5,color:15128248,kind:"garden",open:!0},flat:{w:13,d:11,h:14,color:14207148,kind:"tower"},train:{w:24,d:16,h:11,color:14865334,kind:"hall"},airport:{w:28,d:18,h:11,color:14602944,kind:"hall"}};function Zu(i,t=6,e=1.5,n={}){const s=Jf(i,n);return new S(new Ue(t,e),new ke({map:s,toneMapped:!1}))}function Jx(i=5){const t=new Jt,e=new S(new gt(.16,.26,i,6),Le(10122576));e.position.y=i/2,t.add(e);const n=Le(6261317,{side:rn});for(let s=0;s<6;s++){const o=new S(new Kn(.42,2.6,4),n);o.position.y=i-.2,o.rotation.z=Math.PI*.42,o.rotation.y=s/6*Math.PI*2,o.position.x=Math.cos(s/6*Math.PI*2)*.9,o.position.z=Math.sin(s/6*Math.PI*2)*.9,o.rotation.x=0,t.add(o)}return t}function jx(){const i=new Jt,t=Le(3354682),e=new S(new gt(.16,.22,.34,10),t);e.position.y=.17,i.add(e);const n=new S(new gt(.05,.075,2.45,10),t);n.position.y=1.52,i.add(n);const s=new S(new gt(.105,.105,.1,10),t);s.position.y=2.7,i.add(s);const o=new S(new gt(.075,.105,.2,6),new ge({color:8011538,emissive:16751932,emissiveIntensity:1.15,roughness:.45,metalness:0})),r=new S(new Vi(1.5,18),new ke({color:16757854,transparent:!0,opacity:.1,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.02,o.position.y=2.86,i.add(o);const a=new S(new Kn(.13,.12,6),t);a.position.y=3.01,i.add(a);const c=new S(new Yt(.035,8,6),t);return c.position.y=3.1,i.add(c),i.add(r),i}function Qx(i){const t=[],e=[],n=(T,ut,et,st,lt)=>e.push({minX:T,maxX:ut,minZ:et,maxZ:st,ceilY:lt}),s=[],o=new Map,r=[],a=new S(new Ue(900,900),new ge({color:Qn.sand,map:Wx(),roughness:1}));a.rotation.x=-Math.PI/2,a.name="ground",a.receiveShadow=!0,i.add(a);const c=(T,ut,et,st)=>{t.push({minX:T-et/2,maxX:T+et/2,minZ:ut-st/2,maxZ:ut+st/2})},l=5.2,d=3,u=2.4,h={w:14,d:12,h:8,color:Qn.wall,kind:"generic"},f=(T,ut)=>ut.slot||(ut.h>0&&T.facade?Math.min(ut.h,Ps)*jr:ut.w),g=[],v=[],p=[];hs.forEach((T,ut)=>{const et=Ku[T.id]||h,st={pl:T,cf:et,w:f(T,et)};et.h>0?(ut%2===0?g:v).push(st):p.push(st)});const m=new Map,x=[];let y=0,E=0;function I(T,ut){let st=-(T.reduce((lt,wt)=>lt+wt.w,0)+u*Math.max(0,T.length-1))/2;y=Math.min(y,st);for(const lt of T){const wt=st+lt.w/2,At=ut===0?-1:1;m.set(lt.pl.id,{x:wt,z:At*(l+d+(lt.cf.setback||0)+lt.cf.d/2),facing:ut}),st+=lt.w+u,E=Math.max(E,st)}}I(g,Math.PI),I(v,0),p.forEach((T,ut)=>{const et=ut%2===0?1:-1;m.set(T.pl.id,{x:-70+ut*42,z:et*(l+d+T.cf.d/2+46),facing:et>0?Math.PI:0})});for(const T of hs){const ut=Ku[T.id]||h,et=m.get(T.id)||{x:T.x*Wu,z:T.z*Wu,facing:0},st=et.x,lt=et.z,wt=et.facing,At=Math.cos(wt),R=Math.sin(wt),w=($,_t)=>({x:st+$*At+_t*R,z:lt-$*R+_t*At}),U=new Jt;if(U.position.set(st,.12,lt),U.rotation.y=wt,i.add(U),T.id==="villa"){Gx({group:U,addCollider:c,toWorld:w,addInterior:n}),x.push({x:st,side:Math.sign(lt)||1,gap:17.5}),x.push({x:st,side:-(Math.sign(lt)||1),gap:6.5});const $=w(0,22.5);o.set(T.id,{place:T,center:{x:st,z:lt},entrance:{x:$.x,z:$.z},group:U});continue}const rt=ut.w+6,ft=ut.d+6,ct=Vu().clone();ct.needsUpdate=!0,ct.wrapS=ct.wrapT=Ye,ct.repeat.set(rt/2,ft/4);const Ft=new S(new ot(rt,.12,ft),new ge({color:13349778,map:ct,roughness:1}));Ft.position.set(st,.06,lt),i.add(Ft),s.push({minX:st-rt/2,maxX:st+rt/2,minZ:lt-ft/2,maxZ:lt+ft/2,h:.12});const Pt=new S(new ot(rt+.4,.18,ft+.4),Le(12889734));Pt.position.set(st,.09,lt),Pt.renderOrder=-1,i.add(Pt);const at=ut.d,le=T.facade?Yu[T.id]:null,yt=le?Xu*qu:0,dt=le?Math.max(1,Math.min(3,Math.round((ut.h-Ps)/yt))):0,it=le?Ps+dt*yt+.5:ut.h;it>0&&x.push({x:st,side:Math.sign(lt)||1});const xt=it>0&&T.facade?tr("/emy-world-3d/"+T.facade):null,pt=le?tr("/emy-world-3d/art/storeys/g_"+T.id+".webp"):null,Wt=T.facade?Yx[T.id]:null,Lt=Wt?tr("/emy-world-3d/art/storeys/"+Wt+".webp"):null,re=Ps*(ut.band||1),k=xt?Math.min(it,re):0,St=k*jr,V=ut.slot||(xt?St:ut.w);if(xt&&(xt.wrapS=xt.wrapT=xn,xt.repeat.set(1,1-da-Ls),xt.offset.set(0,Ls)),it>0){if(xt){const $=Vc().clone();$.needsUpdate=!0,$.wrapS=$.wrapT=Ye,$.repeat.set(Math.max(1,at/9),Math.max(1,it/9));const _t=Xx[T.id]||15786178,Gt=[0,.16,.3,.09,.22][T.id.length%5],se=new ae(_t).lerp(new ae(8019778),Gt).getHex(),Zt=se,he=new ge({color:se,map:$,roughness:.95}),Ze=Le(10125148),Te=new S(new ot(V,it,at),[he,he,Ze,he,he,he]);Te.position.y=it/2,Te.castShadow=!0,Te.receiveShadow=!0,U.add(Te);const He=new S(new Ue(St,k),new ke({map:xt,toneMapped:!1}));He.position.set(0,k/2,at/2+.01),U.add(He),[-1,1].forEach(be=>{for(let Ae=.7;Ae<it-.3;Ae+=1.3){const Ce=ie(.28,1.05,.3,14271131);Ce.position.set(be*(V/2-.04),Ae,at/2-.15),U.add(Ce)}});const Ve=ie(V+.2,.8,at+.2,new ae(se).multiplyScalar(.82).getHex());Ve.position.y=.4,U.add(Ve),[-1,1].forEach(be=>{const Ae=ie(.32,.3,at+.34,Zt);Ae.position.set(be*(V/2+.05),it-.15,0),U.add(Ae)});const zn=it>12?5:4,Vn=Math.max(2,Math.round(at/2.7)),Gn=14996142,ve=[7307116,9068354,6254458,10123854];if([-1,1].forEach(be=>{for(let Rt=0;Rt<zn;Rt++){const M=2.4+Rt*((it-3.4)/Math.max(1,zn-1));for(let H=0;H<Vn;H++){const Y=-at/2+at/(Vn+1)*(H+1),X=(Rt*3+H)%5,G=ie(.12,1.66,1.26,Gn);G.position.set(be*(V/2+.06),M,Y),U.add(G);const bt=new ge({map:Gu(X===0?"shutters":X===1?"mashrabiya":"plain"),color:10132118,roughness:.45,metalness:.1}),Dt=new S(new ot(.08,1.4,1),bt);Dt.position.set(be*(V/2+.035),M,Y),U.add(Dt);const kt=ie(.34,.12,1.42,14206108);if(kt.position.set(be*(V/2+.1),M-.9,Y),U.add(kt),X===2||X===3){const Ht=ve[(Rt+H)%ve.length];[-1,1].forEach(jt=>{const Qt=ie(.07,1.4,.44,Ht);Qt.position.set(be*(V/2+.1),M,Y+jt*.42),U.add(Qt)})}if(X===4){const Ht=ie(.4,.42,.66,14078922);Ht.position.set(be*(V/2+.26),M-.58,Y),U.add(Ht);const jt=ie(.03,.34,.58,9407620);jt.position.set(be*(V/2+.47),M-.58,Y),U.add(jt)}}}const Ae=new S(new gt(.07,.07,it,6),Le(9274488));Ae.position.set(be*(V/2+.1),it/2,at/2-.3),U.add(Ae);const Ce=ie(.02,2.2+it%1.7,1.5,7034176,{transparent:!0,opacity:.1});Ce.position.set(be*(V/2+.02),1.2,-at/2+1.6),U.add(Ce)}),pt){const be=yt*.8,Ae=Math.min(1,St/be);for(let Ce=0;Ce<dt;Ce++){const Rt=Ce===0?pt:pt.clone();Rt.needsUpdate=!0,Rt.wrapS=Rt.wrapT=xn;const M=Ce%2===1;Rt.repeat.set(M?-Ae:Ae,1),Rt.offset.set(M?(1+Ae)/2:(1-Ae)/2,0);const H=new S(new Ue(St,yt),new ke({map:Rt,toneMapped:!1}));H.position.set(0,k+yt*(Ce+.5),at/2+.012+Ce*.002),U.add(H)}}if(!pt&&it>k+1.4){const be=Math.max(2,Math.round(V/2.2));for(let Ae=k+1.5;Ae+1.2<it;Ae+=3)for(let Ce=0;Ce<be;Ce++){const Rt=-V/2+V/(be+1)*(Ce+1),M=(Math.round(Ae)+Ce)%3===1?"shutters":"plain",H=Gu(M),Y=new ge({map:H,roughness:.55,metalness:.05}),X=new S(new ot(1.15,1.55,.1),Y);X.position.set(Rt,Ae,at/2+.05),U.add(X);const G=ie(1.35,.12,.3,15258798);G.position.set(Rt,Ae-.84,at/2+.09),U.add(G)}}if(Lt){Lt.wrapS=Lt.wrapT=xn;const be=$x-$u;Lt.repeat.set(1,be),Lt.offset.set(0,$u);const Ae=1.5/be,Ce=St/Ae,Rt=new S(new Ue(St,Ce),new ge({map:Lt,color:qx[T.id]||16777215,roughness:1,metalness:0}));Rt.position.set(0,it-.1+Ce/2,at/2+.02),U.add(Rt)}const hn=ie(V-.24,.25,at-.24,9137997);hn.position.y=it+.45,U.add(hn);const je=ie(St+1.2,.3,1.6,14469540);je.position.set(0,.15,at/2+.7),U.add(je);const yn=ie(St+1.2,.06,1.65,9270096);yn.position.set(0,.03,at/2+.7),U.add(yn)}else{const $=Vc().clone();$.needsUpdate=!0,$.wrapS=$.wrapT=Ye,$.repeat.set(Math.max(1,V/9),Math.max(1,it/9));const _t=new ge({color:ut.color,map:$,roughness:.95}),Gt=new S(new ot(V,it,at),_t);Gt.position.y=it/2,Gt.castShadow=!0,Gt.receiveShadow=!0,U.add(Gt);const se=ie(V+.6,.5,at+.6,15984328);se.position.y=it+.2,U.add(se);const Zt=[...T.id].reduce((he,Ze)=>he+Ze.charCodeAt(0),7);Bx(U,{w:V,h:it,d:at,kind:ut.kind,seed:Zt,mat:Le})}c(st,lt,V,at)}if(it===0&&T.facade){const $=Ps,_t=5,Gt=Ps*jr,se=tr("/emy-world-3d/"+T.facade);se.wrapS=se.wrapT=xn,se.repeat.set(.94,1-da-Ls),se.offset.set(.03,Ls);const Zt=lt>0?Math.PI:0,he=new Jt;he.position.set(st,.12,lt-Math.sign(lt)*(at/2+3.2)),he.rotation.y=Zt,i.add(he);const Ze=Vc().clone();Ze.needsUpdate=!0,Ze.wrapS=Ze.wrapT=Ye,Ze.repeat.set(Math.max(1,_t/9),Math.max(1,$/9));const Te=new ge({color:15786178,map:Ze,roughness:.95}),He=Le(10125148),Ve=new S(new ot(Gt,$,_t),[Te,Te,He,Te,Te,Te]);Ve.position.y=$/2,Ve.castShadow=!0,Ve.receiveShadow=!0,he.add(Ve);const zn=new S(new Ue(Gt*1.16,$*1.16),new ke({map:se,toneMapped:!1}));zn.position.set(0,$/2,_t/2+.01),he.add(zn),[-1,1].forEach(Ce=>{for(let Rt=.7;Rt<$-.3;Rt+=1.3){const M=ie(.26,1.05,.28,14271131);M.position.set(Ce*(Gt/2-.04),Rt,_t/2-.14),he.add(M)}});const Vn=ie(Gt+.1,.16,_t+.1,14271648);Vn.position.y=$+.08,he.add(Vn);const Gn=ie(Gt+.06,.18,_t+.06,9137997);Gn.position.y=$+.25,he.add(Gn);const ve=ie(Gt+.5,.16,1,14469540);ve.position.set(0,.08,_t/2+.5),he.add(ve);const hn=1.15,je=2.15,yn=14205856,be=ie(hn,je,.26,2365970);be.position.set(0,je/2,_t/2+.02),he.add(be),[-1,1].forEach(Ce=>{const Rt=ie(.14,je+.12,.34,yn);Rt.position.set(Ce*(hn/2+.07),(je+.12)/2,_t/2+.05),he.add(Rt)});const Ae=ie(hn+.42,.2,.38,yn);Ae.position.set(0,je+.22,_t/2+.05),he.add(Ae),c(he.position.x,he.position.z,Gt,_t)}if(!xt){const $=Math.min(V*.2,2.6),_t=Zu(T.name,$,$*.26);_t.position.set(0,it>0?Math.min(it*.62,it-1.6):2.2,at/2+.22),U.add(_t);const Gt=ie($+.3,$*.26+.3,.12,Qn.ink);Gt.position.set(0,_t.position.y,at/2+.06),U.add(Gt),it===0&&[-1,1].forEach(se=>{const Zt=ie(.1,_t.position.y,.1,9071172);Zt.position.set(se*($/2-.08),_t.position.y/2,at/2+.2),U.add(Zt)})}if(!xt||ut.kind==="villa")switch(ut.kind){case"cinema":{const $=ie(V*.8,2.2,1.2,Qn.ink);$.position.set(0,3.4,at/2+.7),U.add($);const _t=Zu(T.name,Math.min(V*.34,4.4),1.1,{bg:"#2B1B3A",fg:"#E2B25F",border:"#E2B25F"});_t.position.set(0,3.4,at/2+1.32),U.add(_t);for(let se=0;se<4;se++){const Zt=ie(V*.16,.12,1.6,se%2?Qn.cream:Qn.rose);Zt.position.set(-V*.28+se*V*.19,2.1,at/2+1),U.add(Zt)}const Gt=ie(3.4,2.4,.2,3811908);Gt.position.set(0,1.2,at/2+.08),U.add(Gt);break}case"museum":{for(let $=0;$<4;$++){const _t=ie(V*.9-$*1.6,.3,1.4,15786950);_t.position.set(0,.15+$*.3,at/2+1.6-$*1.2),U.add(_t)}for(let $=0;$<6;$++){const _t=new S(new gt(.45,.5,it*.8,10),Le(15918794));_t.position.set(-V*.36+$*(V*.72)/5,it*.4,at/2+.9),U.add(_t)}break}case"pyramids":{[[15,22],[11,16],[7,11]].forEach(([_t,Gt],se)=>{const Zt=new S(new Kn(_t,Gt,4),Le(14469020));Zt.rotation.y=Math.PI/4,Zt.position.set(-12+se*13,Gt/2,-4+se*3),U.add(Zt)});break}case"mosque":{const $=new S(new Yt(4.4,16,10,0,Math.PI*2,0,Math.PI/2),Le(15326400));$.position.set(0,it,0),U.add($);const _t=new S(new Kn(.25,1.6,8),Le(Qn.gold));_t.position.set(0,it+4.7,0),U.add(_t),[-1,1].forEach(Gt=>{const se=new S(new gt(.55,.75,16,8),Le(15524036));se.position.set(Gt*(V/2+1.2),8,at/2-1),U.add(se);const Zt=new S(new Kn(.8,1.8,8),Le(Qn.gold));Zt.position.set(Gt*(V/2+1.2),16.8,at/2-1),U.add(Zt)});break}case"arches":{for(let $=0;$<5;$++){const _t=ie(1,it*.7,1,15918794);_t.position.set(-V*.36+$*(V*.72)/4,it*.35,at/2+1),U.add(_t)}break}case"cairoTower":{const $=new S(new gt(2.2,3.2,40,12),Le(15129021));$.position.y=20,U.add($);const _t=new S(new gt(4.4,3.4,3.2,12),Le(15787208));_t.position.y=33,U.add(_t);const Gt=new S(new gt(.6,1.2,8,8),Le(Qn.gold));Gt.position.y=39,U.add(Gt);break}case"warehouse":{for(let $=0;$<3;$++){const _t=new S(new gt(.55,.55,1.2,10),Le([14048384,7317718,16767370][$]));_t.position.set(-3+$*2.2,.6,at/2+2.2),U.add(_t)}break}case"villa":{const $=ut.setback||0,_t=at/2+$,Gt=14207400,se=15260864,Zt=1.15,he=ie(V-.8,.12,$-.6,Gt);he.position.set(0,.06,at/2+$/2),U.add(he);const Ze=ie(3.2,.14,$-.4,se);Ze.position.set(0,.08,at/2+$/2),U.add(Ze);const Te=2.4,He=(V-2*Te)/2;[-1,1].forEach(ve=>{const hn=ie(He,Zt,.45,se);hn.position.set(ve*(Te+He/2),Zt/2,_t-.3),U.add(hn);const je=ie(He+.16,.14,.62,14470575);je.position.set(ve*(Te+He/2),Zt+.07,_t-.3),U.add(je);const yn=w(ve*(Te+He/2),_t-.3);c(yn.x,yn.z,He,.5);const be=ie(.9,2.7,.9,se);be.position.set(ve*Te,1.35,_t-.3),U.add(be);const Ae=ie(1.1,.16,1.1,14470575);Ae.position.set(ve*Te,2.76,_t-.3),U.add(Ae);const Ce=new S(new Yt(.22,10,8),Le(15128762));Ce.position.set(ve*Te,3,_t-.3),U.add(Ce);const Rt=w(ve*Te,_t-.3);c(Rt.x,Rt.z,1,1);const M=new Jt;M.position.set(ve*Te,0,_t-.35),M.rotation.y=ve*1.15;for(let G=0;G<5;G++){const bt=ie(.05,2.1,.05,2828848);bt.position.set(ve*(.25+G*.32),1.1,0),M.add(bt)}[.25,2.05].forEach(G=>{const bt=ie(1.7,.06,.05,2828848);bt.position.set(ve*1.05,G,0),M.add(bt)}),U.add(M);const H=ie(.45,1.7,$,se);H.position.set(ve*(V/2-.25),.85,at/2+$/2),U.add(H);const Y=ie(.6,.14,$,14470575);Y.position.set(ve*(V/2-.25),1.75,at/2+$/2),U.add(Y);const X=w(ve*(V/2-.25),at/2+$/2);c(X.x,X.z,.55,$)});const Ve=new Jt;Ve.position.set(6.6,0,at/2+$*.55);const zn=ie(6.2,.1,4,6271186,{roughness:.15,metalness:.15});zn.position.y=.05,Ve.add(zn),[[0,2.2,6.6,.4],[0,-2.2,6.6,.4],[3.3,0,.4,4.4],[-3.3,0,.4,4.4]].forEach(([ve,hn,je,yn])=>{const be=ie(je,.34,yn,14997434);be.position.set(ve,.17,hn),Ve.add(be)}),U.add(Ve);const Vn=w(6.6,at/2+$*.55);c(Vn.x,Vn.z,6.8,4.6),[[-6.6,.45],[6.4,.85],[-7.6,.85]].forEach(([ve,hn])=>{const je=w(ve,at/2+$*hn);Kt(je.x,je.z,5)});const Gn=new S(new Yt(.18,10,8),Le(16769968,{emissive:16757575,emissiveIntensity:1.2}));Gn.position.set(2.6,2.9,at/2+.3),U.add(Gn);break}case"cafe":{const $=ie(V*.9,.2,2.4,Qn.rose);$.position.set(0,3.2,at/2+1.1),U.add($);for(let _t=0;_t<3;_t++){const Gt=new S(new gt(.55,.55,.1,12),Le(16182488));Gt.position.set(-3.2+_t*3.2,.85,at/2+2.6),U.add(Gt);const se=new S(new gt(.08,.08,.85,6),Le(7034176));se.position.set(-3.2+_t*3.2,.42,at/2+2.6),U.add(se)}break}case"fair":break;case"nile":break;case"stage":break;case"zoo":{const $=Le(13482904);[[0,-9,24,.4],[0,9,24,.4],[-12,0,.4,18],[12,0,.4,18]].forEach(([_t,Gt,se,Zt])=>{const he=new S(new ot(se||.4,1.2,Zt||.4),$);he.position.set(_t,.6,Gt),U.add(he)});break}case"gas":{const $=ie(12,.5,8,15918794);$.position.set(0,4.6,0),U.add($),[-3,3].forEach(_t=>{const Gt=ie(.9,1.8,.6,14048384);Gt.position.set(_t,.9,0),U.add(Gt)});break}case"garden":{const $=new S(new Rn(2.6,.25,6,16,Math.PI),Le(Qn.rose));$.position.set(0,2.6,0),U.add($);for(let _t=0;_t<4;_t++){const Gt=ie(.8,.1,.8,16182488);Gt.position.set(-6+_t*4,.55,5),U.add(Gt)}break}case"hall":{const $=new S(new gt(6,6,V*.9,16,1,!0,0,Math.PI),Le(15260864,{side:rn}));$.rotation.z=Math.PI/2,$.position.set(0,it*.8,0),U.add($);break}}const Q=w(0,at/2+2.5),mt={x:Q.x,z:Q.z};o.set(T.id,{place:T,center:{x:st,z:lt},entrance:mt,group:U})}const C=E-y+26+54*2,B=(y+E)/2,j=Vu().clone();j.needsUpdate=!0,j.wrapS=j.wrapT=Ye,j.repeat.set(C/4,l*2/4);const _=new S(new ot(C,.12,l*2),new ge({color:10129539,map:j,roughness:1}));_.position.set(B,0,0),_.receiveShadow=!0,i.add(_),s.push({minX:B-C/2,maxX:B+C/2,minZ:-l,maxZ:l,h:.06});const b=1.15;[-1,1].forEach(T=>{const ut=[];for(let lt=B-C/2;lt<B+C/2;lt+=b+.06){const wt=new ot(b,.2,.36);wt.translate(lt+b/2,.1,T*(l+.18)),ut.push(wt)}const et=Nl(ut,!1),st=new S(et,Le(13616038));st.receiveShadow=!0,st.castShadow=!0,i.add(st)});const D=new Map;function O(T,ut,et,st){const lt=T.uuid+"|"+ut+"|"+et+"|"+st;let wt=D.get(lt);return wt||(wt=T.clone(),wt.needsUpdate=!0,wt.wrapS=Ye,wt.wrapT=xn,wt.repeat.set(ut,et),wt.offset.set(0,st),D.set(lt,wt)),wt}const z=new Map;function K(T,ut){let et=z.get(T);et||(et={done:!1,subs:[],tex:null},z.set(T,et),tr(T,st=>{et.tex=st,et.done=!0,et.subs.forEach(lt=>lt(st)),et.subs.length=0})),et.done?ut(et.tex):et.subs.push(ut)}const F=hs.filter(T=>T.facade&&Yu[T.id]);[1,-1].forEach(T=>{let ut=T>0?E+u:y-u;for(let et=0;et<15;et++){const st=8+et*7%6,lt=8+et*5%9+et%4*2,wt=10+et*3%5;[-1,1].forEach(At=>{const R=ut+T*st/2,w=At*(l+d+wt/2+et%3*1.4),U=new Jt;U.position.set(R,.12,w),U.rotation.y=At>0?Math.PI:0,i.add(U);const rt=F[(et*5+(At>0?3:0)+(T>0?7:0))%F.length],ft="/emy-world-3d/"+rt.facade,ct="/emy-world-3d/art/storeys/g_"+rt.id+".webp",Ft=[16777215,16182492,15391942,16643302,15720909,15918290],Pt=Ft[(et+(At>0?2:0)+(T>0?4:0))%Ft.length],at=Math.min(Ps,Math.max(2.6,lt-2.2)),le=Xu*qu,yt=Math.max(1,Math.min(3,Math.round((lt-at)/le))),dt=yt*le,it=at+dt,xt=at*jr,pt=Le(10125148),Wt=[{i:0,w:wt},{i:1,w:wt},{i:4,w:st},{i:5,w:st}],Lt=[pt,pt,pt,pt,pt,pt],re=[pt,pt,pt,pt,pt,pt];Wt.forEach(V=>{Lt[V.i]=new ke({color:Pt,toneMapped:!1}),re[V.i]=new ke({color:Pt,toneMapped:!1})});const k=new S(new ot(st,at,wt),Lt);if(k.position.y=at/2,U.add(k),dt>.4){const V=new S(new ot(st,dt,wt),re);V.position.y=at+dt/2,U.add(V)}K(ft,V=>{Wt.forEach(Q=>{const mt=Lt[Q.i];mt.map=O(V,Math.max(1,Math.round(Q.w/xt)),1-da-Ls,Ls),mt.needsUpdate=!0})}),K(ct,V=>{Wt.forEach(Q=>{const mt=re[Q.i];mt.map=O(V,Math.max(1,Math.round(Q.w/(le*.8))),yt,0),mt.needsUpdate=!0})});const St=ie(st+.4,.42,wt+.4,11047290);St.position.set(R,it+.21,w),i.add(St),c(R,w,st,wt)}),ut+=T*(st+u)}});const J=9071172,W=7032625;function ht(T,ut,et=.62,st=0){const lt=new Jt,wt=ie(et,et,et,J);wt.position.y=et/2,lt.add(wt),[-1,1].forEach(R=>{const w=ie(et*.08,et*.9,et*1.02,W);w.position.set(R*et*.32,et/2,0),lt.add(w)});const At=ie(et*1.02,et*.08,et*1.02,W);return At.position.y=et*.96,lt.add(At),lt.position.set(T,.12,ut),lt.rotation.y=st,i.add(lt),c(T,ut,et,et),lt}function Mt(T,ut,et){const st=new Jt,lt=ie(1.7,.09,.46,J);lt.position.y=.45,st.add(lt);const wt=ie(1.7,.42,.08,J);return wt.position.set(0,.72,-.19),st.add(wt),[-.72,.72].forEach(At=>{const R=ie(.1,.45,.42,W);R.position.set(At,.22,0),st.add(R)}),st.position.set(T,.12,ut),st.rotation.y=et,i.add(st),c(T,ut,1.7,.6),st}function Ct(T,ut,et){const st=new Jt,lt=ie(2,.16,1.1,J);lt.position.y=.78,st.add(lt),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([At,R])=>{const w=ie(.08,.34,.08,W);w.position.set(At*.92,.98,R*.48),st.add(w)}),[-.72,.72].forEach(At=>{const R=new S(new gt(.42,.42,.1,14),Le(4863268));R.rotation.z=Math.PI/2,R.position.set(At,.42,.6),st.add(R)});const wt=ie(.08,.08,1.5,W);return wt.position.set(0,.62,-1.2),wt.rotation.x=-.16,st.add(wt),[[-.4,0],[.15,.1],[.6,-.05]].forEach(([At,R],w)=>{const U=new S(new Yt(.24,10,8),Le(w%2?13215864:14205850));U.scale.set(1,.8,.9),U.position.set(At,.98,R),st.add(U)}),st.position.set(T,.12,ut),st.rotation.y=et,i.add(st),c(T,ut,2,1.2),st}function Kt(T,ut,et=4.4){const st=new Jt,lt=new S(new gt(.13,.2,et*.55,8),Le(8018490));lt.position.y=et*.28,st.add(lt);const wt=Le(6061890,{roughness:1});return[[0,.8,0,.78],[-.45,.72,.2,.58],[.45,.74,-.15,.62],[.1,.92,.1,.5]].forEach(([At,R,w,U])=>{const rt=new S(new Yt(1*U,10,8),wt);rt.position.set(At,et*R,w),rt.scale.set(1.1,.9,1.1),st.add(rt)}),st.position.set(T,.12,ut),i.add(st),c(T,ut,.5,.5),st}const te=(T,ut,et=2.4)=>{let st=T;for(let lt=0;lt<12;lt++){const wt=x.find(At=>At.side===ut&&Math.abs(At.x-st)<(At.gap||et));if(!wt)break;st=wt.x+(wt.gap||et)}return st},tt=14,vt=Math.ceil((B-C/2+6)/tt)*tt;for(let T=vt;T<B+C/2-6;T+=tt)[-1,1].forEach(ut=>{const et=jx(),st=ut*(l+.75);et.position.set(te(T+(ut>0?0:tt/2),ut),.12,st),i.add(et),c(et.position.x,st,.5,.5)});for(let T=vt-5;T<B+C/2-8;T+=27)[-1,1].forEach(ut=>{const et=Jx(5.2),st=ut*(l+.9);et.position.set(te(T+(ut>0?9:0),ut),.12,st),i.add(et),c(et.position.x,st,.6,.6)});const It=l+1,Nt=[["crate",-34,1,.2],["cart",-27,-1,0],["bench",-21,-1,0],["tree",-19.6,1,4.6],["crate",-9,1,.6],["tree",3,-1,4.2],["bench",9,1,0],["crate",15,-1,.1],["cart",22,1,0],["tree",30,-1,4.8],["bench",37,-1,0],["crate",44,1,.4]];for(const[T,ut,et,st]of Nt){const lt=et*It,wt=te(ut,et);T==="crate"?ht(wt,lt,.6,st):T==="bench"?Mt(wt,lt,et>0?Math.PI:0):T==="cart"?Ct(wt,lt,et>0?Math.PI:0):Kt(wt,lt,st)}const oe=(T,ut)=>{let et=0;for(const st of s)T>st.minX&&T<st.maxX&&ut>st.minZ&&ut<st.maxZ&&(et=Math.max(et,st.h));return et};i.updateMatrixWorld(!0);const $t=new Map;i.traverse(T=>{if(!T.isMesh||!T.geometry||T.userData.dynamic)return;const ut=T.material;if(!ut||Array.isArray(ut)||ut.transparent||ut.uniforms||ut.map||!T.geometry.getAttribute("uv")||!T.geometry.getAttribute("normal"))return;$t.has(ut.uuid)||$t.set(ut.uuid,{mat:ut,geos:[],meshes:[]});const et=$t.get(ut.uuid),st=T.geometry.clone();st.applyMatrix4(T.matrixWorld),et.geos.push(st),et.meshes.push(T)});let fe=0,_e=0;$t.forEach(({mat:T,geos:ut,meshes:et})=>{if(ut.length<2){ut.forEach(wt=>wt.dispose());return}const st=Nl(ut,!1);if(!st){ut.forEach(wt=>wt.dispose());return}ut.forEach(wt=>wt.dispose());const lt=new S(st,T);lt.castShadow=!0,lt.receiveShadow=!0,lt.name="merged-static",i.add(lt),et.forEach(wt=>{wt.parent&&wt.parent.remove(wt)}),fe+=et.length,_e+=et.length-1}),i.userData.mergeReport={mergedMeshes:fe,savedCalls:_e};const de=T=>r.forEach(ut=>ut(T));return ha===0&&dd(),{colliders:t,walkables:s,places:o,interiors:e,heightAt:oe,update:de,ready:Zx}}const Ju={skin:15779488,hair:7161134};function Mn(i,t={}){return new ge({color:i,roughness:.85,metalness:0,...t})}function t2(i=1){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,128);let n=i*9301+49297;const s=()=>(n=(n*9301+49297)%233280)/233280;for(let r=0;r<22;r++){const a=s()*128,c=3+s()*8,l=.74+s()*.18,d=e.createLinearGradient(a-c,0,a+c,0);d.addColorStop(0,"rgba(255,255,255,0)"),d.addColorStop(.5,`rgba(${Math.round(255*l)},${Math.round(252*l)},${Math.round(248*l)},0.6)`),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.fillRect(a-c,0,c*2,128)}for(let r=0;r<2200;r++){const a=.04+s()*.07;e.fillStyle=s()>.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a*.85})`,e.fillRect(s()*128,s()*128,1,1)}const o=new on(t);return o.wrapS=o.wrapT=Ye,o.repeat.set(2.2,2.2),o.anisotropy=4,o}function Li(i,t,e,n,s){const o=new Jt;return o.name=t,o.position.set(e,n,s),i.add(o),o}function _n(i,t,e,n=0,s=0,o=0){const r=new S(t,e);return r.position.set(s,n,o),i.add(r),r}function jf(i={}){const{height:t=1,skin:e=Ju.skin,hair:n=Ju.hair,top:s=15312814,lower:o=15312814,shoe:r=8014386,bag:a=null,girl:c=!0,hairLength:l=.13}=i,d=new Jt,u=new Jt;u.name="body",d.add(u);const h=Mn(e,{roughness:.72}),f=Mn(n,{roughness:.9}),g=t2(3),v=Mn(s,{roughness:.92,map:g}),p=Mn(o,{roughness:.92,map:g}),m=Mn(r,{roughness:.6}),x=Mn(new ae(s).multiplyScalar(.82).getHex(),{roughness:.9,map:g}),y=Mn(new ae(o).multiplyScalar(.84).getHex(),{roughness:.9,map:g}),E=Li(u,"hips",0,.62,0),I=Li(E,"torso",0,0,0),P=new S(new gt(.08,.076,.12,16),v);P.position.y=.06,I.add(P);const C=new S(new gt(.104,.08,.19,16),v);C.position.y=.195,C.scale.set(1,1,.7),I.add(C);for(const dt of[1,-1]){const it=new S(new Yt(.03,12,10),v);it.position.set(.088*dt,.262,0),it.scale.set(1.1,.75,.85),I.add(it)}const B=new S(new gt(.04,.055,.045,14),v);B.position.y=.286,I.add(B);const j=new S(new Rn(.041,.007,6,16),x);j.position.y=.306,j.rotation.x=Math.PI/2,I.add(j);const _=new S(new ot(.012,.1,.008),x);_.position.set(0,.225,.07),I.add(_);const b=Mn(3090982,{roughness:.4});for(let dt=0;dt<3;dt++){const it=new S(new Yt(.0055,10,8),b);it.position.set(0,.19+dt*.033,.075),it.scale.set(1,1,.55),I.add(it)}const D=new S(new gt(.085,.082,.026,16),x);if(D.position.y=.004,I.add(D),c){const dt=new gt(.084,.168,.27,40,6,!0),it=dt.attributes.position;for(let Lt=0;Lt<it.count;Lt++){const re=it.getX(Lt),k=it.getY(Lt),St=it.getZ(Lt),V=Math.atan2(St,re),Q=(.135-k)/.27,mt=1+.045*Math.sin(V*11)*Q+.02*Math.sin(V*23)*Q;it.setX(Lt,re*mt),it.setZ(Lt,St*mt),it.setY(Lt,k-.012*Q*Q)}dt.computeVertexNormals();const xt=new S(dt,p);xt.position.y=-.115,xt.material.side=rn,E.add(xt);const pt=new S(new gt(.099,.096,.04,28),y);pt.position.y=.014,E.add(pt);const Wt=new S(new Rn(.169,.006,6,28),y);Wt.rotation.x=Math.PI/2,Wt.position.y=-.252,E.add(Wt)}else{const dt=new S(new gt(.079,.098,.17,14),p);dt.position.y=-.072,E.add(dt)}const O=Li(I,"neck",0,.3,0);_n(O,new gt(.026,.03,.055,10),h,.018);const z=Li(O,"head",0,.055,0),K=.075,F=K*.9;_n(z,new Yt(K,22,18),h,F).scale.set(.9,1.06,.94);const W=Math.PI/2,ht=1.5,Mt=new S(new Yt(K*1.045,30,20,0,Math.PI*2,0,Math.PI*.3),f);Mt.position.y=F+.001,Mt.scale.set(.94,1.06,.97),z.add(Mt);const Ct=new S(new Yt(K*1.045,30,20,W+ht/2,Math.PI*2-ht,Math.PI*.26,Math.PI*.2),f);Ct.position.y=F+.001,Ct.scale.set(.94,1.06,.97),z.add(Ct);const Kt=new S(new Yt(K*1.045,30,20,W+ht/2,Math.PI*2-ht,Math.PI*.4,Math.PI*.46),f);Kt.position.y=F,Kt.scale.set(.94,1.06,.97),z.add(Kt);const te=new S(new Yt(K*.86,26,16),f);te.position.set(0,F+.029,.02),te.scale.set(1.06,.4,1),te.rotation.x=-.22,z.add(te);for(const dt of[1,-1]){const it=new S(new Yt(.016,8,6),h);it.position.set(.07*dt,F-.004,-.004),it.scale.set(.5,1,.8),z.add(it)}if(c){const dt=Math.PI*(.72+l*2.2),it=new S(new Yt(K*.99,30,24,W+ht/2,Math.PI*2-ht,0,dt),f);it.position.set(0,F-.004,-.01),it.scale.set(1,1.42,1.03),it.material.side=rn,z.add(it)}const tt=(dt,it)=>{const xt=dt/.0675,pt=(it-F)/.0795;return .0705*Math.sqrt(Math.max(.02,1-xt*xt-pt*pt))},vt=Mn(16183783,{roughness:.26}),It=Mn(4861724,{roughness:.22}),Nt=Mn(1707784,{roughness:.18}),oe=Mn(16776696,{roughness:.08}),$t=Mn(2824720,{roughness:.5}),fe=Mn(new ae(e).multiplyScalar(.9).getHex(),{roughness:.6}),_e=Mn(new ae(e).multiplyScalar(.46).getHex(),{roughness:.65}),de=Mn(new ae(e).multiplyScalar(.84).getHex(),{roughness:.8}),T=F+.009,ut=.027;for(const dt of[1,-1]){const it=ut*dt,xt=tt(ut,T)-.0075;_n(z,new Yt(.0185,14,10),de,T+.001,it,xt-.006).scale.set(1.05,.86,.5),_n(z,new Yt(.0155,16,12),vt,T,it,xt).scale.set(1,.86,.56),_n(z,new Yt(.009,14,12),It,T-4e-4,it,xt+.0145).scale.set(1,1,.35),_n(z,new Yt(.005,12,10),Nt,T-4e-4,it,xt+.017).scale.set(1,1,.3),_n(z,new Yt(.0022,8,8),oe,T+.004,it-.003,xt+.0182).scale.set(1,1,.6);const St=_n(z,new Yt(.0136,16,12,0,Math.PI*2,0,Math.PI*.46),h,T+.0016,it,xt+.0012);St.scale.set(1.08,.92,.74),St.rotation.x=-.44,_n(z,new Yt(.0135,12,10),de,T+.0135,it,xt+.002).scale.set(1.15,.34,.42);const Q=_n(z,new Rn(.0138,.0019,5,14,Math.PI*.95),$t,T+.0092,it,xt+.0062);Q.rotation.z=Math.PI*.04;const mt=_n(z,new Rn(.0114,.0024,5,12,Math.PI*.62),$t,T+.0182,it,xt+.0015);mt.scale.set(1.25,1,.55),mt.rotation.z=Math.PI*.19}const et=tt(0,F+.002);_n(z,new Yn(.0055,.02,3,8),h,F-.004,0,et-.001).scale.set(.9,1,.8),_n(z,new Yt(.0066,14,12),h,F-.0155,0,et+.0025).scale.set(1.3,.52,.85),_n(z,new Yt(.0072,10,8),de,F-.0225,0,et+.001).scale.set(1.15,.4,.6);const At=F-.0335,R=tt(0,At)-.001;_n(z,new Yt(.0105,14,12),fe,At+.0022,0,R+.001).scale.set(1.36,.21,.28),_n(z,new Yt(.0105,14,12),fe,At-.0026,0,R+.0015).scale.set(1.24,.26,.3),_n(z,new ot(.03,.0034,.005),_e,At,0,R+.0026);for(const dt of[1,-1])_n(z,new Yt(.0037,8,8),_e,At+.0016,.0148*dt,R+.0015).scale.set(1,.7,.6);function rt(dt){const it=dt==="L"?1:-1,xt=Li(I,`shoulder${dt}`,.086*it,.252,0);xt.rotation.z=.13*it;const pt=new S(new Yt(.032,16,12),v);pt.position.set(0,.004,0),pt.scale.set(1.15,.95,1.05),xt.add(pt);const Wt=new S(new Yn(.028,.085,3,10),v);Wt.position.y=-.062,xt.add(Wt);const Lt=new S(new gt(.0315,.0305,.028,14),x);Lt.position.y=-.114,xt.add(Lt);const re=Li(xt,`elbow${dt}`,0,-.126,0);re.rotation.x=.16;const k=new S(new Yn(.0235,.105,3,10),h);k.position.y=-.078,re.add(k);const St=new Jt;St.name=`hand${dt}`,St.position.y=-.152;const V=new S(new Yn(.0195,.03,3,10),h);V.position.y=-.014,V.scale.set(1.05,1,.66),St.add(V);for(let mt=0;mt<4;mt++){const $=new S(new Yn(.0062,.032,2,6),h);$.position.set(-.0125+mt*.0086,-.05,.001),$.rotation.z=(mt-1.5)*.06,$.rotation.x=.1,St.add($)}const Q=new S(new Yn(.0072,.024,2,6),h);return Q.position.set(.02,-.026,.007),Q.rotation.z=-.95,St.add(Q),re.add(St),{shoulder:xt,elbow:re}}rt("L"),rt("R");function ft(dt){const it=dt==="L"?1:-1,xt=Li(E,`hip${dt}`,.046*it,-.02,0),pt=new S(new Yn(.04,.2,3,9),c?h:p);if(pt.position.y=-.12,xt.add(pt),!c){const St=new S(new gt(.038,.036,.02,12),y);St.position.y=-.255,xt.add(St)}const Wt=Li(xt,`knee${dt}`,0,-.28,0),Lt=new S(new Yn(.032,.2,3,9),h);Lt.position.y=-.11,Wt.add(Lt);const re=Li(Wt,`ankle${dt}`,0,-.28,0),k=new S(new ot(.07,.045,.125),m);return k.position.set(0,-.014,.028),re.add(k),{hip:xt,knee:Wt,ankle:re}}if(ft("L"),ft("R"),a){const dt=Mn(a,{roughness:.7}),it=new ot(.036,.36,.018),xt=new S(it,dt);xt.position.set(.046,.148,.061),xt.rotation.z=-.6,xt.rotation.x=.04,I.add(xt);const pt=new S(it,dt);pt.position.set(.046,.148,-.061),pt.rotation.z=.6,pt.rotation.x=-.04,I.add(pt);const Wt=new S(new ot(.036,.022,.15),dt);Wt.position.set(-.057,.297,0),Wt.rotation.z=.06,I.add(Wt);const Lt=new S(new ot(.15,.13,.07),dt);Lt.position.set(.155,-.055,-.015),Lt.rotation.z=-.08,E.add(Lt);const re=new S(new ot(.155,.045,.075),dt);re.position.set(.155,.008,-.015),re.rotation.z=-.08,E.add(re)}const ct=new S(new Vi(.34,18),new ke({color:2825018,transparent:!0,opacity:.22,depthWrite:!1}));ct.rotation.x=-Math.PI/2,ct.position.y=.015,d.add(ct),d.scale.setScalar(t);const Ft=new Lx(u),Pt=e2(),at={idle:Ft.clipAction(Pt.idle),walk:Ft.clipAction(Pt.walk),run:Ft.clipAction(Pt.run)};at.idle.play();let le="idle";function yt(dt,it=.18){if(le===dt)return;const xt=at[dt];if(!xt)return;const pt=at[le];xt.reset(),xt.setEffectiveWeight(1),xt.play(),pt&&pt.crossFadeTo(xt,it,!1),le=dt}return{root:d,mixer:Ft,actions:at,play:yt,get current(){return le},shadow:ct}}function Ie(i,t,e,n){const s=[];return n.forEach(o=>s.push(o)),new fr(`${i}.${t}`,e,s)}function e2(){const i=[0,.25,.5,.75,1],t=[0,.125,.25,.375,.5,.625,.75,.875,1],e=x=>x.slice(4,8).concat(x.slice(0,5)),n=[.6,.44,.18,-.16,-.44,-.2,.08,.42,.6],s=e(n),o=[.1,.16,.12,.26,.52,.95,.72,.22,.1],r=e(o),a=[-.16,.02,.06,.2,.38,-.1,-.22,-.16,-.16],c=e(a),l=[-.34,-.2,-.02,.18,.34,.2,.02,-.18,-.34],d=e(l),u=[-.3,-.24,-.2,-.26,-.34,-.4,-.42,-.36,-.3],h=e(u),f=[.598,.614,.606,.594,.598,.614,.606,.594,.598],g=[.03,.012,0,-.012,-.03,-.012,0,.012,.03],v=new cr("walk",.95,[Ie("hipL","rotation[x]",t,n),Ie("hipR","rotation[x]",t,s),Ie("kneeL","rotation[x]",t,o),Ie("kneeR","rotation[x]",t,r),Ie("ankleL","rotation[x]",t,a),Ie("ankleR","rotation[x]",t,c),Ie("shoulderL","rotation[x]",t,l),Ie("shoulderR","rotation[x]",t,d),Ie("elbowL","rotation[x]",t,u),Ie("elbowR","rotation[x]",t,h),Ie("hips","position[y]",t,f),Ie("hips","rotation[z]",t,g),Ie("torso","rotation[y]",t,[.07,.035,0,-.035,-.07,-.035,0,.035,.07]),Ie("torso","rotation[x]",t,[.03,.03,.03,.03,.03,.03,.03,.03,.03]),Ie("head","rotation[y]",t,[-.04,-.02,0,.02,.04,.02,0,-.02,-.04])]),p=new cr("run",.62,[Ie("hipL","rotation[x]",i,[.85,0,-.85,0,.85]),Ie("hipR","rotation[x]",i,[-.85,0,.85,0,-.85]),Ie("kneeL","rotation[x]",i,[.2,.15,.7,1.5,.2]),Ie("kneeR","rotation[x]",i,[.7,1.5,.2,.15,.7]),Ie("shoulderL","rotation[x]",i,[-.8,0,.8,0,-.8]),Ie("shoulderR","rotation[x]",i,[.8,0,-.8,0,.8]),Ie("elbowL","rotation[x]",i,[-1.2,-1,-1.2,-1.4,-1.2]),Ie("elbowR","rotation[x]",i,[-1.2,-1.4,-1.2,-1,-1.2]),Ie("hips","position[y]",i,[.6,.65,.6,.65,.6]),Ie("torso","rotation[x]",i,[.16,.16,.16,.16,.16]),Ie("torso","rotation[z]",i,[.07,0,-.07,0,.07]),Ie("head","rotation[x]",i,[-.1,-.1,-.1,-.1,-.1])]),m=new cr("idle",3.6,[Ie("torso","rotation[x]",[0,1.8,3.6],[.02,.05,.02]),Ie("head","rotation[y]",[0,1.2,2.4,3.6],[.05,-.08,.06,.05]),Ie("shoulderL","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),Ie("shoulderR","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),Ie("hips","position[y]",[0,1.8,3.6],[.6,.606,.6])]);return{walk:v,run:p,idle:m}}const Un=18,ln=17,fn=6;function Re(i,t={}){return new ge({color:i,roughness:.9,metalness:.02,...t})}let ts=null;function n2(){if(ts)return ts;const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#9c8a70",t.fillRect(0,0,512,512);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*64,o=n*128+s-64,r=e*128,a=168+(e*5+n*11)%4*10;t.fillStyle=`rgb(${a},${a-16},${a-46})`,t.fillRect(o+3,r+3,122,122),t.fillStyle="rgba(120,100,74,0.35)",t.fillRect(o,r,128,3),t.fillRect(o,r,3,128)}return ts=new on(i),ts.colorSpace=Se,ts.wrapS=ts.wrapT=Ye,ts.repeat.set(3,3),ts}function Qr(i,t,e){const n=new Jt;n.position.set(i,0,t);const s=new S(new ot(1.1,1,1.1),Re(14998472));s.position.y=.5,n.add(s);const o=new S(new ot(1.2,.06,1.2),Re(13352870));o.position.y=1.03,n.add(o);const r=new S(new ot(1.04,1,1.04),new ge({color:14675698,transparent:!0,opacity:.16,roughness:.1,metalness:.1,depthWrite:!1}));r.position.y=1.56,n.add(r);const a=new S(new ot(1.08,.05,1.08),Re(9075298));return a.position.y=2.07,n.add(a),e&&(e.position.y=1.12,n.add(e)),n}function i2(){const i=new Jt,t=new S(new gt(.14,.1,.34,12),Re(11822394));t.position.y=.17,i.add(t);const e=new S(new gt(.07,.12,.12,12),Re(11033138));return e.position.y=.38,i.add(e),i}function s2(){const i=new Jt,t=new S(new gt(.11,.15,.36,8),Re(3095108));t.position.y=.18,i.add(t);const e=new S(new Yt(.1,10,8),Re(3819088));return e.position.y=.42,i.add(e),i}function o2(){const i=new Jt,t=new S(new Yt(.16,12,10),Re(3112298));return t.scale.set(1,.6,1.3),t.position.y=.12,i.add(t),i}function r2(){const i=new Jt,t=new S(new gt(.2,.12,.14,14),Re(9071162));return t.position.y=.08,i.add(t),i}function ju(i,t,e,n){const s=new Jt;s.position.set(i,0,t),s.rotation.y=n||0;const o=new S(new ot(.9,1.1,.9),Re(14208438));o.position.y=.55,s.add(o);const r=new S(new gt(.22,.3,1.1,10),Re(e));r.position.y=1.65,s.add(r);const a=new S(new Yt(.2,12,10),Re(e));return a.position.y=2.32,s.add(a),s}function a2(i){const t=new jl;t.background=new ae(2760984),t.fog=new vr(2760984,34,70);const e={minX:-Un/2+.6,maxX:Un/2-.6,minZ:-ln/2+.6,maxZ:ln/2-.6},n=new S(new ot(Un,.2,ln),new ge({map:n2(),roughness:.95}));n.position.y=-.1,t.add(n);const s=new S(new ot(Un,.24,ln),Re(7035464));s.position.y=fn,t.add(s);for(let F=-2;F<=2;F++){const J=new S(new ot(Un,.34,.4),Re(6048828));J.position.set(0,fn-.2,F*3.4),t.add(J)}for(let F=-2;F<=2;F++){const J=new S(new ot(.4,.3,ln),Re(6048828));J.position.set(F*3.6,fn-.22,0),t.add(J)}const o=Re(12364428),r=Re(9402974),a=(F,J,W,ht,Mt,Ct)=>{const Kt=new S(new ot(F,J,W),o);return Kt.position.set(ht,Mt,Ct),t.add(Kt),Kt};a(Un,fn,.3,0,fn/2,-ln/2),a(.3,fn,ln,-Un/2,fn/2,0),a(.3,fn,ln,Un/2,fn/2,0);const c=3;[[-10.5/2,0],[(Un/2+c/2)/2,0]].forEach(([F])=>{a(Un/2-c/2,fn,.3,F,fn/2,ln/2)});const l=new S(new ot(c,fn-2.9,.3),o);l.position.set(0,fn-(fn-2.9)/2,ln/2),t.add(l),[[-Un/2+.2,0],[Un/2-.2,0]].forEach(([F])=>{const J=new S(new ot(.12,.5,ln),r);J.position.set(F,.25,0),t.add(J)});const d=new S(new ot(Un,.5,.12),r);d.position.set(0,.25,-ln/2+.2),t.add(d);const u=new S(new ot(Un/2-c/2,.5,.12),r);u.position.set(-10.5/2,.25,ln/2-.2),t.add(u);const h=u.clone();if(h.position.x=(Un/2+c/2)/2,t.add(h),i.facade){const F=new Bs().load("/emy-world-3d/"+i.facade);F.colorSpace=Se,F.wrapS=F.wrapT=xn;const J=5.8,W=J/.8,ht=new S(new Ue(J,W),new ke({map:F,toneMapped:!1}));ht.position.set(0,W/2-.35,ln/2+.2),ht.rotation.y=Math.PI,t.add(ht)}const f=3.4,g=f*(1200/960),v=.85+g/2;if(i.interior){const F=new Bs().load("/emy-world-3d/"+i.interior);F.colorSpace=Se;const J=new S(new Ue(f,g),new ke({map:F,toneMapped:!1}));J.position.set(0,v,-ln/2+.19),t.add(J);const W=Re(3811868,{roughness:.6});[[0,g/2+.09,f+.36,.18],[0,-g/2-.09,f+.36,.18]].forEach(([Mt,Ct,Kt,te])=>{const tt=new S(new ot(Kt,te,.14),W);tt.position.set(Mt,v+Ct,-ln/2+.22),t.add(tt)}),[[-f/2-.09,0],[f/2+.09,0]].forEach(([Mt])=>{const Ct=new S(new ot(.18,g+.36,.14),W);Ct.position.set(Mt,v,-ln/2+.22),t.add(Ct)});const ht=new S(new ot(.7,.34,.05),Re(2761504));ht.position.set(f/2+.9,1.9,-ln/2+.18),t.add(ht)}t.add(Qr(-6.4,-4.6,i2())),t.add(Qr(-6.4,-1.2,s2())),t.add(Qr(6.4,-4.6,o2())),t.add(Qr(6.4,-1.2,r2())),t.add(ju(-5.2,3.4,4871520,.5)),t.add(ju(5.2,3.4,5917244,-.5));const p=new Jt;p.position.set(0,0,1.6);const m=new S(new ot(1.4,.35,3),Re(9073488));m.position.y=.18,p.add(m);const x=new S(new ot(1.15,.85,2.7),Re(12163683));x.position.y=.78,p.add(x);const y=new S(new ot(1.2,.16,2.78),Re(10256204));y.position.y=1.28,p.add(y);for(let F=0;F<3;F++){const J=new S(new ot(1.2,.09,.14),Re(14203e3));J.position.set(0,.95,-.9+F*.9),p.add(J)}t.add(p);const E=new Jt;E.position.set(0,0,-5.8);const I=new S(new gt(.55,.65,1.1,12),Re(14208438));I.position.y=.55,E.add(I);const P=new S(new Yt(.42,16,12,0,Math.PI*2,0,Math.PI*.62),Re(14263610,{metalness:.7,roughness:.35,emissive:4862472,emissiveIntensity:.35}));P.position.y=1.55,P.rotation.x=Math.PI,P.scale.set(1,1.15,.8),E.add(P),t.add(E);const C=Re(3813416,{metalness:.5,roughness:.5}),B=Re(8003368);for(let F=0;F<5;F++){const J=new S(new gt(.05,.06,.95,8),C);J.position.set(-3.2+F*1.6,.47,-4.3),t.add(J);const W=new S(new Yt(.08,8,6),Re(13214812,{metalness:.6,roughness:.4}));if(W.position.set(-3.2+F*1.6,.98,-4.3),t.add(W),F<4){const ht=new S(new gt(.03,.03,1.6,6),B);ht.rotation.z=Math.PI/2,ht.position.set(-3.2+F*1.6+.8,.86,-4.3),t.add(ht)}}[-1,1].forEach(F=>{const J=new Jt;J.position.set(F*7.4,0,5.6);const W=new S(new ot(.6,.14,2.4),Re(7031344));W.position.y=.46,J.add(W),[-.9,.9].forEach(ht=>{const Mt=new S(new ot(.5,.44,.16),Re(4862752));Mt.position.set(0,.22,ht),J.add(Mt)}),t.add(J)});const j=new sd(16771532,6969930,1.15);t.add(j),[-5.2,0,5.2].forEach(F=>{const J=new An(16769720,26,20,2);J.position.set(0,fn-.9,F),t.add(J);const W=new S(new gt(.42,.3,.16,12),Re(3813416));W.position.set(0,fn-.62,F),t.add(W);const ht=new S(new Yt(.16,10,8),Re(16773328,{emissive:16767392,emissiveIntensity:1.8}));ht.position.set(0,fn-.78,F),t.add(ht)});const _=new Uu(16770752,40,12,.62,.7,1.6);_.position.set(0,fn-.7,-4.6),_.target.position.set(0,v,-ln/2),t.add(_),t.add(_.target);const b=new Uu(16768160,34,10,.5,.75,1.6);b.position.set(0,fn-.8,-3.6),b.target.position.set(0,1.5,-5.8),t.add(b),t.add(b.target);const D=new Jt;D.position.set(0,0,-4);const O=new S(new Rn(1,.07,8,26),Re(16767370,{emissive:16767370,emissiveIntensity:.5}));O.rotation.x=-Math.PI/2,O.position.y=.05,D.add(O),t.add(D);let z=0;const K=F=>{z+=F,O.scale.setScalar(1+Math.sin(z*3)*.04),P.rotation.y=Math.sin(z*.6)*.15};return{scene:t,bounds:e,camDist:8.5,hotspot:{x:0,z:-4,r:2.4},door:{x:0,z:ln/2-1.2,r:1.6},update:K}}const c2={cinema:"auditorium",gem:"gallery",pyramids:"gallery",mosque:"room",uni:"room",dorm:"room",ashrafco:"room",villa:"room",cafe:"room",park:"midway",mall:"room",nile:"terrace",party:"hall"};function pe(i,t={}){return new ge({color:i,roughness:.9,metalness:0,...t})}let es=null;function l2(){if(es)return es;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#8a7256",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*16,o=n*64+s-32,r=e*64,a=150+(e*7+n*13)%5*9;t.fillStyle=`rgb(${a+22},${a},${a-34})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(255,240,210,0.10)",t.fillRect(o+2,r+2,60,6)}return es=new on(i),es.colorSpace=Se,es.wrapS=es.wrapT=Ye,es.repeat.set(5,12),es}let ns=null;function d2(){if(ns)return ns;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#6b4a30",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=118+e*11%4*10;t.fillStyle=`rgb(${n+26},${n-6},${n-40})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(40,24,14,0.45)",t.fillRect(0,e*32,256,2),t.fillStyle="rgba(255,226,180,0.07)",t.fillRect(0,e*32+3,256,3)}return ns=new on(i),ns.colorSpace=Se,ns.wrapS=ns.wrapT=Ye,ns.repeat.set(4,14),ns}let is=null;function h2(){if(is)return is;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#3d241c",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=70+e*13%4*7;t.fillStyle=`rgb(${n+18},${n-8},${n-20})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(24,10,8,0.5)",t.fillRect(0,e*32,256,2)}return is=new on(i),is.colorSpace=Se,is.wrapS=is.wrapT=Ye,is.repeat.set(4,14),is}let ss=null;function u2(){if(ss)return ss;const i=document.createElement("canvas");i.width=128,i.height=512;const t=i.getContext("2d");t.fillStyle="#7d1a22",t.fillRect(0,0,128,512),t.fillStyle="#b98a3a",t.fillRect(0,0,8,512),t.fillRect(120,0,8,512),t.fillStyle="#c9a45c",t.fillRect(14,0,3,512),t.fillRect(111,0,3,512);for(let e=0;e<512;e+=64)t.fillStyle="rgba(190,140,70,0.55)",t.beginPath(),t.moveTo(64,e+14),t.lineTo(94,e+32),t.lineTo(64,e+50),t.lineTo(34,e+32),t.closePath(),t.fill(),t.fillStyle="rgba(120,20,28,0.9)",t.beginPath(),t.moveTo(64,e+24),t.lineTo(80,e+32),t.lineTo(64,e+40),t.lineTo(48,e+32),t.closePath(),t.fill();return ss=new on(i),ss.colorSpace=Se,ss.wrapS=ss.wrapT=Ye,ss.repeat.set(1,6),ss}function f2(i){if(i.id==="gem")return a2(i);const t=new jl;t.background=new ae(2365478),t.fog=new vr(2365478,26,48);const e=c2[i.id]||"room",n=e==="midway",s=e==="terrace",o=e==="hall",r=n||s||o,a=11,c=r?26:13,l=r?7:6.5,d={minX:-a/2+.5,maxX:a/2-.5,minZ:-c/2+.5,maxZ:c/2-.5},u=new S(new ot(a,.2,c),pe(5521978)),h=new S(new ot(2.4,.04,c-1),pe(6235185));h.position.y=.02,u.position.y=-.1,t.add(u),(!r||o)&&(o&&(h.material=new ge({map:u2(),roughness:1})),t.add(h));const f=pe(r?o?6965828:s?7297604:7033152:7033152);r||[[0,l/2,-c/2,a,l,.3],[-a/2,l/2,0,.3,l,c],[a/2,l/2,0,.3,l,c]].forEach(([O,z,K,F,J,W])=>{const ht=new S(new ot(F,J,W),f);ht.position.set(O,z,K),t.add(ht)});const g=3;[[-7/2,c/2],[(a/2+g/2)/2,c/2]].forEach(([D,O])=>{const z=new S(new ot(a/2-g/2,l,.3),f);z.position.set(D,l/2,O),t.add(z)});const v=new S(new ot(g,.8,.3),f);if(v.position.set(0,l-.4,c/2),t.add(v),i.facade){const D=new Bs().load("/emy-world-3d/"+i.facade);D.colorSpace=Se,D.wrapS=D.wrapT=xn;const O=5.8,z=O/.8,K=new S(new Ue(O,z),new ke({map:D,toneMapped:!1}));K.position.set(0,z/2-.35,c/2+.2),K.rotation.y=Math.PI,t.add(K)}const p=new S(new ot(a,.2,c),pe(r?4140842:2365984));if(p.position.y=l,t.add(p),r){for(let D=0;D<5;D++){const O=new S(new ot(a,.22,.3),pe(2760218));O.position.set(0,l-.16,-c/2+2.6+D*5.2),t.add(O)}[6,-2,-9].forEach(D=>{const O=new An(16763274,7,14,2);O.position.set(0,l-.8,D),t.add(O)}),[-1,1].forEach(D=>{for(let O=0;O<9;O++){const z=new S(new Yt(.07,6,5),pe(16767392,{emissive:16757575,emissiveIntensity:1.6}));z.position.set(D*(a/2-1.9),l-.7,-c/2+2+O*2.8),t.add(z)}})}if(i.interior){const D=new Bs().load("/emy-world-3d/"+i.interior);D.colorSpace=Se;const O=960/1200,z=a/l;o?(D.repeat.set(1,l/a*O),D.offset.set(0,.22)):s?(D.repeat.set(1,l/a*O),D.offset.set(0,.3)):n?(D.repeat.set(1,l/a*O),D.offset.set(0,.47)):z>O?(D.repeat.set(O/z,1),D.offset.set((1-O/z)/2,0)):(D.repeat.set(1,z/O),D.offset.set(0,(1-z/O)/2));const K=new S(new Ue(a-.3,l-.2),new ke({map:D,toneMapped:!1}));K.position.set(0,(l-.2)/2,-c/2+.19),t.add(K)}const m=new S(new Ue(6,1.7),new ke({map:Jf(i.name),toneMapped:!1}));if(m.position.set(0,l-.9,c/2-.16),m.rotation.y=Math.PI,e==="auditorium"){if(!i.interior){const Mt=new S(new Ue(11,5.4),new ke({color:16773839}));Mt.position.set(0,2.6,-c/2+.3),t.add(Mt);const Ct=new S(new ot(11.8,6.2,.3),pe(1774112));Ct.position.set(0,2.6,-c/2+.05),t.add(Ct)}const D=pe(6039090),O=pe(6958138),z=pe(2756632),K=5,F=4,J=new Set(["1-1-0","2-1-2","2-0-1","3-0-3","3-1-1"]),W=pe(2831696),ht=pe(9068357);for(let Mt=0;Mt<K;Mt++)for(const Ct of[-1,1])for(let Kt=0;Kt<F;Kt++){const te=Ct*(1.7+Kt*.92),tt=-4.9+Mt*1.5,vt=.06+Mt*.13,It=new Jt;It.position.set(te,vt,tt),t.add(It);const Nt=new S(new ot(.66,vt+.06,.7),z);Nt.position.y=-(vt+.06)/2+.02,It.add(Nt);const oe=new S(new ot(.64,.16,.6),D);oe.position.set(0,.3,.02),It.add(oe);const $t=new S(new ot(.64,.62,.13),O);$t.position.set(0,.6,-.24),$t.rotation.x=-.14,It.add($t);const fe=new S(new ot(.5,.16,.14),D);fe.position.set(0,.92,-.28),fe.rotation.x=-.14,It.add(fe);for(const _e of[-1,1]){const de=new S(new ot(.09,.12,.58),z);de.position.set(_e*.365,.44,0),It.add(de)}if(J.has(`${Mt}-${Ct>0?1:0}-${Kt}`)){const _e=new S(new Yn(.16,.22,3,10),W);_e.position.set(0,.62,-.06),_e.scale.set(1,1,.7),It.add(_e);const de=new S(new Yt(.095,12,10),ht);de.position.set(0,.94,-.08),It.add(de);const T=new S(new Yt(.098,12,10,0,Math.PI*2,0,Math.PI*.6),pe(2759700));T.position.set(0,.95,-.09),It.add(T);for(const ut of[-1,1]){const et=new S(new Yn(.075,.22,3,8),W);et.position.set(ut*.1,.4,.2),et.rotation.x=Math.PI*.42,It.add(et)}}}}else if(r){u.material=new ge({map:o?h2():s?d2():l2(),roughness:1});const D=pe(8217159);[{z0:c/2,z1:6,x:a/2},{z0:6,z1:-4,x:a/2-1.2},{z0:-4,z1:-c/2,x:a/2-2.2}].forEach(K=>{[-1,1].forEach(F=>{const J=K.z0-K.z1,W=new S(new ot(.4,l,J),D);if(W.position.set(F*K.x,l/2,(K.z0+K.z1)/2),t.add(W),K.x>a/2-2.5){const ht=new S(new ot(.1,.5,J-.4),pe(o?9187130:s?3108730:12077119));ht.position.set(F*(K.x-.24),2.9,(K.z0+K.z1)/2),t.add(ht)}})});const z=new S(new ot(a,l,.4),D);if(z.position.set(0,l/2,-c/2-.1),t.add(z),n){const K=new Jt;K.position.set(-3.1,0,7.5);const F=new S(new ot(2.6,2.5,2.2),pe(15786696));F.position.y=1.25,K.add(F);for(let Kt=0;Kt<5;Kt++){const te=new S(new ot(.5,2.5,2.22),pe(Kt%2?12077119:15786696));te.position.set(-1.04+Kt*.52,1.25,0),K.add(te)}const J=new S(new ot(2.8,.14,2.4),pe(15258798));J.position.y=1.05,K.add(J);const W=new S(new ot(2.9,.12,1.1),pe(12077119));W.position.set(0,2.7,1.5),W.rotation.x=-.22,K.add(W),t.add(K);const ht=new Jt;ht.position.set(3.2,0,5.5);const Mt=new S(new ot(1.8,.1,.5),pe(9071172));Mt.position.y=.45,ht.add(Mt);const Ct=new S(new ot(1.8,.45,.1),pe(9071172));Ct.position.set(0,.75,-.2),ht.add(Ct),[-.7,.7].forEach(Kt=>{const te=new S(new ot(.12,.45,.42),pe(7032625));te.position.set(Kt,.22,0),ht.add(te)}),t.add(ht)}(s||o)&&([-2.6,2.6].forEach((K,F)=>{const J=new Jt;J.position.set(K,0,o?F?.4:3.8:F?4.6:8.4);const W=new S(new gt(.72,.72,.08,20),pe(15127472));W.position.y=.74,J.add(W);const ht=new S(new gt(.07,.09,.74,8),pe(4864556));ht.position.y=.37,J.add(ht);const Mt=new S(new gt(.34,.34,.06,12),pe(3812900));Mt.position.y=.03,J.add(Mt),[-1,1].forEach(Ct=>{const Kt=new S(new ot(.5,.06,.5),pe(9071172));Kt.position.set(Ct*.95,.46,0),J.add(Kt);const te=new S(new ot(.06,.5,.5),pe(9071172));te.position.set(Ct*1.18,.72,0),J.add(te);const tt=new S(new ot(.44,.44,.06),pe(7032625));tt.position.set(Ct*.95,.22,0),J.add(tt)}),t.add(J)}),[-1,1].forEach(K=>{const F=new S(new gt(.42,.32,.7,10),pe(11037002));F.position.set(K*(a/2-1.6),.35,2.2),t.add(F);const J=new S(new Yt(.55,10,8),pe(4156218));J.position.set(K*(a/2-1.6),1.05,2.2),t.add(J)})),[8,1,-6].forEach(K=>{[-1,1].forEach(F=>{const J=new S(new gt(.07,.09,3.2,8),pe(3813414));J.position.set(F*(a/2-.9),1.6,K),t.add(J);const W=new S(new Yt(.16,10,8),pe(16767392,{emissive:16757575,emissiveIntensity:1.4}));W.position.set(F*(a/2-.9),3.3,K),t.add(W);const ht=new An(16760954,5,11,2);ht.position.set(F*(a/2-.9),3.2,K),t.add(ht)})})}else if(e==="gallery"){for(let D=0;D<4;D++){const O=new S(new ot(1.6,1.1,1.6),pe(15128248));O.position.set(-3.9+D*2.6,.55,-4.6),t.add(O);const z=new S(new ot(1.2,1.2,1.2),pe(10475240,{transparent:!0,opacity:.35,roughness:.1}));z.position.set(-3.9+D*2.6,1.8,-4.6),t.add(z);const K=new S(new Pa(.32,0),pe(16767370,{emissive:6967840}));K.position.set(-3.9+D*2.6,1.8,-4.6),t.add(K)}[-1,1].forEach(D=>{const O=new S(new gt(.5,.55,l,10),pe(15128248));O.position.set(D*(a/2-.8),l/2,2),t.add(O)})}else{const D=new S(new gt(1.4,1.4,.15,16),pe(15128248));D.position.set(0,.9,-4.5),t.add(D);const O=new S(new gt(.16,.16,.9,8),pe(7034176));O.position.set(0,.45,-4.5),t.add(O);const z=new S(new ot(5,2.4,.5),pe(9136970));z.position.set(-5,1.2,-c/2+.5),t.add(z);const K=new S(new Vi(2.4,20),pe(14048384));K.rotation.x=-Math.PI/2,K.position.set(0,.02,-2.5),t.add(K)}const x=new Jt;x.position.set(r?-2.7:0,0,r?-c/2+3.4:-c/2+1.7);const y=new S(new Rn(r?.9:1.2,r?.07:.09,8,24),pe(16767370,{emissive:16767370,emissiveIntensity:r?.5:1.2}));y.rotation.x=-Math.PI/2,y.position.y=.06,x.add(y);const E=new S(new Vi(r?.55:.75,20),pe(16767370,{emissive:16757575,emissiveIntensity:r?.35:.9}));E.rotation.x=-Math.PI/2,E.position.y=.03,x.add(E);const I=new An(16763274,n?2.5:5,6,2);if(I.position.set(0,1.2,0),x.add(I),r){const D=new S(new gt(.02,.02,2.2,6),pe(2761504));D.position.y=l-1.1,x.add(D);const O=new S(new Kn(.5,.42,12,1,!0),pe(9071162,{side:rn}));O.position.y=l-2.3,x.add(O);const z=new S(new Yt(.15,10,8),pe(16769968,{emissive:16760944,emissiveIntensity:1.6}));z.position.y=l-2.45,x.add(z)}t.add(x);const P=new sd(16770756,4864564,1.25);t.add(P);const C=new An(16763274,15,r?22:20,2);if(C.position.set(0,l-.6,r?6:1),t.add(C),!r){const D=new An(16765600,12,16,2);D.position.set(0,l-1.4,c/2-3.2),t.add(D)}const B=new An(11059455,40,20,2);B.position.set(0,3,-c/2+1.4),t.add(B);const j=new An(16752320,24,18,2);j.position.set(-5,2.6,-4),t.add(j);let _=0;const b=D=>{_+=D,E.scale.setScalar(1+Math.sin(_*2.2)*.08),y.scale.setScalar(1+Math.sin(_*3)*.04),I.intensity=11+Math.sin(_*2.2)*2.5};return{scene:t,bounds:d,hotspot:{x:x.position.x,z:x.position.z,r:2.6},door:{x:0,z:c/2-1.2,r:1.6},update:b}}const ua=[{id:"lantern",name:"فانوس رمضان",color:4160511,kind:"lantern",street:{near:"mosque",side:1}},{id:"tea",name:"كوباية شاي",color:16726866,kind:"tea",street:{near:"cafe",side:-1}},{id:"fez",name:"طربوش",color:14229562,kind:"fez",street:{near:"cinema",side:1}},{id:"rug",name:"سجادة ملفوفة",color:9060336,kind:"rug",street:{near:"mall",side:-1}},{id:"ball",name:"كورة قدم",color:16053492,kind:"ball",street:{near:"uni",side:1}},{id:"cat",name:"تمثال قط",color:2279608,kind:"cat",place:"gem",depth:.55,side:1},{id:"scroll",name:"بردية",color:2080618,kind:"scroll",place:"pyramids",depth:.5,side:-1},{id:"clock",name:"ساعة منبّه",color:10149935,kind:"clock",place:"dorm",depth:.6,side:1},{id:"fan",name:"مروحة ورقية",color:16732058,kind:"fan",place:"park",depth:.55,side:-1},{id:"float",name:"كرة زجاج عائمة",color:3135208,kind:"float",place:"nile",depth:.5,side:1},{id:"drum",name:"طبل",color:13709270,kind:"drum",place:"party",depth:.45,side:-1},{id:"reel",name:"بكرة فيلم",color:14213098,kind:"reel",place:"cinema",depth:.62,side:1}],pr=ua.length;let ta=null;function Qu(){if(ta)return ta;const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.32,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),ta=new on(i),ta}function Di(i,t={}){return new ge({color:i,emissive:i,emissiveIntensity:.42,roughness:.42,metalness:.08,flatShading:!0,...t})}function p2(i,t){const e=new Jt,n=Di(t),s=Di(new ae(t).multiplyScalar(.62).getHex());if(i==="lantern"){const o=Di(1781611),r=Di(t,{transparent:!0,opacity:.62,depthWrite:!1}),a=new S(new gt(.12,.14,.3,8),r);a.position.y=.2,e.add(a);const c=new S(new Yt(.055,8,6),Di(16771496));c.position.y=.2,c.material.emissiveIntensity=1.6,e.add(c);for(let f=0;f<8;f++){const g=f/8*Math.PI*2,v=new S(new ot(.014,.3,.014),o);v.position.set(Math.sin(g)*.128,.2,Math.cos(g)*.128),e.add(v)}const l=new S(new Kn(.15,.1,8),o);l.position.y=.4,e.add(l);const d=new S(new Yt(.03,8,6),o);d.position.y=.47,e.add(d);const u=new S(new gt(.16,.17,.04,8),o);u.position.y=.03,e.add(u);const h=new S(new Rn(.05,.012,6,12),o);h.position.y=.53,e.add(h)}else if(i==="tea"){const o=new S(new gt(.085,.058,.16,14),n);o.position.y=.1,e.add(o);const r=new S(new gt(.078,.078,.06,14),Di(8004624));r.position.y=.12,e.add(r);const a=new S(new gt(.15,.15,.014,16),s);a.position.y=.007,e.add(a)}else if(i==="fez"){const o=new S(new gt(.125,.15,.17,14),n);o.position.y=.085,e.add(o);const r=new S(new gt(.125,.125,.012,14),s);r.position.y=.175,e.add(r);const a=new S(new gt(.006,.006,.07,5),s);a.position.set(.02,.215,0),e.add(a);const c=new S(new Yt(.03,8,6),s);c.position.set(.02,.255,0),e.add(c)}else if(i==="rug"){const o=new S(new gt(.11,.11,.5,14),n);o.rotation.z=Math.PI/2,o.position.y=.11,e.add(o),[-.25,.25].forEach(r=>{const a=new S(new gt(.115,.115,.02,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.11,0),e.add(a)})}else if(i==="ball"){const o=new S(new Yt(.19,18,14),n);o.position.y=.19,e.add(o);const r=Di(2367272);[[0,1,0],[.9,.35,.3],[-.8,.3,-.5],[.2,-.9,.35],[-.3,.2,.95]].forEach(([c,l,d])=>{const u=new S(new Pa(.072,0),r),h=new L(c,l,d).normalize().multiplyScalar(.175);u.position.set(h.x,.19+h.y,h.z),e.add(u)})}else if(i==="cat"){const o=new S(new Yn(.085,.14,4,10),n);o.position.y=.2,e.add(o);const r=new S(new Yt(.078,12,10),n);r.position.y=.36,e.add(r),[-1,1].forEach(l=>{const d=new S(new Kn(.032,.07,4),s);d.position.set(l*.045,.425,0),e.add(d)});const a=new S(new Rn(.07,.014,5,10,Math.PI*1.1),s);a.position.set(0,.13,-.07),a.rotation.set(Math.PI/2,0,.6),e.add(a);const c=new S(new ot(.2,.05,.14),s);c.position.y=.025,e.add(c)}else if(i==="scroll"){const o=new S(new gt(.05,.05,.4,14),n);o.rotation.z=Math.PI/2,o.position.y=.16,e.add(o),[-.2,.2].forEach(r=>{const a=new S(new gt(.062,.062,.03,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.16,0),e.add(a)})}else if(i==="clock"){const o=new S(new gt(.13,.13,.09,18),n);o.rotation.x=Math.PI/2,o.position.y=.18,e.add(o);const r=new S(new Vi(.105,20),Di(16250086));r.position.set(0,.18,.048),e.add(r),[-1,1].forEach(a=>{const c=new S(new Yt(.042,10,8),s);c.position.set(a*.06,.3,0),e.add(c);const l=new S(new gt(.012,.012,.05,6),s);l.position.set(a*.06,.03,.02),e.add(l)})}else if(i==="fan"){const o=new S(new gt(.28,.28,.012,16,1,!1,-.5,1),n);o.rotation.x=Math.PI/2,o.position.y=.24,e.add(o);for(let r=0;r<5;r++){const a=new S(new ot(.008,.27,.008),s),c=-.5+r/4*1;a.position.set(Math.sin(c)*.13,.11+Math.cos(c)*.13,0),a.rotation.z=-c,e.add(a)}}else if(i==="float"){const o=new S(new Yt(.17,18,14),n);o.position.y=.19,e.add(o);const r=new S(new Rn(.17,.013,6,18),s);r.position.y=.19,r.rotation.x=Math.PI/2,e.add(r)}else if(i==="drum"){const o=new S(new gt(.16,.16,.2,16),n);o.position.y=.16,e.add(o);const r=new S(new gt(.155,.155,.012,16),Di(16250086));r.position.y=.265,e.add(r);const a=new S(new Rn(.16,.014,6,20),s);a.position.y=.26,a.rotation.x=Math.PI/2,e.add(a)}else if(i==="reel"){[-.03,.03].forEach(r=>{const a=new S(new gt(.19,.19,.016,20),n);a.rotation.x=Math.PI/2,a.position.set(0,.22,r),e.add(a)});const o=new S(new gt(.05,.05,.08,12),s);o.rotation.x=Math.PI/2,o.position.y=.22,e.add(o);for(let r=0;r<3;r++){const a=new S(new ot(.3,.03,.012),s);a.position.y=.22,a.rotation.z=r/3*Math.PI,e.add(a)}}return e}let os=null;function m2(i){try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;os=os||new t,os.state==="suspended"&&os.resume();const e=os.currentTime;[880,1320].forEach((n,s)=>{const o=os.createOscillator(),r=os.createGain();o.type="sine",o.frequency.value=n*(1+i%12*.015);const a=e+s*.07;r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.16,a+.02),r.gain.exponentialRampToValueAtTime(1e-4,a+.34),o.connect(r),r.connect(os.destination),o.start(a),o.stop(a+.36)})}catch{}}function g2({onPick:i,onAllFound:t}={}){const e=new Set,n=[],s=[];let o=0,r=!1;function a(v,p,m,x,y){const E=new Jt;E.position.set(p,m,x);const I=p2(v.kind,v.color);I.scale.setScalar(.75),E.add(I);const P=[];I.traverse(j=>{j.isMesh&&j.material&&j.material.emissiveIntensity!==void 0&&P.push(j.material)});const C=new Au(new Ul({map:Qu(),color:v.color,transparent:!0,blending:wo,depthWrite:!1,opacity:.32}));C.scale.setScalar(.8),C.position.y=.18,E.add(C),y.add(E);const B={def:v,group:E,glow:C,mats:P,baseY:m,phase:Math.random()*6.28,scene:y};return n.push(B),B}function c(v){v.scene.remove(v.group),v.group.traverse(m=>{m.isMesh&&m.geometry.dispose()});const p=n.indexOf(v);p>=0&&n.splice(p,1)}function l(v,p,m){const x=[];for(let y=0;y<14;y++){const E=new Au(new Ul({map:Qu(),color:m,transparent:!0,blending:wo,depthWrite:!1,opacity:1})),I=Math.random()*Math.PI*2,P=.6+Math.random()*1.4;E.position.copy(p),E.scale.setScalar(.14+Math.random()*.1),E.userData.v=new L(Math.cos(I)*(.6+Math.random()),P,Math.sin(I)*(.6+Math.random())),v.add(E),x.push(E)}s.push({sprites:x,life:0})}function d(v){const p=v.group.position.clone();p.y+=.25;const m=v.scene,x=v.def.color;c(v),l(m,p,x),m2(e.size),e.has(v.def.id)||e.add(v.def.id),i&&i(v.def,e.size),e.size>=pr&&!r&&(r=!0,t&&t())}function u(v,p){ua.filter(m=>m.street).forEach(m=>{if(e.has(m.id))return;const x=p.places.get(m.street.near);if(!x)return;const y=x.entrance.x-x.center.x,E=x.entrance.z-x.center.z,I=Math.hypot(y,E)||1,P=y/I,C=E/I,B=x.entrance.x+P*2.6-C*m.street.side*3.4,j=x.entrance.z+C*2.6+P*m.street.side*3.4,_=(p.heightAt(B,j)||0)+.78;a(m,B,_,j,v)})}function h(v,p){ua.filter(m=>m.place===v).forEach(m=>{if(e.has(m.id)||n.some(I=>I.def.id===m.id))return;const x=p.bounds,y=m.side*Math.max(1.2,x.maxX-1.9),E=x.minZ+m.depth*(x.maxZ-x.minZ);a(m,y,.78,E,p.scene)})}function f(v,p,m){o+=v;for(let x=n.length-1;x>=0;x--){const y=n[x];if(!(y.scene===m))continue;y.group.position.y=y.baseY+Math.sin(o*1.7+y.phase)*.07,y.group.rotation.y+=v*.9;const I=.55+.45*Math.sin(o*2.4+y.phase);y.glow.scale.setScalar(.72+I*.3),y.glow.material.opacity=.22+I*.22;for(const B of y.mats)B.emissiveIntensity=.34+I*.42;const P=y.group.position.x-p.x,C=y.group.position.z-p.z;P*P+C*C<1.15*1.15&&d(y)}for(let x=s.length-1;x>=0;x--){const y=s[x];y.life+=v;const E=y.life/.85;for(const I of y.sprites)I.position.addScaledVector(I.userData.v,v),I.userData.v.y-=v*2.2,I.material.opacity=Math.max(0,1-E);if(E>=1){for(const I of y.sprites)I.parent&&I.parent.remove(I),I.material.dispose();s.splice(x,1)}}}function g(v){e.clear(),(v||[]).forEach(p=>e.add(p));for(let p=n.length-1;p>=0;p--)e.has(n[p].def.id)&&c(n[p]);r=e.size>=pr}return{addStreet:u,addInterior:h,update:f,setFound:g,get found(){return e},get count(){return e.size},get items(){return ua},live:n}}function _2(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#2c5a72"),e.addColorStop(.5,"#356c85"),e.addColorStop(1,"#2a5468"),t.fillStyle=e,t.fillRect(0,0,256,256);for(let s=0;s<90;s++){const o=Math.random()*256,r=20+Math.random()*90,a=Math.random()*256;t.fillStyle=`rgba(255, 214, 160, ${.03+Math.random()*.09})`,t.fillRect(a,o,r,1.5+Math.random()*1.5)}const n=new on(i);return n.colorSpace=Se,n.wrapS=n.wrapT=Ye,n.repeat.set(18,18),n}function v2(){const i=new Jt,t=new ge({color:7031342,roughness:.85}),e=new ge({color:14272676,roughness:.8}),n=new ge({color:15918797,roughness:.95,side:rn,emissive:16767392,emissiveIntensity:.12}),s=new S(new ot(2.2,.62,5.4),t);s.position.y=.2,i.add(s),[-1,1].forEach(f=>{const g=new S(new Kn(1.05,1.6,8,1,!1,0,Math.PI),t);g.rotation.x=-Math.PI/2,g.rotation.y=Math.PI/2,g.position.set(0,.2,f*3.4),i.add(g)});const o=new S(new ot(1.9,.08,5),e);o.position.y=.52,i.add(o),[-1,1].forEach(f=>{const g=new S(new ot(.1,.16,5.2),e);g.position.set(f*1.1,.6,0),i.add(g)});const r=new S(new gt(.06,.08,6.4,8),t);r.position.set(0,3.6,-.6),i.add(r);const a=new S(new gt(.045,.045,4.6,6),t);a.position.set(0,5.2,-.9),a.rotation.z=.42,a.rotation.x=-.12,i.add(a);const c=new S(new wn,n),l=new wn;l.setAttribute("position",new Ke([0,6,-1.1,0,1.3,-1.6,-2,2.4,-1],3)),l.setIndex([0,1,2]),l.computeVertexNormals(),c.geometry=l,i.add(c);const d=new S(new Yt(.14,10,8),new ge({color:16769968,emissive:16757575,emissiveIntensity:1.4}));d.position.set(0,1.5,-3),i.add(d);const u=new S(new gt(.04,.04,.9,6),t);u.position.set(0,1,-3),i.add(u);const h=new An(16763274,8,9,2);return h.position.set(0,1.6,-3),i.add(h),i}function x2({scene:i,dockX:t,groundHeight:e=0}){const n=new S(new Ue(300,340),new ge({map:_2(),roughness:.35,metalness:.25,color:10405592}));n.rotation.x=-Math.PI/2,n.position.set(t+140,e-.35,0),i.add(n);const s=new ge({color:12428926,roughness:1}),o=new S(new ot(4,1.1,60),s);o.position.set(t-2,e-.2,0),i.add(o);const r=new ge({color:8018490,roughness:.95}),a=new S(new ot(14,.25,3.2),r);a.position.set(t+5,e+.35,0),i.add(a);for(let v=0;v<4;v++)[-1,1].forEach(p=>{const m=new S(new gt(.13,.13,1.6,7),r);m.position.set(t+1.5+v*4,e+.1,p*1.5),i.add(m)});const c=v2();c.visible=!1,i.add(c);const l=new Gf([new L(t+8,0,0),new L(t+26,0,6),new L(t+48,0,-18),new L(t+40,0,-52),new L(t+10,0,-46),new L(t+2,0,-8),new L(t+8,0,0)]);let d=0,u=!1;const h=42,f=new L,g=new L;return{get active(){return u},get dock(){return{x:t+5,z:0}},start(){u=!0,d=0,c.visible=!0,c.position.copy(l.getPoint(0)),c.position.y=e-.18},stop(){u=!1,c.visible=!1},update(v,p,m){if(!u)return null;d=Math.min(1,d+v/h),l.getPoint(d,f),l.getPoint(Math.min(1,d+.002),g),c.position.set(f.x,e-.18+Math.sin(performance.now()/900)*.04,f.z);const x=Math.atan2(g.x-f.x,g.z-f.z);c.rotation.y=x,c.rotation.z=Math.sin(performance.now()/1400)*.012;const y=new L(Math.sin(x),0,Math.cos(x)),E=c.position.y+.56;return p.position.set(f.x+y.x*.6,E,f.z+y.z*.6),p.rotation.y=x,m&&(m.position.set(f.x-y.x*1.1+y.z*.5,E,f.z-y.z*1.1-y.x*.5),m.rotation.y=x),d>=1?(u=!1,c.visible=!1,{done:!0}):{done:!1,progress:d}}}}await document.fonts.load("700 64px Tajawal").catch(()=>{});const $e=i=>document.getElementById(i),Qf="emyworld3d.save.v1",Bi=i=>Number(i).toLocaleString("ar-EG",{useGrouping:!1}),ce={coins:0,love:0,stopsDone:0,visited:[],found:[],inside:null,introSeen:!1};let ir=!1;const Po=$e("game"),bi=new Xv({canvas:Po,antialias:!0,powerPreference:"high-performance"});bi.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));bi.setSize(window.innerWidth,window.innerHeight);bi.outputColorSpace=Se;bi.toneMapping=df;bi.toneMappingExposure=1.12;bi.shadowMap.enabled=!0;bi.shadowMap.type=cf;const $n=new Fn(58,window.innerWidth/window.innerHeight,.1,500),Xe=new jl;Xe.background=new ae(16238224);Xe.fog=new vr(16238224,110,420);const lr=new L(-.62,.3,-.72).normalize(),tp=new S(new Yt(320,32,20),new Mi({side:On,depthWrite:!1,uniforms:{top:{value:new ae(3878758)},mid:{value:new ae(13197662)},low:{value:new ae(16758906)},bot:{value:new ae(16769200)},sunDir:{value:lr}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      }`}));Xe.add(tp);const Sa=new S(new Vi(7,32),new ke({color:16774351,transparent:!0,opacity:.95,fog:!1,depthWrite:!1})),ba=new S(new Vi(15,32),new ke({color:16756838,transparent:!0,opacity:.16,fog:!1,depthWrite:!1,blending:wo}));Sa.renderOrder=-2;ba.renderOrder=-3;Xe.add(ba);Xe.add(Sa);const y2=new sd(16769725,11044703,1.75);Xe.add(y2);const Pn=new rd(16761466,2.4);Pn.position.copy(lr).multiplyScalar(90);Pn.castShadow=!0;Pn.shadow.mapSize.set(1024,1024);Pn.shadow.camera.left=-42;Pn.shadow.camera.right=42;Pn.shadow.camera.top=42;Pn.shadow.camera.bottom=-42;Pn.shadow.camera.near=1;Pn.shadow.camera.far=220;Pn.shadow.bias=-8e-4;Pn.shadow.normalBias=.04;Xe.add(Pn);Xe.add(Pn.target);const ep=new rd(10467040,.5);ep.position.set(30,18,40);Xe.add(ep);const np=new rd(16760970,.95);np.position.set(34,26,88);Xe.add(np);const Fl=new Jt,M2=new ke({color:8215122,fog:!0}),tf=new ke({color:6702399,fog:!0});for(let i=0;i<120;i++){const t=i/120*Math.PI*2+.11;if(Math.abs(Math.sin(t))<.2)continue;const e=260+i*29%9*18,n=8+i*37%22,s=9+i*13%16,o=new S(new ot(s,n,s),i%3===0?tf:M2);if(o.position.set(Math.cos(t)*e,n/2-1.5,Math.sin(t)*e),o.rotation.y=-t,Fl.add(o),i%7===0){const r=new S(new gt(.9,1.5,n+14,8),tf);r.position.set(Math.cos(t)*e+6,(n+14)/2-1.5,Math.sin(t)*e),Fl.add(r)}}Xe.add(Fl);const tn=Qx(Xe),Hs=g2({onPick:(i,t)=>{ce.found.push(i.id),ms(),Zn(),Gi(`وجدت ${i.name} — ${Bi(t)} من ${Bi(pr)}`,3e3)},onAllFound:()=>{ce.unlockedRide=!0,Zn(),Gi("لقيت التلاتة عشر كلهم! الفلوكة بقت مستنياك عند المرسى",5200)}});function hd(i,{cast:t=!0}={}){i.traverse(e=>{if(!e.isMesh||e.name==="ground")return;(Array.isArray(e.material)?e.material:[e.material]).some(s=>s&&s.isMeshStandardMaterial)&&(e.castShadow=t,e.receiveShadow=!0)})}hd(Xe);await Promise.race([tn.ready,new Promise(i=>setTimeout(i,5e3))]);Hs.addStreet(Xe,tn);let Ol=-1/0;tn.places.forEach(i=>{Ol=Math.max(Ol,i.center.x)});const mr=x2({scene:Xe,dockX:Ol+18}),Ot=jf({height:1.49,girl:!1,skin:15318679,hair:4861984,top:8366296,lower:4082795,shoe:6243376}),me=jf({height:1.42,girl:!0,skin:15977124,hair:5978662,top:15312814,lower:15312814,shoe:8014386,bag:9133628,hairLength:.15});Xe.add(Ot.root);Xe.add(me.root);hd(Ot.root);hd(me.root);const Ea=Math.PI/2,vi=new L(-20,.06,0);Ot.root.position.copy(vi);Ot.root.rotation.y=Ea;me.root.position.set(vi.x+1.2,.12,vi.z+1.6);const Fs=new Jt,Na=new S(new Rn(1.6,.1,8,30),new ke({color:16767370,transparent:!0,opacity:.95}));Na.rotation.x=-Math.PI/2;Na.position.y=.16;const ud=new S(new gt(.8,.8,8,14,1,!0),new ke({color:16767370,transparent:!0,opacity:.14,side:rn,depthWrite:!1}));ud.position.y=4;Fs.add(Na,ud);Xe.add(Fs);const we={yaw:Ea+Math.PI,pitch:.33,dist:10.5},sn=new L(vi.x,1.2,vi.z);let ip=-10,yo="third";const li=new URLSearchParams(location.search);if(li.has("px")){const i=parseFloat(li.get("px")),t=parseFloat(li.get("pz")),e=tn.heightAt(i,t);Ot.root.position.set(i,e,t),me.root.position.set(i+1.3,e,t+1.7),we.yaw=parseFloat(li.get("yaw")||"0"),we.pitch=parseFloat(li.get("pitch")||"0.33"),we.dist=parseFloat(li.get("dist")||"10.5"),sn.set(i,1.2,t),li.has("pyaw")&&(Ot.root.rotation.y=parseFloat(li.get("pyaw")))}const ef=li.has("pyaw")?parseFloat(li.get("pyaw")):null;function Wc(i){for(const t of tn.colliders)if(i.x>t.minX-.4&&i.x<t.maxX+.4&&i.z>t.minZ-.4&&i.z<t.maxZ+.4)return!0;return!1}function w2(i){if(yo==="first"){const r=Ot.root.position.clone();r.y+=1.62;const a=new L(Math.sin(Ot.root.rotation.y),0,Math.cos(Ot.root.rotation.y));r.addScaledVector(a,.14),$n.position.copy(r);const c=new L(-Math.sin(we.yaw)*Math.cos(we.pitch),-Math.sin(we.pitch),-Math.cos(we.yaw)*Math.cos(we.pitch));$n.lookAt(r.clone().add(c)),Ot.root.visible=!1;return}Ot.root.visible=!0;const t=(tn.interiors||[]).find(r=>sn.x>r.minX&&sn.x<r.maxX&&sn.z>r.minZ&&sn.z<r.maxZ),e=t?Math.min(we.dist,4.4):we.dist,n=new L(Math.sin(we.yaw)*Math.cos(we.pitch),Math.sin(we.pitch),Math.cos(we.yaw)*Math.cos(we.pitch)).multiplyScalar(e);let s=sn.clone().add(n);if(zs==="street"){const r=n.clone().normalize();let a=null;for(let c=.22;c<=1.0001;c+=.04){const l=sn.clone().add(r.clone().multiplyScalar(e*c));if(Wc(l))break;a=l}a?s=a:(s=sn.clone().add(r.clone().multiplyScalar(e*.22)),s.y=sn.y+.9)}if(s.y=Math.max(s.y,1),t&&(s.x=Oi.clamp(s.x,t.minX+.45,t.maxX-.45),s.z=Oi.clamp(s.z,t.minZ+.45,t.maxZ-.45),s.y=Math.min(s.y,t.ceilY-.3)),zs==="interior"&&pi){const r=pi.bounds,a=Oi.clamp(s.x,r.minX+.4,r.maxX-.4),c=Oi.clamp(s.z,r.minZ+.4,r.maxZ-.4),l=Math.hypot(s.x-a,s.z-c);s.x=a,s.z=c,s.y=Math.min(s.y+l*.45,3.9)}if(Wc(s)){const r=s.clone().sub(sn),a=r.length();if(a>.001){r.divideScalar(a);for(let c=a;c>.5;c-=.15){const l=sn.clone().add(r.clone().multiplyScalar(c));if(!Wc(l)){s=l;break}}}}const o=1-Math.pow(.0015,i);$n.position.lerp(s,o),$n.lookAt(sn)}const ki={x:0,y:0,active:!1},di=new Set,Mo=$e("joyBase"),S2=$e("joyKnob");let Ta=null,Bl={x:0,y:0};const er=46;function sp(i,t){S2.style.transform=`translate(${i}px, ${t}px)`}Mo.addEventListener("pointerdown",i=>{Ta=i.pointerId;const t=Mo.getBoundingClientRect();Bl={x:t.left+t.width/2,y:t.top+t.height/2},Mo.setPointerCapture(i.pointerId),rp(i),i.preventDefault()});Mo.addEventListener("pointermove",i=>{i.pointerId===Ta&&rp(i)});function op(i){i.pointerId===Ta&&(Ta=null,ki.x=0,ki.y=0,ki.active=!1,sp(0,0))}Mo.addEventListener("pointerup",op);Mo.addEventListener("pointercancel",op);function rp(i){let t=i.clientX-Bl.x,e=i.clientY-Bl.y;const n=Math.hypot(t,e);n>er&&(t=t/n*er,e=e/n*er),sp(t,e),ki.x=t/er,ki.y=-e/er,ki.active=!0}let gr=null,fa={x:0,y:0};Po.addEventListener("pointerdown",i=>{gr=i.pointerId,fa={x:i.clientX,y:i.clientY},Po.setPointerCapture(i.pointerId)});Po.addEventListener("pointermove",i=>{if(i.pointerId!==gr)return;const t=i.clientX-fa.x,e=i.clientY-fa.y;fa={x:i.clientX,y:i.clientY},we.yaw-=t*.006,we.pitch=Oi.clamp(we.pitch+e*.004,.08,1),ip=performance.now()/1e3});Po.addEventListener("pointerup",i=>{i.pointerId===gr&&(gr=null)});Po.addEventListener("pointercancel",()=>{gr=null});window.addEventListener("keydown",i=>di.add(i.key.toLowerCase()));window.addEventListener("keyup",i=>di.delete(i.key.toLowerCase()));function b2(i,t,e){for(const n of e){const s=n.minX-t,o=n.maxX+t,r=n.minZ-t,a=n.maxZ+t;if(i.x>s&&i.x<o&&i.z>r&&i.z<a){const c=i.x-s,l=o-i.x,d=i.z-r,u=a-i.z,h=Math.min(c,l,d,u);h===c?i.x=s:h===l?i.x=o:h===d?i.z=r:i.z=a}}}let nf=null;function Gi(i,t=3600){const e=$e("toast");e.textContent=i,e.classList.remove("hidden"),clearTimeout(nf),nf=setTimeout(()=>e.classList.add("hidden"),t)}function ms(){$e("coins").textContent=Bi(ce.coins),$e("stops").textContent=`محطة ${Bi(ce.stopsDone)} / ١٣`;const i=ce.love>=15?3:ce.love>=10?2:ce.love>=5?1:0;$e("love").textContent=`القرب: ${_i.loveTiers[i]}`,$e("found").textContent=`${Bi(ce.found.length)} / ${Bi(pr)}`}function us(i,t){const e=$e("actionBtn");if(!i){e.classList.add("hidden"),e.onclick=null;return}e.textContent=i,e.classList.remove("hidden"),e.onclick=t}function Zn(){if(ir)try{localStorage.setItem(Qf,JSON.stringify({v:1,coins:ce.coins,love:ce.love,stopsDone:ce.stopsDone,visited:ce.visited,found:ce.found,x:Ot.root.position.x,z:Ot.root.position.z,inside:ce.inside,cam:yo,introSeen:ce.introSeen,savedAt:Date.now()}))}catch{}}function E2(){try{const i=localStorage.getItem(Qf);if(!i)return null;const t=JSON.parse(i);return!t||t.v!==1?null:t}catch{return null}}function T2(i){ce.coins=i.coins||0,ce.love=i.love||0,ce.stopsDone=i.stopsDone||0,ce.visited=Array.isArray(i.visited)?i.visited.slice():[],ce.found=Array.isArray(i.found)?i.found.slice():[],Hs.setFound(ce.found),ce.introSeen=!!i.introSeen,i.cam&&cp(i.cam,!0),typeof i.x=="number"&&typeof i.z=="number"&&(Ot.root.position.set(i.x,tn.heightAt(i.x,i.z),i.z),me.root.position.set(i.x+1.2,tn.heightAt(i.x+1.2,i.z+1.4),i.z+1.4),sn.set(i.x,1.2,i.z)),ms(),i.inside&&ld(i.inside)&&pd(i.inside,!0)}function A2(){ce.coins=0,ce.love=0,ce.stopsDone=0,ce.visited=[],ce.found=[],Hs.setFound([]),Ot.root.position.copy(vi),me.root.position.set(vi.x+1.2,.12,vi.z+1.6),sn.set(vi.x,1.2,vi.z),Ot.root.rotation.y=Ea,we.yaw=Ea+Math.PI,ms()}function sf({title:i,lines:t=[],buttons:e=[]}){$e("ovTitle").textContent=i;const n=$e("ovLines");n.innerHTML="",t.forEach(o=>{const r=document.createElement("p");r.className="line",r.textContent=o,n.appendChild(r)});const s=$e("ovButtons");s.innerHTML="",e.forEach(o=>{const r=document.createElement("button");r.className=o.cls||"primary",r.textContent=o.label,r.onclick=o.onClick,s.appendChild(r)}),$e("overlay").classList.remove("hidden")}function ea(){$e("overlay").classList.add("hidden")}function R2(){const i=$e("placesList");i.innerHTML="";let t=null,e=null;if(ce.inside)t=ce.inside,e="in";else{let s=1/0;hs.forEach(o=>{const r=tn.places.get(o.id);if(!r)return;const a=Math.hypot(r.entrance.x-Ot.root.position.x,r.entrance.z-Ot.root.position.z);a<s&&(s=a,t=o.id)}),e=s<3?"in":"near"}let n=null;if(hs.forEach(s=>{const o=s.id===t,r=document.createElement("button");r.className="place-item"+(ce.visited.includes(s.id)?" done":"")+(o?e==="in"?" here":" near":""),o&&(n=r);const a=document.createElement("span");if(a.textContent=s.name,o){const l=document.createElement("span");l.className="hereTag",l.textContent=e==="in"?"إنت هنا":"أقرب مكان ليك",a.appendChild(l)}const c=document.createElement("span");c.className="num",c.textContent=s.tour?Bi(s.tour):"•",r.appendChild(a),r.appendChild(c),r.onclick=()=>{$e("placesPanel").classList.add("hidden"),ce.inside&&Fa(!0);const l=tn.places.get(s.id);Ot.root.position.set(l.entrance.x,tn.heightAt(l.entrance.x,l.entrance.z),l.entrance.z),me.root.position.set(l.entrance.x+1.5,.12,l.entrance.z+1.6),sn.set(l.entrance.x,1.2,l.entrance.z),fd(l,l.entrance.x,l.entrance.z),Gi(s.blurb,5200),Zn()},i.appendChild(r)}),n){const s=i.getBoundingClientRect(),o=n.getBoundingClientRect();(o.top<s.top||o.bottom>s.bottom)&&(i.scrollTop+=o.top-s.top-i.clientHeight/2+o.height/2)}}$e("placesBtn").onclick=()=>{$e("placesPanel").classList.remove("hidden"),R2()};$e("closePlaces").onclick=()=>$e("placesPanel").classList.add("hidden");const Xc=new Map;let pi=null,zs="street";function fd(i,t,e){const n=i.center.x-t,s=i.center.z-e;!n&&!s||(Ot.root.rotation.y=Math.atan2(n,s),we.yaw=Math.atan2(-n,-s))}function pd(i,t=!1){const e=ld(i);if(!e)return;if(!Xc.has(i)){const s=f2(e);Hs.addInterior(i,s),Xc.set(i,s)}const n=Xc.get(i);pi=n,zs="interior",ce.inside=i,Xe.remove(Ot.root),Xe.remove(me.root),Xe.remove(Fs),n.scene.add(Ot.root),n.scene.add(me.root),Ot.root.position.set(0,0,1.6),Ot.root.rotation.y=Math.PI,me.root.position.set(1.7,0,2.7),sn.set(0,1.6,1.6),we.dist=n.camDist||11,we.yaw=0,we.pitch=.33,$e("exitBtn").classList.remove("hidden"),us(null),t||Gi(e.blurb,4200),Zn()}function Fa(i=!1){const t=ce.inside;if(!t)return;const e=tn.places.get(t);pi.scene.remove(Ot.root),pi.scene.remove(me.root),Xe.add(Ot.root),Xe.add(me.root),Xe.add(Fs),Ot.root.position.set(e.entrance.x,tn.heightAt(e.entrance.x,e.entrance.z),e.entrance.z+2.2),me.root.position.set(e.entrance.x+1.5,.12,e.entrance.z+2.4),sn.set(e.entrance.x,1.2,e.entrance.z),fd(e,e.entrance.x,e.entrance.z+2.2),we.dist=11,zs="street",ce.inside=null,pi=null,$e("exitBtn").classList.add("hidden"),us(null),i||Zn()}$e("exitBtn").onclick=()=>Fa(!1);function ap(){mr.active||(zs==="interior"&&Fa(!0),mr.start(),we.yaw=-Math.PI/2,we.pitch=.26,we.dist=9.5,Gi("الفلوكة بقت ليك — اتفرج على البلد من المية",4600))}function C2(){const i=tn.places.get("nile");i&&(Ot.root.position.set(i.entrance.x,tn.heightAt(i.entrance.x,i.entrance.z),i.entrance.z+2.2),me.root.position.set(i.entrance.x+1.5,.12,i.entrance.z+2.4),sn.set(i.entrance.x,1.2,i.entrance.z),fd(i,i.entrance.x,i.entrance.z+2.2),we.dist=11,Gi("وصلنا المرسى تاني",3600),Zn())}function cp(i,t){yo=i==="first"?"first":"third",Ot.root.visible=yo==="third",$e("camBtn").textContent=yo==="third"?"أول شخص":"خلف الشخص",t||Zn()}$e("camBtn").onclick=()=>cp(yo==="third"?"first":"third",!1);function P2(){return Dx.find(i=>!ce.visited.includes(i.id))||null}function I2(i){if(ce.visited.includes(i.id))return;ce.visited.push(i.id),ce.stopsDone=ce.visited.length,ce.coins+=5,ms();const t=13-ce.stopsDone;Gi(`محطة ${Bi(i.tour)}: ${i.name} — ٥ عملات${t>0?` · فاضل ${Bi(t)}`:" · خلصت الجولة!"}`,4200),Zn()}const as=new L;let of=0,na=0,qc=0;function lp(){let i=ki.x,t=ki.y,e=Math.hypot(i,t);return e<.12&&(i=(di.has("d")||di.has("arrowright")?1:0)-(di.has("a")||di.has("arrowleft")?1:0),t=(di.has("w")||di.has("arrowup")?1:0)-(di.has("s")||di.has("arrowdown")?1:0),e=Math.hypot(i,t)),{ix:i,iy:t,mag:e}}function dr(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}function pa(i,t,e,n,s,o){i.root.position.x+=t.x*e*n,i.root.position.z+=t.z*e*n,b2(i.root.position,.34,s),i.root.position.y=o(i.root.position.x,i.root.position.z);const r=Math.atan2(t.x,t.z);i.root.rotation.y=dr(i.root.rotation.y,r,Math.min(1,n*12))}function L2(i){const{ix:t,iy:e,mag:n}=lp(),s=n>.12;let o=!1;if(s){const l=t/n,d=e/n,u=new L(-Math.sin(we.yaw),0,-Math.cos(we.yaw)),h=new L(Math.cos(we.yaw),0,-Math.sin(we.yaw));as.copy(u).multiplyScalar(d).add(h.clone().multiplyScalar(l)).normalize(),o=n>.86||di.has("shift");const f=o?5.2:2.3;pa(Ot,as,f,i,tn.colliders,tn.heightAt),Ot.play(o?"run":"walk"),Ot.mixer.timeScale=Oi.clamp(f/(o?3.23:1.6),.7,1.9),qc+=f*i,performance.now()/1e3-ip>1.1&&(we.yaw=dr(we.yaw,Ot.root.rotation.y+Math.PI,Math.min(1,i*1.4)));const g=new L(-as.x,0,-as.z).multiplyScalar(.35),v=new L(as.z,0,-as.x).multiplyScalar(.5),p=Ot.root.position.clone().add(g).add(v),m=p.clone().sub(me.root.position);m.y=0;const x=m.length();if(x>14)me.root.position.set(p.x,Ot.root.position.y,p.z),me.play("idle");else if(x>.35){const y=m.normalize(),E=Math.min(f*1.15,6.2);pa(me,y,E,i,tn.colliders,tn.heightAt),me.play(o?"run":"walk"),me.mixer.timeScale=me.current==="run"?1.05:.95+Math.min(n,1)*.35}else me.play("idle"),me.root.rotation.y=dr(me.root.rotation.y,Ot.root.rotation.y,Math.min(1,i*4));na+=i,na>17&&(na=0,Gi(_i.emyLines[of%_i.emyLines.length],4200),of+=1)}else{Ot.play("idle");const l=new L(Math.sin(Ot.root.rotation.y),0,Math.cos(Ot.root.rotation.y)),d=Ot.root.position.clone().add(l.clone().multiplyScalar(-.35)).add(new L(l.z,0,-l.x).multiplyScalar(.5)),u=d.clone().sub(me.root.position);u.y=0;const h=u.length();if(h>8)me.root.position.set(d.x,Ot.root.position.y,d.z),me.root.rotation.y=Ot.root.rotation.y,me.play("idle");else if(h>.26){const f=u.normalize();pa(me,f,1.9,i,tn.colliders,tn.heightAt),me.play("walk"),me.mixer.timeScale=1.15}else me.play("idle"),me.root.rotation.y=dr(me.root.rotation.y,Ot.root.rotation.y,Math.min(1,i*4));na=0}sn.lerp(new L(Ot.root.position.x,Ot.root.position.y+1.25,Ot.root.position.z),Math.min(1,i*8));const r=P2();if(r){const l=tn.places.get(r.id);Fs.position.set(l.entrance.x,.12,l.entrance.z);const d=1+Math.sin(qc*1.6)*.06;Na.scale.setScalar(d),ud.material.opacity=.1+Math.sin(qc*1.6)*.03,Fs.visible=!0}else Fs.visible=!1;let a=null,c=1e9;for(const l of hs){const d=tn.places.get(l.id),u=Math.hypot(d.entrance.x-Ot.root.position.x,d.entrance.z-Ot.root.position.z);u<12&&u<c&&(c=u,a={place:l,spot:d})}a?(c<9&&I2(a.place),a.place.id==="villa"?us(null):us(a.place.enterLabel,()=>pd(a.place.id))):us(null),Hs.update(i,Ot.root.position,Xe),tn.update(i)}function D2(i){const{ix:t,iy:e,mag:n}=lp();if(n>.12){const c=t/n,l=e/n,d=new L(-Math.sin(we.yaw),0,-Math.cos(we.yaw)),u=new L(Math.cos(we.yaw),0,-Math.sin(we.yaw));as.copy(d).multiplyScalar(l).add(u.clone().multiplyScalar(c)).normalize();const h=2.4,f=Ot.root.position.clone();pa(Ot,as,h,i,[],()=>0);const g=pi.bounds;Ot.root.position.x=Oi.clamp(Ot.root.position.x,g.minX,g.maxX),Ot.root.position.z=Oi.clamp(Ot.root.position.z,g.minZ,g.maxZ-1.6),Ot.play("walk"),Ot.mixer.timeScale=Oi.clamp(h/1.6,.7,1.9);const v=f.clone().sub(me.root.position);if(v.y=0,v.length()>.5){const p=v.normalize();me.root.position.addScaledVector(p,Math.min(h*1.1,4)*i),me.root.rotation.y=dr(me.root.rotation.y,Math.atan2(p.x,p.z),Math.min(1,i*10)),me.play("walk")}else me.play("idle")}else Ot.play("idle"),me.play("idle");sn.lerp(new L(Ot.root.position.x,Ot.root.position.y+1.15,Ot.root.position.z),Math.min(1,i*8));const o=pi.hotspot,r=Math.hypot(Ot.root.position.x-o.x,Ot.root.position.z-o.z),a=ld(ce.inside);r<o.r+.8?ce.inside==="nile"&&ce.found.length>=pr?us("اركب الفلوكة",()=>ap()):us(a.hotspotLabel,()=>{ce.coins+=2,ce.love+=1,ms(),Gi(`${a.hotspotLabel} — +٢ عملة`,3200),Zn()}):us(_i.exit,()=>Fa(!1)),Hs.update(i,Ot.root.position,pi.scene),pi.update(i)}const U2=new xx;let rf=!1;function dp(){const i=Math.min(U2.getDelta(),.05);if(mr.active){const e=mr.update(i,Ot.root,me.root);sn.lerp(new L(Ot.root.position.x,Ot.root.position.y+1.15,Ot.root.position.z),Math.min(1,i*8)),Ot.play("idle"),me.play("idle"),e&&e.done&&C2()}else zs==="street"?L2(i):D2(i);ef!==null&&(Ot.root.rotation.y=ef),w2(i),Ot.mixer.update(i),me.mixer.update(i);const t=Ot.root.position;Pn.position.copy(t).addScaledVector(lr,90),Pn.target.position.copy(t),Pn.target.updateMatrixWorld(),tp.position.copy($n.position),ba.position.copy($n.position).addScaledVector(lr,300),Sa.position.copy($n.position).addScaledVector(lr,300),ba.lookAt($n.position),Sa.lookAt($n.position),bi.render(zs==="street"?Xe:pi.scene,$n),rf||(rf=!0,$e("loading").classList.add("hidden"),N2()),requestAnimationFrame(dp)}function N2(){if(li.has("px")){ea(),ce.introSeen=!0,ir=!0,ms();return}const i=E2();i&&i.introSeen?sf({title:_i.resume,lines:[],buttons:[{label:_i.resumeYes,cls:"primary",onClick:()=>{ea(),ir=!0,T2(i)}},{label:_i.resumeNo,cls:"ghost",onClick:()=>{ea(),A2(),ce.introSeen=!0,ir=!0,Zn()}}]}):sf({title:_i.title,lines:_i.intro,buttons:[{label:_i.start,cls:"primary",onClick:()=>{ea(),ce.introSeen=!0,ir=!0,Zn()}}]}),ms()}window.__dbg={player:Ot,emy:me,cam:we,camera:$n,scene:Xe,renderer:bi,input:ki,enterPlace:pd,collectibles:Hs,ride:mr,startRide:ap,state:ce,exitPlace:typeof exitPlace=="function"?exitPlace:null};window.addEventListener("resize",()=>{$n.aspect=window.innerWidth/window.innerHeight,$n.updateProjectionMatrix(),bi.setSize(window.innerWidth,window.innerHeight)});document.addEventListener("visibilitychange",()=>{document.hidden&&Zn()});window.addEventListener("pagehide",Zn);ms();dp();
