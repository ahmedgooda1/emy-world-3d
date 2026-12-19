(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Uh="169",vg=0,yp=1,wg=2,jm=1,Qm=2,ms=3,Qs=0,ti=1,Oe=2,Zs=0,pr=1,vr=2,Mp=3,Sp=4,yg=5,Eo=100,Mg=101,Sg=102,bg=103,Eg=104,Tg=200,Ag=201,Rg=202,Cg=203,Vd=204,Gd=205,Pg=206,Ig=207,Lg=208,Dg=209,Ug=210,Ng=211,Fg=212,Og=213,Bg=214,Wd=0,Xd=1,qd=2,wr=3,Yd=4,$d=5,Zd=6,Kd=7,t1=0,zg=1,kg=2,Ks=0,Hg=1,Vg=2,Gg=3,e1=4,Wg=5,Xg=6,qg=7,n1=300,yr=301,Mr=302,Jd=303,jd=304,jc=306,Ge=1e3,Vn=1001,Qd=1002,ri=1003,Yg=1004,Ya=1005,Ni=1006,Jl=1007,Ao=1008,ys=1009,i1=1010,s1=1011,ba=1012,Nh=1013,Co=1014,Zi=1015,Rr=1016,Fh=1017,Oh=1018,Sr=1020,o1=35902,r1=1021,a1=1022,Oi=1023,c1=1024,l1=1025,mr=1026,br=1027,Bh=1028,zh=1029,d1=1030,kh=1031,Hh=1033,Ac=33776,Rc=33777,Cc=33778,Pc=33779,th=35840,eh=35841,nh=35842,ih=35843,sh=36196,oh=37492,rh=37496,ah=37808,ch=37809,lh=37810,dh=37811,hh=37812,uh=37813,fh=37814,ph=37815,mh=37816,gh=37817,_h=37818,xh=37819,vh=37820,wh=37821,Ic=36492,yh=36494,Mh=36495,h1=36283,Sh=36284,bh=36285,Eh=36286,$g=2200,Zg=2201,Kg=2202,zc=2300,Th=2301,jl=2302,hr=2400,ur=2401,kc=2402,Vh=2500,Jg=2501,jg=3200,Qg=3201,u1=0,t2=1,$s="",xe="srgb",no="srgb-linear",Gh="display-p3",Qc="display-p3-linear",Hc="linear",on="srgb",Vc="rec709",Gc="p3",qo=7680,bp=519,e2=512,n2=513,i2=514,f1=515,s2=516,o2=517,r2=518,a2=519,Ah=35044,Ep="300 es",gs=2e3,Wc=2001;class Io{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Tp=1234567;const _a=Math.PI/180,Er=180/Math.PI;function Ki(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(zn[i&255]+zn[i>>8&255]+zn[i>>16&255]+zn[i>>24&255]+"-"+zn[t&255]+zn[t>>8&255]+"-"+zn[t>>16&15|64]+zn[t>>24&255]+"-"+zn[e&63|128]+zn[e>>8&255]+"-"+zn[e>>16&255]+zn[e>>24&255]+zn[n&255]+zn[n>>8&255]+zn[n>>16&255]+zn[n>>24&255]).toLowerCase()}function Pn(i,t,e){return Math.max(t,Math.min(e,i))}function Wh(i,t){return(i%t+t)%t}function c2(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function l2(i,t,e){return i!==t?(e-i)/(t-i):0}function xa(i,t,e){return(1-e)*i+e*t}function d2(i,t,e,n){return xa(i,t,1-Math.exp(-e*n))}function h2(i,t=1){return t-Math.abs(Wh(i,t*2)-t)}function u2(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function f2(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function p2(i,t){return i+Math.floor(Math.random()*(t-i+1))}function m2(i,t){return i+Math.random()*(t-i)}function g2(i){return i*(.5-Math.random())}function _2(i){i!==void 0&&(Tp=i);let t=Tp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function x2(i){return i*_a}function v2(i){return i*Er}function w2(i){return(i&i-1)===0&&i!==0}function y2(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function M2(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function S2(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),d=r((t+n)/2),h=o((t-n)/2),u=r((t-n)/2),f=o((n-t)/2),x=r((n-t)/2);switch(s){case"XYX":i.set(a*d,c*h,c*u,a*l);break;case"YZY":i.set(c*u,a*d,c*h,a*l);break;case"ZXZ":i.set(c*h,c*u,a*d,a*l);break;case"XZX":i.set(a*d,c*x,c*f,a*l);break;case"YXY":i.set(c*f,a*d,c*x,a*l);break;case"ZYZ":i.set(c*x,c*f,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Fi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Xe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const _s={DEG2RAD:_a,RAD2DEG:Er,generateUUID:Ki,clamp:Pn,euclideanModulo:Wh,mapLinear:c2,inverseLerp:l2,lerp:xa,damp:d2,pingpong:h2,smoothstep:u2,smootherstep:f2,randInt:p2,randFloat:m2,randFloatSpread:g2,seededRandom:_2,degToRad:x2,radToDeg:v2,isPowerOfTwo:w2,ceilPowerOfTwo:y2,floorPowerOfTwo:M2,setQuaternionFromProperEuler:S2,normalize:Xe,denormalize:Fi};class Vt{constructor(t=0,e=0){Vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ye{constructor(t,e,n,s,o,r,a,c,l){ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],f=n[5],x=n[8],w=s[0],p=s[3],m=s[6],M=s[1],S=s[4],T=s[7],N=s[2],L=s[5],P=s[8];return o[0]=r*w+a*M+c*N,o[3]=r*p+a*S+c*L,o[6]=r*m+a*T+c*P,o[1]=l*w+d*M+h*N,o[4]=l*p+d*S+h*L,o[7]=l*m+d*T+h*P,o[2]=u*w+f*M+x*N,o[5]=u*p+f*S+x*L,o[8]=u*m+f*T+x*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*r*d-e*a*l-n*o*d+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=d*r-a*l,u=a*c-d*o,f=l*o-r*c,x=e*h+n*u+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/x;return t[0]=h*w,t[1]=(s*l-d*n)*w,t[2]=(a*n-s*r)*w,t[3]=u*w,t[4]=(d*e-s*c)*w,t[5]=(s*o-a*e)*w,t[6]=f*w,t[7]=(n*c-l*e)*w,t[8]=(r*e-n*o)*w,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ql.makeScale(t,e)),this}rotate(t){return this.premultiply(Ql.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ql.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ql=new ye;function p1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ea(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function b2(){const i=Ea("canvas");return i.style.display="block",i}const Ap={};function Lc(i){i in Ap||(Ap[i]=!0,console.warn(i))}function E2(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function T2(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function A2(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Rp=new ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Cp=new ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ea={[no]:{transfer:Hc,primaries:Vc,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[xe]:{transfer:on,primaries:Vc,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Qc]:{transfer:Hc,primaries:Gc,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Cp),fromReference:i=>i.applyMatrix3(Rp)},[Gh]:{transfer:on,primaries:Gc,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Cp),fromReference:i=>i.applyMatrix3(Rp).convertLinearToSRGB()}},R2=new Set([no,Qc]),Ve={enabled:!0,_workingColorSpace:no,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!R2.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=ea[t].toReference,s=ea[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return ea[i].primaries},getTransfer:function(i){return i===$s?Hc:ea[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(ea[t].luminanceCoefficients)}};function gr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function td(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Yo;class C2{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Yo===void 0&&(Yo=Ea("canvas")),Yo.width=t.width,Yo.height=t.height;const n=Yo.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Yo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ea("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=gr(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(gr(e[n]/255)*255):e[n]=gr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let P2=0;class m1{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:P2++}),this.uuid=Ki(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(ed(s[r].image)):o.push(ed(s[r]))}else o=ed(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function ed(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?C2.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let I2=0;class Fn extends Io{constructor(t=Fn.DEFAULT_IMAGE,e=Fn.DEFAULT_MAPPING,n=Vn,s=Vn,o=Ni,r=Ao,a=Oi,c=ys,l=Fn.DEFAULT_ANISOTROPY,d=$s){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:I2++}),this.uuid=Ki(),this.name="",this.source=new m1(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==n1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ge:t.x=t.x-Math.floor(t.x);break;case Vn:t.x=t.x<0?0:1;break;case Qd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ge:t.y=t.y-Math.floor(t.y);break;case Vn:t.y=t.y<0?0:1;break;case Qd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=n1;Fn.DEFAULT_ANISOTROPY=1;class We{constructor(t=0,e=0,n=0,s=1){We.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],x=c[9],w=c[2],p=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-w)<.01&&Math.abs(x-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+w)<.1&&Math.abs(x+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,T=(f+1)/2,N=(m+1)/2,L=(d+u)/4,P=(h+w)/4,z=(x+p)/4;return S>T&&S>N?S<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(S),s=L/n,o=P/n):T>N?T<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(T),n=L/s,o=z/s):N<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(N),n=P/o,s=z/o),this.set(n,s,o,e),this}let M=Math.sqrt((p-x)*(p-x)+(h-w)*(h-w)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(p-x)/M,this.y=(h-w)/M,this.z=(u-d)/M,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class L2 extends Io{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Fn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new m1(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class to extends L2{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class g1 extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ri,this.minFilter=ri,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class D2 extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ri,this.minFilter=ri,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3];const u=o[r+0],f=o[r+1],x=o[r+2],w=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=x,t[e+3]=w;return}if(h!==w||c!==u||l!==f||d!==x){let p=1-a;const m=c*u+l*f+d*x+h*w,M=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){const N=Math.sqrt(S),L=Math.atan2(N,m*M);p=Math.sin(p*L)/N,a=Math.sin(a*L)/N}const T=a*M;if(c=c*p+u*T,l=l*p+f*T,d=d*p+x*T,h=h*p+w*T,p===1-a){const N=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=N,l*=N,d*=N,h*=N}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=o[r],u=o[r+1],f=o[r+2],x=o[r+3];return t[e]=a*x+d*h+c*f-l*u,t[e+1]=c*x+d*u+l*h-a*f,t[e+2]=l*x+d*f+a*u-c*h,t[e+3]=d*x-a*h-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),h=a(o/2),u=c(n/2),f=c(s/2),x=c(o/2);switch(r){case"XYZ":this._x=u*d*h+l*f*x,this._y=l*f*h-u*d*x,this._z=l*d*x+u*f*h,this._w=l*d*h-u*f*x;break;case"YXZ":this._x=u*d*h+l*f*x,this._y=l*f*h-u*d*x,this._z=l*d*x-u*f*h,this._w=l*d*h+u*f*x;break;case"ZXY":this._x=u*d*h-l*f*x,this._y=l*f*h+u*d*x,this._z=l*d*x+u*f*h,this._w=l*d*h-u*f*x;break;case"ZYX":this._x=u*d*h-l*f*x,this._y=l*f*h+u*d*x,this._z=l*d*x-u*f*h,this._w=l*d*h+u*f*x;break;case"YZX":this._x=u*d*h+l*f*x,this._y=l*f*h+u*d*x,this._z=l*d*x-u*f*h,this._w=l*d*h-u*f*x;break;case"XZY":this._x=u*d*h-l*f*x,this._y=l*f*h-u*d*x,this._z=l*d*x+u*f*h,this._w=l*d*h+u*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],d=e[6],h=e[10],u=n+a+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(d-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+r*a+s*l-o*c,this._y=s*d+r*c+o*a-n*l,this._z=o*d+r*l+n*c-s*a,this._w=r*d-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),h=Math.sin((1-e)*d)/l,u=Math.sin(e*d)/l;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=o*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,n=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pp.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),d=2*(a*e-o*s),h=2*(o*n-r*e);return this.x=e+c*l+r*h-a*d,this.y=n+c*d+a*l-o*h,this.z=s+c*h+o*d-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nd.copy(this).projectOnVector(t),this.sub(nd)}reflect(t){return this.sub(nd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const nd=new k,Pp=new vs;class Lo{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Ai):Ai.fromBufferAttribute(o,r),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$a.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$a.copy(n.boundingBox)),$a.applyMatrix4(t.matrixWorld),this.union($a)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(na),Za.subVectors(this.max,na),$o.subVectors(t.a,na),Zo.subVectors(t.b,na),Ko.subVectors(t.c,na),Rs.subVectors(Zo,$o),Cs.subVectors(Ko,Zo),fo.subVectors($o,Ko);let e=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-fo.z,fo.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,fo.z,0,-fo.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-fo.y,fo.x,0];return!id(e,$o,Zo,Ko,Za)||(e=[1,0,0,0,1,0,0,0,1],!id(e,$o,Zo,Ko,Za))?!1:(Ka.crossVectors(Rs,Cs),e=[Ka.x,Ka.y,Ka.z],id(e,$o,Zo,Ko,Za))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const rs=[new k,new k,new k,new k,new k,new k,new k,new k],Ai=new k,$a=new Lo,$o=new k,Zo=new k,Ko=new k,Rs=new k,Cs=new k,fo=new k,na=new k,Za=new k,Ka=new k,po=new k;function id(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){po.fromArray(i,o);const a=s.x*Math.abs(po.x)+s.y*Math.abs(po.y)+s.z*Math.abs(po.z),c=t.dot(po),l=e.dot(po),d=n.dot(po);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const U2=new Lo,ia=new k,sd=new k;class Ia{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):U2.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ia.subVectors(t,this.center);const e=ia.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ia,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ia.copy(t.center).add(sd)),this.expandByPoint(ia.copy(t.center).sub(sd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const as=new k,od=new k,Ja=new k,Ps=new k,rd=new k,ja=new k,ad=new k;class N2{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,as)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=as.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(as.copy(this.origin).addScaledVector(this.direction,e),as.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){od.copy(t).add(e).multiplyScalar(.5),Ja.copy(e).sub(t).normalize(),Ps.copy(this.origin).sub(od);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Ja),a=Ps.dot(this.direction),c=-Ps.dot(Ja),l=Ps.lengthSq(),d=Math.abs(1-r*r);let h,u,f,x;if(d>0)if(h=r*c-a,u=r*a-c,x=o*d,h>=0)if(u>=-x)if(u<=x){const w=1/d;h*=w,u*=w,f=h*(h+r*u+2*a)+u*(r*h+u+2*c)+l}else u=o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;else u=-o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;else u<=-x?(h=Math.max(0,-(-r*o+a)),u=h>0?-o:Math.min(Math.max(-o,-c),o),f=-h*h+u*(u+2*c)+l):u<=x?(h=0,u=Math.min(Math.max(-o,-c),o),f=u*(u+2*c)+l):(h=Math.max(0,-(r*o+a)),u=h>0?o:Math.min(Math.max(-o,-c),o),f=-h*h+u*(u+2*c)+l);else u=r>0?-o:o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(od).addScaledVector(Ja,u),f}intersectSphere(t,e){as.subVectors(t.center,this.origin);const n=as.dot(this.direction),s=as.dot(as)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),d>=0?(o=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(o=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,as)!==null}intersectTriangle(t,e,n,s,o){rd.subVectors(e,t),ja.subVectors(n,t),ad.crossVectors(rd,ja);let r=this.direction.dot(ad),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Ps.subVectors(this.origin,t);const c=a*this.direction.dot(ja.crossVectors(Ps,ja));if(c<0)return null;const l=a*this.direction.dot(rd.cross(Ps));if(l<0||c+l>r)return null;const d=-a*Ps.dot(ad);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Le{constructor(t,e,n,s,o,r,a,c,l,d,h,u,f,x,w,p){Le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,d,h,u,f,x,w,p)}set(t,e,n,s,o,r,a,c,l,d,h,u,f,x,w,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=x,m[11]=w,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Jo.setFromMatrixColumn(t,0).length(),o=1/Jo.setFromMatrixColumn(t,1).length(),r=1/Jo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const u=r*d,f=r*h,x=a*d,w=a*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=f+x*l,e[5]=u-w*l,e[9]=-a*c,e[2]=w-u*l,e[6]=x+f*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*d,f=c*h,x=l*d,w=l*h;e[0]=u+w*a,e[4]=x*a-f,e[8]=r*l,e[1]=r*h,e[5]=r*d,e[9]=-a,e[2]=f*a-x,e[6]=w+u*a,e[10]=r*c}else if(t.order==="ZXY"){const u=c*d,f=c*h,x=l*d,w=l*h;e[0]=u-w*a,e[4]=-r*h,e[8]=x+f*a,e[1]=f+x*a,e[5]=r*d,e[9]=w-u*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const u=r*d,f=r*h,x=a*d,w=a*h;e[0]=c*d,e[4]=x*l-f,e[8]=u*l+w,e[1]=c*h,e[5]=w*l+u,e[9]=f*l-x,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,f=r*l,x=a*c,w=a*l;e[0]=c*d,e[4]=w-u*h,e[8]=x*h+f,e[1]=h,e[5]=r*d,e[9]=-a*d,e[2]=-l*d,e[6]=f*h+x,e[10]=u-w*h}else if(t.order==="XZY"){const u=r*c,f=r*l,x=a*c,w=a*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=u*h+w,e[5]=r*d,e[9]=f*h-x,e[2]=x*h-f,e[6]=a*d,e[10]=w*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(F2,t,O2)}lookAt(t,e,n){const s=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),Is.crossVectors(n,li),Is.lengthSq()===0&&(Math.abs(n.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),Is.crossVectors(n,li)),Is.normalize(),Qa.crossVectors(li,Is),s[0]=Is.x,s[4]=Qa.x,s[8]=li.x,s[1]=Is.y,s[5]=Qa.y,s[9]=li.y,s[2]=Is.z,s[6]=Qa.z,s[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],f=n[13],x=n[2],w=n[6],p=n[10],m=n[14],M=n[3],S=n[7],T=n[11],N=n[15],L=s[0],P=s[4],z=s[8],V=s[12],_=s[1],v=s[5],U=s[9],I=s[13],B=s[2],q=s[6],G=s[10],et=s[14],$=s[3],rt=s[7],mt=s[11],xt=s[15];return o[0]=r*L+a*_+c*B+l*$,o[4]=r*P+a*v+c*q+l*rt,o[8]=r*z+a*U+c*G+l*mt,o[12]=r*V+a*I+c*et+l*xt,o[1]=d*L+h*_+u*B+f*$,o[5]=d*P+h*v+u*q+f*rt,o[9]=d*z+h*U+u*G+f*mt,o[13]=d*V+h*I+u*et+f*xt,o[2]=x*L+w*_+p*B+m*$,o[6]=x*P+w*v+p*q+m*rt,o[10]=x*z+w*U+p*G+m*mt,o[14]=x*V+w*I+p*et+m*xt,o[3]=M*L+S*_+T*B+N*$,o[7]=M*P+S*v+T*q+N*rt,o[11]=M*z+S*U+T*G+N*mt,o[15]=M*V+S*I+T*et+N*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],d=t[2],h=t[6],u=t[10],f=t[14],x=t[3],w=t[7],p=t[11],m=t[15];return x*(+o*c*h-s*l*h-o*a*u+n*l*u+s*a*f-n*c*f)+w*(+e*c*f-e*l*u+o*r*u-s*r*f+s*l*d-o*c*d)+p*(+e*l*h-e*a*f-o*r*h+n*r*f+o*a*d-n*l*d)+m*(-s*a*d-e*c*h+e*a*u+s*r*h-n*r*u+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=t[9],u=t[10],f=t[11],x=t[12],w=t[13],p=t[14],m=t[15],M=h*p*l-w*u*l+w*c*f-a*p*f-h*c*m+a*u*m,S=x*u*l-d*p*l-x*c*f+r*p*f+d*c*m-r*u*m,T=d*w*l-x*h*l+x*a*f-r*w*f-d*a*m+r*h*m,N=x*h*c-d*w*c-x*a*u+r*w*u+d*a*p-r*h*p,L=e*M+n*S+s*T+o*N;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/L;return t[0]=M*P,t[1]=(w*u*o-h*p*o-w*s*f+n*p*f+h*s*m-n*u*m)*P,t[2]=(a*p*o-w*c*o+w*s*l-n*p*l-a*s*m+n*c*m)*P,t[3]=(h*c*o-a*u*o-h*s*l+n*u*l+a*s*f-n*c*f)*P,t[4]=S*P,t[5]=(d*p*o-x*u*o+x*s*f-e*p*f-d*s*m+e*u*m)*P,t[6]=(x*c*o-r*p*o-x*s*l+e*p*l+r*s*m-e*c*m)*P,t[7]=(r*u*o-d*c*o+d*s*l-e*u*l-r*s*f+e*c*f)*P,t[8]=T*P,t[9]=(x*h*o-d*w*o-x*n*f+e*w*f+d*n*m-e*h*m)*P,t[10]=(r*w*o-x*a*o+x*n*l-e*w*l-r*n*m+e*a*m)*P,t[11]=(d*a*o-r*h*o-d*n*l+e*h*l+r*n*f-e*a*f)*P,t[12]=N*P,t[13]=(d*w*s-x*h*s+x*n*u-e*w*u-d*n*p+e*h*p)*P,t[14]=(x*a*s-r*w*s-x*n*c+e*w*c+r*n*p-e*a*p)*P,t[15]=(r*h*s-d*a*s+d*n*c-e*h*c-r*n*u+e*a*u)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,d=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*r,0,l*c-s*a,d*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,d=r+r,h=a+a,u=o*l,f=o*d,x=o*h,w=r*d,p=r*h,m=a*h,M=c*l,S=c*d,T=c*h,N=n.x,L=n.y,P=n.z;return s[0]=(1-(w+m))*N,s[1]=(f+T)*N,s[2]=(x-S)*N,s[3]=0,s[4]=(f-T)*L,s[5]=(1-(u+m))*L,s[6]=(p+M)*L,s[7]=0,s[8]=(x+S)*P,s[9]=(p-M)*P,s[10]=(1-(u+w))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Jo.set(s[0],s[1],s[2]).length();const r=Jo.set(s[4],s[5],s[6]).length(),a=Jo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Ri.copy(this);const l=1/o,d=1/r,h=1/a;return Ri.elements[0]*=l,Ri.elements[1]*=l,Ri.elements[2]*=l,Ri.elements[4]*=d,Ri.elements[5]*=d,Ri.elements[6]*=d,Ri.elements[8]*=h,Ri.elements[9]*=h,Ri.elements[10]*=h,e.setFromRotationMatrix(Ri),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=gs){const c=this.elements,l=2*o/(e-t),d=2*o/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s);let f,x;if(a===gs)f=-(r+o)/(r-o),x=-2*r*o/(r-o);else if(a===Wc)f=-r/(r-o),x=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=gs){const c=this.elements,l=1/(e-t),d=1/(n-s),h=1/(r-o),u=(e+t)*l,f=(n+s)*d;let x,w;if(a===gs)x=(r+o)*h,w=-2*h;else if(a===Wc)x=o*h,w=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=w,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Jo=new k,Ri=new Le,F2=new k(0,0,0),O2=new k(1,1,1),Is=new k,Qa=new k,li=new k,Ip=new Le,Lp=new vs;class Ji{constructor(t=0,e=0,n=0,s=Ji.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Pn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Pn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Pn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Pn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Pn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ip.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ip,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Lp.setFromEuler(this),this.setFromQuaternion(Lp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ji.DEFAULT_ORDER="XYZ";class _1{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let B2=0;const Dp=new k,jo=new vs,cs=new Le,tc=new k,sa=new k,z2=new k,k2=new vs,Up=new k(1,0,0),Np=new k(0,1,0),Fp=new k(0,0,1),Op={type:"added"},H2={type:"removed"},Qo={type:"childadded",child:null},cd={type:"childremoved",child:null};class wn extends Io{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:B2++}),this.uuid=Ki(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wn.DEFAULT_UP.clone();const t=new k,e=new Ji,n=new vs,s=new k(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new ye}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=wn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return jo.setFromAxisAngle(t,e),this.quaternion.multiply(jo),this}rotateOnWorldAxis(t,e){return jo.setFromAxisAngle(t,e),this.quaternion.premultiply(jo),this}rotateX(t){return this.rotateOnAxis(Up,t)}rotateY(t){return this.rotateOnAxis(Np,t)}rotateZ(t){return this.rotateOnAxis(Fp,t)}translateOnAxis(t,e){return Dp.copy(t).applyQuaternion(this.quaternion),this.position.add(Dp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Up,t)}translateY(t){return this.translateOnAxis(Np,t)}translateZ(t){return this.translateOnAxis(Fp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(cs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?tc.copy(t):tc.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cs.lookAt(sa,tc,this.up):cs.lookAt(tc,sa,this.up),this.quaternion.setFromRotationMatrix(cs),s&&(cs.extractRotation(s.matrixWorld),jo.setFromRotationMatrix(cs),this.quaternion.premultiply(jo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Op),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(H2),cd.child=t,this.dispatchEvent(cd),cd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),cs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),cs.multiply(t.parent.matrixWorld)),t.applyMatrix4(cs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Op),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,t,z2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,k2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];o(t.shapes,h)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),x=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function r(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}wn.DEFAULT_UP=new k(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ci=new k,ls=new k,ld=new k,ds=new k,tr=new k,er=new k,Bp=new k,dd=new k,hd=new k,ud=new k,fd=new We,pd=new We,md=new We;class Si{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ci.subVectors(t,e),s.cross(Ci);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Ci.subVectors(s,e),ls.subVectors(n,e),ld.subVectors(t,e);const r=Ci.dot(Ci),a=Ci.dot(ls),c=Ci.dot(ld),l=ls.dot(ls),d=ls.dot(ld),h=r*l-a*a;if(h===0)return o.set(0,0,0),null;const u=1/h,f=(l*c-a*d)*u,x=(r*d-a*c)*u;return o.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,ds)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,ds.x),c.addScaledVector(r,ds.y),c.addScaledVector(a,ds.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return fd.setScalar(0),pd.setScalar(0),md.setScalar(0),fd.fromBufferAttribute(t,e),pd.fromBufferAttribute(t,n),md.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(fd,o.x),r.addScaledVector(pd,o.y),r.addScaledVector(md,o.z),r}static isFrontFacing(t,e,n,s){return Ci.subVectors(n,e),ls.subVectors(t,e),Ci.cross(ls).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Ci.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Si.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Si.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Si.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Si.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Si.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;tr.subVectors(s,n),er.subVectors(o,n),dd.subVectors(t,n);const c=tr.dot(dd),l=er.dot(dd);if(c<=0&&l<=0)return e.copy(n);hd.subVectors(t,s);const d=tr.dot(hd),h=er.dot(hd);if(d>=0&&h<=d)return e.copy(s);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return r=c/(c-d),e.copy(n).addScaledVector(tr,r);ud.subVectors(t,o);const f=tr.dot(ud),x=er.dot(ud);if(x>=0&&f<=x)return e.copy(o);const w=f*l-c*x;if(w<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(er,a);const p=d*x-f*h;if(p<=0&&h-d>=0&&f-x>=0)return Bp.subVectors(o,s),a=(h-d)/(h-d+(f-x)),e.copy(s).addScaledVector(Bp,a);const m=1/(p+w+u);return r=w*m,a=u*m,e.copy(n).addScaledVector(tr,r).addScaledVector(er,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const x1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ls={h:0,s:0,l:0},ec={h:0,s:0,l:0};function gd(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class se{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ve.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ve.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ve.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ve.workingColorSpace){if(t=Wh(t,1),e=Pn(e,0,1),n=Pn(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=gd(r,o,t+1/3),this.g=gd(r,o,t),this.b=gd(r,o,t-1/3)}return Ve.toWorkingColorSpace(this,s),this}setStyle(t,e=xe){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xe){const n=x1[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=gr(t.r),this.g=gr(t.g),this.b=gr(t.b),this}copyLinearToSRGB(t){return this.r=td(t.r),this.g=td(t.g),this.b=td(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xe){return Ve.fromWorkingColorSpace(kn.copy(this),t),Math.round(Pn(kn.r*255,0,255))*65536+Math.round(Pn(kn.g*255,0,255))*256+Math.round(Pn(kn.b*255,0,255))}getHexString(t=xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ve.workingColorSpace){Ve.fromWorkingColorSpace(kn.copy(this),e);const n=kn.r,s=kn.g,o=kn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const d=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=d<=.5?h/(r+a):h/(2-r-a),r){case n:c=(s-o)/h+(s<o?6:0);break;case s:c=(o-n)/h+2;break;case o:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=Ve.workingColorSpace){return Ve.fromWorkingColorSpace(kn.copy(this),e),t.r=kn.r,t.g=kn.g,t.b=kn.b,t}getStyle(t=xe){Ve.fromWorkingColorSpace(kn.copy(this),t);const e=kn.r,n=kn.g,s=kn.b;return t!==xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ls),this.setHSL(Ls.h+t,Ls.s+e,Ls.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ls),t.getHSL(ec);const n=xa(Ls.h,ec.h,e),s=xa(Ls.s,ec.s,e),o=xa(Ls.l,ec.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new se;se.NAMES=x1;let V2=0;class Cr extends Io{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:V2++}),this.uuid=Ki(),this.name="",this.type="Material",this.blending=pr,this.side=Qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vd,this.blendDst=Gd,this.blendEquation=Eo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=wr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qo,this.stencilZFail=qo,this.stencilZPass=qo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pr&&(n.blending=this.blending),this.side!==Qs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Vd&&(n.blendSrc=this.blendSrc),this.blendDst!==Gd&&(n.blendDst=this.blendDst),this.blendEquation!==Eo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ve extends Cr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=t1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const gn=new k,nc=new Vt;class pi{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ah,this.updateRanges=[],this.gpuType=Zi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)nc.fromBufferAttribute(this,e),nc.applyMatrix3(t),this.setXY(e,nc.x,nc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),s=Xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),s=Xe(s,this.array),o=Xe(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ah&&(t.usage=this.usage),t}}class v1 extends pi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class w1 extends pi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class $e extends pi{constructor(t,e,n){super(new Float32Array(t),e,n)}}let G2=0;const vi=new Le,_d=new wn,nr=new k,di=new Lo,oa=new Lo,An=new k;class Ln extends Io{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G2++}),this.uuid=Ki(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(p1(t)?w1:v1)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ye().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vi.makeRotationFromQuaternion(t),this.applyMatrix4(vi),this}rotateX(t){return vi.makeRotationX(t),this.applyMatrix4(vi),this}rotateY(t){return vi.makeRotationY(t),this.applyMatrix4(vi),this}rotateZ(t){return vi.makeRotationZ(t),this.applyMatrix4(vi),this}translate(t,e,n){return vi.makeTranslation(t,e,n),this.applyMatrix4(vi),this}scale(t,e,n){return vi.makeScale(t,e,n),this.applyMatrix4(vi),this}lookAt(t){return _d.lookAt(t),_d.updateMatrix(),this.applyMatrix4(_d.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];e.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new $e(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Lo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];di.setFromBufferAttribute(o),this.morphTargetsRelative?(An.addVectors(this.boundingBox.min,di.min),this.boundingBox.expandByPoint(An),An.addVectors(this.boundingBox.max,di.max),this.boundingBox.expandByPoint(An)):(this.boundingBox.expandByPoint(di.min),this.boundingBox.expandByPoint(di.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ia);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if(di.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];oa.setFromBufferAttribute(a),this.morphTargetsRelative?(An.addVectors(di.min,oa.min),di.expandByPoint(An),An.addVectors(di.max,oa.max),di.expandByPoint(An)):(di.expandByPoint(oa.min),di.expandByPoint(oa.max))}di.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)An.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(An));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)An.fromBufferAttribute(a,l),c&&(nr.fromBufferAttribute(t,l),An.add(nr)),s=Math.max(s,n.distanceToSquared(An))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new pi(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let z=0;z<n.count;z++)a[z]=new k,c[z]=new k;const l=new k,d=new k,h=new k,u=new Vt,f=new Vt,x=new Vt,w=new k,p=new k;function m(z,V,_){l.fromBufferAttribute(n,z),d.fromBufferAttribute(n,V),h.fromBufferAttribute(n,_),u.fromBufferAttribute(o,z),f.fromBufferAttribute(o,V),x.fromBufferAttribute(o,_),d.sub(l),h.sub(l),f.sub(u),x.sub(u);const v=1/(f.x*x.y-x.x*f.y);isFinite(v)&&(w.copy(d).multiplyScalar(x.y).addScaledVector(h,-f.y).multiplyScalar(v),p.copy(h).multiplyScalar(f.x).addScaledVector(d,-x.x).multiplyScalar(v),a[z].add(w),a[V].add(w),a[_].add(w),c[z].add(p),c[V].add(p),c[_].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let z=0,V=M.length;z<V;++z){const _=M[z],v=_.start,U=_.count;for(let I=v,B=v+U;I<B;I+=3)m(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const S=new k,T=new k,N=new k,L=new k;function P(z){N.fromBufferAttribute(s,z),L.copy(N);const V=a[z];S.copy(V),S.sub(N.multiplyScalar(N.dot(V))).normalize(),T.crossVectors(L,V);const v=T.dot(c[z])<0?-1:1;r.setXYZW(z,S.x,S.y,S.z,v)}for(let z=0,V=M.length;z<V;++z){const _=M[z],v=_.start,U=_.count;for(let I=v,B=v+U;I<B;I+=3)P(t.getX(I+0)),P(t.getX(I+1)),P(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new pi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new k,o=new k,r=new k,a=new k,c=new k,l=new k,d=new k,h=new k;if(t)for(let u=0,f=t.count;u<f;u+=3){const x=t.getX(u+0),w=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,w),r.fromBufferAttribute(e,p),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,w),l.fromBufferAttribute(n,p),a.add(d),c.add(d),l.add(d),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(w,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)An.fromBufferAttribute(t,e),An.normalize(),t.setXYZ(e,An.x,An.y,An.z)}toNonIndexed(){function t(a,c){const l=a.array,d=a.itemSize,h=a.normalized,u=new l.constructor(c.length*d);let f=0,x=0;for(let w=0,p=c.length;w<p;w++){a.isInterleavedBufferAttribute?f=c[w]*a.data.stride+a.offset:f=c[w]*d;for(let m=0;m<d;m++)u[x++]=l[f++]}return new pi(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ln,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(t.data))}d.length>0&&(s[c]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(e))}const o=t.morphAttributes;for(const l in o){const d=[],h=o[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,d=r.length;l<d;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const zp=new Le,mo=new N2,ic=new Ia,kp=new k,sc=new k,oc=new k,rc=new k,xd=new k,ac=new k,Hp=new k,cc=new k;class g extends wn{constructor(t=new Ln,e=new ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){ac.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const d=a[c],h=o[c];d!==0&&(xd.fromBufferAttribute(h,t),r?ac.addScaledVector(xd,d):ac.addScaledVector(xd.sub(e),d))}e.add(ac)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ic.copy(n.boundingSphere),ic.applyMatrix4(o),mo.copy(t.ray).recast(t.near),!(ic.containsPoint(mo.origin)===!1&&(mo.intersectSphere(ic,kp)===null||mo.origin.distanceToSquared(kp)>(t.far-t.near)**2))&&(zp.copy(o).invert(),mo.copy(t.ray).applyMatrix4(zp),!(n.boundingBox!==null&&mo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mo)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,d=o.attributes.uv1,h=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let x=0,w=u.length;x<w;x++){const p=u[x],m=r[p.materialIndex],M=Math.max(p.start,f.start),S=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let T=M,N=S;T<N;T+=3){const L=a.getX(T),P=a.getX(T+1),z=a.getX(T+2);s=lc(this,m,t,n,l,d,h,L,P,z),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const x=Math.max(0,f.start),w=Math.min(a.count,f.start+f.count);for(let p=x,m=w;p<m;p+=3){const M=a.getX(p),S=a.getX(p+1),T=a.getX(p+2);s=lc(this,r,t,n,l,d,h,M,S,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let x=0,w=u.length;x<w;x++){const p=u[x],m=r[p.materialIndex],M=Math.max(p.start,f.start),S=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let T=M,N=S;T<N;T+=3){const L=T,P=T+1,z=T+2;s=lc(this,m,t,n,l,d,h,L,P,z),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const x=Math.max(0,f.start),w=Math.min(c.count,f.start+f.count);for(let p=x,m=w;p<m;p+=3){const M=p,S=p+1,T=p+2;s=lc(this,r,t,n,l,d,h,M,S,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function W2(i,t,e,n,s,o,r,a){let c;if(t.side===ti?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===Qs,a),c===null)return null;cc.copy(a),cc.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(cc);return l<e.near||l>e.far?null:{distance:l,point:cc.clone(),object:i}}function lc(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,sc),i.getVertexPosition(c,oc),i.getVertexPosition(l,rc);const d=W2(i,t,e,n,sc,oc,rc,Hp);if(d){const h=new k;Si.getBarycoord(Hp,sc,oc,rc,h),s&&(d.uv=Si.getInterpolatedAttribute(s,a,c,l,h,new Vt)),o&&(d.uv1=Si.getInterpolatedAttribute(o,a,c,l,h,new Vt)),r&&(d.normal=Si.getInterpolatedAttribute(r,a,c,l,h,new k),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new k,materialIndex:0};Si.getNormal(sc,oc,rc,u.normal),d.face=u,d.barycoord=h}return d}class O extends Ln{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],d=[],h=[];let u=0,f=0;x("z","y","x",-1,-1,n,e,t,r,o,0),x("z","y","x",1,-1,n,e,-t,r,o,1),x("x","z","y",1,1,t,n,e,s,r,2),x("x","z","y",1,-1,t,n,-e,s,r,3),x("x","y","z",1,-1,t,e,n,s,o,4),x("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new $e(l,3)),this.setAttribute("normal",new $e(d,3)),this.setAttribute("uv",new $e(h,2));function x(w,p,m,M,S,T,N,L,P,z,V){const _=T/P,v=N/z,U=T/2,I=N/2,B=L/2,q=P+1,G=z+1;let et=0,$=0;const rt=new k;for(let mt=0;mt<G;mt++){const xt=mt*v-I;for(let Ht=0;Ht<q;Ht++){const ne=Ht*_-U;rt[w]=ne*M,rt[p]=xt*S,rt[m]=B,l.push(rt.x,rt.y,rt.z),rt[w]=0,rt[p]=0,rt[m]=L>0?1:-1,d.push(rt.x,rt.y,rt.z),h.push(Ht/P),h.push(1-mt/z),et+=1}}for(let mt=0;mt<z;mt++)for(let xt=0;xt<P;xt++){const Ht=u+xt+q*mt,ne=u+xt+q*(mt+1),st=u+(xt+1)+q*(mt+1),vt=u+(xt+1)+q*mt;c.push(Ht,ne,vt),c.push(ne,st,vt),$+=6}a.addGroup(f,$,V),f+=$,u+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new O(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Tr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Jn(i){const t={};for(let e=0;e<i.length;e++){const n=Tr(i[e]);for(const s in n)t[s]=n[s]}return t}function X2(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function y1(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ve.workingColorSpace}const M1={clone:Tr,merge:Jn};var q2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Y2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ji extends Cr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=q2,this.fragmentShader=Y2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Tr(t.uniforms),this.uniformsGroups=X2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class S1 extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=gs}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ds=new k,Vp=new Vt,Gp=new Vt;class jn extends S1{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Er*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(_a*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Er*2*Math.atan(Math.tan(_a*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ds.x,Ds.y).multiplyScalar(-t/Ds.z)}getViewSize(t,e){return this.getViewBounds(t,Vp,Gp),e.subVectors(Gp,Vp)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(_a*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ir=-90,sr=1;class $2 extends wn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new jn(ir,sr,t,e);s.layers=this.layers,this.add(s);const o=new jn(ir,sr,t,e);o.layers=this.layers,this.add(o);const r=new jn(ir,sr,t,e);r.layers=this.layers,this.add(r);const a=new jn(ir,sr,t,e);a.layers=this.layers,this.add(a);const c=new jn(ir,sr,t,e);c.layers=this.layers,this.add(c);const l=new jn(ir,sr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===gs)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Wc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const w=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=w,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class b1 extends Fn{constructor(t,e,n,s,o,r,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:yr,super(t,e,n,s,o,r,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Z2 extends to{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new b1(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ni}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new O(5,5,5),o=new ji({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ti,blending:Zs});o.uniforms.tEquirect.value=e;const r=new g(s,o),a=e.minFilter;return e.minFilter===Ao&&(e.minFilter=Ni),new $2(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const vd=new k,K2=new k,J2=new ye;class qs{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=vd.subVectors(n,e).cross(K2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(vd),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||J2.getNormalMatrix(t),s=this.coplanarPoint(vd).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const go=new Ia,dc=new k;class Xh{constructor(t=new qs,e=new qs,n=new qs,s=new qs,o=new qs,r=new qs){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=gs){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],d=s[5],h=s[6],u=s[7],f=s[8],x=s[9],w=s[10],p=s[11],m=s[12],M=s[13],S=s[14],T=s[15];if(n[0].setComponents(c-o,u-l,p-f,T-m).normalize(),n[1].setComponents(c+o,u+l,p+f,T+m).normalize(),n[2].setComponents(c+r,u+d,p+x,T+M).normalize(),n[3].setComponents(c-r,u-d,p-x,T-M).normalize(),n[4].setComponents(c-a,u-h,p-w,T-S).normalize(),e===gs)n[5].setComponents(c+a,u+h,p+w,T+S).normalize();else if(e===Wc)n[5].setComponents(a,h,w,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),go.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),go.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(go)}intersectsSprite(t){return go.center.set(0,0,0),go.radius=.7071067811865476,go.applyMatrix4(t.matrixWorld),this.intersectsSphere(go)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(dc.x=s.normal.x>0?t.max.x:t.min.x,dc.y=s.normal.y>0?t.max.y:t.min.y,dc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(dc)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function E1(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function j2(i){const t=new WeakMap;function e(a,c){const l=a.array,d=a.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const d=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,d);else{h.sort((f,x)=>f.start-x.start);let u=0;for(let f=1;f<h.length;f++){const x=h[u],w=h[f];w.start<=x.start+x.count+1?x.count=Math.max(x.count,w.start+w.count-x.start):(++u,h[u]=w)}h.length=u+1;for(let f=0,x=h.length;f<x;f++){const w=h[f];i.bufferSubData(l,w.start*d.BYTES_PER_ELEMENT,d,w.start,w.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class Te extends Ln{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,h=t/a,u=e/c,f=[],x=[],w=[],p=[];for(let m=0;m<d;m++){const M=m*u-r;for(let S=0;S<l;S++){const T=S*h-o;x.push(T,-M,0),w.push(0,0,1),p.push(S/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const S=M+l*m,T=M+l*(m+1),N=M+1+l*(m+1),L=M+1+l*m;f.push(S,T,L),f.push(T,N,L)}this.setIndex(f),this.setAttribute("position",new $e(x,3)),this.setAttribute("normal",new $e(w,3)),this.setAttribute("uv",new $e(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.width,t.height,t.widthSegments,t.heightSegments)}}var Q2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,t_=`#ifdef USE_ALPHAHASH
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
#endif`,e_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,n_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,i_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,s_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,o_=`#ifdef USE_AOMAP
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
#endif`,r_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,a_=`#ifdef USE_BATCHING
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
#endif`,c_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,l_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,d_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,h_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,u_=`#ifdef USE_IRIDESCENCE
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
#endif`,f_=`#ifdef USE_BUMPMAP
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
#endif`,p_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,m_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,g_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,__=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,x_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,v_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,w_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,y_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,M_=`#define PI 3.141592653589793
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
} // validated`,S_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,b_=`vec3 transformedNormal = objectNormal;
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
#endif`,E_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C_="gl_FragColor = linearToOutputTexel( gl_FragColor );",P_=`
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
}`,I_=`#ifdef USE_ENVMAP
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
#endif`,L_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,D_=`#ifdef USE_ENVMAP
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
#endif`,U_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N_=`#ifdef USE_ENVMAP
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
#endif`,F_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k_=`#ifdef USE_GRADIENTMAP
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
}`,H_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,V_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,G_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W_=`uniform bool receiveShadow;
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
#endif`,X_=`#ifdef USE_ENVMAP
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
#endif`,q_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,K_=`PhysicalMaterial material;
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
#endif`,J_=`struct PhysicalMaterial {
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
}`,j_=`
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
#endif`,Q_=`#if defined( RE_IndirectDiffuse )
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
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ex=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ix=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ox=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ax=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cx=`#if defined( USE_POINTS_UV )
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
#endif`,lx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,dx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ux=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,fx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,px=`#ifdef USE_MORPHTARGETS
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
#endif`,mx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_x=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yx=`#ifdef USE_NORMALMAP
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
#endif`,Mx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ex=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Tx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ix=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Nx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ox=`float getShadowMask() {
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
}`,Bx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zx=`#ifdef USE_SKINNING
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
#endif`,kx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hx=`#ifdef USE_SKINNING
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
#endif`,Vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,Yx=`#ifdef USE_TRANSMISSION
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qx=`uniform sampler2D t2D;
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
}`,tv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ev=`#ifdef ENVMAP_TYPE_CUBE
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
}`,nv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,iv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sv=`#include <common>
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
}`,ov=`#if DEPTH_PACKING == 3200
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
}`,rv=`#define DISTANCE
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
}`,av=`#define DISTANCE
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dv=`uniform float scale;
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
}`,hv=`uniform vec3 diffuse;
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
}`,uv=`#include <common>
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
}`,fv=`uniform vec3 diffuse;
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
}`,pv=`#define LAMBERT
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
}`,mv=`#define LAMBERT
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
}`,gv=`#define MATCAP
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
}`,_v=`#define MATCAP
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
}`,xv=`#define NORMAL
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
}`,vv=`#define NORMAL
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
}`,wv=`#define PHONG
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
}`,yv=`#define PHONG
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
}`,Mv=`#define STANDARD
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
}`,Sv=`#define STANDARD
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
}`,bv=`#define TOON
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
}`,Ev=`#define TOON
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
}`,Tv=`uniform float size;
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
}`,Av=`uniform vec3 diffuse;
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
}`,Rv=`#include <common>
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
}`,Cv=`uniform vec3 color;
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
}`,Pv=`uniform float rotation;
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
}`,Iv=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:Q2,alphahash_pars_fragment:t_,alphamap_fragment:e_,alphamap_pars_fragment:n_,alphatest_fragment:i_,alphatest_pars_fragment:s_,aomap_fragment:o_,aomap_pars_fragment:r_,batching_pars_vertex:a_,batching_vertex:c_,begin_vertex:l_,beginnormal_vertex:d_,bsdfs:h_,iridescence_fragment:u_,bumpmap_pars_fragment:f_,clipping_planes_fragment:p_,clipping_planes_pars_fragment:m_,clipping_planes_pars_vertex:g_,clipping_planes_vertex:__,color_fragment:x_,color_pars_fragment:v_,color_pars_vertex:w_,color_vertex:y_,common:M_,cube_uv_reflection_fragment:S_,defaultnormal_vertex:b_,displacementmap_pars_vertex:E_,displacementmap_vertex:T_,emissivemap_fragment:A_,emissivemap_pars_fragment:R_,colorspace_fragment:C_,colorspace_pars_fragment:P_,envmap_fragment:I_,envmap_common_pars_fragment:L_,envmap_pars_fragment:D_,envmap_pars_vertex:U_,envmap_physical_pars_fragment:X_,envmap_vertex:N_,fog_vertex:F_,fog_pars_vertex:O_,fog_fragment:B_,fog_pars_fragment:z_,gradientmap_pars_fragment:k_,lightmap_pars_fragment:H_,lights_lambert_fragment:V_,lights_lambert_pars_fragment:G_,lights_pars_begin:W_,lights_toon_fragment:q_,lights_toon_pars_fragment:Y_,lights_phong_fragment:$_,lights_phong_pars_fragment:Z_,lights_physical_fragment:K_,lights_physical_pars_fragment:J_,lights_fragment_begin:j_,lights_fragment_maps:Q_,lights_fragment_end:tx,logdepthbuf_fragment:ex,logdepthbuf_pars_fragment:nx,logdepthbuf_pars_vertex:ix,logdepthbuf_vertex:sx,map_fragment:ox,map_pars_fragment:rx,map_particle_fragment:ax,map_particle_pars_fragment:cx,metalnessmap_fragment:lx,metalnessmap_pars_fragment:dx,morphinstance_vertex:hx,morphcolor_vertex:ux,morphnormal_vertex:fx,morphtarget_pars_vertex:px,morphtarget_vertex:mx,normal_fragment_begin:gx,normal_fragment_maps:_x,normal_pars_fragment:xx,normal_pars_vertex:vx,normal_vertex:wx,normalmap_pars_fragment:yx,clearcoat_normal_fragment_begin:Mx,clearcoat_normal_fragment_maps:Sx,clearcoat_pars_fragment:bx,iridescence_pars_fragment:Ex,opaque_fragment:Tx,packing:Ax,premultiplied_alpha_fragment:Rx,project_vertex:Cx,dithering_fragment:Px,dithering_pars_fragment:Ix,roughnessmap_fragment:Lx,roughnessmap_pars_fragment:Dx,shadowmap_pars_fragment:Ux,shadowmap_pars_vertex:Nx,shadowmap_vertex:Fx,shadowmask_pars_fragment:Ox,skinbase_vertex:Bx,skinning_pars_vertex:zx,skinning_vertex:kx,skinnormal_vertex:Hx,specularmap_fragment:Vx,specularmap_pars_fragment:Gx,tonemapping_fragment:Wx,tonemapping_pars_fragment:Xx,transmission_fragment:qx,transmission_pars_fragment:Yx,uv_pars_fragment:$x,uv_pars_vertex:Zx,uv_vertex:Kx,worldpos_vertex:Jx,background_vert:jx,background_frag:Qx,backgroundCube_vert:tv,backgroundCube_frag:ev,cube_vert:nv,cube_frag:iv,depth_vert:sv,depth_frag:ov,distanceRGBA_vert:rv,distanceRGBA_frag:av,equirect_vert:cv,equirect_frag:lv,linedashed_vert:dv,linedashed_frag:hv,meshbasic_vert:uv,meshbasic_frag:fv,meshlambert_vert:pv,meshlambert_frag:mv,meshmatcap_vert:gv,meshmatcap_frag:_v,meshnormal_vert:xv,meshnormal_frag:vv,meshphong_vert:wv,meshphong_frag:yv,meshphysical_vert:Mv,meshphysical_frag:Sv,meshtoon_vert:bv,meshtoon_frag:Ev,points_vert:Tv,points_frag:Av,shadow_vert:Rv,shadow_frag:Cv,sprite_vert:Pv,sprite_frag:Iv},Ot={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},qi={basic:{uniforms:Jn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:Jn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new se(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:Jn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:Jn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:Jn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new se(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:Jn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:Jn([Ot.points,Ot.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:Jn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:Jn([Ot.common,Ot.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:Jn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:Jn([Ot.sprite,Ot.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distanceRGBA:{uniforms:Jn([Ot.common,Ot.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distanceRGBA_vert,fragmentShader:we.distanceRGBA_frag},shadow:{uniforms:Jn([Ot.lights,Ot.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};qi.physical={uniforms:Jn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};const hc={r:0,b:0,g:0},_o=new Ji,Lv=new Le;function Dv(i,t,e,n,s,o,r){const a=new se(0);let c=o===!0?0:1,l,d,h=null,u=0,f=null;function x(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?e:t).get(S)),S}function w(M){let S=!1;const T=x(M);T===null?m(a,c):T&&T.isColor&&(m(T,1),S=!0);const N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,r):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,S){const T=x(S);T&&(T.isCubeTexture||T.mapping===jc)?(d===void 0&&(d=new g(new O(1,1,1),new ji({name:"BackgroundCubeMaterial",uniforms:Tr(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(N,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),_o.copy(S.backgroundRotation),_o.x*=-1,_o.y*=-1,_o.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(_o.y*=-1,_o.z*=-1),d.material.uniforms.envMap.value=T,d.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Lv.makeRotationFromEuler(_o)),d.material.toneMapped=Ve.getTransfer(T.colorSpace)!==on,(h!==T||u!==T.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=T,u=T.version,f=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new g(new Te(2,2),new ji({name:"BackgroundMaterial",uniforms:Tr(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Qs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ve.getTransfer(T.colorSpace)!==on,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||u!==T.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,u=T.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,S){M.getRGB(hc,y1(i)),n.buffers.color.setClear(hc.r,hc.g,hc.b,S,r)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),c=S,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:w,addToRenderList:p}}function Uv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let o=s,r=!1;function a(_,v,U,I,B){let q=!1;const G=h(I,U,v);o!==G&&(o=G,l(o.object)),q=f(_,I,U,B),q&&x(_,I,U,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,T(_,v,U,I),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function h(_,v,U){const I=U.wireframe===!0;let B=n[_.id];B===void 0&&(B={},n[_.id]=B);let q=B[v.id];q===void 0&&(q={},B[v.id]=q);let G=q[I];return G===void 0&&(G=u(c()),q[I]=G),G}function u(_){const v=[],U=[],I=[];for(let B=0;B<e;B++)v[B]=0,U[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:v,enabledAttributes:U,attributeDivisors:I,object:_,attributes:{},index:null}}function f(_,v,U,I){const B=o.attributes,q=v.attributes;let G=0;const et=U.getAttributes();for(const $ in et)if(et[$].location>=0){const mt=B[$];let xt=q[$];if(xt===void 0&&($==="instanceMatrix"&&_.instanceMatrix&&(xt=_.instanceMatrix),$==="instanceColor"&&_.instanceColor&&(xt=_.instanceColor)),mt===void 0||mt.attribute!==xt||xt&&mt.data!==xt.data)return!0;G++}return o.attributesNum!==G||o.index!==I}function x(_,v,U,I){const B={},q=v.attributes;let G=0;const et=U.getAttributes();for(const $ in et)if(et[$].location>=0){let mt=q[$];mt===void 0&&($==="instanceMatrix"&&_.instanceMatrix&&(mt=_.instanceMatrix),$==="instanceColor"&&_.instanceColor&&(mt=_.instanceColor));const xt={};xt.attribute=mt,mt&&mt.data&&(xt.data=mt.data),B[$]=xt,G++}o.attributes=B,o.attributesNum=G,o.index=I}function w(){const _=o.newAttributes;for(let v=0,U=_.length;v<U;v++)_[v]=0}function p(_){m(_,0)}function m(_,v){const U=o.newAttributes,I=o.enabledAttributes,B=o.attributeDivisors;U[_]=1,I[_]===0&&(i.enableVertexAttribArray(_),I[_]=1),B[_]!==v&&(i.vertexAttribDivisor(_,v),B[_]=v)}function M(){const _=o.newAttributes,v=o.enabledAttributes;for(let U=0,I=v.length;U<I;U++)v[U]!==_[U]&&(i.disableVertexAttribArray(U),v[U]=0)}function S(_,v,U,I,B,q,G){G===!0?i.vertexAttribIPointer(_,v,U,B,q):i.vertexAttribPointer(_,v,U,I,B,q)}function T(_,v,U,I){w();const B=I.attributes,q=U.getAttributes(),G=v.defaultAttributeValues;for(const et in q){const $=q[et];if($.location>=0){let rt=B[et];if(rt===void 0&&(et==="instanceMatrix"&&_.instanceMatrix&&(rt=_.instanceMatrix),et==="instanceColor"&&_.instanceColor&&(rt=_.instanceColor)),rt!==void 0){const mt=rt.normalized,xt=rt.itemSize,Ht=t.get(rt);if(Ht===void 0)continue;const ne=Ht.buffer,st=Ht.type,vt=Ht.bytesPerElement,Pt=st===i.INT||st===i.UNSIGNED_INT||rt.gpuType===Nh;if(rt.isInterleavedBufferAttribute){const Ut=rt.data,oe=Ut.stride,jt=rt.offset;if(Ut.isInstancedInterleavedBuffer){for(let Ct=0;Ct<$.locationSize;Ct++)m($.location+Ct,Ut.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let Ct=0;Ct<$.locationSize;Ct++)p($.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Ct=0;Ct<$.locationSize;Ct++)S($.location+Ct,xt/$.locationSize,st,mt,oe*vt,(jt+xt/$.locationSize*Ct)*vt,Pt)}else{if(rt.isInstancedBufferAttribute){for(let Ut=0;Ut<$.locationSize;Ut++)m($.location+Ut,rt.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ut=0;Ut<$.locationSize;Ut++)p($.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Ut=0;Ut<$.locationSize;Ut++)S($.location+Ut,xt/$.locationSize,st,mt,xt*vt,xt/$.locationSize*Ut*vt,Pt)}}else if(G!==void 0){const mt=G[et];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv($.location,mt);break;case 3:i.vertexAttrib3fv($.location,mt);break;case 4:i.vertexAttrib4fv($.location,mt);break;default:i.vertexAttrib1fv($.location,mt)}}}}M()}function N(){z();for(const _ in n){const v=n[_];for(const U in v){const I=v[U];for(const B in I)d(I[B].object),delete I[B];delete v[U]}delete n[_]}}function L(_){if(n[_.id]===void 0)return;const v=n[_.id];for(const U in v){const I=v[U];for(const B in I)d(I[B].object),delete I[B];delete v[U]}delete n[_.id]}function P(_){for(const v in n){const U=n[v];if(U[_.id]===void 0)continue;const I=U[_.id];for(const B in I)d(I[B].object),delete I[B];delete U[_.id]}}function z(){V(),r=!0,o!==s&&(o=s,l(o.object))}function V(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:V,dispose:N,releaseStatesOfGeometry:L,releaseStatesOfProgram:P,initAttributes:w,enableAttribute:p,disableUnusedAttributes:M}}function Nv(i,t,e){let n;function s(l){n=l}function o(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function r(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),e.update(d,n,h))}function a(l,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let f=0;for(let x=0;x<h;x++)f+=d[x];e.update(f,n,1)}function c(l,d,h,u){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)r(l[x],d[x],u[x]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let x=0;for(let w=0;w<h;w++)x+=d[w];for(let w=0;w<u.length;w++)e.update(x,n,u[w])}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Fv(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(P){return!(P!==Oi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const z=P===Rr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==ys&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Zi&&!z)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){const P=t.get("EXT_clip_control");P.clipControlEXT(P.LOWER_LEFT_EXT,P.ZERO_TO_ONE_EXT)}const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=x>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:w,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:T,vertexTextures:N,maxSamples:L}}function Ov(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new qs,a=new ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const x=h.clippingPlanes,w=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||x===null||x.length===0||o&&!p)o?d(null):l();else{const M=o?0:n,S=M*4;let T=m.clippingState||null;c.value=T,T=d(x,u,S,f);for(let N=0;N!==S;++N)T[N]=e[N];m.clippingState=T,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,f,x){const w=h!==null?h.length:0;let p=null;if(w!==0){if(p=c.value,x!==!0||p===null){const m=f+w*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,T=f;S!==w;++S,T+=4)r.copy(h[S]).applyMatrix4(M,a),r.normal.toArray(p,T),p[T+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,p}}function Bv(i){let t=new WeakMap;function e(r,a){return a===Jd?r.mapping=yr:a===jd&&(r.mapping=Mr),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Jd||a===jd)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Z2(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class T1 extends S1{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const fr=4,Wp=[.125,.215,.35,.446,.526,.582],To=20,wd=new T1,Xp=new se;let yd=null,Md=0,Sd=0,bd=!1;const So=(1+Math.sqrt(5))/2,or=1/So,qp=[new k(-So,or,0),new k(So,or,0),new k(-or,0,So),new k(or,0,So),new k(0,So,-or),new k(0,So,or),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class Yp{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){yd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yd,Md,Sd),this._renderer.xr.enabled=bd,t.scissorTest=!1,uc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===yr||t.mapping===Mr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yd=this._renderer.getRenderTarget(),Md=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),bd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ni,minFilter:Ni,generateMipmaps:!1,type:Rr,format:Oi,colorSpace:no,depthBuffer:!1},s=$p(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$p(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zv(o)),this._blurMaterial=kv(o,t,e)}return s}_compileMaterial(t){const e=new g(this._lodPlanes[0],t);this._renderer.compile(e,wd)}_sceneToCubeUV(t,e,n,s){const a=new jn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Xp),d.toneMapping=Ks,d.autoClear=!1;const f=new ve({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1}),x=new g(new O,f);let w=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,w=!0):(f.color.copy(Xp),w=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):M===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const S=this._cubeSize;uc(s,M*S,m>2?S:0,S,S),d.setRenderTarget(s),w&&d.render(x,a),d.render(t,a)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===yr||t.mapping===Mr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zp());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new g(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;uc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,wd)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=qp[(s-o-1)%qp.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new g(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,x=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*To-1),w=o/x,p=isFinite(o)?1+Math.floor(d*w):To;p>To&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${To}`);const m=[];let M=0;for(let P=0;P<To;++P){const z=P/w,V=Math.exp(-z*z/2);m.push(V),P===0?M+=V:P<p&&(M+=2*V)}for(let P=0;P<m.length;P++)m[P]=m[P]/M;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:S}=this;u.dTheta.value=x,u.mipInt.value=S-n;const T=this._sizeLods[s],N=3*T*(s>S-fr?s-S+fr:0),L=4*(this._cubeSize-T);uc(e,N,L,3*T,2*T),c.setRenderTarget(e),c.render(h,wd)}}function zv(i){const t=[],e=[],n=[];let s=i;const o=i-fr+1+Wp.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-fr?c=Wp[r-i+fr-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,x=6,w=3,p=2,m=1,M=new Float32Array(w*x*f),S=new Float32Array(p*x*f),T=new Float32Array(m*x*f);for(let L=0;L<f;L++){const P=L%3*2/3-1,z=L>2?0:-1,V=[P,z,0,P+2/3,z,0,P+2/3,z+1,0,P,z,0,P+2/3,z+1,0,P,z+1,0];M.set(V,w*x*L),S.set(u,p*x*L);const _=[L,L,L,L,L,L];T.set(_,m*x*L)}const N=new Ln;N.setAttribute("position",new pi(M,w)),N.setAttribute("uv",new pi(S,p)),N.setAttribute("faceIndex",new pi(T,m)),t.push(N),s>fr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $p(i,t,e){const n=new to(i,t,e);return n.texture.mapping=jc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function uc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function kv(i,t,e){const n=new Float32Array(To),s=new k(0,1,0);return new ji({name:"SphericalGaussianBlur",defines:{n:To,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:qh(),fragmentShader:`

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
		`,blending:Zs,depthTest:!1,depthWrite:!1})}function Zp(){return new ji({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:qh(),fragmentShader:`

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
		`,blending:Zs,depthTest:!1,depthWrite:!1})}function Kp(){return new ji({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:qh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Zs,depthTest:!1,depthWrite:!1})}function qh(){return`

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
	`}function Hv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Jd||c===jd,d=c===yr||c===Mr;if(l||d){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Yp(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new Yp(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Vv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Lc("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Gv(i,t,e,n){const s={},o=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const x in u.attributes)t.remove(u.attributes[x]);for(const x in u.morphAttributes){const w=u.morphAttributes[x];for(let p=0,m=w.length;p<m;p++)t.remove(w[p])}u.removeEventListener("dispose",r),delete s[u.id];const f=o.get(u);f&&(t.remove(f),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function c(h){const u=h.attributes;for(const x in u)t.update(u[x],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const x in f){const w=f[x];for(let p=0,m=w.length;p<m;p++)t.update(w[p],i.ARRAY_BUFFER)}}function l(h){const u=[],f=h.index,x=h.attributes.position;let w=0;if(f!==null){const M=f.array;w=f.version;for(let S=0,T=M.length;S<T;S+=3){const N=M[S+0],L=M[S+1],P=M[S+2];u.push(N,L,L,P,P,N)}}else if(x!==void 0){const M=x.array;w=x.version;for(let S=0,T=M.length/3-1;S<T;S+=3){const N=S+0,L=S+1,P=S+2;u.push(N,L,L,P,P,N)}}else return;const p=new(p1(u)?w1:v1)(u,1);p.version=w;const m=o.get(h);m&&t.remove(m),o.set(h,p)}function d(h){const u=o.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return o.get(h)}return{get:a,update:c,getWireframeAttribute:d}}function Wv(i,t,e){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function c(u,f){i.drawElements(n,f,o,u*r),e.update(f,n,1)}function l(u,f,x){x!==0&&(i.drawElementsInstanced(n,f,o,u*r,x),e.update(f,n,x))}function d(u,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,u,0,x);let p=0;for(let m=0;m<x;m++)p+=f[m];e.update(p,n,1)}function h(u,f,x,w){if(x===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)l(u[m]/r,f[m],w[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,u,0,w,0,x);let m=0;for(let M=0;M<x;M++)m+=f[M];for(let M=0;M<w.length;M++)e.update(m,n,w[M])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Xv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function qv(i,t,e){const n=new WeakMap,s=new We;function o(r,a,c){const l=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let V=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",V)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let S=0;f===!0&&(S=1),x===!0&&(S=2),w===!0&&(S=3);let T=a.attributes.position.count*S,N=1;T>t.maxTextureSize&&(N=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const L=new Float32Array(T*N*4*h),P=new g1(L,T,N,h);P.type=Zi,P.needsUpdate=!0;const z=S*4;for(let _=0;_<h;_++){const v=p[_],U=m[_],I=M[_],B=T*N*4*_;for(let q=0;q<v.count;q++){const G=q*z;f===!0&&(s.fromBufferAttribute(v,q),L[B+G+0]=s.x,L[B+G+1]=s.y,L[B+G+2]=s.z,L[B+G+3]=0),x===!0&&(s.fromBufferAttribute(U,q),L[B+G+4]=s.x,L[B+G+5]=s.y,L[B+G+6]=s.z,L[B+G+7]=0),w===!0&&(s.fromBufferAttribute(I,q),L[B+G+8]=s.x,L[B+G+9]=s.y,L[B+G+10]=s.z,L[B+G+11]=I.itemSize===4?s.w:1)}}u={count:h,texture:P,size:new Vt(T,N)},n.set(a,u),a.addEventListener("dispose",V)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let f=0;for(let w=0;w<l.length;w++)f+=l[w];const x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function Yv(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,d=c.geometry,h=t.get(c,d);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class A1 extends Fn{constructor(t,e,n,s,o,r,a,c,l,d=mr){if(d!==mr&&d!==br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===mr&&(n=Co),n===void 0&&d===br&&(n=Sr),super(null,s,o,r,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ri,this.minFilter=c!==void 0?c:ri,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const R1=new Fn,Jp=new A1(1,1),C1=new g1,P1=new D2,I1=new b1,jp=[],Qp=[],tm=new Float32Array(16),em=new Float32Array(9),nm=new Float32Array(4);function Pr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=jp[s];if(o===void 0&&(o=new Float32Array(s),jp[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function tl(i,t){let e=Qp[t];e===void 0&&(e=new Int32Array(t),Qp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $v(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2fv(this.addr,t),bn(e,t)}}function Kv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Sn(e,t))return;i.uniform3fv(this.addr,t),bn(e,t)}}function Jv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4fv(this.addr,t),bn(e,t)}}function jv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;nm.set(n),i.uniformMatrix2fv(this.addr,!1,nm),bn(e,n)}}function Qv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;em.set(n),i.uniformMatrix3fv(this.addr,!1,em),bn(e,n)}}function tw(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),bn(e,t)}else{if(Sn(e,n))return;tm.set(n),i.uniformMatrix4fv(this.addr,!1,tm),bn(e,n)}}function ew(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function nw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2iv(this.addr,t),bn(e,t)}}function iw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3iv(this.addr,t),bn(e,t)}}function sw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4iv(this.addr,t),bn(e,t)}}function ow(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function rw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Sn(e,t))return;i.uniform2uiv(this.addr,t),bn(e,t)}}function aw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Sn(e,t))return;i.uniform3uiv(this.addr,t),bn(e,t)}}function cw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Sn(e,t))return;i.uniform4uiv(this.addr,t),bn(e,t)}}function lw(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Jp.compareFunction=f1,o=Jp):o=R1,e.setTexture2D(t||o,s)}function dw(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||P1,s)}function hw(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||I1,s)}function uw(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||C1,s)}function fw(i){switch(i){case 5126:return $v;case 35664:return Zv;case 35665:return Kv;case 35666:return Jv;case 35674:return jv;case 35675:return Qv;case 35676:return tw;case 5124:case 35670:return ew;case 35667:case 35671:return nw;case 35668:case 35672:return iw;case 35669:case 35673:return sw;case 5125:return ow;case 36294:return rw;case 36295:return aw;case 36296:return cw;case 35678:case 36198:case 36298:case 36306:case 35682:return lw;case 35679:case 36299:case 36307:return dw;case 35680:case 36300:case 36308:case 36293:return hw;case 36289:case 36303:case 36311:case 36292:return uw}}function pw(i,t){i.uniform1fv(this.addr,t)}function mw(i,t){const e=Pr(t,this.size,2);i.uniform2fv(this.addr,e)}function gw(i,t){const e=Pr(t,this.size,3);i.uniform3fv(this.addr,e)}function _w(i,t){const e=Pr(t,this.size,4);i.uniform4fv(this.addr,e)}function xw(i,t){const e=Pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function vw(i,t){const e=Pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ww(i,t){const e=Pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function yw(i,t){i.uniform1iv(this.addr,t)}function Mw(i,t){i.uniform2iv(this.addr,t)}function Sw(i,t){i.uniform3iv(this.addr,t)}function bw(i,t){i.uniform4iv(this.addr,t)}function Ew(i,t){i.uniform1uiv(this.addr,t)}function Tw(i,t){i.uniform2uiv(this.addr,t)}function Aw(i,t){i.uniform3uiv(this.addr,t)}function Rw(i,t){i.uniform4uiv(this.addr,t)}function Cw(i,t,e){const n=this.cache,s=t.length,o=tl(e,s);Sn(n,o)||(i.uniform1iv(this.addr,o),bn(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||R1,o[r])}function Pw(i,t,e){const n=this.cache,s=t.length,o=tl(e,s);Sn(n,o)||(i.uniform1iv(this.addr,o),bn(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||P1,o[r])}function Iw(i,t,e){const n=this.cache,s=t.length,o=tl(e,s);Sn(n,o)||(i.uniform1iv(this.addr,o),bn(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||I1,o[r])}function Lw(i,t,e){const n=this.cache,s=t.length,o=tl(e,s);Sn(n,o)||(i.uniform1iv(this.addr,o),bn(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||C1,o[r])}function Dw(i){switch(i){case 5126:return pw;case 35664:return mw;case 35665:return gw;case 35666:return _w;case 35674:return xw;case 35675:return vw;case 35676:return ww;case 5124:case 35670:return yw;case 35667:case 35671:return Mw;case 35668:case 35672:return Sw;case 35669:case 35673:return bw;case 5125:return Ew;case 36294:return Tw;case 36295:return Aw;case 36296:return Rw;case 35678:case 36198:case 36298:case 36306:case 35682:return Cw;case 35679:case 36299:case 36307:return Pw;case 35680:case 36300:case 36308:case 36293:return Iw;case 36289:case 36303:case 36311:case 36292:return Lw}}class Uw{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fw(e.type)}}class Nw{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Dw(e.type)}}class Fw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Ed=/(\w+)(\])?(\[|\.)?/g;function im(i,t){i.seq.push(t),i.map[t.id]=t}function Ow(i,t,e){const n=i.name,s=n.length;for(Ed.lastIndex=0;;){const o=Ed.exec(n),r=Ed.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){im(e,l===void 0?new Uw(a,i,t):new Nw(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new Fw(a),im(e,h)),e=h}}}class Dc{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Ow(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function sm(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Bw=37297;let zw=0;function kw(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}function Hw(i){const t=Ve.getPrimaries(Ve.workingColorSpace),e=Ve.getPrimaries(i);let n;switch(t===e?n="":t===Gc&&e===Vc?n="LinearDisplayP3ToLinearSRGB":t===Vc&&e===Gc&&(n="LinearSRGBToLinearDisplayP3"),i){case no:case Qc:return[n,"LinearTransferOETF"];case xe:case Gh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function om(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+kw(i.getShaderSource(t),r)}else return s}function Vw(i,t){const e=Hw(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Gw(i,t){let e;switch(t){case Hg:e="Linear";break;case Vg:e="Reinhard";break;case Gg:e="Cineon";break;case e1:e="ACESFilmic";break;case Xg:e="AgX";break;case qg:e="Neutral";break;case Wg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const fc=new k;function Ww(){Ve.getLuminanceCoefficients(fc);const i=fc.x.toFixed(4),t=fc.y.toFixed(4),e=fc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function qw(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Yw(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function ma(i){return i!==""}function rm(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function am(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const $w=/^[ \t]*#include +<([\w\d./]+)>/gm;function Rh(i){return i.replace($w,Kw)}const Zw=new Map;function Kw(i,t){let e=we[t];if(e===void 0){const n=Zw.get(t);if(n!==void 0)e=we[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Rh(e)}const Jw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cm(i){return i.replace(Jw,jw)}function jw(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function lm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Qw(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===jm?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qm?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ms&&(t="SHADOWMAP_TYPE_VSM"),t}function ty(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case yr:case Mr:t="ENVMAP_TYPE_CUBE";break;case jc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ey(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Mr:t="ENVMAP_MODE_REFRACTION";break}return t}function ny(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case t1:t="ENVMAP_BLENDING_MULTIPLY";break;case zg:t="ENVMAP_BLENDING_MIX";break;case kg:t="ENVMAP_BLENDING_ADD";break}return t}function iy(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function sy(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Qw(e),l=ty(e),d=ey(e),h=ny(e),u=iy(e),f=Xw(e),x=qw(o),w=s.createProgram();let p,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ma).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ma).join(`
`),m.length>0&&(m+=`
`)):(p=[lm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),m=[lm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ks?"#define TONE_MAPPING":"",e.toneMapping!==Ks?we.tonemapping_pars_fragment:"",e.toneMapping!==Ks?Gw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,Vw("linearToOutputTexel",e.outputColorSpace),Ww(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ma).join(`
`)),r=Rh(r),r=rm(r,e),r=am(r,e),a=Rh(a),a=rm(a,e),a=am(a,e),r=cm(r),a=cm(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Ep?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ep?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=M+p+r,T=M+m+a,N=sm(s,s.VERTEX_SHADER,S),L=sm(s,s.FRAGMENT_SHADER,T);s.attachShader(w,N),s.attachShader(w,L),e.index0AttributeName!==void 0?s.bindAttribLocation(w,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function P(v){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(w).trim(),I=s.getShaderInfoLog(N).trim(),B=s.getShaderInfoLog(L).trim();let q=!0,G=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,w,N,L);else{const et=om(s,N,"vertex"),$=om(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+v.name+`
Material Type: `+v.type+`

Program Info Log: `+U+`
`+et+`
`+$)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(I===""||B==="")&&(G=!1);G&&(v.diagnostics={runnable:q,programLog:U,vertexShader:{log:I,prefix:p},fragmentShader:{log:B,prefix:m}})}s.deleteShader(N),s.deleteShader(L),z=new Dc(s,w),V=Yw(s,w)}let z;this.getUniforms=function(){return z===void 0&&P(this),z};let V;this.getAttributes=function(){return V===void 0&&P(this),V};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(w,Bw)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zw++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=N,this.fragmentShader=L,this}let oy=0;class ry{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ay(t),e.set(t,n)),n}}class ay{constructor(t){this.id=oy++,this.code=t,this.usedTimes=0}}function cy(i,t,e,n,s,o,r){const a=new _1,c=new ry,l=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.reverseDepthBuffer,f=s.vertexTextures;let x=s.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,v,U,I,B){const q=I.fog,G=B.geometry,et=_.isMeshStandardMaterial?I.environment:null,$=(_.isMeshStandardMaterial?e:t).get(_.envMap||et),rt=$&&$.mapping===jc?$.image.height:null,mt=w[_.type];_.precision!==null&&(x=s.getMaxPrecision(_.precision),x!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",x,"instead."));const xt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ht=xt!==void 0?xt.length:0;let ne=0;G.morphAttributes.position!==void 0&&(ne=1),G.morphAttributes.normal!==void 0&&(ne=2),G.morphAttributes.color!==void 0&&(ne=3);let st,vt,Pt,Ut;if(mt){const le=qi[mt];st=le.vertexShader,vt=le.fragmentShader}else st=_.vertexShader,vt=_.fragmentShader,c.update(_),Pt=c.getVertexShaderID(_),Ut=c.getFragmentShaderID(_);const oe=i.getRenderTarget(),jt=B.isInstancedMesh===!0,Ct=B.isBatchedMesh===!0,Dt=!!_.map,Gt=!!_.matcap,R=!!$,ft=!!_.aoMap,nt=!!_.lightMap,at=!!_.bumpMap,ut=!!_.normalMap,Tt=!!_.displacementMap,It=!!_.emissiveMap,C=!!_.metalnessMap,b=!!_.roughnessMap,H=_.anisotropy>0,lt=_.clearcoat>0,Mt=_.dispersion>0,ht=_.iridescence>0,kt=_.sheen>0,Lt=_.transmission>0,dt=H&&!!_.anisotropyMap,pe=lt&&!!_.clearcoatMap,At=lt&&!!_.clearcoatNormalMap,gt=lt&&!!_.clearcoatRoughnessMap,ct=ht&&!!_.iridescenceMap,Et=ht&&!!_.iridescenceThicknessMap,St=kt&&!!_.sheenColorMap,Yt=kt&&!!_.sheenRoughnessMap,Bt=!!_.specularMap,ue=!!_.specularColorMap,Y=!!_.specularIntensityMap,Rt=Lt&&!!_.transmissionMap,K=Lt&&!!_.thicknessMap,ot=!!_.gradientMap,wt=!!_.alphaMap,tt=_.alphaTest>0,bt=!!_.alphaHash,Wt=!!_.extensions;let ce=Ks;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(ce=i.toneMapping);const Kt={shaderID:mt,shaderType:_.type,shaderName:_.name,vertexShader:st,fragmentShader:vt,defines:_.defines,customVertexShaderID:Pt,customFragmentShaderID:Ut,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:x,batching:Ct,batchingColor:Ct&&B._colorsTexture!==null,instancing:jt,instancingColor:jt&&B.instanceColor!==null,instancingMorph:jt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:no,alphaToCoverage:!!_.alphaToCoverage,map:Dt,matcap:Gt,envMap:R,envMapMode:R&&$.mapping,envMapCubeUVHeight:rt,aoMap:ft,lightMap:nt,bumpMap:at,normalMap:ut,displacementMap:f&&Tt,emissiveMap:It,normalMapObjectSpace:ut&&_.normalMapType===t2,normalMapTangentSpace:ut&&_.normalMapType===u1,metalnessMap:C,roughnessMap:b,anisotropy:H,anisotropyMap:dt,clearcoat:lt,clearcoatMap:pe,clearcoatNormalMap:At,clearcoatRoughnessMap:gt,dispersion:Mt,iridescence:ht,iridescenceMap:ct,iridescenceThicknessMap:Et,sheen:kt,sheenColorMap:St,sheenRoughnessMap:Yt,specularMap:Bt,specularColorMap:ue,specularIntensityMap:Y,transmission:Lt,transmissionMap:Rt,thicknessMap:K,gradientMap:ot,opaque:_.transparent===!1&&_.blending===pr&&_.alphaToCoverage===!1,alphaMap:wt,alphaTest:tt,alphaHash:bt,combine:_.combine,mapUv:Dt&&p(_.map.channel),aoMapUv:ft&&p(_.aoMap.channel),lightMapUv:nt&&p(_.lightMap.channel),bumpMapUv:at&&p(_.bumpMap.channel),normalMapUv:ut&&p(_.normalMap.channel),displacementMapUv:Tt&&p(_.displacementMap.channel),emissiveMapUv:It&&p(_.emissiveMap.channel),metalnessMapUv:C&&p(_.metalnessMap.channel),roughnessMapUv:b&&p(_.roughnessMap.channel),anisotropyMapUv:dt&&p(_.anisotropyMap.channel),clearcoatMapUv:pe&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:At&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:St&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Yt&&p(_.sheenRoughnessMap.channel),specularMapUv:Bt&&p(_.specularMap.channel),specularColorMapUv:ue&&p(_.specularColorMap.channel),specularIntensityMapUv:Y&&p(_.specularIntensityMap.channel),transmissionMapUv:Rt&&p(_.transmissionMap.channel),thicknessMapUv:K&&p(_.thicknessMap.channel),alphaMapUv:wt&&p(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ut||H),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!G.attributes.uv&&(Dt||wt),fog:!!q,useFog:_.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:u,skinning:B.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:ne,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:Dt&&_.map.isVideoTexture===!0&&Ve.getTransfer(_.map.colorSpace)===on,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Oe,flipSided:_.side===ti,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Wt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&_.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function M(_){const v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(const U in _.defines)v.push(U),v.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(S(v,_),T(v,_),v.push(i.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function S(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function T(_,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.alphaToCoverage&&a.enable(20),_.push(a.mask)}function N(_){const v=w[_.type];let U;if(v){const I=qi[v];U=M1.clone(I.uniforms)}else U=_.uniforms;return U}function L(_,v){let U;for(let I=0,B=d.length;I<B;I++){const q=d[I];if(q.cacheKey===v){U=q,++U.usedTimes;break}}return U===void 0&&(U=new sy(i,v,_,o),d.push(U)),U}function P(_){if(--_.usedTimes===0){const v=d.indexOf(_);d[v]=d[d.length-1],d.pop(),_.destroy()}}function z(_){c.remove(_)}function V(){c.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:N,acquireProgram:L,releaseProgram:P,releaseShaderCache:z,programs:d,dispose:V}}function ly(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function dy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function dm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function hm(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(h,u,f,x,w,p){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:u,material:f,groupOrder:x,renderOrder:h.renderOrder,z:w,group:p},i[t]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=f,m.groupOrder=x,m.renderOrder=h.renderOrder,m.z=w,m.group=p),t++,m}function a(h,u,f,x,w,p){const m=r(h,u,f,x,w,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(h,u,f,x,w,p){const m=r(h,u,f,x,w,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,u){e.length>1&&e.sort(h||dy),n.length>1&&n.sort(u||dm),s.length>1&&s.sort(u||dm)}function d(){for(let h=t,u=i.length;h<u;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:d,sort:l}}function hy(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new hm,i.set(n,[r])):s>=o.length?(r=new hm,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function uy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new se};break;case"SpotLight":e={position:new k,direction:new k,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function fy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let py=0;function my(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function gy(i){const t=new uy,e=fy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);const s=new k,o=new Le,r=new Le;function a(l){let d=0,h=0,u=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let f=0,x=0,w=0,p=0,m=0,M=0,S=0,T=0,N=0,L=0,P=0;l.sort(my);for(let V=0,_=l.length;V<_;V++){const v=l[V],U=v.color,I=v.intensity,B=v.distance,q=v.shadow&&v.shadow.map?v.shadow.map.texture:null;if(v.isAmbientLight)d+=U.r*I,h+=U.g*I,u+=U.b*I;else if(v.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(v.sh.coefficients[G],I);P++}else if(v.isDirectionalLight){const G=t.get(v);if(G.color.copy(v.color).multiplyScalar(v.intensity),v.castShadow){const et=v.shadow,$=e.get(v);$.shadowIntensity=et.intensity,$.shadowBias=et.bias,$.shadowNormalBias=et.normalBias,$.shadowRadius=et.radius,$.shadowMapSize=et.mapSize,n.directionalShadow[f]=$,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=v.shadow.matrix,M++}n.directional[f]=G,f++}else if(v.isSpotLight){const G=t.get(v);G.position.setFromMatrixPosition(v.matrixWorld),G.color.copy(U).multiplyScalar(I),G.distance=B,G.coneCos=Math.cos(v.angle),G.penumbraCos=Math.cos(v.angle*(1-v.penumbra)),G.decay=v.decay,n.spot[w]=G;const et=v.shadow;if(v.map&&(n.spotLightMap[N]=v.map,N++,et.updateMatrices(v),v.castShadow&&L++),n.spotLightMatrix[w]=et.matrix,v.castShadow){const $=e.get(v);$.shadowIntensity=et.intensity,$.shadowBias=et.bias,$.shadowNormalBias=et.normalBias,$.shadowRadius=et.radius,$.shadowMapSize=et.mapSize,n.spotShadow[w]=$,n.spotShadowMap[w]=q,T++}w++}else if(v.isRectAreaLight){const G=t.get(v);G.color.copy(U).multiplyScalar(I),G.halfWidth.set(v.width*.5,0,0),G.halfHeight.set(0,v.height*.5,0),n.rectArea[p]=G,p++}else if(v.isPointLight){const G=t.get(v);if(G.color.copy(v.color).multiplyScalar(v.intensity),G.distance=v.distance,G.decay=v.decay,v.castShadow){const et=v.shadow,$=e.get(v);$.shadowIntensity=et.intensity,$.shadowBias=et.bias,$.shadowNormalBias=et.normalBias,$.shadowRadius=et.radius,$.shadowMapSize=et.mapSize,$.shadowCameraNear=et.camera.near,$.shadowCameraFar=et.camera.far,n.pointShadow[x]=$,n.pointShadowMap[x]=q,n.pointShadowMatrix[x]=v.shadow.matrix,S++}n.point[x]=G,x++}else if(v.isHemisphereLight){const G=t.get(v);G.skyColor.copy(v.color).multiplyScalar(I),G.groundColor.copy(v.groundColor).multiplyScalar(I),n.hemi[m]=G,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const z=n.hash;(z.directionalLength!==f||z.pointLength!==x||z.spotLength!==w||z.rectAreaLength!==p||z.hemiLength!==m||z.numDirectionalShadows!==M||z.numPointShadows!==S||z.numSpotShadows!==T||z.numSpotMaps!==N||z.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=w,n.rectArea.length=p,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=T+N-L,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=P,z.directionalLength=f,z.pointLength=x,z.spotLength=w,z.rectAreaLength=p,z.hemiLength=m,z.numDirectionalShadows=M,z.numPointShadows=S,z.numSpotShadows=T,z.numSpotMaps=N,z.numLightProbes=P,n.version=py++)}function c(l,d){let h=0,u=0,f=0,x=0,w=0;const p=d.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const S=l[m];if(S.isDirectionalLight){const T=n.directional[h];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),h++}else if(S.isSpotLight){const T=n.spot[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),f++}else if(S.isRectAreaLight){const T=n.rectArea[x];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),r.identity(),o.copy(S.matrixWorld),o.premultiply(p),r.extractRotation(o),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),x++}else if(S.isPointLight){const T=n.point[u];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),u++}else if(S.isHemisphereLight){const T=n.hemi[w];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),w++}}}return{setup:a,setupView:c,state:n}}function um(i){const t=new gy(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function o(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function _y(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new um(i),t.set(s,[a])):o>=r.length?(a=new um(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class xy extends Cr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class vy extends Cr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const wy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yy=`uniform sampler2D shadow_pass;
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
}`;function My(i,t,e){let n=new Xh;const s=new Vt,o=new Vt,r=new We,a=new xy({depthPacking:Qg}),c=new vy,l={},d=e.maxTextureSize,h={[Qs]:ti,[ti]:Qs,[Oe]:Oe},u=new ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:wy,fragmentShader:yy}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const x=new Ln;x.setAttribute("position",new pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new g(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jm;let m=this.type;this.render=function(L,P,z){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||L.length===0)return;const V=i.getRenderTarget(),_=i.getActiveCubeFace(),v=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Zs),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const I=m!==ms&&this.type===ms,B=m===ms&&this.type!==ms;for(let q=0,G=L.length;q<G;q++){const et=L[q],$=et.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const rt=$.getFrameExtents();if(s.multiply(rt),o.copy($.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/rt.x),s.x=o.x*rt.x,$.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/rt.y),s.y=o.y*rt.y,$.mapSize.y=o.y)),$.map===null||I===!0||B===!0){const xt=this.type!==ms?{minFilter:ri,magFilter:ri}:{};$.map!==null&&$.map.dispose(),$.map=new to(s.x,s.y,xt),$.map.texture.name=et.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();const mt=$.getViewportCount();for(let xt=0;xt<mt;xt++){const Ht=$.getViewport(xt);r.set(o.x*Ht.x,o.y*Ht.y,o.x*Ht.z,o.y*Ht.w),U.viewport(r),$.updateMatrices(et,xt),n=$.getFrustum(),T(P,z,$.camera,et,this.type)}$.isPointLightShadow!==!0&&this.type===ms&&M($,z),$.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(V,_,v)};function M(L,P){const z=t.update(w);u.defines.VSM_SAMPLES!==L.blurSamples&&(u.defines.VSM_SAMPLES=L.blurSamples,f.defines.VSM_SAMPLES=L.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new to(s.x,s.y)),u.uniforms.shadow_pass.value=L.map.texture,u.uniforms.resolution.value=L.mapSize,u.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(P,null,z,u,w,null),f.uniforms.shadow_pass.value=L.mapPass.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(P,null,z,f,w,null)}function S(L,P,z,V){let _=null;const v=z.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(v!==void 0)_=v;else if(_=z.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const U=_.uuid,I=P.uuid;let B=l[U];B===void 0&&(B={},l[U]=B);let q=B[I];q===void 0&&(q=_.clone(),B[I]=q,P.addEventListener("dispose",N)),_=q}if(_.visible=P.visible,_.wireframe=P.wireframe,V===ms?_.side=P.shadowSide!==null?P.shadowSide:P.side:_.side=P.shadowSide!==null?P.shadowSide:h[P.side],_.alphaMap=P.alphaMap,_.alphaTest=P.alphaTest,_.map=P.map,_.clipShadows=P.clipShadows,_.clippingPlanes=P.clippingPlanes,_.clipIntersection=P.clipIntersection,_.displacementMap=P.displacementMap,_.displacementScale=P.displacementScale,_.displacementBias=P.displacementBias,_.wireframeLinewidth=P.wireframeLinewidth,_.linewidth=P.linewidth,z.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const U=i.properties.get(_);U.light=z}return _}function T(L,P,z,V,_){if(L.visible===!1)return;if(L.layers.test(P.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&_===ms)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,L.matrixWorld);const I=t.update(L),B=L.material;if(Array.isArray(B)){const q=I.groups;for(let G=0,et=q.length;G<et;G++){const $=q[G],rt=B[$.materialIndex];if(rt&&rt.visible){const mt=S(L,rt,V,_);L.onBeforeShadow(i,L,P,z,I,mt,$),i.renderBufferDirect(z,null,I,mt,L,$),L.onAfterShadow(i,L,P,z,I,mt,$)}}}else if(B.visible){const q=S(L,B,V,_);L.onBeforeShadow(i,L,P,z,I,q,null),i.renderBufferDirect(z,null,I,q,L,null),L.onAfterShadow(i,L,P,z,I,q,null)}}const U=L.children;for(let I=0,B=U.length;I<B;I++)T(U[I],P,z,V,_)}function N(L){L.target.removeEventListener("dispose",N);for(const z in l){const V=l[z],_=L.target.uuid;_ in V&&(V[_].dispose(),delete V[_])}}}const Sy={[Wd]:Xd,[qd]:Zd,[Yd]:Kd,[wr]:$d,[Xd]:Wd,[Zd]:qd,[Kd]:Yd,[$d]:wr};function by(i){function t(){let Y=!1;const Rt=new We;let K=null;const ot=new We(0,0,0,0);return{setMask:function(wt){K!==wt&&!Y&&(i.colorMask(wt,wt,wt,wt),K=wt)},setLocked:function(wt){Y=wt},setClear:function(wt,tt,bt,Wt,ce){ce===!0&&(wt*=Wt,tt*=Wt,bt*=Wt),Rt.set(wt,tt,bt,Wt),ot.equals(Rt)===!1&&(i.clearColor(wt,tt,bt,Wt),ot.copy(Rt))},reset:function(){Y=!1,K=null,ot.set(-1,0,0,0)}}}function e(){let Y=!1,Rt=!1,K=null,ot=null,wt=null;return{setReversed:function(tt){Rt=tt},setTest:function(tt){tt?Pt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(tt){K!==tt&&!Y&&(i.depthMask(tt),K=tt)},setFunc:function(tt){if(Rt&&(tt=Sy[tt]),ot!==tt){switch(tt){case Wd:i.depthFunc(i.NEVER);break;case Xd:i.depthFunc(i.ALWAYS);break;case qd:i.depthFunc(i.LESS);break;case wr:i.depthFunc(i.LEQUAL);break;case Yd:i.depthFunc(i.EQUAL);break;case $d:i.depthFunc(i.GEQUAL);break;case Zd:i.depthFunc(i.GREATER);break;case Kd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=tt}},setLocked:function(tt){Y=tt},setClear:function(tt){wt!==tt&&(i.clearDepth(tt),wt=tt)},reset:function(){Y=!1,K=null,ot=null,wt=null}}}function n(){let Y=!1,Rt=null,K=null,ot=null,wt=null,tt=null,bt=null,Wt=null,ce=null;return{setTest:function(Kt){Y||(Kt?Pt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Kt){Rt!==Kt&&!Y&&(i.stencilMask(Kt),Rt=Kt)},setFunc:function(Kt,le,nn){(K!==Kt||ot!==le||wt!==nn)&&(i.stencilFunc(Kt,le,nn),K=Kt,ot=le,wt=nn)},setOp:function(Kt,le,nn){(tt!==Kt||bt!==le||Wt!==nn)&&(i.stencilOp(Kt,le,nn),tt=Kt,bt=le,Wt=nn)},setLocked:function(Kt){Y=Kt},setClear:function(Kt){ce!==Kt&&(i.clearStencil(Kt),ce=Kt)},reset:function(){Y=!1,Rt=null,K=null,ot=null,wt=null,tt=null,bt=null,Wt=null,ce=null}}}const s=new t,o=new e,r=new n,a=new WeakMap,c=new WeakMap;let l={},d={},h=new WeakMap,u=[],f=null,x=!1,w=null,p=null,m=null,M=null,S=null,T=null,N=null,L=new se(0,0,0),P=0,z=!1,V=null,_=null,v=null,U=null,I=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,G=0;const et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(et)[1]),q=G>=1):et.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),q=G>=2);let $=null,rt={};const mt=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),Ht=new We().fromArray(mt),ne=new We().fromArray(xt);function st(Y,Rt,K,ot){const wt=new Uint8Array(4),tt=i.createTexture();i.bindTexture(Y,tt),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bt=0;bt<K;bt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(Rt+bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return tt}const vt={};vt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),Pt(i.DEPTH_TEST),o.setFunc(wr),nt(!1),at(yp),Pt(i.CULL_FACE),R(Zs);function Pt(Y){l[Y]!==!0&&(i.enable(Y),l[Y]=!0)}function Ut(Y){l[Y]!==!1&&(i.disable(Y),l[Y]=!1)}function oe(Y,Rt){return d[Y]!==Rt?(i.bindFramebuffer(Y,Rt),d[Y]=Rt,Y===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Rt),Y===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function jt(Y,Rt){let K=u,ot=!1;if(Y){K=h.get(Rt),K===void 0&&(K=[],h.set(Rt,K));const wt=Y.textures;if(K.length!==wt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,bt=wt.length;tt<bt;tt++)K[tt]=i.COLOR_ATTACHMENT0+tt;K.length=wt.length,ot=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,ot=!0);ot&&i.drawBuffers(K)}function Ct(Y){return f!==Y?(i.useProgram(Y),f=Y,!0):!1}const Dt={[Eo]:i.FUNC_ADD,[Mg]:i.FUNC_SUBTRACT,[Sg]:i.FUNC_REVERSE_SUBTRACT};Dt[bg]=i.MIN,Dt[Eg]=i.MAX;const Gt={[Tg]:i.ZERO,[Ag]:i.ONE,[Rg]:i.SRC_COLOR,[Vd]:i.SRC_ALPHA,[Ug]:i.SRC_ALPHA_SATURATE,[Lg]:i.DST_COLOR,[Pg]:i.DST_ALPHA,[Cg]:i.ONE_MINUS_SRC_COLOR,[Gd]:i.ONE_MINUS_SRC_ALPHA,[Dg]:i.ONE_MINUS_DST_COLOR,[Ig]:i.ONE_MINUS_DST_ALPHA,[Ng]:i.CONSTANT_COLOR,[Fg]:i.ONE_MINUS_CONSTANT_COLOR,[Og]:i.CONSTANT_ALPHA,[Bg]:i.ONE_MINUS_CONSTANT_ALPHA};function R(Y,Rt,K,ot,wt,tt,bt,Wt,ce,Kt){if(Y===Zs){x===!0&&(Ut(i.BLEND),x=!1);return}if(x===!1&&(Pt(i.BLEND),x=!0),Y!==yg){if(Y!==w||Kt!==z){if((p!==Eo||S!==Eo)&&(i.blendEquation(i.FUNC_ADD),p=Eo,S=Eo),Kt)switch(Y){case pr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vr:i.blendFunc(i.ONE,i.ONE);break;case Mp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sp:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case pr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Mp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Sp:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}m=null,M=null,T=null,N=null,L.set(0,0,0),P=0,w=Y,z=Kt}return}wt=wt||Rt,tt=tt||K,bt=bt||ot,(Rt!==p||wt!==S)&&(i.blendEquationSeparate(Dt[Rt],Dt[wt]),p=Rt,S=wt),(K!==m||ot!==M||tt!==T||bt!==N)&&(i.blendFuncSeparate(Gt[K],Gt[ot],Gt[tt],Gt[bt]),m=K,M=ot,T=tt,N=bt),(Wt.equals(L)===!1||ce!==P)&&(i.blendColor(Wt.r,Wt.g,Wt.b,ce),L.copy(Wt),P=ce),w=Y,z=!1}function ft(Y,Rt){Y.side===Oe?Ut(i.CULL_FACE):Pt(i.CULL_FACE);let K=Y.side===ti;Rt&&(K=!K),nt(K),Y.blending===pr&&Y.transparent===!1?R(Zs):R(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),s.setMask(Y.colorWrite);const ot=Y.stencilWrite;r.setTest(ot),ot&&(r.setMask(Y.stencilWriteMask),r.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),r.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Tt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Pt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(Y){V!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),V=Y)}function at(Y){Y!==vg?(Pt(i.CULL_FACE),Y!==_&&(Y===yp?i.cullFace(i.BACK):Y===wg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),_=Y}function ut(Y){Y!==v&&(q&&i.lineWidth(Y),v=Y)}function Tt(Y,Rt,K){Y?(Pt(i.POLYGON_OFFSET_FILL),(U!==Rt||I!==K)&&(i.polygonOffset(Rt,K),U=Rt,I=K)):Ut(i.POLYGON_OFFSET_FILL)}function It(Y){Y?Pt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function C(Y){Y===void 0&&(Y=i.TEXTURE0+B-1),$!==Y&&(i.activeTexture(Y),$=Y)}function b(Y,Rt,K){K===void 0&&($===null?K=i.TEXTURE0+B-1:K=$);let ot=rt[K];ot===void 0&&(ot={type:void 0,texture:void 0},rt[K]=ot),(ot.type!==Y||ot.texture!==Rt)&&($!==K&&(i.activeTexture(K),$=K),i.bindTexture(Y,Rt||vt[Y]),ot.type=Y,ot.texture=Rt)}function H(){const Y=rt[$];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function lt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Mt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ht(){try{i.texSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function kt(){try{i.texSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function dt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pe(){try{i.texStorage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function At(){try{i.texStorage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function gt(){try{i.texImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ct(){try{i.texImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Et(Y){Ht.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),Ht.copy(Y))}function St(Y){ne.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),ne.copy(Y))}function Yt(Y,Rt){let K=c.get(Rt);K===void 0&&(K=new WeakMap,c.set(Rt,K));let ot=K.get(Y);ot===void 0&&(ot=i.getUniformBlockIndex(Rt,Y.name),K.set(Y,ot))}function Bt(Y,Rt){const ot=c.get(Rt).get(Y);a.get(Rt)!==ot&&(i.uniformBlockBinding(Rt,ot,Y.__bindingPointIndex),a.set(Rt,ot))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},$=null,rt={},d={},h=new WeakMap,u=[],f=null,x=!1,w=null,p=null,m=null,M=null,S=null,T=null,N=null,L=new se(0,0,0),P=0,z=!1,V=null,_=null,v=null,U=null,I=null,Ht.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:Pt,disable:Ut,bindFramebuffer:oe,drawBuffers:jt,useProgram:Ct,setBlending:R,setMaterial:ft,setFlipSided:nt,setCullFace:at,setLineWidth:ut,setPolygonOffset:Tt,setScissorTest:It,activeTexture:C,bindTexture:b,unbindTexture:H,compressedTexImage2D:lt,compressedTexImage3D:Mt,texImage2D:gt,texImage3D:ct,updateUBOMapping:Yt,uniformBlockBinding:Bt,texStorage2D:pe,texStorage3D:At,texSubImage2D:ht,texSubImage3D:kt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:dt,scissor:Et,viewport:St,reset:ue}}function fm(i,t,e,n){const s=Ey(n);switch(e){case r1:return i*t;case c1:return i*t;case l1:return i*t*2;case Bh:return i*t/s.components*s.byteLength;case zh:return i*t/s.components*s.byteLength;case d1:return i*t*2/s.components*s.byteLength;case kh:return i*t*2/s.components*s.byteLength;case a1:return i*t*3/s.components*s.byteLength;case Oi:return i*t*4/s.components*s.byteLength;case Hh:return i*t*4/s.components*s.byteLength;case Ac:case Rc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cc:case Pc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eh:case ih:return Math.max(i,16)*Math.max(t,8)/4;case th:case nh:return Math.max(i,8)*Math.max(t,8)/2;case sh:case oh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ch:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case lh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case dh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case hh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case uh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case fh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ph:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case mh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case gh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case _h:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case xh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case vh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case wh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ic:case yh:case Mh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case h1:case Sh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case bh:case Eh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Ey(i){switch(i){case ys:case i1:return{byteLength:1,components:1};case ba:case s1:case Rr:return{byteLength:2,components:1};case Fh:case Oh:return{byteLength:2,components:4};case Co:case Nh:case Zi:return{byteLength:4,components:1};case o1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Ty(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Vt,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,b){return f?new OffscreenCanvas(C,b):Ea("canvas")}function w(C,b,H){let lt=1;const Mt=It(C);if((Mt.width>H||Mt.height>H)&&(lt=H/Math.max(Mt.width,Mt.height)),lt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ht=Math.floor(lt*Mt.width),kt=Math.floor(lt*Mt.height);h===void 0&&(h=x(ht,kt));const Lt=b?x(ht,kt):h;return Lt.width=ht,Lt.height=kt,Lt.getContext("2d").drawImage(C,0,0,ht,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+ht+"x"+kt+")."),Lt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),C;return C}function p(C){return C.generateMipmaps&&C.minFilter!==ri&&C.minFilter!==Ni}function m(C){i.generateMipmap(C)}function M(C,b,H,lt,Mt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ht=b;if(b===i.RED&&(H===i.FLOAT&&(ht=i.R32F),H===i.HALF_FLOAT&&(ht=i.R16F),H===i.UNSIGNED_BYTE&&(ht=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(ht=i.R8UI),H===i.UNSIGNED_SHORT&&(ht=i.R16UI),H===i.UNSIGNED_INT&&(ht=i.R32UI),H===i.BYTE&&(ht=i.R8I),H===i.SHORT&&(ht=i.R16I),H===i.INT&&(ht=i.R32I)),b===i.RG&&(H===i.FLOAT&&(ht=i.RG32F),H===i.HALF_FLOAT&&(ht=i.RG16F),H===i.UNSIGNED_BYTE&&(ht=i.RG8)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(ht=i.RG8UI),H===i.UNSIGNED_SHORT&&(ht=i.RG16UI),H===i.UNSIGNED_INT&&(ht=i.RG32UI),H===i.BYTE&&(ht=i.RG8I),H===i.SHORT&&(ht=i.RG16I),H===i.INT&&(ht=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),H===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),H===i.UNSIGNED_INT&&(ht=i.RGB32UI),H===i.BYTE&&(ht=i.RGB8I),H===i.SHORT&&(ht=i.RGB16I),H===i.INT&&(ht=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),H===i.UNSIGNED_INT&&(ht=i.RGBA32UI),H===i.BYTE&&(ht=i.RGBA8I),H===i.SHORT&&(ht=i.RGBA16I),H===i.INT&&(ht=i.RGBA32I)),b===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),b===i.RGBA){const kt=Mt?Hc:Ve.getTransfer(lt);H===i.FLOAT&&(ht=i.RGBA32F),H===i.HALF_FLOAT&&(ht=i.RGBA16F),H===i.UNSIGNED_BYTE&&(ht=kt===on?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function S(C,b){let H;return C?b===null||b===Co||b===Sr?H=i.DEPTH24_STENCIL8:b===Zi?H=i.DEPTH32F_STENCIL8:b===ba&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Co||b===Sr?H=i.DEPTH_COMPONENT24:b===Zi?H=i.DEPTH_COMPONENT32F:b===ba&&(H=i.DEPTH_COMPONENT16),H}function T(C,b){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==ri&&C.minFilter!==Ni?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function N(C){const b=C.target;b.removeEventListener("dispose",N),P(b),b.isVideoTexture&&d.delete(b)}function L(C){const b=C.target;b.removeEventListener("dispose",L),V(b)}function P(C){const b=n.get(C);if(b.__webglInit===void 0)return;const H=C.source,lt=u.get(H);if(lt){const Mt=lt[b.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&z(C),Object.keys(lt).length===0&&u.delete(H)}n.remove(C)}function z(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const H=C.source,lt=u.get(H);delete lt[b.__cacheKey],r.memory.textures--}function V(C){const b=n.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(b.__webglFramebuffer[lt]))for(let Mt=0;Mt<b.__webglFramebuffer[lt].length;Mt++)i.deleteFramebuffer(b.__webglFramebuffer[lt][Mt]);else i.deleteFramebuffer(b.__webglFramebuffer[lt]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[lt])}else{if(Array.isArray(b.__webglFramebuffer))for(let lt=0;lt<b.__webglFramebuffer.length;lt++)i.deleteFramebuffer(b.__webglFramebuffer[lt]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let lt=0;lt<b.__webglColorRenderbuffer.length;lt++)b.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[lt]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=C.textures;for(let lt=0,Mt=H.length;lt<Mt;lt++){const ht=n.get(H[lt]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),r.memory.textures--),n.remove(H[lt])}n.remove(C)}let _=0;function v(){_=0}function U(){const C=_;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),_+=1,C}function I(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function B(C,b){const H=n.get(C);if(C.isVideoTexture&&ut(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){const lt=C.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(H,C,b);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function q(C,b){const H=n.get(C);if(C.version>0&&H.__version!==C.version){ne(H,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function G(C,b){const H=n.get(C);if(C.version>0&&H.__version!==C.version){ne(H,C,b);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function et(C,b){const H=n.get(C);if(C.version>0&&H.__version!==C.version){st(H,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}const $={[Ge]:i.REPEAT,[Vn]:i.CLAMP_TO_EDGE,[Qd]:i.MIRRORED_REPEAT},rt={[ri]:i.NEAREST,[Yg]:i.NEAREST_MIPMAP_NEAREST,[Ya]:i.NEAREST_MIPMAP_LINEAR,[Ni]:i.LINEAR,[Jl]:i.LINEAR_MIPMAP_NEAREST,[Ao]:i.LINEAR_MIPMAP_LINEAR},mt={[e2]:i.NEVER,[a2]:i.ALWAYS,[n2]:i.LESS,[f1]:i.LEQUAL,[i2]:i.EQUAL,[r2]:i.GEQUAL,[s2]:i.GREATER,[o2]:i.NOTEQUAL};function xt(C,b){if(b.type===Zi&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ni||b.magFilter===Jl||b.magFilter===Ya||b.magFilter===Ao||b.minFilter===Ni||b.minFilter===Jl||b.minFilter===Ya||b.minFilter===Ao)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,$[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,$[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,$[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,rt[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,rt[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,mt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ri||b.minFilter!==Ya&&b.minFilter!==Ao||b.type===Zi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Ht(C,b){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",N));const lt=b.source;let Mt=u.get(lt);Mt===void 0&&(Mt={},u.set(lt,Mt));const ht=I(b);if(ht!==C.__cacheKey){Mt[ht]===void 0&&(Mt[ht]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,H=!0),Mt[ht].usedTimes++;const kt=Mt[C.__cacheKey];kt!==void 0&&(Mt[C.__cacheKey].usedTimes--,kt.usedTimes===0&&z(b)),C.__cacheKey=ht,C.__webglTexture=Mt[ht].texture}return H}function ne(C,b,H){let lt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(lt=i.TEXTURE_3D);const Mt=Ht(C,b),ht=b.source;e.bindTexture(lt,C.__webglTexture,i.TEXTURE0+H);const kt=n.get(ht);if(ht.version!==kt.__version||Mt===!0){e.activeTexture(i.TEXTURE0+H);const Lt=Ve.getPrimaries(Ve.workingColorSpace),dt=b.colorSpace===$s?null:Ve.getPrimaries(b.colorSpace),pe=b.colorSpace===$s||Lt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let At=w(b.image,!1,s.maxTextureSize);At=Tt(b,At);const gt=o.convert(b.format,b.colorSpace),ct=o.convert(b.type);let Et=M(b.internalFormat,gt,ct,b.colorSpace,b.isVideoTexture);xt(lt,b);let St;const Yt=b.mipmaps,Bt=b.isVideoTexture!==!0,ue=kt.__version===void 0||Mt===!0,Y=ht.dataReady,Rt=T(b,At);if(b.isDepthTexture)Et=S(b.format===br,b.type),ue&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Et,At.width,At.height):e.texImage2D(i.TEXTURE_2D,0,Et,At.width,At.height,0,gt,ct,null));else if(b.isDataTexture)if(Yt.length>0){Bt&&ue&&e.texStorage2D(i.TEXTURE_2D,Rt,Et,Yt[0].width,Yt[0].height);for(let K=0,ot=Yt.length;K<ot;K++)St=Yt[K],Bt?Y&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,St.width,St.height,gt,ct,St.data):e.texImage2D(i.TEXTURE_2D,K,Et,St.width,St.height,0,gt,ct,St.data);b.generateMipmaps=!1}else Bt?(ue&&e.texStorage2D(i.TEXTURE_2D,Rt,Et,At.width,At.height),Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At.width,At.height,gt,ct,At.data)):e.texImage2D(i.TEXTURE_2D,0,Et,At.width,At.height,0,gt,ct,At.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Bt&&ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Et,Yt[0].width,Yt[0].height,At.depth);for(let K=0,ot=Yt.length;K<ot;K++)if(St=Yt[K],b.format!==Oi)if(gt!==null)if(Bt){if(Y)if(b.layerUpdates.size>0){const wt=fm(St.width,St.height,b.format,b.type);for(const tt of b.layerUpdates){const bt=St.data.subarray(tt*wt/St.data.BYTES_PER_ELEMENT,(tt+1)*wt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,tt,St.width,St.height,1,gt,bt,0,0)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,St.width,St.height,At.depth,gt,St.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Et,St.width,St.height,At.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?Y&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,St.width,St.height,At.depth,gt,ct,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Et,St.width,St.height,At.depth,0,gt,ct,St.data)}else{Bt&&ue&&e.texStorage2D(i.TEXTURE_2D,Rt,Et,Yt[0].width,Yt[0].height);for(let K=0,ot=Yt.length;K<ot;K++)St=Yt[K],b.format!==Oi?gt!==null?Bt?Y&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,St.width,St.height,gt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Et,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?Y&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,St.width,St.height,gt,ct,St.data):e.texImage2D(i.TEXTURE_2D,K,Et,St.width,St.height,0,gt,ct,St.data)}else if(b.isDataArrayTexture)if(Bt){if(ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Et,At.width,At.height,At.depth),Y)if(b.layerUpdates.size>0){const K=fm(At.width,At.height,b.format,b.type);for(const ot of b.layerUpdates){const wt=At.data.subarray(ot*K/At.data.BYTES_PER_ELEMENT,(ot+1)*K/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,At.width,At.height,1,gt,ct,wt)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,gt,ct,At.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,At.width,At.height,At.depth,0,gt,ct,At.data);else if(b.isData3DTexture)Bt?(ue&&e.texStorage3D(i.TEXTURE_3D,Rt,Et,At.width,At.height,At.depth),Y&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,gt,ct,At.data)):e.texImage3D(i.TEXTURE_3D,0,Et,At.width,At.height,At.depth,0,gt,ct,At.data);else if(b.isFramebufferTexture){if(ue)if(Bt)e.texStorage2D(i.TEXTURE_2D,Rt,Et,At.width,At.height);else{let K=At.width,ot=At.height;for(let wt=0;wt<Rt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Et,K,ot,0,gt,ct,null),K>>=1,ot>>=1}}else if(Yt.length>0){if(Bt&&ue){const K=It(Yt[0]);e.texStorage2D(i.TEXTURE_2D,Rt,Et,K.width,K.height)}for(let K=0,ot=Yt.length;K<ot;K++)St=Yt[K],Bt?Y&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,gt,ct,St):e.texImage2D(i.TEXTURE_2D,K,Et,gt,ct,St);b.generateMipmaps=!1}else if(Bt){if(ue){const K=It(At);e.texStorage2D(i.TEXTURE_2D,Rt,Et,K.width,K.height)}Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,ct,At)}else e.texImage2D(i.TEXTURE_2D,0,Et,gt,ct,At);p(b)&&m(lt),kt.__version=ht.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function st(C,b,H){if(b.image.length!==6)return;const lt=Ht(C,b),Mt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);const ht=n.get(Mt);if(Mt.version!==ht.__version||lt===!0){e.activeTexture(i.TEXTURE0+H);const kt=Ve.getPrimaries(Ve.workingColorSpace),Lt=b.colorSpace===$s?null:Ve.getPrimaries(b.colorSpace),dt=b.colorSpace===$s||kt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const pe=b.isCompressedTexture||b.image[0].isCompressedTexture,At=b.image[0]&&b.image[0].isDataTexture,gt=[];for(let ot=0;ot<6;ot++)!pe&&!At?gt[ot]=w(b.image[ot],!0,s.maxCubemapSize):gt[ot]=At?b.image[ot].image:b.image[ot],gt[ot]=Tt(b,gt[ot]);const ct=gt[0],Et=o.convert(b.format,b.colorSpace),St=o.convert(b.type),Yt=M(b.internalFormat,Et,St,b.colorSpace),Bt=b.isVideoTexture!==!0,ue=ht.__version===void 0||lt===!0,Y=Mt.dataReady;let Rt=T(b,ct);xt(i.TEXTURE_CUBE_MAP,b);let K;if(pe){Bt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Yt,ct.width,ct.height);for(let ot=0;ot<6;ot++){K=gt[ot].mipmaps;for(let wt=0;wt<K.length;wt++){const tt=K[wt];b.format!==Oi?Et!==null?Bt?Y&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,0,0,tt.width,tt.height,Et,tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,Yt,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,0,0,tt.width,tt.height,Et,St,tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,Yt,tt.width,tt.height,0,Et,St,tt.data)}}}else{if(K=b.mipmaps,Bt&&ue){K.length>0&&Rt++;const ot=It(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Yt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(At){Bt?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,gt[ot].width,gt[ot].height,Et,St,gt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Yt,gt[ot].width,gt[ot].height,0,Et,St,gt[ot].data);for(let wt=0;wt<K.length;wt++){const bt=K[wt].image[ot].image;Bt?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,0,0,bt.width,bt.height,Et,St,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,Yt,bt.width,bt.height,0,Et,St,bt.data)}}else{Bt?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Et,St,gt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Yt,Et,St,gt[ot]);for(let wt=0;wt<K.length;wt++){const tt=K[wt];Bt?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,0,0,Et,St,tt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,Yt,Et,St,tt.image[ot])}}}p(b)&&m(i.TEXTURE_CUBE_MAP),ht.__version=Mt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function vt(C,b,H,lt,Mt,ht){const kt=o.convert(H.format,H.colorSpace),Lt=o.convert(H.type),dt=M(H.internalFormat,kt,Lt,H.colorSpace);if(!n.get(b).__hasExternalTextures){const At=Math.max(1,b.width>>ht),gt=Math.max(1,b.height>>ht);Mt===i.TEXTURE_3D||Mt===i.TEXTURE_2D_ARRAY?e.texImage3D(Mt,ht,dt,At,gt,b.depth,0,kt,Lt,null):e.texImage2D(Mt,ht,dt,At,gt,0,kt,Lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),at(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,Mt,n.get(H).__webglTexture,0,nt(b)):(Mt===i.TEXTURE_2D||Mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,Mt,n.get(H).__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(C,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const lt=b.depthTexture,Mt=lt&&lt.isDepthTexture?lt.type:null,ht=S(b.stencilBuffer,Mt),kt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=nt(b);at(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,ht,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,ht,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ht,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,C)}else{const lt=b.textures;for(let Mt=0;Mt<lt.length;Mt++){const ht=lt[Mt],kt=o.convert(ht.format,ht.colorSpace),Lt=o.convert(ht.type),dt=M(ht.internalFormat,kt,Lt,ht.colorSpace),pe=nt(b);H&&at(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,dt,b.width,b.height):at(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,dt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,dt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),B(b.depthTexture,0);const lt=n.get(b.depthTexture).__webglTexture,Mt=nt(b);if(b.depthTexture.format===mr)at(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(b.depthTexture.format===br)at(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function oe(C){const b=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const lt=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),lt){const Mt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,lt.removeEventListener("dispose",Mt)};lt.addEventListener("dispose",Mt),b.__depthDisposeCallback=Mt}b.__boundDepthTexture=lt}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Ut(b.__webglFramebuffer,C)}else if(H){b.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[lt]),b.__webglDepthbuffer[lt]===void 0)b.__webglDepthbuffer[lt]=i.createRenderbuffer(),Pt(b.__webglDepthbuffer[lt],C,!1);else{const Mt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,ht)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Pt(b.__webglDepthbuffer,C,!1);else{const lt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(C,b,H){const lt=n.get(C);b!==void 0&&vt(lt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&oe(C)}function Ct(C){const b=C.texture,H=n.get(C),lt=n.get(b);C.addEventListener("dispose",L);const Mt=C.textures,ht=C.isWebGLCubeRenderTarget===!0,kt=Mt.length>1;if(kt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=b.version,r.memory.textures++),ht){H.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[Lt]=[];for(let dt=0;dt<b.mipmaps.length;dt++)H.__webglFramebuffer[Lt][dt]=i.createFramebuffer()}else H.__webglFramebuffer[Lt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let Lt=0;Lt<b.mipmaps.length;Lt++)H.__webglFramebuffer[Lt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(kt)for(let Lt=0,dt=Mt.length;Lt<dt;Lt++){const pe=n.get(Mt[Lt]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&at(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Lt=0;Lt<Mt.length;Lt++){const dt=Mt[Lt];H.__webglColorRenderbuffer[Lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Lt]);const pe=o.convert(dt.format,dt.colorSpace),At=o.convert(dt.type),gt=M(dt.internalFormat,pe,At,dt.colorSpace,C.isXRRenderTarget===!0),ct=nt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,gt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,H.__webglColorRenderbuffer[Lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),xt(i.TEXTURE_CUBE_MAP,b);for(let Lt=0;Lt<6;Lt++)if(b.mipmaps&&b.mipmaps.length>0)for(let dt=0;dt<b.mipmaps.length;dt++)vt(H.__webglFramebuffer[Lt][dt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,dt);else vt(H.__webglFramebuffer[Lt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);p(b)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let Lt=0,dt=Mt.length;Lt<dt;Lt++){const pe=Mt[Lt],At=n.get(pe);e.bindTexture(i.TEXTURE_2D,At.__webglTexture),xt(i.TEXTURE_2D,pe),vt(H.__webglFramebuffer,C,pe,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,0),p(pe)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Lt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Lt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Lt,lt.__webglTexture),xt(Lt,b),b.mipmaps&&b.mipmaps.length>0)for(let dt=0;dt<b.mipmaps.length;dt++)vt(H.__webglFramebuffer[dt],C,b,i.COLOR_ATTACHMENT0,Lt,dt);else vt(H.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,Lt,0);p(b)&&m(Lt),e.unbindTexture()}C.depthBuffer&&oe(C)}function Dt(C){const b=C.textures;for(let H=0,lt=b.length;H<lt;H++){const Mt=b[H];if(p(Mt)){const ht=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,kt=n.get(Mt).__webglTexture;e.bindTexture(ht,kt),m(ht),e.unbindTexture()}}}const Gt=[],R=[];function ft(C){if(C.samples>0){if(at(C)===!1){const b=C.textures,H=C.width,lt=C.height;let Mt=i.COLOR_BUFFER_BIT;const ht=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(C),Lt=b.length>1;if(Lt)for(let dt=0;dt<b.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let dt=0;dt<b.length;dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Mt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Mt|=i.STENCIL_BUFFER_BIT)),Lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[dt]);const pe=n.get(b[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,H,lt,0,0,H,lt,Mt,i.NEAREST),c===!0&&(Gt.length=0,R.length=0,Gt.push(i.COLOR_ATTACHMENT0+dt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Gt.push(ht),R.push(ht),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Lt)for(let dt=0;dt<b.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,kt.__webglColorRenderbuffer[dt]);const pe=n.get(b[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,pe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function nt(C){return Math.min(s.maxSamples,C.samples)}function at(C){const b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ut(C){const b=r.render.frame;d.get(C)!==b&&(d.set(C,b),C.update())}function Tt(C,b){const H=C.colorSpace,lt=C.format,Mt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==no&&H!==$s&&(Ve.getTransfer(H)===on?(lt!==Oi||Mt!==ys)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function It(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=v,this.setTexture2D=B,this.setTexture2DArray=q,this.setTexture3D=G,this.setTextureCube=et,this.rebindTextures=jt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=at}function Ay(i,t){function e(n,s=$s){let o;const r=Ve.getTransfer(s);if(n===ys)return i.UNSIGNED_BYTE;if(n===Fh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===o1)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===i1)return i.BYTE;if(n===s1)return i.SHORT;if(n===ba)return i.UNSIGNED_SHORT;if(n===Nh)return i.INT;if(n===Co)return i.UNSIGNED_INT;if(n===Zi)return i.FLOAT;if(n===Rr)return i.HALF_FLOAT;if(n===r1)return i.ALPHA;if(n===a1)return i.RGB;if(n===Oi)return i.RGBA;if(n===c1)return i.LUMINANCE;if(n===l1)return i.LUMINANCE_ALPHA;if(n===mr)return i.DEPTH_COMPONENT;if(n===br)return i.DEPTH_STENCIL;if(n===Bh)return i.RED;if(n===zh)return i.RED_INTEGER;if(n===d1)return i.RG;if(n===kh)return i.RG_INTEGER;if(n===Hh)return i.RGBA_INTEGER;if(n===Ac||n===Rc||n===Cc||n===Pc)if(r===on)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Ac)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Ac)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===th||n===eh||n===nh||n===ih)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===th)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===eh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ih)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===sh||n===oh||n===rh)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===sh||n===oh)return r===on?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===rh)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ah||n===ch||n===lh||n===dh||n===hh||n===uh||n===fh||n===ph||n===mh||n===gh||n===_h||n===xh||n===vh||n===wh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===ah)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ch)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===lh)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dh)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===hh)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===uh)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===fh)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ph)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mh)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gh)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===_h)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===xh)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===vh)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wh)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ic||n===yh||n===Mh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Ic)return r===on?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Mh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===h1||n===Sh||n===bh||n===Eh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Ic)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Sh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===bh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Ry extends jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Zt extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Cy={type:"move"};class Td{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const w of t.hand.values()){const p=e.getJointPose(w,n),m=this._getHandJoint(l,w);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,x=.005;l.inputState.pinching&&u>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Py=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Iy=`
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

}`;class Ly{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Fn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ji({vertexShader:Py,fragmentShader:Iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new g(new Te(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Dy extends Io{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,x=null;const w=new Ly,p=e.getContextAttributes();let m=null,M=null;const S=[],T=[],N=new Vt;let L=null;const P=new jn;P.layers.enable(1),P.viewport=new We;const z=new jn;z.layers.enable(2),z.viewport=new We;const V=[P,z],_=new Ry;_.layers.enable(1),_.layers.enable(2);let v=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let vt=S[st];return vt===void 0&&(vt=new Td,S[st]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(st){let vt=S[st];return vt===void 0&&(vt=new Td,S[st]=vt),vt.getGripSpace()},this.getHand=function(st){let vt=S[st];return vt===void 0&&(vt=new Td,S[st]=vt),vt.getHandSpace()};function I(st){const vt=T.indexOf(st.inputSource);if(vt===-1)return;const Pt=S[vt];Pt!==void 0&&(Pt.update(st.inputSource,st.frame,l||r),Pt.dispatchEvent({type:st.type,data:st.inputSource}))}function B(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",q);for(let st=0;st<S.length;st++){const vt=T[st];vt!==null&&(T[st]=null,S[st].disconnect(vt))}v=null,U=null,w.reset(),t.setRenderTarget(m),f=null,u=null,h=null,s=null,M=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){o=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(st){l=st},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",B),s.addEventListener("inputsourceschange",q),p.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(N),s.renderState.layers===void 0){const vt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new to(f.framebufferWidth,f.framebufferHeight,{format:Oi,type:ys,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let vt=null,Pt=null,Ut=null;p.depth&&(Ut=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=p.stencil?br:mr,Pt=p.stencil?Sr:Co);const oe={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:o};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(oe),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new to(u.textureWidth,u.textureHeight,{format:Oi,type:ys,depthTexture:new A1(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function q(st){for(let vt=0;vt<st.removed.length;vt++){const Pt=st.removed[vt],Ut=T.indexOf(Pt);Ut>=0&&(T[Ut]=null,S[Ut].disconnect(Pt))}for(let vt=0;vt<st.added.length;vt++){const Pt=st.added[vt];let Ut=T.indexOf(Pt);if(Ut===-1){for(let jt=0;jt<S.length;jt++)if(jt>=T.length){T.push(Pt),Ut=jt;break}else if(T[jt]===null){T[jt]=Pt,Ut=jt;break}if(Ut===-1)break}const oe=S[Ut];oe&&oe.connect(Pt)}}const G=new k,et=new k;function $(st,vt,Pt){G.setFromMatrixPosition(vt.matrixWorld),et.setFromMatrixPosition(Pt.matrixWorld);const Ut=G.distanceTo(et),oe=vt.projectionMatrix.elements,jt=Pt.projectionMatrix.elements,Ct=oe[14]/(oe[10]-1),Dt=oe[14]/(oe[10]+1),Gt=(oe[9]+1)/oe[5],R=(oe[9]-1)/oe[5],ft=(oe[8]-1)/oe[0],nt=(jt[8]+1)/jt[0],at=Ct*ft,ut=Ct*nt,Tt=Ut/(-ft+nt),It=Tt*-ft;if(vt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(It),st.translateZ(Tt),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),oe[10]===-1)st.projectionMatrix.copy(vt.projectionMatrix),st.projectionMatrixInverse.copy(vt.projectionMatrixInverse);else{const C=Ct+Tt,b=Dt+Tt,H=at-It,lt=ut+(Ut-It),Mt=Gt*Dt/b*C,ht=R*Dt/b*C;st.projectionMatrix.makePerspective(H,lt,Mt,ht,C,b),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function rt(st,vt){vt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(vt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let vt=st.near,Pt=st.far;w.texture!==null&&(w.depthNear>0&&(vt=w.depthNear),w.depthFar>0&&(Pt=w.depthFar)),_.near=z.near=P.near=vt,_.far=z.far=P.far=Pt,(v!==_.near||U!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),v=_.near,U=_.far);const Ut=st.parent,oe=_.cameras;rt(_,Ut);for(let jt=0;jt<oe.length;jt++)rt(oe[jt],Ut);oe.length===2?$(_,P,z):_.projectionMatrix.copy(P.projectionMatrix),mt(st,_,Ut)};function mt(st,vt,Pt){Pt===null?st.matrix.copy(vt.matrixWorld):(st.matrix.copy(Pt.matrixWorld),st.matrix.invert(),st.matrix.multiply(vt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(vt.projectionMatrix),st.projectionMatrixInverse.copy(vt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Er*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(st){c=st,u!==null&&(u.fixedFoveation=st),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=st)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(_)};let xt=null;function Ht(st,vt){if(d=vt.getViewerPose(l||r),x=vt,d!==null){const Pt=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Ut=!1;Pt.length!==_.cameras.length&&(_.cameras.length=0,Ut=!0);for(let jt=0;jt<Pt.length;jt++){const Ct=Pt[jt];let Dt=null;if(f!==null)Dt=f.getViewport(Ct);else{const R=h.getViewSubImage(u,Ct);Dt=R.viewport,jt===0&&(t.setRenderTargetTextures(M,R.colorTexture,u.ignoreDepthValues?void 0:R.depthStencilTexture),t.setRenderTarget(M))}let Gt=V[jt];Gt===void 0&&(Gt=new jn,Gt.layers.enable(jt),Gt.viewport=new We,V[jt]=Gt),Gt.matrix.fromArray(Ct.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Ct.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),jt===0&&(_.matrix.copy(Gt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Ut===!0&&_.cameras.push(Gt)}const oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")){const jt=h.getDepthInformation(Pt[0]);jt&&jt.isValid&&jt.texture&&w.init(t,jt,s.renderState)}}for(let Pt=0;Pt<S.length;Pt++){const Ut=T[Pt],oe=S[Pt];Ut!==null&&oe!==void 0&&oe.update(Ut,vt,l||r)}xt&&xt(st,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),x=null}const ne=new E1;ne.setAnimationLoop(Ht),this.setAnimationLoop=function(st){xt=st},this.dispose=function(){}}}const xo=new Ji,Uy=new Le;function Ny(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,y1(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,S,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),h(p,m)):m.isMeshPhongMaterial?(o(p,m),d(p,m)):m.isMeshStandardMaterial?(o(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,T)):m.isMeshMatcapMaterial?(o(p,m),x(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),w(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,M,S):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ti&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ti&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=t.get(m),S=M.envMap,T=M.envMapRotation;S&&(p.envMap.value=S,xo.copy(T),xo.x*=-1,xo.y*=-1,xo.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(xo.y*=-1,xo.z*=-1),p.envMapRotation.value.setFromMatrix4(Uy.makeRotationFromEuler(xo)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=S*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ti&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function w(p,m){const M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Fy(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,S){const T=S.program;n.uniformBlockBinding(M,T)}function l(M,S){let T=s[M.id];T===void 0&&(x(M),T=d(M),s[M.id]=T,M.addEventListener("dispose",p));const N=S.program;n.updateUBOMapping(M,N);const L=t.render.frame;o[M.id]!==L&&(u(M),o[M.id]=L)}function d(M){const S=h();M.__bindingPointIndex=S;const T=i.createBuffer(),N=M.__size,L=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,N,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,T),T}function h(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const S=s[M.id],T=M.uniforms,N=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let L=0,P=T.length;L<P;L++){const z=Array.isArray(T[L])?T[L]:[T[L]];for(let V=0,_=z.length;V<_;V++){const v=z[V];if(f(v,L,V,N)===!0){const U=v.__offset,I=Array.isArray(v.value)?v.value:[v.value];let B=0;for(let q=0;q<I.length;q++){const G=I[q],et=w(G);typeof G=="number"||typeof G=="boolean"?(v.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,U+B,v.__data)):G.isMatrix3?(v.__data[0]=G.elements[0],v.__data[1]=G.elements[1],v.__data[2]=G.elements[2],v.__data[3]=0,v.__data[4]=G.elements[3],v.__data[5]=G.elements[4],v.__data[6]=G.elements[5],v.__data[7]=0,v.__data[8]=G.elements[6],v.__data[9]=G.elements[7],v.__data[10]=G.elements[8],v.__data[11]=0):(G.toArray(v.__data,B),B+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,v.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,S,T,N){const L=M.value,P=S+"_"+T;if(N[P]===void 0)return typeof L=="number"||typeof L=="boolean"?N[P]=L:N[P]=L.clone(),!0;{const z=N[P];if(typeof L=="number"||typeof L=="boolean"){if(z!==L)return N[P]=L,!0}else if(z.equals(L)===!1)return z.copy(L),!0}return!1}function x(M){const S=M.uniforms;let T=0;const N=16;for(let P=0,z=S.length;P<z;P++){const V=Array.isArray(S[P])?S[P]:[S[P]];for(let _=0,v=V.length;_<v;_++){const U=V[_],I=Array.isArray(U.value)?U.value:[U.value];for(let B=0,q=I.length;B<q;B++){const G=I[B],et=w(G),$=T%N,rt=$%et.boundary,mt=$+rt;T+=rt,mt!==0&&N-mt<et.storage&&(T+=N-mt),U.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=T,T+=et.storage}}}const L=T%N;return L>0&&(T+=N-L),M.__size=T,M.__cache={},this}function w(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function p(M){const S=M.target;S.removeEventListener("dispose",p);const T=r.indexOf(S.__bindingPointIndex);r.splice(T,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete o[S.id]}function m(){for(const M in s)i.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class Oy{constructor(t={}){const{canvas:e=b2(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;const f=new Uint32Array(4),x=new Int32Array(4);let w=null,p=null;const m=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xe,this.toneMapping=Ks,this.toneMappingExposure=1;const S=this;let T=!1,N=0,L=0,P=null,z=-1,V=null;const _=new We,v=new We;let U=null;const I=new se(0);let B=0,q=e.width,G=e.height,et=1,$=null,rt=null;const mt=new We(0,0,q,G),xt=new We(0,0,q,G);let Ht=!1;const ne=new Xh;let st=!1,vt=!1;const Pt=new Le,Ut=new Le,oe=new k,jt=new We,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Dt=!1;function Gt(){return P===null?et:1}let R=n;function ft(A,F){return e.getContext(A,F)}try{const A={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Uh}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),R===null){const F="webgl2";if(R=ft(F,A),R===null)throw ft(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let nt,at,ut,Tt,It,C,b,H,lt,Mt,ht,kt,Lt,dt,pe,At,gt,ct,Et,St,Yt,Bt,ue,Y;function Rt(){nt=new Vv(R),nt.init(),Bt=new Ay(R,nt),at=new Fv(R,nt,t,Bt),ut=new by(R),at.reverseDepthBuffer&&ut.buffers.depth.setReversed(!0),Tt=new Xv(R),It=new ly,C=new Ty(R,nt,ut,It,at,Bt,Tt),b=new Bv(S),H=new Hv(S),lt=new j2(R),ue=new Uv(R,lt),Mt=new Gv(R,lt,Tt,ue),ht=new Yv(R,Mt,lt,Tt),Et=new qv(R,at,C),At=new Ov(It),kt=new cy(S,b,H,nt,at,ue,At),Lt=new Ny(S,It),dt=new hy,pe=new _y(nt),ct=new Dv(S,b,H,ut,ht,u,c),gt=new My(S,ht,at),Y=new Fy(R,Tt,at,ut),St=new Nv(R,nt,Tt),Yt=new Wv(R,nt,Tt),Tt.programs=kt.programs,S.capabilities=at,S.extensions=nt,S.properties=It,S.renderLists=dt,S.shadowMap=gt,S.state=ut,S.info=Tt}Rt();const K=new Dy(S,R);this.xr=K,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const A=nt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=nt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(A){A!==void 0&&(et=A,this.setSize(q,G,!1))},this.getSize=function(A){return A.set(q,G)},this.setSize=function(A,F,Z=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=A,G=F,e.width=Math.floor(A*et),e.height=Math.floor(F*et),Z===!0&&(e.style.width=A+"px",e.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(q*et,G*et).floor()},this.setDrawingBufferSize=function(A,F,Z){q=A,G=F,et=Z,e.width=Math.floor(A*Z),e.height=Math.floor(F*Z),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(_)},this.getViewport=function(A){return A.copy(mt)},this.setViewport=function(A,F,Z,j){A.isVector4?mt.set(A.x,A.y,A.z,A.w):mt.set(A,F,Z,j),ut.viewport(_.copy(mt).multiplyScalar(et).round())},this.getScissor=function(A){return A.copy(xt)},this.setScissor=function(A,F,Z,j){A.isVector4?xt.set(A.x,A.y,A.z,A.w):xt.set(A,F,Z,j),ut.scissor(v.copy(xt).multiplyScalar(et).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(A){ut.setScissorTest(Ht=A)},this.setOpaqueSort=function(A){$=A},this.setTransparentSort=function(A){rt=A},this.getClearColor=function(A){return A.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor.apply(ct,arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha.apply(ct,arguments)},this.clear=function(A=!0,F=!0,Z=!0){let j=0;if(A){let X=!1;if(P!==null){const _t=P.texture.format;X=_t===Hh||_t===kh||_t===zh}if(X){const _t=P.texture.type,Ft=_t===ys||_t===Co||_t===ba||_t===Sr||_t===Fh||_t===Oh,qt=ct.getClearColor(),$t=ct.getClearAlpha(),re=qt.r,he=qt.g,ie=qt.b;Ft?(f[0]=re,f[1]=he,f[2]=ie,f[3]=$t,R.clearBufferuiv(R.COLOR,0,f)):(x[0]=re,x[1]=he,x[2]=ie,x[3]=$t,R.clearBufferiv(R.COLOR,0,x))}else j|=R.COLOR_BUFFER_BIT}F&&(j|=R.DEPTH_BUFFER_BIT,R.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),Z&&(j|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),dt.dispose(),pe.dispose(),It.dispose(),b.dispose(),H.dispose(),ht.dispose(),ue.dispose(),Y.dispose(),kt.dispose(),K.dispose(),K.removeEventListener("sessionstart",Ke),K.removeEventListener("sessionend",Dn),He.stop()};function ot(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const A=Tt.autoReset,F=gt.enabled,Z=gt.autoUpdate,j=gt.needsUpdate,X=gt.type;Rt(),Tt.autoReset=A,gt.enabled=F,gt.autoUpdate=Z,gt.needsUpdate=j,gt.type=X}function tt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function bt(A){const F=A.target;F.removeEventListener("dispose",bt),Wt(F)}function Wt(A){ce(A),It.remove(A)}function ce(A){const F=It.get(A).programs;F!==void 0&&(F.forEach(function(Z){kt.releaseProgram(Z)}),A.isShaderMaterial&&kt.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,Z,j,X,_t){F===null&&(F=Ct);const Ft=X.isMesh&&X.matrixWorld.determinant()<0,qt=Re(A,F,Z,j,X);ut.setMaterial(j,Ft);let $t=Z.index,re=1;if(j.wireframe===!0){if($t=Mt.getWireframeAttribute(Z),$t===void 0)return;re=2}const he=Z.drawRange,ie=Z.attributes.position;let Me=he.start*re,Ee=(he.start+he.count)*re;_t!==null&&(Me=Math.max(Me,_t.start*re),Ee=Math.min(Ee,(_t.start+_t.count)*re)),$t!==null?(Me=Math.max(Me,0),Ee=Math.min(Ee,$t.count)):ie!=null&&(Me=Math.max(Me,0),Ee=Math.min(Ee,ie.count));const ze=Ee-Me;if(ze<0||ze===1/0)return;ue.setup(X,j,qt,Z,$t);let Un,Pe=St;if($t!==null&&(Un=lt.get($t),Pe=Yt,Pe.setIndex(Un)),X.isMesh)j.wireframe===!0?(ut.setLineWidth(j.wireframeLinewidth*Gt()),Pe.setMode(R.LINES)):Pe.setMode(R.TRIANGLES);else if(X.isLine){let ee=j.linewidth;ee===void 0&&(ee=1),ut.setLineWidth(ee*Gt()),X.isLineSegments?Pe.setMode(R.LINES):X.isLineLoop?Pe.setMode(R.LINE_LOOP):Pe.setMode(R.LINE_STRIP)}else X.isPoints?Pe.setMode(R.POINTS):X.isSprite&&Pe.setMode(R.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Pe.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))Pe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const ee=X._multiDrawStarts,rn=X._multiDrawCounts,_e=X._multiDrawCount,pn=$t?lt.get($t).bytesPerElement:1,Xn=It.get(j).currentProgram.getUniforms();for(let dn=0;dn<_e;dn++)Xn.setValue(R,"_gl_DrawID",dn),Pe.render(ee[dn]/pn,rn[dn])}else if(X.isInstancedMesh)Pe.renderInstances(Me,ze,X.count);else if(Z.isInstancedBufferGeometry){const ee=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,rn=Math.min(Z.instanceCount,ee);Pe.renderInstances(Me,ze,rn)}else Pe.render(Me,ze)};function Kt(A,F,Z){A.transparent===!0&&A.side===Oe&&A.forceSinglePass===!1?(A.side=ti,A.needsUpdate=!0,De(A,F,Z),A.side=Qs,A.needsUpdate=!0,De(A,F,Z),A.side=Oe):De(A,F,Z)}this.compile=function(A,F,Z=null){Z===null&&(Z=A),p=pe.get(Z),p.init(F),M.push(p),Z.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),A!==Z&&A.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const j=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const _t=X.material;if(_t)if(Array.isArray(_t))for(let Ft=0;Ft<_t.length;Ft++){const qt=_t[Ft];Kt(qt,Z,X),j.add(qt)}else Kt(_t,Z,X),j.add(_t)}),M.pop(),p=null,j},this.compileAsync=function(A,F,Z=null){const j=this.compile(A,F,Z);return new Promise(X=>{function _t(){if(j.forEach(function(Ft){It.get(Ft).currentProgram.isReady()&&j.delete(Ft)}),j.size===0){X(A);return}setTimeout(_t,10)}nt.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let le=null;function nn(A){le&&le(A)}function Ke(){He.stop()}function Dn(){He.start()}const He=new E1;He.setAnimationLoop(nn),typeof self<"u"&&He.setContext(self),this.setAnimationLoop=function(A){le=A,K.setAnimationLoop(A),A===null?He.stop():He.start()},K.addEventListener("sessionstart",Ke),K.addEventListener("sessionend",Dn),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(F),F=K.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,F,P),p=pe.get(A,M.length),p.init(F),M.push(p),Ut.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ne.setFromProjectionMatrix(Ut),vt=this.localClippingEnabled,st=At.init(this.clippingPlanes,vt),w=dt.get(A,m.length),w.init(),m.push(w),K.enabled===!0&&K.isPresenting===!0){const _t=S.xr.getDepthSensingMesh();_t!==null&&sn(_t,F,-1/0,S.sortObjects)}sn(A,F,0,S.sortObjects),w.finish(),S.sortObjects===!0&&w.sort($,rt),Dt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Dt&&ct.addToRenderList(w,A),this.info.render.frame++,st===!0&&At.beginShadows();const Z=p.state.shadowsArray;gt.render(Z,A,F),st===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=w.opaque,X=w.transmissive;if(p.setupLights(),F.isArrayCamera){const _t=F.cameras;if(X.length>0)for(let Ft=0,qt=_t.length;Ft<qt;Ft++){const $t=_t[Ft];gi(j,X,A,$t)}Dt&&ct.render(A);for(let Ft=0,qt=_t.length;Ft<qt;Ft++){const $t=_t[Ft];En(w,A,$t,$t.viewport)}}else X.length>0&&gi(j,X,A,F),Dt&&ct.render(A),En(w,A,F);P!==null&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(S,A,F),ue.resetDefaultState(),z=-1,V=null,M.pop(),M.length>0?(p=M[M.length-1],st===!0&&At.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?w=m[m.length-1]:w=null};function sn(A,F,Z,j){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ne.intersectsSprite(A)){j&&jt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ut);const Ft=ht.update(A),qt=A.material;qt.visible&&w.push(A,Ft,qt,Z,jt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ne.intersectsObject(A))){const Ft=ht.update(A),qt=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),jt.copy(A.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),jt.copy(Ft.boundingSphere.center)),jt.applyMatrix4(A.matrixWorld).applyMatrix4(Ut)),Array.isArray(qt)){const $t=Ft.groups;for(let re=0,he=$t.length;re<he;re++){const ie=$t[re],Me=qt[ie.materialIndex];Me&&Me.visible&&w.push(A,Ft,Me,Z,jt.z,ie)}}else qt.visible&&w.push(A,Ft,qt,Z,jt.z,null)}}const _t=A.children;for(let Ft=0,qt=_t.length;Ft<qt;Ft++)sn(_t[Ft],F,Z,j)}function En(A,F,Z,j){const X=A.opaque,_t=A.transmissive,Ft=A.transparent;p.setupLightsView(Z),st===!0&&At.setGlobalState(S.clippingPlanes,Z),j&&ut.viewport(_.copy(j)),X.length>0&&Be(X,F,Z),_t.length>0&&Be(_t,F,Z),Ft.length>0&&Be(Ft,F,Z),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function gi(A,F,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new to(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?Rr:ys,minFilter:Ao,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ve.workingColorSpace}));const _t=p.state.transmissionRenderTarget[j.id],Ft=j.viewport||_;_t.setSize(Ft.z,Ft.w);const qt=S.getRenderTarget();S.setRenderTarget(_t),S.getClearColor(I),B=S.getClearAlpha(),B<1&&S.setClearColor(16777215,.5),S.clear(),Dt&&ct.render(Z);const $t=S.toneMapping;S.toneMapping=Ks;const re=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),st===!0&&At.setGlobalState(S.clippingPlanes,j),Be(A,Z,j),C.updateMultisampleRenderTarget(_t),C.updateRenderTargetMipmap(_t),nt.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let ie=0,Me=F.length;ie<Me;ie++){const Ee=F[ie],ze=Ee.object,Un=Ee.geometry,Pe=Ee.material,ee=Ee.group;if(Pe.side===Oe&&ze.layers.test(j.layers)){const rn=Pe.side;Pe.side=ti,Pe.needsUpdate=!0,yn(ze,Z,j,Un,Pe,ee),Pe.side=rn,Pe.needsUpdate=!0,he=!0}}he===!0&&(C.updateMultisampleRenderTarget(_t),C.updateRenderTargetMipmap(_t))}S.setRenderTarget(qt),S.setClearColor(I,B),re!==void 0&&(j.viewport=re),S.toneMapping=$t}function Be(A,F,Z){const j=F.isScene===!0?F.overrideMaterial:null;for(let X=0,_t=A.length;X<_t;X++){const Ft=A[X],qt=Ft.object,$t=Ft.geometry,re=j===null?Ft.material:j,he=Ft.group;qt.layers.test(Z.layers)&&yn(qt,F,Z,$t,re,he)}}function yn(A,F,Z,j,X,_t){A.onBeforeRender(S,F,Z,j,X,_t),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(S,F,Z,j,A,_t),X.transparent===!0&&X.side===Oe&&X.forceSinglePass===!1?(X.side=ti,X.needsUpdate=!0,S.renderBufferDirect(Z,F,j,X,A,_t),X.side=Qs,X.needsUpdate=!0,S.renderBufferDirect(Z,F,j,X,A,_t),X.side=Oe):S.renderBufferDirect(Z,F,j,X,A,_t),A.onAfterRender(S,F,Z,j,X,_t)}function De(A,F,Z){F.isScene!==!0&&(F=Ct);const j=It.get(A),X=p.state.lights,_t=p.state.shadowsArray,Ft=X.state.version,qt=kt.getParameters(A,X.state,_t,F,Z),$t=kt.getProgramCacheKey(qt);let re=j.programs;j.environment=A.isMeshStandardMaterial?F.environment:null,j.fog=F.fog,j.envMap=(A.isMeshStandardMaterial?H:b).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,re===void 0&&(A.addEventListener("dispose",bt),re=new Map,j.programs=re);let he=re.get($t);if(he!==void 0){if(j.currentProgram===he&&j.lightsStateVersion===Ft)return Ae(A,qt),he}else qt.uniforms=kt.getUniforms(A),A.onBeforeCompile(qt,S),he=kt.acquireProgram(qt,$t),re.set($t,he),j.uniforms=qt.uniforms;const ie=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ie.clippingPlanes=At.uniform),Ae(A,qt),j.needsLights=Ce(A),j.lightsStateVersion=Ft,j.needsLights&&(ie.ambientLightColor.value=X.state.ambient,ie.lightProbe.value=X.state.probe,ie.directionalLights.value=X.state.directional,ie.directionalLightShadows.value=X.state.directionalShadow,ie.spotLights.value=X.state.spot,ie.spotLightShadows.value=X.state.spotShadow,ie.rectAreaLights.value=X.state.rectArea,ie.ltc_1.value=X.state.rectAreaLTC1,ie.ltc_2.value=X.state.rectAreaLTC2,ie.pointLights.value=X.state.point,ie.pointLightShadows.value=X.state.pointShadow,ie.hemisphereLights.value=X.state.hemi,ie.directionalShadowMap.value=X.state.directionalShadowMap,ie.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ie.spotShadowMap.value=X.state.spotShadowMap,ie.spotLightMatrix.value=X.state.spotLightMatrix,ie.spotLightMap.value=X.state.spotLightMap,ie.pointShadowMap.value=X.state.pointShadowMap,ie.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=he,j.uniformsList=null,he}function On(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=Dc.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Ae(A,F){const Z=It.get(A);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function Re(A,F,Z,j,X){F.isScene!==!0&&(F=Ct),C.resetTextureUnits();const _t=F.fog,Ft=j.isMeshStandardMaterial?F.environment:null,qt=P===null?S.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:no,$t=(j.isMeshStandardMaterial?H:b).get(j.envMap||Ft),re=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,he=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ie=!!Z.morphAttributes.position,Me=!!Z.morphAttributes.normal,Ee=!!Z.morphAttributes.color;let ze=Ks;j.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ze=S.toneMapping);const Un=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Pe=Un!==void 0?Un.length:0,ee=It.get(j),rn=p.state.lights;if(st===!0&&(vt===!0||A!==V)){const qn=A===V&&j.id===z;At.setState(j,A,qn)}let _e=!1;j.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==rn.state.version||ee.outputColorSpace!==qt||X.isBatchedMesh&&ee.batching===!1||!X.isBatchedMesh&&ee.batching===!0||X.isBatchedMesh&&ee.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&ee.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&ee.instancing===!1||!X.isInstancedMesh&&ee.instancing===!0||X.isSkinnedMesh&&ee.skinning===!1||!X.isSkinnedMesh&&ee.skinning===!0||X.isInstancedMesh&&ee.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ee.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ee.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ee.instancingMorph===!1&&X.morphTexture!==null||ee.envMap!==$t||j.fog===!0&&ee.fog!==_t||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==At.numPlanes||ee.numIntersection!==At.numIntersection)||ee.vertexAlphas!==re||ee.vertexTangents!==he||ee.morphTargets!==ie||ee.morphNormals!==Me||ee.morphColors!==Ee||ee.toneMapping!==ze||ee.morphTargetsCount!==Pe)&&(_e=!0):(_e=!0,ee.__version=j.version);let pn=ee.currentProgram;_e===!0&&(pn=De(j,F,X));let Xn=!1,dn=!1,Dr=!1;const cn=pn.getUniforms(),_i=ee.uniforms;if(ut.useProgram(pn.program)&&(Xn=!0,dn=!0,Dr=!0),j.id!==z&&(z=j.id,dn=!0),Xn||V!==A){at.reverseDepthBuffer?(Pt.copy(A.projectionMatrix),T2(Pt),A2(Pt),cn.setValue(R,"projectionMatrix",Pt)):cn.setValue(R,"projectionMatrix",A.projectionMatrix),cn.setValue(R,"viewMatrix",A.matrixWorldInverse);const qn=cn.map.cameraPosition;qn!==void 0&&qn.setValue(R,oe.setFromMatrixPosition(A.matrixWorld)),at.logarithmicDepthBuffer&&cn.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&cn.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),V!==A&&(V=A,dn=!0,Dr=!0)}if(X.isSkinnedMesh){cn.setOptional(R,X,"bindMatrix"),cn.setOptional(R,X,"bindMatrixInverse");const qn=X.skeleton;qn&&(qn.boneTexture===null&&qn.computeBoneTexture(),cn.setValue(R,"boneTexture",qn.boneTexture,C))}X.isBatchedMesh&&(cn.setOptional(R,X,"batchingTexture"),cn.setValue(R,"batchingTexture",X._matricesTexture,C),cn.setOptional(R,X,"batchingIdTexture"),cn.setValue(R,"batchingIdTexture",X._indirectTexture,C),cn.setOptional(R,X,"batchingColorTexture"),X._colorsTexture!==null&&cn.setValue(R,"batchingColorTexture",X._colorsTexture,C));const Fo=Z.morphAttributes;if((Fo.position!==void 0||Fo.normal!==void 0||Fo.color!==void 0)&&Et.update(X,Z,pn),(dn||ee.receiveShadow!==X.receiveShadow)&&(ee.receiveShadow=X.receiveShadow,cn.setValue(R,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(_i.envMap.value=$t,_i.flipEnvMap.value=$t.isCubeTexture&&$t.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&F.environment!==null&&(_i.envMapIntensity.value=F.environmentIntensity),dn&&(cn.setValue(R,"toneMappingExposure",S.toneMappingExposure),ee.needsLights&&Ue(_i,Dr),_t&&j.fog===!0&&Lt.refreshFogUniforms(_i,_t),Lt.refreshMaterialUniforms(_i,j,et,G,p.state.transmissionRenderTarget[A.id]),Dc.upload(R,On(ee),_i,C)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Dc.upload(R,On(ee),_i,C),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&cn.setValue(R,"center",X.center),cn.setValue(R,"modelViewMatrix",X.modelViewMatrix),cn.setValue(R,"normalMatrix",X.normalMatrix),cn.setValue(R,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const qn=j.uniformsGroups;for(let Oo=0,Fa=qn.length;Oo<Fa;Oo++){const Ur=qn[Oo];Y.update(Ur,pn),Y.bind(Ur,pn)}}return pn}function Ue(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Ce(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,F,Z){It.get(A.texture).__webglTexture=F,It.get(A.depthTexture).__webglTexture=Z;const j=It.get(A);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Z===void 0,j.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,F){const Z=It.get(A);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,Z=0){P=A,N=F,L=Z;let j=!0,X=null,_t=!1,Ft=!1;if(A){const $t=It.get(A);if($t.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(R.FRAMEBUFFER,null),j=!1;else if($t.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if($t.__hasExternalTextures)C.rebindTextures(A,It.get(A.texture).__webglTexture,It.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ie=A.depthTexture;if($t.__boundDepthTexture!==ie){if(ie!==null&&It.has(ie)&&(A.width!==ie.image.width||A.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}const re=A.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Ft=!0);const he=It.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(he[F])?X=he[F][Z]:X=he[F],_t=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?X=It.get(A).__webglMultisampledFramebuffer:Array.isArray(he)?X=he[Z]:X=he,_.copy(A.viewport),v.copy(A.scissor),U=A.scissorTest}else _.copy(mt).multiplyScalar(et).floor(),v.copy(xt).multiplyScalar(et).floor(),U=Ht;if(ut.bindFramebuffer(R.FRAMEBUFFER,X)&&j&&ut.drawBuffers(A,X),ut.viewport(_),ut.scissor(v),ut.setScissorTest(U),_t){const $t=It.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+F,$t.__webglTexture,Z)}else if(Ft){const $t=It.get(A.texture),re=F||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,$t.__webglTexture,Z||0,re)}z=-1},this.readRenderTargetPixels=function(A,F,Z,j,X,_t,Ft){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=It.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(qt=qt[Ft]),qt){ut.bindFramebuffer(R.FRAMEBUFFER,qt);try{const $t=A.texture,re=$t.format,he=$t.type;if(!at.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-j&&Z>=0&&Z<=A.height-X&&R.readPixels(F,Z,j,X,Bt.convert(re),Bt.convert(he),_t)}finally{const $t=P!==null?It.get(P).__webglFramebuffer:null;ut.bindFramebuffer(R.FRAMEBUFFER,$t)}}},this.readRenderTargetPixelsAsync=async function(A,F,Z,j,X,_t,Ft){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=It.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(qt=qt[Ft]),qt){const $t=A.texture,re=$t.format,he=$t.type;if(!at.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=A.width-j&&Z>=0&&Z<=A.height-X){ut.bindFramebuffer(R.FRAMEBUFFER,qt);const ie=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ie),R.bufferData(R.PIXEL_PACK_BUFFER,_t.byteLength,R.STREAM_READ),R.readPixels(F,Z,j,X,Bt.convert(re),Bt.convert(he),0);const Me=P!==null?It.get(P).__webglFramebuffer:null;ut.bindFramebuffer(R.FRAMEBUFFER,Me);const Ee=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await E2(R,Ee,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ie),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,_t),R.deleteBuffer(ie),R.deleteSync(Ee),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,F=null,Z=0){A.isTexture!==!0&&(Lc("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,A=arguments[1]);const j=Math.pow(2,-Z),X=Math.floor(A.image.width*j),_t=Math.floor(A.image.height*j),Ft=F!==null?F.x:0,qt=F!==null?F.y:0;C.setTexture2D(A,0),R.copyTexSubImage2D(R.TEXTURE_2D,Z,0,0,Ft,qt,X,_t),ut.unbindTexture()},this.copyTextureToTexture=function(A,F,Z=null,j=null,X=0){A.isTexture!==!0&&(Lc("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,A=arguments[1],F=arguments[2],X=arguments[3]||0,Z=null);let _t,Ft,qt,$t,re,he;Z!==null?(_t=Z.max.x-Z.min.x,Ft=Z.max.y-Z.min.y,qt=Z.min.x,$t=Z.min.y):(_t=A.image.width,Ft=A.image.height,qt=0,$t=0),j!==null?(re=j.x,he=j.y):(re=0,he=0);const ie=Bt.convert(F.format),Me=Bt.convert(F.type);C.setTexture2D(F,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,F.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,F.unpackAlignment);const Ee=R.getParameter(R.UNPACK_ROW_LENGTH),ze=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Un=R.getParameter(R.UNPACK_SKIP_PIXELS),Pe=R.getParameter(R.UNPACK_SKIP_ROWS),ee=R.getParameter(R.UNPACK_SKIP_IMAGES),rn=A.isCompressedTexture?A.mipmaps[X]:A.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,rn.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,rn.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,qt),R.pixelStorei(R.UNPACK_SKIP_ROWS,$t),A.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,X,re,he,_t,Ft,ie,Me,rn.data):A.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,X,re,he,rn.width,rn.height,ie,rn.data):R.texSubImage2D(R.TEXTURE_2D,X,re,he,_t,Ft,ie,Me,rn),R.pixelStorei(R.UNPACK_ROW_LENGTH,Ee),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ze),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Un),R.pixelStorei(R.UNPACK_SKIP_ROWS,Pe),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ee),X===0&&F.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),ut.unbindTexture()},this.copyTextureToTexture3D=function(A,F,Z=null,j=null,X=0){A.isTexture!==!0&&(Lc("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,j=arguments[1]||null,A=arguments[2],F=arguments[3],X=arguments[4]||0);let _t,Ft,qt,$t,re,he,ie,Me,Ee;const ze=A.isCompressedTexture?A.mipmaps[X]:A.image;Z!==null?(_t=Z.max.x-Z.min.x,Ft=Z.max.y-Z.min.y,qt=Z.max.z-Z.min.z,$t=Z.min.x,re=Z.min.y,he=Z.min.z):(_t=ze.width,Ft=ze.height,qt=ze.depth,$t=0,re=0,he=0),j!==null?(ie=j.x,Me=j.y,Ee=j.z):(ie=0,Me=0,Ee=0);const Un=Bt.convert(F.format),Pe=Bt.convert(F.type);let ee;if(F.isData3DTexture)C.setTexture3D(F,0),ee=R.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)C.setTexture2DArray(F,0),ee=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,F.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,F.unpackAlignment);const rn=R.getParameter(R.UNPACK_ROW_LENGTH),_e=R.getParameter(R.UNPACK_IMAGE_HEIGHT),pn=R.getParameter(R.UNPACK_SKIP_PIXELS),Xn=R.getParameter(R.UNPACK_SKIP_ROWS),dn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,ze.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ze.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,$t),R.pixelStorei(R.UNPACK_SKIP_ROWS,re),R.pixelStorei(R.UNPACK_SKIP_IMAGES,he),A.isDataTexture||A.isData3DTexture?R.texSubImage3D(ee,X,ie,Me,Ee,_t,Ft,qt,Un,Pe,ze.data):F.isCompressedArrayTexture?R.compressedTexSubImage3D(ee,X,ie,Me,Ee,_t,Ft,qt,Un,ze.data):R.texSubImage3D(ee,X,ie,Me,Ee,_t,Ft,qt,Un,Pe,ze),R.pixelStorei(R.UNPACK_ROW_LENGTH,rn),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,_e),R.pixelStorei(R.UNPACK_SKIP_PIXELS,pn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Xn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,dn),X===0&&F.generateMipmaps&&R.generateMipmap(ee),ut.unbindTexture()},this.initRenderTarget=function(A){It.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),ut.unbindTexture()},this.resetState=function(){N=0,L=0,P=null,ut.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gs}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Gh?"display-p3":"srgb",e.unpackColorSpace=Ve.workingColorSpace===Qc?"display-p3":"srgb"}}class Qi{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new se(t),this.near=e,this.far=n}clone(){return new Qi(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class io extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class By{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ah,this.updateRanges=[],this.version=0,this.uuid=Ki()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ki()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Zn=new k;class Xc{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Zn.fromBufferAttribute(this,e),Zn.applyMatrix4(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Zn.fromBufferAttribute(this,e),Zn.applyNormalMatrix(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Zn.fromBufferAttribute(this,e),Zn.transformDirection(t),this.setXYZ(e,Zn.x,Zn.y,Zn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Fi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Xe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Fi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Fi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Fi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Fi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),s=Xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Xe(e,this.array),n=Xe(n,this.array),s=Xe(s,this.array),o=Xe(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new pi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Xc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Ch extends Cr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let rr;const ra=new k,ar=new k,cr=new k,lr=new Vt,aa=new Vt,L1=new Le,pc=new k,ca=new k,mc=new k,pm=new Vt,Ad=new Vt,mm=new Vt;class gm extends wn{constructor(t=new Ch){if(super(),this.isSprite=!0,this.type="Sprite",rr===void 0){rr=new Ln;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new By(e,5);rr.setIndex([0,1,2,0,2,3]),rr.setAttribute("position",new Xc(n,3,0,!1)),rr.setAttribute("uv",new Xc(n,2,3,!1))}this.geometry=rr,this.material=t,this.center=new Vt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ar.setFromMatrixScale(this.matrixWorld),L1.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),cr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ar.multiplyScalar(-cr.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;gc(pc.set(-.5,-.5,0),cr,r,ar,s,o),gc(ca.set(.5,-.5,0),cr,r,ar,s,o),gc(mc.set(.5,.5,0),cr,r,ar,s,o),pm.set(0,0),Ad.set(1,0),mm.set(1,1);let a=t.ray.intersectTriangle(pc,ca,mc,!1,ra);if(a===null&&(gc(ca.set(-.5,.5,0),cr,r,ar,s,o),Ad.set(0,1),a=t.ray.intersectTriangle(pc,mc,ca,!1,ra),a===null))return;const c=t.ray.origin.distanceTo(ra);c<t.near||c>t.far||e.push({distance:c,point:ra.clone(),uv:Si.getInterpolation(ra,pc,ca,mc,pm,Ad,mm,new Vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function gc(i,t,e,n,s,o){lr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(aa.x=o*lr.x-s*lr.y,aa.y=s*lr.x+o*lr.y):aa.copy(lr),i.copy(t),i.x+=aa.x,i.y+=aa.y,i.applyMatrix4(L1)}class zy extends Fn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=ri,d=ri,h,u){super(null,r,a,c,l,d,s,o,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _m extends pi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const dr=new Le,xm=new Le,_c=[],vm=new Lo,ky=new Le,la=new g,da=new Ia;class Rd extends g{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new _m(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ky)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Lo),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,dr),vm.copy(t.boundingBox).applyMatrix4(dr),this.boundingBox.union(vm)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ia),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,dr),da.copy(t.boundingSphere).applyMatrix4(dr),this.boundingSphere.union(da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),da.copy(this.boundingSphere),da.applyMatrix4(n),t.ray.intersectsSphere(da)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,dr),xm.multiplyMatrices(n,dr),la.matrixWorld=xm,la.raycast(t,_c);for(let r=0,a=_c.length;r<a;r++){const c=_c[r];c.instanceId=o,c.object=this,e.push(c)}_c.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new _m(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new zy(new Float32Array(s*this.count),s,this.count,Bh,Zi));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class je extends Fn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ts{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const d=n[s],u=n[s+1]-d,f=(r-d)/u;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new Vt:new k);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new k,s=[],o=[],r=[],a=new k,c=new Le;for(let f=0;f<=t;f++){const x=f/t;s[f]=this.getTangentAt(x,new k)}o[0]=new k,r[0]=new k;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(Pn(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,x))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(Pn(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let x=1;x<=t;x++)o[x].applyMatrix4(c.makeRotationAxis(s[x],f*x)),r[x].crossVectors(s[x],o[x])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Yh extends ts{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Vt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*d-f*h+this.aX,l=u*h+f*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Hy extends Yh{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function $h(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,d,h){let u=(r-o)/l-(a-o)/(l+d)+(a-r)/d,f=(a-r)/d-(c-r)/(d+h)+(c-a)/h;u*=d,f*=d,s(r,a,u,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const xc=new k,Cd=new $h,Pd=new $h,Id=new $h;class D1 extends ts{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%o]:(xc.subVectors(s[0],s[1]).add(s[0]),l=xc);const h=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(xc.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=xc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(h),f),w=Math.pow(h.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(d),f);w<1e-4&&(w=1),x<1e-4&&(x=w),p<1e-4&&(p=w),Cd.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,x,w,p),Pd.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,x,w,p),Id.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,x,w,p)}else this.curveType==="catmullrom"&&(Cd.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),Pd.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),Id.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return n.set(Cd.calc(c),Pd.calc(c),Id.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function wm(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function Vy(i,t){const e=1-i;return e*e*t}function Gy(i,t){return 2*(1-i)*i*t}function Wy(i,t){return i*i*t}function va(i,t,e,n){return Vy(i,t)+Gy(i,e)+Wy(i,n)}function Xy(i,t){const e=1-i;return e*e*e*t}function qy(i,t){const e=1-i;return 3*e*e*i*t}function Yy(i,t){return 3*(1-i)*i*i*t}function $y(i,t){return i*i*i*t}function wa(i,t,e,n,s){return Xy(i,t)+qy(i,e)+Yy(i,n)+$y(i,s)}class U1 extends ts{constructor(t=new Vt,e=new Vt,n=new Vt,s=new Vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Vt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(wa(t,s.x,o.x,r.x,a.x),wa(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zy extends ts{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(wa(t,s.x,o.x,r.x,a.x),wa(t,s.y,o.y,r.y,a.y),wa(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class N1 extends ts{constructor(t=new Vt,e=new Vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Vt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ky extends ts{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class F1 extends ts{constructor(t=new Vt,e=new Vt,n=new Vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Vt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(va(t,s.x,o.x,r.x),va(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jy extends ts{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(va(t,s.x,o.x,r.x),va(t,s.y,o.y,r.y),va(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class O1 extends ts{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Vt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],d=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(wm(a,c.x,l.x,d.x,h.x),wm(a,c.y,l.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Vt().fromArray(s))}return this}}var ym=Object.freeze({__proto__:null,ArcCurve:Hy,CatmullRomCurve3:D1,CubicBezierCurve:U1,CubicBezierCurve3:Zy,EllipseCurve:Yh,LineCurve:N1,LineCurve3:Ky,QuadraticBezierCurve:F1,QuadraticBezierCurve3:Jy,SplineCurve:O1});class jy extends ts{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ym[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new ym[s.type]().fromJSON(s))}return this}}class Qy extends jy{constructor(t){super(),this.type="Path",this.currentPoint=new Vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new N1(this.currentPoint.clone(),new Vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new F1(this.currentPoint.clone(),new Vt(t,e),new Vt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new U1(this.currentPoint.clone(),new Vt(t,e),new Vt(n,s),new Vt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new O1(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new Yh(t,e,n,s,o,r,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Zh extends Ln{constructor(t=[new Vt(0,-.5),new Vt(.5,0),new Vt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Pn(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],d=1/e,h=new k,u=new Vt,f=new k,x=new k,w=new k;let p=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-p,f.z=m*0,w.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(w.x,w.y,w.z);break;default:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.x+=w.x,f.y+=w.y,f.z+=w.z,f.normalize(),c.push(f.x,f.y,f.z),w.copy(x)}for(let M=0;M<=e;M++){const S=n+M*d*s,T=Math.sin(S),N=Math.cos(S);for(let L=0;L<=t.length-1;L++){h.x=t[L].x*T,h.y=t[L].y,h.z=t[L].x*N,r.push(h.x,h.y,h.z),u.x=M/e,u.y=L/(t.length-1),a.push(u.x,u.y);const P=c[3*L+0]*T,z=c[3*L+1],V=c[3*L+0]*N;l.push(P,z,V)}}for(let M=0;M<e;M++)for(let S=0;S<t.length-1;S++){const T=S+M*t.length,N=T,L=T+t.length,P=T+t.length+1,z=T+1;o.push(N,L,z),o.push(P,z,L)}this.setIndex(o),this.setAttribute("position",new $e(r,3)),this.setAttribute("uv",new $e(a,2)),this.setAttribute("normal",new $e(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Zh(t.points,t.segments,t.phiStart,t.phiLength)}}class fi extends Zh{constructor(t=1,e=1,n=4,s=8){const o=new Qy;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new fi(t.radius,t.length,t.capSegments,t.radialSegments)}}class bi extends Ln{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new k,d=new Vt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=n+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(r[u]/t+1)/2,d.y=(r[u+1]/t+1)/2,c.push(d.x,d.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new $e(r,3)),this.setAttribute("normal",new $e(a,3)),this.setAttribute("uv",new $e(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class it extends Ln{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const d=[],h=[],u=[],f=[];let x=0;const w=[],p=n/2;let m=0;M(),r===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(d),this.setAttribute("position",new $e(h,3)),this.setAttribute("normal",new $e(u,3)),this.setAttribute("uv",new $e(f,2));function M(){const T=new k,N=new k;let L=0;const P=(e-t)/n;for(let z=0;z<=o;z++){const V=[],_=z/o,v=_*(e-t)+t;for(let U=0;U<=s;U++){const I=U/s,B=I*c+a,q=Math.sin(B),G=Math.cos(B);N.x=v*q,N.y=-_*n+p,N.z=v*G,h.push(N.x,N.y,N.z),T.set(q,P,G).normalize(),u.push(T.x,T.y,T.z),f.push(I,1-_),V.push(x++)}w.push(V)}for(let z=0;z<s;z++)for(let V=0;V<o;V++){const _=w[V][z],v=w[V+1][z],U=w[V+1][z+1],I=w[V][z+1];t>0&&(d.push(_,v,I),L+=3),e>0&&(d.push(v,U,I),L+=3)}l.addGroup(m,L,0),m+=L}function S(T){const N=x,L=new Vt,P=new k;let z=0;const V=T===!0?t:e,_=T===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,p*_,0),u.push(0,_,0),f.push(.5,.5),x++;const v=x;for(let U=0;U<=s;U++){const B=U/s*c+a,q=Math.cos(B),G=Math.sin(B);P.x=V*G,P.y=p*_,P.z=V*q,h.push(P.x,P.y,P.z),u.push(0,_,0),L.x=q*.5+.5,L.y=G*.5*_+.5,f.push(L.x,L.y),x++}for(let U=0;U<s;U++){const I=N+U,B=v+U;T===!0?d.push(B,B+1,I):d.push(B+1,B,I),z+=3}l.addGroup(m,z,T===!0?1:2),m+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new it(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gn extends it{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Gn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Kh extends Ln{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),d(),this.setAttribute("position",new $e(o,3)),this.setAttribute("normal",new $e(o.slice(),3)),this.setAttribute("uv",new $e(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const S=new k,T=new k,N=new k;for(let L=0;L<e.length;L+=3)f(e[L+0],S),f(e[L+1],T),f(e[L+2],N),c(S,T,N,M)}function c(M,S,T,N){const L=N+1,P=[];for(let z=0;z<=L;z++){P[z]=[];const V=M.clone().lerp(T,z/L),_=S.clone().lerp(T,z/L),v=L-z;for(let U=0;U<=v;U++)U===0&&z===L?P[z][U]=V:P[z][U]=V.clone().lerp(_,U/v)}for(let z=0;z<L;z++)for(let V=0;V<2*(L-z)-1;V++){const _=Math.floor(V/2);V%2===0?(u(P[z][_+1]),u(P[z+1][_]),u(P[z][_])):(u(P[z][_+1]),u(P[z+1][_+1]),u(P[z+1][_]))}}function l(M){const S=new k;for(let T=0;T<o.length;T+=3)S.x=o[T+0],S.y=o[T+1],S.z=o[T+2],S.normalize().multiplyScalar(M),o[T+0]=S.x,o[T+1]=S.y,o[T+2]=S.z}function d(){const M=new k;for(let S=0;S<o.length;S+=3){M.x=o[S+0],M.y=o[S+1],M.z=o[S+2];const T=p(M)/2/Math.PI+.5,N=m(M)/Math.PI+.5;r.push(T,1-N)}x(),h()}function h(){for(let M=0;M<r.length;M+=6){const S=r[M+0],T=r[M+2],N=r[M+4],L=Math.max(S,T,N),P=Math.min(S,T,N);L>.9&&P<.1&&(S<.2&&(r[M+0]+=1),T<.2&&(r[M+2]+=1),N<.2&&(r[M+4]+=1))}}function u(M){o.push(M.x,M.y,M.z)}function f(M,S){const T=M*3;S.x=t[T+0],S.y=t[T+1],S.z=t[T+2]}function x(){const M=new k,S=new k,T=new k,N=new k,L=new Vt,P=new Vt,z=new Vt;for(let V=0,_=0;V<o.length;V+=9,_+=6){M.set(o[V+0],o[V+1],o[V+2]),S.set(o[V+3],o[V+4],o[V+5]),T.set(o[V+6],o[V+7],o[V+8]),L.set(r[_+0],r[_+1]),P.set(r[_+2],r[_+3]),z.set(r[_+4],r[_+5]),N.copy(M).add(S).add(T).divideScalar(3);const v=p(N);w(L,_+0,M,v),w(P,_+2,S,v),w(z,_+4,T,v)}}function w(M,S,T,N){N<0&&M.x===1&&(r[S]=M.x-1),T.x===0&&T.z===0&&(r[S]=N/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kh(t.vertices,t.indices,t.radius,t.details)}}class el extends Kh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new el(t.radius,t.detail)}}class Do extends Ln{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],d=[];let h=t;const u=(e-t)/s,f=new k,x=new Vt;for(let w=0;w<=s;w++){for(let p=0;p<=n;p++){const m=o+p/n*r;f.x=h*Math.cos(m),f.y=h*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,d.push(x.x,x.y)}h+=u}for(let w=0;w<s;w++){const p=w*(n+1);for(let m=0;m<n;m++){const M=m+p,S=M,T=M+n+1,N=M+n+2,L=M+1;a.push(S,T,L),a.push(T,N,L)}}this.setIndex(a),this.setAttribute("position",new $e(c,3)),this.setAttribute("normal",new $e(l,3)),this.setAttribute("uv",new $e(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Do(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Xt extends Ln{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const d=[],h=new k,u=new k,f=[],x=[],w=[],p=[];for(let m=0;m<=n;m++){const M=[],S=m/n;let T=0;m===0&&r===0?T=.5/e:m===n&&c===Math.PI&&(T=-.5/e);for(let N=0;N<=e;N++){const L=N/e;h.x=-t*Math.cos(s+L*o)*Math.sin(r+S*a),h.y=t*Math.cos(r+S*a),h.z=t*Math.sin(s+L*o)*Math.sin(r+S*a),x.push(h.x,h.y,h.z),u.copy(h).normalize(),w.push(u.x,u.y,u.z),p.push(L+T,1-S),M.push(l++)}d.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const S=d[m][M+1],T=d[m][M],N=d[m+1][M],L=d[m+1][M+1];(m!==0||r>0)&&f.push(S,T,L),(m!==n-1||c<Math.PI)&&f.push(T,N,L)}this.setIndex(f),this.setAttribute("position",new $e(x,3)),this.setAttribute("normal",new $e(w,3)),this.setAttribute("uv",new $e(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class In extends Ln{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],d=new k,h=new k,u=new k;for(let f=0;f<=n;f++)for(let x=0;x<=s;x++){const w=x/s*o,p=f/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(w),h.y=(t+e*Math.cos(p))*Math.sin(w),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),d.x=t*Math.cos(w),d.y=t*Math.sin(w),u.subVectors(h,d).normalize(),c.push(u.x,u.y,u.z),l.push(x/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=s;x++){const w=(s+1)*f+x-1,p=(s+1)*(f-1)+x-1,m=(s+1)*(f-1)+x,M=(s+1)*f+x;r.push(w,p,M),r.push(p,m,M)}this.setIndex(r),this.setAttribute("position",new $e(a,3)),this.setAttribute("normal",new $e(c,3)),this.setAttribute("uv",new $e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new In(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Jt extends Cr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=u1,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function vc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function tM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function eM(i){function t(s,o){return i[s]-i[o]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Mm(i,t,e){const n=i.length,s=new i.constructor(n);for(let o=0,r=0;r!==n;++o){const a=e[o]*t;for(let c=0;c!==t;++c)s[r++]=i[a+c]}return s}function B1(i,t,e,n){let s=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[s++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(t.push(o.time),e.push.apply(e,r)),o=i[s++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(t.push(o.time),r.toArray(e,e.length)),o=i[s++];while(o!==void 0);else do r=o[n],r!==void 0&&(t.push(o.time),e.push(r)),o=i[s++];while(o!==void 0)}class nl{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],o=e[n-1];t:{e:{let r;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=e[++n],t<s)break e}r=e.length;break n}if(!(t>=o)){const a=e[1];t<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=e[--n-1],t>=o)break e}r=n,n=0;break n}break t}for(;n<r;){const a=n+r>>>1;t<e[a]?r=a:n=a+1}if(s=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s;for(let r=0;r!==s;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class nM extends nl{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:hr,endingEnd:hr}}intervalChanged_(t,e,n){const s=this.parameterPositions;let o=t-2,r=t+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case ur:o=t,a=2*e-n;break;case kc:o=s.length-2,a=e+s[o]-s[o+1];break;default:o=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case ur:r=t,c=2*n-e;break;case kc:r=1,c=n+s[1]-s[0];break;default:r=t-1,c=e}const l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=o*d,this._offsetNext=r*d}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),w=x*x,p=w*x,m=-u*p+2*u*w-u*x,M=(1+u)*p+(-1.5-2*u)*w+(-.5+u)*x+1,S=(-1-f)*p+(1.5+f)*w+.5*x,T=f*p-f*w;for(let N=0;N!==a;++N)o[N]=m*r[d+N]+M*r[l+N]+S*r[c+N]+T*r[h+N];return o}}class z1 extends nl{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),h=1-d;for(let u=0;u!==a;++u)o[u]=r[l+u]*h+r[c+u]*d;return o}}class iM extends nl{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class es{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vc(e,this.TimeBufferType),this.values=vc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vc(t.times,Array),values:vc(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new iM(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new z1(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nM(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case zc:e=this.InterpolantFactoryMethodDiscrete;break;case Th:e=this.InterpolantFactoryMethodLinear;break;case jl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zc;case this.InterpolantFactoryMethodLinear:return Th;case this.InterpolantFactoryMethodSmooth:return jl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let o=0,r=s-1;for(;o!==s&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),t=!1;break}r=c}if(s!==void 0&&tM(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===jl,o=t.length-1;let r=1;for(let a=1;a<o;++a){let c=!1;const l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{const h=a*n,u=h-n,f=h+n;for(let x=0;x!==n;++x){const w=e[h+x];if(w!==e[u+x]||w!==e[f+x]){c=!0;break}}}if(c){if(a!==r){t[r]=t[a];const h=a*n,u=r*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)e[c+l]=e[a+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}es.prototype.TimeBufferType=Float32Array;es.prototype.ValueBufferType=Float32Array;es.prototype.DefaultInterpolation=Th;class Ir extends es{constructor(t,e,n){super(t,e,n)}}Ir.prototype.ValueTypeName="bool";Ir.prototype.ValueBufferType=Array;Ir.prototype.DefaultInterpolation=zc;Ir.prototype.InterpolantFactoryMethodLinear=void 0;Ir.prototype.InterpolantFactoryMethodSmooth=void 0;class k1 extends es{}k1.prototype.ValueTypeName="color";class Ta extends es{}Ta.prototype.ValueTypeName="number";class sM extends nl{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e);let l=t*a;for(let d=l+a;l!==d;l+=4)vs.slerpFlat(o,0,r,l-a,r,l,c);return o}}class il extends es{InterpolantFactoryMethodLinear(t){return new sM(this.times,this.values,this.getValueSize(),t)}}il.prototype.ValueTypeName="quaternion";il.prototype.InterpolantFactoryMethodSmooth=void 0;class Lr extends es{constructor(t,e,n){super(t,e,n)}}Lr.prototype.ValueTypeName="string";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=zc;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;class qc extends es{}qc.prototype.ValueTypeName="vector";class ya{constructor(t="",e=-1,n=[],s=Vh){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Ki(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let r=0,a=n.length;r!==a;++r)e.push(rM(n[r]).scale(s));const o=new this(t.name,t.duration,e,t.blendMode);return o.uuid=t.uuid,o}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let o=0,r=n.length;o!==r;++o)e.push(es.toJSON(n[o]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const o=e.length,r=[];for(let a=0;a<o;a++){let c=[],l=[];c.push((a+o-1)%o,a,(a+1)%o),l.push(0,1,0);const d=eM(c);c=Mm(c,1,d),l=Mm(l,1,d),!s&&c[0]===0&&(c.push(o),l.push(l[0])),r.push(new Ta(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],d=l.name.match(o);if(d&&d.length>1){const h=d[1];let u=s[h];u||(s[h]=u=[]),u.push(l)}}const r=[];for(const a in s)r.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return r}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,f,x,w){if(f.length!==0){const p=[],m=[];B1(f,p,m,x),p.length!==0&&w.push(new h(u,p,m))}},s=[],o=t.name||"default",r=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let h=0;h<l.length;h++){const u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let x;for(x=0;x<u.length;x++)if(u[x].morphTargets)for(let w=0;w<u[x].morphTargets.length;w++)f[u[x].morphTargets[w]]=-1;for(const w in f){const p=[],m=[];for(let M=0;M!==u[x].morphTargets.length;++M){const S=u[x];p.push(S.time),m.push(S.morphTarget===w?1:0)}s.push(new Ta(".morphTargetInfluence["+w+"]",p,m))}c=f.length*r}else{const f=".bones["+e[h].name+"]";n(qc,f+".position",u,"pos",s),n(il,f+".quaternion",u,"rot",s),n(qc,f+".scale",u,"scl",s)}}return s.length===0?null:new this(o,c,s,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const o=this.tracks[n];e=Math.max(e,o.times[o.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function oM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ta;case"vector":case"vector2":case"vector3":case"vector4":return qc;case"color":return k1;case"quaternion":return il;case"bool":case"boolean":return Ir;case"string":return Lr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function rM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=oM(i.type);if(i.times===void 0){const e=[],n=[];B1(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const Sm={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class aM{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,o===!1&&s.onStart!==void 0&&s.onStart(d,r,a),o=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){const f=l[h],x=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return x}return null}}}const cM=new aM;class Jh{constructor(t){this.manager=t!==void 0?t:cM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Jh.DEFAULT_MATERIAL_NAME="__DEFAULT";class lM extends Jh{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Sm.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=Ea("img");function c(){d(),Sm.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(h){d(),s&&s(h),o.manager.itemError(t),o.manager.itemEnd(t)}function d(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class Aa extends Jh{constructor(t){super(t)}load(t,e,n,s){const o=new Fn,r=new lM(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class La extends wn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class so extends La{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ld=new Le,bm=new k,Em=new k;class jh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xh,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;bm.setFromMatrixPosition(t.matrixWorld),e.position.copy(bm),Em.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Em),e.updateMatrixWorld(),Ld.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ld),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ld)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class dM extends jh{constructor(){super(new jn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Er*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Ph extends La{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new dM}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Tm=new Le,ha=new k,Dd=new k;class hM extends jh{constructor(){super(new jn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Vt(4,2),this._viewportCount=6,this._viewports=[new We(2,1,1,1),new We(0,1,1,1),new We(3,1,1,1),new We(1,1,1,1),new We(3,0,1,1),new We(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),ha.setFromMatrixPosition(t.matrixWorld),n.position.copy(ha),Dd.copy(n.position),Dd.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Dd),n.updateMatrixWorld(),s.makeTranslation(-ha.x,-ha.y,-ha.z),Tm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tm)}}class Ye extends La{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hM}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class uM extends jh{constructor(){super(new T1(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Da extends La{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new uM}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Ua extends La{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class fM{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Am(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Am();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Am(){return performance.now()}class pM{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,o,r;switch(e){case"quaternion":s=this._slerp,o=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,o=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,o=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=o,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,s=this.valueSize,o=t*s+s;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==s;++a)n[o+a]=n[a];r=e}else{r+=e;const a=e/r;this._mixBufferRegion(n,o,0,a,s)}this.cumulativeWeight=r}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,s=t*e+e,o=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,o<1){const c=e*this._origIndex;this._mixBufferRegion(n,s,c,1-o,e)}r>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let o=n,r=s;o!==r;++o)e[o]=e[s+o%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,o){if(s>=.5)for(let r=0;r!==o;++r)t[e+r]=t[n+r]}_slerp(t,e,n,s){vs.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,o){const r=this._workIndex*o;vs.multiplyQuaternionsFlat(t,r,t,e,t,n),vs.slerpFlat(t,e,t,e,t,r,s)}_lerp(t,e,n,s,o){const r=1-s;for(let a=0;a!==o;++a){const c=e+a;t[c]=t[c]*r+t[n+a]*s}}_lerpAdditive(t,e,n,s,o){for(let r=0;r!==o;++r){const a=e+r;t[a]=t[a]+t[n+r]*s}}}const Qh="\\[\\]\\.:\\/",mM=new RegExp("["+Qh+"]","g"),tu="[^"+Qh+"]",gM="[^"+Qh.replace("\\.","")+"]",_M=/((?:WC+[\/:])*)/.source.replace("WC",tu),xM=/(WCOD+)?/.source.replace("WCOD",gM),vM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tu),wM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tu),yM=new RegExp("^"+_M+xM+vM+wM+"$"),MM=["material","materials","bones","map"];class SM{constructor(t,e,n){const s=n||qe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class qe{constructor(t,e,n){this.path=e,this.parsedPath=n||qe.parseTrackName(e),this.node=qe.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new qe.Composite(t,e,n):new qe(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(mM,"")}static parseTrackName(t){const e=yM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const o=n.nodeName.substring(s+1);MM.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let o=e.propertyIndex;if(t||(t=qe.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const r=t[s];if(r===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}qe.Composite=SM;qe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};qe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};qe.prototype.GetterByBindingType=[qe.prototype._getValue_direct,qe.prototype._getValue_array,qe.prototype._getValue_arrayElement,qe.prototype._getValue_toArray];qe.prototype.SetterByBindingTypeAndVersioning=[[qe.prototype._setValue_direct,qe.prototype._setValue_direct_setNeedsUpdate,qe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_array,qe.prototype._setValue_array_setNeedsUpdate,qe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_arrayElement,qe.prototype._setValue_arrayElement_setNeedsUpdate,qe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[qe.prototype._setValue_fromArray,qe.prototype._setValue_fromArray_setNeedsUpdate,qe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class bM{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;const o=e.tracks,r=o.length,a=new Array(r),c={endingStart:hr,endingEnd:hr};for(let l=0;l!==r;++l){const d=o[l].createInterpolant(null);a[l]=d,d.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Zg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const s=this._clip.duration,o=t._clip.duration,r=o/s,a=s/o;t.warp(1,r,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const s=this._mixer,o=s.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=o,c[1]=o+n,l[0]=t/r,l[1]=e/r,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}const o=this._startTime;if(o!==null){const c=(t-o)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const r=this._updateTime(e),a=this._updateWeight(t);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Jg:for(let d=0,h=c.length;d!==h;++d)c[d].evaluate(r),l[d].accumulateAdditive(a);break;case Vh:default:for(let d=0,h=c.length;d!==h;++d)c[d].evaluate(r),l[d].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let s=this.time+t,o=this._loopCount;const r=n===Kg;if(t===0)return o===-1?s:r&&(o&1)===1?e-s:s;if(n===$g){o===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(o===-1&&(t>=0?(o=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),s>=e||s<0){const a=Math.floor(s/e);s-=e*a,o+=Math.abs(a);const c=this.repetitions-o;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,r)}else this._setEndings(!1,!1,r);this._loopCount=o,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(r&&(o&1)===1)return e-s}return s}_setEndings(t,e,n){const s=this._interpolantSettings;n?(s.endingStart=ur,s.endingEnd=ur):(t?s.endingStart=this.zeroSlopeAtStart?ur:hr:s.endingStart=kc,e?s.endingEnd=this.zeroSlopeAtEnd?ur:hr:s.endingEnd=kc)}_scheduleFading(t,e,n){const s=this._mixer,o=s.time;let r=this._weightInterpolant;r===null&&(r=s._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,c=r.sampleValues;return a[0]=o,c[0]=e,a[1]=o+t,c[1]=n,this}}const EM=new Float32Array(1);class TM extends Io{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,s=t._clip.tracks,o=s.length,r=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let d=l[c];d===void 0&&(d={},l[c]=d);for(let h=0;h!==o;++h){const u=s[h],f=u.name;let x=d[f];if(x!==void 0)++x.referenceCount,r[h]=x;else{if(x=r[h],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,c,f));continue}const w=e&&e._propertyBindings[h].binding.parsedPath;x=new pM(qe.create(n,f,w),u.ValueTypeName,u.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,c,f),r[h]=x}a[h].resultBuffer=x.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,s=t._clip.uuid,o=this._actionsByClip[s];this._bindAction(t,o&&o.knownActions[0]),this._addInactiveAction(t,s,n)}const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];o.useCount++===0&&(this._lendBinding(o),o.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.useCount===0&&(o.restoreOriginalState(),this._takeBackBinding(o))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const s=this._actions,o=this._actionsByClip;let r=o[e];if(r===void 0)r={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,o[e]=r;else{const a=r.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),r.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;const o=t._clip.uuid,r=this._actionsByClip,a=r[o],c=a.knownActions,l=c[c.length-1],d=t._byClipCacheIndex;l._byClipCacheIndex=d,c[d]=l,c.pop(),t._byClipCacheIndex=null;const h=a.actionByRoot,u=(t._localRoot||this._root).uuid;delete h[u],c.length===0&&delete r[o],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.referenceCount===0&&this._removeInactiveBinding(o)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_addInactiveBinding(t,e,n){const s=this._bindingsByRootAndName,o=this._bindings;let r=s[e];r===void 0&&(r={},s[e]=r),r[n]=t,t._cacheIndex=o.length,o.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,s=n.rootNode.uuid,o=n.path,r=this._bindingsByRootAndName,a=r[s],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[o],Object.keys(a).length===0&&delete r[s]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new z1(new Float32Array(2),new Float32Array(2),1,EM),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,o=e[s];t.__cacheIndex=s,e[s]=t,o.__cacheIndex=n,e[n]=o}clipAction(t,e,n){const s=e||this._root,o=s.uuid;let r=typeof t=="string"?ya.findByName(s,t):t;const a=r!==null?r.uuid:t,c=this._actionsByClip[a];let l=null;if(n===void 0&&(r!==null?n=r.blendMode:n=Vh),c!==void 0){const h=c.actionByRoot[o];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],r===null&&(r=l._clip)}if(r===null)return null;const d=new bM(this,r,e,n);return this._bindAction(d,l),this._addInactiveAction(d,a,o),d}existingAction(t,e){const n=e||this._root,s=n.uuid,o=typeof t=="string"?ya.findByName(n,t):t,r=o?o.uuid:t,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,s=this.time+=t,o=Math.sign(t),r=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(s,t,o,r);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(r);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,s=this._actionsByClip,o=s[n];if(o!==void 0){const r=o.knownActions;for(let a=0,c=r.length;a!==c;++a){const l=r[a];this._deactivateAction(l);const d=l._cacheIndex,h=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=d,e[d]=h,e.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const r in n){const a=n[r].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,o=s[e];if(o!==void 0)for(const r in o){const a=o[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Uh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Uh);const Js=[{id:"cinema",facade:"art/facade_cinema.webp",interior:"art/int_cinema.webp",name:"سينما ليدو",blurb:"قلب البلد. سينما ليدو على الطريق، والفيلم اللي معروض اسمه «حدوتة».",x:0,z:-16,radius:14,enterLabel:"ادخل القاعة",hotspotLabel:"اتفرج على «حدوتة»",tour:1},{id:"gem",facade:"art/facade_gem.webp",interior:"art/int_museum.webp",name:"المتحف المصري الكبير",blurb:"المتحف بواجهته العالية، والأهرامات وراه على طول.",x:86,z:-64,radius:18,enterLabel:"ادخل القاعات",hotspotLabel:"شوف القناع الذهبي",tour:2},{id:"pyramids",facade:"art/facade_pyramids.webp",interior:"art/int_pyramid.webp",name:"الأهرامات",blurb:"تلات أهرام في الرملة، والقعدة هناك هادية والهوا حلو.",x:90,z:-150,radius:30,enterLabel:"ادخل الهرم",hotspotLabel:"افتح حجرة الملك",tour:3},{id:"mosque",facade:"art/facade_mosque.webp",interior:"art/int_mosque.webp",name:"مسجد نوري خطاب",blurb:"مسجد نوري خطاب بقبته ومنارتين، وساحته واسعة.",x:-56,z:-26,radius:14,enterLabel:"ادخل الجامع",hotspotLabel:"اقرا الفاتحة",tour:4},{id:"uni",facade:"art/facade_uni.webp",name:"جامعة الأزهر",blurb:"جامعة الأزهر بأقواسها وأروقتها، والمدينة الجامعية جنبها.",x:45,z:56,radius:16,enterLabel:"ادخل الجامعة",hotspotLabel:"اقعد في الحوش",tour:5},{id:"dorm",facade:"art/facade_dorm.webp",interior:"art/int_dorm.webp",name:"المدينة الجامعية",blurb:"المدينة الجامعية: عمارة طويلة بنور وبلكونات وشبابيك كتير.",x:95,z:42,radius:14,enterLabel:"ادخل الأوضة",hotspotLabel:"ذاكر شوية",tour:6},{id:"ashrafco",facade:"art/facade_ashrafco.webp",name:"أشرفكو للدهانات",blurb:"أشرفكو للدهانات: مخزن وعلب ألوان ورشّة، وريحة بوية حلوة.",x:24,z:74,radius:12,enterLabel:"ادخل المخزن",hotspotLabel:"اختار لون",tour:7},{id:"villa",facade:"art/facade_villa.webp",name:"فيلا إيمان",blurb:"البيت. فيلا واسعة بحوش وشجر وحمام سباحة، وإيمان قاعدة مستنياك.",x:-58,z:70,radius:16,enterLabel:"ادخل البيت",hotspotLabel:"قعدة في الحوش",tour:8},{id:"cafe",facade:"art/facade_cafe.webp",interior:"art/int_cafe.webp",name:"كافيه إيمي",blurb:"كافيه إيمي على الناصية: طربيزات برة وقعدة هادية مع إيمي.",x:-74,z:20,radius:12,enterLabel:"اقعد في الكافيه",hotspotLabel:"اطلب حاجة ساقعة",tour:9},{id:"park",facade:"art/facade_park.webp",interior:"art/int_park.webp",name:"مدينة الملاهي",blurb:"مدينة الملاهي: عجلة كبيرة بتلف، كاروسيل، وقطار صغير بيلف حوالين الحديقة.",x:-104,z:-58,radius:20,enterLabel:"ادخل المدينة",hotspotLabel:"اركب العجلة",tour:10},{id:"mall",facade:"art/facade_mall.webp",interior:"art/int_mall.webp",name:"مول إيمي",blurb:"مول إيمي: هدوم وإكسسوارات تلبّسها لإيمي وتغيّر شكلها.",x:26,z:130,radius:15,enterLabel:"ادخل المول",hotspotLabel:"غيّر هدوم إيمي",tour:11},{id:"nile",facade:"art/facade_nile.webp",interior:"art/int_nile.webp",name:"مرسى النيل",blurb:"مرسى النيل: فلوكة بشراع تلف بيها وتشوف المعالم من المية.",x:122,z:44,radius:14,enterLabel:"اركب الفلوكة",hotspotLabel:"لفة في النيل",tour:12},{id:"party",facade:"art/facade_party.webp",interior:"art/int_party.webp",name:"حفلة وسط البلد",blurb:"حفلة وسط البلد: مسرح وكشافات وحاجات ملوّنة، والدنيا بتبقى ليل.",x:9,z:16,radius:13,enterLabel:"ادخل الحفلة",hotspotLabel:"اطلع على المسرح",tour:13},{id:"rest",facade:"art/facade_rest.webp",interior:"art/int_rest.webp",name:"مطعم إيمي",blurb:"مطعم إيمي: افتح المطعم، استقبل الزباين، وخلّيه من مطعم صغير لمشهور.",x:-40,z:128,radius:14,enterLabel:"ادخل المطعم",hotspotLabel:"حضّر طلب",tour:null},{id:"zoo",facade:"art/facade_zoo.webp",interior:"art/int_zoo.webp",name:"حديقة الحيوانات",blurb:"حديقة الحيوانات: أسد وفيل وزرافة، تدخل وتتفرج وتطعمهم بإيدك.",x:80,z:124,radius:18,enterLabel:"ادخل الحديقة",hotspotLabel:"اطعم الزرافة",tour:null},{id:"station",facade:"art/facade_station.webp",interior:"art/int_station.webp",name:"محطة بنزين",blurb:"محطة بنزين: عبّي العربية واغسلها، والبنزين بيخلص من السواقة.",x:-20,z:112,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"عبّي بنزين",tour:null},{id:"bday",facade:"art/facade_bday.webp",interior:"art/int_bday.webp",name:"عيد ميلاد إيمي",blurb:"حفلة عيد ميلاد إيمي: كعكة وشموع وهدايا وبالونات.",x:52,z:98,radius:14,enterLabel:"ادخل الحفلة",hotspotLabel:"اطفي الشمع",tour:null},{id:"tower",facade:"art/facade_tower.webp",interior:"art/int_tower.webp",name:"برج القاهرة",blurb:"برج القاهرة: اطلع فوقه وشوف المدينة كلها من فوق.",x:-118,z:24,radius:16,enterLabel:"اطلع البرج",hotspotLabel:"شوف المدينة من فوق",tour:null},{id:"wed",facade:"art/facade_wed.webp",interior:"art/int_wed.webp",name:"جنينة الفرح",blurb:"جنينة الفرح: كوشة وكراسي وورد، ومكان تقول فيه لإيمي اللي في قلبك.",x:-104,z:150,radius:16,enterLabel:"ادخل الجنينة",hotspotLabel:"قول اللي في قلبك",tour:null},{id:"flat",facade:"art/facade_flat.webp",interior:"art/int_flat.webp",name:"شقة أحمد",blurb:"شقتك انت. بتفرشها باللي بتجمعه من اللعبة.",x:60,z:-40,radius:12,enterLabel:"ادخل الشقة",hotspotLabel:"رتّب الشقة",tour:null},{id:"train",facade:"art/facade_train.webp",interior:"art/int_train.webp",name:"محطة مصر",blurb:"محطة مصر: من هنا تركب القطر لإسكندرية، وتلف البحر والكورنيش وترجع.",x:100,z:80,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"اركب القطر",tour:null},{id:"airport",facade:"art/facade_airport.webp",interior:"art/int_airport.webp",name:"مطار القاهرة",blurb:"مطار القاهرة: من هنا تسافر إسكندرية وتشوف القلعة والمكتبة والكورنيش.",x:150,z:118,radius:20,enterLabel:"ادخل المطار",hotspotLabel:"اسافر إسكندرية",tour:null}],AM=Js.filter(i=>i.tour).sort((i,t)=>i.tour-t.tour),eu=i=>Js.find(t=>t.id===i),Yi={title:"عالم إيمي",intro:["إنت أحمد، وإيمي معاك. امشي بالچويستيك اللي تحت شمال، واجري لو مستعجل.","الجولة ١٣ محطة. امشي على السهم، وكل محطة توصّلها بتاخد ٥ عملات.","تقدمك بيتحفظ لوحده، وتقدر تكمل من نفس المكان."],start:"ابدأ الجولة",resume:"كمّل من حيث ما وقفت؟",resumeYes:"كمّل",resumeNo:"من الأول",emyLines:["هوا الجو هنا حلو أوي، خدني نتمشى؟","بص على الأهرامات، كل مرة بشوفها بحس إني في حدوتة.","إحنا رايحين فين بعد كده؟","بحب المشي معاك في البلد.","لسه فاضل مشوار؟ خد وقتك، أنا مبسوطة."],loveTiers:["أصحاب","قريبين من بعض","إيمي بتحبك","قلب واحد"],exit:"اخرج"};function Yc(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Ln;let l=0;for(let d=0;d<i.length;++d){const h=i[d];let u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,d),l+=f}}if(e){let d=0;const h=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let x=0;x<f.count;++x)h.push(f.getX(x)+d);d+=i[u].attributes.position.count}c.setIndex(h)}for(const d in o){const h=Rm(o[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,h)}for(const d in r){const h=r[d][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let u=0;u<h;++u){const f=[];for(let w=0;w<r[d].length;++w)f.push(r[d][w][u]);const x=Rm(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(x)}}return c}function Rm(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const d=i[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=d.count*e}const r=new t(o),a=new pi(r,e,n);let c=0;for(let l=0;l<i.length;++l){const d=i[l];if(d.isInterleavedBufferAttribute){const h=c/e;for(let u=0,f=d.count;u<f;u++)for(let x=0;x<e;x++){const w=d.getComponent(u,x);a.setComponent(u+h,x,w)}}else r.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}const vo=14995624,Ud=12757118,RM=12428156,CM=2832194,Nd=7030054,wc=3813414,Cm=[4156248,3104122,7162671,9062970,4873579];let ua=null;function PM(){if(ua)return ua;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,62);return e.addColorStop(0,"rgba(255,226,180,0.95)"),e.addColorStop(.35,"rgba(255,186,120,0.45)"),e.addColorStop(.7,"rgba(255,160,90,0.14)"),e.addColorStop(1,"rgba(255,150,80,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),ua=new je(i),ua.colorSpace=xe,ua}function IM(i){let t=i*2654435761%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647)/2147483647}function LM(i,t){const{w:e,h:n,d:s,kind:o="generic",seed:r=1,mat:a}=t,c=s/2,l=IM(r),d=new Map,h=(v,U)=>{d.has(U)||d.set(U,[]),d.get(U).push(v)},u=(v,U,I,B,q,G,et)=>{const $=new O(v,U,I);$.translate(q,G,et),h($,B)},f=Cm[Math.floor(l()*Cm.length)],x=["cafe","mall","warehouse","gas","hall"].includes(o),w=n>=10;u(e+.24,1,s+.24,RM,0,.5,0);const p=Math.min(2.2,Math.max(1.5,e*.15)),m=2.75,M=(l()<.5?-1:1)*Math.min(e*.24,2.6);u(p,m,.16,4862756,M,m/2+.12,c-.12),u(p*.46,m-.12,.09,Nd,M-p*.24,m/2+.12,c-.05),u(p*.46,m-.12,.09,Nd,M+p*.24,m/2+.12,c-.05),u(.22,m+.32,.36,vo,M-p/2-.11,(m+.32)/2+.1,c-.06),u(.22,m+.32,.36,vo,M+p/2+.11,(m+.32)/2+.1,c-.06),u(p+.7,.36,.4,vo,M,m+.3,c-.04),u(p+.9,.16,.55,Ud,M,.25,c+.2),u(p+1.3,.15,.95,vo,M,.13,c+.5);function S(v,U,I,B,q){u(I,B,.14,CM,v,U,c-.11),u(I+.34,.15,.34,vo,v,U-B/2-.075,c-.02),u(I+.26,.18,.28,vo,v,U+B/2+.09,c-.02),q&&(u(I*.48,B*.98,.07,f,v-I*.73,U,c+.07),u(I*.48,B*.98,.07,f,v+I*.73,U,c+.07))}const T=Math.max(1,Math.floor((n-3.6)/3)),N=1,L=1.45;for(let v=0;v<T;v++){const U=1.75+v*3;if(U+L/2>n-1)break;const I=e-1.4,B=Math.max(2,Math.round(I/2.9));for(let q=0;q<B;q++){const G=-I/2+I/(B-1||1)*q;v===0&&Math.abs(G-M)<p*.5+N*.9||x&&v===0||S(G,U,N,L,l()>.35)}}if(x){const v=Math.min(e*.72,9);u(v,2,.12,2042419,0,1.35,c-.08),u(v+.4,.24,.34,Nd,0,2.5,c+.04);const U=Math.min(e*.84,11);u(U,.12,1.7,10115658,0,2.95,c+.85);for(let I=0;I<5;I++){const B=U/5;u(B*.5,.13,1.72,15260092,-U/2+B*(I+.5),2.95,c+.85)}}if(w){const U=Math.min(e*.52,5.2);u(U,.18,1.25,vo,0,4.6,c+.62),u(U,.1,.12,wc,0,4.6+1.02,c+1.2);for(let I=-2;I<=2;I++)u(.07,.9,.07,wc,I*U/5,4.6+.56,c+1.2);u(.2,.5,1.2,Ud,-U/2+.3,4.6-.3,c+.5),u(.2,.5,1.2,Ud,U/2-.3,4.6-.3,c+.5)}const P=M+(M>0?-1:1)*(p/2+.95);u(.1,.1,.34,wc,P,3.02,c+.16),u(.26,.06,.26,wc,P,3.24,c+.34);const z=new g(new O(.19,.3,.19),a(16767392,{emissive:16757596,emissiveIntensity:.85,roughness:.4}));z.position.set(P,3.08,c+.34),i.add(z);const V=PM(),_=new g(new Te(2.9,3.4),new ve({map:V,color:16758903,transparent:!0,opacity:.55,blending:vr,depthWrite:!1,toneMapped:!1}));_.position.set(P-.35,2.3,c+.05),i.add(_);for(const[v,U]of d){const I=Yc(U,!1);if(!I)continue;const B=new g(I,a(v));B.castShadow=!0,B.receiveShadow=!0,i.add(B)}}class sl extends g{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new jn;const n=this,s=e.color!==void 0?new se(e.color):new se(8355711),o=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,c=e.shader||sl.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,d=new qs,h=new k,u=new k,f=new k,x=new Le,w=new k(0,0,-1),p=new We,m=new k,M=new k,S=new We,T=new Le,N=this.camera,L=new to(o,r,{samples:l,type:Rr}),P=new ji({name:c.name!==void 0?c.name:"unspecified",uniforms:M1.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});P.uniforms.tDiffuse.value=L.texture,P.uniforms.color.value=s,P.uniforms.textureMatrix.value=T,this.material=P,this.onBeforeRender=function(z,V,_){if(u.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(_.matrixWorld),x.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(x),m.subVectors(u,f),m.dot(h)>0)return;m.reflect(h).negate(),m.add(u),x.extractRotation(_.matrixWorld),w.set(0,0,-1),w.applyMatrix4(x),w.add(f),M.subVectors(u,w),M.reflect(h).negate(),M.add(u),N.position.copy(m),N.up.set(0,1,0),N.up.applyMatrix4(x),N.up.reflect(h),N.lookAt(M),N.far=_.far,N.updateMatrixWorld(),N.projectionMatrix.copy(_.projectionMatrix),T.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),T.multiply(N.projectionMatrix),T.multiply(N.matrixWorldInverse),T.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(h,u),d.applyMatrix4(N.matrixWorldInverse),p.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const v=N.projectionMatrix;S.x=(Math.sign(p.x)+v.elements[8])/v.elements[0],S.y=(Math.sign(p.y)+v.elements[9])/v.elements[5],S.z=-1,S.w=(1+v.elements[10])/v.elements[14],p.multiplyScalar(2/p.dot(S)),v.elements[2]=p.x,v.elements[6]=p.y,v.elements[10]=p.z+1-a,v.elements[14]=p.w,n.visible=!1;const U=z.getRenderTarget(),I=z.xr.enabled,B=z.shadowMap.autoUpdate;z.xr.enabled=!1,z.shadowMap.autoUpdate=!1,z.setRenderTarget(L),z.state.buffers.depth.setMask(!0),z.autoClear===!1&&z.clear(),z.render(V,N),z.xr.enabled=I,z.shadowMap.autoUpdate=B,z.setRenderTarget(U);const q=_.viewport;q!==void 0&&z.state.viewport(q),n.visible=!0},this.getRenderTarget=function(){return L},this.dispose=function(){L.dispose(),n.material.dispose()}}}sl.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Fd={width:18,streetZ:20,houseFrontZ:8,plateCropBottom:.2285,gateHole:{u0:.4167,u1:.6185,vTop:.453}};function pt(i,t={}){return new Jt({color:i,roughness:.9,metalness:.02,...t})}function Q(i,t,e,n,s){const o=new g(new O(i,t,e),pt(n,s));return o.castShadow=!0,o.receiveShadow=!0,o}function Pm(i,t,e,n,s=10){const o=document.createElement("canvas");o.width=o.height=512;const r=o.getContext("2d");r.fillStyle=n,r.fillRect(0,0,512,512);const a=512/i,c=512/t;for(let d=0;d<i;d++)for(let h=0;h<t;h++){const u=1-s/200+Math.random()*(s/100),f=e.match(/\d+/g).map(x=>Math.min(255,Math.round(+x*u)));r.fillStyle=`rgb(${f[0]},${f[1]},${f[2]})`,r.fillRect(d*a+1.5,h*c+1.5,a-3,c-3)}const l=new je(o);return l.colorSpace=xe,l.wrapS=l.wrapT=Ge,l}let wo=null;function Im(){if(wo)return wo;const i=512,t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d");e.fillStyle="#cbb08a",e.fillRect(0,0,i,i);for(let n=0;n<90;n++){const s=Math.random()*i,o=Math.random()*i,r=40+Math.random()*90,a=.012+Math.random()*.022,c=Math.random()>.45,l=e.createRadialGradient(s,o,0,s,o,r);l.addColorStop(0,c?`rgba(126,102,72,${a})`:`rgba(230,214,186,${a})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,o,r,0,Math.PI*2),e.fill()}for(let n=0;n<900;n++)e.fillStyle=`rgba(96,78,56,${.015+Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*i,1.4,1.4);return wo=new je(t),wo.colorSpace=xe,wo.wrapS=wo.wrapT=Ge,wo}let Us=null;function DM(){if(Us)return Us;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#a8916f",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*32,o=n*64+s-32,r=e*64,a=158+(e*7+n*5)%4*9;t.fillStyle=`rgb(${a},${a-18},${a-52})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(104,86,62,0.55)",t.fillRect(o,r,64,2),t.fillRect(o,r,2,64)}return Us=new je(i),Us.colorSpace=xe,Us.wrapS=Us.wrapT=Ge,Us.repeat.set(9,7),Us}let Ns=null;function UM(){if(Ns)return Ns;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#d8c7a4",t.fillRect(0,0,128,128);const e=["#4a6f7a","#7d5560","#cdbb98","#41665c","#6f8f96","#a8825f"];let n=7;const s=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<128;o+=8)for(let r=0;r<128;r+=8){const a=e[Math.floor(s()*e.length)];t.fillStyle=s()<.08?"#b9a684":a,t.fillRect(o+1,r+1,6,6),t.fillStyle=`rgba(20,16,12,${.05+s()*.16})`,t.fillRect(o+1,r+1,6,6)}return Ns=new je(i),Ns.colorSpace=xe,Ns.wrapS=Ns.wrapT=Ge,Ns.repeat.set(16,3),Ns}function NM(i=2.5,t=.62){const n=new Te(t,i,1,5),s=n.attributes.position;for(let o=0;o<s.count;o++){const a=(s.getY(o)+i/2)/i;s.setX(o,s.getX(o)*(1-a*.72)),s.setZ(o,-a*a*i*.42)}return n.computeVertexNormals(),n.translate(0,i/2,0),n}function Lm(i,t,e=6){const n=new Zt;n.position.set(i,0,t);const s=new g(new it(.17,.3,e,8),pt(9071172));s.position.y=e/2,s.castShadow=!0,n.add(s);const o=pt(4156218,{side:Oe}),r=new g(new Xt(.34,8,6),pt(4878138));r.position.y=e+.1,r.castShadow=!0,n.add(r);const a=11;for(let c=0;c<a;c++){const l=c/a*Math.PI*2+(c%2?.12:0),d=c%3===0,h=d?3:2.4,u=new Zt;u.position.set(0,e+.12,0),u.rotation.y=l;const f=new g(NM(h,d?.7:.56),o);f.rotation.x=d?1.25:.85,f.castShadow=!0,u.add(f),n.add(u)}return n}let Fs=null;function FM(){if(Fs)return Fs;const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#3f9fbe",t.fillRect(0,0,256,256);for(let e=0;e<90;e++){const n=e*37%256,s=40+e*53%150,o=e*71%256;t.strokeStyle=e%3===0?"rgba(226,248,252,0.30)":"rgba(28,104,128,0.22)",t.lineWidth=1+e%3,t.beginPath(),t.moveTo(o,n),t.bezierCurveTo(o+s*.3,n-5,o+s*.6,n+5,o+s,n),t.stroke()}return Fs=new je(i),Fs.colorSpace=xe,Fs.wrapS=Fs.wrapT=Ge,Fs.repeat.set(2.5,3.5),Fs}function OM({group:i,addCollider:t,toWorld:e,addInterior:n}){const{width:s,streetZ:o,houseFrontZ:r}=Fd,a=s/2,c=s/1.5,l=Fd.plateCropBottom,d=c*(1-l),h=Fd.gateHole,u=-.01760000000000006*s,f=(h.u0-.5)*s+u,x=(h.u1-.5)*s+u,w=(h.vTop-l)*c,p=-a+u,m=a+u,M=.6,S=new Aa().load("/emy-world-3d/art/villa_front_wide.webp");S.colorSpace=xe,S.wrapS=S.wrapT=Vn;const T=pt(10980454),N=(E,y,D,W,J,yt,te,Qt,Nt,de)=>{const tn=new Te(y-E,W-D);let Je;if(de)Je=new g(tn,T),Je.rotation.y=Math.PI;else{const mn=S.clone();mn.needsUpdate=!0,mn.wrapS=mn.wrapT=Vn,mn.repeat.set(yt-J,Qt-te),mn.offset.set(J,te),Je=new g(tn,new ve({map:mn,toneMapped:!1}))}Je.position.set((E+y)/2,(D+W)/2,Nt),Je.receiveShadow=!de,i.add(Je)};N(p,f,0,d,0,h.u0,l,1,o),N(x,m,0,d,h.u1,1,l,1,o),N(f,x,w,d,h.u0,h.u1,h.vTop,1,o),N(p,f,0,d,0,1,0,1,o-M,!0),N(x,m,0,d,0,1,0,1,o-M,!0),N(f,x,w,d,0,1,0,1,o-M,!0);const L=(E,y,D,W,J)=>{const yt=new g(new Te(E,y),T);yt.rotation.y=J,yt.position.set(D,W,o-M/2),i.add(yt)};L(M,w,f,w/2,Math.PI/2),L(M,w,x,w/2,-Math.PI/2);const P=new g(new Te(x-f,M),T);P.rotation.x=Math.PI/2,P.position.set((f+x)/2,w,o-M/2),i.add(P),[[p,f],[x,m]].forEach(([E,y])=>{const D=e((E+y)/2,o-M/2);t(D.x,D.z,y-E,M+.2)});const z=pt(2369068,{metalness:.5,roughness:.5}),V=w-.1,_=(x-f)/2;[-1,1].forEach(E=>{const y=new Zt;y.position.set(E<0?f+.05:x-.05,0,o-.16),y.rotation.y=-E*1.18;for(let D=0;D<7;D++){const W=new g(new O(.05,V,.05),z);W.position.set(-E*(.14+D*(_-.28)/6),V/2+.04,0),W.castShadow=!0,y.add(W)}[.3,V*.55,V-.16].forEach(D=>{const W=new g(new O(_-.14,.06,.05),z);W.position.set(-E*_/2,D,0),y.add(W)}),i.add(y)});const v=o-r,U=new g(new O(s-1.2,.16,v),new Jt({map:DM(),roughness:1}));U.position.set(0,.08,(o+r)/2),U.receiveShadow=!0,i.add(U);const I=-4.35,B=pt(14074266,{roughness:.9}),q=pt(5128233,{roughness:.97}),G=o-M,et=new g(new Te(1.7,2),q);et.position.set(I,1.05,G+.02),i.add(et),[-1,1].forEach(E=>{const y=Q(.22,2.15,.14,12560256);y.position.set(I+E*.96,1.075,G-.05),i.add(y);const D=Q(.3,.22,.2,11573874);D.position.set(I+E*.96,.11,G-.08),i.add(D)});const $=new g(new it(1.07,1.07,.14,22,1,!1,0,Math.PI),B);$.rotation.x=Math.PI/2,$.position.set(I,2.15,G-.05),i.add($);const rt=new g(new it(.86,.86,.1,20,1,!1,0,Math.PI),q);rt.rotation.x=Math.PI/2,rt.position.set(I,2.15,G+.02),i.add(rt);const mt=pt(3498031,{roughness:.9}),xt=pt(4485178,{roughness:.9}),Ht=pt(5340485,{roughness:.9});for(let E=0;E<76;E++){const y=E/75,D=.4+y*2.7,W=1.25*(1-y*.72),J=Math.sin(E*2.3)*W+Math.sin(E*.7)*.25,yt=.062+E*7%6*.015,te=new g(new Xt(yt,6,4),[mt,xt,Ht][E%3]);te.position.set(-5.9+J,D,G-.14-E*3%5*.055),te.scale.set(1,.72,.5),te.rotation.set(.3*Math.sin(E),E*.7,.4*Math.cos(E*1.3)),i.add(te)}const ne=Q(1.7,.09,.46,13087114);ne.position.set(I,.45,G-.62),i.add(ne),[-.62,.62].forEach(E=>{const y=Q(.16,.42,.4,11771256);y.position.set(I+E,.21,G-.62),i.add(y)});const st=I+1.12,vt=G-.34,Pt=3092276,Ut=Q(.05,.44,.3,Pt);Ut.position.set(st,2.36,G-.14),i.add(Ut);const oe=Q(.05,.05,.32,Pt);oe.position.set(st,2.6,G-.26),i.add(oe);const jt=new g(new Gn(.2,.14,4),pt(Pt,{metalness:.5,roughness:.6}));jt.rotation.y=Math.PI/4,jt.position.set(st,2.53,vt),i.add(jt);const Ct=Q(.26,.04,.26,Pt);Ct.position.set(st,2.17,vt),i.add(Ct),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([E,y])=>{const D=Q(.024,.34,.024,Pt);D.position.set(st+E*.1,2.35,vt+y*.1),i.add(D)});const Dt=new g(new O(.16,.3,.16),new Jt({color:16768174,emissive:16755023,emissiveIntensity:.26,roughness:.55,transparent:!0,opacity:.8}));Dt.position.set(st,2.35,vt),i.add(Dt);const Gt=new g(new Xt(.028,8,6),pt(Pt));Gt.position.set(st,2.62,vt),i.add(Gt);const R=new Ye(16761478,2.6,6,2);R.position.set(st,2.3,vt-.18),i.add(R);const ft=Im();ft.repeat.set(1.35,.62);const nt=new Jt({map:ft,roughness:.95}),at={"-1":3.5,1:1.45};[-1,1].forEach(E=>{const y=at[String(E)],D=new g(new O(.5,y,v),nt);D.position.set(E*(a-.9),y/2,(o+r)/2),D.castShadow=!0,D.receiveShadow=!0,i.add(D);const W=Q(.6,.26,v,10125401);W.position.set(E*(a-.9),.13,(o+r)/2),i.add(W);const J=Q(.66,.12,v,12757892);J.position.set(E*(a-.9),y+.06,(o+r)/2),i.add(J);const yt=e(E*(a-.9),(o+r)/2);t(yt.x,yt.z,.6,v)});const ut=new Zt;ut.position.set(0,0,14.4);const Tt=3.6,It=5,C=.45,b=new sl(new Te(Tt,It),{clipBias:.004,textureWidth:384,textureHeight:384,color:4025206});b.rotation.x=-Math.PI/2,b.position.y=.26,ut.add(b);const H=new g(new Te(Tt,It),new ve({map:FM(),transparent:!0,opacity:.34,depthWrite:!1}));H.rotation.x=-Math.PI/2,H.position.y=.272,ut.add(H);const lt=H.material.map,Mt=()=>{const E=performance.now();lt.offset.x=E*45e-6%1,lt.offset.y=E*28e-6%1,H.material.opacity=.3+Math.sin(E*7e-4)*.08,requestAnimationFrame(Mt)};requestAnimationFrame(Mt);const ht=new Jt({map:UM(),roughness:.85}),kt=.34;[[C,kt,It+C*2,-2.025,0],[C,kt,It+C*2,Tt/2+C/2,0],[Tt,kt,C,0,It/2+C/2],[Tt,kt,C,0,-2.725]].forEach(([E,y,D,W,J])=>{const yt=new g(new O(E,y,D),ht);yt.position.set(W,y/2,J),yt.castShadow=!0,yt.receiveShadow=!0,ut.add(yt)});const dt=new ve({color:3099216});[[Tt+.1,.06,0,-2.53],[Tt+.1,.06,0,It/2+.03],[.06,It,-1.83,0],[.06,It,Tt/2+.03,0]].forEach(([E,y,D,W])=>{const J=new g(new O(E,.04,y),dt);J.position.set(D,kt-.01,W),ut.add(J)}),i.add(ut);const pe=e(0,14.4);t(pe.x,pe.z,Tt+C*2,It+C*2),[-1,1].forEach(E=>{const y=Q(1.9,.06,v-.6,13218959);y.position.set(E*3.35,.19,(o+r)/2),i.add(y)}),[[-7.7,16.2],[-7.9,18.9],[7.6,17]].forEach(([E,y])=>{const D=Lm(E,y,6.5);i.add(D);const W=e(E,y);t(W.x,W.z,.8,.8)}),[[-4.4,18.6],[4.4,18.6]].forEach(([E,y])=>{const D=new g(new it(.5,.36,.8,10),pt(11036490));D.position.set(E,.4,y),D.castShadow=!0,i.add(D);const W=[4156216,4880962,3498031,5340485];for(let J=0;J<9;J++){const yt=J/9*Math.PI*2+J%3*.3,te=.28+J*5%4*.045,Qt=new g(new Xt(te,8,6),pt(W[J%4]));Qt.position.set(E+Math.cos(yt)*.22,1.05+J*3%5*.055,y+Math.sin(yt)*.22),Qt.scale.set(1,.72,1),Qt.rotation.set(.4*Math.sin(yt),yt,.3*Math.cos(yt)),Qt.castShadow=!0,i.add(Qt)}});const At=pt(11036490),gt=pt(5208644);pt(11023710);const ct=(E,y,D=1)=>{const W=new Zt;W.position.set(E,0,y);const J=new g(new it(.42*D,.3*D,.72*D,12),At);J.position.y=.36*D,J.castShadow=!0,W.add(J);const yt=[4156216,4880962,3498031];for(let Qt=0;Qt<11;Qt++){const Nt=new g(new Xt(.22*D,8,6),pt(yt[Qt%3])),de=Qt/11*Math.PI*2+Qt%4*.2,tn=(.78+Qt*7%6/10*.5)*D;Nt.position.set(Math.cos(de)*(.16+Qt*3%5/40)*D,tn,Math.sin(de)*(.16+Qt*5%5/40)*D),Nt.scale.set(1,.55,.8),Nt.rotation.set(.5*Math.sin(de),-de,.4*Math.cos(de)),Nt.castShadow=!0,W.add(Nt)}for(let Qt=0;Qt<3;Qt++){const Nt=new g(new Xt(.2*D,8,6),gt),de=Qt/3*Math.PI*2+.6;Nt.position.set(Math.cos(de)*.13*D,(1.05+Qt%2*.14)*D,Math.sin(de)*.13*D),Nt.scale.set(1,.75,1),W.add(Nt)}i.add(W);const te=e(E,y);t(te.x,te.z,.9*D,.9*D)};[[-6.4,18.3,1],[-6.7,15.6,.85],[-6.4,12.9,1.1],[6.2,18.2,.9],[6.5,12.4,1]].forEach(([E,y,D])=>ct(E,y,D));const Et=13877408,St=9071172;[[3.4,15.2],[3.4,13.3]].forEach(([E,y])=>{const D=new Zt;D.position.set(E,0,y),D.rotation.y=-.06;const W=Q(.76,.09,2,St);W.position.y=.34,D.add(W);const J=Q(.66,.1,1.3,Et,{roughness:.95});J.position.set(0,.44,.32),D.add(J);const yt=Q(.66,.1,.82,Et,{roughness:.95});yt.position.set(0,.66,-.66),yt.rotation.x=.62,D.add(yt),[-1,1].forEach(te=>{const Qt=Q(.06,.06,2,St);Qt.position.set(te*.36,.44,0),D.add(Qt)}),[[-.3,.86],[.3,.86],[-.3,-.86],[.3,-.86]].forEach(([te,Qt])=>{const Nt=Q(.07,.34,.07,St);Nt.position.set(te,.17,Qt),D.add(Nt)}),i.add(D)});const Yt=8,ue=r-15,Y={uA:.4362,uB:1,vA:.5166,vB:1},ot=Yt*2*(Y.vB-Y.vA)*1024/((Y.uB-Y.uA)*1536),wt={x0:-5.23,x1:-3.47,top:2.9},tt=new Aa().load("/emy-world-3d/art/villa_courtyard.webp");tt.colorSpace=xe,tt.wrapS=tt.wrapT=Vn,((E,y,D,W,J,yt,te,Qt,Nt,de,tn,Je,mn)=>{const Ei=Bn=>te+(Bn-y)/(D-y)*(Qt-te),Zl=Bn=>Nt+Bn/W*(de-Nt),jr=(Bn,Ti,uo,Xa,qa,Qr,vp,gg,_g,xg)=>{const wp=new Te(Ti-Bn,Xa-uo);let ta;if(xg)ta=new g(wp,T),ta.rotation.y=Math.PI;else{const Xo=E.clone();Xo.needsUpdate=!0,Xo.wrapS=Xo.wrapT=Vn,Xo.repeat.set(Qr-qa,gg-vp),Xo.offset.set(qa,vp),ta=new g(wp,new ve({map:Xo,toneMapped:!1}))}ta.position.set((Bn+Ti)/2,(uo+Xa)/2,_g),i.add(ta)};[!1,!0].forEach(Bn=>{const Ti=Bn?J-yt:J;jr(y,tn,0,W,te,Ei(tn),Nt,de,Ti,Bn),jr(Je,D,0,W,Ei(Je),Qt,Nt,de,Ti,Bn),jr(tn,Je,mn,W,Ei(tn),Ei(Je),Zl(mn),de,Ti,Bn)});const xp=(Bn,Ti,uo,Xa,qa)=>{const Qr=new g(new Te(Bn,Ti),T);Qr.rotation.y=qa,Qr.position.set(uo,Xa,J-yt/2),i.add(Qr)};xp(yt,mn,tn,mn/2,Math.PI/2),xp(yt,mn,Je,mn/2,-Math.PI/2);const Kl=new g(new Te(Je-tn,yt),T);Kl.rotation.x=Math.PI/2,Kl.position.set((tn+Je)/2,mn,J-yt/2),i.add(Kl),[[y,tn],[Je,D]].forEach(([Bn,Ti])=>{const uo=e((Bn+Ti)/2,J-yt/2);t(uo.x,uo.z,Ti-Bn,yt+.2)})})(tt,-Yt,Yt,ot,r,.4,Y.uA,Y.uB,Y.vA,Y.vB,wt.x0,wt.x1,wt.top);const Wt=-Yt,ce=.6,Kt=-14,le=-7,nn=(E,y,D,W)=>{const J=Q(Yt*2+D,y,r+.35-le+D/2,W);J.position.set(0,E,(r+.35+le)/2+D/4),i.add(J);const yt=Q(Yt-ce+D/2,y,le-Kt+.35+D/2,W);yt.position.set((ce+Yt)/2+D/4,E,(le+Kt-.35)/2),i.add(yt)};nn(ot+.15,.35,0,10125148),nn(ot-.25,.4,.1,15259828);const Ke=Q(Yt*2-.4,.2,1.8,14205856);Ke.position.set(0,.1,r+.9),Ke.receiveShadow=!0,i.add(Ke),[-1,1].forEach(E=>{const y=Q(.14,wt.top,.56,12559484);y.position.set(E<0?wt.x0+.07:wt.x1-.07,wt.top/2,r-.2),i.add(y)});const Dn=Q(wt.x1-wt.x0,.16,.56,12559484);Dn.position.set((wt.x0+wt.x1)/2,wt.top-.08,r-.2),i.add(Dn);const He=wt.x1-wt.x0-.14,sn=wt.top-.26,En=.07,gi=6965803,Be=9069112,yn={roughness:.32,metalness:.72},De=new Zt;De.position.set(wt.x0+.07,.02,r-.12),De.rotation.y=-1.02;const On=Q(He,sn,En,gi,{roughness:.74});On.position.set(-He/2,sn/2,0),De.add(On),[[He*.6,sn*.3,-He/2,sn*.3],[He*.6,sn*.4,-He/2,sn*.72]].forEach(([E,y,D,W])=>{[-1,1].forEach(J=>{const yt=Q(E,y,.022,Be,{roughness:.8});yt.position.set(D,W,J*(En/2+.004)),De.add(yt)})}),[-1,1].forEach(E=>{const y=E*(En/2+.008),D=10516549;[-1,1].forEach(W=>{const J=Q(.075,sn,.016,D);J.position.set(W<0?-.037:-1.5830000000000002,sn/2,y),De.add(J)}),[.06,sn*.52,sn-.05].forEach(W=>{const J=Q(He,.07,.016,D);J.position.set(-He/2,W,y),De.add(J)})});const Ae=Q(.014,sn-.06,En+.02,11569746);Ae.position.set(-He,sn/2,0),De.add(Ae),[-1,1].forEach(E=>{const y=Q(.1,.24,.014,11569982,yn);y.position.set(-1.4700000000000002,1.04,E*(En/2+.018)),De.add(y);const D=Q(.13,.032,.032,11569982,yn);D.position.set(-1.4100000000000001,1.04,E*(En/2+.048)),De.add(D)}),i.add(De);const Re=(wt.x0+wt.x1)/2,Ue=new Ye(16770236,42,24,2);Ue.position.set(Re,4.2,r+6),i.add(Ue);const Ce=new Ye(16767398,12,18,2);Ce.position.set(Re,1.9,r+3.2),i.add(Ce);const A=new Ye(16765602,3,9,2);A.position.set(Re,2.6,r-2.2),i.add(A);const F=Yt,Z=ue,j=r,X=3.9,_t=.35;if(n){const E=e(-F,Z),y=e(F,j);n(Math.min(E.x,y.x),Math.max(E.x,y.x),Math.min(E.z,y.z),Math.max(E.z,y.z),3.9)}const Ft=(()=>{const E=document.createElement("canvas");E.width=E.height=512;const y=E.getContext("2d"),D=7,W=512/D;for(let yt=0;yt<D;yt++){const te=.88+Math.random()*.24;y.fillStyle=`rgb(${Math.round(150*te)},${Math.round(104*te)},${Math.round(66*te)})`,y.fillRect(0,yt*W,512,W);for(let Qt=0;Qt<26;Qt++){y.strokeStyle=`rgba(88,58,34,${.04+Math.random()*.07})`,y.lineWidth=1;const Nt=yt*W+Math.random()*W;y.beginPath(),y.moveTo(0,Nt);for(let de=0;de<=512;de+=32)y.lineTo(de,Nt+Math.sin(de*.014+yt*2)*1.6);y.stroke()}y.fillStyle="rgba(58,36,20,0.5)",y.fillRect(yt*.29%1*512,yt*W,2,W),y.fillStyle="rgba(52,32,18,0.45)",y.fillRect(0,yt*W,512,2)}const J=new je(E);return J.colorSpace=xe,J.wrapS=J.wrapT=Ge,J.repeat.set(F*2/1.4,(j-Z)/3),J})(),qt=new g(new O(F*2,.2,j-Z),new Jt({map:Ft,roughness:.72}));qt.position.set(0,.1,(j+Z)/2-.3),qt.receiveShadow=!0,i.add(qt);const $t=(()=>{const E=document.createElement("canvas");E.width=E.height=256;const y=E.getContext("2d"),D=y.createRadialGradient(128,128,10,128,128,176);D.addColorStop(0,"#efe0c2"),D.addColorStop(.55,"#d9c6a4"),D.addColorStop(1,"#b39a78"),y.fillStyle=D,y.fillRect(0,0,256,256);const W=new je(E);return W.colorSpace=xe,W})(),re=new Jt({map:$t,roughness:.95,emissive:14272164,emissiveIntensity:.34}),he=(j+Z)/2-.45+(j-Z-.9)/2,ie=(j+Z)/2-.45-(j-Z-.9)/2,Me=6.5,Ee=-1.9,ze=-6.6,Un=(E,y,D,W)=>{const J=new g(new O(y-E,.24,D-W),re);J.position.set((E+y)/2,X,(D+W)/2),i.add(J)};Un(-F-.2,Me,he,ie),Un(Me,F+.2,he,Ee),Un(Me,F+.2,ze,ie);const Pe=j-Z,ee=(j+Z)/2,rn=Im().clone();rn.needsUpdate=!0,rn.wrapS=rn.wrapT=Ge,rn.repeat.set(1.1,.9);const _e=new Jt({map:rn,bumpMap:rn,bumpScale:.045,color:16777215,roughness:.95});[-1,1].forEach(E=>{const y=new g(new O(_t,ot,Pe),_e);y.position.set(E*F,ot/2,ee),y.receiveShadow=!0,i.add(y);const D=e(E*F,ee);t(D.x,D.z,_t+.1,Pe)});const pn=5.7,Xn=1.4,dn=2.3,Dr=pn-Xn/2,cn=pn+Xn/2;for(const[E,y]of[[-F,Dr],[cn,F]]){const D=y-E,W=new g(new O(D,ot,_t),_e);W.position.set((E+y)/2,ot/2,Z),W.receiveShadow=!0,i.add(W);const J=e((E+y)/2,Z);t(J.x,J.z,D,_t+.1)}const _i=new g(new O(Xn,ot-dn,_t),_e);_i.position.set(pn,(ot+dn)/2,Z),_i.receiveShadow=!0,i.add(_i);const Fo=pt(13349261,{roughness:.95});[-1,1].forEach(E=>{const y=new g(new O(.05,dn,_t+.04),Fo);y.position.set(pn+E*(Xn/2-.025),dn/2,Z),i.add(y)});const qn=new g(new O(Xn,.05,_t+.04),Fo);qn.position.set(pn,dn-.025,Z),i.add(qn);const Oo=pt(7031342,{roughness:.7});[-1,1].forEach(E=>{const y=new g(new O(.09,dn+.09,.06),Oo);y.position.set(pn+E*(Xn/2+.045),(dn+.09)/2,Z+_t/2+.03),i.add(y)});const Fa=new g(new O(Xn+.18,.09,.06),Oo);Fa.position.set(pn,dn+.045,Z+_t/2+.03),i.add(Fa);const Ur=new g(new O(Xn+.1,.03,_t+.16),pt(9069112,{roughness:.6}));Ur.position.set(pn,.215,Z),i.add(Ur);const zi=2.6,Ss=1.7,bs=1.9,Nr=new Jt({color:13624554,transparent:!0,opacity:.35,roughness:.1,metalness:.2}),au=new g(new O(.06,Ss,zi),Nr);au.position.set(-F+.235,bs,1.2),i.add(au),[-1,1].forEach(E=>{const y=Q(.1,Ss,.1,12559484);y.position.set(-F+.26,bs,1.2+E*zi/2),i.add(y)});const cu=Q(.28,.09,zi+.3,15919314);cu.position.set(-F+.16,bs-Ss/2-.05,1.2),i.add(cu);const al=(()=>{const E=document.createElement("canvas");E.width=512,E.height=336;const y=E.getContext("2d"),D=y.createLinearGradient(0,0,0,150);D.addColorStop(0,"#efb768"),D.addColorStop(.55,"#f6cf95"),D.addColorStop(1,"#f3d6a6"),y.fillStyle=D,y.fillRect(0,0,512,150),y.fillStyle="#c8a678",y.fillRect(0,132,512,34),y.fillStyle="#a98a60",y.fillRect(0,162,512,6);for(let Nt=0;Nt<30;Nt++){const de=Nt*43%540-14,tn=120+Nt*31%18;y.fillStyle="rgba(112,142,92,0.75)",y.beginPath(),y.ellipse(de,tn,30+Nt%3*10,14+Nt%4*4,0,0,Math.PI*2),y.fill()}for(let Nt=0;Nt<22;Nt++){const de=Nt*61%560-24,tn=150+Nt*47%22;y.fillStyle=Nt%2?"rgba(64,104,58,0.9)":"rgba(78,118,66,0.9)",y.beginPath(),y.ellipse(de,tn,34+Nt%4*9,17+Nt%3*5,0,0,Math.PI*2),y.fill()}y.strokeStyle="rgba(226,214,150,0.45)",y.lineWidth=3,y.beginPath(),y.moveTo(0,152);for(let Nt=0;Nt<=512;Nt+=32)y.lineTo(Nt,150+Math.sin(Nt*.05)*5);y.stroke(),y.fillStyle="#d9c9a6",y.fillRect(0,176,512,10);const W=y.createLinearGradient(0,186,0,336);W.addColorStop(0,"#7fb0a8"),W.addColorStop(.5,"#5e9490"),W.addColorStop(1,"#3d6f74"),y.fillStyle=W,y.fillRect(0,186,512,150);const J=y.createLinearGradient(0,186,0,280);J.addColorStop(0,"rgba(247,214,164,0.45)"),J.addColorStop(1,"rgba(247,214,164,0)"),y.fillStyle=J,y.fillRect(0,186,512,94);for(let Nt=0;Nt<9;Nt++){const de=196+Nt*15,tn=.3-Nt*.022;for(let Je=0;Je<7;Je++){const mn=26+Nt*6,Ei=(Je*79+Nt*37)%512-20;y.fillStyle=`rgba(250,240,220,${tn})`,y.fillRect(Ei,de+Je*13%7,mn,2+Nt*.4)}}const yt=y.createLinearGradient(0,0,512,0);yt.addColorStop(0,"rgba(40,26,14,0.34)"),yt.addColorStop(.14,"rgba(40,26,14,0)"),yt.addColorStop(.86,"rgba(40,26,14,0)"),yt.addColorStop(1,"rgba(40,26,14,0.34)"),y.fillStyle=yt,y.fillRect(0,0,512,336);const te=y.createLinearGradient(0,0,0,336);te.addColorStop(0,"rgba(40,26,14,0.30)"),te.addColorStop(.18,"rgba(40,26,14,0)"),te.addColorStop(.84,"rgba(40,26,14,0)"),te.addColorStop(1,"rgba(40,26,14,0.28)"),y.fillStyle=te,y.fillRect(0,0,512,336);const Qt=new je(E);return Qt.colorSpace=xe,Qt})(),cl=new g(new Te(zi,Ss),new ve({map:al}));cl.rotation.y=Math.PI/2,cl.position.set(-F+.215,bs,1.2),i.add(cl),[[0,Ss/2+.05,zi+.3,.1],[0,-Ss/2-.05,zi+.3,.1]].forEach(([E,y,D,W])=>{const J=Q(.12,W,D,12559484);J.position.set(-F+.25,bs+E,1.2+y),i.add(J)}),[-1,1].forEach(E=>{const y=Q(.12,Ss+.2,.1,12559484);y.position.set(-F+.25,bs,1.2+E*(zi/2+.05)),i.add(y)});const lu=Q(.08,.07,zi,12559484);lu.position.set(-F+.265,bs+Ss/2-.22,1.2),i.add(lu);const du=new g(new O(.05,.04,.12),pt(12163672,{metalness:.25,roughness:.55}));du.position.set(-F+.25,bs-.1,1.2),i.add(du);const hu=(E,y,D,W,J)=>{const yt=new g(new Te(D,W),new ve({map:al}));yt.rotation.y=E>0?Math.PI/2:-Math.PI/2,yt.position.set(E*(-F+.215),J,y),i.add(yt);const te=new g(new O(.05,W,D),Nr);te.position.set(E*(-F+.235),J,y),i.add(te),[-1,1].forEach(Nt=>{const de=Q(.12,W+.2,.1,12559484);de.position.set(E*(-F+.25),J,y+Nt*(D/2+.05)),i.add(de)}),[-1,1].forEach(Nt=>{const de=Q(.12,.1,D+.3,12559484);de.position.set(E*(-F+.25),J+Nt*(W/2+.05),y),i.add(de)});const Qt=Q(.3,.09,D+.3,15919314);Qt.position.set(E*(-F+.16),J-W/2-.05,y),i.add(Qt)},eg=(()=>{const D=document.createElement("canvas");D.width=768,D.height=512;const W=D.getContext("2d"),J=W.createLinearGradient(0,0,0,512*.72);J.addColorStop(0,"#8c5f74"),J.addColorStop(.42,"#e08a4e"),J.addColorStop(.72,"#f6c884"),J.addColorStop(1,"#f3d9a8"),W.fillStyle=J,W.fillRect(0,0,768,512*.72);const yt=W.createRadialGradient(768*.68,512*.6,4,768*.68,512*.6,512*.4);yt.addColorStop(0,"rgba(255,244,208,0.95)"),yt.addColorStop(.25,"rgba(255,206,130,0.55)"),yt.addColorStop(1,"rgba(255,190,120,0)"),W.fillStyle=yt,W.fillRect(0,0,768,512),W.fillStyle="rgba(126,86,84,0.55)",W.beginPath(),W.moveTo(0,512*.7);for(let Nt=0;Nt<=768;Nt+=24)W.lineTo(Nt,512*.7-Math.sin(Nt*.006)*26-Math.sin(Nt*.017)*12);W.lineTo(768,512),W.lineTo(0,512),W.closePath(),W.fill(),W.fillStyle="#6f5a44",W.fillRect(0,512*.78,768,512*.22);const te=W.createLinearGradient(0,512*.78,0,512);te.addColorStop(0,"rgba(240,196,132,0.85)"),te.addColorStop(1,"rgba(150,120,96,0.6)"),W.fillStyle=te,W.fillRect(0,512*.79,768,512*.1),[[.24,1],[.34,.78]].forEach(([Nt,de])=>{const tn=768*Nt,Je=512*.79;W.strokeStyle="#4a3524",W.lineWidth=5*de,W.beginPath(),W.moveTo(tn,Je),W.quadraticCurveTo(tn+8*de,Je-90*de,tn+2*de,Je-170*de),W.stroke();for(let mn=0;mn<7;mn++){const Ei=-Math.PI*.9+mn/6*Math.PI*1.8,Zl=tn+2*de+Math.cos(Ei)*70*de,jr=Je-170*de+Math.sin(Ei)*46*de+26*de;W.strokeStyle="#3f5b3a",W.lineWidth=3*de,W.beginPath(),W.moveTo(tn+2*de,Je-170*de),W.quadraticCurveTo(tn+Math.cos(Ei)*40*de,Je-180*de+Math.sin(Ei)*24*de,Zl,jr),W.stroke()}});const Qt=new je(D);return Qt.colorSpace=xe,Qt})(),Bo=2.9,Fr=Bo*512/768,uu=new g(new Te(Bo,Fr),new Jt({map:eg,roughness:.9,metalness:0}));uu.position.set(0,2.15,Z+.2),i.add(uu);const ng=pt(7031342);[[0,Fr/2+.07,Bo+.3,.14],[0,-Fr/2-.07,Bo+.3,.14],[Bo/2+.07,0,.14,Fr+.28],[-Bo/2-.07,0,.14,Fr+.28]].forEach(([E,y,D,W])=>{const J=new g(new O(D,W,.1),ng);J.position.set(E,2.15+y,Z+.22),i.add(J)});const oo=new Zt;oo.position.set(0,0,Z+.55);const fu=Q(2.6,.82,.62,7031342);fu.position.y=.55,oo.add(fu);const pu=Q(2.72,.07,.68,8215096);pu.position.y=.99,oo.add(pu),[-1,1].forEach(E=>{const y=new g(new Xt(.045,8,6),pt(12163672,{metalness:.25,roughness:.55}));y.position.set(E*.32,.6,.33),oo.add(y)}),[[-.9,9071178,.34],[-.5,3103338,.3],[.7,9058890,.28]].forEach(([E,y,D])=>{const W=Q(.1,D,.22,y);W.position.set(E,1.06+D/2,0),oo.add(W)});const mu=new g(new it(.13,.09,.34,10),pt(10465448,{roughness:.5}));mu.position.set(.25,1.2,0),oo.add(mu),i.add(oo);const gu=e(0,Z+.55);t(gu.x,gu.z,2.7,.7);const ai=new Zt;ai.position.set(.4,0,-4.6);const ll=13208212,_u=Q(3.4,.5,1.1,ll);_u.position.y=.45,ai.add(_u);const xu=Q(3.4,1.05,.3,ll);xu.position.set(0,1.02,-.4),ai.add(xu),[-.82,.82].forEach(E=>{const y=Q(1.5,.72,.2,14262438);y.position.set(E,1.02,-.24),y.rotation.x=-.06,ai.add(y)}),[[-1.05,3103338],[1.05,14203e3]].forEach(([E,y])=>{const D=Q(.44,.44,.16,y);D.position.set(E,.86,-.1),D.rotation.z=.12*Math.sign(E),ai.add(D)}),pt(12090243),[-.82,.82].forEach(E=>{const y=Q(1.52,.16,1,14262438);y.position.set(E,.76,.02),ai.add(y),[[0,.505],[0,-.505]].forEach(([,D])=>{const W=Q(1.52,.018,.018,12090243);W.position.set(E,.845,.02+D),ai.add(W)}),[-.76,.76].forEach(D=>{const W=Q(.018,.018,1,12090243);W.position.set(E+D,.845,.02),ai.add(W)})}),[-1,1].forEach(E=>{const y=Q(.32,.74,1.1,ll);y.position.set(E*1.65,.7,0);const D=Q(.38,.1,1.16,14262438);D.position.set(E*1.65,1.06,0),ai.add(D),ai.add(y);const W=Q(.7,.18,.8,15255236);W.position.set(E*.75,.78,.05),ai.add(W)}),[[-1.5,-.42],[1.5,-.42],[-1.5,.42],[1.5,.42]].forEach(([E,y])=>{const D=Q(.12,.2,.12,5914406);D.position.set(E,.1,y),ai.add(D)}),i.add(ai);const ig=(()=>{const E=document.createElement("canvas");E.width=384,E.height=256;const y=E.getContext("2d");y.fillStyle="#8a3a3a",y.fillRect(0,0,384,256),y.fillStyle="#2f5a6a",y.fillRect(0,0,384,26),y.fillRect(0,230,384,26),y.fillStyle="#d8b878",y.fillRect(0,26,384,5),y.fillRect(0,225,384,5);for(let W=0;W<5;W++){const J=44+W*74;y.beginPath(),y.moveTo(J,128),y.lineTo(J+26,92),y.lineTo(J+52,128),y.lineTo(J+26,164),y.closePath(),y.fill(),y.fillStyle="#8a3a3a",y.beginPath(),y.moveTo(J+13,128),y.lineTo(J+26,110),y.lineTo(J+39,128),y.lineTo(J+26,146),y.closePath(),y.fill(),y.fillStyle="#d8b878"}for(let W=0;W<2600;W++)y.fillStyle=`rgba(40,20,16,${.03+Math.random()*.05})`,y.fillRect(Math.random()*384,Math.random()*256,2,1);const D=new je(E);return D.colorSpace=xe,D})(),vu=new g(new O(5.4,.05,3.6),new Jt({map:ig,roughness:.95}));vu.position.set(0,.245,-2.4),i.add(vu);const wu=new g(new O(5.52,.03,3.72),pt(7286575));wu.position.set(0,.225,-2.4),i.add(wu);const Oa=pt(15524038);[[0,F-.19,F*2,.06],[0,-F+.19,F*2,.06]].forEach(([E,y,D,W])=>{const J=new g(new O(D,.14,W),Oa);J.position.set(E,.24,y),i.add(J)}),[-1,1].forEach(E=>{const y=new g(new O(.06,.14,j-Z-.4),Oa);y.position.set(E*(F-.19),.24,ee),i.add(y)});const sg=pt(14272932);[-1,1].forEach(E=>{const y=new g(new O(.14,2.5,.6),sg);y.position.set(-F+.32,1.55,1.2+E*(zi/2+.28)),i.add(y)});const dl=new g(new it(.035,.035,zi+1.5,8),pt(7031342));dl.rotation.x=Math.PI/2,dl.position.set(-F+.32,2.88,1.2),i.add(dl);const zo=new Zt;zo.position.set(0,0,-2.2);const yu=Q(1.8,.08,.95,8017462);yu.position.y=.44,zo.add(yu),[[-.78,.36],[.78,.36],[-.78,-.36],[.78,-.36]].forEach(([E,y])=>{const D=Q(.08,.42,.08,5914406);D.position.set(E,.21,y),zo.add(D)});const hl=Q(.42,.05,.3,3829642);hl.position.set(-.35,.5,.05),hl.rotation.y=.2,zo.add(hl);const Mu=new g(new it(.17,.1,.09,12),pt(13214812,{metalness:.6,roughness:.4}));Mu.position.set(.4,.51,-.05),zo.add(Mu),i.add(zo);const ul=Z+.9,Su=Lm(-F+.9,ul,2.1);Su.position.set(-F+.95,.2,ul),i.add(Su);const bu=new g(new it(.42,.32,.62,12),pt(11036490));bu.position.set(-F+.95,.51,ul),i.add(bu);const Or=new Zt;Or.position.set(F-.55,0,-3.2),[-1.4,0,1.4].forEach(E=>{const y=Q(.35,2,.08,7031342);y.position.set(0,1,E),Or.add(y)}),[.6,1.2,1.8].forEach(E=>{const y=Q(.42,.07,3,8018488);y.position.set(0,E,0),Or.add(y)}),[3829642,9058890,14203e3,4880962].forEach((E,y)=>{const D=Q(.26,.3,.2,E);D.position.set(0,.78+y%2*.6,-1.2+y*.6),Or.add(D)}),i.add(Or);const Eu=e(F-.55,-3.2);t(Eu.x,Eu.z,.5,3);const og=8017203,Br=6045478,rg=(()=>{const E=document.createElement("canvas");E.width=256,E.height=256;const y=E.getContext("2d");y.fillStyle="#8a6238",y.fillRect(0,0,256,256);for(let W=0;W<90;W++){const J=Math.random()*256;y.strokeStyle=`rgba(70,44,22,${.05+Math.random()*.12})`,y.lineWidth=.6+Math.random()*1.6,y.beginPath(),y.moveTo(0,J);for(let yt=0;yt<=256;yt+=24)y.lineTo(yt,J+Math.sin(yt*.03+W)*2.4);y.stroke()}for(let W=0;W<5;W++){const J=Math.random()*256;y.strokeStyle="rgba(60,36,18,0.18)",y.lineWidth=2,y.beginPath(),y.moveTo(J,0);for(let yt=0;yt<=256;yt+=24)y.lineTo(J+Math.sin(yt*.04+W)*3,yt);y.stroke()}const D=new je(E);return D.colorSpace=xe,D.wrapS=D.wrapT=Ge,D})(),ag=new Jt({color:16777215,map:rg,roughness:.62}),Yn=new Zt;Yn.position.set(-F+1.1,0,1.2);const Ba=new g(new O(1.18,.055,1.9),ag);Ba.position.y=.76,Ba.castShadow=!0,Ba.receiveShadow=!0,Yn.add(Ba);const Tu=new g(new O(1.24,.03,1.96),pt(Br,{roughness:.7}));Tu.position.y=.727,Yn.add(Tu);const Au=Q(.05,.11,1.86,Br);Au.position.set(.575,.665,0),Yn.add(Au),[-1,1].forEach(E=>{const y=Q(1.14,.11,.05,Br);y.position.set(0,.665,E*.905),Yn.add(y)});const Ru=Q(.04,.15,.62,og);Ru.position.set(.6,.66,.34),Yn.add(Ru);const Cu=new g(new Xt(.016,12,10),pt(11569982,{metalness:.72,roughness:.3}));Cu.position.set(.635,.66,.34),Yn.add(Cu),[[-.5,.84],[.5,.84],[-.5,-.84],[.5,-.84]].forEach(([E,y])=>{const D=Q(.065,.7,.065,Br);D.position.set(E,.35,y),Yn.add(D);const W=Q(.085,.05,.085,Br);W.position.set(E,.025,y),Yn.add(W)});const fl=Q(.24,.035,.32,9383724);fl.position.set(-.05,.805,-.52),fl.rotation.y=.18,Yn.add(fl);const pl=Q(.22,.03,.3,3099243);pl.position.set(-.03,.838,-.5),pl.rotation.y=-.12,Yn.add(pl);const Pu=new g(new it(.075,.09,.03,16),pt(11569982,{metalness:.7,roughness:.35}));Pu.position.set(-.28,.8,.55),Yn.add(Pu);const Iu=new g(new it(.012,.014,.34,10),pt(11569982,{metalness:.7,roughness:.35}));Iu.position.set(-.28,.98,.55),Yn.add(Iu);const ml=new g(new Gn(.15,.16,18,1,!0),pt(3104082,{roughness:.8,side:Oe}));ml.position.set(-.28,1.2,.55),ml.rotation.x=Math.PI,Yn.add(ml),i.add(Yn);const Lu=e(-F+1.1,1.2);t(Lu.x,Lu.z,1.3,2.1);const ro=new Zt;ro.position.set(-F+2.15,0,1.2),ro.rotation.y=-Math.PI/2;const Du=Q(.44,.05,.42,7031342);Du.position.y=.45,ro.add(Du),[[-.18,.17],[.18,.17],[-.18,-.17],[.18,-.17]].forEach(([E,y])=>{const D=Q(.045,.45,.045,6045478);D.position.set(E,.225,y),ro.add(D)}),[-1,1].forEach(E=>{const y=Q(.045,.55,.045,6045478);y.position.set(E*.19,.72,-.185),ro.add(y)}),[.86,1.02].forEach((E,y)=>{const D=Q(.34,y===0?.09:.07,.03,7031342);D.position.set(0,E,-.185),ro.add(D)}),i.add(ro);const Uu=e(-F+2.15,1.2);t(Uu.x,Uu.z,.6,.6);const ao=new Zt;ao.position.set(F-.66,0,1.9);const Nu=11043663,Fu=Q(.08,2.2,1.7,7032624);Fu.position.set(.21,1.1,0),ao.add(Fu),[-1,1].forEach(E=>{const y=Q(.5,2.2,.06,Nu);y.position.set(0,1.1,E*.82),ao.add(y)}),[.04,2.16].forEach(E=>{const y=Q(.5,.08,1.7,Nu);y.position.set(0,E,0),ao.add(y)});const Ou=[9058890,3103338,14203e3,4880962,8017462,3829642];for(let E=0;E<4;E++){const y=.42+E*.52,D=Q(.46,.05,1.6,9399362);D.position.set(0,y,0),ao.add(D);let W=-.66,J=0;for(;W<.6;){const yt=.26+(E*7+J*3)%5*.03,te=.06+(E+J)%3*.02,Qt=Q(.26,yt,te,Ou[(E*3+J)%Ou.length]);Qt.position.set(-.07,y+.03+yt/2,W+te/2),ao.add(Qt),W+=te+.02,J+=1}}i.add(ao);const Bu=e(F-.66,1.9);t(Bu.x,Bu.z,.6,1.8);const co=new Zt;co.position.set(F-.95,.2,3.6);const zu=new g(new it(.26,.19,.42,14),pt(11565650));zu.position.y=.21,co.add(zu);const ku=new g(new it(.28,.27,.06,14),pt(10250821));ku.position.y=.42,co.add(ku);const Hu=new g(new it(.24,.24,.04,12),pt(4863526));Hu.position.y=.43,co.add(Hu);const cg=[4156218,4880962,3498031],lg=new Xt(1,8,6);for(let E=0;E<16;E++){const y=E/16*Math.PI*2+E%3*.2,D=.55+E*7%10/10*.75,W=new g(lg,pt(cg[E%3]));W.scale.set(.1,.03,.19),W.position.set(Math.cos(y)*(.1+E*3%7/20),D,Math.sin(y)*(.1+E*5%7/20)),W.rotation.set(.5*Math.sin(y),-y,.35),W.castShadow=!0,co.add(W)}const Vu=new g(new it(.035,.05,.9,6),pt(5925690));Vu.position.y=.85,co.add(Vu),i.add(co);const Es=new Zt;Es.position.set(3.5,0,-1.4),Es.rotation.y=-1.9;const Gu=Q(.95,.42,.9,3103338);Gu.position.y=.46,Es.add(Gu);const gl=Q(.95,.85,.22,3103338);gl.position.set(0,.92,-.36),gl.rotation.x=-.1,Es.add(gl),[-1,1].forEach(E=>{const y=Q(.18,.3,.9,3103338);y.position.set(E*.47,.66,0),Es.add(y)}),[[-.38,-.32],[.38,-.32],[-.38,.32],[.38,.32]].forEach(([E,y])=>{const D=Q(.09,.26,.09,5914406);D.position.set(E,.13,y),Es.add(D)});const _l=Q(.4,.4,.14,14203e3);_l.position.set(.1,.78,-.18),_l.rotation.z=.16,Es.add(_l),i.add(Es);const Wu=e(3.5,-1.4);t(Wu.x,Wu.z,1,1);const ko=new Zt;ko.position.set(3.6,0,-2.6);const Xu=new g(new it(.38,.38,.06,16),pt(8215096));Xu.position.y=.56,ko.add(Xu);const qu=new g(new it(.06,.08,.56,10),pt(5914406));qu.position.y=.28,ko.add(qu);const Yu=new g(new it(.26,.3,.05,12),pt(5914406));Yu.position.y=.03,ko.add(Yu);const $u=new g(new it(.07,.06,.11,10),pt(15261128));$u.position.set(.12,.65,.05),ko.add($u),i.add(ko);const Zu=new g(new it(.22,.28,.06,12),pt(12163672,{metalness:.25,roughness:.55}));Zu.position.set(2.9,.24,-4.9),i.add(Zu);const Ku=new g(new it(.04,.04,1.5,8),pt(12163672,{metalness:.25,roughness:.55}));Ku.position.set(2.9,1,-4.9),i.add(Ku);const dg=pt(16179900,{side:Oe,emissive:16757575,emissiveIntensity:.28,roughness:.95}),Ju=new g(new it(.27,.42,.36,24,1,!0),dg);Ju.position.set(2.9,1.85,-4.9),i.add(Ju);const xl=new g(new In(.27,.012,6,24),pt(12163672,{metalness:.25,roughness:.55}));xl.rotation.x=Math.PI/2,xl.position.set(2.9,2.03,-4.9),i.add(xl);const vl=new g(new In(.42,.012,6,28),pt(12163672,{metalness:.25,roughness:.55}));vl.rotation.x=Math.PI/2,vl.position.set(2.9,1.67,-4.9),i.add(vl);const ju=new g(new Xt(.07,10,8),new Jt({color:16774096,emissive:16764810,emissiveIntensity:.85}));ju.position.set(2.9,1.78,-4.9),i.add(ju);const Qu=new Ye(16763274,9,9,2);Qu.position.set(2.9,1.8,-4.9),i.add(Qu);const ki=new Zt,wl=X-.62;ki.position.set(0,wl,-1.6);const za=3813416,tf=new g(new it(.11,.14,.07,12),pt(za));tf.position.y=X-.16-wl,ki.add(tf);const ef=new g(new it(.028,.028,.42,8),pt(za));ef.position.y=X-.36-wl,ki.add(ef);const nf=new g(new it(.135,.115,.2,16),pt(za));nf.position.y=0,ki.add(nf);const sf=new g(new it(.06,.1,.06,14),pt(za));sf.position.y=-.13,ki.add(sf);for(let E=0;E<4;E++){const y=E/4*Math.PI*2,D=Q(.24,.022,.05,4864556);D.position.set(Math.cos(y)*.2,-.04,Math.sin(y)*.2),D.rotation.y=-y,ki.add(D);const W=Q(.86,.024,.2,8017462);W.position.set(Math.cos(y)*.66,-.04,Math.sin(y)*.66),W.rotation.y=-y,W.rotation.z=.08,ki.add(W)}const yl=new g(new Xt(.11,14,10),new Jt({color:16773842,emissive:16763526,emissiveIntensity:.55,roughness:.5}));yl.position.y=-.2,yl.scale.set(1,.8,1),ki.add(yl),i.add(ki);const Ml=new Ye(16768176,19,13,2);Ml.position.set(0,X-.5,.5),i.add(Ml);const of=new g(new it(.3,.22,.14,12),pt(3813416));of.position.set(0,X-.55,.5),i.add(of);const zr=pt(15260866,{roughness:.92});[-1,1].forEach(E=>{const y=new g(new O(.14,.16,j-Z-.1),zr);y.position.set(E*(F-.07),X-.22,ee),i.add(y)}),[Z+.07,j-.07].forEach(E=>{const y=new g(new O(F*2-.1,.16,.14),zr);y.position.set(0,X-.22,E),i.add(y)});const rf=new g(new it(.42,.46,.06,20),zr);rf.position.set(0,X-.145,.5),i.add(rf);const af=(E,y,D)=>{const W=document.createElement("canvas");W.width=160,W.height=210;const J=W.getContext("2d"),yt=J.createLinearGradient(0,0,0,150);yt.addColorStop(0,E),yt.addColorStop(1,y),J.fillStyle=yt,J.fillRect(0,0,160,150),J.fillStyle="rgba(255,238,200,0.85)",J.beginPath(),J.arc(104,96,15,0,Math.PI*2),J.fill(),J.fillStyle=D,J.beginPath(),J.moveTo(0,150),J.bezierCurveTo(40,132,92,156,160,138),J.lineTo(160,210),J.lineTo(0,210),J.closePath(),J.fill(),J.fillStyle="rgba(60,40,24,0.55)",J.beginPath(),J.moveTo(0,168),J.bezierCurveTo(50,158,100,178,160,164),J.lineTo(160,210),J.lineTo(0,210),J.closePath(),J.fill(),J.strokeStyle="rgba(48,32,20,0.8)",J.lineWidth=3,J.beginPath(),J.moveTo(44,168),J.quadraticCurveTo(40,140,46,122),J.stroke(),J.lineWidth=2;for(let Qt=0;Qt<6;Qt++){const Nt=-.35-Qt*.42;J.beginPath(),J.moveTo(46,122),J.quadraticCurveTo(46+Math.cos(Nt)*16,122+Math.sin(Nt)*16,46+Math.cos(Nt)*26,122+Math.sin(Nt)*26+7),J.stroke()}const te=new je(W);return te.colorSpace=xe,te};[[-1.5,1.05,"#e8c489","#f0d6a6","#b98d5c"],[.9,.85,"#d9b98a","#e6cfa4","#a97f52"]].forEach(([E,y,D,W,J])=>{const yt=.9*y,te=1.18*y,Qt=new g(new O(yt,te,.06),pt(11569982,{metalness:.45,roughness:.45}));Qt.position.set(E,2.12,Z+.21),i.add(Qt);const Nt=new g(new Te(yt-.14,te-.14),new Jt({map:af(D,W,J),roughness:.9}));Nt.position.set(E,2.12,Z+.245),i.add(Nt)});const is=7,Hi=Z-is,Tn=(Z+Hi)/2,Sl=new g(new O(F*2,.2,is),new Jt({map:Ft,roughness:.72}));Sl.position.set(0,.1,Tn),Sl.receiveShadow=!0,i.add(Sl);const cf=new g(new O(F*2+.4,.24,is),new Jt({map:$t,roughness:.95,emissive:14272164,emissiveIntensity:.34}));cf.position.set(0,X,Tn),i.add(cf);const kr=X+.15,Ts=1.05;[-1,1].forEach(E=>{if(E<0){const D=new g(new O(_t,kr,is),_e);D.position.set(E*F,kr/2,Tn),D.receiveShadow=!0,i.add(D);const W=new g(new O(_t,Ts,is),_e);W.position.set(E*F,kr+Ts/2,Tn),W.receiveShadow=!0,i.add(W)}else{const D=new g(new O(_t,ot,is),_e);D.position.set(E*F,ot/2,Tn),D.receiveShadow=!0,i.add(D)}const y=e(E*F,Tn);t(y.x,y.z,_t+.1,is)});const bl=new g(new O(F-.6,ot,_t),_e);bl.position.set((.6+F)/2,ot/2,Hi),bl.receiveShadow=!0,i.add(bl);const El=new g(new O(F+.6,kr+Ts,_t),_e);El.position.set((-F+.6)/2,(kr+Ts)/2,Hi),El.receiveShadow=!0,i.add(El);const lf=e(0,Hi);if(t(lf.x,lf.z,F*2,_t+.1),[[0,Z-.19,F*2,.06],[0,Hi+.19,F*2,.06]].forEach(([E,y,D,W])=>{const J=new g(new O(D,.14,W),Oa);J.position.set(E,.07,y),i.add(J)}),[-1,1].forEach(E=>{const y=new g(new O(.06,.14,is),Oa);y.position.set(E*(F-.19),.07,Tn),i.add(y)}),n){const E=e(-F,Hi),y=e(F,Z);n(Math.min(E.x,y.x),Math.max(E.x,y.x),Math.min(E.z,y.z),Math.max(E.z,y.z),3.9)}const df=7031342,xi=new Zt;xi.position.set(-4.4,0,Tn-.6);const hf=Q(2,.34,2.3,df);hf.position.y=.2,xi.add(hf);const uf=Q(2.14,1.05,.12,df);uf.position.set(0,.75,-1.16),xi.add(uf);const ff=Q(1.9,.24,2.16,15919832);ff.position.y=.48,xi.add(ff);const pf=Q(2.02,.2,1.62,13208163);pf.position.set(0,.62,.34),xi.add(pf);const mf=Q(2.02,.3,.06,12089941);mf.position.set(0,.52,1.16),xi.add(mf);const gf=Q(1.98,.1,.34,16249316);gf.position.set(0,.73,-.5),xi.add(gf);const _f=Q(2.04,.08,.5,3104090);_f.position.set(0,.73,.86),xi.add(_f),[-.46,.46].forEach(E=>{const y=Q(.8,.22,.44,16249316);y.position.set(E,.74,-.92),y.rotation.x=-.3,xi.add(y)});const Tl=Q(.52,.3,.14,11891279);Tl.position.set(.02,.79,-.62),Tl.rotation.x=-.22,xi.add(Tl),[[-.92,-1.05],[.92,-1.05],[-.92,1.05],[.92,1.05]].forEach(([E,y])=>{const D=Q(.12,.2,.12,4862496);D.position.set(E,.1,y),xi.add(D)}),i.add(xi);const xf=e(-4.4,Tn-.6);t(xf.x,xf.z,2.1,2.4);const hg=8017203;[[-6.05,-11.35],[-2.75,-11.35]].forEach(([E,y])=>{const D=Q(.48,.52,.42,hg);D.position.set(E,.26,y),i.add(D);const W=new g(new Xt(.025,8,6),pt(12163672,{metalness:.3,roughness:.5}));W.position.set(E,.34,y+.22),i.add(W);const J=new g(new it(.09,.11,.04,12),pt(12163672,{metalness:.3,roughness:.5}));J.position.set(E,.54,y),i.add(J);const yt=new g(new it(.018,.018,.26,8),pt(12163672,{metalness:.3,roughness:.5}));yt.position.set(E,.68,y),i.add(yt);const te=new g(new it(.13,.17,.18,16,1,!0),pt(16179900,{side:Oe,emissive:16757575,emissiveIntensity:.25,roughness:.95}));te.position.set(E,.86,y),i.add(te);const Qt=e(E,y);t(Qt.x,Qt.z,.5,.45)});const Ho=new Zt;Ho.position.set(-F+.42,0,Tn-1.6);const vf=Q(.72,2.3,2.2,9069112);vf.position.y=1.15,Ho.add(vf),[-.54,.54].forEach(E=>{const y=Q(.06,2.14,1,10252352);y.position.set(.38,1.15,E),Ho.add(y);const D=new g(new it(.016,.016,.16,8),pt(12163672,{metalness:.5,roughness:.4}));D.position.set(.44,1.15,E+(E<0?.42:-.42)),Ho.add(D)});const wf=Q(.8,.06,2.26,8017203);wf.position.y=2.33,Ho.add(wf),i.add(Ho);const yf=e(-F+.42,Tn-1.6);t(yf.x,yf.z,.8,2.3);const Mf=new g(new O(3.4,.03,3),new Jt({color:9067082,roughness:.95}));Mf.position.set(-4.4,.225,Tn-.4),i.add(Mf);const Sf=Q(1.5,.36,.46,7031342);Sf.position.set(-4.4,.34,Tn+1.15),i.add(Sf);const bf=new Ye(16768176,13,11,2);bf.position.set(-4.4,X-.6,Tn-.4),i.add(bf);const Ef=new g(new it(.02,.02,.5,6),pt(3813416));Ef.position.set(-4.4,X-.3,Tn-.4),i.add(Ef);const Tf=new g(new it(.24,.3,.26,18,1,!0),pt(16179900,{side:Oe,emissive:16757575,emissiveIntensity:.3,roughness:.95}));Tf.position.set(-4.4,X-.62,Tn-.4),i.add(Tf),[-1,1].forEach(E=>{const y=new g(new O(.14,.16,is-.1),zr);y.position.set(E*(F-.07),X-.22,Tn),i.add(y)}),[Hi+.07,Z-.07].forEach(E=>{const y=new g(new O(F*2-.1,.16,.14),zr);y.position.set(0,X-.22,E),i.add(y)}),[[-6.3,.95,"#e6cfa4","#f2dcb6","#b98d5c"],[-2.5,.8,"#dfc39a","#efd9b0","#a97f52"]].forEach(([E,y,D,W,J])=>{const yt=.9*y,te=1.18*y,Qt=new g(new O(yt,te,.06),pt(11569982,{metalness:.45,roughness:.45}));Qt.position.set(E,2.05,Hi+.21),i.add(Qt);const Nt=new g(new Te(yt-.14,te-.14),new Jt({map:af(D,W,J),roughness:.9}));Nt.position.set(E,2.05,Hi+.245),i.add(Nt)});const Vo=.6,Go=F,Af=Hi,Rf=Z,Vi=(Vo+Go)/2,Ze=(Af+Rf)/2,Hr=Ze-.2,Vr=1.15;{const E=Hr-Vr/2,y=Hr+Vr/2;for(const[yt,te]of[[Af,E],[y,Rf]]){const Qt=te-yt,Nt=new g(new O(_t,ot,Qt),_e);Nt.position.set(Vo,ot/2,(yt+te)/2),Nt.receiveShadow=!0,i.add(Nt);const de=e(Vo,(yt+te)/2);t(de.x,de.z,_t+.1,Qt)}const D=new g(new O(_t,ot-2.3,Vr),_e);D.position.set(Vo,(ot+2.3)/2,Hr),D.receiveShadow=!0,i.add(D);const W=pt(13349261,{roughness:.95});[-1,1].forEach(yt=>{const te=new g(new O(_t+.04,2.3,.05),W);te.position.set(Vo,1.15,Hr+yt*(Vr/2-.025)),i.add(te)});const J=new g(new O(_t+.04,.05,Vr),W);J.position.set(Vo,2.275,Hr),i.add(J)}const Cf=pt(8215100,{roughness:.7}),ug=pt(14275268,{roughness:.5}),fg=pt(15393750,{roughness:.45}),ci=Go-.35,Al=new g(new O(.6,.82,4.4),Cf);Al.position.set(ci,.41,Ze-.3),Al.castShadow=!0,i.add(Al);const Rl=new g(new O(.66,.06,4.5),ug);Rl.position.set(ci,.85,Ze-.3),Rl.receiveShadow=!0,i.add(Rl);const Pf=new g(new O(.04,.55,4.4),fg);Pf.position.set(Go-.08,1.16,Ze-.3),i.add(Pf);{const E=e(ci,Ze-.3);t(E.x,E.z,.7,4.5)}for(let E=0;E<5;E++){const y=Ze-2.4+E*.9,D=new g(new O(.03,.72,.8),pt(9069892,{roughness:.6}));D.position.set(ci-.31,.43,y),i.add(D);const W=new g(new O(.03,.03,.12),pt(4011568,{metalness:.5,roughness:.4}));W.position.set(ci-.34,.62,y+.3),i.add(W)}const If=new g(new O(.42,.04,.5),pt(12172994,{metalness:.6,roughness:.35}));If.position.set(ci,.83,Ze-1.5),i.add(If);const Lf=new g(new it(.018,.018,.26,8),pt(13225682,{metalness:.7,roughness:.3}));Lf.position.set(Go-.2,.98,Ze-1.5),i.add(Lf);const Df=new g(new O(.55,.04,.55),pt(3025962,{roughness:.4}));Df.position.set(ci,.88,Ze+.7),i.add(Df);for(const[E,y]of[[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]]){const D=new g(new it(.075,.075,.015,12),pt(1776153,{roughness:.5}));D.position.set(ci+E,.905,Ze+.7+y),i.add(D)}const Uf=new g(new O(.5,.16,.62),pt(13159632,{metalness:.5,roughness:.4}));Uf.position.set(ci,1.9,Ze+.7),i.add(Uf);const Nf=new g(new O(.24,.55,.24),pt(13159632,{metalness:.5,roughness:.4}));Nf.position.set(ci,2.25,Ze+.7),i.add(Nf);const Cl=new g(new O(.34,.72,1.9),Cf);Cl.position.set(Go-.2,1.85,Ze-1.9),Cl.castShadow=!0,i.add(Cl);for(let E=0;E<2;E++){const y=new g(new O(.03,.62,.9),pt(9069892,{roughness:.6}));y.position.set(Go-.38,1.85,Ze-2.35+E*.92),i.add(y)}const Pl=new g(new O(.72,1.75,.72),pt(14673126,{roughness:.35,metalness:.25}));Pl.position.set(ci,.88,Ze+1.35),Pl.castShadow=!0,i.add(Pl);const Ff=new g(new O(.74,.02,.74),pt(11120820,{metalness:.4,roughness:.4}));Ff.position.set(ci,1.12,Ze+1.35),i.add(Ff);{const E=e(ci,Ze+1.35);t(E.x,E.z,.8,.8)}const Il=new g(new O(1.05,.06,.85),pt(9135168,{roughness:.55}));Il.position.set(Vi-.5,.74,Ze-.2),Il.castShadow=!0,i.add(Il);for(const[E,y]of[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]]){const D=new g(new O(.06,.72,.06),pt(7294771,{roughness:.6}));D.position.set(Vi-.5+E,.36,Ze-.2+y),i.add(D)}{const E=e(Vi-.5,Ze-.2);t(E.x,E.z,1.1,.9)}[-1,1].forEach(E=>{const y=new g(new O(.42,.05,.42),pt(10122576,{roughness:.6}));y.position.set(Vi-.5,.45,Ze-.2+E*.72),i.add(y);const D=new g(new O(.42,.45,.05),pt(10122576,{roughness:.6}));D.position.set(Vi-.5,.68,Ze-.2+E*.93),i.add(D),[-1,1].forEach(W=>{const J=new g(new O(.04,.44,.04),pt(7294771,{roughness:.6}));J.position.set(Vi-.5+W*.18,.22,Ze-.2+E*.72),i.add(J)})}),[-.55,.35].forEach(E=>{const y=new g(new it(.008,.008,.5,6),pt(2827808));y.position.set(Vi-.5+E,X-.35,Ze-.2),i.add(y);const D=new g(new Gn(.14,.16,12,1,!0),pt(12083514,{roughness:.6,side:Oe}));D.position.set(Vi-.5+E,X-.62,Ze-.2),i.add(D);const W=new g(new Xt(.045,10,8),new Jt({color:16774102,emissive:16767392,emissiveIntensity:1.6}));W.position.set(Vi-.5+E,X-.68,Ze-.2),i.add(W)});const Of=new Ye(16768176,10,8,2);Of.position.set(Vi-.3,X-.75,Ze-.2),i.add(Of);const lo=-2.6,Gr=.6,Gi=-9.8,Wo=-7,Ll=(lo+Gr)/2,Wr=(Gi+Wo)/2,Dl=15002087,Bf=Pm(6,6,"rgb(226,232,230)","#b9c2c0",8);Bf.repeat.set((Gr-lo)/1.2,(Wo-Gi)/1.2);const Ul=new g(new O(Gr-lo,.02,Wo-Gi),new Jt({map:Bf,roughness:.55}));Ul.position.set(Ll,.215,Wr),Ul.receiveShadow=!0,i.add(Ul);const zf=Q(.1,X,Wo-Gi,Dl);zf.position.set(lo-.05,X/2,Wr),i.add(zf);const ka=.9,Ha=-.6;[[lo,Ha-ka/2],[Ha+ka/2,Gr]].forEach(([E,y])=>{const D=Q(y-E,X,.1,Dl);D.position.set((E+y)/2,X/2,Gi-.05),i.add(D);const W=e((E+y)/2,Gi-.05);t(W.x,W.z,y-E,.2)});const kf=Q(ka,X-2.1,.1,Dl);kf.position.set(Ha,2.1+(X-2.1)/2,Gi-.05),i.add(kf),[-1,1].forEach(E=>{const y=Q(.07,2.1,.15,15262422);y.position.set(Ha+E*(ka/2),1.05,Gi-.05),i.add(y)});const Hf=e(lo-.05,Wr);t(Hf.x,Hf.z,.2,Wo-Gi),n(lo,Gr,Gi,Wo,X);const Nl=16250867,Vf=Q(.26,.36,.4,Nl);Vf.position.set(.36,.3,-8.9),i.add(Vf);const Gf=Q(.36,.14,.44,Nl);Gf.position.set(.34,.47,-8.9),i.add(Gf);const Wf=Q(.4,.05,.46,16777215);Wf.position.set(.34,.56,-8.9),i.add(Wf);const Xf=Q(.16,.52,.42,Nl);Xf.position.set(.52,.62,-8.9),i.add(Xf);const qf=Q(.2,.04,.44,15526628);qf.position.set(.52,.9,-8.9),i.add(qf);const Yf=Q(.62,.48,.42,9069112);Yf.position.set(-1.9,.52,-9.55),i.add(Yf);const $f=Q(.68,.06,.46,15921386);$f.position.set(-1.9,.79,-9.55),i.add($f);const Zf=Q(.44,.1,.3,16777215);Zf.position.set(-1.9,.87,-9.55),i.add(Zf);const Kf=new g(new it(.022,.022,.22,10),pt(13159630,{metalness:.8,roughness:.25}));Kf.position.set(-1.9,1,-9.72),i.add(Kf);const Jf=Q(.05,.04,.16,13159630,{metalness:.8,roughness:.25});Jf.position.set(-1.9,1.11,-9.64),i.add(Jf);const jf=Q(.62,.82,.04,14149354,{metalness:.9,roughness:.08});jf.position.set(-1.9,1.78,-9.76),i.add(jf);const Qf=Q(.7,.9,.03,12559484);Qf.position.set(-1.9,1.78,-9.79),i.add(Qf);const t0=Q(1.1,.08,1,15659762);t0.position.set(-2.05,.18,-7.5),i.add(t0);const e0=Q(.03,1.9,1,13360352);e0.position.set(-2.56,1.35,-7.5),i.add(e0);const n0=new g(new O(.04,1.9,1),Nr);n0.position.set(-1.5,1.15,-7.5),i.add(n0);const i0=new g(new O(1.1,1.9,.04),Nr);i0.position.set(-2.05,1.15,-8),i.add(i0);const s0=Q(.3,.04,.04,13159630,{metalness:.8,roughness:.25});s0.position.set(-2.42,2.1,-7.5),i.add(s0);const o0=new g(new it(.09,.07,.06,14),pt(13159630,{metalness:.8,roughness:.25}));o0.position.set(-2.28,2.06,-7.5),i.add(o0);const Fl=new g(new it(.018,.018,.6,8),pt(13159630,{metalness:.8,roughness:.25}));Fl.rotation.x=Math.PI/2,Fl.position.set(-2.5,1.35,-8.9),i.add(Fl),[10467504,14205864].forEach((E,y)=>{const D=Q(.08,.5,.22,E);D.position.set(-2.5,1.1,-8.72-y*.26),i.add(D)});const r0=new g(new it(.22,.22,.05,16),pt(16643810,{emissive:16773840,emissiveIntensity:.5}));r0.position.set(Ll,X-.04,Wr),i.add(r0);const a0=new Ye(15397631,7,6,2);a0.position.set(Ll,X-.35,Wr),i.add(a0),hu(1,Tn+2,2.2,1.5,1.95),hu(-1,Ze+2.65,1.4,1.4,1.95);const ke=X+.15,ss=9.05,c0=7031342,Ol=14,Bl=(ke-.2)/Ol,zl=(Ee-ze)/Ol;for(let E=0;E<Ol;E++){const y=Ee-zl*(E+.5),D=.2+Bl*(E+1),W=Q(1.5,.06,zl+.04,c0);W.position.set(Me+.75,D,y),i.add(W);const J=Q(1.5,Bl,.04,5913894);J.position.set(Me+.75,D-Bl/2,y+zl/2),i.add(J)}const kl=Q(.08,.22,Ee-ze,5913894);kl.position.set(Me+.04,ke/2+.1,(Ee+ze)/2),kl.rotation.x=0,i.add(kl);for(let E=0;E<=4;E++){const y=E/4,D=Ee-(Ee-ze)*y,W=.2+(ke-.2)*y,J=Q(.05,.95,.05,c0);J.position.set(Me+1.46,W+.5,D),i.add(J)}const Hl=Q(.05,.05,Math.hypot(Ee-ze,ke-.2),9069112);Hl.position.set(Me+1.46,ke/2+.95,(Ee+ze)/2),Hl.rotation.x=Math.atan2(ke-.2,Ee-ze),i.add(Hl);const Vl=Q(F*2,.3,7,13216124);Vl.position.set(0,ke-.15,-10.5),Vl.receiveShadow=!0,i.add(Vl);const l0=Q(2,.3,.9,13216124);l0.position.set(Me+.75,ke-.15,-6.75),i.add(l0),n(-F,F,-14,-7,ss);const $n=.6,os=F,Xr=-14,Gl=-7,Va=15260868,d0=Q(os-7.5,ss-ke,.12,Va);d0.position.set((7.5+os)/2,(ke+ss)/2,Gl),i.add(d0);const h0=Q(6.5-$n,ss-ke,.12,Va);h0.position.set(($n+6.5)/2,(ke+ss)/2,Gl),i.add(h0);const u0=Q(1,ss-7,.12,Va);u0.position.set(7,7+(ss-7)/2,Gl),i.add(u0);const f0=Q(.12,ss-ke,7,Va);f0.position.set($n,(ke+ss)/2,-10.5),i.add(f0);const p0=new g(new O(os-$n,.06,7),new Jt({map:Ft,roughness:.75}));p0.position.set(($n+os)/2,ke+.03,-10.5),i.add(p0);const qr=1.9,Yr=1.5,$r=6,m0=new g(new Te(qr,Yr),new ve({map:al}));m0.position.set(($n+os)/2+.6,$r,Xr+.22),i.add(m0);const g0=new g(new O(qr,Yr,.05),Nr);g0.position.set(($n+os)/2+.6,$r,Xr+.26),i.add(g0),[[-1,0],[1,0]].forEach(([E])=>{const y=Q(.1,Yr+.2,.12,12559484);y.position.set(($n+os)/2+.6+E*(qr/2+.05),$r,Xr+.3),i.add(y)}),[[0,-1],[0,1]].forEach(([,E])=>{const y=Q(qr+.3,.1,.12,12559484);y.position.set(($n+os)/2+.6,$r+E*(Yr/2+.05),Xr+.3),i.add(y)});const _0=Q(qr+.3,.08,.26,15919314);_0.position.set(($n+os)/2+.6,$r-Yr/2-.05,Xr+.32),i.add(_0);const Ie=new Zt;Ie.position.y=ke+.06,i.add(Ie);const ho=new Zt;ho.position.set(6.4,0,-12.6);const x0=Q(1.25,.3,2.1,9069112);x0.position.y=.18,ho.add(x0);const v0=Q(1.15,.22,1.98,16249316);v0.position.y=.44,ho.add(v0);const w0=Q(1.2,.14,1.5,14196904);w0.position.set(0,.55,.2),ho.add(w0);const Wl=Q(.7,.16,.36,16644334);Wl.position.set(0,.6,-.78),Wl.rotation.x=-.25,ho.add(Wl);const y0=Q(1.35,.9,.1,9069112);y0.position.set(0,.6,-1.05),ho.add(y0),Ie.add(ho);const M0=Q(1.5,.06,.6,8017203);M0.position.set(2,.75,-13.55),Ie.add(M0),[[-.65,-.22],[.65,-.22],[-.65,.22],[.65,.22]].forEach(([E,y])=>{const D=Q(.07,.72,.07,5913894);D.position.set(2+E,.38,-13.55+y),Ie.add(D)});const S0=Q(.46,.06,.46,10252352);S0.position.set(2,.46,-12.9),Ie.add(S0);const b0=Q(.46,.5,.06,10252352);b0.position.set(2,.72,-12.68),Ie.add(b0);const E0=Q(1.1,2,.6,10252352);E0.position.set(1.3,1,-7.6),Ie.add(E0);const T0=Q(2.4,.03,1.8,12160378);T0.position.set(4.4,.03,-10.6),Ie.add(T0);const Xl=Q(.6,.14,.32,15984342);Xl.position.set(.1,.58,-.72),Xl.rotation.x=-.22,Ie.add(Xl);const A0=Q(1.24,.1,.42,3104090);A0.position.set(6.4,.62,-11.75),Ie.add(A0);const R0=Q(1.28,.12,2.12,8017203);R0.position.set(6.4,.09,-12.6),Ie.add(R0);const C0=Q(.44,.5,.44,9069112);C0.position.set(7.6,.25,-11.9),Ie.add(C0);const P0=new g(new it(.06,.08,.2,10),pt(12559484,{metalness:.3,roughness:.5}));P0.position.set(7.6,.6,-11.9),Ie.add(P0);const I0=new g(new it(.13,.16,.18,14,1,!0),pt(16179900,{side:Oe,emissive:16764820,emissiveIntensity:.55}));I0.position.set(7.6,.8,-11.9),Ie.add(I0),[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]].forEach(([E,y])=>{const D=Q(.045,.44,.045,5913894);D.position.set(2+E,.22,-12.9+y),Ie.add(D)});const L0=new g(new it(.07,.09,.05,12),pt(3104090));L0.position.set(1.45,.8,-13.6),Ie.add(L0);const D0=new g(new it(.018,.018,.42,8),pt(3104090));D0.position.set(1.45,1,-13.6),Ie.add(D0);const ql=new g(new Gn(.12,.16,12,1,!0),pt(3104090,{side:Oe}));ql.position.set(1.45,1.2,-13.55),ql.rotation.x=.5,Ie.add(ql),[[9259580,.06],[3104090,.05],[13216124,.04]].forEach(([E,y],D)=>{const W=Q(.24,.045,.17,E);W.position.set(2.35,.79+y+D*.045,-13.62),Ie.add(W)});const U0=new g(new it(.045,.04,.11,10),pt(12601404));U0.position.set(2.62,.83,-13.45),Ie.add(U0);const Yl=Q(.22,.02,.28,15919314);Yl.position.set(1.95,.79,-13.35),Yl.rotation.y=.2,Ie.add(Yl),[-1,1].forEach(E=>{const y=Q(.52,1.9,.03,9069112);y.position.set(1.3+E*.28,1,-7.6+.31),Ie.add(y);const D=new g(new Xt(.035,8,6),pt(12163672,{metalness:.3,roughness:.5}));D.position.set(1.3+E*.06,1,-7.6+.35),Ie.add(D)});const N0=Q(.22,.04,1.3,9069112);N0.position.set(.74,1.5,-10.4),Ie.add(N0);const F0=Q(.22,.04,1.3,9069112);F0.position.set(.74,2.05,-10.4),Ie.add(F0),[9259580,3104090,13216124,5208646,7031342,11891279,4020843].forEach((E,y)=>{const D=.2+y%3*.05,W=Q(.16,D,.055,E);W.position.set(.74,1.52+D/2,-10.95+y*.16),Ie.add(W)}),[4020843,9259580,13216124].forEach((E,y)=>{const D=Q(.15,.18,.05,E);D.position.set(.74,2.07+.09,-10.2+y*.15),Ie.add(D)});const O0=Q(.03,.82,.62,15919314);O0.position.set(.68,2.5,-8.9),Ie.add(O0);const B0=Q(.02,.62,.44,12601404);B0.position.set(.7,2.5,-8.9),Ie.add(B0),[-1,1].forEach(E=>{const y=Q(.34,1.9,.06,15919314);y.position.set(5.4+E*1.02,5.9,-13.72),Ie.add(y)});const z0=Q(2.7,.05,.05,5913894);z0.position.set(5.4,6.88,-13.72),Ie.add(z0);const k0=new g(new it(.2,.17,.26,12),pt(11896666,{roughness:.98}));k0.position.set(2.4,.13,-7.9),Ie.add(k0);const H0=new Ye(16770752,9,8,2);H0.position.set(4.4,7.9,-10.5),i.add(H0);const V0=new g(new it(.22,.28,.24,16,1,!0),pt(16179900,{side:Oe,emissive:16757575,emissiveIntensity:.3,roughness:.95}));V0.position.set(4.4,8.05,-10.5),i.add(V0);const G0=new g(new it(.015,.015,.9,6),pt(3813416));G0.position.set(4.4,8.6,-10.5),i.add(G0);const W0=Pm(7,7,"rgb(206,168,124)","#9c7a52",12);W0.repeat.set(($n-Wt)/2.1,(le-Kt)/2.1);const $l=new g(new O($n-Wt-.1,.04,le-Kt-.1),new Jt({map:W0,roughness:.8}));$l.position.set((Wt+$n)/2,ke+.02,(Kt+le)/2),$l.receiveShadow=!0,i.add($l);const X0=(E,y,D,W)=>{const J=Q(E,.08,y,15259828);J.position.set(D,ke+Ts+.04,W),i.add(J)};X0(.5,le-Kt,Wt+.08,(Kt+le)/2),X0($n-Wt,.5,(Wt+$n)/2,Kt+.08),[[-5.6,-9],[-4.4,-9]].forEach(([E,y])=>{const D=Q(.6,.08,.6,10252352);D.position.set(E,ke+.46,y),i.add(D);const W=Q(.52,.06,.52,9259580);W.position.set(E,ke+.52,y),i.add(W);const J=Q(.6,.5,.07,10252352);J.position.set(E,ke+.72,y-.3),i.add(J),[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]].forEach(([yt,te])=>{const Qt=Q(.05,.46,.05,5913894);Qt.position.set(E+yt,ke+.23,y+te),i.add(Qt)})});const q0=new g(new it(.34,.34,.05,18),pt(10252352));q0.position.set(-5,ke+.56,-9.9),i.add(q0);const Y0=new g(new it(.05,.09,.55,10),pt(5913894));Y0.position.set(-5,ke+.28,-9.9),i.add(Y0);const $0=new g(new it(.05,.04,.09,12),pt(15919314));$0.position.set(-4.9,ke+.63,-9.85),i.add($0);const Z0=new g(new it(.3,.23,.44,14),pt(11891279));Z0.position.set(-7,ke+.22,-13.2),i.add(Z0);const K0=new g(new it(.045,.06,.7,8),pt(7031342));K0.position.set(-7,ke+.78,-13.2),i.add(K0);for(let E=0;E<7;E++){const y=E*.9,D=Q(.46,.05,.16,5208646);D.position.set(-7+Math.cos(y)*.2,ke+1.06+E%3*.12,-13.2+Math.sin(y)*.2),D.rotation.y=y,D.rotation.z=.35,i.add(D)}[[-7.55,-8.4],[-7.55,-11.2]].forEach(([E,y])=>{const D=new g(new it(.15,.11,.24,12),pt(11891279));D.position.set(E,ke+Ts+.12,y),i.add(D);const W=new g(new Xt(.18,10,8),pt(5208646));W.position.set(E,ke+Ts+.34,y),i.add(W);for(let J=0;J<4;J++){const yt=new g(new Xt(.045,6,5),pt(12601404));yt.position.set(E+Math.cos(J*1.6)*.12,ke+Ts+.4+J%2*.06,y+Math.sin(J*1.6)*.12),i.add(yt)}});const Ga=(wt.x0+wt.x1)/2,Wi=j-.1,pg=(()=>{const E=document.createElement("canvas");E.width=128,E.height=256;const y=E.getContext("2d");y.fillStyle="#8d4a3c",y.fillRect(0,0,128,256);for(let W=0;W<256;W+=32)y.fillStyle="rgba(232,214,180,0.85)",y.fillRect(10,W+6,108,5),y.fillStyle="rgba(46,74,72,0.8)",y.fillRect(10,W+17,108,4);y.strokeStyle="rgba(240,226,196,0.9)",y.lineWidth=5,y.strokeRect(6,6,116,244);const D=new je(E);return D.colorSpace=xe,D})(),J0=new g(new O(1.6,.05,3.4),new Jt({map:pg,roughness:.96}));J0.position.set(Ga,.245,Wi-1.9),i.add(J0);const As=-F+.42,Xi=Wi-3.3,j0=Q(.4,.07,1.7,8215096);j0.position.set(As,.86,Xi),i.add(j0),[[-1,-.75],[-1,.75],[1,-.75],[1,.75]].forEach(([E,y])=>{const D=Q(.07,.83,.07,5913894);D.position.set(As+E*.14,.415,Xi+y),i.add(D)});const Q0=Q(.34,.05,1.5,8215096);Q0.position.set(As,.3,Xi),i.add(Q0);const tp=new g(new it(.19,.16,.24,12),pt(11896666,{roughness:.98}));tp.position.set(As,.45,Xi-.45),i.add(tp);const ep=new g(new Xt(.17,14,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),pt(10465448,{roughness:.4}));ep.position.set(As,.97,Xi+.5),i.add(ep);const np=new g(new it(.08,.11,.3,12),pt(12559484,{metalness:.3,roughness:.5}));np.position.set(As,1.05,Xi-.3),i.add(np);const ip=new g(new it(.17,.21,.24,14,1,!0),pt(15918278,{side:Oe,emissive:16767392,emissiveIntensity:.25}));ip.position.set(As,1.32,Xi-.3),i.add(ip);const sp=e(As,Xi);t(sp.x,sp.z,.5,1.8);const op=Q(.04,1.1,.72,14149354,{metalness:.88,roughness:.1});op.position.set(-F+.2,1.85,Xi),i.add(op);const rp=Q(.05,1.22,.84,11569982,{metalness:.4,roughness:.5});rp.position.set(-F+.18,1.85,Xi),i.add(rp);const Wa=wt.x1+1,ap=Q(1.2,.09,.4,10252352);ap.position.set(Wa,.44,Wi-.28),i.add(ap),[[-.5,-1],[.5,-1],[-.5,1],[.5,1]].forEach(([E,y])=>{const D=Q(.07,.42,.07,5913894);D.position.set(Wa+E,.21,Wi-.28+y*.13),i.add(D)}),[[-.22,7031342],[.16,7031342]].forEach(([E,y])=>{const D=Q(.12,.03,.3,y);D.position.set(Wa+E,.24,Wi-.3),i.add(D)});const cp=e(Wa,Wi-.28);t(cp.x,cp.z,1.3,.5);const Zr=-F+.6,Kr=Wi-.7,lp=new g(new it(.055,.065,1.78,10),pt(4862240));lp.position.set(Zr,.89,Kr),i.add(lp);const dp=new g(new it(.22,.24,.05,14),pt(4862240));dp.position.set(Zr,.03,Kr),i.add(dp);for(let E=0;E<4;E++){const y=E/4*Math.PI*2,D=Q(.07,.07,.3,4862240);D.position.set(Zr+Math.cos(y)*.13,1.62,Kr+Math.sin(y)*.13),D.rotation.y=-y,i.add(D)}const hp=Q(.16,.72,.05,9259580);hp.position.set(Zr+.24,1.28,Kr+.04),i.add(hp);const up=e(Zr,Kr);t(up.x,up.z,.5,.5);const fp=new Ye(16766882,16,9,2);fp.position.set(Ga,X-.7,Wi-1.7),i.add(fp);const pp=new g(new it(.014,.014,.55,6),pt(3813416));pp.position.set(Ga,X-.28,Wi-1.7),i.add(pp);const mp=new g(new it(.13,.2,.2,14,1,!0),pt(15918278,{side:Oe,emissive:16767392,emissiveIntensity:.5}));mp.position.set(Ga,X-.62,Wi-1.7),i.add(mp),i.updateMatrixWorld(!0);const mg=new Le().copy(i.matrixWorld).invert(),Jr=new Map,gp=[];i.traverse(E=>{if(!E.isMesh||!E.geometry||E.userData.keepMesh)return;const y=E.material;if(!y||Array.isArray(y)||y.map||y.transparent||y.uniforms||!E.geometry.getAttribute("uv")||!E.geometry.getAttribute("normal"))return;Jr.has(y.uuid)||Jr.set(y.uuid,{mat:y,geos:[],meshes:[]});const D=E.geometry.clone();D.applyMatrix4(new Le().multiplyMatrices(mg,E.matrixWorld)),Jr.get(y.uuid).geos.push(D),Jr.get(y.uuid).meshes.push(E)});let _p=0;return Jr.forEach(({mat:E,geos:y,meshes:D})=>{if(y.length<2){y.forEach(yt=>yt.dispose());return}const W=Yc(y,!1);if(y.forEach(yt=>yt.dispose()),!W)return;const J=new g(W,E);J.castShadow=!0,J.receiveShadow=!0,i.add(J),_p+=D.length,D.forEach(yt=>gp.push(yt))}),gp.forEach(E=>{E.parent&&E.parent.remove(E)}),i.userData.mergedFrom=_p,{fan:ki,roomLight:Ml}}const ei=new Map,Dm='Tajawal, "Noto Kufi Arabic", "Geeza Pro", "Segoe UI", system-ui, sans-serif';function Na(i,t){const e=new je(i);return e.colorSpace=xe,e.anisotropy=4,t&&(e.wrapS=e.wrapT=Ge,e.repeat.set(t[0],t[1])),e}function H1(i,t={}){const{w:e=512,h:n=160,bg:s="#FFF6E2",fg:o="#2B1B3A",border:r="#E2B25F"}=t,a=`s|${i}|${e}|${n}|${s}|${o}|${r}`;if(ei.has(a))return ei.get(a);const c=document.createElement("canvas");c.width=e,c.height=n;const l=c.getContext("2d");l.fillStyle=s,l.fillRect(0,0,e,n);const d=Math.max(6,n*.055);l.strokeStyle=r,l.lineWidth=d,l.strokeRect(d/2,d/2,e-d,n-d),l.fillStyle=o,l.textAlign="center",l.textBaseline="middle",l.direction="rtl";let h=Math.floor(n*.52);for(l.font=`700 ${h}px ${Dm}`;l.measureText(i).width>e*.86&&h>14;)h-=2,l.font=`700 ${h}px ${Dm}`;l.fillText(i,e/2,n/2+n*.04);const u=Na(c);return ei.set(a,u),u}function BM(){const i="sand";if(ei.has(i))return ei.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#E7D2A8",e.fillRect(0,0,128,128);for(let s=0;s<900;s++){const o=Math.random()*128,r=Math.random()*128;e.fillStyle=Math.random()>.5?"rgba(196,166,116,0.35)":"rgba(255,246,226,0.35)",e.fillRect(o,r,2,2)}const n=Na(t,[40,40]);return ei.set(i,n),n}function Um(){const i="stone";if(ei.has(i))return ei.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#D8C6A4",e.fillRect(0,0,128,128),e.strokeStyle="rgba(150,126,94,0.5)",e.lineWidth=2;for(let s=0;s<=128;s+=32){e.beginPath(),e.moveTo(0,s),e.lineTo(128,s),e.stroke();const o=s/32%2?32:0;for(let r=o;r<=128;r+=64)e.beginPath(),e.moveTo(r,s),e.lineTo(r,s+32),e.stroke()}const n=Na(t,[1,1]);return n.wrapS=n.wrapT=Ge,ei.set(i,n),n}function Nm(i="plain"){const t=`sidewin-${i}`;if(ei.has(t))return ei.get(t);const e=128,n=192,s=document.createElement("canvas");s.width=e,s.height=n;const o=s.getContext("2d");o.fillStyle="#E3CFAC",o.fillRect(0,0,e,n);const r=26,a=18,c=76,l=132;o.fillStyle="#8d7654",o.fillRect(r-5,a-5,c+10,l+10);const d=o.createLinearGradient(0,a,0,a+l);if(d.addColorStop(0,"#6f6194"),d.addColorStop(.45,"#8a7a9c"),d.addColorStop(1,"#b9906f"),o.fillStyle=d,o.fillRect(r,a,c,l),o.save(),o.globalAlpha=.18,o.fillStyle="#ffffff",o.beginPath(),o.moveTo(r,a+l*.55),o.lineTo(r+c,a+l*.12),o.lineTo(r+c,a+l*.3),o.lineTo(r,a+l*.78),o.closePath(),o.fill(),o.restore(),o.strokeStyle="#8a6b4a",o.lineWidth=6,o.strokeRect(r,a,c,l),o.lineWidth=4,o.beginPath(),o.moveTo(r+c/2,a),o.lineTo(r+c/2,a+l),o.moveTo(r,a+l*.42),o.lineTo(r+c,a+l*.42),o.stroke(),i==="shutters")for(const u of[4,e-22]){o.fillStyle="#6b4630",o.fillRect(u,a-2,18,l+4),o.fillStyle="#57381f";for(let f=0;f<9;f+=1)o.fillRect(u+3,a+6+f*(l/9),12,4)}else if(i==="mashrabiya"){o.save(),o.beginPath(),o.rect(r,a+l*.42,c,l*.58),o.clip(),o.strokeStyle="#4a2f1f",o.lineWidth=3;for(let u=-6;u<12;u+=1)o.beginPath(),o.moveTo(r+u*12,a+l*.42),o.lineTo(r+u*12+60,a+l),o.stroke(),o.beginPath(),o.moveTo(r+u*12,a+l),o.lineTo(r+u*12+60,a+l*.42),o.stroke();o.restore()}o.save(),o.globalAlpha=.22,o.fillStyle="#6b5540";for(let u=0;u<7;u+=1){const f=r+4+u*11,x=12+u*7%20;o.fillRect(f,a+l+6,3+u%3,x)}o.restore(),o.save(),o.globalAlpha=.35,o.fillStyle="#4a3524",o.fillRect(r-6,a+l+2,c+12,5),o.restore();const h=Na(s);return ei.set(t,h),h}function Od(){const i="plaster";if(ei.has(i))return ei.get(i);const t=512,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#dcc49a"),s.addColorStop(.5,"#d3b98d"),s.addColorStop(1,"#c9ad82"),n.fillStyle=s,n.fillRect(0,0,t,t);for(let r=0;r<90;r+=1){const a=Math.random()*t,c=Math.random()*t,l=24+Math.random()*90,d=Math.random()>.5,h=n.createRadialGradient(a,c,0,a,c,l);h.addColorStop(0,d?"rgba(238,222,190,0.30)":"rgba(160,132,96,0.24)"),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.beginPath(),n.arc(a,c,l,0,Math.PI*2),n.fill()}for(let r=0;r<26;r+=1){const a=Math.random()*t,c=3+Math.random()*14,l=40+Math.random()*200,d=Math.random()*(t-l),h=n.createLinearGradient(0,d,0,d+l);h.addColorStop(0,"rgba(120,95,66,0.20)"),h.addColorStop(1,"rgba(120,95,66,0)"),n.fillStyle=h,n.fillRect(a,d,c,l)}for(let r=0;r<6;r+=1){const a=Math.random()*(t-120),c=Math.random()*(t-90),l=40+Math.random()*90,d=30+Math.random()*70;n.fillStyle=Math.random()>.5?"rgba(226,206,172,0.55)":"rgba(188,160,120,0.45)",n.fillRect(a,c,l,d),n.strokeStyle="rgba(150,124,88,0.35)",n.lineWidth=1.5,n.strokeRect(a,c,l,d)}const o=Na(e,[1,1]);return o.wrapS=o.wrapT=Ge,ei.set(i,o),o}const zM={cinema:12823696,gem:13809039,pyramids:13349007,mosque:13217677,uni:13086094,dorm:13480077,ashrafco:13612440,villa:12560265,cafe:12888459,mall:12099713,rest:12822664,zoo:13020558,station:12953741,bday:14268049,tower:13086349,wed:13218192,flat:12493700,train:13809302,airport:12298643},kM={airport:13693439,ashrafco:16777215,bday:16777215,cafe:16777215,cinema:15204351,dorm:16777215,flat:14285311,gem:16777215,mall:12174002,mosque:16777215,rest:15728639,tower:16121855,train:16777215,uni:15925247,villa:15859711},Fm=1,Uc=.15,bo=.22,yc=.8/(1-Uc-bo),yo=3.8,Om=3.1,Bm=3,zm={cinema:"stone3",gem:"stone3",uni:"stone3",train:"stone3",tower:"stone3",ashrafco:"stone3",dorm:"apart70",flat:"apart70",station:"apart70",rest:"apart70",cafe:"plaster3",mosque:"plaster3",villa:"plaster3",bday:"plaster3",mall:"modern3",airport:"modern3",nile:"nileside"},HM={cinema:"roof_cairo",gem:"roof_cairo",mosque:"roof_cairo",uni:"roof_cairo",dorm:"roof_cairo",ashrafco:"roof_cairo",villa:"roof_cairo",cafe:"roof_cairo",rest:"roof_cairo",bday:"roof_cairo",tower:"roof_cairo",wed:"roof_cairo",flat:"roof_cairo",train:"roof_cairo",mall:"roof_modern",airport:"roof_modern",park:"roof_cairo",nile:"roof_cairo",party:"roof_cairo"},km=.46,VM=.86,GM=new Aa;let Nc=0,nu;const WM=new Promise(i=>{nu=i});function fa(i,t){Nc+=1;const e=GM.load(i,()=>{Nc-=1,t&&t(e),Nc===0&&nu()});return e.colorSpace=xe,e.anisotropy=4,e}const Bd=new Map;function Fe(i,t={}){const e=i+JSON.stringify(t);return Bd.has(e)||Bd.set(e,new Jt({color:i,roughness:.9,metalness:0,...t})),Bd.get(e)}function ae(i,t,e,n,s){return new g(new O(i,t,e),Fe(n,s))}const Mi={sand:15390382,wall:14996402,ink:2825018,gold:14856799,cream:16774882,rose:14048384},Hm={cinema:{w:16,d:14,h:9,color:14267266,kind:"cinema"},gem:{w:26,d:20,h:14,color:15128248,kind:"museum"},pyramids:{w:38,d:28,h:0,color:Mi.sand,kind:"pyramids",open:!0},mosque:{w:16,d:16,h:9,color:15392708,kind:"mosque"},uni:{w:20,d:14,h:10,color:14732200,kind:"arches"},dorm:{w:14,d:12,h:18,color:14272166,kind:"tower"},ashrafco:{w:14,d:12,h:7,color:13220774,kind:"warehouse"},villa:{w:24,d:15,h:9.5,color:15786696,kind:"villa",slot:24,setback:12.5},cafe:{w:12,d:10,h:6,color:14264698,kind:"cafe"},park:{w:34,d:16,h:6.1,kind:"fair",band:1.6},mall:{w:18,d:14,h:12,color:15128252,kind:"mall"},nile:{w:34,d:16,h:6.1,kind:"nile",band:1.6},party:{w:26,d:16,h:7.5,kind:"party",band:1.6},rest:{w:14,d:12,h:7,color:14465172,kind:"generic"},zoo:{w:24,d:18,h:5,color:14075556,kind:"zoo",open:!0},station:{w:16,d:14,h:6,color:13616820,kind:"gas",open:!0},bday:{w:13,d:11,h:7,color:15257012,kind:"generic"},tower:{w:12,d:12,h:40,color:14734006,kind:"cairoTower"},wed:{w:20,d:16,h:5,color:15128248,kind:"garden",open:!0},flat:{w:13,d:11,h:14,color:14207148,kind:"tower"},train:{w:24,d:16,h:11,color:14865334,kind:"hall"},airport:{w:28,d:18,h:11,color:14602944,kind:"hall"}};function Vm(i,t=6,e=1.5,n={}){const s=H1(i,n);return new g(new Te(t,e),new ve({map:s,toneMapped:!1}))}function XM(i=5){const t=new Zt,e=new g(new it(.16,.26,i,6),Fe(10122576));e.position.y=i/2,t.add(e);const n=Fe(6261317,{side:Oe});for(let s=0;s<6;s++){const o=new g(new Gn(.42,2.6,4),n);o.position.y=i-.2,o.rotation.z=Math.PI*.42,o.rotation.y=s/6*Math.PI*2,o.position.x=Math.cos(s/6*Math.PI*2)*.9,o.position.z=Math.sin(s/6*Math.PI*2)*.9,o.rotation.x=0,t.add(o)}return t}function qM(){const i=new Zt,t=Fe(3354682),e=new g(new it(.16,.22,.34,10),t);e.position.y=.17,i.add(e);const n=new g(new it(.05,.075,2.45,10),t);n.position.y=1.52,i.add(n);const s=new g(new it(.105,.105,.1,10),t);s.position.y=2.7,i.add(s);const o=new g(new it(.075,.105,.2,6),new Jt({color:8011538,emissive:16751932,emissiveIntensity:1.15,roughness:.45,metalness:0})),r=new g(new bi(1.5,18),new ve({color:16757854,transparent:!0,opacity:.1,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.02,o.position.y=2.86,i.add(o);const a=new g(new Gn(.13,.12,6),t);a.position.y=3.01,i.add(a);const c=new g(new Xt(.035,8,6),t);return c.position.y=3.1,i.add(c),i.add(r),i}function YM(i){const t=[],e=[],n=(R,ft,nt,at,ut)=>e.push({minX:R,maxX:ft,minZ:nt,maxZ:at,ceilY:ut}),s=[],o=new Map,r=[],a=new g(new Te(900,900),new Jt({color:Mi.sand,map:BM(),roughness:1}));a.rotation.x=-Math.PI/2,a.name="ground",a.receiveShadow=!0,i.add(a);const c=(R,ft,nt,at)=>{t.push({minX:R-nt/2,maxX:R+nt/2,minZ:ft-at/2,maxZ:ft+at/2})},l=5.2,d=3,h=2.4,u={w:14,d:12,h:8,color:Mi.wall,kind:"generic"},f=(R,ft)=>ft.slot||(ft.h>0&&R.facade?Math.min(ft.h,yo)*yc:ft.w),x=[],w=[],p=[];Js.forEach((R,ft)=>{const nt=Hm[R.id]||u,at={pl:R,cf:nt,w:f(R,nt)};nt.h>0?(ft%2===0?x:w).push(at):p.push(at)});const m=new Map,M=[];let S=0,T=0;function N(R,ft){let at=-(R.reduce((ut,Tt)=>ut+Tt.w,0)+h*Math.max(0,R.length-1))/2;S=Math.min(S,at);for(const ut of R){const Tt=at+ut.w/2,It=ft===0?-1:1;m.set(ut.pl.id,{x:Tt,z:It*(l+d+(ut.cf.setback||0)+ut.cf.d/2),facing:ft}),at+=ut.w+h,T=Math.max(T,at)}}N(x,Math.PI),N(w,0),p.forEach((R,ft)=>{const nt=ft%2===0?1:-1;m.set(R.pl.id,{x:-70+ft*42,z:nt*(l+d+R.cf.d/2+46),facing:nt>0?Math.PI:0})});for(const R of Js){const ft=Hm[R.id]||u,nt=m.get(R.id)||{x:R.x*Fm,z:R.z*Fm,facing:0},at=nt.x,ut=nt.z,Tt=nt.facing,It=Math.cos(Tt),C=Math.sin(Tt),b=(tt,bt)=>({x:at+tt*It+bt*C,z:ut-tt*C+bt*It}),H=new Zt;if(H.position.set(at,.12,ut),H.rotation.y=Tt,i.add(H),R.id==="villa"){OM({group:H,addCollider:c,toWorld:b,addInterior:n}),M.push({x:at,side:Math.sign(ut)||1,gap:17.5}),M.push({x:at,side:-(Math.sign(ut)||1),gap:6.5});const tt=b(0,22.5);o.set(R.id,{place:R,center:{x:at,z:ut},entrance:{x:tt.x,z:tt.z},group:H});continue}const lt=ft.w+6,Mt=ft.d+6,ht=Um().clone();ht.needsUpdate=!0,ht.wrapS=ht.wrapT=Ge,ht.repeat.set(lt/2,Mt/4);const kt=new g(new O(lt,.12,Mt),new Jt({color:13349778,map:ht,roughness:1}));kt.position.set(at,.06,ut),i.add(kt),s.push({minX:at-lt/2,maxX:at+lt/2,minZ:ut-Mt/2,maxZ:ut+Mt/2,h:.12});const Lt=new g(new O(lt+.4,.18,Mt+.4),Fe(12889734));Lt.position.set(at,.09,ut),Lt.renderOrder=-1,i.add(Lt);const dt=ft.d,pe=R.facade?zm[R.id]:null,At=pe?Om*Bm:0,gt=pe?Math.max(1,Math.min(3,Math.round((ft.h-yo)/At))):0,ct=pe?yo+gt*At+.5:ft.h;ct>0&&M.push({x:at,side:Math.sign(ut)||1});const Et=ct>0&&R.facade?fa("/emy-world-3d/"+R.facade):null,St=pe?fa("/emy-world-3d/art/storeys/g_"+R.id+".webp"):null,Yt=R.facade?HM[R.id]:null,Bt=Yt?fa("/emy-world-3d/art/storeys/"+Yt+".webp"):null,ue=yo*(ft.band||1),Y=Et?Math.min(ct,ue):0,Rt=Y*yc,K=ft.slot||(Et?Rt:ft.w);if(Et&&(Et.wrapS=Et.wrapT=Vn,Et.repeat.set(1,1-Uc-bo),Et.offset.set(0,bo)),ct>0){if(Et){const tt=Od().clone();tt.needsUpdate=!0,tt.wrapS=tt.wrapT=Ge,tt.repeat.set(Math.max(1,dt/9),Math.max(1,ct/9));const bt=zM[R.id]||15786178,Wt=[0,.16,.3,.09,.22][R.id.length%5],ce=new se(bt).lerp(new se(8019778),Wt).getHex(),Kt=ce,le=new Jt({color:ce,map:tt,roughness:.95}),nn=Fe(10125148),Ke=new g(new O(K,ct,dt),[le,le,nn,le,le,le]);Ke.position.y=ct/2,Ke.castShadow=!0,Ke.receiveShadow=!0,H.add(Ke);const Dn=new g(new Te(Rt,Y),new ve({map:Et,toneMapped:!1}));Dn.position.set(0,Y/2,dt/2+.01),H.add(Dn),[-1,1].forEach(Ae=>{for(let Re=.7;Re<ct-.3;Re+=1.3){const Ue=ae(.28,1.05,.3,14271131);Ue.position.set(Ae*(K/2-.04),Re,dt/2-.15),H.add(Ue)}});const He=ae(K+.2,.8,dt+.2,new se(ce).multiplyScalar(.82).getHex());He.position.y=.4,H.add(He),[-1,1].forEach(Ae=>{const Re=ae(.32,.3,dt+.34,Kt);Re.position.set(Ae*(K/2+.05),ct-.15,0),H.add(Re)});const sn=ct>12?5:4,En=Math.max(2,Math.round(dt/2.7)),gi=14996142,Be=[7307116,9068354,6254458,10123854];if([-1,1].forEach(Ae=>{for(let Ce=0;Ce<sn;Ce++){const A=2.4+Ce*((ct-3.4)/Math.max(1,sn-1));for(let F=0;F<En;F++){const Z=-dt/2+dt/(En+1)*(F+1),j=(Ce*3+F)%5,X=ae(.12,1.66,1.26,gi);X.position.set(Ae*(K/2+.06),A,Z),H.add(X);const _t=new Jt({map:Nm(j===0?"shutters":j===1?"mashrabiya":"plain"),color:10132118,roughness:.45,metalness:.1}),Ft=new g(new O(.08,1.4,1),_t);Ft.position.set(Ae*(K/2+.035),A,Z),H.add(Ft);const qt=ae(.34,.12,1.42,14206108);if(qt.position.set(Ae*(K/2+.1),A-.9,Z),H.add(qt),j===2||j===3){const $t=Be[(Ce+F)%Be.length];[-1,1].forEach(re=>{const he=ae(.07,1.4,.44,$t);he.position.set(Ae*(K/2+.1),A,Z+re*.42),H.add(he)})}if(j===4){const $t=ae(.4,.42,.66,14078922);$t.position.set(Ae*(K/2+.26),A-.58,Z),H.add($t);const re=ae(.03,.34,.58,9407620);re.position.set(Ae*(K/2+.47),A-.58,Z),H.add(re)}}}const Re=new g(new it(.07,.07,ct,6),Fe(9274488));Re.position.set(Ae*(K/2+.1),ct/2,dt/2-.3),H.add(Re);const Ue=ae(.02,2.2+ct%1.7,1.5,7034176,{transparent:!0,opacity:.1});Ue.position.set(Ae*(K/2+.02),1.2,-dt/2+1.6),H.add(Ue)}),St){const Ae=At*.8,Re=Math.min(1,Rt/Ae);for(let Ue=0;Ue<gt;Ue++){const Ce=Ue===0?St:St.clone();Ce.needsUpdate=!0,Ce.wrapS=Ce.wrapT=Vn;const A=Ue%2===1;Ce.repeat.set(A?-Re:Re,1),Ce.offset.set(A?(1+Re)/2:(1-Re)/2,0);const F=new g(new Te(Rt,At),new ve({map:Ce,toneMapped:!1}));F.position.set(0,Y+At*(Ue+.5),dt/2+.012+Ue*.002),H.add(F)}}if(!St&&ct>Y+1.4){const Ae=Math.max(2,Math.round(K/2.2));for(let Re=Y+1.5;Re+1.2<ct;Re+=3)for(let Ue=0;Ue<Ae;Ue++){const Ce=-K/2+K/(Ae+1)*(Ue+1),A=(Math.round(Re)+Ue)%3===1?"shutters":"plain",F=Nm(A),Z=new Jt({map:F,roughness:.55,metalness:.05}),j=new g(new O(1.15,1.55,.1),Z);j.position.set(Ce,Re,dt/2+.05),H.add(j);const X=ae(1.35,.12,.3,15258798);X.position.set(Ce,Re-.84,dt/2+.09),H.add(X)}}if(Bt){Bt.wrapS=Bt.wrapT=Vn;const Ae=VM-km;Bt.repeat.set(1,Ae),Bt.offset.set(0,km);const Re=1.5/Ae,Ue=Rt/Re,Ce=new g(new Te(Rt,Ue),new Jt({map:Bt,color:kM[R.id]||16777215,roughness:1,metalness:0}));Ce.position.set(0,ct-.1+Ue/2,dt/2+.02),H.add(Ce)}const yn=ae(K-.24,.25,dt-.24,9137997);yn.position.y=ct+.45,H.add(yn);const De=ae(Rt+1.2,.3,1.6,14469540);De.position.set(0,.15,dt/2+.7),H.add(De);const On=ae(Rt+1.2,.06,1.65,9270096);On.position.set(0,.03,dt/2+.7),H.add(On)}else{const tt=Od().clone();tt.needsUpdate=!0,tt.wrapS=tt.wrapT=Ge,tt.repeat.set(Math.max(1,K/9),Math.max(1,ct/9));const bt=new Jt({color:ft.color,map:tt,roughness:.95}),Wt=new g(new O(K,ct,dt),bt);Wt.position.y=ct/2,Wt.castShadow=!0,Wt.receiveShadow=!0,H.add(Wt);const ce=ae(K+.6,.5,dt+.6,15984328);ce.position.y=ct+.2,H.add(ce);const Kt=[...R.id].reduce((le,nn)=>le+nn.charCodeAt(0),7);LM(H,{w:K,h:ct,d:dt,kind:ft.kind,seed:Kt,mat:Fe})}c(at,ut,K,dt)}if(ct===0&&R.facade){const tt=yo,bt=5,Wt=yo*yc,ce=fa("/emy-world-3d/"+R.facade);ce.wrapS=ce.wrapT=Vn,ce.repeat.set(.94,1-Uc-bo),ce.offset.set(.03,bo);const Kt=ut>0?Math.PI:0,le=new Zt;le.position.set(at,.12,ut-Math.sign(ut)*(dt/2+3.2)),le.rotation.y=Kt,i.add(le);const nn=Od().clone();nn.needsUpdate=!0,nn.wrapS=nn.wrapT=Ge,nn.repeat.set(Math.max(1,bt/9),Math.max(1,tt/9));const Ke=new Jt({color:15786178,map:nn,roughness:.95}),Dn=Fe(10125148),He=new g(new O(Wt,tt,bt),[Ke,Ke,Dn,Ke,Ke,Ke]);He.position.y=tt/2,He.castShadow=!0,He.receiveShadow=!0,le.add(He);const sn=new g(new Te(Wt*1.16,tt*1.16),new ve({map:ce,toneMapped:!1}));sn.position.set(0,tt/2,bt/2+.01),le.add(sn),[-1,1].forEach(Ue=>{for(let Ce=.7;Ce<tt-.3;Ce+=1.3){const A=ae(.26,1.05,.28,14271131);A.position.set(Ue*(Wt/2-.04),Ce,bt/2-.14),le.add(A)}});const En=ae(Wt+.1,.16,bt+.1,14271648);En.position.y=tt+.08,le.add(En);const gi=ae(Wt+.06,.18,bt+.06,9137997);gi.position.y=tt+.25,le.add(gi);const Be=ae(Wt+.5,.16,1,14469540);Be.position.set(0,.08,bt/2+.5),le.add(Be);const yn=1.15,De=2.15,On=14205856,Ae=ae(yn,De,.26,2365970);Ae.position.set(0,De/2,bt/2+.02),le.add(Ae),[-1,1].forEach(Ue=>{const Ce=ae(.14,De+.12,.34,On);Ce.position.set(Ue*(yn/2+.07),(De+.12)/2,bt/2+.05),le.add(Ce)});const Re=ae(yn+.42,.2,.38,On);Re.position.set(0,De+.22,bt/2+.05),le.add(Re),c(le.position.x,le.position.z,Wt,bt)}if(!Et){const tt=Math.min(K*.2,2.6),bt=Vm(R.name,tt,tt*.26);bt.position.set(0,ct>0?Math.min(ct*.62,ct-1.6):2.2,dt/2+.22),H.add(bt);const Wt=ae(tt+.3,tt*.26+.3,.12,Mi.ink);Wt.position.set(0,bt.position.y,dt/2+.06),H.add(Wt),ct===0&&[-1,1].forEach(ce=>{const Kt=ae(.1,bt.position.y,.1,9071172);Kt.position.set(ce*(tt/2-.08),bt.position.y/2,dt/2+.2),H.add(Kt)})}if(!Et||ft.kind==="villa")switch(ft.kind){case"cinema":{const tt=ae(K*.8,2.2,1.2,Mi.ink);tt.position.set(0,3.4,dt/2+.7),H.add(tt);const bt=Vm(R.name,Math.min(K*.34,4.4),1.1,{bg:"#2B1B3A",fg:"#E2B25F",border:"#E2B25F"});bt.position.set(0,3.4,dt/2+1.32),H.add(bt);for(let ce=0;ce<4;ce++){const Kt=ae(K*.16,.12,1.6,ce%2?Mi.cream:Mi.rose);Kt.position.set(-K*.28+ce*K*.19,2.1,dt/2+1),H.add(Kt)}const Wt=ae(3.4,2.4,.2,3811908);Wt.position.set(0,1.2,dt/2+.08),H.add(Wt);break}case"museum":{for(let tt=0;tt<4;tt++){const bt=ae(K*.9-tt*1.6,.3,1.4,15786950);bt.position.set(0,.15+tt*.3,dt/2+1.6-tt*1.2),H.add(bt)}for(let tt=0;tt<6;tt++){const bt=new g(new it(.45,.5,ct*.8,10),Fe(15918794));bt.position.set(-K*.36+tt*(K*.72)/5,ct*.4,dt/2+.9),H.add(bt)}break}case"pyramids":{[[15,22],[11,16],[7,11]].forEach(([bt,Wt],ce)=>{const Kt=new g(new Gn(bt,Wt,4),Fe(14469020));Kt.rotation.y=Math.PI/4,Kt.position.set(-12+ce*13,Wt/2,-4+ce*3),H.add(Kt)});break}case"mosque":{const tt=new g(new Xt(4.4,16,10,0,Math.PI*2,0,Math.PI/2),Fe(15326400));tt.position.set(0,ct,0),H.add(tt);const bt=new g(new Gn(.25,1.6,8),Fe(Mi.gold));bt.position.set(0,ct+4.7,0),H.add(bt),[-1,1].forEach(Wt=>{const ce=new g(new it(.55,.75,16,8),Fe(15524036));ce.position.set(Wt*(K/2+1.2),8,dt/2-1),H.add(ce);const Kt=new g(new Gn(.8,1.8,8),Fe(Mi.gold));Kt.position.set(Wt*(K/2+1.2),16.8,dt/2-1),H.add(Kt)});break}case"arches":{for(let tt=0;tt<5;tt++){const bt=ae(1,ct*.7,1,15918794);bt.position.set(-K*.36+tt*(K*.72)/4,ct*.35,dt/2+1),H.add(bt)}break}case"cairoTower":{const tt=new g(new it(2.2,3.2,40,12),Fe(15129021));tt.position.y=20,H.add(tt);const bt=new g(new it(4.4,3.4,3.2,12),Fe(15787208));bt.position.y=33,H.add(bt);const Wt=new g(new it(.6,1.2,8,8),Fe(Mi.gold));Wt.position.y=39,H.add(Wt);break}case"warehouse":{for(let tt=0;tt<3;tt++){const bt=new g(new it(.55,.55,1.2,10),Fe([14048384,7317718,16767370][tt]));bt.position.set(-3+tt*2.2,.6,dt/2+2.2),H.add(bt)}break}case"villa":{const tt=ft.setback||0,bt=dt/2+tt,Wt=14207400,ce=15260864,Kt=1.15,le=ae(K-.8,.12,tt-.6,Wt);le.position.set(0,.06,dt/2+tt/2),H.add(le);const nn=ae(3.2,.14,tt-.4,ce);nn.position.set(0,.08,dt/2+tt/2),H.add(nn);const Ke=2.4,Dn=(K-2*Ke)/2;[-1,1].forEach(Be=>{const yn=ae(Dn,Kt,.45,ce);yn.position.set(Be*(Ke+Dn/2),Kt/2,bt-.3),H.add(yn);const De=ae(Dn+.16,.14,.62,14470575);De.position.set(Be*(Ke+Dn/2),Kt+.07,bt-.3),H.add(De);const On=b(Be*(Ke+Dn/2),bt-.3);c(On.x,On.z,Dn,.5);const Ae=ae(.9,2.7,.9,ce);Ae.position.set(Be*Ke,1.35,bt-.3),H.add(Ae);const Re=ae(1.1,.16,1.1,14470575);Re.position.set(Be*Ke,2.76,bt-.3),H.add(Re);const Ue=new g(new Xt(.22,10,8),Fe(15128762));Ue.position.set(Be*Ke,3,bt-.3),H.add(Ue);const Ce=b(Be*Ke,bt-.3);c(Ce.x,Ce.z,1,1);const A=new Zt;A.position.set(Be*Ke,0,bt-.35),A.rotation.y=Be*1.15;for(let X=0;X<5;X++){const _t=ae(.05,2.1,.05,2828848);_t.position.set(Be*(.25+X*.32),1.1,0),A.add(_t)}[.25,2.05].forEach(X=>{const _t=ae(1.7,.06,.05,2828848);_t.position.set(Be*1.05,X,0),A.add(_t)}),H.add(A);const F=ae(.45,1.7,tt,ce);F.position.set(Be*(K/2-.25),.85,dt/2+tt/2),H.add(F);const Z=ae(.6,.14,tt,14470575);Z.position.set(Be*(K/2-.25),1.75,dt/2+tt/2),H.add(Z);const j=b(Be*(K/2-.25),dt/2+tt/2);c(j.x,j.z,.55,tt)});const He=new Zt;He.position.set(6.6,0,dt/2+tt*.55);const sn=ae(6.2,.1,4,6271186,{roughness:.15,metalness:.15});sn.position.y=.05,He.add(sn),[[0,2.2,6.6,.4],[0,-2.2,6.6,.4],[3.3,0,.4,4.4],[-3.3,0,.4,4.4]].forEach(([Be,yn,De,On])=>{const Ae=ae(De,.34,On,14997434);Ae.position.set(Be,.17,yn),He.add(Ae)}),H.add(He);const En=b(6.6,dt/2+tt*.55);c(En.x,En.z,6.8,4.6),[[-6.6,.45],[6.4,.85],[-7.6,.85]].forEach(([Be,yn])=>{const De=b(Be,dt/2+tt*yn);Ht(De.x,De.z,5)});const gi=new g(new Xt(.18,10,8),Fe(16769968,{emissive:16757575,emissiveIntensity:1.2}));gi.position.set(2.6,2.9,dt/2+.3),H.add(gi);break}case"cafe":{const tt=ae(K*.9,.2,2.4,Mi.rose);tt.position.set(0,3.2,dt/2+1.1),H.add(tt);for(let bt=0;bt<3;bt++){const Wt=new g(new it(.55,.55,.1,12),Fe(16182488));Wt.position.set(-3.2+bt*3.2,.85,dt/2+2.6),H.add(Wt);const ce=new g(new it(.08,.08,.85,6),Fe(7034176));ce.position.set(-3.2+bt*3.2,.42,dt/2+2.6),H.add(ce)}break}case"fair":break;case"nile":break;case"stage":break;case"zoo":{const tt=Fe(13482904);[[0,-9,24,.4],[0,9,24,.4],[-12,0,.4,18],[12,0,.4,18]].forEach(([bt,Wt,ce,Kt])=>{const le=new g(new O(ce||.4,1.2,Kt||.4),tt);le.position.set(bt,.6,Wt),H.add(le)});break}case"gas":{const tt=ae(12,.5,8,15918794);tt.position.set(0,4.6,0),H.add(tt),[-3,3].forEach(bt=>{const Wt=ae(.9,1.8,.6,14048384);Wt.position.set(bt,.9,0),H.add(Wt)});break}case"garden":{const tt=new g(new In(2.6,.25,6,16,Math.PI),Fe(Mi.rose));tt.position.set(0,2.6,0),H.add(tt);for(let bt=0;bt<4;bt++){const Wt=ae(.8,.1,.8,16182488);Wt.position.set(-6+bt*4,.55,5),H.add(Wt)}break}case"hall":{const tt=new g(new it(6,6,K*.9,16,1,!0,0,Math.PI),Fe(15260864,{side:Oe}));tt.rotation.z=Math.PI/2,tt.position.set(0,ct*.8,0),H.add(tt);break}}const ot=b(0,dt/2+2.5),wt={x:ot.x,z:ot.z};o.set(R.id,{place:R,center:{x:at,z:ut},entrance:wt,group:H})}const P=T-S+26+54*2,z=(S+T)/2,V=Um().clone();V.needsUpdate=!0,V.wrapS=V.wrapT=Ge,V.repeat.set(P/4,l*2/4);const _=new g(new O(P,.12,l*2),new Jt({color:10129539,map:V,roughness:1}));_.position.set(z,0,0),_.receiveShadow=!0,i.add(_),s.push({minX:z-P/2,maxX:z+P/2,minZ:-l,maxZ:l,h:.06});const v=1.15;[-1,1].forEach(R=>{const ft=[];for(let ut=z-P/2;ut<z+P/2;ut+=v+.06){const Tt=new O(v,.2,.36);Tt.translate(ut+v/2,.1,R*(l+.18)),ft.push(Tt)}const nt=Yc(ft,!1),at=new g(nt,Fe(13616038));at.receiveShadow=!0,at.castShadow=!0,i.add(at)});const U=new Map;function I(R,ft,nt,at){const ut=R.uuid+"|"+ft+"|"+nt+"|"+at;let Tt=U.get(ut);return Tt||(Tt=R.clone(),Tt.needsUpdate=!0,Tt.wrapS=Ge,Tt.wrapT=Vn,Tt.repeat.set(ft,nt),Tt.offset.set(0,at),U.set(ut,Tt)),Tt}const B=new Map;function q(R,ft){let nt=B.get(R);nt||(nt={done:!1,subs:[],tex:null},B.set(R,nt),fa(R,at=>{nt.tex=at,nt.done=!0,nt.subs.forEach(ut=>ut(at)),nt.subs.length=0})),nt.done?ft(nt.tex):nt.subs.push(ft)}const G=Js.filter(R=>R.facade&&zm[R.id]);[1,-1].forEach(R=>{let ft=R>0?T+h:S-h;for(let nt=0;nt<15;nt++){const at=8+nt*7%6,ut=8+nt*5%9+nt%4*2,Tt=10+nt*3%5;[-1,1].forEach(It=>{const C=ft+R*at/2,b=It*(l+d+Tt/2+nt%3*1.4),H=new Zt;H.position.set(C,.12,b),H.rotation.y=It>0?Math.PI:0,i.add(H);const lt=G[(nt*5+(It>0?3:0)+(R>0?7:0))%G.length],Mt="/emy-world-3d/"+lt.facade,ht="/emy-world-3d/art/storeys/g_"+lt.id+".webp",kt=[16777215,16182492,15391942,16643302,15720909,15918290],Lt=kt[(nt+(It>0?2:0)+(R>0?4:0))%kt.length],dt=Math.min(yo,Math.max(2.6,ut-2.2)),pe=Om*Bm,At=Math.max(1,Math.min(3,Math.round((ut-dt)/pe))),gt=At*pe,ct=dt+gt,Et=dt*yc,St=Fe(10125148),Yt=[{i:0,w:Tt},{i:1,w:Tt},{i:4,w:at},{i:5,w:at}],Bt=[St,St,St,St,St,St],ue=[St,St,St,St,St,St];Yt.forEach(K=>{Bt[K.i]=new ve({color:Lt,toneMapped:!1}),ue[K.i]=new ve({color:Lt,toneMapped:!1})});const Y=new g(new O(at,dt,Tt),Bt);if(Y.position.y=dt/2,H.add(Y),gt>.4){const K=new g(new O(at,gt,Tt),ue);K.position.y=dt+gt/2,H.add(K)}q(Mt,K=>{Yt.forEach(ot=>{const wt=Bt[ot.i];wt.map=I(K,Math.max(1,Math.round(ot.w/Et)),1-Uc-bo,bo),wt.needsUpdate=!0})}),q(ht,K=>{Yt.forEach(ot=>{const wt=ue[ot.i];wt.map=I(K,Math.max(1,Math.round(ot.w/(pe*.8))),At,0),wt.needsUpdate=!0})});const Rt=ae(at+.4,.42,Tt+.4,11047290);Rt.position.set(C,ct+.21,b),i.add(Rt),c(C,b,at,Tt)}),ft+=R*(at+h)}});const et=9071172,$=7032625;function rt(R,ft,nt=.62,at=0){const ut=new Zt,Tt=ae(nt,nt,nt,et);Tt.position.y=nt/2,ut.add(Tt),[-1,1].forEach(C=>{const b=ae(nt*.08,nt*.9,nt*1.02,$);b.position.set(C*nt*.32,nt/2,0),ut.add(b)});const It=ae(nt*1.02,nt*.08,nt*1.02,$);return It.position.y=nt*.96,ut.add(It),ut.position.set(R,.12,ft),ut.rotation.y=at,i.add(ut),c(R,ft,nt,nt),ut}function mt(R,ft,nt){const at=new Zt,ut=ae(1.7,.09,.46,et);ut.position.y=.45,at.add(ut);const Tt=ae(1.7,.42,.08,et);return Tt.position.set(0,.72,-.19),at.add(Tt),[-.72,.72].forEach(It=>{const C=ae(.1,.45,.42,$);C.position.set(It,.22,0),at.add(C)}),at.position.set(R,.12,ft),at.rotation.y=nt,i.add(at),c(R,ft,1.7,.6),at}function xt(R,ft,nt){const at=new Zt,ut=ae(2,.16,1.1,et);ut.position.y=.78,at.add(ut),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([It,C])=>{const b=ae(.08,.34,.08,$);b.position.set(It*.92,.98,C*.48),at.add(b)}),[-.72,.72].forEach(It=>{const C=new g(new it(.42,.42,.1,14),Fe(4863268));C.rotation.z=Math.PI/2,C.position.set(It,.42,.6),at.add(C)});const Tt=ae(.08,.08,1.5,$);return Tt.position.set(0,.62,-1.2),Tt.rotation.x=-.16,at.add(Tt),[[-.4,0],[.15,.1],[.6,-.05]].forEach(([It,C],b)=>{const H=new g(new Xt(.24,10,8),Fe(b%2?13215864:14205850));H.scale.set(1,.8,.9),H.position.set(It,.98,C),at.add(H)}),at.position.set(R,.12,ft),at.rotation.y=nt,i.add(at),c(R,ft,2,1.2),at}function Ht(R,ft,nt=4.4){const at=new Zt,ut=new g(new it(.13,.2,nt*.55,8),Fe(8018490));ut.position.y=nt*.28,at.add(ut);const Tt=Fe(6061890,{roughness:1});return[[0,.8,0,.78],[-.45,.72,.2,.58],[.45,.74,-.15,.62],[.1,.92,.1,.5]].forEach(([It,C,b,H])=>{const lt=new g(new Xt(1*H,10,8),Tt);lt.position.set(It,nt*C,b),lt.scale.set(1.1,.9,1.1),at.add(lt)}),at.position.set(R,.12,ft),i.add(at),c(R,ft,.5,.5),at}const ne=(R,ft,nt=2.4)=>{let at=R;for(let ut=0;ut<12;ut++){const Tt=M.find(It=>It.side===ft&&Math.abs(It.x-at)<(It.gap||nt));if(!Tt)break;at=Tt.x+(Tt.gap||nt)}return at},st=14,vt=Math.ceil((z-P/2+6)/st)*st;for(let R=vt;R<z+P/2-6;R+=st)[-1,1].forEach(ft=>{const nt=qM(),at=ft*(l+.75);nt.position.set(ne(R+(ft>0?0:st/2),ft),.12,at),i.add(nt),c(nt.position.x,at,.5,.5)});for(let R=vt-5;R<z+P/2-8;R+=27)[-1,1].forEach(ft=>{const nt=XM(5.2),at=ft*(l+.9);nt.position.set(ne(R+(ft>0?9:0),ft),.12,at),i.add(nt),c(nt.position.x,at,.6,.6)});const Pt=l+1,Ut=[["crate",-34,1,.2],["cart",-27,-1,0],["bench",-21,-1,0],["tree",-19.6,1,4.6],["crate",-9,1,.6],["tree",3,-1,4.2],["bench",9,1,0],["crate",15,-1,.1],["cart",22,1,0],["tree",30,-1,4.8],["bench",37,-1,0],["crate",44,1,.4]];for(const[R,ft,nt,at]of Ut){const ut=nt*Pt,Tt=ne(ft,nt);R==="crate"?rt(Tt,ut,.6,at):R==="bench"?mt(Tt,ut,nt>0?Math.PI:0):R==="cart"?xt(Tt,ut,nt>0?Math.PI:0):Ht(Tt,ut,at)}const oe=(R,ft)=>{let nt=0;for(const at of s)R>at.minX&&R<at.maxX&&ft>at.minZ&&ft<at.maxZ&&(nt=Math.max(nt,at.h));return nt};i.updateMatrixWorld(!0);const jt=new Map;i.traverse(R=>{if(!R.isMesh||!R.geometry||R.userData.dynamic)return;const ft=R.material;if(!ft||Array.isArray(ft)||ft.transparent||ft.uniforms||ft.map||!R.geometry.getAttribute("uv")||!R.geometry.getAttribute("normal"))return;jt.has(ft.uuid)||jt.set(ft.uuid,{mat:ft,geos:[],meshes:[]});const nt=jt.get(ft.uuid),at=R.geometry.clone();at.applyMatrix4(R.matrixWorld),nt.geos.push(at),nt.meshes.push(R)});let Ct=0,Dt=0;jt.forEach(({mat:R,geos:ft,meshes:nt})=>{if(ft.length<2){ft.forEach(Tt=>Tt.dispose());return}const at=Yc(ft,!1);if(!at){ft.forEach(Tt=>Tt.dispose());return}ft.forEach(Tt=>Tt.dispose());const ut=new g(at,R);ut.castShadow=!0,ut.receiveShadow=!0,ut.name="merged-static",i.add(ut),nt.forEach(Tt=>{Tt.parent&&Tt.parent.remove(Tt)}),Ct+=nt.length,Dt+=nt.length-1}),i.userData.mergeReport={mergedMeshes:Ct,savedCalls:Dt};const Gt=R=>r.forEach(ft=>ft(R));return Nc===0&&nu(),{colliders:t,walkables:s,places:o,interiors:e,heightAt:oe,update:Gt,ready:WM}}const Gm={skin:15779488,hair:7161134};function Nn(i,t={}){return new Jt({color:i,roughness:.85,metalness:0,...t})}function $M(i=1){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,128);let n=i*9301+49297;const s=()=>(n=(n*9301+49297)%233280)/233280;for(let r=0;r<22;r++){const a=s()*128,c=3+s()*8,l=.74+s()*.18,d=e.createLinearGradient(a-c,0,a+c,0);d.addColorStop(0,"rgba(255,255,255,0)"),d.addColorStop(.5,`rgba(${Math.round(255*l)},${Math.round(252*l)},${Math.round(248*l)},0.6)`),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.fillRect(a-c,0,c*2,128)}for(let r=0;r<2200;r++){const a=.04+s()*.07;e.fillStyle=s()>.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a*.85})`,e.fillRect(s()*128,s()*128,1,1)}const o=new je(t);return o.wrapS=o.wrapT=Ge,o.repeat.set(2.2,2.2),o.anisotropy=4,o}function hs(i,t,e,n,s){const o=new Zt;return o.name=t,o.position.set(e,n,s),i.add(o),o}function Rn(i,t,e,n=0,s=0,o=0){const r=new g(t,e);return r.position.set(s,n,o),i.add(r),r}function V1(i={}){const{height:t=1,skin:e=Gm.skin,hair:n=Gm.hair,top:s=15312814,lower:o=15312814,shoe:r=8014386,bag:a=null,girl:c=!0,hairLength:l=.13}=i,d=new Zt,h=new Zt;h.name="body",d.add(h);const u=Nn(e,{roughness:.72}),f=Nn(n,{roughness:.9}),x=$M(3),w=Nn(s,{roughness:.92,map:x}),p=Nn(o,{roughness:.92,map:x}),m=Nn(r,{roughness:.6}),M=Nn(new se(s).multiplyScalar(.82).getHex(),{roughness:.9,map:x}),S=Nn(new se(o).multiplyScalar(.84).getHex(),{roughness:.9,map:x}),T=hs(h,"hips",0,.62,0),N=hs(T,"torso",0,0,0),L=new g(new it(.08,.076,.12,16),w);L.position.y=.06,N.add(L);const P=new g(new it(.104,.08,.19,16),w);P.position.y=.195,P.scale.set(1,1,.7),N.add(P);for(const gt of[1,-1]){const ct=new g(new Xt(.03,12,10),w);ct.position.set(.088*gt,.262,0),ct.scale.set(1.1,.75,.85),N.add(ct)}const z=new g(new it(.04,.055,.045,14),w);z.position.y=.286,N.add(z);const V=new g(new In(.041,.007,6,16),M);V.position.y=.306,V.rotation.x=Math.PI/2,N.add(V);const _=new g(new O(.012,.1,.008),M);_.position.set(0,.225,.07),N.add(_);const v=Nn(3090982,{roughness:.4});for(let gt=0;gt<3;gt++){const ct=new g(new Xt(.0055,10,8),v);ct.position.set(0,.19+gt*.033,.075),ct.scale.set(1,1,.55),N.add(ct)}const U=new g(new it(.085,.082,.026,16),M);if(U.position.y=.004,N.add(U),c){const gt=new it(.084,.168,.27,40,6,!0),ct=gt.attributes.position;for(let Bt=0;Bt<ct.count;Bt++){const ue=ct.getX(Bt),Y=ct.getY(Bt),Rt=ct.getZ(Bt),K=Math.atan2(Rt,ue),ot=(.135-Y)/.27,wt=1+.045*Math.sin(K*11)*ot+.02*Math.sin(K*23)*ot;ct.setX(Bt,ue*wt),ct.setZ(Bt,Rt*wt),ct.setY(Bt,Y-.012*ot*ot)}gt.computeVertexNormals();const Et=new g(gt,p);Et.position.y=-.115,Et.material.side=Oe,T.add(Et);const St=new g(new it(.099,.096,.04,28),S);St.position.y=.014,T.add(St);const Yt=new g(new In(.169,.006,6,28),S);Yt.rotation.x=Math.PI/2,Yt.position.y=-.252,T.add(Yt)}else{const gt=new g(new it(.079,.098,.17,14),p);gt.position.y=-.072,T.add(gt)}const I=hs(N,"neck",0,.3,0);Rn(I,new it(.026,.03,.055,10),u,.018);const B=hs(I,"head",0,.055,0),q=.075,G=q*.9;Rn(B,new Xt(q,22,18),u,G).scale.set(.9,1.06,.94);const $=Math.PI/2,rt=1.5,mt=new g(new Xt(q*1.045,30,20,0,Math.PI*2,0,Math.PI*.3),f);mt.position.y=G+.001,mt.scale.set(.94,1.06,.97),B.add(mt);const xt=new g(new Xt(q*1.045,30,20,$+rt/2,Math.PI*2-rt,Math.PI*.26,Math.PI*.2),f);xt.position.y=G+.001,xt.scale.set(.94,1.06,.97),B.add(xt);const Ht=new g(new Xt(q*1.045,30,20,$+rt/2,Math.PI*2-rt,Math.PI*.4,Math.PI*.46),f);Ht.position.y=G,Ht.scale.set(.94,1.06,.97),B.add(Ht);const ne=new g(new Xt(q*.86,26,16),f);ne.position.set(0,G+.029,.02),ne.scale.set(1.06,.4,1),ne.rotation.x=-.22,B.add(ne);for(const gt of[1,-1]){const ct=new g(new Xt(.016,8,6),u);ct.position.set(.07*gt,G-.004,-.004),ct.scale.set(.5,1,.8),B.add(ct)}if(c){const gt=Math.PI*(.72+l*2.2),ct=new g(new Xt(q*.99,30,24,$+rt/2,Math.PI*2-rt,0,gt),f);ct.position.set(0,G-.004,-.01),ct.scale.set(1,1.42,1.03),ct.material.side=Oe,B.add(ct)}const st=(gt,ct)=>{const Et=gt/.0675,St=(ct-G)/.0795;return .0705*Math.sqrt(Math.max(.02,1-Et*Et-St*St))},vt=Nn(16183783,{roughness:.26}),Pt=Nn(4861724,{roughness:.22}),Ut=Nn(1707784,{roughness:.18}),oe=Nn(16776696,{roughness:.08}),jt=Nn(2824720,{roughness:.5}),Ct=Nn(new se(e).multiplyScalar(.9).getHex(),{roughness:.6}),Dt=Nn(new se(e).multiplyScalar(.46).getHex(),{roughness:.65}),Gt=Nn(new se(e).multiplyScalar(.84).getHex(),{roughness:.8}),R=G+.009,ft=.027;for(const gt of[1,-1]){const ct=ft*gt,Et=st(ft,R)-.0075;Rn(B,new Xt(.0185,14,10),Gt,R+.001,ct,Et-.006).scale.set(1.05,.86,.5),Rn(B,new Xt(.0155,16,12),vt,R,ct,Et).scale.set(1,.86,.56),Rn(B,new Xt(.009,14,12),Pt,R-4e-4,ct,Et+.0145).scale.set(1,1,.35),Rn(B,new Xt(.005,12,10),Ut,R-4e-4,ct,Et+.017).scale.set(1,1,.3),Rn(B,new Xt(.0022,8,8),oe,R+.004,ct-.003,Et+.0182).scale.set(1,1,.6);const Rt=Rn(B,new Xt(.0136,16,12,0,Math.PI*2,0,Math.PI*.46),u,R+.0016,ct,Et+.0012);Rt.scale.set(1.08,.92,.74),Rt.rotation.x=-.44,Rn(B,new Xt(.0135,12,10),Gt,R+.0135,ct,Et+.002).scale.set(1.15,.34,.42);const ot=Rn(B,new In(.0138,.0019,5,14,Math.PI*.95),jt,R+.0092,ct,Et+.0062);ot.rotation.z=Math.PI*.04;const wt=Rn(B,new In(.0114,.0024,5,12,Math.PI*.62),jt,R+.0182,ct,Et+.0015);wt.scale.set(1.25,1,.55),wt.rotation.z=Math.PI*.19}const nt=st(0,G+.002);Rn(B,new fi(.0055,.02,3,8),u,G-.004,0,nt-.001).scale.set(.9,1,.8),Rn(B,new Xt(.0066,14,12),u,G-.0155,0,nt+.0025).scale.set(1.3,.52,.85),Rn(B,new Xt(.0072,10,8),Gt,G-.0225,0,nt+.001).scale.set(1.15,.4,.6);const It=G-.0335,C=st(0,It)-.001;Rn(B,new Xt(.0105,14,12),Ct,It+.0022,0,C+.001).scale.set(1.36,.21,.28),Rn(B,new Xt(.0105,14,12),Ct,It-.0026,0,C+.0015).scale.set(1.24,.26,.3),Rn(B,new O(.03,.0034,.005),Dt,It,0,C+.0026);for(const gt of[1,-1])Rn(B,new Xt(.0037,8,8),Dt,It+.0016,.0148*gt,C+.0015).scale.set(1,.7,.6);function lt(gt){const ct=gt==="L"?1:-1,Et=hs(N,`shoulder${gt}`,.086*ct,.252,0);Et.rotation.z=.13*ct;const St=new g(new Xt(.032,16,12),w);St.position.set(0,.004,0),St.scale.set(1.15,.95,1.05),Et.add(St);const Yt=new g(new fi(.028,.085,3,10),w);Yt.position.y=-.062,Et.add(Yt);const Bt=new g(new it(.0315,.0305,.028,14),M);Bt.position.y=-.114,Et.add(Bt);const ue=hs(Et,`elbow${gt}`,0,-.126,0);ue.rotation.x=.16;const Y=new g(new fi(.0235,.105,3,10),u);Y.position.y=-.078,ue.add(Y);const Rt=new Zt;Rt.name=`hand${gt}`,Rt.position.y=-.152;const K=new g(new fi(.0195,.03,3,10),u);K.position.y=-.014,K.scale.set(1.05,1,.66),Rt.add(K);for(let wt=0;wt<4;wt++){const tt=new g(new fi(.0062,.032,2,6),u);tt.position.set(-.0125+wt*.0086,-.05,.001),tt.rotation.z=(wt-1.5)*.06,tt.rotation.x=.1,Rt.add(tt)}const ot=new g(new fi(.0072,.024,2,6),u);return ot.position.set(.02,-.026,.007),ot.rotation.z=-.95,Rt.add(ot),ue.add(Rt),{shoulder:Et,elbow:ue}}lt("L"),lt("R");function Mt(gt){const ct=gt==="L"?1:-1,Et=hs(T,`hip${gt}`,.046*ct,-.02,0),St=new g(new fi(.04,.2,3,9),c?u:p);if(St.position.y=-.12,Et.add(St),!c){const Rt=new g(new it(.038,.036,.02,12),S);Rt.position.y=-.255,Et.add(Rt)}const Yt=hs(Et,`knee${gt}`,0,-.28,0),Bt=new g(new fi(.032,.2,3,9),u);Bt.position.y=-.11,Yt.add(Bt);const ue=hs(Yt,`ankle${gt}`,0,-.28,0),Y=new g(new O(.07,.045,.125),m);return Y.position.set(0,-.014,.028),ue.add(Y),{hip:Et,knee:Yt,ankle:ue}}if(Mt("L"),Mt("R"),a){const gt=Nn(a,{roughness:.7}),ct=new O(.036,.36,.018),Et=new g(ct,gt);Et.position.set(.046,.148,.061),Et.rotation.z=-.6,Et.rotation.x=.04,N.add(Et);const St=new g(ct,gt);St.position.set(.046,.148,-.061),St.rotation.z=.6,St.rotation.x=-.04,N.add(St);const Yt=new g(new O(.036,.022,.15),gt);Yt.position.set(-.057,.297,0),Yt.rotation.z=.06,N.add(Yt);const Bt=new g(new O(.15,.13,.07),gt);Bt.position.set(.155,-.055,-.015),Bt.rotation.z=-.08,T.add(Bt);const ue=new g(new O(.155,.045,.075),gt);ue.position.set(.155,.008,-.015),ue.rotation.z=-.08,T.add(ue)}const ht=new g(new bi(.34,18),new ve({color:2825018,transparent:!0,opacity:.22,depthWrite:!1}));ht.rotation.x=-Math.PI/2,ht.position.y=.015,d.add(ht),d.scale.setScalar(t);const kt=new TM(h),Lt=ZM(),dt={idle:kt.clipAction(Lt.idle),walk:kt.clipAction(Lt.walk),run:kt.clipAction(Lt.run)};dt.idle.play();let pe="idle";function At(gt,ct=.18){if(pe===gt)return;const Et=dt[gt];if(!Et)return;const St=dt[pe];Et.reset(),Et.setEffectiveWeight(1),Et.play(),St&&St.crossFadeTo(Et,ct,!1),pe=gt}return{root:d,mixer:kt,actions:dt,play:At,get current(){return pe},shadow:ht}}function Ne(i,t,e,n){const s=[];return n.forEach(o=>s.push(o)),new Ta(`${i}.${t}`,e,s)}function ZM(){const i=[0,.25,.5,.75,1],t=[0,.125,.25,.375,.5,.625,.75,.875,1],e=M=>M.slice(4,8).concat(M.slice(0,5)),n=[.6,.44,.18,-.16,-.44,-.2,.08,.42,.6],s=e(n),o=[.1,.16,.12,.26,.52,.95,.72,.22,.1],r=e(o),a=[-.16,.02,.06,.2,.38,-.1,-.22,-.16,-.16],c=e(a),l=[-.34,-.2,-.02,.18,.34,.2,.02,-.18,-.34],d=e(l),h=[-.3,-.24,-.2,-.26,-.34,-.4,-.42,-.36,-.3],u=e(h),f=[.598,.614,.606,.594,.598,.614,.606,.594,.598],x=[.03,.012,0,-.012,-.03,-.012,0,.012,.03],w=new ya("walk",.95,[Ne("hipL","rotation[x]",t,n),Ne("hipR","rotation[x]",t,s),Ne("kneeL","rotation[x]",t,o),Ne("kneeR","rotation[x]",t,r),Ne("ankleL","rotation[x]",t,a),Ne("ankleR","rotation[x]",t,c),Ne("shoulderL","rotation[x]",t,l),Ne("shoulderR","rotation[x]",t,d),Ne("elbowL","rotation[x]",t,h),Ne("elbowR","rotation[x]",t,u),Ne("hips","position[y]",t,f),Ne("hips","rotation[z]",t,x),Ne("torso","rotation[y]",t,[.07,.035,0,-.035,-.07,-.035,0,.035,.07]),Ne("torso","rotation[x]",t,[.03,.03,.03,.03,.03,.03,.03,.03,.03]),Ne("head","rotation[y]",t,[-.04,-.02,0,.02,.04,.02,0,-.02,-.04])]),p=new ya("run",.62,[Ne("hipL","rotation[x]",i,[.85,0,-.85,0,.85]),Ne("hipR","rotation[x]",i,[-.85,0,.85,0,-.85]),Ne("kneeL","rotation[x]",i,[.2,.15,.7,1.5,.2]),Ne("kneeR","rotation[x]",i,[.7,1.5,.2,.15,.7]),Ne("shoulderL","rotation[x]",i,[-.8,0,.8,0,-.8]),Ne("shoulderR","rotation[x]",i,[.8,0,-.8,0,.8]),Ne("elbowL","rotation[x]",i,[-1.2,-1,-1.2,-1.4,-1.2]),Ne("elbowR","rotation[x]",i,[-1.2,-1.4,-1.2,-1,-1.2]),Ne("hips","position[y]",i,[.6,.65,.6,.65,.6]),Ne("torso","rotation[x]",i,[.16,.16,.16,.16,.16]),Ne("torso","rotation[z]",i,[.07,0,-.07,0,.07]),Ne("head","rotation[x]",i,[-.1,-.1,-.1,-.1,-.1])]),m=new ya("idle",3.6,[Ne("torso","rotation[x]",[0,1.8,3.6],[.02,.05,.02]),Ne("head","rotation[y]",[0,1.2,2.4,3.6],[.05,-.08,.06,.05]),Ne("shoulderL","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),Ne("shoulderR","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),Ne("hips","position[y]",[0,1.8,3.6],[.6,.606,.6])]);return{walk:w,run:p,idle:m}}function Uo(i,{D:t,doorW:e,H:n,floorColor:s=10259056}){const o=t/2,r=3.2,a=e+2.2,c=Math.min(n,6),l=new Jt({color:11969670,roughness:.95}),d=new Jt({color:9075296,roughness:.95});[-1,1].forEach(P=>{const z=new g(new O(.34,c,.42),d);z.position.set(P*(e/2+.17),c/2,o),i.add(z)});const h=new g(new O(e+.68,.34,.42),d);h.position.set(0,c-.17,o),i.add(h);const u=new Jt({color:13812644,roughness:.9});[-1,1].forEach(P=>{const z=new g(new O(.26,c+.3,.16),u);z.position.set(P*(e/2+.55),(c+.3)/2,o+.26),i.add(z)});const f=new g(new O(e+1.36,.3,.16),u);f.position.set(0,c+.15,o+.26),i.add(f);const x=new g(new O(a,.2,r+.4),new Jt({color:s,roughness:1}));x.position.set(0,-.1,o+r/2),i.add(x);const w=new g(new O(e+.3,.06,.24),d);w.position.set(0,.03,o+.1),i.add(w),[-1,1].forEach(P=>{const z=new g(new O(.3,c,r),l);z.position.set(P*(a/2),c/2,o+r/2),i.add(z)});const p=new g(new O(a,c,.3),l);p.position.set(0,c/2,o+r),i.add(p);const m=new g(new O(a,.25,r),d);m.position.set(0,c,o+r/2),i.add(m);const M=Math.min(a-1.2,3),S=new g(new Te(M,2.4),new ve({color:16773327}));S.position.set(0,c*.5,o+r-.13),i.add(S);const T=new g(new O(.07,2.4,.05),d);T.position.set(0,c*.5,o+r-.12),i.add(T);const N=new g(new O(M+.3,.12,.24),d);N.position.set(0,c*.5-1.26,o+r-.2),i.add(N);const L=new Ye(16768168,1.2,11,1.6);L.position.set(0,c*.7,o+r*.55),i.add(L)}const Kn=18,_n=17,xn=6;function Se(i,t={}){return new Jt({color:i,roughness:.9,metalness:.02,...t})}let Os=null;function KM(){if(Os)return Os;const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#9c8a70",t.fillRect(0,0,512,512);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*64,o=n*128+s-64,r=e*128,a=168+(e*5+n*11)%4*10;t.fillStyle=`rgb(${a},${a-16},${a-46})`,t.fillRect(o+3,r+3,122,122),t.fillStyle="rgba(120,100,74,0.35)",t.fillRect(o,r,128,3),t.fillRect(o,r,3,128)}return Os=new je(i),Os.colorSpace=xe,Os.wrapS=Os.wrapT=Ge,Os.repeat.set(3,3),Os}function Mc(i,t,e){const n=new Zt;n.position.set(i,0,t);const s=new g(new O(1.1,1,1.1),Se(14998472));s.position.y=.5,n.add(s);const o=new g(new O(1.2,.06,1.2),Se(13352870));o.position.y=1.03,n.add(o);const r=new g(new O(1.04,1,1.04),new Jt({color:14675698,transparent:!0,opacity:.16,roughness:.1,metalness:.1,depthWrite:!1}));r.position.y=1.56,n.add(r);const a=new g(new O(1.08,.05,1.08),Se(9075298));if(a.position.y=2.07,n.add(a),e){const c=new g(new O(.62,.02,.62),Se(3880236));c.position.y=1.07,n.add(c),e.position.y=1.09,e.scale.setScalar(1.9),n.add(e)}return n}function JM(){const i=new Zt,t=new g(new it(.14,.1,.34,12),Se(11822394));t.position.y=.17,i.add(t);const e=new g(new it(.07,.12,.12,12),Se(11033138));return e.position.y=.38,i.add(e),i}function jM(){const i=new Zt,t=new g(new it(.11,.15,.36,8),Se(3095108));t.position.y=.18,i.add(t);const e=new g(new Xt(.1,10,8),Se(3819088));return e.position.y=.42,i.add(e),i}function QM(){const i=new Zt,t=new g(new Xt(.16,12,10),Se(3112298));return t.scale.set(1,.6,1.3),t.position.y=.12,i.add(t),i}function tS(){const i=new Zt,t=new g(new it(.2,.12,.14,14),Se(9071162));return t.position.y=.08,i.add(t),i}function Wm(i,t,e,n){const s=new Zt;s.position.set(i,0,t),s.rotation.y=n||0;const o=new g(new O(.9,1.1,.9),Se(14208438));o.position.y=.55,s.add(o);const r=new g(new it(.22,.3,1.1,10),Se(e));r.position.y=1.65,s.add(r);const a=new g(new Xt(.2,12,10),Se(e));return a.position.y=2.32,s.add(a),s}function eS(i){const t=new io;t.background=new se(2760984),t.fog=new Qi(2760984,34,70);const e={minX:-Kn/2+.6,maxX:Kn/2-.6,minZ:-_n/2+.6,maxZ:_n/2-.6},n=new g(new O(Kn,.2,_n),new Jt({map:KM(),roughness:.95}));n.position.y=-.1,t.add(n);const s=new g(new O(Kn,.24,_n),Se(7035464));s.position.y=xn,t.add(s);for(let Ct=-2;Ct<=2;Ct++){const Dt=new g(new O(Kn,.34,.4),Se(6048828));Dt.position.set(0,xn-.2,Ct*3.4),t.add(Dt)}for(let Ct=-2;Ct<=2;Ct++){const Dt=new g(new O(.4,.3,_n),Se(6048828));Dt.position.set(Ct*3.6,xn-.22,0),t.add(Dt)}const o=Se(12364428),r=Se(9402974),a=(Ct,Dt,Gt,R,ft,nt)=>{const at=new g(new O(Ct,Dt,Gt),o);return at.position.set(R,ft,nt),t.add(at),at};a(Kn,xn,.3,0,xn/2,-_n/2),a(.3,xn,_n,-Kn/2,xn/2,0),a(.3,xn,_n,Kn/2,xn/2,0);const c=3;[[-10.5/2,0],[(Kn/2+c/2)/2,0]].forEach(([Ct])=>{a(Kn/2-c/2,xn,.3,Ct,xn/2,_n/2)});const l=new g(new O(c,xn-2.9,.3),o);l.position.set(0,xn-(xn-2.9)/2,_n/2),t.add(l),Uo(t,{D:_n,doorW:3,H:xn}),[[-Kn/2+.2,0],[Kn/2-.2,0]].forEach(([Ct])=>{const Dt=new g(new O(.12,.5,_n),r);Dt.position.set(Ct,.25,0),t.add(Dt)});const d=new g(new O(Kn,.5,.12),r);d.position.set(0,.25,-_n/2+.2),t.add(d);const h=new g(new O(Kn/2-c/2,.5,.12),r);h.position.set(-10.5/2,.25,_n/2-.2),t.add(h);const u=h.clone();u.position.x=(Kn/2+c/2)/2,t.add(u);const f=3.4,x=f*(1200/960),w=.85+x/2;if(i.interior){const Ct=new Aa().load("/emy-world-3d/"+i.interior);Ct.colorSpace=xe;const Dt=new g(new Te(f,x),new ve({map:Ct,toneMapped:!1}));Dt.position.set(0,w,-_n/2+.19),t.add(Dt);const Gt=Se(3811868,{roughness:.6});[[0,x/2+.09,f+.36,.18],[0,-x/2-.09,f+.36,.18]].forEach(([ft,nt,at,ut])=>{const Tt=new g(new O(at,ut,.14),Gt);Tt.position.set(ft,w+nt,-_n/2+.22),t.add(Tt)}),[[-f/2-.09,0],[f/2+.09,0]].forEach(([ft])=>{const nt=new g(new O(.18,x+.36,.14),Gt);nt.position.set(ft,w,-_n/2+.22),t.add(nt)});const R=new g(new O(.7,.34,.05),Se(2761504));R.position.set(f/2+.9,1.9,-_n/2+.18),t.add(R)}t.add(Mc(-6.4,-4.6,JM())),t.add(Mc(-6.4,-1.2,jM())),t.add(Mc(6.4,-4.6,QM())),t.add(Mc(6.4,-1.2,tS())),t.add(Wm(-5.2,3.4,4871520,.5)),t.add(Wm(5.2,3.4,5917244,-.5));const p=new Zt;p.position.set(0,0,1.6);const m=Se(7166526),M=Se(9270344),S=Se(13214812,{metalness:.45,roughness:.45}),T=new g(new O(1.4,.35,3),m);T.position.y=.18,p.add(T);const N=new g(new O(1.15,.85,2.7),M);N.position.y=.78,p.add(N);const L=new g(new O(1.24,.12,2.8),m);L.position.y=1.27,p.add(L);const P=new g(new O(1.06,.14,2.5),M);P.position.y=1.39,p.add(P),[[-.52,-1.3],[.52,-1.3],[-.52,1.3],[.52,1.3]].forEach(([Ct,Dt])=>{const Gt=new g(new O(.1,.9,.1),S);Gt.position.set(Ct,.8,Dt),p.add(Gt)}),[.42,1.08].forEach(Ct=>{const Dt=new g(new O(1.19,.05,2.74),S);Dt.position.set(0,Ct,0),p.add(Dt)});const z=new g(new O(.86,.62,.06),S);z.position.set(0,1.1,-1.36),p.add(z),[-1,1].forEach(Ct=>{const Dt=new g(new O(.07,.03,.03),Se(1776152));Dt.position.set(Ct*.08,1.16,-1.41),p.add(Dt);const Gt=new g(new O(.09,.02,.03),Se(2375790));Gt.position.set(Ct*.08,1.2,-1.41),p.add(Gt)});const V=new g(new O(.045,.1,.04),m);V.position.set(0,1.1,-1.41),p.add(V),t.add(p);const _=new Zt;_.position.set(0,0,-5.8);const v=new g(new it(.55,.65,1.1,12),Se(14208438));v.position.y=.55,_.add(v),_.scale.setScalar(1.4);const U=Se(14263610,{metalness:.75,roughness:.3,emissive:4862472,emissiveIntensity:.4}),I=Se(11041826,{metalness:.7,roughness:.4}),B=Se(2375790,{metalness:.25,roughness:.65}),q=new g(new it(.06,.08,.34,8),I);q.position.set(0,1.24,0),_.add(q);const G=new g(new O(.46,.54,.1),U);G.position.set(0,1.62,0),_.add(G);const et=new g(new O(.54,.26,.16),B);et.position.set(0,1.94,-.02),_.add(et);for(let Ct=0;Ct<4;Ct++){const Dt=new g(new O(.055,.26,.02),I);Dt.position.set(-.19+Ct*.125,1.94,.07),_.add(Dt)}[-1,1].forEach(Ct=>{const Dt=new g(new O(.11,.06,.04),Se(1776152));Dt.position.set(Ct*.1,1.69,.06),_.add(Dt);const Gt=new g(new O(.13,.03,.04),B);Gt.position.set(Ct*.1,1.75,.06),_.add(Gt)});const $=new g(new O(.07,.14,.07),I);$.position.set(0,1.6,.07),_.add($);const rt=new g(new O(.13,.03,.04),Se(7031326));rt.position.set(0,1.49,.06),_.add(rt);const mt=new g(new O(.1,.16,.07),B);mt.position.set(0,1.38,.05),_.add(mt),t.add(_);const xt=Se(3813416,{metalness:.5,roughness:.5}),Ht=Se(8003368);for(let Ct=0;Ct<5;Ct++){const Dt=new g(new it(.05,.06,.95,8),xt);Dt.position.set(-3.2+Ct*1.6,.47,-4.3),t.add(Dt);const Gt=new g(new Xt(.08,8,6),Se(13214812,{metalness:.6,roughness:.4}));if(Gt.position.set(-3.2+Ct*1.6,.98,-4.3),t.add(Gt),Ct<4){const R=new g(new it(.03,.03,1.6,6),Ht);R.rotation.z=Math.PI/2,R.position.set(-3.2+Ct*1.6+.8,.86,-4.3),t.add(R)}}[-1,1].forEach(Ct=>{const Dt=new Zt;Dt.position.set(Ct*7.4,0,5.6);const Gt=new g(new O(.6,.14,2.4),Se(7031344));Gt.position.y=.46,Dt.add(Gt),[-.9,.9].forEach(R=>{const ft=new g(new O(.5,.44,.16),Se(4862752));ft.position.set(0,.22,R),Dt.add(ft)}),t.add(Dt)});const ne=new so(16771532,6969930,1.15);t.add(ne),[-5.2,0,5.2].forEach(Ct=>{const Dt=new Ye(16769720,26,20,2);Dt.position.set(0,xn-.9,Ct),t.add(Dt);const Gt=new g(new it(.42,.3,.16,12),Se(3813416));Gt.position.set(0,xn-.62,Ct),t.add(Gt);const R=new g(new Xt(.16,10,8),Se(16773328,{emissive:16767392,emissiveIntensity:1.8}));R.position.set(0,xn-.78,Ct),t.add(R)});const st=new Ph(16770752,40,12,.62,.7,1.6);st.position.set(0,xn-.7,-4.6),st.target.position.set(0,w,-_n/2),t.add(st),t.add(st.target);const vt=new Ph(16768160,34,10,.5,.75,1.6);vt.position.set(0,xn-.8,-3.6),vt.target.position.set(0,1.5,-5.8),t.add(vt),t.add(vt.target);const Pt=new Zt;Pt.position.set(0,0,-4);const Ut=new g(new In(1,.07,8,26),Se(16767370,{emissive:16767370,emissiveIntensity:.5}));Ut.rotation.x=-Math.PI/2,Ut.position.y=.05,Pt.add(Ut),t.add(Pt);let oe=0;const jt=Ct=>{oe+=Ct,Ut.scale.setScalar(1+Math.sin(oe*3)*.04),_.rotation.y=Math.sin(oe*.6)*.18};return{scene:t,bounds:e,camDist:8.5,hotspot:{x:0,z:-4,r:2.4},door:{x:0,z:_n/2-1.2,r:1.6},update:jt}}const Pi=18,hn=22,Hn=8.4;function us(i,t={}){return new Jt({color:i,roughness:.92,metalness:.02,...t})}let Bs=null;function nS(){if(Bs)return Bs;const i=document.createElement("canvas");i.width=256,i.height=384;const t=i.getContext("2d");t.fillStyle="#5e1b24",t.fillRect(0,0,256,384),t.strokeStyle="#c9a45c",t.lineWidth=4,t.strokeRect(8,8,240,368);for(let e=0;e<5;e++)for(let n=0;n<2;n++){const s=22+n*110,o=20+e*72;t.strokeStyle="rgba(226,206,158,0.85)",t.lineWidth=3,t.beginPath(),t.moveTo(s,o+60),t.lineTo(s,o+18),t.quadraticCurveTo(s+44,o-14,s+88,o+18),t.lineTo(s+88,o+60),t.stroke(),t.fillStyle="rgba(160,44,58,0.55)",t.fillRect(s+4,o+20,80,38)}return Bs=new je(i),Bs.colorSpace=xe,Bs.wrapS=Bs.wrapT=Ge,Bs.repeat.set(2,3),Bs}function iS(i){const t=new io;t.background=new se(2759958),t.fog=new Qi(2759958,30,60),t.add(new Ua(16773336,.85));const e=new so(16771528,6965812,.7);t.add(e);const n=new Da(16769712,.55);n.position.set(4,9,6),t.add(n);const s=us(13351060),o=us(10259050),r=us(5913126),a=us(13214812,{metalness:.5,roughness:.45}),c=new g(new O(Pi,.2,hn),o);c.position.y=-.1,t.add(c);const l=new g(new Te(Pi-4.6,hn-4),new Jt({map:nS(),roughness:1}));l.rotation.x=-Math.PI/2,l.position.y=.02,t.add(l);const d=(q,G,et,$,rt,mt)=>{const xt=new g(new O($,rt,mt),s);return xt.position.set(q,G,et),t.add(xt),xt};d(0,Hn/2,-hn/2,Pi,Hn,.4),d(-Pi/2,Hn/2,0,.4,Hn,hn),d(Pi/2,Hn/2,0,.4,Hn,hn);const h=3.4;[-1,1].forEach(q=>{d(q*(Pi/2+h/2)/2,Hn/2,hn/2,Pi/2-h/2,Hn,.4)}),d(0,Hn-.5,hn/2,h,1,.4),Uo(t,{D:hn,doorW:h,H:Hn});const u=new g(new O(Pi,.3,hn),us(9271900));u.position.y=Hn,t.add(u);for(let q=-4;q<=4;q++){const G=new g(new O(Pi-.6,.34,.5),r);G.position.set(0,Hn-.3,q*2.4),t.add(G)}const f=[-7.6,-3.2,1.2,5.6],x=4.6;[-1,1].forEach(q=>{const G=q*6.4;f.forEach(et=>{const $=new g(new O(.8,x,.8),s);$.position.set(G,x/2,et),t.add($);const rt=new g(new O(1.05,.22,1.05),o);rt.position.set(G,x+.11,et),t.add(rt)});for(let et=0;et<f.length-1;et++){const $=(f[et+1]-f[et])/2-.4,rt=new g(new In($,.22,8,14,Math.PI),s);rt.position.set(G,x+.22,(f[et]+f[et+1])/2),rt.rotation.y=Math.PI/2,t.add(rt);const mt=new g(new O(.36,.5,$*2+.8),s);mt.position.set(G,x+$+.4,(f[et]+f[et+1])/2),t.add(mt)}});const w=new g(new O(2.2,3.6,.5),us(3099196));w.position.set(0,1.8,-hn/2+.3),t.add(w);const p=new g(new bi(1.1,22,0,Math.PI),us(3099196));p.position.set(0,3.6,-hn/2+.52),t.add(p);const m=new g(new O(2.4,.18,.7),o);m.position.set(0,.09,-hn/2+.85),t.add(m);const M=new g(new O(.24,3.6,.3),a);M.position.set(-1.2,1.8,-hn/2+.5),t.add(M);const S=M.clone();S.position.x=1.2,t.add(S);const T=new g(new In(1.2,.13,8,16,Math.PI),a);T.position.set(0,3.6,-hn/2+.5),t.add(T);for(let q=0;q<3;q++){const G=new g(new O(1.9,.26,.7),r);G.position.set(3.1,.13+q*.26,-hn/2+1.2+q*.7),t.add(G)}const N=new g(new O(1.9,1.5,1.4),r);N.position.set(3.1,.78+.75,-hn/2+3.4),t.add(N);const L=new Jt({color:16767392,emissive:16759134,emissiveIntensity:1.1,roughness:.6}),P=[];[-6,0,6].forEach(q=>{const G=new g(new it(.03,.03,2.2,6),us(3025444));G.position.set(0,Hn-1.1,q),t.add(G);const et=new g(new Xt(.3,12,10),L);et.position.set(0,Hn-2.5,q),et.scale.set(1,1.25,1),t.add(et);const $=new g(new it(.16,.22,.18,8),us(9071162,{metalness:.6,roughness:.4}));$.position.set(0,Hn-2.18,q),t.add($),P.push(et)});const z=new Ye(16761466,1.6,30,1.5);z.position.set(0,Hn-2.6,0),t.add(z);const V=new Ye(16766880,1.1,22,1.6);V.position.set(0,3.2,-hn/2+2.2),t.add(V);const _=new Zt;_.position.set(0,0,-hn/2+4.2);const v=new g(new Do(1.5,1.85,28),new ve({color:16767370,transparent:!0,opacity:.55,side:Oe}));v.rotation.x=-Math.PI/2,v.position.y=.06,_.add(v),t.add(_);const U={minX:-Pi/2+.7,maxX:Pi/2-.7,minZ:-hn/2+.7,maxZ:hn/2-.7};let I=0;const B=q=>{I+=q,v.scale.setScalar(1+Math.sin(I*2.4)*.05),P.forEach((G,et)=>{G.material.emissiveIntensity=1+Math.sin(I*1.7+et)*.12})};return{scene:t,bounds:U,camDist:10,hotspot:{x:0,z:-hn/2+4.2,r:2.4},door:{x:0,z:hn/2-1.4,r:1.8},update:B}}const ni=15,ii=28,si=10;function wi(i,t={}){return new Jt({color:i,roughness:.95,metalness:.02,...t})}let zs=null;function sS(){if(zs)return zs;const i=document.createElement("canvas");i.width=512,i.height=512;const t=i.getContext("2d");t.fillStyle="#c9b48c",t.fillRect(0,0,512,512);const e=8,n=512/e;for(let s=0;s<e;s++){const o=s%2*64;for(let r=-1;r<5;r++){const a=r*128+o,c=196+(s*7+r*13)%4*12;t.fillStyle=`rgb(${c},${c-22},${c-62})`,t.fillRect(a+3,s*n+3,122,n-6),t.fillStyle="rgba(255,246,220,0.10)",t.fillRect(a+3,s*n+3,122,5)}t.fillStyle="rgba(120,98,66,0.35)",t.fillRect(0,s*n,512,3)}return zs=new je(i),zs.colorSpace=xe,zs.wrapS=zs.wrapT=Ge,zs.repeat.set(3,2),zs}function oS(i){const t=new io;t.background=new se(1905934),t.fog=new Qi(1905934,34,62),t.add(new Ua(16769976,.8));const e=new so(16769200,4863520,.45);t.add(e);const n=new Jt({map:sS(),roughness:.95}),s=wi(11770478),o=wi(9271376),r=wi(4866104),a=new g(new O(ni,.2,ii),s);a.position.y=-.1,t.add(a);for(let _=0;_<7;_++){const v=new g(new O(ni,.02,.06),o);v.position.set(0,.01,-ii/2+2+_*4),t.add(v)}const c=(_,v,U,I,B,q)=>{const G=new g(new O(I,B,q),n);G.position.set(_,v,U),t.add(G)};c(0,si/2,-ii/2,ni,si,.6),c(-ni/2,si/2,0,.6,si,ii),c(ni/2,si/2,0,.6,si,ii);const l=3.2;[-1,1].forEach(_=>{c(_*(ni/2+l/2)/2,si/2,ii/2,ni/2-l/2,si,.6)}),c(0,si-.6,ii/2,l,1.2,.6);for(let _=0;_<4;_++){const v=_*.5;[-1,1].forEach(U=>{const I=new g(new O(.7,.5,ii-.6),s);I.position.set(U*(ni/2-.35-v),si-.25-_*.5,0),t.add(I);const B=new g(new O(.12,.1,ii-.6),o);B.position.set(U*(ni/2-.7-v),si-.5-_*.5,0),t.add(B)})}const d=new g(new O(ni-4.4,.4,ii-.6),wi(14271642,{emissive:4864548,emissiveIntensity:.35}));d.position.set(0,si-2.2,0),t.add(d);const h=new Ye(16767400,1.1,28,1.4);h.position.set(0,si-4.6,2),t.add(h);const u=new g(new bi(2,26),new ve({color:16771520,transparent:!0,opacity:.22,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(0,.02,-2.5),t.add(u);const f=new Ph(16773328,2.2,26,.55,.6,1.2);f.position.set(0,si-.4,-2.5),f.target.position.set(0,0,-2.5),t.add(f,f.target);const x=new Jt({color:16757847,emissive:16747562,emissiveIntensity:1.4,roughness:.6}),w=[];[-8,0,8].forEach(_=>{[-1,1].forEach(v=>{const U=new g(new it(.34,.2,.34,10),wi(7033394,{metalness:.4}));U.position.set(v*5.4,1.1,_),t.add(U);const I=new g(new it(.1,.14,1,8),wi(5915944));I.position.set(v*5.4,.5,_),t.add(I);const B=new g(new Gn(.2,.5,8),x.clone());B.position.set(v*5.4,1.5,_),t.add(B),w.push(B)})}),[-6.5,0,6.5].forEach(_=>{[-1,1].forEach(v=>{const U=new g(new it(.42,.48,5.4,10),s);U.position.set(v*4.4,2.7,_),t.add(U);const I=new g(new O(1.1,.3,1.1),o);I.position.set(v*4.4,.15,_),t.add(I)})}),[-5,5].forEach(_=>{const v=new Ye(16764820,.9,20,1.5);v.position.set(0,3.2,_),t.add(v)}),[-1,1].forEach(_=>{[-6,2].forEach(v=>{const U=new g(new O(.12,2.4,4.2),wi(9333564));U.position.set(_*(ni/2-.36),3.2,v),t.add(U);for(let I=0;I<3;I++)for(let B=0;B<7;B++){const q=new g(new O(.06,.16+(I+B)%3*.06,.3),wi(5125664));q.position.set(_*(ni/2-.42),2.4+I*.62,v-1.6+B*.54),t.add(q)}})});const p=new g(new O(6,.35,7),o);p.position.set(0,.17,-10.2),t.add(p);const m=new g(new O(6.2,.08,7.2),wi(13214812,{metalness:.4,roughness:.5}));m.position.set(0,.36,-10.2),t.add(m);const M=new g(new O(1.9,1.2,3.4),r);M.position.set(0,.9,-10.2),t.add(M);const S=new g(new O(2.02,.18,3.52),wi(3879724));S.position.set(0,1.5,-10.2),t.add(S);const T=new g(new O(1.96,.1,3.46),wi(7167820));T.position.set(0,1.42,-10.2),t.add(T),[-2,2].forEach(_=>{const v=new g(new it(.22,.3,.7,10),wi(14208436));v.position.set(_,.35+.35,-9.4),t.add(v)}),Uo(t,{D:ii,doorW:l,H:7});const N=new Zt;N.position.set(0,0,-6.6);const L=new g(new Do(1.5,1.85,28),new ve({color:16767370,transparent:!0,opacity:.5,side:Oe}));L.rotation.x=-Math.PI/2,L.position.y=.06,N.add(L),t.add(N);const P={minX:-ni/2+.9,maxX:ni/2-.9,minZ:-ii/2+.9,maxZ:ii/2-.9};let z=0;const V=_=>{z+=_,L.scale.setScalar(1+Math.sin(z*2.6)*.05),w.forEach((v,U)=>{v.scale.set(1,1+Math.sin(z*6+U)*.12,1),v.material.emissiveIntensity=1.2+Math.sin(z*7+U*2)*.25})};return{scene:t,bounds:P,camDist:10.5,hotspot:{x:0,z:-6.6,r:2.4},door:{x:0,z:ii/2-1.6,r:1.8},update:V}}const hi=17,un=21,Ii=8.5;function Li(i,t={}){return new Jt({color:i,roughness:.9,metalness:.02,...t})}function rS(i){const t=new io;t.background=new se(2828838),t.fog=new Qi(2828838,34,60),t.add(new Ua(16774109,.85));const e=new so(16777215,6971472,.55);t.add(e);const n=new Da(16772300,.6);n.position.set(-8,10,6),t.add(n);const s=Li(14274488),o=Li(8016434),r=Li(6044706),a=Li(10126436),c=new g(new O(hi,.2,un),a);c.position.y=-.1,t.add(c);const l=(V,_,v,U,I,B)=>{const q=new g(new O(U,I,B),s);q.position.set(V,_,v),t.add(q)};l(0,Ii/2,-un/2,hi,Ii,.4),l(-hi/2,Ii/2,0,.4,Ii,un),l(hi/2,Ii/2,0,.4,Ii,un);const d=3.2;[-1,1].forEach(V=>{l(V*(hi/2+d/2)/2,Ii/2,un/2,hi/2-d/2,Ii,.4)}),l(0,Ii-.5,un/2,d,1,.4);const h=new g(new O(hi,.3,un),Li(14998731));h.position.y=Ii,t.add(h);const u=new ve({color:16049864});for(let V=0;V<4;V++){const _=new g(new Te(2.2,3.4),u);_.position.set(-hi/2+.22,4.6,-6+V*4.4),_.rotation.y=Math.PI/2,t.add(_);const v=new g(new O(.06,3.4,.1),s);v.position.set(-hi/2+.24,4.6,-6+V*4.4),t.add(v)}[-4,4].forEach(V=>{const _=new Ye(16771524,.75,22,1.5);_.position.set(-2,6.4,V),t.add(_)});const f=new g(new O(hi-2,.4,4.2),o);f.position.set(0,.2,-un/2+2.6),t.add(f);const x=new g(new O(7.4,2.6,.14),Li(2240552));x.position.set(0,3,-un/2+.35),t.add(x);const w=new g(new O(7.9,3,.1),r);w.position.set(0,3,-un/2+.26),t.add(w);for(let V=0;V<5;V++){const _=new g(new O(1.2+V%3*1.1,.05,.02),Li(15262934));_.position.set(-2.6+V*1.3,3.7-V*.42,-un/2+.44),t.add(_)}const p=new g(new O(7.6,.1,.3),r);p.position.set(0,1.66,-un/2+.42),t.add(p);const m=new g(new O(.8,1.1,.6),r);m.position.set(3.6,.4+.55,-un/2+2.4),t.add(m);const M=new g(new O(.9,.08,.7),o);M.position.set(3.6,.4+1.14,-un/2+2.4),M.rotation.x=-.2,t.add(M);const S=6;for(let V=0;V<S;V++){const _=-un/2+6.6+V*1.85,v=V*.36,U=new g(new O(hi-2.4,v+.36,1.85),Li(11575944));U.position.set(0,(v+.36)/2-.18,_),t.add(U);for(let I=-2;I<=2;I++){const B=I*3.1,q=new g(new O(1.9,.09,.6),o);q.position.set(B,v+.72,_-.45),t.add(q);const G=new g(new O(1.9,.42,.06),o);G.position.set(B,v+.48,_-.73),t.add(G),[-.8,.8].forEach(mt=>{const xt=new g(new O(.08,.7,.5),r);xt.position.set(B+mt,v+.36,_-.45),t.add(xt)});const et=new g(new O(.5,.09,.46),Li(4872810));et.position.set(B,v+.44,_+.16),t.add(et);const $=new g(new O(.5,.46,.07),Li(4872810));$.position.set(B,v+.68,_+.37),t.add($);const rt=new g(new O(.07,.4,.07),Li(3819088));rt.position.set(B,v+.25,_+.16),t.add(rt)}}Uo(t,{D:un,doorW:d,H:Ii});const T=new Zt;T.position.set(0,0,-un/2+5.4);const N=new g(new Do(1.5,1.85,28),new ve({color:16767370,transparent:!0,opacity:.5,side:Oe}));N.rotation.x=-Math.PI/2,N.position.y=.06,T.add(N),t.add(T);const L={minX:-hi/2+.8,maxX:hi/2-.8,minZ:-un/2+.8,maxZ:un/2-.8};let P=0;const z=V=>{P+=V,N.scale.setScalar(1+Math.sin(P*2.5)*.05)};return{scene:t,bounds:L,camDist:10,hotspot:{x:0,z:-un/2+5.4,r:2.4},door:{x:0,z:un/2-1.5,r:1.8},update:z}}const vn=20,ln=26,fs=11,oi=4.4;function Cn(i,t={}){return new Jt({color:i,roughness:.85,metalness:.03,...t})}let ks=null;function aS(){if(ks)return ks;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#cfc6b4",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=226+(e*5+n*9)%3*8;t.fillStyle=`rgb(${s},${s-6},${s-18})`,t.fillRect(n*64+2,e*64+2,60,60)}return ks=new je(i),ks.colorSpace=xe,ks.wrapS=ks.wrapT=Ge,ks.repeat.set(6,8),ks}function cS(i){const t=new io;t.background=new se(3354668),t.fog=new Qi(3354668,40,70),t.add(new Ua(16774370,.95));const e=new so(16777215,9077362,.6);t.add(e);const n=new Jt({map:aS(),roughness:.7}),s=Cn(15130576),o=Cn(9080726,{metalness:.6,roughness:.35}),r=new Jt({color:12375770,transparent:!0,opacity:.24,roughness:.15,metalness:.2,depthWrite:!1}),a=new g(new O(vn,.2,ln),n);a.position.y=-.1,t.add(a);const c=(V,_,v,U,I,B,q=s)=>{const G=new g(new O(U,I,B),q);G.position.set(V,_,v),t.add(G)};c(0,fs/2,-ln/2,vn,fs,.4);const l=3.4;[-1,1].forEach(V=>{c(V*(vn/2+l/2)/2,fs/2,ln/2,vn/2-l/2,fs,.4)}),c(0,fs-.6,ln/2,l,1.2,.4);const d=new g(new O(vn-3.6,.1,ln-6),new ve({color:16183520}));d.position.set(0,fs-.6,-1),t.add(d);for(let V=-3;V<=3;V++){const _=new g(new O(vn-3.4,.14,.12),o);_.position.set(0,fs-.65,V*3.2-1),t.add(_)}for(let V=-1;V<=1;V++){const _=new Ye(16773332,.9,26,1.4);_.position.set(0,fs-2.4,V*7),t.add(_)}[-1,1].forEach(V=>{const _=new g(new O(6.2,.3,ln-2),Cn(14208956));_.position.set(V*(vn/2-3.1),oi,0),t.add(_);for(let I=-ln/2+2;I<=ln/2-2;I+=2.2){const B=new g(new O(.08,1,.08),o);B.position.set(V*(vn/2-6.2),oi+.65,I),t.add(B)}const v=new g(new O(.1,.1,ln-2),o);v.position.set(V*(vn/2-6.2),oi+1.15,0),t.add(v);const U=new g(new O(.06,.06,ln-2),o);U.position.set(V*(vn/2-6.2),oi+.65,0),t.add(U)});const h=[9059124,3103338,6969903,4155978,5914474],u=[];for(let V=-ln/2+3.6;V<=ln/2-3.6;V+=4.4)u.push(V);const f=3.6,x=2.2,w=[{y0:.15,y1:3.35,top:oi},{y0:oi+.15,y1:oi+2.95,top:fs}],p=(V,_,v,U,I,B,q=s)=>{const G=new g(new O(U,I,B),q);G.position.set(V,_,v),t.add(G)};[-1,1].forEach(V=>{const _=V*(vn/2+.2);w.forEach((v,U)=>{let I=-ln/2;u.forEach(B=>{const q=B-f/2;q>I&&p(_,(v.y0+v.top)/2,(I+q)/2,.4,v.top-v.y0,q-I),p(_,(v.y1+v.top)/2,B,.4,v.top-v.y1,f),I=B+f/2}),I<ln/2&&p(_,(v.y0+v.top)/2,(I+ln/2)/2,.4,v.top-v.y0,ln/2-I),U===0&&p(_,.075,0,.4,.15,ln)}),u.forEach((v,U)=>{w.forEach(I=>{const B=V*(vn/2-.2),q=V*(vn/2-x);p(q,I.y0+1.6,v,.12,3.2,f,Cn(14208956)),[-1,1].forEach(xt=>{p(V*(vn/2-x/2),I.y0+1.6,v+xt*(f/2),x,3.2,.12,Cn(13616562))}),p(V*(vn/2-x/2),I.y0-.06,v,x,.12,f,Cn(12168857)),p(V*(vn/2-x/2),I.y0+3.2,v,x,.1,f,Cn(14208956));const G=new g(new O(x-.3,.08,.5),new ve({color:16773324}));G.position.set(V*(vn/2-x/2),I.y0+3.1,v),t.add(G),[1,1.9].forEach(xt=>{p(q-V*.35,I.y0+xt,v,.6,.07,f-.6,Cn(9076589))});for(let xt=-1;xt<=1;xt++){const Ht=new g(new O(.35,.38,.45),Cn([11687498,4876938,11573850][xt+1]));Ht.position.set(q-V*.35,I.y0+1.26,v+xt*1.1),t.add(Ht);const ne=new g(new O(.35,.3,.4),Cn([6982234,9067130,10517066][xt+1]));ne.position.set(q-V*.35,I.y0+.62,v+xt*1.1),t.add(ne)}const et=new g(new O(.08,3,f-.2),r);et.position.set(B-V*.04,I.y0+1.55,v),t.add(et),[-.9,.9].forEach(xt=>{const Ht=new g(new O(.1,3,.09),o);Ht.position.set(B-V*.05,I.y0+1.55,v+xt),t.add(Ht)});const $=new g(new O(.09,2.3,.9),Cn(3093560));$.position.set(B-V*.05,I.y0+1.15,v+1),t.add($);const rt=new g(new O(.14,.62,f-.4),Cn(h[(U+(I.y0>1?2:0))%h.length]));rt.position.set(B-V*.08,I.y1+.42,v),t.add(rt);const mt=new g(new O(.18,.1,f),o);mt.position.set(B-V*.06,I.y1+.06,v),t.add(mt)})})});const m=new Zt;m.position.set(-vn/2+5.6,0,-2);const M=8,S=new g(new O(2.2,.14,M),Cn(10133670,{metalness:.4}));S.position.set(0,oi/2,M/2),S.rotation.x=-Math.atan2(oi,M),m.add(S);for(let V=0;V<12;V++){const _=new g(new O(2,.12,.42),o),v=V/11;_.position.set(0,.2+v*oi,.4+v*(M-.8)),m.add(_)}[-1,1].forEach(V=>{const _=new g(new O(.1,.12,M+.6),o);_.position.set(V*1.1,oi/2+1,M/2),_.rotation.x=-Math.atan2(oi,M),m.add(_);const v=new g(new O(.06,.85,M+.6),Cn(3815994));v.position.set(V*1.12,oi/2+.55,M/2),v.rotation.x=-Math.atan2(oi,M),m.add(v)}),t.add(m),[[-5.2,-6],[5.2,6],[-5.2,5],[5.2,-5]].forEach(([V,_])=>{const v=new g(new it(.85,.7,.7,12),Cn(11577490));v.position.set(V,.35,_),t.add(v);const U=new g(new it(.75,.75,.08,12),Cn(4141606));U.position.set(V,.72,_),t.add(U);const I=new g(new Xt(.72,10,8),Cn(4155962));I.position.set(V,1.15,_),I.scale.set(1,.85,1),t.add(I)}),[3,-3].forEach(V=>{const _=new g(new O(2.6,.14,.6),Cn(9071172));_.position.set(2.4,.45,V),t.add(_),[-1,1].forEach(v=>{const U=new g(new O(.12,.45,.5),o);U.position.set(2.4+v*1.1,.22,V),t.add(U)})}),Uo(t,{D:ln,doorW:l,H:7});const T=new Zt;T.position.set(0,0,-ln/2+7);const N=new g(new Do(1.5,1.85,28),new ve({color:16767370,transparent:!0,opacity:.5,side:Oe}));N.rotation.x=-Math.PI/2,N.position.y=.06,T.add(N),t.add(T);const L={minX:-vn/2+.9,maxX:vn/2-.9,minZ:-ln/2+.9,maxZ:ln/2-.9};let P=0;const z=V=>{P+=V,N.scale.setScalar(1+Math.sin(P*2.4)*.05)};return{scene:t,bounds:L,camDist:11,hotspot:{x:0,z:-ln/2+7,r:2.4},door:{x:0,z:ln/2-1.6,r:1.8},update:z}}const ui=16,Mn=24,yi=9;function Mo(i,t={}){return new Jt({color:i,roughness:.9,metalness:.02,...t})}function lS(i){const t=new io;t.background=new se(1841689),t.fog=new Qi(1841689,30,52),t.add(new Ua(16773340,1.05)),t.add(new so(12373468,3813418,.55));const e=Mo(3814703),n=Mo(4867132),s=Mo(5918788),o=Mo(1710103),r=new g(new O(ui,.2,Mn),e);r.position.y=-.1,t.add(r);const a=($,rt,mt,xt,Ht,ne,st)=>{const vt=new g(new O(xt,Ht,ne),st);return vt.position.set($,rt,mt),t.add(vt),vt};a(0,yi/2,-Mn/2,ui,yi,.4,n),a(-ui/2,yi/2,0,.4,yi,Mn,n),a(ui/2,yi/2,0,.4,yi,Mn,n);const c=3;[-1,1].forEach($=>{a($*(ui/2+c/2)/2,yi/2,Mn/2,ui/2-c/2,yi,.4,n)}),a(0,yi-.5,Mn/2,c,1,.4,n),a(0,yi,0,ui,.3,Mn,Mo(2367775));const l=document.createElement("canvas");l.width=128,l.height=72;const d=l.getContext("2d"),h=d.createLinearGradient(0,0,0,72);h.addColorStop(0,"#3d5a72"),h.addColorStop(.55,"#8fa6b4"),h.addColorStop(1,"#d8c9a8"),d.fillStyle=h,d.fillRect(0,0,128,72),d.fillStyle="rgba(30,40,50,0.55)",d.beginPath(),d.moveTo(0,72),d.lineTo(38,30),d.lineTo(74,58),d.lineTo(128,20),d.lineTo(128,72),d.closePath(),d.fill(),d.fillStyle="rgba(255,244,220,0.85)",d.beginPath(),d.arc(96,22,7,0,Math.PI*2),d.fill();const u=new je(l);u.colorSpace=xe;const f=new g(new Te(10.4,5.4),new ve({map:u}));f.position.set(0,3.5,-Mn/2+.55),t.add(f),a(0,3.5,-Mn/2+.42,11.2,6.2,.2,o),a(0,.55,-Mn/2+.5,11.2,.9,.6,o);const x=new Ye(12572906,1.5,30,1.6);x.position.set(0,3.6,-Mn/2+2.2),t.add(x),[-1,1].forEach($=>{for(let rt=0;rt<4;rt++){const mt=new g(new it(.22,.22,6.4,8),Mo(8006196));mt.position.set($*(5.4+rt*.42),3.4,-Mn/2+.75),t.add(mt)}});const w=9,p=1.9,m=.3,M=-Mn/2+6.2;for(let $=0;$<w;$++){const rt=$*m,mt=M+$*p,xt=new g(new O(ui-1.2,rt+.4,p),e);xt.position.set(0,(rt+.4)/2-.2,mt),t.add(xt);const Ht=new g(new O(ui-1.4,.05,.1),new ve({color:6969924}));Ht.position.set(0,rt+.2,mt-p/2+.06),t.add(Ht)}const S=10,T=Mo(9056058,{roughness:.95}),N=new O(.58,.14,.5),L=new O(.58,.62,.12),P=new O(.5,.18,.1),z=new Rd(N,T,w*S),V=new Rd(L,T,w*S),_=new Rd(P,T,w*S),v=new Le;let U=0;for(let $=0;$<w;$++){const rt=$*m,mt=M+$*p+.35;for(let xt=0;xt<S;xt++){const Ht=(xt-(S-1)/2)*.86;v.makeTranslation(Ht,rt+.55,mt),z.setMatrixAt(U,v),v.makeTranslation(Ht,rt+.9,mt+.26),V.setMatrixAt(U,v),v.makeTranslation(Ht,rt+1.24,mt+.28),_.setMatrixAt(U,v),U++}}[z,V,_].forEach($=>{$.instanceMatrix.needsUpdate=!0,t.add($)}),[-1,1].forEach($=>{for(let rt=0;rt<7;rt++){const mt=-Mn/2+2.4+rt*3.1;a($*(ui/2-.35),3.4,mt,.3,4.4,2.2,s)}for(let rt=0;rt<8;rt++){const mt=-Mn/2+1.6+rt*3;a($*(ui/2-.2),3.4,mt,.18,6.4,.3,o)}}),[-6,0,6].forEach($=>{[-3.4,3.4].forEach(mt=>{const xt=new g(new bi(.28,12),new ve({color:16771520}));xt.rotation.x=Math.PI/2,xt.position.set(mt,yi-.18,$),t.add(xt)});const rt=new Ye(16768174,.5,18,1.6);rt.position.set(0,yi-.8,$),t.add(rt)}),Uo(t,{D:Mn,doorW:c,H:6.5});const I=new Zt;I.position.set(0,0,M-1.7);const B=new g(new Do(1.5,1.85,28),new ve({color:16767370,transparent:!0,opacity:.45,side:Oe}));B.rotation.x=-Math.PI/2,B.position.y=.06,I.add(B),t.add(I);const q={minX:-ui/2+.9,maxX:ui/2-.9,minZ:-Mn/2+.9,maxZ:Mn/2-.9};let G=0;const et=$=>{G+=$,B.scale.setScalar(1+Math.sin(G*2.2)*.05)};return{scene:t,bounds:q,camDist:12,hotspot:{x:0,z:M-1.7,r:2.4},door:{x:0,z:Mn/2-1.6,r:1.8},update:et}}const dS={cinema:"auditorium",gem:"gallery",pyramids:"gallery",mosque:"room",uni:"room",dorm:"room",ashrafco:"room",villa:"room",cafe:"room",park:"midway",mall:"room",nile:"terrace",party:"hall"};function ge(i,t={}){return new Jt({color:i,roughness:.9,metalness:0,...t})}let Hs=null;function hS(){if(Hs)return Hs;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#8a7256",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*16,o=n*64+s-32,r=e*64,a=150+(e*7+n*13)%5*9;t.fillStyle=`rgb(${a+22},${a},${a-34})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(255,240,210,0.10)",t.fillRect(o+2,r+2,60,6)}return Hs=new je(i),Hs.colorSpace=xe,Hs.wrapS=Hs.wrapT=Ge,Hs.repeat.set(5,12),Hs}let Vs=null;function uS(){if(Vs)return Vs;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#6b4a30",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=118+e*11%4*10;t.fillStyle=`rgb(${n+26},${n-6},${n-40})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(40,24,14,0.45)",t.fillRect(0,e*32,256,2),t.fillStyle="rgba(255,226,180,0.07)",t.fillRect(0,e*32+3,256,3)}return Vs=new je(i),Vs.colorSpace=xe,Vs.wrapS=Vs.wrapT=Ge,Vs.repeat.set(4,14),Vs}let Gs=null;function fS(){if(Gs)return Gs;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#3d241c",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=70+e*13%4*7;t.fillStyle=`rgb(${n+18},${n-8},${n-20})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(24,10,8,0.5)",t.fillRect(0,e*32,256,2)}return Gs=new je(i),Gs.colorSpace=xe,Gs.wrapS=Gs.wrapT=Ge,Gs.repeat.set(4,14),Gs}let Ws=null;function pS(){if(Ws)return Ws;const i=document.createElement("canvas");i.width=128,i.height=512;const t=i.getContext("2d");t.fillStyle="#7d1a22",t.fillRect(0,0,128,512),t.fillStyle="#b98a3a",t.fillRect(0,0,8,512),t.fillRect(120,0,8,512),t.fillStyle="#c9a45c",t.fillRect(14,0,3,512),t.fillRect(111,0,3,512);for(let e=0;e<512;e+=64)t.fillStyle="rgba(190,140,70,0.55)",t.beginPath(),t.moveTo(64,e+14),t.lineTo(94,e+32),t.lineTo(64,e+50),t.lineTo(34,e+32),t.closePath(),t.fill(),t.fillStyle="rgba(120,20,28,0.9)",t.beginPath(),t.moveTo(64,e+24),t.lineTo(80,e+32),t.lineTo(64,e+40),t.lineTo(48,e+32),t.closePath(),t.fill();return Ws=new je(i),Ws.colorSpace=xe,Ws.wrapS=Ws.wrapT=Ge,Ws.repeat.set(1,6),Ws}function mS(i){if(i.id==="gem")return eS(i);if(i.id==="mosque")return iS();if(i.id==="pyramids")return oS();if(i.id==="uni")return rS();if(i.id==="mall")return cS();if(i.id==="cinema")return lS();const t=new io;t.background=new se(2365478),t.fog=new Qi(2365478,26,48);const e=dS[i.id]||"room",n=e==="midway",s=e==="terrace",o=e==="hall",r=n||s||o,a=11,c=r?26:13,l=r?7:6.5,d={minX:-a/2+.5,maxX:a/2-.5,minZ:-c/2+.5,maxZ:c/2-.5},h=new g(new O(a,.2,c),ge(5521978)),u=new g(new O(2.4,.04,c-1),ge(6235185));u.position.y=.02,h.position.y=-.1,t.add(h),(!r||o)&&(o&&(u.material=new Jt({map:pS(),roughness:1})),t.add(u));const f=ge(r?o?6965828:s?7297604:7033152:7033152);r||[[0,l/2,-c/2,a,l,.3],[-a/2,l/2,0,.3,l,c],[a/2,l/2,0,.3,l,c]].forEach(([I,B,q,G,et,$])=>{const rt=new g(new O(G,et,$),f);rt.position.set(I,B,q),t.add(rt)});const x=3;[[-7/2,c/2],[(a/2+x/2)/2,c/2]].forEach(([U,I])=>{const B=new g(new O(a/2-x/2,l,.3),f);B.position.set(U,l/2,I),t.add(B)});const w=new g(new O(x,.8,.3),f);w.position.set(0,l-.4,c/2),t.add(w),Uo(t,{D:c,doorW:x,H:l});const p=new g(new O(a,.2,c),ge(r?4140842:2365984));if(p.position.y=l,t.add(p),r){for(let U=0;U<5;U++){const I=new g(new O(a,.22,.3),ge(2760218));I.position.set(0,l-.16,-c/2+2.6+U*5.2),t.add(I)}[6,-2,-9].forEach(U=>{const I=new Ye(16763274,7,14,2);I.position.set(0,l-.8,U),t.add(I)}),[-1,1].forEach(U=>{for(let I=0;I<9;I++){const B=new g(new Xt(.07,6,5),ge(16767392,{emissive:16757575,emissiveIntensity:1.6}));B.position.set(U*(a/2-1.9),l-.7,-c/2+2+I*2.8),t.add(B)}})}if(i.interior){const U=new Aa().load("/emy-world-3d/"+i.interior);U.colorSpace=xe;const I=960/1200,B=a/l;o?(U.repeat.set(1,l/a*I),U.offset.set(0,.22)):s?(U.repeat.set(1,l/a*I),U.offset.set(0,.3)):n?(U.repeat.set(1,l/a*I),U.offset.set(0,.47)):B>I?(U.repeat.set(I/B,1),U.offset.set((1-I/B)/2,0)):(U.repeat.set(1,B/I),U.offset.set(0,(1-B/I)/2));const q=new g(new Te(a-.3,l-.2),new ve({map:U,toneMapped:!1}));q.position.set(0,(l-.2)/2,-c/2+.19),t.add(q)}const m=new g(new Te(6,1.7),new ve({map:H1(i.name),toneMapped:!1}));if(m.position.set(0,l-.9,c/2-.16),m.rotation.y=Math.PI,e==="auditorium"){if(!i.interior){const mt=new g(new Te(11,5.4),new ve({color:16773839}));mt.position.set(0,2.6,-c/2+.3),t.add(mt);const xt=new g(new O(11.8,6.2,.3),ge(1774112));xt.position.set(0,2.6,-c/2+.05),t.add(xt)}const U=ge(6039090),I=ge(6958138),B=ge(2756632),q=5,G=4,et=new Set(["1-1-0","2-1-2","2-0-1","3-0-3","3-1-1"]),$=ge(2831696),rt=ge(9068357);for(let mt=0;mt<q;mt++)for(const xt of[-1,1])for(let Ht=0;Ht<G;Ht++){const ne=xt*(1.7+Ht*.92),st=-4.9+mt*1.5,vt=.06+mt*.13,Pt=new Zt;Pt.position.set(ne,vt,st),t.add(Pt);const Ut=new g(new O(.66,vt+.06,.7),B);Ut.position.y=-(vt+.06)/2+.02,Pt.add(Ut);const oe=new g(new O(.64,.16,.6),U);oe.position.set(0,.3,.02),Pt.add(oe);const jt=new g(new O(.64,.62,.13),I);jt.position.set(0,.6,-.24),jt.rotation.x=-.14,Pt.add(jt);const Ct=new g(new O(.5,.16,.14),U);Ct.position.set(0,.92,-.28),Ct.rotation.x=-.14,Pt.add(Ct);for(const Dt of[-1,1]){const Gt=new g(new O(.09,.12,.58),B);Gt.position.set(Dt*.365,.44,0),Pt.add(Gt)}if(et.has(`${mt}-${xt>0?1:0}-${Ht}`)){const Dt=new g(new fi(.16,.22,3,10),$);Dt.position.set(0,.62,-.06),Dt.scale.set(1,1,.7),Pt.add(Dt);const Gt=new g(new Xt(.095,12,10),rt);Gt.position.set(0,.94,-.08),Pt.add(Gt);const R=new g(new Xt(.098,12,10,0,Math.PI*2,0,Math.PI*.6),ge(2759700));R.position.set(0,.95,-.09),Pt.add(R);for(const ft of[-1,1]){const nt=new g(new fi(.075,.22,3,8),$);nt.position.set(ft*.1,.4,.2),nt.rotation.x=Math.PI*.42,Pt.add(nt)}}}}else if(r){h.material=new Jt({map:o?fS():s?uS():hS(),roughness:1});const U=ge(8217159);[{z0:c/2,z1:6,x:a/2},{z0:6,z1:-4,x:a/2-1.2},{z0:-4,z1:-c/2,x:a/2-2.2}].forEach(q=>{[-1,1].forEach(G=>{const et=q.z0-q.z1,$=new g(new O(.4,l,et),U);if($.position.set(G*q.x,l/2,(q.z0+q.z1)/2),t.add($),q.x>a/2-2.5){const rt=new g(new O(.1,.5,et-.4),ge(o?9187130:s?3108730:12077119));rt.position.set(G*(q.x-.24),2.9,(q.z0+q.z1)/2),t.add(rt)}})});const B=new g(new O(a,l,.4),U);if(B.position.set(0,l/2,-c/2-.1),t.add(B),n){const q=new Zt;q.position.set(-3.1,0,7.5);const G=new g(new O(2.6,2.5,2.2),ge(15786696));G.position.y=1.25,q.add(G);for(let Ht=0;Ht<5;Ht++){const ne=new g(new O(.5,2.5,2.22),ge(Ht%2?12077119:15786696));ne.position.set(-1.04+Ht*.52,1.25,0),q.add(ne)}const et=new g(new O(2.8,.14,2.4),ge(15258798));et.position.y=1.05,q.add(et);const $=new g(new O(2.9,.12,1.1),ge(12077119));$.position.set(0,2.7,1.5),$.rotation.x=-.22,q.add($),t.add(q);const rt=new Zt;rt.position.set(3.2,0,5.5);const mt=new g(new O(1.8,.1,.5),ge(9071172));mt.position.y=.45,rt.add(mt);const xt=new g(new O(1.8,.45,.1),ge(9071172));xt.position.set(0,.75,-.2),rt.add(xt),[-.7,.7].forEach(Ht=>{const ne=new g(new O(.12,.45,.42),ge(7032625));ne.position.set(Ht,.22,0),rt.add(ne)}),t.add(rt)}(s||o)&&([-2.6,2.6].forEach((q,G)=>{const et=new Zt;et.position.set(q,0,o?G?.4:3.8:G?4.6:8.4);const $=new g(new it(.72,.72,.08,20),ge(15127472));$.position.y=.74,et.add($);const rt=new g(new it(.07,.09,.74,8),ge(4864556));rt.position.y=.37,et.add(rt);const mt=new g(new it(.34,.34,.06,12),ge(3812900));mt.position.y=.03,et.add(mt),[-1,1].forEach(xt=>{const Ht=new g(new O(.5,.06,.5),ge(9071172));Ht.position.set(xt*.95,.46,0),et.add(Ht);const ne=new g(new O(.06,.5,.5),ge(9071172));ne.position.set(xt*1.18,.72,0),et.add(ne);const st=new g(new O(.44,.44,.06),ge(7032625));st.position.set(xt*.95,.22,0),et.add(st)}),t.add(et)}),[-1,1].forEach(q=>{const G=new g(new it(.42,.32,.7,10),ge(11037002));G.position.set(q*(a/2-1.6),.35,2.2),t.add(G);const et=new g(new Xt(.55,10,8),ge(4156218));et.position.set(q*(a/2-1.6),1.05,2.2),t.add(et)})),[8,1,-6].forEach(q=>{[-1,1].forEach(G=>{const et=new g(new it(.07,.09,3.2,8),ge(3813414));et.position.set(G*(a/2-.9),1.6,q),t.add(et);const $=new g(new Xt(.16,10,8),ge(16767392,{emissive:16757575,emissiveIntensity:1.4}));$.position.set(G*(a/2-.9),3.3,q),t.add($);const rt=new Ye(16760954,5,11,2);rt.position.set(G*(a/2-.9),3.2,q),t.add(rt)})})}else if(e==="gallery"){for(let U=0;U<4;U++){const I=new g(new O(1.6,1.1,1.6),ge(15128248));I.position.set(-3.9+U*2.6,.55,-4.6),t.add(I);const B=new g(new O(1.2,1.2,1.2),ge(10475240,{transparent:!0,opacity:.35,roughness:.1}));B.position.set(-3.9+U*2.6,1.8,-4.6),t.add(B);const q=new g(new el(.32,0),ge(16767370,{emissive:6967840}));q.position.set(-3.9+U*2.6,1.8,-4.6),t.add(q)}[-1,1].forEach(U=>{const I=new g(new it(.5,.55,l,10),ge(15128248));I.position.set(U*(a/2-.8),l/2,2),t.add(I)})}else{const U=new g(new it(1.4,1.4,.15,16),ge(15128248));U.position.set(0,.9,-4.5),t.add(U);const I=new g(new it(.16,.16,.9,8),ge(7034176));I.position.set(0,.45,-4.5),t.add(I);const B=new g(new O(5,2.4,.5),ge(9136970));B.position.set(-5,1.2,-c/2+.5),t.add(B);const q=new g(new bi(2.4,20),ge(14048384));q.rotation.x=-Math.PI/2,q.position.set(0,.02,-2.5),t.add(q)}const M=new Zt;M.position.set(r?-2.7:0,0,r?-c/2+3.4:-c/2+1.7);const S=new g(new In(r?.9:1.2,r?.07:.09,8,24),ge(16767370,{emissive:16767370,emissiveIntensity:r?.5:1.2}));S.rotation.x=-Math.PI/2,S.position.y=.06,M.add(S);const T=new g(new bi(r?.55:.75,20),ge(16767370,{emissive:16757575,emissiveIntensity:r?.35:.9}));T.rotation.x=-Math.PI/2,T.position.y=.03,M.add(T);const N=new Ye(16763274,n?2.5:5,6,2);if(N.position.set(0,1.2,0),M.add(N),r){const U=new g(new it(.02,.02,2.2,6),ge(2761504));U.position.y=l-1.1,M.add(U);const I=new g(new Gn(.5,.42,12,1,!0),ge(9071162,{side:Oe}));I.position.y=l-2.3,M.add(I);const B=new g(new Xt(.15,10,8),ge(16769968,{emissive:16760944,emissiveIntensity:1.6}));B.position.y=l-2.45,M.add(B)}t.add(M);const L=new so(16770756,4864564,1.25);t.add(L);const P=new Ye(16763274,15,r?22:20,2);if(P.position.set(0,l-.6,r?6:1),t.add(P),!r){const U=new Ye(16765600,12,16,2);U.position.set(0,l-1.4,c/2-3.2),t.add(U)}const z=new Ye(11059455,40,20,2);z.position.set(0,3,-c/2+1.4),t.add(z);const V=new Ye(16752320,24,18,2);V.position.set(-5,2.6,-4),t.add(V);let _=0;const v=U=>{_+=U,T.scale.setScalar(1+Math.sin(_*2.2)*.08),S.scale.setScalar(1+Math.sin(_*3)*.04),N.intensity=11+Math.sin(_*2.2)*2.5};return{scene:t,bounds:d,hotspot:{x:M.position.x,z:M.position.z,r:2.6},door:{x:0,z:c/2-1.2,r:1.6},update:v}}const Fc=[{id:"lantern",name:"فانوس رمضان",color:4160511,kind:"lantern",street:{near:"mosque",side:1}},{id:"tea",name:"كوباية شاي",color:16726866,kind:"tea",street:{near:"cafe",side:-1}},{id:"fez",name:"طربوش",color:14229562,kind:"fez",street:{near:"cinema",side:1}},{id:"rug",name:"سجادة ملفوفة",color:9060336,kind:"rug",street:{near:"mall",side:-1}},{id:"ball",name:"كورة قدم",color:16053492,kind:"ball",street:{near:"uni",side:1}},{id:"cat",name:"تمثال قط",color:2279608,kind:"cat",place:"gem",depth:.55,side:1},{id:"scroll",name:"بردية",color:2080618,kind:"scroll",place:"pyramids",depth:.5,side:-1},{id:"clock",name:"ساعة منبّه",color:10149935,kind:"clock",place:"dorm",depth:.6,side:1},{id:"fan",name:"مروحة ورقية",color:16732058,kind:"fan",place:"park",depth:.55,side:-1},{id:"float",name:"كرة زجاج عائمة",color:3135208,kind:"float",place:"nile",depth:.5,side:1},{id:"drum",name:"طبل",color:13709270,kind:"drum",place:"party",depth:.45,side:-1},{id:"reel",name:"بكرة فيلم",color:14213098,kind:"reel",place:"cinema",depth:.62,side:1}],Ra=Fc.length;let Sc=null;function Xm(){if(Sc)return Sc;const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.32,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Sc=new je(i),Sc}function ps(i,t={}){return new Jt({color:i,emissive:i,emissiveIntensity:.42,roughness:.42,metalness:.08,flatShading:!0,...t})}function gS(i,t){const e=new Zt,n=ps(t),s=ps(new se(t).multiplyScalar(.62).getHex());if(i==="lantern"){const o=ps(1781611),r=ps(t,{transparent:!0,opacity:.62,depthWrite:!1}),a=new g(new it(.12,.14,.3,8),r);a.position.y=.2,e.add(a);const c=new g(new Xt(.055,8,6),ps(16771496));c.position.y=.2,c.material.emissiveIntensity=1.6,e.add(c);for(let f=0;f<8;f++){const x=f/8*Math.PI*2,w=new g(new O(.014,.3,.014),o);w.position.set(Math.sin(x)*.128,.2,Math.cos(x)*.128),e.add(w)}const l=new g(new Gn(.15,.1,8),o);l.position.y=.4,e.add(l);const d=new g(new Xt(.03,8,6),o);d.position.y=.47,e.add(d);const h=new g(new it(.16,.17,.04,8),o);h.position.y=.03,e.add(h);const u=new g(new In(.05,.012,6,12),o);u.position.y=.53,e.add(u)}else if(i==="tea"){const o=new g(new it(.085,.058,.16,14),n);o.position.y=.1,e.add(o);const r=new g(new it(.078,.078,.06,14),ps(8004624));r.position.y=.12,e.add(r);const a=new g(new it(.15,.15,.014,16),s);a.position.y=.007,e.add(a)}else if(i==="fez"){const o=new g(new it(.125,.15,.17,14),n);o.position.y=.085,e.add(o);const r=new g(new it(.125,.125,.012,14),s);r.position.y=.175,e.add(r);const a=new g(new it(.006,.006,.07,5),s);a.position.set(.02,.215,0),e.add(a);const c=new g(new Xt(.03,8,6),s);c.position.set(.02,.255,0),e.add(c)}else if(i==="rug"){const o=new g(new it(.11,.11,.5,14),n);o.rotation.z=Math.PI/2,o.position.y=.11,e.add(o),[-.25,.25].forEach(r=>{const a=new g(new it(.115,.115,.02,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.11,0),e.add(a)})}else if(i==="ball"){const o=new g(new Xt(.19,18,14),n);o.position.y=.19,e.add(o);const r=ps(2367272);[[0,1,0],[.9,.35,.3],[-.8,.3,-.5],[.2,-.9,.35],[-.3,.2,.95]].forEach(([c,l,d])=>{const h=new g(new el(.072,0),r),u=new k(c,l,d).normalize().multiplyScalar(.175);h.position.set(u.x,.19+u.y,u.z),e.add(h)})}else if(i==="cat"){const o=new g(new fi(.085,.14,4,10),n);o.position.y=.2,e.add(o);const r=new g(new Xt(.078,12,10),n);r.position.y=.36,e.add(r),[-1,1].forEach(l=>{const d=new g(new Gn(.032,.07,4),s);d.position.set(l*.045,.425,0),e.add(d)});const a=new g(new In(.07,.014,5,10,Math.PI*1.1),s);a.position.set(0,.13,-.07),a.rotation.set(Math.PI/2,0,.6),e.add(a);const c=new g(new O(.2,.05,.14),s);c.position.y=.025,e.add(c)}else if(i==="scroll"){const o=new g(new it(.05,.05,.4,14),n);o.rotation.z=Math.PI/2,o.position.y=.16,e.add(o),[-.2,.2].forEach(r=>{const a=new g(new it(.062,.062,.03,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.16,0),e.add(a)})}else if(i==="clock"){const o=new g(new it(.13,.13,.09,18),n);o.rotation.x=Math.PI/2,o.position.y=.18,e.add(o);const r=new g(new bi(.105,20),ps(16250086));r.position.set(0,.18,.048),e.add(r),[-1,1].forEach(a=>{const c=new g(new Xt(.042,10,8),s);c.position.set(a*.06,.3,0),e.add(c);const l=new g(new it(.012,.012,.05,6),s);l.position.set(a*.06,.03,.02),e.add(l)})}else if(i==="fan"){const o=new g(new it(.28,.28,.012,16,1,!1,-.5,1),n);o.rotation.x=Math.PI/2,o.position.y=.24,e.add(o);for(let r=0;r<5;r++){const a=new g(new O(.008,.27,.008),s),c=-.5+r/4*1;a.position.set(Math.sin(c)*.13,.11+Math.cos(c)*.13,0),a.rotation.z=-c,e.add(a)}}else if(i==="float"){const o=new g(new Xt(.17,18,14),n);o.position.y=.19,e.add(o);const r=new g(new In(.17,.013,6,18),s);r.position.y=.19,r.rotation.x=Math.PI/2,e.add(r)}else if(i==="drum"){const o=new g(new it(.16,.16,.2,16),n);o.position.y=.16,e.add(o);const r=new g(new it(.155,.155,.012,16),ps(16250086));r.position.y=.265,e.add(r);const a=new g(new In(.16,.014,6,20),s);a.position.y=.26,a.rotation.x=Math.PI/2,e.add(a)}else if(i==="reel"){[-.03,.03].forEach(r=>{const a=new g(new it(.19,.19,.016,20),n);a.rotation.x=Math.PI/2,a.position.set(0,.22,r),e.add(a)});const o=new g(new it(.05,.05,.08,12),s);o.rotation.x=Math.PI/2,o.position.y=.22,e.add(o);for(let r=0;r<3;r++){const a=new g(new O(.3,.03,.012),s);a.position.y=.22,a.rotation.z=r/3*Math.PI,e.add(a)}}return e}let Xs=null;function _S(i){try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;Xs=Xs||new t,Xs.state==="suspended"&&Xs.resume();const e=Xs.currentTime;[880,1320].forEach((n,s)=>{const o=Xs.createOscillator(),r=Xs.createGain();o.type="sine",o.frequency.value=n*(1+i%12*.015);const a=e+s*.07;r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.16,a+.02),r.gain.exponentialRampToValueAtTime(1e-4,a+.34),o.connect(r),r.connect(Xs.destination),o.start(a),o.stop(a+.36)})}catch{}}function xS({onPick:i,onAllFound:t}={}){const e=new Set,n=[],s=[];let o=0,r=!1;function a(w,p,m,M,S){const T=new Zt;T.position.set(p,m,M);const N=gS(w.kind,w.color);N.scale.setScalar(.75),T.add(N);const L=[];N.traverse(V=>{V.isMesh&&V.material&&V.material.emissiveIntensity!==void 0&&L.push(V.material)});const P=new gm(new Ch({map:Xm(),color:w.color,transparent:!0,blending:vr,depthWrite:!1,opacity:.32}));P.scale.setScalar(.8),P.position.y=.18,T.add(P),S.add(T);const z={def:w,group:T,glow:P,mats:L,baseY:m,phase:Math.random()*6.28,scene:S};return n.push(z),z}function c(w){w.scene.remove(w.group),w.group.traverse(m=>{m.isMesh&&m.geometry.dispose()});const p=n.indexOf(w);p>=0&&n.splice(p,1)}function l(w,p,m){const M=[];for(let S=0;S<14;S++){const T=new gm(new Ch({map:Xm(),color:m,transparent:!0,blending:vr,depthWrite:!1,opacity:1})),N=Math.random()*Math.PI*2,L=.6+Math.random()*1.4;T.position.copy(p),T.scale.setScalar(.14+Math.random()*.1),T.userData.v=new k(Math.cos(N)*(.6+Math.random()),L,Math.sin(N)*(.6+Math.random())),w.add(T),M.push(T)}s.push({sprites:M,life:0})}function d(w){const p=w.group.position.clone();p.y+=.25;const m=w.scene,M=w.def.color;c(w),l(m,p,M),_S(e.size),e.has(w.def.id)||e.add(w.def.id),i&&i(w.def,e.size),e.size>=Ra&&!r&&(r=!0,t&&t())}function h(w,p){Fc.filter(m=>m.street).forEach(m=>{if(e.has(m.id))return;const M=p.places.get(m.street.near);if(!M)return;const S=M.entrance.x-M.center.x,T=M.entrance.z-M.center.z,N=Math.hypot(S,T)||1,L=S/N,P=T/N,z=M.entrance.x+L*2.6-P*m.street.side*3.4,V=M.entrance.z+P*2.6+L*m.street.side*3.4,_=(p.heightAt(z,V)||0)+.78;a(m,z,_,V,w)})}function u(w,p){Fc.filter(m=>m.place===w).forEach(m=>{if(e.has(m.id)||n.some(N=>N.def.id===m.id))return;const M=p.bounds,S=m.side*Math.max(1.2,M.maxX-1.9),T=M.minZ+m.depth*(M.maxZ-M.minZ);a(m,S,.78,T,p.scene)})}function f(w,p,m){o+=w;for(let M=n.length-1;M>=0;M--){const S=n[M];if(!(S.scene===m))continue;S.group.position.y=S.baseY+Math.sin(o*1.7+S.phase)*.07,S.group.rotation.y+=w*.9;const N=.55+.45*Math.sin(o*2.4+S.phase);S.glow.scale.setScalar(.72+N*.3),S.glow.material.opacity=.22+N*.22;for(const z of S.mats)z.emissiveIntensity=.34+N*.42;const L=S.group.position.x-p.x,P=S.group.position.z-p.z;L*L+P*P<1.15*1.15&&d(S)}for(let M=s.length-1;M>=0;M--){const S=s[M];S.life+=w;const T=S.life/.85;for(const N of S.sprites)N.position.addScaledVector(N.userData.v,w),N.userData.v.y-=w*2.2,N.material.opacity=Math.max(0,1-T);if(T>=1){for(const N of S.sprites)N.parent&&N.parent.remove(N),N.material.dispose();s.splice(M,1)}}}function x(w){e.clear(),(w||[]).forEach(p=>e.add(p));for(let p=n.length-1;p>=0;p--)e.has(n[p].def.id)&&c(n[p]);r=e.size>=Ra}return{addStreet:h,addInterior:u,update:f,setFound:x,get found(){return e},get count(){return e.size},get items(){return Fc},live:n}}function vS(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#2c5a72"),e.addColorStop(.5,"#356c85"),e.addColorStop(1,"#2a5468"),t.fillStyle=e,t.fillRect(0,0,256,256);for(let s=0;s<90;s++){const o=Math.random()*256,r=20+Math.random()*90,a=Math.random()*256;t.fillStyle=`rgba(255, 214, 160, ${.03+Math.random()*.09})`,t.fillRect(a,o,r,1.5+Math.random()*1.5)}const n=new je(i);return n.colorSpace=xe,n.wrapS=n.wrapT=Ge,n.repeat.set(18,18),n}function wS(){const i=new Zt,t=new Jt({color:7031342,roughness:.85}),e=new Jt({color:14272676,roughness:.8}),n=new Jt({color:15918797,roughness:.95,side:Oe,emissive:16767392,emissiveIntensity:.12}),s=new g(new O(2.2,.62,5.4),t);s.position.y=.2,i.add(s),[-1,1].forEach(f=>{const x=new g(new Gn(1.05,1.6,8,1,!1,0,Math.PI),t);x.rotation.x=-Math.PI/2,x.rotation.y=Math.PI/2,x.position.set(0,.2,f*3.4),i.add(x)});const o=new g(new O(1.9,.08,5),e);o.position.y=.52,i.add(o),[-1,1].forEach(f=>{const x=new g(new O(.1,.16,5.2),e);x.position.set(f*1.1,.6,0),i.add(x)});const r=new g(new it(.06,.08,6.4,8),t);r.position.set(0,3.6,-.6),i.add(r);const a=new g(new it(.045,.045,4.6,6),t);a.position.set(0,5.2,-.9),a.rotation.z=.42,a.rotation.x=-.12,i.add(a);const c=new g(new Ln,n),l=new Ln;l.setAttribute("position",new $e([0,6,-1.1,0,1.3,-1.6,-2,2.4,-1],3)),l.setIndex([0,1,2]),l.computeVertexNormals(),c.geometry=l,i.add(c);const d=new g(new Xt(.14,10,8),new Jt({color:16769968,emissive:16757575,emissiveIntensity:1.4}));d.position.set(0,1.5,-3),i.add(d);const h=new g(new it(.04,.04,.9,6),t);h.position.set(0,1,-3),i.add(h);const u=new Ye(16763274,8,9,2);return u.position.set(0,1.6,-3),i.add(u),i}function yS({scene:i,dockX:t,groundHeight:e=0}){const n=new g(new Te(300,340),new Jt({map:vS(),roughness:.35,metalness:.25,color:10405592}));n.rotation.x=-Math.PI/2,n.position.set(t+140,e-.35,0),i.add(n);const s=new Jt({color:12428926,roughness:1}),o=new g(new O(4,1.1,60),s);o.position.set(t-2,e-.2,0),i.add(o);const r=new Jt({color:8018490,roughness:.95}),a=new g(new O(14,.25,3.2),r);a.position.set(t+5,e+.35,0),i.add(a);for(let w=0;w<4;w++)[-1,1].forEach(p=>{const m=new g(new it(.13,.13,1.6,7),r);m.position.set(t+1.5+w*4,e+.1,p*1.5),i.add(m)});const c=wS();c.visible=!1,i.add(c);const l=new D1([new k(t+8,0,0),new k(t+26,0,6),new k(t+48,0,-18),new k(t+40,0,-52),new k(t+10,0,-46),new k(t+2,0,-8),new k(t+8,0,0)]);let d=0,h=!1;const u=42,f=new k,x=new k;return{get active(){return h},get dock(){return{x:t+5,z:0}},start(){h=!0,d=0,c.visible=!0,c.position.copy(l.getPoint(0)),c.position.y=e-.18},stop(){h=!1,c.visible=!1},update(w,p,m){if(!h)return null;d=Math.min(1,d+w/u),l.getPoint(d,f),l.getPoint(Math.min(1,d+.002),x),c.position.set(f.x,e-.18+Math.sin(performance.now()/900)*.04,f.z);const M=Math.atan2(x.x-f.x,x.z-f.z);c.rotation.y=M,c.rotation.z=Math.sin(performance.now()/1400)*.012;const S=new k(Math.sin(M),0,Math.cos(M)),T=c.position.y+.56;return p.position.set(f.x+S.x*.6,T,f.z+S.z*.6),p.rotation.y=M,m&&(m.position.set(f.x-S.x*1.1+S.z*.5,T,f.z-S.z*1.1-S.x*.5),m.rotation.y=M),d>=1?(h=!1,c.visible=!1,{done:!0}):{done:!1,progress:d}}}}await document.fonts.load("700 64px Tajawal").catch(()=>{});const en=i=>document.getElementById(i),G1="emyworld3d.save.v1",xs=i=>Number(i).toLocaleString("ar-EG",{useGrouping:!1}),fe={coins:0,love:0,stopsDone:0,visited:[],found:[],inside:null,introSeen:!1};let ga=!1;const Ar=en("game"),ns=new Oy({canvas:Ar,antialias:!0,powerPreference:"high-performance"});ns.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));ns.setSize(window.innerWidth,window.innerHeight);ns.outputColorSpace=xe;ns.toneMapping=e1;ns.toneMappingExposure=1.12;ns.shadowMap.enabled=!0;ns.shadowMap.type=Qm;const Qn=new jn(58,window.innerWidth/window.innerHeight,.1,500),Qe=new io;Qe.background=new se(16238224);Qe.fog=new Qi(16238224,110,420);const Ma=new k(-.62,.3,-.72).normalize(),W1=new g(new Xt(320,32,20),new ji({side:ti,depthWrite:!1,uniforms:{top:{value:new se(3878758)},mid:{value:new se(13197662)},low:{value:new se(16758906)},bot:{value:new se(16769200)},sunDir:{value:Ma}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      }`}));Qe.add(W1);const $c=new g(new bi(7,32),new ve({color:16774351,transparent:!0,opacity:.95,fog:!1,depthWrite:!1})),Zc=new g(new bi(15,32),new ve({color:16756838,transparent:!0,opacity:.16,fog:!1,depthWrite:!1,blending:vr}));$c.renderOrder=-2;Zc.renderOrder=-3;Qe.add(Zc);Qe.add($c);const MS=new so(16769725,11044703,1.75);Qe.add(MS);const Wn=new Da(16761466,2.4);Wn.position.copy(Ma).multiplyScalar(90);Wn.castShadow=!0;Wn.shadow.mapSize.set(1024,1024);Wn.shadow.camera.left=-42;Wn.shadow.camera.right=42;Wn.shadow.camera.top=42;Wn.shadow.camera.bottom=-42;Wn.shadow.camera.near=1;Wn.shadow.camera.far=220;Wn.shadow.bias=-8e-4;Wn.shadow.normalBias=.04;Qe.add(Wn);Qe.add(Wn.target);const X1=new Da(10467040,.5);X1.position.set(30,18,40);Qe.add(X1);const q1=new Da(16760970,.95);q1.position.set(34,26,88);Qe.add(q1);const Ih=new Zt,SS=new ve({color:8215122,fog:!0}),qm=new ve({color:6702399,fog:!0});for(let i=0;i<120;i++){const t=i/120*Math.PI*2+.11;if(Math.abs(Math.sin(t))<.2)continue;const e=260+i*29%9*18,n=8+i*37%22,s=9+i*13%16,o=new g(new O(s,n,s),i%3===0?qm:SS);if(o.position.set(Math.cos(t)*e,n/2-1.5,Math.sin(t)*e),o.rotation.y=-t,Ih.add(o),i%7===0){const r=new g(new it(.9,1.5,n+14,8),qm);r.position.set(Math.cos(t)*e+6,(n+14)/2-1.5,Math.sin(t)*e),Ih.add(r)}}Qe.add(Ih);const an=YM(Qe),No=xS({onPick:(i,t)=>{fe.found.push(i.id),eo(),mi(),Ms(`وجدت ${i.name} — ${xs(t)} من ${xs(Ra)}`,3e3)},onAllFound:()=>{fe.unlockedRide=!0,mi(),Ms("لقيت التلاتة عشر كلهم! الفلوكة بقت مستنياك عند المرسى",5200)}});function iu(i,{cast:t=!0}={}){i.traverse(e=>{if(!e.isMesh||e.name==="ground")return;(Array.isArray(e.material)?e.material:[e.material]).some(s=>s&&s.isMeshStandardMaterial)&&(e.castShadow=t,e.receiveShadow=!0)})}iu(Qe);await Promise.race([an.ready,new Promise(i=>setTimeout(i,5e3))]);No.addStreet(Qe,an);let Lh=-1/0;an.places.forEach(i=>{Lh=Math.max(Lh,i.center.x)});const Ca=yS({scene:Qe,dockX:Lh+18}),zt=V1({height:1.49,girl:!1,skin:15318679,hair:4861984,top:8366296,lower:4082795,shoe:6243376}),me=V1({height:1.42,girl:!0,skin:15977124,hair:5978662,top:15312814,lower:15312814,shoe:8014386,bag:9133628,hairLength:.15});Qe.add(zt.root);Qe.add(me.root);iu(zt.root);iu(me.root);const Kc=Math.PI/2,$i=new k(-20,.06,0);zt.root.position.copy($i);zt.root.rotation.y=Kc;me.root.position.set($i.x+1.2,.12,$i.z+1.6);const Ro=new Zt,ol=new g(new In(1.6,.1,8,30),new ve({color:16767370,transparent:!0,opacity:.95}));ol.rotation.x=-Math.PI/2;ol.position.y=.16;const su=new g(new it(.8,.8,8,14,1,!0),new ve({color:16767370,transparent:!0,opacity:.14,side:Oe,depthWrite:!1}));su.position.y=4;Ro.add(ol,su);Qe.add(Ro);const be={yaw:Kc+Math.PI,pitch:.33,dist:10.5},fn=new k($i.x,1.2,$i.z);let Y1=-10,_r="third";const Di=new URLSearchParams(location.search);if(Di.has("px")){const i=parseFloat(Di.get("px")),t=parseFloat(Di.get("pz")),e=an.heightAt(i,t);zt.root.position.set(i,e,t),me.root.position.set(i+1.3,e,t+1.7),be.yaw=parseFloat(Di.get("yaw")||"0"),be.pitch=parseFloat(Di.get("pitch")||"0.33"),be.dist=parseFloat(Di.get("dist")||"10.5"),fn.set(i,1.2,t),Di.has("pyaw")&&(zt.root.rotation.y=parseFloat(Di.get("pyaw")))}const Ym=Di.has("pyaw")?parseFloat(Di.get("pyaw")):null;function zd(i){for(const t of an.colliders)if(i.x>t.minX-.4&&i.x<t.maxX+.4&&i.z>t.minZ-.4&&i.z<t.maxZ+.4)return!0;return!1}const bc={x:-14.45,z:-28.2},bS={living:{pos:[.2,1.55,1.9],target:[0,1.05,-6.2]},living_back:{pos:[5,1.55,-2.4],target:[-2,1.1,-6.6]},bedroom:{pos:[1.6,1.5,-10.7],target:[-5.2,1,-11.3]},bedroom_back:{pos:[-6.6,1.6,-12.6],target:[1.2,1.1,-9.8]},kitchen:{pos:[1.9,1.55,-7.9],target:[7.4,.95,-10.9]},kitchen_back:{pos:[6.2,1.55,-13.3],target:[2.2,1,-8.2]},bathroom:{pos:[-.9,1.6,-7.2],target:[-1.4,1.05,-9.6]},bathroom_in:{pos:[.3,1.6,-9.4],target:[-2.3,1.05,-7.4]},hall:{pos:[-3.6,1.6,6.5],target:[-7.4,1.35,4.7]},hall_back:{pos:[-5,1.6,4.2],target:[-3.3,1.5,7.9]},stairs:{pos:[1.2,1.7,-1],target:[6.8,3,-6]},emy_room:{pos:[6.9,5.5,-7.7],target:[6.2,5,-13.3]},emy_room_back:{pos:[4.5,5.5,-9],target:[1.4,5,-13.6]},emy_room_ward:{pos:[7.4,5.5,-11.2],target:[1.2,5,-7.4]},terrace:{pos:[0,5.4,-7.6],target:[-6,5,-11]},terrace_back:{pos:[-7.4,6.4,-7.7],target:[-2.8,5.1,-13.2]}};window.__views=Object.fromEntries(Object.entries(bS).map(([i,t])=>[i,{pos:[t.pos[0]+bc.x,t.pos[1],t.pos[2]+bc.z],target:[t.target[0]+bc.x,t.target[1],t.target[2]+bc.z]}]));window.__setView=i=>{const t=window.__views[i];return t?(window.__freeCam=t,i):"no view named "+i+"; have "+Object.keys(window.__views).join(",")};window.__clearView=()=>(window.__freeCam=null,"follow");function ES(i){if(window.__freeCam){const r=window.__freeCam;Qn.position.set(r.pos[0],r.pos[1],r.pos[2]),Qn.lookAt(r.target[0],r.target[1],r.target[2]),zt.root.visible=!1,me.root.visible=!1;return}if(_r==="first"){const r=zt.root.position.clone();r.y+=1.62;const a=new k(Math.sin(zt.root.rotation.y),0,Math.cos(zt.root.rotation.y));r.addScaledVector(a,.14),Qn.position.copy(r);const c=new k(-Math.sin(be.yaw)*Math.cos(be.pitch),-Math.sin(be.pitch),-Math.cos(be.yaw)*Math.cos(be.pitch));Qn.lookAt(r.clone().add(c)),zt.root.visible=!1;return}zt.root.visible=!0;const t=(an.interiors||[]).find(r=>fn.x>r.minX&&fn.x<r.maxX&&fn.z>r.minZ&&fn.z<r.maxZ),e=t?Math.min(be.dist,4.4):be.dist,n=new k(Math.sin(be.yaw)*Math.cos(be.pitch),Math.sin(be.pitch),Math.cos(be.yaw)*Math.cos(be.pitch)).multiplyScalar(e);let s=fn.clone().add(n);if(Po==="street"){const r=n.clone().normalize();let a=null;for(let c=.22;c<=1.0001;c+=.04){const l=fn.clone().add(r.clone().multiplyScalar(e*c));if(zd(l))break;a=l}a?s=a:(s=fn.clone().add(r.clone().multiplyScalar(e*.22)),s.y=fn.y+.9)}if(s.y=Math.max(s.y,1),t&&(s.x=_s.clamp(s.x,t.minX+.45,t.maxX-.45),s.z=_s.clamp(s.z,t.minZ+.45,t.maxZ-.45),s.y=Math.min(s.y,t.ceilY-.3)),Po==="interior"&&Bi){const r=Bi.bounds,a=_s.clamp(s.x,r.minX+.4,r.maxX-.4),c=_s.clamp(s.z,r.minZ+.4,r.maxZ-.4),l=Math.hypot(s.x-a,s.z-c);s.x=a,s.z=c,s.y=Math.min(s.y+l*.45,3.9)}if(zd(s)){const r=s.clone().sub(fn),a=r.length();if(a>.001){r.divideScalar(a);for(let c=a;c>.5;c-=.15){const l=fn.clone().add(r.clone().multiplyScalar(c));if(!zd(l)){s=l;break}}}}const o=1-Math.pow(.0015,i);Qn.position.lerp(s,o),Qn.lookAt(fn)}const ws={x:0,y:0,active:!1},Ui=new Set,xr=en("joyBase"),TS=en("joyKnob");let Jc=null,Dh={x:0,y:0};const pa=46;function $1(i,t){TS.style.transform=`translate(${i}px, ${t}px)`}xr.addEventListener("pointerdown",i=>{Jc=i.pointerId;const t=xr.getBoundingClientRect();Dh={x:t.left+t.width/2,y:t.top+t.height/2},xr.setPointerCapture(i.pointerId),K1(i),i.preventDefault()});xr.addEventListener("pointermove",i=>{i.pointerId===Jc&&K1(i)});function Z1(i){i.pointerId===Jc&&(Jc=null,ws.x=0,ws.y=0,ws.active=!1,$1(0,0))}xr.addEventListener("pointerup",Z1);xr.addEventListener("pointercancel",Z1);function K1(i){let t=i.clientX-Dh.x,e=i.clientY-Dh.y;const n=Math.hypot(t,e);n>pa&&(t=t/n*pa,e=e/n*pa),$1(t,e),ws.x=t/pa,ws.y=-e/pa,ws.active=!0}let Pa=null,Oc={x:0,y:0};Ar.addEventListener("pointerdown",i=>{Pa=i.pointerId,Oc={x:i.clientX,y:i.clientY},Ar.setPointerCapture(i.pointerId)});Ar.addEventListener("pointermove",i=>{if(i.pointerId!==Pa)return;const t=i.clientX-Oc.x,e=i.clientY-Oc.y;Oc={x:i.clientX,y:i.clientY},be.yaw-=t*.006,be.pitch=_s.clamp(be.pitch+e*.004,.08,1),Y1=performance.now()/1e3});Ar.addEventListener("pointerup",i=>{i.pointerId===Pa&&(Pa=null)});Ar.addEventListener("pointercancel",()=>{Pa=null});window.addEventListener("keydown",i=>Ui.add(i.key.toLowerCase()));window.addEventListener("keyup",i=>Ui.delete(i.key.toLowerCase()));function AS(i,t,e){for(const n of e){const s=n.minX-t,o=n.maxX+t,r=n.minZ-t,a=n.maxZ+t;if(i.x>s&&i.x<o&&i.z>r&&i.z<a){const c=i.x-s,l=o-i.x,d=i.z-r,h=a-i.z,u=Math.min(c,l,d,h);u===c?i.x=s:u===l?i.x=o:u===d?i.z=r:i.z=a}}}let $m=null;function Ms(i,t=3600){const e=en("toast");e.textContent=i,e.classList.remove("hidden"),clearTimeout($m),$m=setTimeout(()=>e.classList.add("hidden"),t)}function eo(){en("coins").textContent=xs(fe.coins),en("stops").textContent=`محطة ${xs(fe.stopsDone)} / ١٣`;const i=fe.love>=15?3:fe.love>=10?2:fe.love>=5?1:0;en("love").textContent=`القرب: ${Yi.loveTiers[i]}`,en("found").textContent=`${xs(fe.found.length)} / ${xs(Ra)}`}function js(i,t){const e=en("actionBtn");if(!i){e.classList.add("hidden"),e.onclick=null;return}e.textContent=i,e.classList.remove("hidden"),e.onclick=t}function mi(){if(ga)try{localStorage.setItem(G1,JSON.stringify({v:1,coins:fe.coins,love:fe.love,stopsDone:fe.stopsDone,visited:fe.visited,found:fe.found,x:zt.root.position.x,z:zt.root.position.z,inside:fe.inside,cam:_r,introSeen:fe.introSeen,savedAt:Date.now()}))}catch{}}function RS(){try{const i=localStorage.getItem(G1);if(!i)return null;const t=JSON.parse(i);return!t||t.v!==1?null:t}catch{return null}}function CS(i){fe.coins=i.coins||0,fe.love=i.love||0,fe.stopsDone=i.stopsDone||0,fe.visited=Array.isArray(i.visited)?i.visited.slice():[],fe.found=Array.isArray(i.found)?i.found.slice():[],No.setFound(fe.found),fe.introSeen=!!i.introSeen,i.cam&&j1(i.cam,!0),typeof i.x=="number"&&typeof i.z=="number"&&(zt.root.position.set(i.x,an.heightAt(i.x,i.z),i.z),me.root.position.set(i.x+1.2,an.heightAt(i.x+1.2,i.z+1.4),i.z+1.4),fn.set(i.x,1.2,i.z)),eo(),i.inside&&eu(i.inside)&&ru(i.inside,!0)}function PS(){fe.coins=0,fe.love=0,fe.stopsDone=0,fe.visited=[],fe.found=[],No.setFound([]),zt.root.position.copy($i),me.root.position.set($i.x+1.2,.12,$i.z+1.6),fn.set($i.x,1.2,$i.z),zt.root.rotation.y=Kc,be.yaw=Kc+Math.PI,eo()}function Zm({title:i,lines:t=[],buttons:e=[]}){en("ovTitle").textContent=i;const n=en("ovLines");n.innerHTML="",t.forEach(o=>{const r=document.createElement("p");r.className="line",r.textContent=o,n.appendChild(r)});const s=en("ovButtons");s.innerHTML="",e.forEach(o=>{const r=document.createElement("button");r.className=o.cls||"primary",r.textContent=o.label,r.onclick=o.onClick,s.appendChild(r)}),en("overlay").classList.remove("hidden")}function Ec(){en("overlay").classList.add("hidden")}function IS(){const i=en("placesList");i.innerHTML="";let t=null,e=null;if(fe.inside)t=fe.inside,e="in";else{let s=1/0;Js.forEach(o=>{const r=an.places.get(o.id);if(!r)return;const a=Math.hypot(r.entrance.x-zt.root.position.x,r.entrance.z-zt.root.position.z);a<s&&(s=a,t=o.id)}),e=s<3?"in":"near"}let n=null;if(Js.forEach(s=>{const o=s.id===t,r=document.createElement("button");r.className="place-item"+(fe.visited.includes(s.id)?" done":"")+(o?e==="in"?" here":" near":""),o&&(n=r);const a=document.createElement("span");if(a.textContent=s.name,o){const l=document.createElement("span");l.className="hereTag",l.textContent=e==="in"?"إنت هنا":"أقرب مكان ليك",a.appendChild(l)}const c=document.createElement("span");c.className="num",c.textContent=s.tour?xs(s.tour):"•",r.appendChild(a),r.appendChild(c),r.onclick=()=>{en("placesPanel").classList.add("hidden"),fe.inside&&rl(!0);const l=an.places.get(s.id);zt.root.position.set(l.entrance.x,an.heightAt(l.entrance.x,l.entrance.z),l.entrance.z),me.root.position.set(l.entrance.x+1.5,.12,l.entrance.z+1.6),fn.set(l.entrance.x,1.2,l.entrance.z),ou(l,l.entrance.x,l.entrance.z),Ms(s.blurb,5200),mi()},i.appendChild(r)}),n){const s=i.getBoundingClientRect(),o=n.getBoundingClientRect();(o.top<s.top||o.bottom>s.bottom)&&(i.scrollTop+=o.top-s.top-i.clientHeight/2+o.height/2)}}en("placesBtn").onclick=()=>{en("placesPanel").classList.remove("hidden"),IS()};en("closePlaces").onclick=()=>en("placesPanel").classList.add("hidden");const kd=new Map;let Bi=null,Po="street";function ou(i,t,e){const n=i.center.x-t,s=i.center.z-e;!n&&!s||(zt.root.rotation.y=Math.atan2(n,s),be.yaw=Math.atan2(-n,-s))}function ru(i,t=!1){const e=eu(i);if(!e)return;if(!kd.has(i)){const s=mS(e);No.addInterior(i,s),kd.set(i,s)}const n=kd.get(i);Bi=n,Po="interior",fe.inside=i,Qe.remove(zt.root),Qe.remove(me.root),Qe.remove(Ro),n.scene.add(zt.root),n.scene.add(me.root),zt.root.position.set(0,0,1.6),zt.root.rotation.y=Math.PI,me.root.position.set(1.7,0,2.7),fn.set(0,1.6,1.6),be.dist=n.camDist||11,be.yaw=0,be.pitch=.33,en("exitBtn").classList.remove("hidden"),js(null),t||Ms(e.blurb,4200),mi()}function rl(i=!1){const t=fe.inside;if(!t)return;const e=an.places.get(t);Bi.scene.remove(zt.root),Bi.scene.remove(me.root),Qe.add(zt.root),Qe.add(me.root),Qe.add(Ro),zt.root.position.set(e.entrance.x,an.heightAt(e.entrance.x,e.entrance.z),e.entrance.z+2.2),me.root.position.set(e.entrance.x+1.5,.12,e.entrance.z+2.4),fn.set(e.entrance.x,1.2,e.entrance.z),ou(e,e.entrance.x,e.entrance.z+2.2),be.dist=11,Po="street",fe.inside=null,Bi=null,en("exitBtn").classList.add("hidden"),js(null),i||mi()}en("exitBtn").onclick=()=>rl(!1);function J1(){Ca.active||(Po==="interior"&&rl(!0),Ca.start(),be.yaw=-Math.PI/2,be.pitch=.26,be.dist=9.5,Ms("الفلوكة بقت ليك — اتفرج على البلد من المية",4600))}function LS(){const i=an.places.get("nile");i&&(zt.root.position.set(i.entrance.x,an.heightAt(i.entrance.x,i.entrance.z),i.entrance.z+2.2),me.root.position.set(i.entrance.x+1.5,.12,i.entrance.z+2.4),fn.set(i.entrance.x,1.2,i.entrance.z),ou(i,i.entrance.x,i.entrance.z+2.2),be.dist=11,Ms("وصلنا المرسى تاني",3600),mi())}function j1(i,t){_r=i==="first"?"first":"third",zt.root.visible=_r==="third",en("camBtn").textContent=_r==="third"?"أول شخص":"خلف الشخص",t||mi()}en("camBtn").onclick=()=>j1(_r==="third"?"first":"third",!1);function DS(){return AM.find(i=>!fe.visited.includes(i.id))||null}function US(i){if(fe.visited.includes(i.id))return;fe.visited.push(i.id),fe.stopsDone=fe.visited.length,fe.coins+=5,eo();const t=13-fe.stopsDone;Ms(`محطة ${xs(i.tour)}: ${i.name} — ٥ عملات${t>0?` · فاضل ${xs(t)}`:" · خلصت الجولة!"}`,4200),mi()}const Ys=new k;let Km=0,Tc=0,Hd=0;function Q1(){let i=ws.x,t=ws.y,e=Math.hypot(i,t);return e<.12&&(i=(Ui.has("d")||Ui.has("arrowright")?1:0)-(Ui.has("a")||Ui.has("arrowleft")?1:0),t=(Ui.has("w")||Ui.has("arrowup")?1:0)-(Ui.has("s")||Ui.has("arrowdown")?1:0),e=Math.hypot(i,t)),{ix:i,iy:t,mag:e}}function Sa(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}function Bc(i,t,e,n,s,o){i.root.position.x+=t.x*e*n,i.root.position.z+=t.z*e*n,AS(i.root.position,.34,s),i.root.position.y=o(i.root.position.x,i.root.position.z);const r=Math.atan2(t.x,t.z);i.root.rotation.y=Sa(i.root.rotation.y,r,Math.min(1,n*12))}function NS(i){const{ix:t,iy:e,mag:n}=Q1(),s=n>.12;let o=!1;if(s){const l=t/n,d=e/n,h=new k(-Math.sin(be.yaw),0,-Math.cos(be.yaw)),u=new k(Math.cos(be.yaw),0,-Math.sin(be.yaw));Ys.copy(h).multiplyScalar(d).add(u.clone().multiplyScalar(l)).normalize(),o=n>.86||Ui.has("shift");const f=o?5.2:2.3;Bc(zt,Ys,f,i,an.colliders,an.heightAt),zt.play(o?"run":"walk"),zt.mixer.timeScale=_s.clamp(f/(o?3.23:1.6),.7,1.9),Hd+=f*i,performance.now()/1e3-Y1>1.1&&(be.yaw=Sa(be.yaw,zt.root.rotation.y+Math.PI,Math.min(1,i*1.4)));const x=new k(-Ys.x,0,-Ys.z).multiplyScalar(.35),w=new k(Ys.z,0,-Ys.x).multiplyScalar(.5),p=zt.root.position.clone().add(x).add(w),m=p.clone().sub(me.root.position);m.y=0;const M=m.length();if(M>14)me.root.position.set(p.x,zt.root.position.y,p.z),me.play("idle");else if(M>.35){const S=m.normalize(),T=Math.min(f*1.15,6.2);Bc(me,S,T,i,an.colliders,an.heightAt),me.play(o?"run":"walk"),me.mixer.timeScale=me.current==="run"?1.05:.95+Math.min(n,1)*.35}else me.play("idle"),me.root.rotation.y=Sa(me.root.rotation.y,zt.root.rotation.y,Math.min(1,i*4));Tc+=i,Tc>17&&(Tc=0,Ms(Yi.emyLines[Km%Yi.emyLines.length],4200),Km+=1)}else{zt.play("idle");const l=new k(Math.sin(zt.root.rotation.y),0,Math.cos(zt.root.rotation.y)),d=zt.root.position.clone().add(l.clone().multiplyScalar(-.35)).add(new k(l.z,0,-l.x).multiplyScalar(.5)),h=d.clone().sub(me.root.position);h.y=0;const u=h.length();if(u>8)me.root.position.set(d.x,zt.root.position.y,d.z),me.root.rotation.y=zt.root.rotation.y,me.play("idle");else if(u>.26){const f=h.normalize();Bc(me,f,1.9,i,an.colliders,an.heightAt),me.play("walk"),me.mixer.timeScale=1.15}else me.play("idle"),me.root.rotation.y=Sa(me.root.rotation.y,zt.root.rotation.y,Math.min(1,i*4));Tc=0}fn.lerp(new k(zt.root.position.x,zt.root.position.y+1.25,zt.root.position.z),Math.min(1,i*8));const r=DS();if(r){const l=an.places.get(r.id);Ro.position.set(l.entrance.x,.12,l.entrance.z);const d=1+Math.sin(Hd*1.6)*.06;ol.scale.setScalar(d),su.material.opacity=.1+Math.sin(Hd*1.6)*.03,Ro.visible=!0}else Ro.visible=!1;let a=null,c=1e9;for(const l of Js){const d=an.places.get(l.id),h=Math.hypot(d.entrance.x-zt.root.position.x,d.entrance.z-zt.root.position.z);h<12&&h<c&&(c=h,a={place:l,spot:d})}a?(c<9&&US(a.place),a.place.id==="villa"?js(null):js(a.place.enterLabel,()=>ru(a.place.id))):js(null),No.update(i,zt.root.position,Qe),an.update(i)}function FS(i){const{ix:t,iy:e,mag:n}=Q1();if(n>.12){const c=t/n,l=e/n,d=new k(-Math.sin(be.yaw),0,-Math.cos(be.yaw)),h=new k(Math.cos(be.yaw),0,-Math.sin(be.yaw));Ys.copy(d).multiplyScalar(l).add(h.clone().multiplyScalar(c)).normalize();const u=2.4,f=zt.root.position.clone();Bc(zt,Ys,u,i,[],()=>0);const x=Bi.bounds;zt.root.position.x=_s.clamp(zt.root.position.x,x.minX,x.maxX),zt.root.position.z=_s.clamp(zt.root.position.z,x.minZ,x.maxZ-1.6),zt.play("walk"),zt.mixer.timeScale=_s.clamp(u/1.6,.7,1.9);const w=f.clone().sub(me.root.position);if(w.y=0,w.length()>.5){const p=w.normalize();me.root.position.addScaledVector(p,Math.min(u*1.1,4)*i),me.root.rotation.y=Sa(me.root.rotation.y,Math.atan2(p.x,p.z),Math.min(1,i*10)),me.play("walk")}else me.play("idle")}else zt.play("idle"),me.play("idle");fn.lerp(new k(zt.root.position.x,zt.root.position.y+1.15,zt.root.position.z),Math.min(1,i*8));const o=Bi.hotspot,r=Math.hypot(zt.root.position.x-o.x,zt.root.position.z-o.z),a=eu(fe.inside);r<o.r+.8?fe.inside==="nile"&&fe.found.length>=Ra?js("اركب الفلوكة",()=>J1()):js(a.hotspotLabel,()=>{fe.coins+=2,fe.love+=1,eo(),Ms(`${a.hotspotLabel} — +٢ عملة`,3200),mi()}):js(Yi.exit,()=>rl(!1)),No.update(i,zt.root.position,Bi.scene),Bi.update(i)}const OS=new fM;let Jm=!1;function tg(){const i=Math.min(OS.getDelta(),.05);if(Ca.active){const e=Ca.update(i,zt.root,me.root);fn.lerp(new k(zt.root.position.x,zt.root.position.y+1.15,zt.root.position.z),Math.min(1,i*8)),zt.play("idle"),me.play("idle"),e&&e.done&&LS()}else Po==="street"?NS(i):FS(i);Ym!==null&&(zt.root.rotation.y=Ym),ES(i),zt.mixer.update(i),me.mixer.update(i);const t=zt.root.position;Wn.position.copy(t).addScaledVector(Ma,90),Wn.target.position.copy(t),Wn.target.updateMatrixWorld(),W1.position.copy(Qn.position),Zc.position.copy(Qn.position).addScaledVector(Ma,300),$c.position.copy(Qn.position).addScaledVector(Ma,300),Zc.lookAt(Qn.position),$c.lookAt(Qn.position),ns.render(Po==="street"?Qe:Bi.scene,Qn),Jm||(Jm=!0,en("loading").classList.add("hidden"),BS()),requestAnimationFrame(tg)}function BS(){if(Di.has("px")){Ec(),fe.introSeen=!0,ga=!0,eo();return}const i=RS();i&&i.introSeen?Zm({title:Yi.resume,lines:[],buttons:[{label:Yi.resumeYes,cls:"primary",onClick:()=>{Ec(),ga=!0,CS(i)}},{label:Yi.resumeNo,cls:"ghost",onClick:()=>{Ec(),PS(),fe.introSeen=!0,ga=!0,mi()}}]}):Zm({title:Yi.title,lines:Yi.intro,buttons:[{label:Yi.start,cls:"primary",onClick:()=>{Ec(),fe.introSeen=!0,ga=!0,mi()}}]}),eo()}window.__dbg={player:zt,emy:me,cam:be,camera:Qn,scene:Qe,renderer:ns,input:ws,enterPlace:ru,collectibles:No,ride:Ca,startRide:J1,state:fe,exitPlace:typeof exitPlace=="function"?exitPlace:null};window.addEventListener("resize",()=>{Qn.aspect=window.innerWidth/window.innerHeight,Qn.updateProjectionMatrix(),ns.setSize(window.innerWidth,window.innerHeight)});document.addEventListener("visibilitychange",()=>{document.hidden&&mi()});window.addEventListener("pagehide",mi);eo();tg();
