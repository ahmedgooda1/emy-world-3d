(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Bh="169",Sg=0,Ep=1,bg=2,n1=1,i1=2,vs=3,oo=0,ni=1,De=2,eo=0,xr=1,Sr=2,Tp=3,Ap=4,Eg=5,Io=100,Tg=101,Ag=102,Rg=103,Cg=104,Pg=200,Ig=201,Lg=202,Dg=203,qd=204,Yd=205,Ug=206,Ng=207,Fg=208,Og=209,Bg=210,zg=211,kg=212,Hg=213,Vg=214,$d=0,Zd=1,Kd=2,br=3,Jd=4,jd=5,Qd=6,th=7,s1=0,Gg=1,Wg=2,no=0,Xg=1,qg=2,Yg=3,o1=4,$g=5,Zg=6,Kg=7,r1=300,Er=301,Tr=302,eh=303,nh=304,nl=306,Xe=1e3,Xn=1001,ih=1002,li=1003,Jg=1004,Ja=1005,Bi=1006,ed=1007,Do=1008,Es=1009,a1=1010,c1=1011,Ca=1012,zh=1013,No=1014,ts=1015,Lr=1016,kh=1017,Hh=1018,Ar=1020,l1=35902,d1=1021,h1=1022,ki=1023,u1=1024,f1=1025,vr=1026,Rr=1027,Vh=1028,Gh=1029,p1=1030,Wh=1031,Xh=1033,Ic=33776,Lc=33777,Dc=33778,Uc=33779,sh=35840,oh=35841,rh=35842,ah=35843,ch=36196,lh=37492,dh=37496,hh=37808,uh=37809,fh=37810,ph=37811,mh=37812,gh=37813,_h=37814,xh=37815,vh=37816,wh=37817,yh=37818,Mh=37819,Sh=37820,bh=37821,Nc=36492,Eh=36494,Th=36495,m1=36283,Ah=36284,Rh=36285,Ch=36286,jg=2200,Qg=2201,t2=2202,Gc=2300,Ph=2301,nd=2302,mr=2400,gr=2401,Wc=2402,qh=2500,e2=2501,n2=3200,i2=3201,g1=0,s2=1,to="",ve="srgb",co="srgb-linear",Yh="display-p3",il="display-p3-linear",Xc="linear",rn="srgb",qc="rec709",Yc="p3",Ko=7680,Rp=519,o2=512,r2=513,a2=514,_1=515,c2=516,l2=517,d2=518,h2=519,Ih=35044,Cp="300 es",ws=2e3,$c=2001;class Oo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Pp=1234567;const Ma=Math.PI/180,Cr=180/Math.PI;function es(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Hn[i&255]+Hn[i>>8&255]+Hn[i>>16&255]+Hn[i>>24&255]+"-"+Hn[t&255]+Hn[t>>8&255]+"-"+Hn[t>>16&15|64]+Hn[t>>24&255]+"-"+Hn[e&63|128]+Hn[e>>8&255]+"-"+Hn[e>>16&255]+Hn[e>>24&255]+Hn[n&255]+Hn[n>>8&255]+Hn[n>>16&255]+Hn[n>>24&255]).toLowerCase()}function In(i,t,e){return Math.max(t,Math.min(e,i))}function $h(i,t){return(i%t+t)%t}function u2(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function f2(i,t,e){return i!==t?(e-i)/(t-i):0}function Sa(i,t,e){return(1-e)*i+e*t}function p2(i,t,e,n){return Sa(i,t,1-Math.exp(-e*n))}function m2(i,t=1){return t-Math.abs($h(i,t*2)-t)}function g2(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function _2(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function x2(i,t){return i+Math.floor(Math.random()*(t-i+1))}function v2(i,t){return i+Math.random()*(t-i)}function w2(i){return i*(.5-Math.random())}function y2(i){i!==void 0&&(Pp=i);let t=Pp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function M2(i){return i*Ma}function S2(i){return i*Cr}function b2(i){return(i&i-1)===0&&i!==0}function E2(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function T2(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function A2(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),d=r((t+n)/2),h=o((t-n)/2),u=r((t-n)/2),f=o((n-t)/2),x=r((n-t)/2);switch(s){case"XYX":i.set(a*d,c*h,c*u,a*l);break;case"YZY":i.set(c*u,a*d,c*h,a*l);break;case"ZXZ":i.set(c*h,c*u,a*d,a*l);break;case"XZX":i.set(a*d,c*x,c*f,a*l);break;case"YXY":i.set(c*f,a*d,c*x,a*l);break;case"ZYZ":i.set(c*x,c*f,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function zi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ys={DEG2RAD:Ma,RAD2DEG:Cr,generateUUID:es,clamp:In,euclideanModulo:$h,mapLinear:u2,inverseLerp:f2,lerp:Sa,damp:p2,pingpong:m2,smoothstep:g2,smootherstep:_2,randInt:x2,randFloat:v2,randFloatSpread:w2,seededRandom:y2,degToRad:M2,radToDeg:S2,isPowerOfTwo:b2,ceilPowerOfTwo:E2,floorPowerOfTwo:T2,setQuaternionFromProperEuler:A2,normalize:Ye,denormalize:zi};class Vt{constructor(t=0,e=0){Vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(In(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ye{constructor(t,e,n,s,o,r,a,c,l){ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],f=n[5],x=n[8],v=s[0],p=s[3],m=s[6],y=s[1],S=s[4],b=s[7],N=s[2],L=s[5],P=s[8];return o[0]=r*v+a*y+c*N,o[3]=r*p+a*S+c*L,o[6]=r*m+a*b+c*P,o[1]=l*v+d*y+h*N,o[4]=l*p+d*S+h*L,o[7]=l*m+d*b+h*P,o[2]=u*v+f*y+x*N,o[5]=u*p+f*S+x*L,o[8]=u*m+f*b+x*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*r*d-e*a*l-n*o*d+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=d*r-a*l,u=a*c-d*o,f=l*o-r*c,x=e*h+n*u+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/x;return t[0]=h*v,t[1]=(s*l-d*n)*v,t[2]=(a*n-s*r)*v,t[3]=u*v,t[4]=(d*e-s*c)*v,t[5]=(s*o-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(id.makeScale(t,e)),this}rotate(t){return this.premultiply(id.makeRotation(-t)),this}translate(t,e){return this.premultiply(id.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const id=new ye;function x1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function R2(){const i=Pa("canvas");return i.style.display="block",i}const Ip={};function Fc(i){i in Ip||(Ip[i]=!0,console.warn(i))}function C2(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function P2(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function I2(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Lp=new ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Dp=new ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ra={[co]:{transfer:Xc,primaries:qc,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[ve]:{transfer:rn,primaries:qc,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[il]:{transfer:Xc,primaries:Yc,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Dp),fromReference:i=>i.applyMatrix3(Lp)},[Yh]:{transfer:rn,primaries:Yc,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Dp),fromReference:i=>i.applyMatrix3(Lp).convertLinearToSRGB()}},L2=new Set([co,il]),We={enabled:!0,_workingColorSpace:co,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!L2.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=ra[t].toReference,s=ra[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return ra[i].primaries},getTransfer:function(i){return i===to?Xc:ra[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(ra[t].luminanceCoefficients)}};function wr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sd(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Jo;class D2{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Jo===void 0&&(Jo=Pa("canvas")),Jo.width=t.width,Jo.height=t.height;const n=Jo.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Jo}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Pa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=wr(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(wr(e[n]/255)*255):e[n]=wr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let U2=0;class v1{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:U2++}),this.uuid=es(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(od(s[r].image)):o.push(od(s[r]))}else o=od(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function od(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?D2.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let N2=0;class Bn extends Oo{constructor(t=Bn.DEFAULT_IMAGE,e=Bn.DEFAULT_MAPPING,n=Xn,s=Xn,o=Bi,r=Do,a=ki,c=Es,l=Bn.DEFAULT_ANISOTROPY,d=to){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:N2++}),this.uuid=es(),this.name="",this.source=new v1(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==r1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xe:t.x=t.x-Math.floor(t.x);break;case Xn:t.x=t.x<0?0:1;break;case ih:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xe:t.y=t.y-Math.floor(t.y);break;case Xn:t.y=t.y<0?0:1;break;case ih:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=r1;Bn.DEFAULT_ANISOTROPY=1;class qe{constructor(t=0,e=0,n=0,s=1){qe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],x=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-v)<.01&&Math.abs(x-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+v)<.1&&Math.abs(x+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,b=(f+1)/2,N=(m+1)/2,L=(d+u)/4,P=(h+v)/4,z=(x+p)/4;return S>b&&S>N?S<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(S),s=L/n,o=P/n):b>N?b<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(b),n=L/s,o=z/s):N<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(N),n=P/o,s=z/o),this.set(n,s,o,e),this}let y=Math.sqrt((p-x)*(p-x)+(h-v)*(h-v)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(p-x)/y,this.y=(h-v)/y,this.z=(u-d)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class F2 extends Oo{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Bi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Bn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new v1(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ro extends F2{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class w1 extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=li,this.minFilter=li,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class O2 extends Bn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=li,this.minFilter=li,this.wrapR=Xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ss{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3];const u=o[r+0],f=o[r+1],x=o[r+2],v=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=x,t[e+3]=v;return}if(h!==v||c!==u||l!==f||d!==x){let p=1-a;const m=c*u+l*f+d*x+h*v,y=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){const N=Math.sqrt(S),L=Math.atan2(N,m*y);p=Math.sin(p*L)/N,a=Math.sin(a*L)/N}const b=a*y;if(c=c*p+u*b,l=l*p+f*b,d=d*p+x*b,h=h*p+v*b,p===1-a){const N=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=N,l*=N,d*=N,h*=N}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=o[r],u=o[r+1],f=o[r+2],x=o[r+3];return t[e]=a*x+d*h+c*f-l*u,t[e+1]=c*x+d*u+l*h-a*f,t[e+2]=l*x+d*f+a*u-c*h,t[e+3]=d*x-a*h-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),h=a(o/2),u=c(n/2),f=c(s/2),x=c(o/2);switch(r){case"XYZ":this._x=u*d*h+l*f*x,this._y=l*f*h-u*d*x,this._z=l*d*x+u*f*h,this._w=l*d*h-u*f*x;break;case"YXZ":this._x=u*d*h+l*f*x,this._y=l*f*h-u*d*x,this._z=l*d*x-u*f*h,this._w=l*d*h+u*f*x;break;case"ZXY":this._x=u*d*h-l*f*x,this._y=l*f*h+u*d*x,this._z=l*d*x+u*f*h,this._w=l*d*h-u*f*x;break;case"ZYX":this._x=u*d*h-l*f*x,this._y=l*f*h+u*d*x,this._z=l*d*x-u*f*h,this._w=l*d*h+u*f*x;break;case"YZX":this._x=u*d*h+l*f*x,this._y=l*f*h+u*d*x,this._z=l*d*x-u*f*h,this._w=l*d*h-u*f*x;break;case"XZY":this._x=u*d*h-l*f*x,this._y=l*f*h-u*d*x,this._z=l*d*x+u*f*h,this._w=l*d*h+u*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],d=e[6],h=e[10],u=n+a+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(d-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(In(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+r*a+s*l-o*c,this._y=s*d+r*c+o*a-n*l,this._z=o*d+r*l+n*c-s*a,this._w=r*d-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),h=Math.sin((1-e)*d)/l,u=Math.sin(e*d)/l;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=o*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,n=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Up.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Up.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),d=2*(a*e-o*s),h=2*(o*n-r*e);return this.x=e+c*l+r*h-a*d,this.y=n+c*d+a*l-o*h,this.z=s+c*h+o*d-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rd.copy(this).projectOnVector(t),this.sub(rd)}reflect(t){return this.sub(rd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(In(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const rd=new k,Up=new Ss;class Bo{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Pi):Pi.fromBufferAttribute(o,r),Pi.applyMatrix4(t.matrixWorld),this.expandByPoint(Pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ja.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ja.copy(n.boundingBox)),ja.applyMatrix4(t.matrixWorld),this.union(ja)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Pi),Pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(aa),Qa.subVectors(this.max,aa),jo.subVectors(t.a,aa),Qo.subVectors(t.b,aa),tr.subVectors(t.c,aa),Us.subVectors(Qo,jo),Ns.subVectors(tr,Qo),vo.subVectors(jo,tr);let e=[0,-Us.z,Us.y,0,-Ns.z,Ns.y,0,-vo.z,vo.y,Us.z,0,-Us.x,Ns.z,0,-Ns.x,vo.z,0,-vo.x,-Us.y,Us.x,0,-Ns.y,Ns.x,0,-vo.y,vo.x,0];return!ad(e,jo,Qo,tr,Qa)||(e=[1,0,0,0,1,0,0,0,1],!ad(e,jo,Qo,tr,Qa))?!1:(tc.crossVectors(Us,Ns),e=[tc.x,tc.y,tc.z],ad(e,jo,Qo,tr,Qa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ds[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ds[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ds[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ds[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ds[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ds[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ds[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ds[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ds),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ds=[new k,new k,new k,new k,new k,new k,new k,new k],Pi=new k,ja=new Bo,jo=new k,Qo=new k,tr=new k,Us=new k,Ns=new k,vo=new k,aa=new k,Qa=new k,tc=new k,wo=new k;function ad(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){wo.fromArray(i,o);const a=s.x*Math.abs(wo.x)+s.y*Math.abs(wo.y)+s.z*Math.abs(wo.z),c=t.dot(wo),l=e.dot(wo),d=n.dot(wo);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const B2=new Bo,ca=new k,cd=new k;class Fa{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):B2.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ca.subVectors(t,this.center);const e=ca.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ca,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(cd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ca.copy(t.center).add(cd)),this.expandByPoint(ca.copy(t.center).sub(cd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const hs=new k,ld=new k,ec=new k,Fs=new k,dd=new k,nc=new k,hd=new k;class z2{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=hs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hs.copy(this.origin).addScaledVector(this.direction,e),hs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ld.copy(t).add(e).multiplyScalar(.5),ec.copy(e).sub(t).normalize(),Fs.copy(this.origin).sub(ld);const o=t.distanceTo(e)*.5,r=-this.direction.dot(ec),a=Fs.dot(this.direction),c=-Fs.dot(ec),l=Fs.lengthSq(),d=Math.abs(1-r*r);let h,u,f,x;if(d>0)if(h=r*c-a,u=r*a-c,x=o*d,h>=0)if(u>=-x)if(u<=x){const v=1/d;h*=v,u*=v,f=h*(h+r*u+2*a)+u*(r*h+u+2*c)+l}else u=o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;else u=-o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;else u<=-x?(h=Math.max(0,-(-r*o+a)),u=h>0?-o:Math.min(Math.max(-o,-c),o),f=-h*h+u*(u+2*c)+l):u<=x?(h=0,u=Math.min(Math.max(-o,-c),o),f=u*(u+2*c)+l):(h=Math.max(0,-(r*o+a)),u=h>0?o:Math.min(Math.max(-o,-c),o),f=-h*h+u*(u+2*c)+l);else u=r>0?-o:o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(ld).addScaledVector(ec,u),f}intersectSphere(t,e){hs.subVectors(t.center,this.origin);const n=hs.dot(this.direction),s=hs.dot(hs)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),d>=0?(o=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(o=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,hs)!==null}intersectTriangle(t,e,n,s,o){dd.subVectors(e,t),nc.subVectors(n,t),hd.crossVectors(dd,nc);let r=this.direction.dot(hd),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Fs.subVectors(this.origin,t);const c=a*this.direction.dot(nc.crossVectors(Fs,nc));if(c<0)return null;const l=a*this.direction.dot(dd.cross(Fs));if(l<0||c+l>r)return null;const d=-a*Fs.dot(hd);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ue{constructor(t,e,n,s,o,r,a,c,l,d,h,u,f,x,v,p){Ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,d,h,u,f,x,v,p)}set(t,e,n,s,o,r,a,c,l,d,h,u,f,x,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=x,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ue().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/er.setFromMatrixColumn(t,0).length(),o=1/er.setFromMatrixColumn(t,1).length(),r=1/er.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const u=r*d,f=r*h,x=a*d,v=a*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=f+x*l,e[5]=u-v*l,e[9]=-a*c,e[2]=v-u*l,e[6]=x+f*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*d,f=c*h,x=l*d,v=l*h;e[0]=u+v*a,e[4]=x*a-f,e[8]=r*l,e[1]=r*h,e[5]=r*d,e[9]=-a,e[2]=f*a-x,e[6]=v+u*a,e[10]=r*c}else if(t.order==="ZXY"){const u=c*d,f=c*h,x=l*d,v=l*h;e[0]=u-v*a,e[4]=-r*h,e[8]=x+f*a,e[1]=f+x*a,e[5]=r*d,e[9]=v-u*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const u=r*d,f=r*h,x=a*d,v=a*h;e[0]=c*d,e[4]=x*l-f,e[8]=u*l+v,e[1]=c*h,e[5]=v*l+u,e[9]=f*l-x,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,f=r*l,x=a*c,v=a*l;e[0]=c*d,e[4]=v-u*h,e[8]=x*h+f,e[1]=h,e[5]=r*d,e[9]=-a*d,e[2]=-l*d,e[6]=f*h+x,e[10]=u-v*h}else if(t.order==="XZY"){const u=r*c,f=r*l,x=a*c,v=a*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=u*h+v,e[5]=r*d,e[9]=f*h-x,e[2]=x*h-f,e[6]=a*d,e[10]=v*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(k2,t,H2)}lookAt(t,e,n){const s=this.elements;return ui.subVectors(t,e),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),Os.crossVectors(n,ui),Os.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),Os.crossVectors(n,ui)),Os.normalize(),ic.crossVectors(ui,Os),s[0]=Os.x,s[4]=ic.x,s[8]=ui.x,s[1]=Os.y,s[5]=ic.y,s[9]=ui.y,s[2]=Os.z,s[6]=ic.z,s[10]=ui.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],f=n[13],x=n[2],v=n[6],p=n[10],m=n[14],y=n[3],S=n[7],b=n[11],N=n[15],L=s[0],P=s[4],z=s[8],V=s[12],_=s[1],w=s[5],U=s[9],I=s[13],B=s[2],q=s[6],G=s[10],et=s[14],$=s[3],rt=s[7],mt=s[11],xt=s[15];return o[0]=r*L+a*_+c*B+l*$,o[4]=r*P+a*w+c*q+l*rt,o[8]=r*z+a*U+c*G+l*mt,o[12]=r*V+a*I+c*et+l*xt,o[1]=d*L+h*_+u*B+f*$,o[5]=d*P+h*w+u*q+f*rt,o[9]=d*z+h*U+u*G+f*mt,o[13]=d*V+h*I+u*et+f*xt,o[2]=x*L+v*_+p*B+m*$,o[6]=x*P+v*w+p*q+m*rt,o[10]=x*z+v*U+p*G+m*mt,o[14]=x*V+v*I+p*et+m*xt,o[3]=y*L+S*_+b*B+N*$,o[7]=y*P+S*w+b*q+N*rt,o[11]=y*z+S*U+b*G+N*mt,o[15]=y*V+S*I+b*et+N*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],d=t[2],h=t[6],u=t[10],f=t[14],x=t[3],v=t[7],p=t[11],m=t[15];return x*(+o*c*h-s*l*h-o*a*u+n*l*u+s*a*f-n*c*f)+v*(+e*c*f-e*l*u+o*r*u-s*r*f+s*l*d-o*c*d)+p*(+e*l*h-e*a*f-o*r*h+n*r*f+o*a*d-n*l*d)+m*(-s*a*d-e*c*h+e*a*u+s*r*h-n*r*u+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=t[9],u=t[10],f=t[11],x=t[12],v=t[13],p=t[14],m=t[15],y=h*p*l-v*u*l+v*c*f-a*p*f-h*c*m+a*u*m,S=x*u*l-d*p*l-x*c*f+r*p*f+d*c*m-r*u*m,b=d*v*l-x*h*l+x*a*f-r*v*f-d*a*m+r*h*m,N=x*h*c-d*v*c-x*a*u+r*v*u+d*a*p-r*h*p,L=e*y+n*S+s*b+o*N;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/L;return t[0]=y*P,t[1]=(v*u*o-h*p*o-v*s*f+n*p*f+h*s*m-n*u*m)*P,t[2]=(a*p*o-v*c*o+v*s*l-n*p*l-a*s*m+n*c*m)*P,t[3]=(h*c*o-a*u*o-h*s*l+n*u*l+a*s*f-n*c*f)*P,t[4]=S*P,t[5]=(d*p*o-x*u*o+x*s*f-e*p*f-d*s*m+e*u*m)*P,t[6]=(x*c*o-r*p*o-x*s*l+e*p*l+r*s*m-e*c*m)*P,t[7]=(r*u*o-d*c*o+d*s*l-e*u*l-r*s*f+e*c*f)*P,t[8]=b*P,t[9]=(x*h*o-d*v*o-x*n*f+e*v*f+d*n*m-e*h*m)*P,t[10]=(r*v*o-x*a*o+x*n*l-e*v*l-r*n*m+e*a*m)*P,t[11]=(d*a*o-r*h*o-d*n*l+e*h*l+r*n*f-e*a*f)*P,t[12]=N*P,t[13]=(d*v*s-x*h*s+x*n*u-e*v*u-d*n*p+e*h*p)*P,t[14]=(x*a*s-r*v*s-x*n*c+e*v*c+r*n*p-e*a*p)*P,t[15]=(r*h*s-d*a*s+d*n*c-e*h*c-r*n*u+e*a*u)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,d=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*r,0,l*c-s*a,d*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,d=r+r,h=a+a,u=o*l,f=o*d,x=o*h,v=r*d,p=r*h,m=a*h,y=c*l,S=c*d,b=c*h,N=n.x,L=n.y,P=n.z;return s[0]=(1-(v+m))*N,s[1]=(f+b)*N,s[2]=(x-S)*N,s[3]=0,s[4]=(f-b)*L,s[5]=(1-(u+m))*L,s[6]=(p+y)*L,s[7]=0,s[8]=(x+S)*P,s[9]=(p-y)*P,s[10]=(1-(u+v))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=er.set(s[0],s[1],s[2]).length();const r=er.set(s[4],s[5],s[6]).length(),a=er.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],Ii.copy(this);const l=1/o,d=1/r,h=1/a;return Ii.elements[0]*=l,Ii.elements[1]*=l,Ii.elements[2]*=l,Ii.elements[4]*=d,Ii.elements[5]*=d,Ii.elements[6]*=d,Ii.elements[8]*=h,Ii.elements[9]*=h,Ii.elements[10]*=h,e.setFromRotationMatrix(Ii),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=ws){const c=this.elements,l=2*o/(e-t),d=2*o/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s);let f,x;if(a===ws)f=-(r+o)/(r-o),x=-2*r*o/(r-o);else if(a===$c)f=-r/(r-o),x=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=ws){const c=this.elements,l=1/(e-t),d=1/(n-s),h=1/(r-o),u=(e+t)*l,f=(n+s)*d;let x,v;if(a===ws)x=(r+o)*h,v=-2*h;else if(a===$c)x=o*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const er=new k,Ii=new Ue,k2=new k(0,0,0),H2=new k(1,1,1),Os=new k,ic=new k,ui=new k,Np=new Ue,Fp=new Ss;class ns{constructor(t=0,e=0,n=0,s=ns.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(In(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-In(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(In(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-In(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(In(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-In(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Np.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Np,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fp.setFromEuler(this),this.setFromQuaternion(Fp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ns.DEFAULT_ORDER="XYZ";class y1{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let V2=0;const Op=new k,nr=new Ss,us=new Ue,sc=new k,la=new k,G2=new k,W2=new Ss,Bp=new k(1,0,0),zp=new k(0,1,0),kp=new k(0,0,1),Hp={type:"added"},X2={type:"removed"},ir={type:"childadded",child:null},ud={type:"childremoved",child:null};class yn extends Oo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:V2++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=yn.DEFAULT_UP.clone();const t=new k,e=new ns,n=new Ss,s=new k(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new ye}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=yn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new y1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.multiply(nr),this}rotateOnWorldAxis(t,e){return nr.setFromAxisAngle(t,e),this.quaternion.premultiply(nr),this}rotateX(t){return this.rotateOnAxis(Bp,t)}rotateY(t){return this.rotateOnAxis(zp,t)}rotateZ(t){return this.rotateOnAxis(kp,t)}translateOnAxis(t,e){return Op.copy(t).applyQuaternion(this.quaternion),this.position.add(Op.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bp,t)}translateY(t){return this.translateOnAxis(zp,t)}translateZ(t){return this.translateOnAxis(kp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?sc.copy(t):sc.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),la.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(la,sc,this.up):us.lookAt(sc,la,this.up),this.quaternion.setFromRotationMatrix(us),s&&(us.extractRotation(s.matrixWorld),nr.setFromRotationMatrix(us),this.quaternion.premultiply(nr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hp),ir.child=t,this.dispatchEvent(ir),ir.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(X2),ud.child=t,this.dispatchEvent(ud),ud.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),us.multiply(t.parent.matrixWorld)),t.applyMatrix4(us),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hp),ir.child=t,this.dispatchEvent(ir),ir.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,t,G2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(la,W2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];o(t.shapes,h)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),x=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function r(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}yn.DEFAULT_UP=new k(0,1,0);yn.DEFAULT_MATRIX_AUTO_UPDATE=!0;yn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Li=new k,fs=new k,fd=new k,ps=new k,sr=new k,or=new k,Vp=new k,pd=new k,md=new k,gd=new k,_d=new qe,xd=new qe,vd=new qe;class Ai{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Li.subVectors(t,e),s.cross(Li);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Li.subVectors(s,e),fs.subVectors(n,e),fd.subVectors(t,e);const r=Li.dot(Li),a=Li.dot(fs),c=Li.dot(fd),l=fs.dot(fs),d=fs.dot(fd),h=r*l-a*a;if(h===0)return o.set(0,0,0),null;const u=1/h,f=(l*c-a*d)*u,x=(r*d-a*c)*u;return o.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,ps)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,ps.x),c.addScaledVector(r,ps.y),c.addScaledVector(a,ps.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return _d.setScalar(0),xd.setScalar(0),vd.setScalar(0),_d.fromBufferAttribute(t,e),xd.fromBufferAttribute(t,n),vd.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(_d,o.x),r.addScaledVector(xd,o.y),r.addScaledVector(vd,o.z),r}static isFrontFacing(t,e,n,s){return Li.subVectors(n,e),fs.subVectors(t,e),Li.cross(fs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Li.subVectors(this.c,this.b),fs.subVectors(this.a,this.b),Li.cross(fs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ai.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ai.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Ai.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Ai.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ai.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;sr.subVectors(s,n),or.subVectors(o,n),pd.subVectors(t,n);const c=sr.dot(pd),l=or.dot(pd);if(c<=0&&l<=0)return e.copy(n);md.subVectors(t,s);const d=sr.dot(md),h=or.dot(md);if(d>=0&&h<=d)return e.copy(s);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return r=c/(c-d),e.copy(n).addScaledVector(sr,r);gd.subVectors(t,o);const f=sr.dot(gd),x=or.dot(gd);if(x>=0&&f<=x)return e.copy(o);const v=f*l-c*x;if(v<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(or,a);const p=d*x-f*h;if(p<=0&&h-d>=0&&f-x>=0)return Vp.subVectors(o,s),a=(h-d)/(h-d+(f-x)),e.copy(s).addScaledVector(Vp,a);const m=1/(p+v+u);return r=v*m,a=u*m,e.copy(n).addScaledVector(sr,r).addScaledVector(or,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const M1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bs={h:0,s:0,l:0},oc={h:0,s:0,l:0};function wd(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class se{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,We.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=We.workingColorSpace){return this.r=t,this.g=e,this.b=n,We.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=We.workingColorSpace){if(t=$h(t,1),e=In(e,0,1),n=In(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=wd(r,o,t+1/3),this.g=wd(r,o,t),this.b=wd(r,o,t-1/3)}return We.toWorkingColorSpace(this,s),this}setStyle(t,e=ve){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){const n=M1[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}copyLinearToSRGB(t){return this.r=sd(t.r),this.g=sd(t.g),this.b=sd(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return We.fromWorkingColorSpace(Vn.copy(this),t),Math.round(In(Vn.r*255,0,255))*65536+Math.round(In(Vn.g*255,0,255))*256+Math.round(In(Vn.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=We.workingColorSpace){We.fromWorkingColorSpace(Vn.copy(this),e);const n=Vn.r,s=Vn.g,o=Vn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const d=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=d<=.5?h/(r+a):h/(2-r-a),r){case n:c=(s-o)/h+(s<o?6:0);break;case s:c=(o-n)/h+2;break;case o:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=We.workingColorSpace){return We.fromWorkingColorSpace(Vn.copy(this),e),t.r=Vn.r,t.g=Vn.g,t.b=Vn.b,t}getStyle(t=ve){We.fromWorkingColorSpace(Vn.copy(this),t);const e=Vn.r,n=Vn.g,s=Vn.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bs),this.setHSL(Bs.h+t,Bs.s+e,Bs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bs),t.getHSL(oc);const n=Sa(Bs.h,oc.h,e),s=Sa(Bs.s,oc.s,e),o=Sa(Bs.l,oc.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Vn=new se;se.NAMES=M1;let q2=0;class Dr extends Oo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q2++}),this.uuid=es(),this.name="",this.type="Material",this.blending=xr,this.side=oo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qd,this.blendDst=Yd,this.blendEquation=Io,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=br,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ko,this.stencilZFail=Ko,this.stencilZPass=Ko,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xr&&(n.blending=this.blending),this.side!==oo&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==qd&&(n.blendSrc=this.blendSrc),this.blendDst!==Yd&&(n.blendDst=this.blendDst),this.blendEquation!==Io&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==br&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ko&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ko&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ko&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _e extends Dr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.combine=s1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _n=new k,rc=new Vt;class _i{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ih,this.updateRanges=[],this.gpuType=ts,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)rc.fromBufferAttribute(this,e),rc.applyMatrix3(t),this.setXY(e,rc.x,rc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix3(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=zi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=zi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=zi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=zi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=zi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array),o=Ye(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ih&&(t.usage=this.usage),t}}class S1 extends _i{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class b1 extends _i{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ze extends _i{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Y2=0;const Si=new Ue,yd=new yn,rr=new k,fi=new Bo,da=new Bo,Rn=new k;class Dn extends Oo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y2++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(x1(t)?b1:S1)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ye().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Si.makeRotationFromQuaternion(t),this.applyMatrix4(Si),this}rotateX(t){return Si.makeRotationX(t),this.applyMatrix4(Si),this}rotateY(t){return Si.makeRotationY(t),this.applyMatrix4(Si),this}rotateZ(t){return Si.makeRotationZ(t),this.applyMatrix4(Si),this}translate(t,e,n){return Si.makeTranslation(t,e,n),this.applyMatrix4(Si),this}scale(t,e,n){return Si.makeScale(t,e,n),this.applyMatrix4(Si),this}lookAt(t){return yd.lookAt(t),yd.updateMatrix(),this.applyMatrix4(yd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];e.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new Ze(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];fi.setFromBufferAttribute(o),this.morphTargetsRelative?(Rn.addVectors(this.boundingBox.min,fi.min),this.boundingBox.expandByPoint(Rn),Rn.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Rn)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Fa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if(fi.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];da.setFromBufferAttribute(a),this.morphTargetsRelative?(Rn.addVectors(fi.min,da.min),fi.expandByPoint(Rn),Rn.addVectors(fi.max,da.max),fi.expandByPoint(Rn)):(fi.expandByPoint(da.min),fi.expandByPoint(da.max))}fi.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Rn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Rn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Rn.fromBufferAttribute(a,l),c&&(rr.fromBufferAttribute(t,l),Rn.add(rr)),s=Math.max(s,n.distanceToSquared(Rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _i(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let z=0;z<n.count;z++)a[z]=new k,c[z]=new k;const l=new k,d=new k,h=new k,u=new Vt,f=new Vt,x=new Vt,v=new k,p=new k;function m(z,V,_){l.fromBufferAttribute(n,z),d.fromBufferAttribute(n,V),h.fromBufferAttribute(n,_),u.fromBufferAttribute(o,z),f.fromBufferAttribute(o,V),x.fromBufferAttribute(o,_),d.sub(l),h.sub(l),f.sub(u),x.sub(u);const w=1/(f.x*x.y-x.x*f.y);isFinite(w)&&(v.copy(d).multiplyScalar(x.y).addScaledVector(h,-f.y).multiplyScalar(w),p.copy(h).multiplyScalar(f.x).addScaledVector(d,-x.x).multiplyScalar(w),a[z].add(v),a[V].add(v),a[_].add(v),c[z].add(p),c[V].add(p),c[_].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let z=0,V=y.length;z<V;++z){const _=y[z],w=_.start,U=_.count;for(let I=w,B=w+U;I<B;I+=3)m(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const S=new k,b=new k,N=new k,L=new k;function P(z){N.fromBufferAttribute(s,z),L.copy(N);const V=a[z];S.copy(V),S.sub(N.multiplyScalar(N.dot(V))).normalize(),b.crossVectors(L,V);const w=b.dot(c[z])<0?-1:1;r.setXYZW(z,S.x,S.y,S.z,w)}for(let z=0,V=y.length;z<V;++z){const _=y[z],w=_.start,U=_.count;for(let I=w,B=w+U;I<B;I+=3)P(t.getX(I+0)),P(t.getX(I+1)),P(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _i(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new k,o=new k,r=new k,a=new k,c=new k,l=new k,d=new k,h=new k;if(t)for(let u=0,f=t.count;u<f;u+=3){const x=t.getX(u+0),v=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,p),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),a.add(d),c.add(d),l.add(d),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Rn.fromBufferAttribute(t,e),Rn.normalize(),t.setXYZ(e,Rn.x,Rn.y,Rn.z)}toNonIndexed(){function t(a,c){const l=a.array,d=a.itemSize,h=a.normalized,u=new l.constructor(c.length*d);let f=0,x=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*d;for(let m=0;m<d;m++)u[x++]=l[f++]}return new _i(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Dn,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(t.data))}d.length>0&&(s[c]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(e))}const o=t.morphAttributes;for(const l in o){const d=[],h=o[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,d=r.length;l<d;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Gp=new Ue,yo=new z2,ac=new Fa,Wp=new k,cc=new k,lc=new k,dc=new k,Md=new k,hc=new k,Xp=new k,uc=new k;class g extends yn{constructor(t=new Dn,e=new _e){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){hc.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const d=a[c],h=o[c];d!==0&&(Md.fromBufferAttribute(h,t),r?hc.addScaledVector(Md,d):hc.addScaledVector(Md.sub(e),d))}e.add(hc)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(o),yo.copy(t.ray).recast(t.near),!(ac.containsPoint(yo.origin)===!1&&(yo.intersectSphere(ac,Wp)===null||yo.origin.distanceToSquared(Wp)>(t.far-t.near)**2))&&(Gp.copy(o).invert(),yo.copy(t.ray).applyMatrix4(Gp),!(n.boundingBox!==null&&yo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yo)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,d=o.attributes.uv1,h=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let x=0,v=u.length;x<v;x++){const p=u[x],m=r[p.materialIndex],y=Math.max(p.start,f.start),S=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let b=y,N=S;b<N;b+=3){const L=a.getX(b),P=a.getX(b+1),z=a.getX(b+2);s=fc(this,m,t,n,l,d,h,L,P,z),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const x=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=x,m=v;p<m;p+=3){const y=a.getX(p),S=a.getX(p+1),b=a.getX(p+2);s=fc(this,r,t,n,l,d,h,y,S,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let x=0,v=u.length;x<v;x++){const p=u[x],m=r[p.materialIndex],y=Math.max(p.start,f.start),S=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let b=y,N=S;b<N;b+=3){const L=b,P=b+1,z=b+2;s=fc(this,m,t,n,l,d,h,L,P,z),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const x=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=x,m=v;p<m;p+=3){const y=p,S=p+1,b=p+2;s=fc(this,r,t,n,l,d,h,y,S,b),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function $2(i,t,e,n,s,o,r,a){let c;if(t.side===ni?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===oo,a),c===null)return null;uc.copy(a),uc.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(uc);return l<e.near||l>e.far?null:{distance:l,point:uc.clone(),object:i}}function fc(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,cc),i.getVertexPosition(c,lc),i.getVertexPosition(l,dc);const d=$2(i,t,e,n,cc,lc,dc,Xp);if(d){const h=new k;Ai.getBarycoord(Xp,cc,lc,dc,h),s&&(d.uv=Ai.getInterpolatedAttribute(s,a,c,l,h,new Vt)),o&&(d.uv1=Ai.getInterpolatedAttribute(o,a,c,l,h,new Vt)),r&&(d.normal=Ai.getInterpolatedAttribute(r,a,c,l,h,new k),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new k,materialIndex:0};Ai.getNormal(cc,lc,dc,u.normal),d.face=u,d.barycoord=h}return d}class O extends Dn{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],d=[],h=[];let u=0,f=0;x("z","y","x",-1,-1,n,e,t,r,o,0),x("z","y","x",1,-1,n,e,-t,r,o,1),x("x","z","y",1,1,t,n,e,s,r,2),x("x","z","y",1,-1,t,n,-e,s,r,3),x("x","y","z",1,-1,t,e,n,s,o,4),x("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(h,2));function x(v,p,m,y,S,b,N,L,P,z,V){const _=b/P,w=N/z,U=b/2,I=N/2,B=L/2,q=P+1,G=z+1;let et=0,$=0;const rt=new k;for(let mt=0;mt<G;mt++){const xt=mt*w-I;for(let Ht=0;Ht<q;Ht++){const ne=Ht*_-U;rt[v]=ne*y,rt[p]=xt*S,rt[m]=B,l.push(rt.x,rt.y,rt.z),rt[v]=0,rt[p]=0,rt[m]=L>0?1:-1,d.push(rt.x,rt.y,rt.z),h.push(Ht/P),h.push(1-mt/z),et+=1}}for(let mt=0;mt<z;mt++)for(let xt=0;xt<P;xt++){const Ht=u+xt+q*mt,ne=u+xt+q*(mt+1),st=u+(xt+1)+q*(mt+1),vt=u+(xt+1)+q*mt;c.push(Ht,ne,vt),c.push(ne,st,vt),$+=6}a.addGroup(f,$,V),f+=$,u+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new O(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Pr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Qn(i){const t={};for(let e=0;e<i.length;e++){const n=Pr(i[e]);for(const s in n)t[s]=n[s]}return t}function Z2(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function E1(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:We.workingColorSpace}const T1={clone:Pr,merge:Qn};var K2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class is extends Dr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K2,this.fragmentShader=J2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pr(t.uniforms),this.uniformsGroups=Z2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class A1 extends yn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=ws}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zs=new k,qp=new Vt,Yp=new Vt;class ti extends A1{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Cr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zs.x,zs.y).multiplyScalar(-t/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zs.x,zs.y).multiplyScalar(-t/zs.z)}getViewSize(t,e){return this.getViewBounds(t,qp,Yp),e.subVectors(Yp,qp)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ma*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ar=-90,cr=1;class j2 extends yn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ti(ar,cr,t,e);s.layers=this.layers,this.add(s);const o=new ti(ar,cr,t,e);o.layers=this.layers,this.add(o);const r=new ti(ar,cr,t,e);r.layers=this.layers,this.add(r);const a=new ti(ar,cr,t,e);a.layers=this.layers,this.add(a);const c=new ti(ar,cr,t,e);c.layers=this.layers,this.add(c);const l=new ti(ar,cr,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===ws)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===$c)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class R1 extends Bn{constructor(t,e,n,s,o,r,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:Er,super(t,e,n,s,o,r,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Q2 extends ro{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new R1(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Bi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new O(5,5,5),o=new is({name:"CubemapFromEquirect",uniforms:Pr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ni,blending:eo});o.uniforms.tEquirect.value=e;const r=new g(s,o),a=e.minFilter;return e.minFilter===Do&&(e.minFilter=Bi),new j2(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const Sd=new k,t_=new k,e_=new ye;class js{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Sd.subVectors(n,e).cross(t_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Sd),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||e_.getNormalMatrix(t),s=this.coplanarPoint(Sd).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Mo=new Fa,pc=new k;class Zh{constructor(t=new js,e=new js,n=new js,s=new js,o=new js,r=new js){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ws){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],d=s[5],h=s[6],u=s[7],f=s[8],x=s[9],v=s[10],p=s[11],m=s[12],y=s[13],S=s[14],b=s[15];if(n[0].setComponents(c-o,u-l,p-f,b-m).normalize(),n[1].setComponents(c+o,u+l,p+f,b+m).normalize(),n[2].setComponents(c+r,u+d,p+x,b+y).normalize(),n[3].setComponents(c-r,u-d,p-x,b-y).normalize(),n[4].setComponents(c-a,u-h,p-v,b-S).normalize(),e===ws)n[5].setComponents(c+a,u+h,p+v,b+S).normalize();else if(e===$c)n[5].setComponents(a,h,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Mo.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Mo.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Mo)}intersectsSprite(t){return Mo.center.set(0,0,0),Mo.radius=.7071067811865476,Mo.applyMatrix4(t.matrixWorld),this.intersectsSphere(Mo)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(pc.x=s.normal.x>0?t.max.x:t.min.x,pc.y=s.normal.y>0?t.max.y:t.min.y,pc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(pc)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function C1(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function n_(i){const t=new WeakMap;function e(a,c){const l=a.array,d=a.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const d=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,d);else{h.sort((f,x)=>f.start-x.start);let u=0;for(let f=1;f<h.length;f++){const x=h[u],v=h[f];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++u,h[u]=v)}h.length=u+1;for(let f=0,x=h.length;f<x;f++){const v=h[f];i.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class Te extends Dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,h=t/a,u=e/c,f=[],x=[],v=[],p=[];for(let m=0;m<d;m++){const y=m*u-r;for(let S=0;S<l;S++){const b=S*h-o;x.push(b,-y,0),v.push(0,0,1),p.push(S/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){const S=y+l*m,b=y+l*(m+1),N=y+1+l*(m+1),L=y+1+l*m;f.push(S,b,L),f.push(b,N,L)}this.setIndex(f),this.setAttribute("position",new Ze(x,3)),this.setAttribute("normal",new Ze(v,3)),this.setAttribute("uv",new Ze(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.width,t.height,t.widthSegments,t.heightSegments)}}var i_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s_=`#ifdef USE_ALPHAHASH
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
#endif`,o_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,c_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,l_=`#ifdef USE_AOMAP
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
#endif`,d_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h_=`#ifdef USE_BATCHING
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
#endif`,u_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g_=`#ifdef USE_IRIDESCENCE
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
#endif`,__=`#ifdef USE_BUMPMAP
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
#endif`,x_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,v_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,w_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,y_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,S_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,b_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,E_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,T_=`#define PI 3.141592653589793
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
} // validated`,A_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,R_=`vec3 transformedNormal = objectNormal;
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
#endif`,C_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,P_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,I_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,L_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D_="gl_FragColor = linearToOutputTexel( gl_FragColor );",U_=`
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
}`,N_=`#ifdef USE_ENVMAP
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
#endif`,F_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,O_=`#ifdef USE_ENVMAP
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
#endif`,B_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,z_=`#ifdef USE_ENVMAP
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
#endif`,k_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,H_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,V_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,W_=`#ifdef USE_GRADIENTMAP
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
}`,X_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,q_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Y_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$_=`uniform bool receiveShadow;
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
#endif`,Z_=`#ifdef USE_ENVMAP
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
#endif`,K_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,J_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,j_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Q_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tx=`PhysicalMaterial material;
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
#endif`,ex=`struct PhysicalMaterial {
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
}`,nx=`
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
#endif`,ix=`#if defined( RE_IndirectDiffuse )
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
#endif`,sx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ox=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ax=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,lx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ux=`#if defined( USE_POINTS_UV )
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
#endif`,fx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,px=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_x=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xx=`#ifdef USE_MORPHTARGETS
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
#endif`,vx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,wx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Mx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ex=`#ifdef USE_NORMALMAP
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
#endif`,Tx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ax=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Px=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ix=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ox=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Bx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hx=`float getShadowMask() {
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
}`,Vx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gx=`#ifdef USE_SKINNING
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
#endif`,Wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xx=`#ifdef USE_SKINNING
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
#endif`,qx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$x=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kx=`#ifdef USE_TRANSMISSION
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
#endif`,Jx=`#ifdef USE_TRANSMISSION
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
#endif`,jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const nv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iv=`uniform sampler2D t2D;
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ov=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,av=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cv=`#include <common>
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
}`,lv=`#if DEPTH_PACKING == 3200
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
}`,dv=`#define DISTANCE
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
}`,hv=`#define DISTANCE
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
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`uniform float scale;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,_v=`uniform vec3 diffuse;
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
}`,xv=`#define LAMBERT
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
}`,vv=`#define LAMBERT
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
}`,wv=`#define MATCAP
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
}`,yv=`#define MATCAP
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
}`,Mv=`#define NORMAL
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
}`,Sv=`#define NORMAL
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
}`,bv=`#define PHONG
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
}`,Ev=`#define PHONG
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
}`,Tv=`#define STANDARD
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
}`,Av=`#define STANDARD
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
}`,Rv=`#define TOON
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
}`,Cv=`#define TOON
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
}`,Pv=`uniform float size;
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
}`,Iv=`uniform vec3 diffuse;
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
}`,Lv=`#include <common>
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
}`,Dv=`uniform vec3 color;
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
}`,Uv=`uniform float rotation;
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
}`,Nv=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:i_,alphahash_pars_fragment:s_,alphamap_fragment:o_,alphamap_pars_fragment:r_,alphatest_fragment:a_,alphatest_pars_fragment:c_,aomap_fragment:l_,aomap_pars_fragment:d_,batching_pars_vertex:h_,batching_vertex:u_,begin_vertex:f_,beginnormal_vertex:p_,bsdfs:m_,iridescence_fragment:g_,bumpmap_pars_fragment:__,clipping_planes_fragment:x_,clipping_planes_pars_fragment:v_,clipping_planes_pars_vertex:w_,clipping_planes_vertex:y_,color_fragment:M_,color_pars_fragment:S_,color_pars_vertex:b_,color_vertex:E_,common:T_,cube_uv_reflection_fragment:A_,defaultnormal_vertex:R_,displacementmap_pars_vertex:C_,displacementmap_vertex:P_,emissivemap_fragment:I_,emissivemap_pars_fragment:L_,colorspace_fragment:D_,colorspace_pars_fragment:U_,envmap_fragment:N_,envmap_common_pars_fragment:F_,envmap_pars_fragment:O_,envmap_pars_vertex:B_,envmap_physical_pars_fragment:Z_,envmap_vertex:z_,fog_vertex:k_,fog_pars_vertex:H_,fog_fragment:V_,fog_pars_fragment:G_,gradientmap_pars_fragment:W_,lightmap_pars_fragment:X_,lights_lambert_fragment:q_,lights_lambert_pars_fragment:Y_,lights_pars_begin:$_,lights_toon_fragment:K_,lights_toon_pars_fragment:J_,lights_phong_fragment:j_,lights_phong_pars_fragment:Q_,lights_physical_fragment:tx,lights_physical_pars_fragment:ex,lights_fragment_begin:nx,lights_fragment_maps:ix,lights_fragment_end:sx,logdepthbuf_fragment:ox,logdepthbuf_pars_fragment:rx,logdepthbuf_pars_vertex:ax,logdepthbuf_vertex:cx,map_fragment:lx,map_pars_fragment:dx,map_particle_fragment:hx,map_particle_pars_fragment:ux,metalnessmap_fragment:fx,metalnessmap_pars_fragment:px,morphinstance_vertex:mx,morphcolor_vertex:gx,morphnormal_vertex:_x,morphtarget_pars_vertex:xx,morphtarget_vertex:vx,normal_fragment_begin:wx,normal_fragment_maps:yx,normal_pars_fragment:Mx,normal_pars_vertex:Sx,normal_vertex:bx,normalmap_pars_fragment:Ex,clearcoat_normal_fragment_begin:Tx,clearcoat_normal_fragment_maps:Ax,clearcoat_pars_fragment:Rx,iridescence_pars_fragment:Cx,opaque_fragment:Px,packing:Ix,premultiplied_alpha_fragment:Lx,project_vertex:Dx,dithering_fragment:Ux,dithering_pars_fragment:Nx,roughnessmap_fragment:Fx,roughnessmap_pars_fragment:Ox,shadowmap_pars_fragment:Bx,shadowmap_pars_vertex:zx,shadowmap_vertex:kx,shadowmask_pars_fragment:Hx,skinbase_vertex:Vx,skinning_pars_vertex:Gx,skinning_vertex:Wx,skinnormal_vertex:Xx,specularmap_fragment:qx,specularmap_pars_fragment:Yx,tonemapping_fragment:$x,tonemapping_pars_fragment:Zx,transmission_fragment:Kx,transmission_pars_fragment:Jx,uv_pars_fragment:jx,uv_pars_vertex:Qx,uv_vertex:tv,worldpos_vertex:ev,background_vert:nv,background_frag:iv,backgroundCube_vert:sv,backgroundCube_frag:ov,cube_vert:rv,cube_frag:av,depth_vert:cv,depth_frag:lv,distanceRGBA_vert:dv,distanceRGBA_frag:hv,equirect_vert:uv,equirect_frag:fv,linedashed_vert:pv,linedashed_frag:mv,meshbasic_vert:gv,meshbasic_frag:_v,meshlambert_vert:xv,meshlambert_frag:vv,meshmatcap_vert:wv,meshmatcap_frag:yv,meshnormal_vert:Mv,meshnormal_frag:Sv,meshphong_vert:bv,meshphong_frag:Ev,meshphysical_vert:Tv,meshphysical_frag:Av,meshtoon_vert:Rv,meshtoon_frag:Cv,points_vert:Pv,points_frag:Iv,shadow_vert:Lv,shadow_frag:Dv,sprite_vert:Uv,sprite_frag:Nv},Ot={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},Ji={basic:{uniforms:Qn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:Qn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new se(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:Qn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:Qn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:Qn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new se(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:Qn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:Qn([Ot.points,Ot.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:Qn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:Qn([Ot.common,Ot.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:Qn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:Qn([Ot.sprite,Ot.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distanceRGBA:{uniforms:Qn([Ot.common,Ot.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distanceRGBA_vert,fragmentShader:we.distanceRGBA_frag},shadow:{uniforms:Qn([Ot.lights,Ot.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};Ji.physical={uniforms:Qn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};const mc={r:0,b:0,g:0},So=new ns,Fv=new Ue;function Ov(i,t,e,n,s,o,r){const a=new se(0);let c=o===!0?0:1,l,d,h=null,u=0,f=null;function x(y){let S=y.isScene===!0?y.background:null;return S&&S.isTexture&&(S=(y.backgroundBlurriness>0?e:t).get(S)),S}function v(y){let S=!1;const b=x(y);b===null?m(a,c):b&&b.isColor&&(m(b,1),S=!0);const N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,r):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,S){const b=x(S);b&&(b.isCubeTexture||b.mapping===nl)?(d===void 0&&(d=new g(new O(1,1,1),new is({name:"BackgroundCubeMaterial",uniforms:Pr(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:ni,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(N,L,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),So.copy(S.backgroundRotation),So.x*=-1,So.y*=-1,So.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(So.y*=-1,So.z*=-1),d.material.uniforms.envMap.value=b,d.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Fv.makeRotationFromEuler(So)),d.material.toneMapped=We.getTransfer(b.colorSpace)!==rn,(h!==b||u!==b.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=b,u=b.version,f=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new g(new Te(2,2),new is({name:"BackgroundMaterial",uniforms:Pr(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:oo,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=We.getTransfer(b.colorSpace)!==rn,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,S){y.getRGB(mc,E1(i)),n.buffers.color.setClear(mc.r,mc.g,mc.b,S,r)}return{getClearColor:function(){return a},setClearColor:function(y,S=1){a.set(y),c=S,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:v,addToRenderList:p}}function Bv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let o=s,r=!1;function a(_,w,U,I,B){let q=!1;const G=h(I,U,w);o!==G&&(o=G,l(o.object)),q=f(_,I,U,B),q&&x(_,I,U,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,b(_,w,U,I),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function h(_,w,U){const I=U.wireframe===!0;let B=n[_.id];B===void 0&&(B={},n[_.id]=B);let q=B[w.id];q===void 0&&(q={},B[w.id]=q);let G=q[I];return G===void 0&&(G=u(c()),q[I]=G),G}function u(_){const w=[],U=[],I=[];for(let B=0;B<e;B++)w[B]=0,U[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:U,attributeDivisors:I,object:_,attributes:{},index:null}}function f(_,w,U,I){const B=o.attributes,q=w.attributes;let G=0;const et=U.getAttributes();for(const $ in et)if(et[$].location>=0){const mt=B[$];let xt=q[$];if(xt===void 0&&($==="instanceMatrix"&&_.instanceMatrix&&(xt=_.instanceMatrix),$==="instanceColor"&&_.instanceColor&&(xt=_.instanceColor)),mt===void 0||mt.attribute!==xt||xt&&mt.data!==xt.data)return!0;G++}return o.attributesNum!==G||o.index!==I}function x(_,w,U,I){const B={},q=w.attributes;let G=0;const et=U.getAttributes();for(const $ in et)if(et[$].location>=0){let mt=q[$];mt===void 0&&($==="instanceMatrix"&&_.instanceMatrix&&(mt=_.instanceMatrix),$==="instanceColor"&&_.instanceColor&&(mt=_.instanceColor));const xt={};xt.attribute=mt,mt&&mt.data&&(xt.data=mt.data),B[$]=xt,G++}o.attributes=B,o.attributesNum=G,o.index=I}function v(){const _=o.newAttributes;for(let w=0,U=_.length;w<U;w++)_[w]=0}function p(_){m(_,0)}function m(_,w){const U=o.newAttributes,I=o.enabledAttributes,B=o.attributeDivisors;U[_]=1,I[_]===0&&(i.enableVertexAttribArray(_),I[_]=1),B[_]!==w&&(i.vertexAttribDivisor(_,w),B[_]=w)}function y(){const _=o.newAttributes,w=o.enabledAttributes;for(let U=0,I=w.length;U<I;U++)w[U]!==_[U]&&(i.disableVertexAttribArray(U),w[U]=0)}function S(_,w,U,I,B,q,G){G===!0?i.vertexAttribIPointer(_,w,U,B,q):i.vertexAttribPointer(_,w,U,I,B,q)}function b(_,w,U,I){v();const B=I.attributes,q=U.getAttributes(),G=w.defaultAttributeValues;for(const et in q){const $=q[et];if($.location>=0){let rt=B[et];if(rt===void 0&&(et==="instanceMatrix"&&_.instanceMatrix&&(rt=_.instanceMatrix),et==="instanceColor"&&_.instanceColor&&(rt=_.instanceColor)),rt!==void 0){const mt=rt.normalized,xt=rt.itemSize,Ht=t.get(rt);if(Ht===void 0)continue;const ne=Ht.buffer,st=Ht.type,vt=Ht.bytesPerElement,Pt=st===i.INT||st===i.UNSIGNED_INT||rt.gpuType===zh;if(rt.isInterleavedBufferAttribute){const Ut=rt.data,oe=Ut.stride,jt=rt.offset;if(Ut.isInstancedInterleavedBuffer){for(let Ct=0;Ct<$.locationSize;Ct++)m($.location+Ct,Ut.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let Ct=0;Ct<$.locationSize;Ct++)p($.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Ct=0;Ct<$.locationSize;Ct++)S($.location+Ct,xt/$.locationSize,st,mt,oe*vt,(jt+xt/$.locationSize*Ct)*vt,Pt)}else{if(rt.isInstancedBufferAttribute){for(let Ut=0;Ut<$.locationSize;Ut++)m($.location+Ut,rt.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ut=0;Ut<$.locationSize;Ut++)p($.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Ut=0;Ut<$.locationSize;Ut++)S($.location+Ut,xt/$.locationSize,st,mt,xt*vt,xt/$.locationSize*Ut*vt,Pt)}}else if(G!==void 0){const mt=G[et];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv($.location,mt);break;case 3:i.vertexAttrib3fv($.location,mt);break;case 4:i.vertexAttrib4fv($.location,mt);break;default:i.vertexAttrib1fv($.location,mt)}}}}y()}function N(){z();for(const _ in n){const w=n[_];for(const U in w){const I=w[U];for(const B in I)d(I[B].object),delete I[B];delete w[U]}delete n[_]}}function L(_){if(n[_.id]===void 0)return;const w=n[_.id];for(const U in w){const I=w[U];for(const B in I)d(I[B].object),delete I[B];delete w[U]}delete n[_.id]}function P(_){for(const w in n){const U=n[w];if(U[_.id]===void 0)continue;const I=U[_.id];for(const B in I)d(I[B].object),delete I[B];delete U[_.id]}}function z(){V(),r=!0,o!==s&&(o=s,l(o.object))}function V(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:V,dispose:N,releaseStatesOfGeometry:L,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:p,disableUnusedAttributes:y}}function zv(i,t,e){let n;function s(l){n=l}function o(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function r(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),e.update(d,n,h))}function a(l,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let f=0;for(let x=0;x<h;x++)f+=d[x];e.update(f,n,1)}function c(l,d,h,u){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<l.length;x++)r(l[x],d[x],u[x]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let x=0;for(let v=0;v<h;v++)x+=d[v];for(let v=0;v<u.length;v++)e.update(x,n,u[v])}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function kv(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(P){return!(P!==ki&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const z=P===Lr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Es&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==ts&&!z)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){const P=t.get("EXT_clip_control");P.clipControlEXT(P.LOWER_LEFT_EXT,P.ZERO_TO_ONE_EXT)}const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=x>0,L=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:S,maxFragmentUniforms:b,vertexTextures:N,maxSamples:L}}function Hv(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new js,a=new ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const x=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||x===null||x.length===0||o&&!p)o?d(null):l();else{const y=o?0:n,S=y*4;let b=m.clippingState||null;c.value=b,b=d(x,u,S,f);for(let N=0;N!==S;++N)b[N]=e[N];m.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,f,x){const v=h!==null?h.length:0;let p=null;if(v!==0){if(p=c.value,x!==!0||p===null){const m=f+v*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,b=f;S!==v;++S,b+=4)r.copy(h[S]).applyMatrix4(y,a),r.normal.toArray(p,b),p[b+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function Vv(i){let t=new WeakMap;function e(r,a){return a===eh?r.mapping=Er:a===nh&&(r.mapping=Tr),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===eh||a===nh)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Q2(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class P1 extends A1{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const _r=4,$p=[.125,.215,.35,.446,.526,.582],Lo=20,bd=new P1,Zp=new se;let Ed=null,Td=0,Ad=0,Rd=!1;const Co=(1+Math.sqrt(5))/2,lr=1/Co,Kp=[new k(-Co,lr,0),new k(Co,lr,0),new k(-lr,0,Co),new k(lr,0,Co),new k(0,Co,-lr),new k(0,Co,lr),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class Jp{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ed=this._renderer.getRenderTarget(),Td=this._renderer.getActiveCubeFace(),Ad=this._renderer.getActiveMipmapLevel(),Rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ed,Td,Ad),this._renderer.xr.enabled=Rd,t.scissorTest=!1,gc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Er||t.mapping===Tr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ed=this._renderer.getRenderTarget(),Td=this._renderer.getActiveCubeFace(),Ad=this._renderer.getActiveMipmapLevel(),Rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Bi,minFilter:Bi,generateMipmaps:!1,type:Lr,format:ki,colorSpace:co,depthBuffer:!1},s=jp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jp(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Gv(o)),this._blurMaterial=Wv(o,t,e)}return s}_compileMaterial(t){const e=new g(this._lodPlanes[0],t);this._renderer.compile(e,bd)}_sceneToCubeUV(t,e,n,s){const a=new ti(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Zp),d.toneMapping=no,d.autoClear=!1;const f=new _e({name:"PMREM.Background",side:ni,depthWrite:!1,depthTest:!1}),x=new g(new O,f);let v=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,v=!0):(f.color.copy(Zp),v=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):y===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const S=this._cubeSize;gc(s,y*S,m>2?S:0,S,S),d.setRenderTarget(s),v&&d.render(x,a),d.render(t,a)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Er||t.mapping===Tr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=tm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qp());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new g(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;gc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,bd)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Kp[(s-o-1)%Kp.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new g(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,x=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Lo-1),v=o/x,p=isFinite(o)?1+Math.floor(d*v):Lo;p>Lo&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Lo}`);const m=[];let y=0;for(let P=0;P<Lo;++P){const z=P/v,V=Math.exp(-z*z/2);m.push(V),P===0?y+=V:P<p&&(y+=2*V)}for(let P=0;P<m.length;P++)m[P]=m[P]/y;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:S}=this;u.dTheta.value=x,u.mipInt.value=S-n;const b=this._sizeLods[s],N=3*b*(s>S-_r?s-S+_r:0),L=4*(this._cubeSize-b);gc(e,N,L,3*b,2*b),c.setRenderTarget(e),c.render(h,bd)}}function Gv(i){const t=[],e=[],n=[];let s=i;const o=i-_r+1+$p.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-_r?c=$p[r-i+_r-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,x=6,v=3,p=2,m=1,y=new Float32Array(v*x*f),S=new Float32Array(p*x*f),b=new Float32Array(m*x*f);for(let L=0;L<f;L++){const P=L%3*2/3-1,z=L>2?0:-1,V=[P,z,0,P+2/3,z,0,P+2/3,z+1,0,P,z,0,P+2/3,z+1,0,P,z+1,0];y.set(V,v*x*L),S.set(u,p*x*L);const _=[L,L,L,L,L,L];b.set(_,m*x*L)}const N=new Dn;N.setAttribute("position",new _i(y,v)),N.setAttribute("uv",new _i(S,p)),N.setAttribute("faceIndex",new _i(b,m)),t.push(N),s>_r&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jp(i,t,e){const n=new ro(i,t,e);return n.texture.mapping=nl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Wv(i,t,e){const n=new Float32Array(Lo),s=new k(0,1,0);return new is({name:"SphericalGaussianBlur",defines:{n:Lo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Kh(),fragmentShader:`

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
		`,blending:eo,depthTest:!1,depthWrite:!1})}function Qp(){return new is({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kh(),fragmentShader:`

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
		`,blending:eo,depthTest:!1,depthWrite:!1})}function tm(){return new is({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:eo,depthTest:!1,depthWrite:!1})}function Kh(){return`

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
	`}function Xv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===eh||c===nh,d=c===Er||c===Tr;if(l||d){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Jp(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new Jp(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function qv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Fc("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Yv(i,t,e,n){const s={},o=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const x in u.attributes)t.remove(u.attributes[x]);for(const x in u.morphAttributes){const v=u.morphAttributes[x];for(let p=0,m=v.length;p<m;p++)t.remove(v[p])}u.removeEventListener("dispose",r),delete s[u.id];const f=o.get(u);f&&(t.remove(f),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function c(h){const u=h.attributes;for(const x in u)t.update(u[x],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const x in f){const v=f[x];for(let p=0,m=v.length;p<m;p++)t.update(v[p],i.ARRAY_BUFFER)}}function l(h){const u=[],f=h.index,x=h.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let S=0,b=y.length;S<b;S+=3){const N=y[S+0],L=y[S+1],P=y[S+2];u.push(N,L,L,P,P,N)}}else if(x!==void 0){const y=x.array;v=x.version;for(let S=0,b=y.length/3-1;S<b;S+=3){const N=S+0,L=S+1,P=S+2;u.push(N,L,L,P,P,N)}}else return;const p=new(x1(u)?b1:S1)(u,1);p.version=v;const m=o.get(h);m&&t.remove(m),o.set(h,p)}function d(h){const u=o.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return o.get(h)}return{get:a,update:c,getWireframeAttribute:d}}function $v(i,t,e){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function c(u,f){i.drawElements(n,f,o,u*r),e.update(f,n,1)}function l(u,f,x){x!==0&&(i.drawElementsInstanced(n,f,o,u*r,x),e.update(f,n,x))}function d(u,f,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,u,0,x);let p=0;for(let m=0;m<x;m++)p+=f[m];e.update(p,n,1)}function h(u,f,x,v){if(x===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)l(u[m]/r,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,u,0,v,0,x);let m=0;for(let y=0;y<x;y++)m+=f[y];for(let y=0;y<v.length;y++)e.update(m,n,v[y])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Zv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Kv(i,t,e){const n=new WeakMap,s=new qe;function o(r,a,c){const l=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let V=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",V)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let S=0;f===!0&&(S=1),x===!0&&(S=2),v===!0&&(S=3);let b=a.attributes.position.count*S,N=1;b>t.maxTextureSize&&(N=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const L=new Float32Array(b*N*4*h),P=new w1(L,b,N,h);P.type=ts,P.needsUpdate=!0;const z=S*4;for(let _=0;_<h;_++){const w=p[_],U=m[_],I=y[_],B=b*N*4*_;for(let q=0;q<w.count;q++){const G=q*z;f===!0&&(s.fromBufferAttribute(w,q),L[B+G+0]=s.x,L[B+G+1]=s.y,L[B+G+2]=s.z,L[B+G+3]=0),x===!0&&(s.fromBufferAttribute(U,q),L[B+G+4]=s.x,L[B+G+5]=s.y,L[B+G+6]=s.z,L[B+G+7]=0),v===!0&&(s.fromBufferAttribute(I,q),L[B+G+8]=s.x,L[B+G+9]=s.y,L[B+G+10]=s.z,L[B+G+11]=I.itemSize===4?s.w:1)}}u={count:h,texture:P,size:new Vt(b,N)},n.set(a,u),a.addEventListener("dispose",V)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const x=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function Jv(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,d=c.geometry,h=t.get(c,d);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class I1 extends Bn{constructor(t,e,n,s,o,r,a,c,l,d=vr){if(d!==vr&&d!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===vr&&(n=No),n===void 0&&d===Rr&&(n=Ar),super(null,s,o,r,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:li,this.minFilter=c!==void 0?c:li,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const L1=new Bn,em=new I1(1,1),D1=new w1,U1=new O2,N1=new R1,nm=[],im=[],sm=new Float32Array(16),om=new Float32Array(9),rm=new Float32Array(4);function Ur(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=nm[s];if(o===void 0&&(o=new Float32Array(s),nm[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function bn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function En(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sl(i,t){let e=im[t];e===void 0&&(e=new Int32Array(t),im[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function jv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Qv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2fv(this.addr,t),En(e,t)}}function tw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(bn(e,t))return;i.uniform3fv(this.addr,t),En(e,t)}}function ew(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4fv(this.addr,t),En(e,t)}}function nw(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),En(e,t)}else{if(bn(e,n))return;rm.set(n),i.uniformMatrix2fv(this.addr,!1,rm),En(e,n)}}function iw(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),En(e,t)}else{if(bn(e,n))return;om.set(n),i.uniformMatrix3fv(this.addr,!1,om),En(e,n)}}function sw(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(bn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),En(e,t)}else{if(bn(e,n))return;sm.set(n),i.uniformMatrix4fv(this.addr,!1,sm),En(e,n)}}function ow(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function rw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2iv(this.addr,t),En(e,t)}}function aw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3iv(this.addr,t),En(e,t)}}function cw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4iv(this.addr,t),En(e,t)}}function lw(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function dw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(bn(e,t))return;i.uniform2uiv(this.addr,t),En(e,t)}}function hw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(bn(e,t))return;i.uniform3uiv(this.addr,t),En(e,t)}}function uw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(bn(e,t))return;i.uniform4uiv(this.addr,t),En(e,t)}}function fw(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(em.compareFunction=_1,o=em):o=L1,e.setTexture2D(t||o,s)}function pw(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||U1,s)}function mw(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||N1,s)}function gw(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||D1,s)}function _w(i){switch(i){case 5126:return jv;case 35664:return Qv;case 35665:return tw;case 35666:return ew;case 35674:return nw;case 35675:return iw;case 35676:return sw;case 5124:case 35670:return ow;case 35667:case 35671:return rw;case 35668:case 35672:return aw;case 35669:case 35673:return cw;case 5125:return lw;case 36294:return dw;case 36295:return hw;case 36296:return uw;case 35678:case 36198:case 36298:case 36306:case 35682:return fw;case 35679:case 36299:case 36307:return pw;case 35680:case 36300:case 36308:case 36293:return mw;case 36289:case 36303:case 36311:case 36292:return gw}}function xw(i,t){i.uniform1fv(this.addr,t)}function vw(i,t){const e=Ur(t,this.size,2);i.uniform2fv(this.addr,e)}function ww(i,t){const e=Ur(t,this.size,3);i.uniform3fv(this.addr,e)}function yw(i,t){const e=Ur(t,this.size,4);i.uniform4fv(this.addr,e)}function Mw(i,t){const e=Ur(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Sw(i,t){const e=Ur(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function bw(i,t){const e=Ur(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ew(i,t){i.uniform1iv(this.addr,t)}function Tw(i,t){i.uniform2iv(this.addr,t)}function Aw(i,t){i.uniform3iv(this.addr,t)}function Rw(i,t){i.uniform4iv(this.addr,t)}function Cw(i,t){i.uniform1uiv(this.addr,t)}function Pw(i,t){i.uniform2uiv(this.addr,t)}function Iw(i,t){i.uniform3uiv(this.addr,t)}function Lw(i,t){i.uniform4uiv(this.addr,t)}function Dw(i,t,e){const n=this.cache,s=t.length,o=sl(e,s);bn(n,o)||(i.uniform1iv(this.addr,o),En(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||L1,o[r])}function Uw(i,t,e){const n=this.cache,s=t.length,o=sl(e,s);bn(n,o)||(i.uniform1iv(this.addr,o),En(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||U1,o[r])}function Nw(i,t,e){const n=this.cache,s=t.length,o=sl(e,s);bn(n,o)||(i.uniform1iv(this.addr,o),En(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||N1,o[r])}function Fw(i,t,e){const n=this.cache,s=t.length,o=sl(e,s);bn(n,o)||(i.uniform1iv(this.addr,o),En(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||D1,o[r])}function Ow(i){switch(i){case 5126:return xw;case 35664:return vw;case 35665:return ww;case 35666:return yw;case 35674:return Mw;case 35675:return Sw;case 35676:return bw;case 5124:case 35670:return Ew;case 35667:case 35671:return Tw;case 35668:case 35672:return Aw;case 35669:case 35673:return Rw;case 5125:return Cw;case 36294:return Pw;case 36295:return Iw;case 36296:return Lw;case 35678:case 36198:case 36298:case 36306:case 35682:return Dw;case 35679:case 36299:case 36307:return Uw;case 35680:case 36300:case 36308:case 36293:return Nw;case 36289:case 36303:case 36311:case 36292:return Fw}}class Bw{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=_w(e.type)}}class zw{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ow(e.type)}}class kw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Cd=/(\w+)(\])?(\[|\.)?/g;function am(i,t){i.seq.push(t),i.map[t.id]=t}function Hw(i,t,e){const n=i.name,s=n.length;for(Cd.lastIndex=0;;){const o=Cd.exec(n),r=Cd.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){am(e,l===void 0?new Bw(a,i,t):new zw(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new kw(a),am(e,h)),e=h}}}class Oc{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Hw(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function cm(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Vw=37297;let Gw=0;function Ww(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}function Xw(i){const t=We.getPrimaries(We.workingColorSpace),e=We.getPrimaries(i);let n;switch(t===e?n="":t===Yc&&e===qc?n="LinearDisplayP3ToLinearSRGB":t===qc&&e===Yc&&(n="LinearSRGBToLinearDisplayP3"),i){case co:case il:return[n,"LinearTransferOETF"];case ve:case Yh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function lm(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Ww(i.getShaderSource(t),r)}else return s}function qw(i,t){const e=Xw(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Yw(i,t){let e;switch(t){case Xg:e="Linear";break;case qg:e="Reinhard";break;case Yg:e="Cineon";break;case o1:e="ACESFilmic";break;case Zg:e="AgX";break;case Kg:e="Neutral";break;case $g:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const _c=new k;function $w(){We.getLuminanceCoefficients(_c);const i=_c.x.toFixed(4),t=_c.y.toFixed(4),e=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Zw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wa).join(`
`)}function Kw(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jw(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function wa(i){return i!==""}function dm(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function hm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const jw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lh(i){return i.replace(jw,ty)}const Qw=new Map;function ty(i,t){let e=we[t];if(e===void 0){const n=Qw.get(t);if(n!==void 0)e=we[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Lh(e)}const ey=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function um(i){return i.replace(ey,ny)}function ny(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function fm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function iy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===n1?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===i1?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===vs&&(t="SHADOWMAP_TYPE_VSM"),t}function sy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Er:case Tr:t="ENVMAP_TYPE_CUBE";break;case nl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function oy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Tr:t="ENVMAP_MODE_REFRACTION";break}return t}function ry(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case s1:t="ENVMAP_BLENDING_MULTIPLY";break;case Gg:t="ENVMAP_BLENDING_MIX";break;case Wg:t="ENVMAP_BLENDING_ADD";break}return t}function ay(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function cy(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=iy(e),l=sy(e),d=oy(e),h=ry(e),u=ay(e),f=Zw(e),x=Kw(o),v=s.createProgram();let p,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(wa).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(wa).join(`
`),m.length>0&&(m+=`
`)):(p=[fm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wa).join(`
`),m=[fm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==no?"#define TONE_MAPPING":"",e.toneMapping!==no?we.tonemapping_pars_fragment:"",e.toneMapping!==no?Yw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,qw("linearToOutputTexel",e.outputColorSpace),$w(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(wa).join(`
`)),r=Lh(r),r=dm(r,e),r=hm(r,e),a=Lh(a),a=dm(a,e),a=hm(a,e),r=um(r),a=um(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===Cp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=y+p+r,b=y+m+a,N=cm(s,s.VERTEX_SHADER,S),L=cm(s,s.FRAGMENT_SHADER,b);s.attachShader(v,N),s.attachShader(v,L),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(w){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(v).trim(),I=s.getShaderInfoLog(N).trim(),B=s.getShaderInfoLog(L).trim();let q=!0,G=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,N,L);else{const et=lm(s,N,"vertex"),$=lm(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+et+`
`+$)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(I===""||B==="")&&(G=!1);G&&(w.diagnostics={runnable:q,programLog:U,vertexShader:{log:I,prefix:p},fragmentShader:{log:B,prefix:m}})}s.deleteShader(N),s.deleteShader(L),z=new Oc(s,v),V=Jw(s,v)}let z;this.getUniforms=function(){return z===void 0&&P(this),z};let V;this.getAttributes=function(){return V===void 0&&P(this),V};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,Vw)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Gw++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=N,this.fragmentShader=L,this}let ly=0;class dy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new hy(t),e.set(t,n)),n}}class hy{constructor(t){this.id=ly++,this.code=t,this.usedTimes=0}}function uy(i,t,e,n,s,o,r){const a=new y1,c=new dy,l=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.reverseDepthBuffer,f=s.vertexTextures;let x=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,w,U,I,B){const q=I.fog,G=B.geometry,et=_.isMeshStandardMaterial?I.environment:null,$=(_.isMeshStandardMaterial?e:t).get(_.envMap||et),rt=$&&$.mapping===nl?$.image.height:null,mt=v[_.type];_.precision!==null&&(x=s.getMaxPrecision(_.precision),x!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",x,"instead."));const xt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ht=xt!==void 0?xt.length:0;let ne=0;G.morphAttributes.position!==void 0&&(ne=1),G.morphAttributes.normal!==void 0&&(ne=2),G.morphAttributes.color!==void 0&&(ne=3);let st,vt,Pt,Ut;if(mt){const le=Ji[mt];st=le.vertexShader,vt=le.fragmentShader}else st=_.vertexShader,vt=_.fragmentShader,c.update(_),Pt=c.getVertexShaderID(_),Ut=c.getFragmentShaderID(_);const oe=i.getRenderTarget(),jt=B.isInstancedMesh===!0,Ct=B.isBatchedMesh===!0,Dt=!!_.map,Gt=!!_.matcap,R=!!$,ft=!!_.aoMap,it=!!_.lightMap,at=!!_.bumpMap,ut=!!_.normalMap,Tt=!!_.displacementMap,It=!!_.emissiveMap,C=!!_.metalnessMap,E=!!_.roughnessMap,H=_.anisotropy>0,lt=_.clearcoat>0,Mt=_.dispersion>0,ht=_.iridescence>0,kt=_.sheen>0,Lt=_.transmission>0,dt=H&&!!_.anisotropyMap,pe=lt&&!!_.clearcoatMap,At=lt&&!!_.clearcoatNormalMap,gt=lt&&!!_.clearcoatRoughnessMap,ct=ht&&!!_.iridescenceMap,Et=ht&&!!_.iridescenceThicknessMap,St=kt&&!!_.sheenColorMap,$t=kt&&!!_.sheenRoughnessMap,Bt=!!_.specularMap,ue=!!_.specularColorMap,Y=!!_.specularIntensityMap,Rt=Lt&&!!_.transmissionMap,K=Lt&&!!_.thicknessMap,ot=!!_.gradientMap,wt=!!_.alphaMap,tt=_.alphaTest>0,bt=!!_.alphaHash,Xt=!!_.extensions;let ce=no;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(ce=i.toneMapping);const Jt={shaderID:mt,shaderType:_.type,shaderName:_.name,vertexShader:st,fragmentShader:vt,defines:_.defines,customVertexShaderID:Pt,customFragmentShaderID:Ut,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:x,batching:Ct,batchingColor:Ct&&B._colorsTexture!==null,instancing:jt,instancingColor:jt&&B.instanceColor!==null,instancingMorph:jt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:co,alphaToCoverage:!!_.alphaToCoverage,map:Dt,matcap:Gt,envMap:R,envMapMode:R&&$.mapping,envMapCubeUVHeight:rt,aoMap:ft,lightMap:it,bumpMap:at,normalMap:ut,displacementMap:f&&Tt,emissiveMap:It,normalMapObjectSpace:ut&&_.normalMapType===s2,normalMapTangentSpace:ut&&_.normalMapType===g1,metalnessMap:C,roughnessMap:E,anisotropy:H,anisotropyMap:dt,clearcoat:lt,clearcoatMap:pe,clearcoatNormalMap:At,clearcoatRoughnessMap:gt,dispersion:Mt,iridescence:ht,iridescenceMap:ct,iridescenceThicknessMap:Et,sheen:kt,sheenColorMap:St,sheenRoughnessMap:$t,specularMap:Bt,specularColorMap:ue,specularIntensityMap:Y,transmission:Lt,transmissionMap:Rt,thicknessMap:K,gradientMap:ot,opaque:_.transparent===!1&&_.blending===xr&&_.alphaToCoverage===!1,alphaMap:wt,alphaTest:tt,alphaHash:bt,combine:_.combine,mapUv:Dt&&p(_.map.channel),aoMapUv:ft&&p(_.aoMap.channel),lightMapUv:it&&p(_.lightMap.channel),bumpMapUv:at&&p(_.bumpMap.channel),normalMapUv:ut&&p(_.normalMap.channel),displacementMapUv:Tt&&p(_.displacementMap.channel),emissiveMapUv:It&&p(_.emissiveMap.channel),metalnessMapUv:C&&p(_.metalnessMap.channel),roughnessMapUv:E&&p(_.roughnessMap.channel),anisotropyMapUv:dt&&p(_.anisotropyMap.channel),clearcoatMapUv:pe&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:At&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:St&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:$t&&p(_.sheenRoughnessMap.channel),specularMapUv:Bt&&p(_.specularMap.channel),specularColorMapUv:ue&&p(_.specularColorMap.channel),specularIntensityMapUv:Y&&p(_.specularIntensityMap.channel),transmissionMapUv:Rt&&p(_.transmissionMap.channel),thicknessMapUv:K&&p(_.thicknessMap.channel),alphaMapUv:wt&&p(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ut||H),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!G.attributes.uv&&(Dt||wt),fog:!!q,useFog:_.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:u,skinning:B.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:ne,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:Dt&&_.map.isVideoTexture===!0&&We.getTransfer(_.map.colorSpace)===rn,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===De,flipSided:_.side===ni,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Xt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&_.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function y(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const U in _.defines)w.push(U),w.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(S(w,_),b(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function S(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function b(_,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.alphaToCoverage&&a.enable(20),_.push(a.mask)}function N(_){const w=v[_.type];let U;if(w){const I=Ji[w];U=T1.clone(I.uniforms)}else U=_.uniforms;return U}function L(_,w){let U;for(let I=0,B=d.length;I<B;I++){const q=d[I];if(q.cacheKey===w){U=q,++U.usedTimes;break}}return U===void 0&&(U=new cy(i,w,_,o),d.push(U)),U}function P(_){if(--_.usedTimes===0){const w=d.indexOf(_);d[w]=d[d.length-1],d.pop(),_.destroy()}}function z(_){c.remove(_)}function V(){c.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:N,acquireProgram:L,releaseProgram:P,releaseShaderCache:z,programs:d,dispose:V}}function fy(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function py(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function pm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function mm(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(h,u,f,x,v,p){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:u,material:f,groupOrder:x,renderOrder:h.renderOrder,z:v,group:p},i[t]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=f,m.groupOrder=x,m.renderOrder=h.renderOrder,m.z=v,m.group=p),t++,m}function a(h,u,f,x,v,p){const m=r(h,u,f,x,v,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(h,u,f,x,v,p){const m=r(h,u,f,x,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,u){e.length>1&&e.sort(h||py),n.length>1&&n.sort(u||pm),s.length>1&&s.sort(u||pm)}function d(){for(let h=t,u=i.length;h<u;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:d,sort:l}}function my(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new mm,i.set(n,[r])):s>=o.length?(r=new mm,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function gy(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new se};break;case"SpotLight":e={position:new k,direction:new k,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function _y(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let xy=0;function vy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function wy(i){const t=new gy,e=_y(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);const s=new k,o=new Ue,r=new Ue;function a(l){let d=0,h=0,u=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let f=0,x=0,v=0,p=0,m=0,y=0,S=0,b=0,N=0,L=0,P=0;l.sort(vy);for(let V=0,_=l.length;V<_;V++){const w=l[V],U=w.color,I=w.intensity,B=w.distance,q=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)d+=U.r*I,h+=U.g*I,u+=U.b*I;else if(w.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(w.sh.coefficients[G],I);P++}else if(w.isDirectionalLight){const G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const et=w.shadow,$=e.get(w);$.shadowIntensity=et.intensity,$.shadowBias=et.bias,$.shadowNormalBias=et.normalBias,$.shadowRadius=et.radius,$.shadowMapSize=et.mapSize,n.directionalShadow[f]=$,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=w.shadow.matrix,y++}n.directional[f]=G,f++}else if(w.isSpotLight){const G=t.get(w);G.position.setFromMatrixPosition(w.matrixWorld),G.color.copy(U).multiplyScalar(I),G.distance=B,G.coneCos=Math.cos(w.angle),G.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),G.decay=w.decay,n.spot[v]=G;const et=w.shadow;if(w.map&&(n.spotLightMap[N]=w.map,N++,et.updateMatrices(w),w.castShadow&&L++),n.spotLightMatrix[v]=et.matrix,w.castShadow){const $=e.get(w);$.shadowIntensity=et.intensity,$.shadowBias=et.bias,$.shadowNormalBias=et.normalBias,$.shadowRadius=et.radius,$.shadowMapSize=et.mapSize,n.spotShadow[v]=$,n.spotShadowMap[v]=q,b++}v++}else if(w.isRectAreaLight){const G=t.get(w);G.color.copy(U).multiplyScalar(I),G.halfWidth.set(w.width*.5,0,0),G.halfHeight.set(0,w.height*.5,0),n.rectArea[p]=G,p++}else if(w.isPointLight){const G=t.get(w);if(G.color.copy(w.color).multiplyScalar(w.intensity),G.distance=w.distance,G.decay=w.decay,w.castShadow){const et=w.shadow,$=e.get(w);$.shadowIntensity=et.intensity,$.shadowBias=et.bias,$.shadowNormalBias=et.normalBias,$.shadowRadius=et.radius,$.shadowMapSize=et.mapSize,$.shadowCameraNear=et.camera.near,$.shadowCameraFar=et.camera.far,n.pointShadow[x]=$,n.pointShadowMap[x]=q,n.pointShadowMatrix[x]=w.shadow.matrix,S++}n.point[x]=G,x++}else if(w.isHemisphereLight){const G=t.get(w);G.skyColor.copy(w.color).multiplyScalar(I),G.groundColor.copy(w.groundColor).multiplyScalar(I),n.hemi[m]=G,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const z=n.hash;(z.directionalLength!==f||z.pointLength!==x||z.spotLength!==v||z.rectAreaLength!==p||z.hemiLength!==m||z.numDirectionalShadows!==y||z.numPointShadows!==S||z.numSpotShadows!==b||z.numSpotMaps!==N||z.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=b+N-L,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=L,n.numLightProbes=P,z.directionalLength=f,z.pointLength=x,z.spotLength=v,z.rectAreaLength=p,z.hemiLength=m,z.numDirectionalShadows=y,z.numPointShadows=S,z.numSpotShadows=b,z.numSpotMaps=N,z.numLightProbes=P,n.version=xy++)}function c(l,d){let h=0,u=0,f=0,x=0,v=0;const p=d.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){const S=l[m];if(S.isDirectionalLight){const b=n.directional[h];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),h++}else if(S.isSpotLight){const b=n.spot[f];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(p),f++}else if(S.isRectAreaLight){const b=n.rectArea[x];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),r.identity(),o.copy(S.matrixWorld),o.premultiply(p),r.extractRotation(o),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),x++}else if(S.isPointLight){const b=n.point[u];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(p),u++}else if(S.isHemisphereLight){const b=n.hemi[v];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:n}}function gm(i){const t=new wy(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function o(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function yy(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new gm(i),t.set(s,[a])):o>=r.length?(a=new gm(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class My extends Dr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=n2,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Sy extends Dr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const by=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ey=`uniform sampler2D shadow_pass;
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
}`;function Ty(i,t,e){let n=new Zh;const s=new Vt,o=new Vt,r=new qe,a=new My({depthPacking:i2}),c=new Sy,l={},d=e.maxTextureSize,h={[oo]:ni,[ni]:oo,[De]:De},u=new is({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:by,fragmentShader:Ey}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const x=new Dn;x.setAttribute("position",new _i(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new g(x,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=n1;let m=this.type;this.render=function(L,P,z){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||L.length===0)return;const V=i.getRenderTarget(),_=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),U=i.state;U.setBlending(eo),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const I=m!==vs&&this.type===vs,B=m===vs&&this.type!==vs;for(let q=0,G=L.length;q<G;q++){const et=L[q],$=et.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const rt=$.getFrameExtents();if(s.multiply(rt),o.copy($.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/rt.x),s.x=o.x*rt.x,$.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/rt.y),s.y=o.y*rt.y,$.mapSize.y=o.y)),$.map===null||I===!0||B===!0){const xt=this.type!==vs?{minFilter:li,magFilter:li}:{};$.map!==null&&$.map.dispose(),$.map=new ro(s.x,s.y,xt),$.map.texture.name=et.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();const mt=$.getViewportCount();for(let xt=0;xt<mt;xt++){const Ht=$.getViewport(xt);r.set(o.x*Ht.x,o.y*Ht.y,o.x*Ht.z,o.y*Ht.w),U.viewport(r),$.updateMatrices(et,xt),n=$.getFrustum(),b(P,z,$.camera,et,this.type)}$.isPointLightShadow!==!0&&this.type===vs&&y($,z),$.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(V,_,w)};function y(L,P){const z=t.update(v);u.defines.VSM_SAMPLES!==L.blurSamples&&(u.defines.VSM_SAMPLES=L.blurSamples,f.defines.VSM_SAMPLES=L.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new ro(s.x,s.y)),u.uniforms.shadow_pass.value=L.map.texture,u.uniforms.resolution.value=L.mapSize,u.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(P,null,z,u,v,null),f.uniforms.shadow_pass.value=L.mapPass.texture,f.uniforms.resolution.value=L.mapSize,f.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(P,null,z,f,v,null)}function S(L,P,z,V){let _=null;const w=z.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(w!==void 0)_=w;else if(_=z.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const U=_.uuid,I=P.uuid;let B=l[U];B===void 0&&(B={},l[U]=B);let q=B[I];q===void 0&&(q=_.clone(),B[I]=q,P.addEventListener("dispose",N)),_=q}if(_.visible=P.visible,_.wireframe=P.wireframe,V===vs?_.side=P.shadowSide!==null?P.shadowSide:P.side:_.side=P.shadowSide!==null?P.shadowSide:h[P.side],_.alphaMap=P.alphaMap,_.alphaTest=P.alphaTest,_.map=P.map,_.clipShadows=P.clipShadows,_.clippingPlanes=P.clippingPlanes,_.clipIntersection=P.clipIntersection,_.displacementMap=P.displacementMap,_.displacementScale=P.displacementScale,_.displacementBias=P.displacementBias,_.wireframeLinewidth=P.wireframeLinewidth,_.linewidth=P.linewidth,z.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const U=i.properties.get(_);U.light=z}return _}function b(L,P,z,V,_){if(L.visible===!1)return;if(L.layers.test(P.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&_===vs)&&(!L.frustumCulled||n.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,L.matrixWorld);const I=t.update(L),B=L.material;if(Array.isArray(B)){const q=I.groups;for(let G=0,et=q.length;G<et;G++){const $=q[G],rt=B[$.materialIndex];if(rt&&rt.visible){const mt=S(L,rt,V,_);L.onBeforeShadow(i,L,P,z,I,mt,$),i.renderBufferDirect(z,null,I,mt,L,$),L.onAfterShadow(i,L,P,z,I,mt,$)}}}else if(B.visible){const q=S(L,B,V,_);L.onBeforeShadow(i,L,P,z,I,q,null),i.renderBufferDirect(z,null,I,q,L,null),L.onAfterShadow(i,L,P,z,I,q,null)}}const U=L.children;for(let I=0,B=U.length;I<B;I++)b(U[I],P,z,V,_)}function N(L){L.target.removeEventListener("dispose",N);for(const z in l){const V=l[z],_=L.target.uuid;_ in V&&(V[_].dispose(),delete V[_])}}}const Ay={[$d]:Zd,[Kd]:Qd,[Jd]:th,[br]:jd,[Zd]:$d,[Qd]:Kd,[th]:Jd,[jd]:br};function Ry(i){function t(){let Y=!1;const Rt=new qe;let K=null;const ot=new qe(0,0,0,0);return{setMask:function(wt){K!==wt&&!Y&&(i.colorMask(wt,wt,wt,wt),K=wt)},setLocked:function(wt){Y=wt},setClear:function(wt,tt,bt,Xt,ce){ce===!0&&(wt*=Xt,tt*=Xt,bt*=Xt),Rt.set(wt,tt,bt,Xt),ot.equals(Rt)===!1&&(i.clearColor(wt,tt,bt,Xt),ot.copy(Rt))},reset:function(){Y=!1,K=null,ot.set(-1,0,0,0)}}}function e(){let Y=!1,Rt=!1,K=null,ot=null,wt=null;return{setReversed:function(tt){Rt=tt},setTest:function(tt){tt?Pt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(tt){K!==tt&&!Y&&(i.depthMask(tt),K=tt)},setFunc:function(tt){if(Rt&&(tt=Ay[tt]),ot!==tt){switch(tt){case $d:i.depthFunc(i.NEVER);break;case Zd:i.depthFunc(i.ALWAYS);break;case Kd:i.depthFunc(i.LESS);break;case br:i.depthFunc(i.LEQUAL);break;case Jd:i.depthFunc(i.EQUAL);break;case jd:i.depthFunc(i.GEQUAL);break;case Qd:i.depthFunc(i.GREATER);break;case th:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=tt}},setLocked:function(tt){Y=tt},setClear:function(tt){wt!==tt&&(i.clearDepth(tt),wt=tt)},reset:function(){Y=!1,K=null,ot=null,wt=null}}}function n(){let Y=!1,Rt=null,K=null,ot=null,wt=null,tt=null,bt=null,Xt=null,ce=null;return{setTest:function(Jt){Y||(Jt?Pt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Jt){Rt!==Jt&&!Y&&(i.stencilMask(Jt),Rt=Jt)},setFunc:function(Jt,le,sn){(K!==Jt||ot!==le||wt!==sn)&&(i.stencilFunc(Jt,le,sn),K=Jt,ot=le,wt=sn)},setOp:function(Jt,le,sn){(tt!==Jt||bt!==le||Xt!==sn)&&(i.stencilOp(Jt,le,sn),tt=Jt,bt=le,Xt=sn)},setLocked:function(Jt){Y=Jt},setClear:function(Jt){ce!==Jt&&(i.clearStencil(Jt),ce=Jt)},reset:function(){Y=!1,Rt=null,K=null,ot=null,wt=null,tt=null,bt=null,Xt=null,ce=null}}}const s=new t,o=new e,r=new n,a=new WeakMap,c=new WeakMap;let l={},d={},h=new WeakMap,u=[],f=null,x=!1,v=null,p=null,m=null,y=null,S=null,b=null,N=null,L=new se(0,0,0),P=0,z=!1,V=null,_=null,w=null,U=null,I=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,G=0;const et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(et)[1]),q=G>=1):et.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),q=G>=2);let $=null,rt={};const mt=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),Ht=new qe().fromArray(mt),ne=new qe().fromArray(xt);function st(Y,Rt,K,ot){const wt=new Uint8Array(4),tt=i.createTexture();i.bindTexture(Y,tt),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bt=0;bt<K;bt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(Rt+bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return tt}const vt={};vt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),Pt(i.DEPTH_TEST),o.setFunc(br),it(!1),at(Ep),Pt(i.CULL_FACE),R(eo);function Pt(Y){l[Y]!==!0&&(i.enable(Y),l[Y]=!0)}function Ut(Y){l[Y]!==!1&&(i.disable(Y),l[Y]=!1)}function oe(Y,Rt){return d[Y]!==Rt?(i.bindFramebuffer(Y,Rt),d[Y]=Rt,Y===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Rt),Y===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function jt(Y,Rt){let K=u,ot=!1;if(Y){K=h.get(Rt),K===void 0&&(K=[],h.set(Rt,K));const wt=Y.textures;if(K.length!==wt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,bt=wt.length;tt<bt;tt++)K[tt]=i.COLOR_ATTACHMENT0+tt;K.length=wt.length,ot=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,ot=!0);ot&&i.drawBuffers(K)}function Ct(Y){return f!==Y?(i.useProgram(Y),f=Y,!0):!1}const Dt={[Io]:i.FUNC_ADD,[Tg]:i.FUNC_SUBTRACT,[Ag]:i.FUNC_REVERSE_SUBTRACT};Dt[Rg]=i.MIN,Dt[Cg]=i.MAX;const Gt={[Pg]:i.ZERO,[Ig]:i.ONE,[Lg]:i.SRC_COLOR,[qd]:i.SRC_ALPHA,[Bg]:i.SRC_ALPHA_SATURATE,[Fg]:i.DST_COLOR,[Ug]:i.DST_ALPHA,[Dg]:i.ONE_MINUS_SRC_COLOR,[Yd]:i.ONE_MINUS_SRC_ALPHA,[Og]:i.ONE_MINUS_DST_COLOR,[Ng]:i.ONE_MINUS_DST_ALPHA,[zg]:i.CONSTANT_COLOR,[kg]:i.ONE_MINUS_CONSTANT_COLOR,[Hg]:i.CONSTANT_ALPHA,[Vg]:i.ONE_MINUS_CONSTANT_ALPHA};function R(Y,Rt,K,ot,wt,tt,bt,Xt,ce,Jt){if(Y===eo){x===!0&&(Ut(i.BLEND),x=!1);return}if(x===!1&&(Pt(i.BLEND),x=!0),Y!==Eg){if(Y!==v||Jt!==z){if((p!==Io||S!==Io)&&(i.blendEquation(i.FUNC_ADD),p=Io,S=Io),Jt)switch(Y){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sr:i.blendFunc(i.ONE,i.ONE);break;case Tp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ap:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Sr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Tp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ap:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}m=null,y=null,b=null,N=null,L.set(0,0,0),P=0,v=Y,z=Jt}return}wt=wt||Rt,tt=tt||K,bt=bt||ot,(Rt!==p||wt!==S)&&(i.blendEquationSeparate(Dt[Rt],Dt[wt]),p=Rt,S=wt),(K!==m||ot!==y||tt!==b||bt!==N)&&(i.blendFuncSeparate(Gt[K],Gt[ot],Gt[tt],Gt[bt]),m=K,y=ot,b=tt,N=bt),(Xt.equals(L)===!1||ce!==P)&&(i.blendColor(Xt.r,Xt.g,Xt.b,ce),L.copy(Xt),P=ce),v=Y,z=!1}function ft(Y,Rt){Y.side===De?Ut(i.CULL_FACE):Pt(i.CULL_FACE);let K=Y.side===ni;Rt&&(K=!K),it(K),Y.blending===xr&&Y.transparent===!1?R(eo):R(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),s.setMask(Y.colorWrite);const ot=Y.stencilWrite;r.setTest(ot),ot&&(r.setMask(Y.stencilWriteMask),r.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),r.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Tt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Pt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(Y){V!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),V=Y)}function at(Y){Y!==Sg?(Pt(i.CULL_FACE),Y!==_&&(Y===Ep?i.cullFace(i.BACK):Y===bg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),_=Y}function ut(Y){Y!==w&&(q&&i.lineWidth(Y),w=Y)}function Tt(Y,Rt,K){Y?(Pt(i.POLYGON_OFFSET_FILL),(U!==Rt||I!==K)&&(i.polygonOffset(Rt,K),U=Rt,I=K)):Ut(i.POLYGON_OFFSET_FILL)}function It(Y){Y?Pt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function C(Y){Y===void 0&&(Y=i.TEXTURE0+B-1),$!==Y&&(i.activeTexture(Y),$=Y)}function E(Y,Rt,K){K===void 0&&($===null?K=i.TEXTURE0+B-1:K=$);let ot=rt[K];ot===void 0&&(ot={type:void 0,texture:void 0},rt[K]=ot),(ot.type!==Y||ot.texture!==Rt)&&($!==K&&(i.activeTexture(K),$=K),i.bindTexture(Y,Rt||vt[Y]),ot.type=Y,ot.texture=Rt)}function H(){const Y=rt[$];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function lt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Mt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ht(){try{i.texSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function kt(){try{i.texSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function dt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function pe(){try{i.texStorage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function At(){try{i.texStorage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function gt(){try{i.texImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ct(){try{i.texImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Et(Y){Ht.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),Ht.copy(Y))}function St(Y){ne.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),ne.copy(Y))}function $t(Y,Rt){let K=c.get(Rt);K===void 0&&(K=new WeakMap,c.set(Rt,K));let ot=K.get(Y);ot===void 0&&(ot=i.getUniformBlockIndex(Rt,Y.name),K.set(Y,ot))}function Bt(Y,Rt){const ot=c.get(Rt).get(Y);a.get(Rt)!==ot&&(i.uniformBlockBinding(Rt,ot,Y.__bindingPointIndex),a.set(Rt,ot))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},$=null,rt={},d={},h=new WeakMap,u=[],f=null,x=!1,v=null,p=null,m=null,y=null,S=null,b=null,N=null,L=new se(0,0,0),P=0,z=!1,V=null,_=null,w=null,U=null,I=null,Ht.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:Pt,disable:Ut,bindFramebuffer:oe,drawBuffers:jt,useProgram:Ct,setBlending:R,setMaterial:ft,setFlipSided:it,setCullFace:at,setLineWidth:ut,setPolygonOffset:Tt,setScissorTest:It,activeTexture:C,bindTexture:E,unbindTexture:H,compressedTexImage2D:lt,compressedTexImage3D:Mt,texImage2D:gt,texImage3D:ct,updateUBOMapping:$t,uniformBlockBinding:Bt,texStorage2D:pe,texStorage3D:At,texSubImage2D:ht,texSubImage3D:kt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:dt,scissor:Et,viewport:St,reset:ue}}function _m(i,t,e,n){const s=Cy(n);switch(e){case d1:return i*t;case u1:return i*t;case f1:return i*t*2;case Vh:return i*t/s.components*s.byteLength;case Gh:return i*t/s.components*s.byteLength;case p1:return i*t*2/s.components*s.byteLength;case Wh:return i*t*2/s.components*s.byteLength;case h1:return i*t*3/s.components*s.byteLength;case ki:return i*t*4/s.components*s.byteLength;case Xh:return i*t*4/s.components*s.byteLength;case Ic:case Lc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dc:case Uc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oh:case ah:return Math.max(i,16)*Math.max(t,8)/4;case sh:case rh:return Math.max(i,8)*Math.max(t,8)/2;case ch:case lh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case hh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case uh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case fh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ph:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case mh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case gh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case _h:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case vh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case wh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case yh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Mh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Sh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Nc:case Eh:case Th:return Math.ceil(i/4)*Math.ceil(t/4)*16;case m1:case Ah:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Rh:case Ch:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cy(i){switch(i){case Es:case a1:return{byteLength:1,components:1};case Ca:case c1:case Lr:return{byteLength:2,components:1};case kh:case Hh:return{byteLength:2,components:4};case No:case zh:case ts:return{byteLength:4,components:1};case l1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Py(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Vt,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,E){return f?new OffscreenCanvas(C,E):Pa("canvas")}function v(C,E,H){let lt=1;const Mt=It(C);if((Mt.width>H||Mt.height>H)&&(lt=H/Math.max(Mt.width,Mt.height)),lt<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const ht=Math.floor(lt*Mt.width),kt=Math.floor(lt*Mt.height);h===void 0&&(h=x(ht,kt));const Lt=E?x(ht,kt):h;return Lt.width=ht,Lt.height=kt,Lt.getContext("2d").drawImage(C,0,0,ht,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+ht+"x"+kt+")."),Lt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),C;return C}function p(C){return C.generateMipmaps&&C.minFilter!==li&&C.minFilter!==Bi}function m(C){i.generateMipmap(C)}function y(C,E,H,lt,Mt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let ht=E;if(E===i.RED&&(H===i.FLOAT&&(ht=i.R32F),H===i.HALF_FLOAT&&(ht=i.R16F),H===i.UNSIGNED_BYTE&&(ht=i.R8)),E===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(ht=i.R8UI),H===i.UNSIGNED_SHORT&&(ht=i.R16UI),H===i.UNSIGNED_INT&&(ht=i.R32UI),H===i.BYTE&&(ht=i.R8I),H===i.SHORT&&(ht=i.R16I),H===i.INT&&(ht=i.R32I)),E===i.RG&&(H===i.FLOAT&&(ht=i.RG32F),H===i.HALF_FLOAT&&(ht=i.RG16F),H===i.UNSIGNED_BYTE&&(ht=i.RG8)),E===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(ht=i.RG8UI),H===i.UNSIGNED_SHORT&&(ht=i.RG16UI),H===i.UNSIGNED_INT&&(ht=i.RG32UI),H===i.BYTE&&(ht=i.RG8I),H===i.SHORT&&(ht=i.RG16I),H===i.INT&&(ht=i.RG32I)),E===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),H===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),H===i.UNSIGNED_INT&&(ht=i.RGB32UI),H===i.BYTE&&(ht=i.RGB8I),H===i.SHORT&&(ht=i.RGB16I),H===i.INT&&(ht=i.RGB32I)),E===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),H===i.UNSIGNED_INT&&(ht=i.RGBA32UI),H===i.BYTE&&(ht=i.RGBA8I),H===i.SHORT&&(ht=i.RGBA16I),H===i.INT&&(ht=i.RGBA32I)),E===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),E===i.RGBA){const kt=Mt?Xc:We.getTransfer(lt);H===i.FLOAT&&(ht=i.RGBA32F),H===i.HALF_FLOAT&&(ht=i.RGBA16F),H===i.UNSIGNED_BYTE&&(ht=kt===rn?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function S(C,E){let H;return C?E===null||E===No||E===Ar?H=i.DEPTH24_STENCIL8:E===ts?H=i.DEPTH32F_STENCIL8:E===Ca&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===No||E===Ar?H=i.DEPTH_COMPONENT24:E===ts?H=i.DEPTH_COMPONENT32F:E===Ca&&(H=i.DEPTH_COMPONENT16),H}function b(C,E){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==li&&C.minFilter!==Bi?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function N(C){const E=C.target;E.removeEventListener("dispose",N),P(E),E.isVideoTexture&&d.delete(E)}function L(C){const E=C.target;E.removeEventListener("dispose",L),V(E)}function P(C){const E=n.get(C);if(E.__webglInit===void 0)return;const H=C.source,lt=u.get(H);if(lt){const Mt=lt[E.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&z(C),Object.keys(lt).length===0&&u.delete(H)}n.remove(C)}function z(C){const E=n.get(C);i.deleteTexture(E.__webglTexture);const H=C.source,lt=u.get(H);delete lt[E.__cacheKey],r.memory.textures--}function V(C){const E=n.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(E.__webglFramebuffer[lt]))for(let Mt=0;Mt<E.__webglFramebuffer[lt].length;Mt++)i.deleteFramebuffer(E.__webglFramebuffer[lt][Mt]);else i.deleteFramebuffer(E.__webglFramebuffer[lt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[lt])}else{if(Array.isArray(E.__webglFramebuffer))for(let lt=0;lt<E.__webglFramebuffer.length;lt++)i.deleteFramebuffer(E.__webglFramebuffer[lt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let lt=0;lt<E.__webglColorRenderbuffer.length;lt++)E.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[lt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const H=C.textures;for(let lt=0,Mt=H.length;lt<Mt;lt++){const ht=n.get(H[lt]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),r.memory.textures--),n.remove(H[lt])}n.remove(C)}let _=0;function w(){_=0}function U(){const C=_;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),_+=1,C}function I(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function B(C,E){const H=n.get(C);if(C.isVideoTexture&&ut(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){const lt=C.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(H,C,E);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+E)}function q(C,E){const H=n.get(C);if(C.version>0&&H.__version!==C.version){ne(H,C,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+E)}function G(C,E){const H=n.get(C);if(C.version>0&&H.__version!==C.version){ne(H,C,E);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+E)}function et(C,E){const H=n.get(C);if(C.version>0&&H.__version!==C.version){st(H,C,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+E)}const $={[Xe]:i.REPEAT,[Xn]:i.CLAMP_TO_EDGE,[ih]:i.MIRRORED_REPEAT},rt={[li]:i.NEAREST,[Jg]:i.NEAREST_MIPMAP_NEAREST,[Ja]:i.NEAREST_MIPMAP_LINEAR,[Bi]:i.LINEAR,[ed]:i.LINEAR_MIPMAP_NEAREST,[Do]:i.LINEAR_MIPMAP_LINEAR},mt={[o2]:i.NEVER,[h2]:i.ALWAYS,[r2]:i.LESS,[_1]:i.LEQUAL,[a2]:i.EQUAL,[d2]:i.GEQUAL,[c2]:i.GREATER,[l2]:i.NOTEQUAL};function xt(C,E){if(E.type===ts&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Bi||E.magFilter===ed||E.magFilter===Ja||E.magFilter===Do||E.minFilter===Bi||E.minFilter===ed||E.minFilter===Ja||E.minFilter===Do)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,$[E.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,$[E.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,$[E.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,rt[E.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,rt[E.minFilter]),E.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,mt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===li||E.minFilter!==Ja&&E.minFilter!==Do||E.type===ts&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ht(C,E){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",N));const lt=E.source;let Mt=u.get(lt);Mt===void 0&&(Mt={},u.set(lt,Mt));const ht=I(E);if(ht!==C.__cacheKey){Mt[ht]===void 0&&(Mt[ht]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,H=!0),Mt[ht].usedTimes++;const kt=Mt[C.__cacheKey];kt!==void 0&&(Mt[C.__cacheKey].usedTimes--,kt.usedTimes===0&&z(E)),C.__cacheKey=ht,C.__webglTexture=Mt[ht].texture}return H}function ne(C,E,H){let lt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(lt=i.TEXTURE_3D);const Mt=Ht(C,E),ht=E.source;e.bindTexture(lt,C.__webglTexture,i.TEXTURE0+H);const kt=n.get(ht);if(ht.version!==kt.__version||Mt===!0){e.activeTexture(i.TEXTURE0+H);const Lt=We.getPrimaries(We.workingColorSpace),dt=E.colorSpace===to?null:We.getPrimaries(E.colorSpace),pe=E.colorSpace===to||Lt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let At=v(E.image,!1,s.maxTextureSize);At=Tt(E,At);const gt=o.convert(E.format,E.colorSpace),ct=o.convert(E.type);let Et=y(E.internalFormat,gt,ct,E.colorSpace,E.isVideoTexture);xt(lt,E);let St;const $t=E.mipmaps,Bt=E.isVideoTexture!==!0,ue=kt.__version===void 0||Mt===!0,Y=ht.dataReady,Rt=b(E,At);if(E.isDepthTexture)Et=S(E.format===Rr,E.type),ue&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Et,At.width,At.height):e.texImage2D(i.TEXTURE_2D,0,Et,At.width,At.height,0,gt,ct,null));else if(E.isDataTexture)if($t.length>0){Bt&&ue&&e.texStorage2D(i.TEXTURE_2D,Rt,Et,$t[0].width,$t[0].height);for(let K=0,ot=$t.length;K<ot;K++)St=$t[K],Bt?Y&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,St.width,St.height,gt,ct,St.data):e.texImage2D(i.TEXTURE_2D,K,Et,St.width,St.height,0,gt,ct,St.data);E.generateMipmaps=!1}else Bt?(ue&&e.texStorage2D(i.TEXTURE_2D,Rt,Et,At.width,At.height),Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At.width,At.height,gt,ct,At.data)):e.texImage2D(i.TEXTURE_2D,0,Et,At.width,At.height,0,gt,ct,At.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Bt&&ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Et,$t[0].width,$t[0].height,At.depth);for(let K=0,ot=$t.length;K<ot;K++)if(St=$t[K],E.format!==ki)if(gt!==null)if(Bt){if(Y)if(E.layerUpdates.size>0){const wt=_m(St.width,St.height,E.format,E.type);for(const tt of E.layerUpdates){const bt=St.data.subarray(tt*wt/St.data.BYTES_PER_ELEMENT,(tt+1)*wt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,tt,St.width,St.height,1,gt,bt,0,0)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,St.width,St.height,At.depth,gt,St.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Et,St.width,St.height,At.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?Y&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,St.width,St.height,At.depth,gt,ct,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Et,St.width,St.height,At.depth,0,gt,ct,St.data)}else{Bt&&ue&&e.texStorage2D(i.TEXTURE_2D,Rt,Et,$t[0].width,$t[0].height);for(let K=0,ot=$t.length;K<ot;K++)St=$t[K],E.format!==ki?gt!==null?Bt?Y&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,St.width,St.height,gt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Et,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?Y&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,St.width,St.height,gt,ct,St.data):e.texImage2D(i.TEXTURE_2D,K,Et,St.width,St.height,0,gt,ct,St.data)}else if(E.isDataArrayTexture)if(Bt){if(ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Et,At.width,At.height,At.depth),Y)if(E.layerUpdates.size>0){const K=_m(At.width,At.height,E.format,E.type);for(const ot of E.layerUpdates){const wt=At.data.subarray(ot*K/At.data.BYTES_PER_ELEMENT,(ot+1)*K/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,At.width,At.height,1,gt,ct,wt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,gt,ct,At.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,At.width,At.height,At.depth,0,gt,ct,At.data);else if(E.isData3DTexture)Bt?(ue&&e.texStorage3D(i.TEXTURE_3D,Rt,Et,At.width,At.height,At.depth),Y&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,gt,ct,At.data)):e.texImage3D(i.TEXTURE_3D,0,Et,At.width,At.height,At.depth,0,gt,ct,At.data);else if(E.isFramebufferTexture){if(ue)if(Bt)e.texStorage2D(i.TEXTURE_2D,Rt,Et,At.width,At.height);else{let K=At.width,ot=At.height;for(let wt=0;wt<Rt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Et,K,ot,0,gt,ct,null),K>>=1,ot>>=1}}else if($t.length>0){if(Bt&&ue){const K=It($t[0]);e.texStorage2D(i.TEXTURE_2D,Rt,Et,K.width,K.height)}for(let K=0,ot=$t.length;K<ot;K++)St=$t[K],Bt?Y&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,gt,ct,St):e.texImage2D(i.TEXTURE_2D,K,Et,gt,ct,St);E.generateMipmaps=!1}else if(Bt){if(ue){const K=It(At);e.texStorage2D(i.TEXTURE_2D,Rt,Et,K.width,K.height)}Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,ct,At)}else e.texImage2D(i.TEXTURE_2D,0,Et,gt,ct,At);p(E)&&m(lt),kt.__version=ht.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function st(C,E,H){if(E.image.length!==6)return;const lt=Ht(C,E),Mt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);const ht=n.get(Mt);if(Mt.version!==ht.__version||lt===!0){e.activeTexture(i.TEXTURE0+H);const kt=We.getPrimaries(We.workingColorSpace),Lt=E.colorSpace===to?null:We.getPrimaries(E.colorSpace),dt=E.colorSpace===to||kt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const pe=E.isCompressedTexture||E.image[0].isCompressedTexture,At=E.image[0]&&E.image[0].isDataTexture,gt=[];for(let ot=0;ot<6;ot++)!pe&&!At?gt[ot]=v(E.image[ot],!0,s.maxCubemapSize):gt[ot]=At?E.image[ot].image:E.image[ot],gt[ot]=Tt(E,gt[ot]);const ct=gt[0],Et=o.convert(E.format,E.colorSpace),St=o.convert(E.type),$t=y(E.internalFormat,Et,St,E.colorSpace),Bt=E.isVideoTexture!==!0,ue=ht.__version===void 0||lt===!0,Y=Mt.dataReady;let Rt=b(E,ct);xt(i.TEXTURE_CUBE_MAP,E);let K;if(pe){Bt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,$t,ct.width,ct.height);for(let ot=0;ot<6;ot++){K=gt[ot].mipmaps;for(let wt=0;wt<K.length;wt++){const tt=K[wt];E.format!==ki?Et!==null?Bt?Y&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,0,0,tt.width,tt.height,Et,tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,$t,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,0,0,tt.width,tt.height,Et,St,tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,$t,tt.width,tt.height,0,Et,St,tt.data)}}}else{if(K=E.mipmaps,Bt&&ue){K.length>0&&Rt++;const ot=It(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,$t,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(At){Bt?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,gt[ot].width,gt[ot].height,Et,St,gt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,$t,gt[ot].width,gt[ot].height,0,Et,St,gt[ot].data);for(let wt=0;wt<K.length;wt++){const bt=K[wt].image[ot].image;Bt?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,0,0,bt.width,bt.height,Et,St,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,$t,bt.width,bt.height,0,Et,St,bt.data)}}else{Bt?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Et,St,gt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,$t,Et,St,gt[ot]);for(let wt=0;wt<K.length;wt++){const tt=K[wt];Bt?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,0,0,Et,St,tt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,$t,Et,St,tt.image[ot])}}}p(E)&&m(i.TEXTURE_CUBE_MAP),ht.__version=Mt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function vt(C,E,H,lt,Mt,ht){const kt=o.convert(H.format,H.colorSpace),Lt=o.convert(H.type),dt=y(H.internalFormat,kt,Lt,H.colorSpace);if(!n.get(E).__hasExternalTextures){const At=Math.max(1,E.width>>ht),gt=Math.max(1,E.height>>ht);Mt===i.TEXTURE_3D||Mt===i.TEXTURE_2D_ARRAY?e.texImage3D(Mt,ht,dt,At,gt,E.depth,0,kt,Lt,null):e.texImage2D(Mt,ht,dt,At,gt,0,kt,Lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),at(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,Mt,n.get(H).__webglTexture,0,it(E)):(Mt===i.TEXTURE_2D||Mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,Mt,n.get(H).__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(C,E,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),E.depthBuffer){const lt=E.depthTexture,Mt=lt&&lt.isDepthTexture?lt.type:null,ht=S(E.stencilBuffer,Mt),kt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=it(E);at(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,ht,E.width,E.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,ht,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ht,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,C)}else{const lt=E.textures;for(let Mt=0;Mt<lt.length;Mt++){const ht=lt[Mt],kt=o.convert(ht.format,ht.colorSpace),Lt=o.convert(ht.type),dt=y(ht.internalFormat,kt,Lt,ht.colorSpace),pe=it(E);H&&at(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,dt,E.width,E.height):at(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,dt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,dt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),B(E.depthTexture,0);const lt=n.get(E.depthTexture).__webglTexture,Mt=it(E);if(E.depthTexture.format===vr)at(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(E.depthTexture.format===Rr)at(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function oe(C){const E=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const lt=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),lt){const Mt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,lt.removeEventListener("dispose",Mt)};lt.addEventListener("dispose",Mt),E.__depthDisposeCallback=Mt}E.__boundDepthTexture=lt}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Ut(E.__webglFramebuffer,C)}else if(H){E.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[lt]),E.__webglDepthbuffer[lt]===void 0)E.__webglDepthbuffer[lt]=i.createRenderbuffer(),Pt(E.__webglDepthbuffer[lt],C,!1);else{const Mt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,ht)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Pt(E.__webglDepthbuffer,C,!1);else{const lt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(C,E,H){const lt=n.get(C);E!==void 0&&vt(lt.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&oe(C)}function Ct(C){const E=C.texture,H=n.get(C),lt=n.get(E);C.addEventListener("dispose",L);const Mt=C.textures,ht=C.isWebGLCubeRenderTarget===!0,kt=Mt.length>1;if(kt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=E.version,r.memory.textures++),ht){H.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer[Lt]=[];for(let dt=0;dt<E.mipmaps.length;dt++)H.__webglFramebuffer[Lt][dt]=i.createFramebuffer()}else H.__webglFramebuffer[Lt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){H.__webglFramebuffer=[];for(let Lt=0;Lt<E.mipmaps.length;Lt++)H.__webglFramebuffer[Lt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(kt)for(let Lt=0,dt=Mt.length;Lt<dt;Lt++){const pe=n.get(Mt[Lt]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&at(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Lt=0;Lt<Mt.length;Lt++){const dt=Mt[Lt];H.__webglColorRenderbuffer[Lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Lt]);const pe=o.convert(dt.format,dt.colorSpace),At=o.convert(dt.type),gt=y(dt.internalFormat,pe,At,dt.colorSpace,C.isXRRenderTarget===!0),ct=it(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,gt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,H.__webglColorRenderbuffer[Lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),xt(i.TEXTURE_CUBE_MAP,E);for(let Lt=0;Lt<6;Lt++)if(E.mipmaps&&E.mipmaps.length>0)for(let dt=0;dt<E.mipmaps.length;dt++)vt(H.__webglFramebuffer[Lt][dt],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,dt);else vt(H.__webglFramebuffer[Lt],C,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);p(E)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let Lt=0,dt=Mt.length;Lt<dt;Lt++){const pe=Mt[Lt],At=n.get(pe);e.bindTexture(i.TEXTURE_2D,At.__webglTexture),xt(i.TEXTURE_2D,pe),vt(H.__webglFramebuffer,C,pe,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,0),p(pe)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Lt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Lt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Lt,lt.__webglTexture),xt(Lt,E),E.mipmaps&&E.mipmaps.length>0)for(let dt=0;dt<E.mipmaps.length;dt++)vt(H.__webglFramebuffer[dt],C,E,i.COLOR_ATTACHMENT0,Lt,dt);else vt(H.__webglFramebuffer,C,E,i.COLOR_ATTACHMENT0,Lt,0);p(E)&&m(Lt),e.unbindTexture()}C.depthBuffer&&oe(C)}function Dt(C){const E=C.textures;for(let H=0,lt=E.length;H<lt;H++){const Mt=E[H];if(p(Mt)){const ht=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,kt=n.get(Mt).__webglTexture;e.bindTexture(ht,kt),m(ht),e.unbindTexture()}}}const Gt=[],R=[];function ft(C){if(C.samples>0){if(at(C)===!1){const E=C.textures,H=C.width,lt=C.height;let Mt=i.COLOR_BUFFER_BIT;const ht=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(C),Lt=E.length>1;if(Lt)for(let dt=0;dt<E.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let dt=0;dt<E.length;dt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(Mt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(Mt|=i.STENCIL_BUFFER_BIT)),Lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[dt]);const pe=n.get(E[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,H,lt,0,0,H,lt,Mt,i.NEAREST),c===!0&&(Gt.length=0,R.length=0,Gt.push(i.COLOR_ATTACHMENT0+dt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Gt.push(ht),R.push(ht),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Lt)for(let dt=0;dt<E.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,kt.__webglColorRenderbuffer[dt]);const pe=n.get(E[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,pe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const E=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function it(C){return Math.min(s.maxSamples,C.samples)}function at(C){const E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ut(C){const E=r.render.frame;d.get(C)!==E&&(d.set(C,E),C.update())}function Tt(C,E){const H=C.colorSpace,lt=C.format,Mt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==co&&H!==to&&(We.getTransfer(H)===rn?(lt!==ki||Mt!==Es)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),E}function It(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=w,this.setTexture2D=B,this.setTexture2DArray=q,this.setTexture3D=G,this.setTextureCube=et,this.rebindTextures=jt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=at}function Iy(i,t){function e(n,s=to){let o;const r=We.getTransfer(s);if(n===Es)return i.UNSIGNED_BYTE;if(n===kh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Hh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===l1)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===a1)return i.BYTE;if(n===c1)return i.SHORT;if(n===Ca)return i.UNSIGNED_SHORT;if(n===zh)return i.INT;if(n===No)return i.UNSIGNED_INT;if(n===ts)return i.FLOAT;if(n===Lr)return i.HALF_FLOAT;if(n===d1)return i.ALPHA;if(n===h1)return i.RGB;if(n===ki)return i.RGBA;if(n===u1)return i.LUMINANCE;if(n===f1)return i.LUMINANCE_ALPHA;if(n===vr)return i.DEPTH_COMPONENT;if(n===Rr)return i.DEPTH_STENCIL;if(n===Vh)return i.RED;if(n===Gh)return i.RED_INTEGER;if(n===p1)return i.RG;if(n===Wh)return i.RG_INTEGER;if(n===Xh)return i.RGBA_INTEGER;if(n===Ic||n===Lc||n===Dc||n===Uc)if(r===rn)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Ic)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Ic)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===sh||n===oh||n===rh||n===ah)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===sh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===rh)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ah)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ch||n===lh||n===dh)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===ch||n===lh)return r===rn?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===dh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hh||n===uh||n===fh||n===ph||n===mh||n===gh||n===_h||n===xh||n===vh||n===wh||n===yh||n===Mh||n===Sh||n===bh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===hh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===uh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===fh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ph)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===mh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===gh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===_h)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===xh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===vh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===wh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===yh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Mh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Sh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nc||n===Eh||n===Th)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Nc)return r===rn?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Eh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Th)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===m1||n===Ah||n===Rh||n===Ch)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Nc)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Ah)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Rh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ch)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ar?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Ly extends ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Yt extends yn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Dy={type:"move"};class Pd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,x=.005;l.inputState.pinching&&u>f+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Dy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Uy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ny=`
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

}`;class Fy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Bn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new is({vertexShader:Uy,fragmentShader:Ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new g(new Te(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Oy extends Oo{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,x=null;const v=new Fy,p=e.getContextAttributes();let m=null,y=null;const S=[],b=[],N=new Vt;let L=null;const P=new ti;P.layers.enable(1),P.viewport=new qe;const z=new ti;z.layers.enable(2),z.viewport=new qe;const V=[P,z],_=new Ly;_.layers.enable(1),_.layers.enable(2);let w=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let vt=S[st];return vt===void 0&&(vt=new Pd,S[st]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(st){let vt=S[st];return vt===void 0&&(vt=new Pd,S[st]=vt),vt.getGripSpace()},this.getHand=function(st){let vt=S[st];return vt===void 0&&(vt=new Pd,S[st]=vt),vt.getHandSpace()};function I(st){const vt=b.indexOf(st.inputSource);if(vt===-1)return;const Pt=S[vt];Pt!==void 0&&(Pt.update(st.inputSource,st.frame,l||r),Pt.dispatchEvent({type:st.type,data:st.inputSource}))}function B(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",q);for(let st=0;st<S.length;st++){const vt=b[st];vt!==null&&(b[st]=null,S[st].disconnect(vt))}w=null,U=null,v.reset(),t.setRenderTarget(m),f=null,u=null,h=null,s=null,y=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){o=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(st){l=st},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",B),s.addEventListener("inputsourceschange",q),p.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(N),s.renderState.layers===void 0){const vt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new ro(f.framebufferWidth,f.framebufferHeight,{format:ki,type:Es,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let vt=null,Pt=null,Ut=null;p.depth&&(Ut=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=p.stencil?Rr:vr,Pt=p.stencil?Ar:No);const oe={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:o};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(oe),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new ro(u.textureWidth,u.textureHeight,{format:ki,type:Es,depthTexture:new I1(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(st){for(let vt=0;vt<st.removed.length;vt++){const Pt=st.removed[vt],Ut=b.indexOf(Pt);Ut>=0&&(b[Ut]=null,S[Ut].disconnect(Pt))}for(let vt=0;vt<st.added.length;vt++){const Pt=st.added[vt];let Ut=b.indexOf(Pt);if(Ut===-1){for(let jt=0;jt<S.length;jt++)if(jt>=b.length){b.push(Pt),Ut=jt;break}else if(b[jt]===null){b[jt]=Pt,Ut=jt;break}if(Ut===-1)break}const oe=S[Ut];oe&&oe.connect(Pt)}}const G=new k,et=new k;function $(st,vt,Pt){G.setFromMatrixPosition(vt.matrixWorld),et.setFromMatrixPosition(Pt.matrixWorld);const Ut=G.distanceTo(et),oe=vt.projectionMatrix.elements,jt=Pt.projectionMatrix.elements,Ct=oe[14]/(oe[10]-1),Dt=oe[14]/(oe[10]+1),Gt=(oe[9]+1)/oe[5],R=(oe[9]-1)/oe[5],ft=(oe[8]-1)/oe[0],it=(jt[8]+1)/jt[0],at=Ct*ft,ut=Ct*it,Tt=Ut/(-ft+it),It=Tt*-ft;if(vt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(It),st.translateZ(Tt),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),oe[10]===-1)st.projectionMatrix.copy(vt.projectionMatrix),st.projectionMatrixInverse.copy(vt.projectionMatrixInverse);else{const C=Ct+Tt,E=Dt+Tt,H=at-It,lt=ut+(Ut-It),Mt=Gt*Dt/E*C,ht=R*Dt/E*C;st.projectionMatrix.makePerspective(H,lt,Mt,ht,C,E),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function rt(st,vt){vt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(vt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let vt=st.near,Pt=st.far;v.texture!==null&&(v.depthNear>0&&(vt=v.depthNear),v.depthFar>0&&(Pt=v.depthFar)),_.near=z.near=P.near=vt,_.far=z.far=P.far=Pt,(w!==_.near||U!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),w=_.near,U=_.far);const Ut=st.parent,oe=_.cameras;rt(_,Ut);for(let jt=0;jt<oe.length;jt++)rt(oe[jt],Ut);oe.length===2?$(_,P,z):_.projectionMatrix.copy(P.projectionMatrix),mt(st,_,Ut)};function mt(st,vt,Pt){Pt===null?st.matrix.copy(vt.matrixWorld):(st.matrix.copy(Pt.matrixWorld),st.matrix.invert(),st.matrix.multiply(vt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(vt.projectionMatrix),st.projectionMatrixInverse.copy(vt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Cr*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(st){c=st,u!==null&&(u.fixedFoveation=st),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=st)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let xt=null;function Ht(st,vt){if(d=vt.getViewerPose(l||r),x=vt,d!==null){const Pt=d.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ut=!1;Pt.length!==_.cameras.length&&(_.cameras.length=0,Ut=!0);for(let jt=0;jt<Pt.length;jt++){const Ct=Pt[jt];let Dt=null;if(f!==null)Dt=f.getViewport(Ct);else{const R=h.getViewSubImage(u,Ct);Dt=R.viewport,jt===0&&(t.setRenderTargetTextures(y,R.colorTexture,u.ignoreDepthValues?void 0:R.depthStencilTexture),t.setRenderTarget(y))}let Gt=V[jt];Gt===void 0&&(Gt=new ti,Gt.layers.enable(jt),Gt.viewport=new qe,V[jt]=Gt),Gt.matrix.fromArray(Ct.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Ct.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),jt===0&&(_.matrix.copy(Gt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Ut===!0&&_.cameras.push(Gt)}const oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")){const jt=h.getDepthInformation(Pt[0]);jt&&jt.isValid&&jt.texture&&v.init(t,jt,s.renderState)}}for(let Pt=0;Pt<S.length;Pt++){const Ut=b[Pt],oe=S[Pt];Ut!==null&&oe!==void 0&&oe.update(Ut,vt,l||r)}xt&&xt(st,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),x=null}const ne=new C1;ne.setAnimationLoop(Ht),this.setAnimationLoop=function(st){xt=st},this.dispose=function(){}}}const bo=new ns,By=new Ue;function zy(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,E1(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,S,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),h(p,m)):m.isMeshPhongMaterial?(o(p,m),d(p,m)):m.isMeshStandardMaterial?(o(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,b)):m.isMeshMatcapMaterial?(o(p,m),x(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),v(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,S):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ni&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ni&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=t.get(m),S=y.envMap,b=y.envMapRotation;S&&(p.envMap.value=S,bo.copy(b),bo.x*=-1,bo.y*=-1,bo.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(bo.y*=-1,bo.z*=-1),p.envMapRotation.value.setFromMatrix4(By.makeRotationFromEuler(bo)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=S*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ni&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function x(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ky(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,S){const b=S.program;n.uniformBlockBinding(y,b)}function l(y,S){let b=s[y.id];b===void 0&&(x(y),b=d(y),s[y.id]=b,y.addEventListener("dispose",p));const N=S.program;n.updateUBOMapping(y,N);const L=t.render.frame;o[y.id]!==L&&(u(y),o[y.id]=L)}function d(y){const S=h();y.__bindingPointIndex=S;const b=i.createBuffer(),N=y.__size,L=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,N,L),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,b),b}function h(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const S=s[y.id],b=y.uniforms,N=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let L=0,P=b.length;L<P;L++){const z=Array.isArray(b[L])?b[L]:[b[L]];for(let V=0,_=z.length;V<_;V++){const w=z[V];if(f(w,L,V,N)===!0){const U=w.__offset,I=Array.isArray(w.value)?w.value:[w.value];let B=0;for(let q=0;q<I.length;q++){const G=I[q],et=v(G);typeof G=="number"||typeof G=="boolean"?(w.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,U+B,w.__data)):G.isMatrix3?(w.__data[0]=G.elements[0],w.__data[1]=G.elements[1],w.__data[2]=G.elements[2],w.__data[3]=0,w.__data[4]=G.elements[3],w.__data[5]=G.elements[4],w.__data[6]=G.elements[5],w.__data[7]=0,w.__data[8]=G.elements[6],w.__data[9]=G.elements[7],w.__data[10]=G.elements[8],w.__data[11]=0):(G.toArray(w.__data,B),B+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,S,b,N){const L=y.value,P=S+"_"+b;if(N[P]===void 0)return typeof L=="number"||typeof L=="boolean"?N[P]=L:N[P]=L.clone(),!0;{const z=N[P];if(typeof L=="number"||typeof L=="boolean"){if(z!==L)return N[P]=L,!0}else if(z.equals(L)===!1)return z.copy(L),!0}return!1}function x(y){const S=y.uniforms;let b=0;const N=16;for(let P=0,z=S.length;P<z;P++){const V=Array.isArray(S[P])?S[P]:[S[P]];for(let _=0,w=V.length;_<w;_++){const U=V[_],I=Array.isArray(U.value)?U.value:[U.value];for(let B=0,q=I.length;B<q;B++){const G=I[B],et=v(G),$=b%N,rt=$%et.boundary,mt=$+rt;b+=rt,mt!==0&&N-mt<et.storage&&(b+=N-mt),U.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=b,b+=et.storage}}}const L=b%N;return L>0&&(b+=N-L),y.__size=b,y.__cache={},this}function v(y){const S={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(S.boundary=4,S.storage=4):y.isVector2?(S.boundary=8,S.storage=8):y.isVector3||y.isColor?(S.boundary=16,S.storage=12):y.isVector4?(S.boundary=16,S.storage=16):y.isMatrix3?(S.boundary=48,S.storage=48):y.isMatrix4?(S.boundary=64,S.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),S}function p(y){const S=y.target;S.removeEventListener("dispose",p);const b=r.indexOf(S.__bindingPointIndex);r.splice(b,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete o[S.id]}function m(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class Hy{constructor(t={}){const{canvas:e=R2(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;const f=new Uint32Array(4),x=new Int32Array(4);let v=null,p=null;const m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ve,this.toneMapping=no,this.toneMappingExposure=1;const S=this;let b=!1,N=0,L=0,P=null,z=-1,V=null;const _=new qe,w=new qe;let U=null;const I=new se(0);let B=0,q=e.width,G=e.height,et=1,$=null,rt=null;const mt=new qe(0,0,q,G),xt=new qe(0,0,q,G);let Ht=!1;const ne=new Zh;let st=!1,vt=!1;const Pt=new Ue,Ut=new Ue,oe=new k,jt=new qe,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Dt=!1;function Gt(){return P===null?et:1}let R=n;function ft(A,F){return e.getContext(A,F)}try{const A={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Bh}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),R===null){const F="webgl2";if(R=ft(F,A),R===null)throw ft(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let it,at,ut,Tt,It,C,E,H,lt,Mt,ht,kt,Lt,dt,pe,At,gt,ct,Et,St,$t,Bt,ue,Y;function Rt(){it=new qv(R),it.init(),Bt=new Iy(R,it),at=new kv(R,it,t,Bt),ut=new Ry(R),at.reverseDepthBuffer&&ut.buffers.depth.setReversed(!0),Tt=new Zv(R),It=new fy,C=new Py(R,it,ut,It,at,Bt,Tt),E=new Vv(S),H=new Xv(S),lt=new n_(R),ue=new Bv(R,lt),Mt=new Yv(R,lt,Tt,ue),ht=new Jv(R,Mt,lt,Tt),Et=new Kv(R,at,C),At=new Hv(It),kt=new uy(S,E,H,it,at,ue,At),Lt=new zy(S,It),dt=new my,pe=new yy(it),ct=new Ov(S,E,H,ut,ht,u,c),gt=new Ty(S,ht,at),Y=new ky(R,Tt,at,ut),St=new zv(R,it,Tt),$t=new $v(R,it,Tt),Tt.programs=kt.programs,S.capabilities=at,S.extensions=it,S.properties=It,S.renderLists=dt,S.shadowMap=gt,S.state=ut,S.info=Tt}Rt();const K=new Oy(S,R);this.xr=K,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const A=it.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=it.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(A){A!==void 0&&(et=A,this.setSize(q,G,!1))},this.getSize=function(A){return A.set(q,G)},this.setSize=function(A,F,Z=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=A,G=F,e.width=Math.floor(A*et),e.height=Math.floor(F*et),Z===!0&&(e.style.width=A+"px",e.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(q*et,G*et).floor()},this.setDrawingBufferSize=function(A,F,Z){q=A,G=F,et=Z,e.width=Math.floor(A*Z),e.height=Math.floor(F*Z),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(_)},this.getViewport=function(A){return A.copy(mt)},this.setViewport=function(A,F,Z,j){A.isVector4?mt.set(A.x,A.y,A.z,A.w):mt.set(A,F,Z,j),ut.viewport(_.copy(mt).multiplyScalar(et).round())},this.getScissor=function(A){return A.copy(xt)},this.setScissor=function(A,F,Z,j){A.isVector4?xt.set(A.x,A.y,A.z,A.w):xt.set(A,F,Z,j),ut.scissor(w.copy(xt).multiplyScalar(et).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(A){ut.setScissorTest(Ht=A)},this.setOpaqueSort=function(A){$=A},this.setTransparentSort=function(A){rt=A},this.getClearColor=function(A){return A.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor.apply(ct,arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha.apply(ct,arguments)},this.clear=function(A=!0,F=!0,Z=!0){let j=0;if(A){let X=!1;if(P!==null){const _t=P.texture.format;X=_t===Xh||_t===Wh||_t===Gh}if(X){const _t=P.texture.type,Ft=_t===Es||_t===No||_t===Ca||_t===Ar||_t===kh||_t===Hh,qt=ct.getClearColor(),Zt=ct.getClearAlpha(),re=qt.r,he=qt.g,ie=qt.b;Ft?(f[0]=re,f[1]=he,f[2]=ie,f[3]=Zt,R.clearBufferuiv(R.COLOR,0,f)):(x[0]=re,x[1]=he,x[2]=ie,x[3]=Zt,R.clearBufferiv(R.COLOR,0,x))}else j|=R.COLOR_BUFFER_BIT}F&&(j|=R.DEPTH_BUFFER_BIT,R.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),Z&&(j|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),dt.dispose(),pe.dispose(),It.dispose(),E.dispose(),H.dispose(),ht.dispose(),ue.dispose(),Y.dispose(),kt.dispose(),K.dispose(),K.removeEventListener("sessionstart",Je),K.removeEventListener("sessionend",Un),Ve.stop()};function ot(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const A=Tt.autoReset,F=gt.enabled,Z=gt.autoUpdate,j=gt.needsUpdate,X=gt.type;Rt(),Tt.autoReset=A,gt.enabled=F,gt.autoUpdate=Z,gt.needsUpdate=j,gt.type=X}function tt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function bt(A){const F=A.target;F.removeEventListener("dispose",bt),Xt(F)}function Xt(A){ce(A),It.remove(A)}function ce(A){const F=It.get(A).programs;F!==void 0&&(F.forEach(function(Z){kt.releaseProgram(Z)}),A.isShaderMaterial&&kt.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,Z,j,X,_t){F===null&&(F=Ct);const Ft=X.isMesh&&X.matrixWorld.determinant()<0,qt=Re(A,F,Z,j,X);ut.setMaterial(j,Ft);let Zt=Z.index,re=1;if(j.wireframe===!0){if(Zt=Mt.getWireframeAttribute(Z),Zt===void 0)return;re=2}const he=Z.drawRange,ie=Z.attributes.position;let Me=he.start*re,Ee=(he.start+he.count)*re;_t!==null&&(Me=Math.max(Me,_t.start*re),Ee=Math.min(Ee,(_t.start+_t.count)*re)),Zt!==null?(Me=Math.max(Me,0),Ee=Math.min(Ee,Zt.count)):ie!=null&&(Me=Math.max(Me,0),Ee=Math.min(Ee,ie.count));const ke=Ee-Me;if(ke<0||ke===1/0)return;ue.setup(X,j,qt,Z,Zt);let Nn,Pe=St;if(Zt!==null&&(Nn=lt.get(Zt),Pe=$t,Pe.setIndex(Nn)),X.isMesh)j.wireframe===!0?(ut.setLineWidth(j.wireframeLinewidth*Gt()),Pe.setMode(R.LINES)):Pe.setMode(R.TRIANGLES);else if(X.isLine){let ee=j.linewidth;ee===void 0&&(ee=1),ut.setLineWidth(ee*Gt()),X.isLineSegments?Pe.setMode(R.LINES):X.isLineLoop?Pe.setMode(R.LINE_LOOP):Pe.setMode(R.LINE_STRIP)}else X.isPoints?Pe.setMode(R.POINTS):X.isSprite&&Pe.setMode(R.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Pe.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))Pe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const ee=X._multiDrawStarts,an=X._multiDrawCounts,xe=X._multiDrawCount,mn=Zt?lt.get(Zt).bytesPerElement:1,Yn=It.get(j).currentProgram.getUniforms();for(let hn=0;hn<xe;hn++)Yn.setValue(R,"_gl_DrawID",hn),Pe.render(ee[hn]/mn,an[hn])}else if(X.isInstancedMesh)Pe.renderInstances(Me,ke,X.count);else if(Z.isInstancedBufferGeometry){const ee=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,an=Math.min(Z.instanceCount,ee);Pe.renderInstances(Me,ke,an)}else Pe.render(Me,ke)};function Jt(A,F,Z){A.transparent===!0&&A.side===De&&A.forceSinglePass===!1?(A.side=ni,A.needsUpdate=!0,Ne(A,F,Z),A.side=oo,A.needsUpdate=!0,Ne(A,F,Z),A.side=De):Ne(A,F,Z)}this.compile=function(A,F,Z=null){Z===null&&(Z=A),p=pe.get(Z),p.init(F),y.push(p),Z.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),A!==Z&&A.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const j=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const _t=X.material;if(_t)if(Array.isArray(_t))for(let Ft=0;Ft<_t.length;Ft++){const qt=_t[Ft];Jt(qt,Z,X),j.add(qt)}else Jt(_t,Z,X),j.add(_t)}),y.pop(),p=null,j},this.compileAsync=function(A,F,Z=null){const j=this.compile(A,F,Z);return new Promise(X=>{function _t(){if(j.forEach(function(Ft){It.get(Ft).currentProgram.isReady()&&j.delete(Ft)}),j.size===0){X(A);return}setTimeout(_t,10)}it.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let le=null;function sn(A){le&&le(A)}function Je(){Ve.stop()}function Un(){Ve.start()}const Ve=new C1;Ve.setAnimationLoop(sn),typeof self<"u"&&Ve.setContext(self),this.setAnimationLoop=function(A){le=A,K.setAnimationLoop(A),A===null?Ve.stop():Ve.start()},K.addEventListener("sessionstart",Je),K.addEventListener("sessionend",Un),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(F),F=K.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,F,P),p=pe.get(A,y.length),p.init(F),y.push(p),Ut.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ne.setFromProjectionMatrix(Ut),vt=this.localClippingEnabled,st=At.init(this.clippingPlanes,vt),v=dt.get(A,m.length),v.init(),m.push(v),K.enabled===!0&&K.isPresenting===!0){const _t=S.xr.getDepthSensingMesh();_t!==null&&on(_t,F,-1/0,S.sortObjects)}on(A,F,0,S.sortObjects),v.finish(),S.sortObjects===!0&&v.sort($,rt),Dt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Dt&&ct.addToRenderList(v,A),this.info.render.frame++,st===!0&&At.beginShadows();const Z=p.state.shadowsArray;gt.render(Z,A,F),st===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=v.opaque,X=v.transmissive;if(p.setupLights(),F.isArrayCamera){const _t=F.cameras;if(X.length>0)for(let Ft=0,qt=_t.length;Ft<qt;Ft++){const Zt=_t[Ft];wi(j,X,A,Zt)}Dt&&ct.render(A);for(let Ft=0,qt=_t.length;Ft<qt;Ft++){const Zt=_t[Ft];Tn(v,A,Zt,Zt.viewport)}}else X.length>0&&wi(j,X,A,F),Dt&&ct.render(A),Tn(v,A,F);P!==null&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(S,A,F),ue.resetDefaultState(),z=-1,V=null,y.pop(),y.length>0?(p=y[y.length-1],st===!0&&At.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function on(A,F,Z,j){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ne.intersectsSprite(A)){j&&jt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ut);const Ft=ht.update(A),qt=A.material;qt.visible&&v.push(A,Ft,qt,Z,jt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ne.intersectsObject(A))){const Ft=ht.update(A),qt=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),jt.copy(A.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),jt.copy(Ft.boundingSphere.center)),jt.applyMatrix4(A.matrixWorld).applyMatrix4(Ut)),Array.isArray(qt)){const Zt=Ft.groups;for(let re=0,he=Zt.length;re<he;re++){const ie=Zt[re],Me=qt[ie.materialIndex];Me&&Me.visible&&v.push(A,Ft,Me,Z,jt.z,ie)}}else qt.visible&&v.push(A,Ft,qt,Z,jt.z,null)}}const _t=A.children;for(let Ft=0,qt=_t.length;Ft<qt;Ft++)on(_t[Ft],F,Z,j)}function Tn(A,F,Z,j){const X=A.opaque,_t=A.transmissive,Ft=A.transparent;p.setupLightsView(Z),st===!0&&At.setGlobalState(S.clippingPlanes,Z),j&&ut.viewport(_.copy(j)),X.length>0&&ze(X,F,Z),_t.length>0&&ze(_t,F,Z),Ft.length>0&&ze(Ft,F,Z),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function wi(A,F,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new ro(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Lr:Es,minFilter:Do,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));const _t=p.state.transmissionRenderTarget[j.id],Ft=j.viewport||_;_t.setSize(Ft.z,Ft.w);const qt=S.getRenderTarget();S.setRenderTarget(_t),S.getClearColor(I),B=S.getClearAlpha(),B<1&&S.setClearColor(16777215,.5),S.clear(),Dt&&ct.render(Z);const Zt=S.toneMapping;S.toneMapping=no;const re=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),st===!0&&At.setGlobalState(S.clippingPlanes,j),ze(A,Z,j),C.updateMultisampleRenderTarget(_t),C.updateRenderTargetMipmap(_t),it.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let ie=0,Me=F.length;ie<Me;ie++){const Ee=F[ie],ke=Ee.object,Nn=Ee.geometry,Pe=Ee.material,ee=Ee.group;if(Pe.side===De&&ke.layers.test(j.layers)){const an=Pe.side;Pe.side=ni,Pe.needsUpdate=!0,Mn(ke,Z,j,Nn,Pe,ee),Pe.side=an,Pe.needsUpdate=!0,he=!0}}he===!0&&(C.updateMultisampleRenderTarget(_t),C.updateRenderTargetMipmap(_t))}S.setRenderTarget(qt),S.setClearColor(I,B),re!==void 0&&(j.viewport=re),S.toneMapping=Zt}function ze(A,F,Z){const j=F.isScene===!0?F.overrideMaterial:null;for(let X=0,_t=A.length;X<_t;X++){const Ft=A[X],qt=Ft.object,Zt=Ft.geometry,re=j===null?Ft.material:j,he=Ft.group;qt.layers.test(Z.layers)&&Mn(qt,F,Z,Zt,re,he)}}function Mn(A,F,Z,j,X,_t){A.onBeforeRender(S,F,Z,j,X,_t),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(S,F,Z,j,A,_t),X.transparent===!0&&X.side===De&&X.forceSinglePass===!1?(X.side=ni,X.needsUpdate=!0,S.renderBufferDirect(Z,F,j,X,A,_t),X.side=oo,X.needsUpdate=!0,S.renderBufferDirect(Z,F,j,X,A,_t),X.side=De):S.renderBufferDirect(Z,F,j,X,A,_t),A.onAfterRender(S,F,Z,j,X,_t)}function Ne(A,F,Z){F.isScene!==!0&&(F=Ct);const j=It.get(A),X=p.state.lights,_t=p.state.shadowsArray,Ft=X.state.version,qt=kt.getParameters(A,X.state,_t,F,Z),Zt=kt.getProgramCacheKey(qt);let re=j.programs;j.environment=A.isMeshStandardMaterial?F.environment:null,j.fog=F.fog,j.envMap=(A.isMeshStandardMaterial?H:E).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,re===void 0&&(A.addEventListener("dispose",bt),re=new Map,j.programs=re);let he=re.get(Zt);if(he!==void 0){if(j.currentProgram===he&&j.lightsStateVersion===Ft)return Ae(A,qt),he}else qt.uniforms=kt.getUniforms(A),A.onBeforeCompile(qt,S),he=kt.acquireProgram(qt,Zt),re.set(Zt,he),j.uniforms=qt.uniforms;const ie=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ie.clippingPlanes=At.uniform),Ae(A,qt),j.needsLights=Ce(A),j.lightsStateVersion=Ft,j.needsLights&&(ie.ambientLightColor.value=X.state.ambient,ie.lightProbe.value=X.state.probe,ie.directionalLights.value=X.state.directional,ie.directionalLightShadows.value=X.state.directionalShadow,ie.spotLights.value=X.state.spot,ie.spotLightShadows.value=X.state.spotShadow,ie.rectAreaLights.value=X.state.rectArea,ie.ltc_1.value=X.state.rectAreaLTC1,ie.ltc_2.value=X.state.rectAreaLTC2,ie.pointLights.value=X.state.point,ie.pointLightShadows.value=X.state.pointShadow,ie.hemisphereLights.value=X.state.hemi,ie.directionalShadowMap.value=X.state.directionalShadowMap,ie.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ie.spotShadowMap.value=X.state.spotShadowMap,ie.spotLightMatrix.value=X.state.spotLightMatrix,ie.spotLightMap.value=X.state.spotLightMap,ie.pointShadowMap.value=X.state.pointShadowMap,ie.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=he,j.uniformsList=null,he}function zn(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=Oc.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Ae(A,F){const Z=It.get(A);Z.outputColorSpace=F.outputColorSpace,Z.batching=F.batching,Z.batchingColor=F.batchingColor,Z.instancing=F.instancing,Z.instancingColor=F.instancingColor,Z.instancingMorph=F.instancingMorph,Z.skinning=F.skinning,Z.morphTargets=F.morphTargets,Z.morphNormals=F.morphNormals,Z.morphColors=F.morphColors,Z.morphTargetsCount=F.morphTargetsCount,Z.numClippingPlanes=F.numClippingPlanes,Z.numIntersection=F.numClipIntersection,Z.vertexAlphas=F.vertexAlphas,Z.vertexTangents=F.vertexTangents,Z.toneMapping=F.toneMapping}function Re(A,F,Z,j,X){F.isScene!==!0&&(F=Ct),C.resetTextureUnits();const _t=F.fog,Ft=j.isMeshStandardMaterial?F.environment:null,qt=P===null?S.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:co,Zt=(j.isMeshStandardMaterial?H:E).get(j.envMap||Ft),re=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,he=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ie=!!Z.morphAttributes.position,Me=!!Z.morphAttributes.normal,Ee=!!Z.morphAttributes.color;let ke=no;j.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(ke=S.toneMapping);const Nn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Pe=Nn!==void 0?Nn.length:0,ee=It.get(j),an=p.state.lights;if(st===!0&&(vt===!0||A!==V)){const $n=A===V&&j.id===z;At.setState(j,A,$n)}let xe=!1;j.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==an.state.version||ee.outputColorSpace!==qt||X.isBatchedMesh&&ee.batching===!1||!X.isBatchedMesh&&ee.batching===!0||X.isBatchedMesh&&ee.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&ee.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&ee.instancing===!1||!X.isInstancedMesh&&ee.instancing===!0||X.isSkinnedMesh&&ee.skinning===!1||!X.isSkinnedMesh&&ee.skinning===!0||X.isInstancedMesh&&ee.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ee.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ee.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ee.instancingMorph===!1&&X.morphTexture!==null||ee.envMap!==Zt||j.fog===!0&&ee.fog!==_t||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==At.numPlanes||ee.numIntersection!==At.numIntersection)||ee.vertexAlphas!==re||ee.vertexTangents!==he||ee.morphTargets!==ie||ee.morphNormals!==Me||ee.morphColors!==Ee||ee.toneMapping!==ke||ee.morphTargetsCount!==Pe)&&(xe=!0):(xe=!0,ee.__version=j.version);let mn=ee.currentProgram;xe===!0&&(mn=Ne(j,F,X));let Yn=!1,hn=!1,Br=!1;const ln=mn.getUniforms(),yi=ee.uniforms;if(ut.useProgram(mn.program)&&(Yn=!0,hn=!0,Br=!0),j.id!==z&&(z=j.id,hn=!0),Yn||V!==A){at.reverseDepthBuffer?(Pt.copy(A.projectionMatrix),P2(Pt),I2(Pt),ln.setValue(R,"projectionMatrix",Pt)):ln.setValue(R,"projectionMatrix",A.projectionMatrix),ln.setValue(R,"viewMatrix",A.matrixWorldInverse);const $n=ln.map.cameraPosition;$n!==void 0&&$n.setValue(R,oe.setFromMatrixPosition(A.matrixWorld)),at.logarithmicDepthBuffer&&ln.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ln.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),V!==A&&(V=A,hn=!0,Br=!0)}if(X.isSkinnedMesh){ln.setOptional(R,X,"bindMatrix"),ln.setOptional(R,X,"bindMatrixInverse");const $n=X.skeleton;$n&&($n.boneTexture===null&&$n.computeBoneTexture(),ln.setValue(R,"boneTexture",$n.boneTexture,C))}X.isBatchedMesh&&(ln.setOptional(R,X,"batchingTexture"),ln.setValue(R,"batchingTexture",X._matricesTexture,C),ln.setOptional(R,X,"batchingIdTexture"),ln.setValue(R,"batchingIdTexture",X._indirectTexture,C),ln.setOptional(R,X,"batchingColorTexture"),X._colorsTexture!==null&&ln.setValue(R,"batchingColorTexture",X._colorsTexture,C));const ko=Z.morphAttributes;if((ko.position!==void 0||ko.normal!==void 0||ko.color!==void 0)&&Et.update(X,Z,mn),(hn||ee.receiveShadow!==X.receiveShadow)&&(ee.receiveShadow=X.receiveShadow,ln.setValue(R,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(yi.envMap.value=Zt,yi.flipEnvMap.value=Zt.isCubeTexture&&Zt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&F.environment!==null&&(yi.envMapIntensity.value=F.environmentIntensity),hn&&(ln.setValue(R,"toneMappingExposure",S.toneMappingExposure),ee.needsLights&&Fe(yi,Br),_t&&j.fog===!0&&Lt.refreshFogUniforms(yi,_t),Lt.refreshMaterialUniforms(yi,j,et,G,p.state.transmissionRenderTarget[A.id]),Oc.upload(R,zn(ee),yi,C)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Oc.upload(R,zn(ee),yi,C),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ln.setValue(R,"center",X.center),ln.setValue(R,"modelViewMatrix",X.modelViewMatrix),ln.setValue(R,"normalMatrix",X.normalMatrix),ln.setValue(R,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const $n=j.uniformsGroups;for(let Ho=0,ka=$n.length;Ho<ka;Ho++){const zr=$n[Ho];Y.update(zr,mn),Y.bind(zr,mn)}}return mn}function Fe(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Ce(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,F,Z){It.get(A.texture).__webglTexture=F,It.get(A.depthTexture).__webglTexture=Z;const j=It.get(A);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Z===void 0,j.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,F){const Z=It.get(A);Z.__webglFramebuffer=F,Z.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,Z=0){P=A,N=F,L=Z;let j=!0,X=null,_t=!1,Ft=!1;if(A){const Zt=It.get(A);if(Zt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(R.FRAMEBUFFER,null),j=!1;else if(Zt.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(Zt.__hasExternalTextures)C.rebindTextures(A,It.get(A.texture).__webglTexture,It.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ie=A.depthTexture;if(Zt.__boundDepthTexture!==ie){if(ie!==null&&It.has(ie)&&(A.width!==ie.image.width||A.height!==ie.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}const re=A.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Ft=!0);const he=It.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(he[F])?X=he[F][Z]:X=he[F],_t=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?X=It.get(A).__webglMultisampledFramebuffer:Array.isArray(he)?X=he[Z]:X=he,_.copy(A.viewport),w.copy(A.scissor),U=A.scissorTest}else _.copy(mt).multiplyScalar(et).floor(),w.copy(xt).multiplyScalar(et).floor(),U=Ht;if(ut.bindFramebuffer(R.FRAMEBUFFER,X)&&j&&ut.drawBuffers(A,X),ut.viewport(_),ut.scissor(w),ut.setScissorTest(U),_t){const Zt=It.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+F,Zt.__webglTexture,Z)}else if(Ft){const Zt=It.get(A.texture),re=F||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Zt.__webglTexture,Z||0,re)}z=-1},this.readRenderTargetPixels=function(A,F,Z,j,X,_t,Ft){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qt=It.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(qt=qt[Ft]),qt){ut.bindFramebuffer(R.FRAMEBUFFER,qt);try{const Zt=A.texture,re=Zt.format,he=Zt.type;if(!at.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-j&&Z>=0&&Z<=A.height-X&&R.readPixels(F,Z,j,X,Bt.convert(re),Bt.convert(he),_t)}finally{const Zt=P!==null?It.get(P).__webglFramebuffer:null;ut.bindFramebuffer(R.FRAMEBUFFER,Zt)}}},this.readRenderTargetPixelsAsync=async function(A,F,Z,j,X,_t,Ft){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qt=It.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(qt=qt[Ft]),qt){const Zt=A.texture,re=Zt.format,he=Zt.type;if(!at.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=A.width-j&&Z>=0&&Z<=A.height-X){ut.bindFramebuffer(R.FRAMEBUFFER,qt);const ie=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ie),R.bufferData(R.PIXEL_PACK_BUFFER,_t.byteLength,R.STREAM_READ),R.readPixels(F,Z,j,X,Bt.convert(re),Bt.convert(he),0);const Me=P!==null?It.get(P).__webglFramebuffer:null;ut.bindFramebuffer(R.FRAMEBUFFER,Me);const Ee=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await C2(R,Ee,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ie),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,_t),R.deleteBuffer(ie),R.deleteSync(Ee),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,F=null,Z=0){A.isTexture!==!0&&(Fc("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,A=arguments[1]);const j=Math.pow(2,-Z),X=Math.floor(A.image.width*j),_t=Math.floor(A.image.height*j),Ft=F!==null?F.x:0,qt=F!==null?F.y:0;C.setTexture2D(A,0),R.copyTexSubImage2D(R.TEXTURE_2D,Z,0,0,Ft,qt,X,_t),ut.unbindTexture()},this.copyTextureToTexture=function(A,F,Z=null,j=null,X=0){A.isTexture!==!0&&(Fc("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,A=arguments[1],F=arguments[2],X=arguments[3]||0,Z=null);let _t,Ft,qt,Zt,re,he;Z!==null?(_t=Z.max.x-Z.min.x,Ft=Z.max.y-Z.min.y,qt=Z.min.x,Zt=Z.min.y):(_t=A.image.width,Ft=A.image.height,qt=0,Zt=0),j!==null?(re=j.x,he=j.y):(re=0,he=0);const ie=Bt.convert(F.format),Me=Bt.convert(F.type);C.setTexture2D(F,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,F.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,F.unpackAlignment);const Ee=R.getParameter(R.UNPACK_ROW_LENGTH),ke=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Nn=R.getParameter(R.UNPACK_SKIP_PIXELS),Pe=R.getParameter(R.UNPACK_SKIP_ROWS),ee=R.getParameter(R.UNPACK_SKIP_IMAGES),an=A.isCompressedTexture?A.mipmaps[X]:A.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,an.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,an.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,qt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Zt),A.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,X,re,he,_t,Ft,ie,Me,an.data):A.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,X,re,he,an.width,an.height,ie,an.data):R.texSubImage2D(R.TEXTURE_2D,X,re,he,_t,Ft,ie,Me,an),R.pixelStorei(R.UNPACK_ROW_LENGTH,Ee),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ke),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Nn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Pe),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ee),X===0&&F.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),ut.unbindTexture()},this.copyTextureToTexture3D=function(A,F,Z=null,j=null,X=0){A.isTexture!==!0&&(Fc("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,j=arguments[1]||null,A=arguments[2],F=arguments[3],X=arguments[4]||0);let _t,Ft,qt,Zt,re,he,ie,Me,Ee;const ke=A.isCompressedTexture?A.mipmaps[X]:A.image;Z!==null?(_t=Z.max.x-Z.min.x,Ft=Z.max.y-Z.min.y,qt=Z.max.z-Z.min.z,Zt=Z.min.x,re=Z.min.y,he=Z.min.z):(_t=ke.width,Ft=ke.height,qt=ke.depth,Zt=0,re=0,he=0),j!==null?(ie=j.x,Me=j.y,Ee=j.z):(ie=0,Me=0,Ee=0);const Nn=Bt.convert(F.format),Pe=Bt.convert(F.type);let ee;if(F.isData3DTexture)C.setTexture3D(F,0),ee=R.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)C.setTexture2DArray(F,0),ee=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,F.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,F.unpackAlignment);const an=R.getParameter(R.UNPACK_ROW_LENGTH),xe=R.getParameter(R.UNPACK_IMAGE_HEIGHT),mn=R.getParameter(R.UNPACK_SKIP_PIXELS),Yn=R.getParameter(R.UNPACK_SKIP_ROWS),hn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,ke.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,ke.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Zt),R.pixelStorei(R.UNPACK_SKIP_ROWS,re),R.pixelStorei(R.UNPACK_SKIP_IMAGES,he),A.isDataTexture||A.isData3DTexture?R.texSubImage3D(ee,X,ie,Me,Ee,_t,Ft,qt,Nn,Pe,ke.data):F.isCompressedArrayTexture?R.compressedTexSubImage3D(ee,X,ie,Me,Ee,_t,Ft,qt,Nn,ke.data):R.texSubImage3D(ee,X,ie,Me,Ee,_t,Ft,qt,Nn,Pe,ke),R.pixelStorei(R.UNPACK_ROW_LENGTH,an),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,xe),R.pixelStorei(R.UNPACK_SKIP_PIXELS,mn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Yn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,hn),X===0&&F.generateMipmaps&&R.generateMipmap(ee),ut.unbindTexture()},this.initRenderTarget=function(A){It.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),ut.unbindTexture()},this.resetState=function(){N=0,L=0,P=null,ut.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ws}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Yh?"display-p3":"srgb",e.unpackColorSpace=We.workingColorSpace===il?"display-p3":"srgb"}}class Vi{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new se(t),this.near=e,this.far=n}clone(){return new Vi(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class As extends yn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ns,this.environmentIntensity=1,this.environmentRotation=new ns,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Vy{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ih,this.updateRanges=[],this.version=0,this.uuid=es()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=es()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Jn=new k;class Zc{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Jn.fromBufferAttribute(this,e),Jn.applyMatrix4(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Jn.fromBufferAttribute(this,e),Jn.applyNormalMatrix(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Jn.fromBufferAttribute(this,e),Jn.transformDirection(t),this.setXYZ(e,Jn.x,Jn.y,Jn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=zi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=zi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=zi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=zi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=zi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array),o=Ye(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new _i(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Zc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Dh extends Dr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let dr;const ha=new k,hr=new k,ur=new k,fr=new Vt,ua=new Vt,F1=new Ue,xc=new k,fa=new k,vc=new k,xm=new Vt,Id=new Vt,vm=new Vt;class wm extends yn{constructor(t=new Dh){if(super(),this.isSprite=!0,this.type="Sprite",dr===void 0){dr=new Dn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Vy(e,5);dr.setIndex([0,1,2,0,2,3]),dr.setAttribute("position",new Zc(n,3,0,!1)),dr.setAttribute("uv",new Zc(n,2,3,!1))}this.geometry=dr,this.material=t,this.center=new Vt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),hr.setFromMatrixScale(this.matrixWorld),F1.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ur.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&hr.multiplyScalar(-ur.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;wc(xc.set(-.5,-.5,0),ur,r,hr,s,o),wc(fa.set(.5,-.5,0),ur,r,hr,s,o),wc(vc.set(.5,.5,0),ur,r,hr,s,o),xm.set(0,0),Id.set(1,0),vm.set(1,1);let a=t.ray.intersectTriangle(xc,fa,vc,!1,ha);if(a===null&&(wc(fa.set(-.5,.5,0),ur,r,hr,s,o),Id.set(0,1),a=t.ray.intersectTriangle(xc,vc,fa,!1,ha),a===null))return;const c=t.ray.origin.distanceTo(ha);c<t.near||c>t.far||e.push({distance:c,point:ha.clone(),uv:Ai.getInterpolation(ha,xc,fa,vc,xm,Id,vm,new Vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function wc(i,t,e,n,s,o){fr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ua.x=o*fr.x-s*fr.y,ua.y=s*fr.x+o*fr.y):ua.copy(fr),i.copy(t),i.x+=ua.x,i.y+=ua.y,i.applyMatrix4(F1)}class Gy extends Bn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=li,d=li,h,u){super(null,r,a,c,l,d,s,o,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ym extends _i{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const pr=new Ue,Mm=new Ue,yc=[],Sm=new Bo,Wy=new Ue,pa=new g,ma=new Fa;class Ld extends g{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ym(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wy)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Bo),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),Sm.copy(t.boundingBox).applyMatrix4(pr),this.boundingBox.union(Sm)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Fa),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,pr),ma.copy(t.boundingSphere).applyMatrix4(pr),this.boundingSphere.union(ma)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(n),t.ray.intersectsSphere(ma)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,pr),Mm.multiplyMatrices(n,pr),pa.matrixWorld=Mm,pa.raycast(t,yc);for(let r=0,a=yc.length;r<a;r++){const c=yc[r];c.instanceId=o,c.object=this,e.push(c)}yc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ym(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Gy(new Float32Array(s*this.count),s,this.count,Vh,ts));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Qe extends Bn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ss{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const d=n[s],u=n[s+1]-d,f=(r-d)/u;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new Vt:new k);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new k,s=[],o=[],r=[],a=new k,c=new Ue;for(let f=0;f<=t;f++){const x=f/t;s[f]=this.getTangentAt(x,new k)}o[0]=new k,r[0]=new k;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(In(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,x))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(In(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let x=1;x<=t;x++)o[x].applyMatrix4(c.makeRotationAxis(s[x],f*x)),r[x].crossVectors(s[x],o[x])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Jh extends ss{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Vt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*d-f*h+this.aX,l=u*h+f*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Xy extends Jh{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function jh(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,d,h){let u=(r-o)/l-(a-o)/(l+d)+(a-r)/d,f=(a-r)/d-(c-r)/(d+h)+(c-a)/h;u*=d,f*=d,s(r,a,u,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Mc=new k,Dd=new jh,Ud=new jh,Nd=new jh;class O1 extends ss{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%o]:(Mc.subVectors(s[0],s[1]).add(s[0]),l=Mc);const h=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(Mc.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=Mc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(d),f);v<1e-4&&(v=1),x<1e-4&&(x=v),p<1e-4&&(p=v),Dd.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,x,v,p),Ud.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,x,v,p),Nd.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,x,v,p)}else this.curveType==="catmullrom"&&(Dd.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),Ud.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),Nd.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return n.set(Dd.calc(c),Ud.calc(c),Nd.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function bm(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function qy(i,t){const e=1-i;return e*e*t}function Yy(i,t){return 2*(1-i)*i*t}function $y(i,t){return i*i*t}function ba(i,t,e,n){return qy(i,t)+Yy(i,e)+$y(i,n)}function Zy(i,t){const e=1-i;return e*e*e*t}function Ky(i,t){const e=1-i;return 3*e*e*i*t}function Jy(i,t){return 3*(1-i)*i*i*t}function jy(i,t){return i*i*i*t}function Ea(i,t,e,n,s){return Zy(i,t)+Ky(i,e)+Jy(i,n)+jy(i,s)}class B1 extends ss{constructor(t=new Vt,e=new Vt,n=new Vt,s=new Vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Vt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ea(t,s.x,o.x,r.x,a.x),Ea(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Qy extends ss{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ea(t,s.x,o.x,r.x,a.x),Ea(t,s.y,o.y,r.y,a.y),Ea(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class z1 extends ss{constructor(t=new Vt,e=new Vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Vt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class tM extends ss{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class k1 extends ss{constructor(t=new Vt,e=new Vt,n=new Vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Vt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(ba(t,s.x,o.x,r.x),ba(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class eM extends ss{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(ba(t,s.x,o.x,r.x),ba(t,s.y,o.y,r.y),ba(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class H1 extends ss{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Vt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],d=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(bm(a,c.x,l.x,d.x,h.x),bm(a,c.y,l.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Vt().fromArray(s))}return this}}var Em=Object.freeze({__proto__:null,ArcCurve:Xy,CatmullRomCurve3:O1,CubicBezierCurve:B1,CubicBezierCurve3:Qy,EllipseCurve:Jh,LineCurve:z1,LineCurve3:tM,QuadraticBezierCurve:k1,QuadraticBezierCurve3:eM,SplineCurve:H1});class nM extends ss{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Em[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Em[s.type]().fromJSON(s))}return this}}class iM extends nM{constructor(t){super(),this.type="Path",this.currentPoint=new Vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new z1(this.currentPoint.clone(),new Vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new k1(this.currentPoint.clone(),new Vt(t,e),new Vt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new B1(this.currentPoint.clone(),new Vt(t,e),new Vt(n,s),new Vt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new H1(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new Jh(t,e,n,s,o,r,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Qh extends Dn{constructor(t=[new Vt(0,-.5),new Vt(.5,0),new Vt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=In(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],d=1/e,h=new k,u=new Vt,f=new k,x=new k,v=new k;let p=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,x.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(x)}for(let y=0;y<=e;y++){const S=n+y*d*s,b=Math.sin(S),N=Math.cos(S);for(let L=0;L<=t.length-1;L++){h.x=t[L].x*b,h.y=t[L].y,h.z=t[L].x*N,r.push(h.x,h.y,h.z),u.x=y/e,u.y=L/(t.length-1),a.push(u.x,u.y);const P=c[3*L+0]*b,z=c[3*L+1],V=c[3*L+0]*N;l.push(P,z,V)}}for(let y=0;y<e;y++)for(let S=0;S<t.length-1;S++){const b=S+y*t.length,N=b,L=b+t.length,P=b+t.length+1,z=b+1;o.push(N,L,z),o.push(P,z,L)}this.setIndex(o),this.setAttribute("position",new Ze(r,3)),this.setAttribute("uv",new Ze(a,2)),this.setAttribute("normal",new Ze(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Qh(t.points,t.segments,t.phiStart,t.phiLength)}}class gi extends Qh{constructor(t=1,e=1,n=4,s=8){const o=new iM;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new gi(t.radius,t.length,t.capSegments,t.radialSegments)}}class xi extends Dn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new k,d=new Vt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=n+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(r[u]/t+1)/2,d.y=(r[u+1]/t+1)/2,c.push(d.x,d.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(a,3)),this.setAttribute("uv",new Ze(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class nt extends Dn{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const d=[],h=[],u=[],f=[];let x=0;const v=[],p=n/2;let m=0;y(),r===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(d),this.setAttribute("position",new Ze(h,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(f,2));function y(){const b=new k,N=new k;let L=0;const P=(e-t)/n;for(let z=0;z<=o;z++){const V=[],_=z/o,w=_*(e-t)+t;for(let U=0;U<=s;U++){const I=U/s,B=I*c+a,q=Math.sin(B),G=Math.cos(B);N.x=w*q,N.y=-_*n+p,N.z=w*G,h.push(N.x,N.y,N.z),b.set(q,P,G).normalize(),u.push(b.x,b.y,b.z),f.push(I,1-_),V.push(x++)}v.push(V)}for(let z=0;z<s;z++)for(let V=0;V<o;V++){const _=v[V][z],w=v[V+1][z],U=v[V+1][z+1],I=v[V][z+1];t>0&&(d.push(_,w,I),L+=3),e>0&&(d.push(w,U,I),L+=3)}l.addGroup(m,L,0),m+=L}function S(b){const N=x,L=new Vt,P=new k;let z=0;const V=b===!0?t:e,_=b===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,p*_,0),u.push(0,_,0),f.push(.5,.5),x++;const w=x;for(let U=0;U<=s;U++){const B=U/s*c+a,q=Math.cos(B),G=Math.sin(B);P.x=V*G,P.y=p*_,P.z=V*q,h.push(P.x,P.y,P.z),u.push(0,_,0),L.x=q*.5+.5,L.y=G*.5*_+.5,f.push(L.x,L.y),x++}for(let U=0;U<s;U++){const I=N+U,B=w+U;b===!0?d.push(B,B+1,I):d.push(B+1,B,I),z+=3}l.addGroup(m,z,b===!0?1:2),m+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new nt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class On extends nt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new On(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class tu extends Dn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),d(),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(o.slice(),3)),this.setAttribute("uv",new Ze(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const S=new k,b=new k,N=new k;for(let L=0;L<e.length;L+=3)f(e[L+0],S),f(e[L+1],b),f(e[L+2],N),c(S,b,N,y)}function c(y,S,b,N){const L=N+1,P=[];for(let z=0;z<=L;z++){P[z]=[];const V=y.clone().lerp(b,z/L),_=S.clone().lerp(b,z/L),w=L-z;for(let U=0;U<=w;U++)U===0&&z===L?P[z][U]=V:P[z][U]=V.clone().lerp(_,U/w)}for(let z=0;z<L;z++)for(let V=0;V<2*(L-z)-1;V++){const _=Math.floor(V/2);V%2===0?(u(P[z][_+1]),u(P[z+1][_]),u(P[z][_])):(u(P[z][_+1]),u(P[z+1][_+1]),u(P[z+1][_]))}}function l(y){const S=new k;for(let b=0;b<o.length;b+=3)S.x=o[b+0],S.y=o[b+1],S.z=o[b+2],S.normalize().multiplyScalar(y),o[b+0]=S.x,o[b+1]=S.y,o[b+2]=S.z}function d(){const y=new k;for(let S=0;S<o.length;S+=3){y.x=o[S+0],y.y=o[S+1],y.z=o[S+2];const b=p(y)/2/Math.PI+.5,N=m(y)/Math.PI+.5;r.push(b,1-N)}x(),h()}function h(){for(let y=0;y<r.length;y+=6){const S=r[y+0],b=r[y+2],N=r[y+4],L=Math.max(S,b,N),P=Math.min(S,b,N);L>.9&&P<.1&&(S<.2&&(r[y+0]+=1),b<.2&&(r[y+2]+=1),N<.2&&(r[y+4]+=1))}}function u(y){o.push(y.x,y.y,y.z)}function f(y,S){const b=y*3;S.x=t[b+0],S.y=t[b+1],S.z=t[b+2]}function x(){const y=new k,S=new k,b=new k,N=new k,L=new Vt,P=new Vt,z=new Vt;for(let V=0,_=0;V<o.length;V+=9,_+=6){y.set(o[V+0],o[V+1],o[V+2]),S.set(o[V+3],o[V+4],o[V+5]),b.set(o[V+6],o[V+7],o[V+8]),L.set(r[_+0],r[_+1]),P.set(r[_+2],r[_+3]),z.set(r[_+4],r[_+5]),N.copy(y).add(S).add(b).divideScalar(3);const w=p(N);v(L,_+0,y,w),v(P,_+2,S,w),v(z,_+4,b,w)}}function v(y,S,b,N){N<0&&y.x===1&&(r[S]=y.x-1),b.x===0&&b.z===0&&(r[S]=N/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new tu(t.vertices,t.indices,t.radius,t.details)}}class ol extends tu{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ol(t.radius,t.detail)}}class lo extends Dn{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],d=[];let h=t;const u=(e-t)/s,f=new k,x=new Vt;for(let v=0;v<=s;v++){for(let p=0;p<=n;p++){const m=o+p/n*r;f.x=h*Math.cos(m),f.y=h*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,d.push(x.x,x.y)}h+=u}for(let v=0;v<s;v++){const p=v*(n+1);for(let m=0;m<n;m++){const y=m+p,S=y,b=y+n+1,N=y+n+2,L=y+1;a.push(S,b,L),a.push(b,N,L)}}this.setIndex(a),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Wt extends Dn{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const d=[],h=new k,u=new k,f=[],x=[],v=[],p=[];for(let m=0;m<=n;m++){const y=[],S=m/n;let b=0;m===0&&r===0?b=.5/e:m===n&&c===Math.PI&&(b=-.5/e);for(let N=0;N<=e;N++){const L=N/e;h.x=-t*Math.cos(s+L*o)*Math.sin(r+S*a),h.y=t*Math.cos(r+S*a),h.z=t*Math.sin(s+L*o)*Math.sin(r+S*a),x.push(h.x,h.y,h.z),u.copy(h).normalize(),v.push(u.x,u.y,u.z),p.push(L+b,1-S),y.push(l++)}d.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const S=d[m][y+1],b=d[m][y],N=d[m+1][y],L=d[m+1][y+1];(m!==0||r>0)&&f.push(S,b,L),(m!==n-1||c<Math.PI)&&f.push(b,N,L)}this.setIndex(f),this.setAttribute("position",new Ze(x,3)),this.setAttribute("normal",new Ze(v,3)),this.setAttribute("uv",new Ze(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ln extends Dn{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],d=new k,h=new k,u=new k;for(let f=0;f<=n;f++)for(let x=0;x<=s;x++){const v=x/s*o,p=f/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(v),h.y=(t+e*Math.cos(p))*Math.sin(v),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),u.subVectors(h,d).normalize(),c.push(u.x,u.y,u.z),l.push(x/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let x=1;x<=s;x++){const v=(s+1)*f+x-1,p=(s+1)*(f-1)+x-1,m=(s+1)*(f-1)+x,y=(s+1)*f+x;r.push(v,p,y),r.push(p,m,y)}this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ln(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Kt extends Dr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=g1,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ns,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function Sc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function oM(i){function t(s,o){return i[s]-i[o]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Tm(i,t,e){const n=i.length,s=new i.constructor(n);for(let o=0,r=0;r!==n;++o){const a=e[o]*t;for(let c=0;c!==t;++c)s[r++]=i[a+c]}return s}function V1(i,t,e,n){let s=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[s++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(t.push(o.time),e.push.apply(e,r)),o=i[s++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(t.push(o.time),r.toArray(e,e.length)),o=i[s++];while(o!==void 0);else do r=o[n],r!==void 0&&(t.push(o.time),e.push(r)),o=i[s++];while(o!==void 0)}class rl{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],o=e[n-1];t:{e:{let r;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=e[++n],t<s)break e}r=e.length;break n}if(!(t>=o)){const a=e[1];t<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=e[--n-1],t>=o)break e}r=n,n=0;break n}break t}for(;n<r;){const a=n+r>>>1;t<e[a]?r=a:n=a+1}if(s=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s;for(let r=0;r!==s;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class rM extends rl{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mr,endingEnd:mr}}intervalChanged_(t,e,n){const s=this.parameterPositions;let o=t-2,r=t+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case gr:o=t,a=2*e-n;break;case Wc:o=s.length-2,a=e+s[o]-s[o+1];break;default:o=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case gr:r=t,c=2*n-e;break;case Wc:r=1,c=n+s[1]-s[0];break;default:r=t-1,c=e}const l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=o*d,this._offsetNext=r*d}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),v=x*x,p=v*x,m=-u*p+2*u*v-u*x,y=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*x+1,S=(-1-f)*p+(1.5+f)*v+.5*x,b=f*p-f*v;for(let N=0;N!==a;++N)o[N]=m*r[d+N]+y*r[l+N]+S*r[c+N]+b*r[h+N];return o}}class G1 extends rl{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),h=1-d;for(let u=0;u!==a;++u)o[u]=r[l+u]*h+r[c+u]*d;return o}}class aM extends rl{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class os{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Sc(e,this.TimeBufferType),this.values=Sc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Sc(t.times,Array),values:Sc(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new aM(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new G1(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new rM(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Gc:e=this.InterpolantFactoryMethodDiscrete;break;case Ph:e=this.InterpolantFactoryMethodLinear;break;case nd:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gc;case this.InterpolantFactoryMethodLinear:return Ph;case this.InterpolantFactoryMethodSmooth:return nd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let o=0,r=s-1;for(;o!==s&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),t=!1;break}r=c}if(s!==void 0&&sM(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===nd,o=t.length-1;let r=1;for(let a=1;a<o;++a){let c=!1;const l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{const h=a*n,u=h-n,f=h+n;for(let x=0;x!==n;++x){const v=e[h+x];if(v!==e[u+x]||v!==e[f+x]){c=!0;break}}}if(c){if(a!==r){t[r]=t[a];const h=a*n,u=r*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)e[c+l]=e[a+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}os.prototype.TimeBufferType=Float32Array;os.prototype.ValueBufferType=Float32Array;os.prototype.DefaultInterpolation=Ph;class Nr extends os{constructor(t,e,n){super(t,e,n)}}Nr.prototype.ValueTypeName="bool";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=Gc;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;class W1 extends os{}W1.prototype.ValueTypeName="color";class Ia extends os{}Ia.prototype.ValueTypeName="number";class cM extends rl{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e);let l=t*a;for(let d=l+a;l!==d;l+=4)Ss.slerpFlat(o,0,r,l-a,r,l,c);return o}}class al extends os{InterpolantFactoryMethodLinear(t){return new cM(this.times,this.values,this.getValueSize(),t)}}al.prototype.ValueTypeName="quaternion";al.prototype.InterpolantFactoryMethodSmooth=void 0;class Fr extends os{constructor(t,e,n){super(t,e,n)}}Fr.prototype.ValueTypeName="string";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=Gc;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;class Kc extends os{}Kc.prototype.ValueTypeName="vector";class Ta{constructor(t="",e=-1,n=[],s=qh){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=es(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let r=0,a=n.length;r!==a;++r)e.push(dM(n[r]).scale(s));const o=new this(t.name,t.duration,e,t.blendMode);return o.uuid=t.uuid,o}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let o=0,r=n.length;o!==r;++o)e.push(os.toJSON(n[o]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const o=e.length,r=[];for(let a=0;a<o;a++){let c=[],l=[];c.push((a+o-1)%o,a,(a+1)%o),l.push(0,1,0);const d=oM(c);c=Tm(c,1,d),l=Tm(l,1,d),!s&&c[0]===0&&(c.push(o),l.push(l[0])),r.push(new Ia(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],d=l.name.match(o);if(d&&d.length>1){const h=d[1];let u=s[h];u||(s[h]=u=[]),u.push(l)}}const r=[];for(const a in s)r.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return r}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,f,x,v){if(f.length!==0){const p=[],m=[];V1(f,p,m,x),p.length!==0&&v.push(new h(u,p,m))}},s=[],o=t.name||"default",r=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let h=0;h<l.length;h++){const u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let x;for(x=0;x<u.length;x++)if(u[x].morphTargets)for(let v=0;v<u[x].morphTargets.length;v++)f[u[x].morphTargets[v]]=-1;for(const v in f){const p=[],m=[];for(let y=0;y!==u[x].morphTargets.length;++y){const S=u[x];p.push(S.time),m.push(S.morphTarget===v?1:0)}s.push(new Ia(".morphTargetInfluence["+v+"]",p,m))}c=f.length*r}else{const f=".bones["+e[h].name+"]";n(Kc,f+".position",u,"pos",s),n(al,f+".quaternion",u,"rot",s),n(Kc,f+".scale",u,"scl",s)}}return s.length===0?null:new this(o,c,s,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const o=this.tracks[n];e=Math.max(e,o.times[o.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function lM(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ia;case"vector":case"vector2":case"vector3":case"vector4":return Kc;case"color":return W1;case"quaternion":return al;case"bool":case"boolean":return Nr;case"string":return Fr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function dM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=lM(i.type);if(i.times===void 0){const e=[],n=[];V1(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const Am={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class hM{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,o===!1&&s.onStart!==void 0&&s.onStart(d,r,a),o=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){const f=l[h],x=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return x}return null}}}const uM=new hM;class eu{constructor(t){this.manager=t!==void 0?t:uM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}eu.DEFAULT_MATERIAL_NAME="__DEFAULT";class fM extends eu{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Am.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=Pa("img");function c(){d(),Am.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(h){d(),s&&s(h),o.manager.itemError(t),o.manager.itemEnd(t)}function d(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class La extends eu{constructor(t){super(t)}load(t,e,n,s){const o=new Bn,r=new fM(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class Oa extends yn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Rs extends Oa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Fd=new Ue,Rm=new k,Cm=new k;class nu{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zh,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Rm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rm),Cm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cm),e.updateMatrixWorld(),Fd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fd),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Fd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class pM extends nu{constructor(){super(new ti(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Cr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Uh extends Oa{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new pM}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Pm=new Ue,ga=new k,Od=new k;class mM extends nu{constructor(){super(new ti(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Vt(4,2),this._viewportCount=6,this._viewports=[new qe(2,1,1,1),new qe(0,1,1,1),new qe(3,1,1,1),new qe(1,1,1,1),new qe(3,0,1,1),new qe(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),ga.setFromMatrixPosition(t.matrixWorld),n.position.copy(ga),Od.copy(n.position),Od.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Od),n.updateMatrixWorld(),s.makeTranslation(-ga.x,-ga.y,-ga.z),Pm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pm)}}class Le extends Oa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new mM}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class gM extends nu{constructor(){super(new P1(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ba extends Oa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(yn.DEFAULT_UP),this.updateMatrix(),this.target=new yn,this.shadow=new gM}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Or extends Oa{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class _M{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Im(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Im();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Im(){return performance.now()}class xM{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,o,r;switch(e){case"quaternion":s=this._slerp,o=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,o=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,o=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=o,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,s=this.valueSize,o=t*s+s;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==s;++a)n[o+a]=n[a];r=e}else{r+=e;const a=e/r;this._mixBufferRegion(n,o,0,a,s)}this.cumulativeWeight=r}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,s=t*e+e,o=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,o<1){const c=e*this._origIndex;this._mixBufferRegion(n,s,c,1-o,e)}r>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let o=n,r=s;o!==r;++o)e[o]=e[s+o%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,o){if(s>=.5)for(let r=0;r!==o;++r)t[e+r]=t[n+r]}_slerp(t,e,n,s){Ss.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,o){const r=this._workIndex*o;Ss.multiplyQuaternionsFlat(t,r,t,e,t,n),Ss.slerpFlat(t,e,t,e,t,r,s)}_lerp(t,e,n,s,o){const r=1-s;for(let a=0;a!==o;++a){const c=e+a;t[c]=t[c]*r+t[n+a]*s}}_lerpAdditive(t,e,n,s,o){for(let r=0;r!==o;++r){const a=e+r;t[a]=t[a]+t[n+r]*s}}}const iu="\\[\\]\\.:\\/",vM=new RegExp("["+iu+"]","g"),su="[^"+iu+"]",wM="[^"+iu.replace("\\.","")+"]",yM=/((?:WC+[\/:])*)/.source.replace("WC",su),MM=/(WCOD+)?/.source.replace("WCOD",wM),SM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",su),bM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",su),EM=new RegExp("^"+yM+MM+SM+bM+"$"),TM=["material","materials","bones","map"];class AM{constructor(t,e,n){const s=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class $e{constructor(t,e,n){this.path=e,this.parsedPath=n||$e.parseTrackName(e),this.node=$e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new $e.Composite(t,e,n):new $e(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(vM,"")}static parseTrackName(t){const e=EM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const o=n.nodeName.substring(s+1);TM.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let o=e.propertyIndex;if(t||(t=$e.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const r=t[s];if(r===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}$e.Composite=AM;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class RM{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;const o=e.tracks,r=o.length,a=new Array(r),c={endingStart:mr,endingEnd:mr};for(let l=0;l!==r;++l){const d=o[l].createInterpolant(null);a[l]=d,d.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Qg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const s=this._clip.duration,o=t._clip.duration,r=o/s,a=s/o;t.warp(1,r,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const s=this._mixer,o=s.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=o,c[1]=o+n,l[0]=t/r,l[1]=e/r,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}const o=this._startTime;if(o!==null){const c=(t-o)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const r=this._updateTime(e),a=this._updateWeight(t);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case e2:for(let d=0,h=c.length;d!==h;++d)c[d].evaluate(r),l[d].accumulateAdditive(a);break;case qh:default:for(let d=0,h=c.length;d!==h;++d)c[d].evaluate(r),l[d].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let s=this.time+t,o=this._loopCount;const r=n===t2;if(t===0)return o===-1?s:r&&(o&1)===1?e-s:s;if(n===jg){o===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(o===-1&&(t>=0?(o=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),s>=e||s<0){const a=Math.floor(s/e);s-=e*a,o+=Math.abs(a);const c=this.repetitions-o;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,r)}else this._setEndings(!1,!1,r);this._loopCount=o,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(r&&(o&1)===1)return e-s}return s}_setEndings(t,e,n){const s=this._interpolantSettings;n?(s.endingStart=gr,s.endingEnd=gr):(t?s.endingStart=this.zeroSlopeAtStart?gr:mr:s.endingStart=Wc,e?s.endingEnd=this.zeroSlopeAtEnd?gr:mr:s.endingEnd=Wc)}_scheduleFading(t,e,n){const s=this._mixer,o=s.time;let r=this._weightInterpolant;r===null&&(r=s._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,c=r.sampleValues;return a[0]=o,c[0]=e,a[1]=o+t,c[1]=n,this}}const CM=new Float32Array(1);class PM extends Oo{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,s=t._clip.tracks,o=s.length,r=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let d=l[c];d===void 0&&(d={},l[c]=d);for(let h=0;h!==o;++h){const u=s[h],f=u.name;let x=d[f];if(x!==void 0)++x.referenceCount,r[h]=x;else{if(x=r[h],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,c,f));continue}const v=e&&e._propertyBindings[h].binding.parsedPath;x=new xM($e.create(n,f,v),u.ValueTypeName,u.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,c,f),r[h]=x}a[h].resultBuffer=x.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,s=t._clip.uuid,o=this._actionsByClip[s];this._bindAction(t,o&&o.knownActions[0]),this._addInactiveAction(t,s,n)}const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];o.useCount++===0&&(this._lendBinding(o),o.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.useCount===0&&(o.restoreOriginalState(),this._takeBackBinding(o))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const s=this._actions,o=this._actionsByClip;let r=o[e];if(r===void 0)r={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,o[e]=r;else{const a=r.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),r.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;const o=t._clip.uuid,r=this._actionsByClip,a=r[o],c=a.knownActions,l=c[c.length-1],d=t._byClipCacheIndex;l._byClipCacheIndex=d,c[d]=l,c.pop(),t._byClipCacheIndex=null;const h=a.actionByRoot,u=(t._localRoot||this._root).uuid;delete h[u],c.length===0&&delete r[o],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.referenceCount===0&&this._removeInactiveBinding(o)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_addInactiveBinding(t,e,n){const s=this._bindingsByRootAndName,o=this._bindings;let r=s[e];r===void 0&&(r={},s[e]=r),r[n]=t,t._cacheIndex=o.length,o.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,s=n.rootNode.uuid,o=n.path,r=this._bindingsByRootAndName,a=r[s],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[o],Object.keys(a).length===0&&delete r[s]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new G1(new Float32Array(2),new Float32Array(2),1,CM),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,o=e[s];t.__cacheIndex=s,e[s]=t,o.__cacheIndex=n,e[n]=o}clipAction(t,e,n){const s=e||this._root,o=s.uuid;let r=typeof t=="string"?Ta.findByName(s,t):t;const a=r!==null?r.uuid:t,c=this._actionsByClip[a];let l=null;if(n===void 0&&(r!==null?n=r.blendMode:n=qh),c!==void 0){const h=c.actionByRoot[o];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],r===null&&(r=l._clip)}if(r===null)return null;const d=new RM(this,r,e,n);return this._bindAction(d,l),this._addInactiveAction(d,a,o),d}existingAction(t,e){const n=e||this._root,s=n.uuid,o=typeof t=="string"?Ta.findByName(n,t):t,r=o?o.uuid:t,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,s=this.time+=t,o=Math.sign(t),r=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(s,t,o,r);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(r);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,s=this._actionsByClip,o=s[n];if(o!==void 0){const r=o.knownActions;for(let a=0,c=r.length;a!==c;++a){const l=r[a];this._deactivateAction(l);const d=l._cacheIndex,h=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=d,e[d]=h,e.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const r in n){const a=n[r].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,o=s[e];if(o!==void 0)for(const r in o){const a=o[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bh);const io=[{id:"cinema",facade:"art/facade_cinema.webp",interior:"art/int_cinema.webp",name:"سينما ليدو",blurb:"قلب البلد. سينما ليدو على الطريق، والفيلم اللي معروض اسمه «حدوتة».",x:0,z:-16,radius:14,enterLabel:"ادخل القاعة",hotspotLabel:"اتفرج على «حدوتة»",tour:1},{id:"gem",facade:"art/facade_gem.webp",interior:"art/int_museum.webp",name:"المتحف المصري الكبير",blurb:"المتحف بواجهته العالية، والأهرامات وراه على طول.",x:86,z:-64,radius:18,enterLabel:"ادخل القاعات",hotspotLabel:"شوف القناع الذهبي",tour:2},{id:"pyramids",facade:"art/facade_pyramids.webp",interior:"art/int_pyramid.webp",name:"الأهرامات",blurb:"تلات أهرام في الرملة، والقعدة هناك هادية والهوا حلو.",x:90,z:-150,radius:30,enterLabel:"ادخل الهرم",hotspotLabel:"افتح حجرة الملك",tour:3},{id:"mosque",facade:"art/facade_mosque.webp",interior:"art/int_mosque.webp",name:"مسجد نوري خطاب",blurb:"مسجد نوري خطاب بقبته ومنارتين، وساحته واسعة.",x:-56,z:-26,radius:14,enterLabel:"ادخل الجامع",hotspotLabel:"اقرا الفاتحة",tour:4},{id:"uni",facade:"art/facade_uni.webp",name:"جامعة الأزهر",blurb:"جامعة الأزهر بأقواسها وأروقتها، والمدينة الجامعية جنبها.",x:45,z:56,radius:16,enterLabel:"ادخل الجامعة",hotspotLabel:"اقعد في الحوش",tour:5},{id:"dorm",facade:"art/facade_dorm.webp",interior:"art/int_dorm.webp",name:"المدينة الجامعية",blurb:"المدينة الجامعية: عمارة طويلة بنور وبلكونات وشبابيك كتير.",x:95,z:42,radius:14,enterLabel:"ادخل الأوضة",hotspotLabel:"ذاكر شوية",tour:6},{id:"ashrafco",facade:"art/facade_ashrafco.webp",name:"أشرفكو للدهانات",blurb:"أشرفكو للدهانات: مخزن وعلب ألوان ورشّة، وريحة بوية حلوة.",x:24,z:74,radius:12,enterLabel:"ادخل المخزن",hotspotLabel:"اختار لون",tour:7},{id:"villa",facade:"art/facade_villa.webp",name:"فيلا إيمان",blurb:"البيت. فيلا واسعة بحوش وشجر وحمام سباحة، وإيمان قاعدة مستنياك.",x:-58,z:70,radius:16,enterLabel:"ادخل البيت",hotspotLabel:"قعدة في الحوش",tour:8},{id:"cafe",facade:"art/facade_cafe.webp",interior:"art/int_cafe.webp",name:"كافيه إيمي",blurb:"كافيه إيمي على الناصية: طربيزات برة وقعدة هادية مع إيمي.",x:-74,z:20,radius:12,enterLabel:"اقعد في الكافيه",hotspotLabel:"اطلب حاجة ساقعة",tour:9},{id:"park",facade:"art/facade_park.webp",interior:"art/int_park.webp",name:"مدينة الملاهي",blurb:"مدينة الملاهي: عجلة كبيرة بتلف، كاروسيل، وقطار صغير بيلف حوالين الحديقة.",x:-104,z:-58,radius:20,enterLabel:"ادخل المدينة",hotspotLabel:"اركب العجلة",tour:10},{id:"mall",facade:"art/facade_mall.webp",interior:"art/int_mall.webp",name:"مول إيمي",blurb:"مول إيمي: هدوم وإكسسوارات تلبّسها لإيمي وتغيّر شكلها.",x:26,z:130,radius:15,enterLabel:"ادخل المول",hotspotLabel:"غيّر هدوم إيمي",tour:11},{id:"nile",facade:"art/facade_nile.webp",interior:"art/int_nile.webp",name:"مرسى النيل",blurb:"مرسى النيل: فلوكة بشراع تلف بيها وتشوف المعالم من المية.",x:122,z:44,radius:14,enterLabel:"اركب الفلوكة",hotspotLabel:"لفة في النيل",tour:12},{id:"party",facade:"art/facade_party.webp",interior:"art/int_party.webp",name:"حفلة وسط البلد",blurb:"حفلة وسط البلد: مسرح وكشافات وحاجات ملوّنة، والدنيا بتبقى ليل.",x:9,z:16,radius:13,enterLabel:"ادخل الحفلة",hotspotLabel:"اطلع على المسرح",tour:13},{id:"rest",facade:"art/facade_rest.webp",interior:"art/int_rest.webp",name:"مطعم إيمي",blurb:"مطعم إيمي: افتح المطعم، استقبل الزباين، وخلّيه من مطعم صغير لمشهور.",x:-40,z:128,radius:14,enterLabel:"ادخل المطعم",hotspotLabel:"حضّر طلب",tour:null},{id:"zoo",facade:"art/facade_zoo.webp",interior:"art/int_zoo.webp",name:"حديقة الحيوانات",blurb:"حديقة الحيوانات: أسد وفيل وزرافة، تدخل وتتفرج وتطعمهم بإيدك.",x:80,z:124,radius:18,enterLabel:"ادخل الحديقة",hotspotLabel:"اطعم الزرافة",tour:null},{id:"station",facade:"art/facade_station.webp",interior:"art/int_station.webp",name:"محطة بنزين",blurb:"محطة بنزين: عبّي العربية واغسلها، والبنزين بيخلص من السواقة.",x:-20,z:112,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"عبّي بنزين",tour:null},{id:"bday",facade:"art/facade_bday.webp",interior:"art/int_bday.webp",name:"عيد ميلاد إيمي",blurb:"حفلة عيد ميلاد إيمي: كعكة وشموع وهدايا وبالونات.",x:52,z:98,radius:14,enterLabel:"ادخل الحفلة",hotspotLabel:"اطفي الشمع",tour:null},{id:"tower",facade:"art/facade_tower.webp",interior:"art/int_tower.webp",name:"برج القاهرة",blurb:"برج القاهرة: اطلع فوقه وشوف المدينة كلها من فوق.",x:-118,z:24,radius:16,enterLabel:"اطلع البرج",hotspotLabel:"شوف المدينة من فوق",tour:null},{id:"wed",facade:"art/facade_wed.webp",interior:"art/int_wed.webp",name:"جنينة الفرح",blurb:"جنينة الفرح: كوشة وكراسي وورد، ومكان تقول فيه لإيمي اللي في قلبك.",x:-104,z:150,radius:16,enterLabel:"ادخل الجنينة",hotspotLabel:"قول اللي في قلبك",tour:null},{id:"flat",facade:"art/facade_flat.webp",interior:"art/int_flat.webp",name:"شقة أحمد",blurb:"شقتك انت. بتفرشها باللي بتجمعه من اللعبة.",x:60,z:-40,radius:12,enterLabel:"ادخل الشقة",hotspotLabel:"رتّب الشقة",tour:null},{id:"train",facade:"art/facade_train.webp",interior:"art/int_train.webp",name:"محطة مصر",blurb:"محطة مصر: من هنا تركب القطر لإسكندرية، وتلف البحر والكورنيش وترجع.",x:100,z:80,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"اركب القطر",tour:null},{id:"airport",facade:"art/facade_airport.webp",interior:"art/int_airport.webp",name:"مطار القاهرة",blurb:"مطار القاهرة: من هنا تسافر إسكندرية وتشوف القلعة والمكتبة والكورنيش.",x:150,z:118,radius:20,enterLabel:"ادخل المطار",hotspotLabel:"اسافر إسكندرية",tour:null}],IM=io.filter(i=>i.tour).sort((i,t)=>i.tour-t.tour),ou=i=>io.find(t=>t.id===i),ji={title:"عالم إيمي",intro:["إنت أحمد، وإيمي معاك. امشي بالچويستيك اللي تحت شمال، واجري لو مستعجل.","الجولة ١٣ محطة. امشي على السهم، وكل محطة توصّلها بتاخد ٥ عملات.","تقدمك بيتحفظ لوحده، وتقدر تكمل من نفس المكان."],start:"ابدأ الجولة",resume:"كمّل من حيث ما وقفت؟",resumeYes:"كمّل",resumeNo:"من الأول",emyLines:["هوا الجو هنا حلو أوي، خدني نتمشى؟","بص على الأهرامات، كل مرة بشوفها بحس إني في حدوتة.","إحنا رايحين فين بعد كده؟","بحب المشي معاك في البلد.","لسه فاضل مشوار؟ خد وقتك، أنا مبسوطة."],loveTiers:["أصحاب","قريبين من بعض","إيمي بتحبك","قلب واحد"],exit:"اخرج"};function Jc(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Dn;let l=0;for(let d=0;d<i.length;++d){const h=i[d];let u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,d),l+=f}}if(e){let d=0;const h=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let x=0;x<f.count;++x)h.push(f.getX(x)+d);d+=i[u].attributes.position.count}c.setIndex(h)}for(const d in o){const h=Lm(o[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,h)}for(const d in r){const h=r[d][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let u=0;u<h;++u){const f=[];for(let v=0;v<r[d].length;++v)f.push(r[d][v][u]);const x=Lm(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(x)}}return c}function Lm(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const d=i[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=d.count*e}const r=new t(o),a=new _i(r,e,n);let c=0;for(let l=0;l<i.length;++l){const d=i[l];if(d.isInterleavedBufferAttribute){const h=c/e;for(let u=0,f=d.count;u<f;u++)for(let x=0;x<e;x++){const v=d.getComponent(u,x);a.setComponent(u+h,x,v)}}else r.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}const Eo=14995624,Bd=12757118,LM=12428156,DM=2832194,zd=7030054,bc=3813414,Dm=[4156248,3104122,7162671,9062970,4873579];let _a=null;function UM(){if(_a)return _a;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,62);return e.addColorStop(0,"rgba(255,226,180,0.95)"),e.addColorStop(.35,"rgba(255,186,120,0.45)"),e.addColorStop(.7,"rgba(255,160,90,0.14)"),e.addColorStop(1,"rgba(255,150,80,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),_a=new Qe(i),_a.colorSpace=ve,_a}function NM(i){let t=i*2654435761%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647)/2147483647}function FM(i,t){const{w:e,h:n,d:s,kind:o="generic",seed:r=1,mat:a}=t,c=s/2,l=NM(r),d=new Map,h=(w,U)=>{d.has(U)||d.set(U,[]),d.get(U).push(w)},u=(w,U,I,B,q,G,et)=>{const $=new O(w,U,I);$.translate(q,G,et),h($,B)},f=Dm[Math.floor(l()*Dm.length)],x=["cafe","mall","warehouse","gas","hall"].includes(o),v=n>=10;u(e+.24,1,s+.24,LM,0,.5,0);const p=Math.min(2.2,Math.max(1.5,e*.15)),m=2.75,y=(l()<.5?-1:1)*Math.min(e*.24,2.6);u(p,m,.16,4862756,y,m/2+.12,c-.12),u(p*.46,m-.12,.09,zd,y-p*.24,m/2+.12,c-.05),u(p*.46,m-.12,.09,zd,y+p*.24,m/2+.12,c-.05),u(.22,m+.32,.36,Eo,y-p/2-.11,(m+.32)/2+.1,c-.06),u(.22,m+.32,.36,Eo,y+p/2+.11,(m+.32)/2+.1,c-.06),u(p+.7,.36,.4,Eo,y,m+.3,c-.04),u(p+.9,.16,.55,Bd,y,.25,c+.2),u(p+1.3,.15,.95,Eo,y,.13,c+.5);function S(w,U,I,B,q){u(I,B,.14,DM,w,U,c-.11),u(I+.34,.15,.34,Eo,w,U-B/2-.075,c-.02),u(I+.26,.18,.28,Eo,w,U+B/2+.09,c-.02),q&&(u(I*.48,B*.98,.07,f,w-I*.73,U,c+.07),u(I*.48,B*.98,.07,f,w+I*.73,U,c+.07))}const b=Math.max(1,Math.floor((n-3.6)/3)),N=1,L=1.45;for(let w=0;w<b;w++){const U=1.75+w*3;if(U+L/2>n-1)break;const I=e-1.4,B=Math.max(2,Math.round(I/2.9));for(let q=0;q<B;q++){const G=-I/2+I/(B-1||1)*q;w===0&&Math.abs(G-y)<p*.5+N*.9||x&&w===0||S(G,U,N,L,l()>.35)}}if(x){const w=Math.min(e*.72,9);u(w,2,.12,2042419,0,1.35,c-.08),u(w+.4,.24,.34,zd,0,2.5,c+.04);const U=Math.min(e*.84,11);u(U,.12,1.7,10115658,0,2.95,c+.85);for(let I=0;I<5;I++){const B=U/5;u(B*.5,.13,1.72,15260092,-U/2+B*(I+.5),2.95,c+.85)}}if(v){const U=Math.min(e*.52,5.2);u(U,.18,1.25,Eo,0,4.6,c+.62),u(U,.1,.12,bc,0,4.6+1.02,c+1.2);for(let I=-2;I<=2;I++)u(.07,.9,.07,bc,I*U/5,4.6+.56,c+1.2);u(.2,.5,1.2,Bd,-U/2+.3,4.6-.3,c+.5),u(.2,.5,1.2,Bd,U/2-.3,4.6-.3,c+.5)}const P=y+(y>0?-1:1)*(p/2+.95);u(.1,.1,.34,bc,P,3.02,c+.16),u(.26,.06,.26,bc,P,3.24,c+.34);const z=new g(new O(.19,.3,.19),a(16767392,{emissive:16757596,emissiveIntensity:.85,roughness:.4}));z.position.set(P,3.08,c+.34),i.add(z);const V=UM(),_=new g(new Te(2.9,3.4),new _e({map:V,color:16758903,transparent:!0,opacity:.55,blending:Sr,depthWrite:!1,toneMapped:!1}));_.position.set(P-.35,2.3,c+.05),i.add(_);for(const[w,U]of d){const I=Jc(U,!1);if(!I)continue;const B=new g(I,a(w));B.castShadow=!0,B.receiveShadow=!0,i.add(B)}}class cl extends g{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new ti;const n=this,s=e.color!==void 0?new se(e.color):new se(8355711),o=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,c=e.shader||cl.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,d=new js,h=new k,u=new k,f=new k,x=new Ue,v=new k(0,0,-1),p=new qe,m=new k,y=new k,S=new qe,b=new Ue,N=this.camera,L=new ro(o,r,{samples:l,type:Lr}),P=new is({name:c.name!==void 0?c.name:"unspecified",uniforms:T1.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});P.uniforms.tDiffuse.value=L.texture,P.uniforms.color.value=s,P.uniforms.textureMatrix.value=b,this.material=P,this.onBeforeRender=function(z,V,_){if(u.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(_.matrixWorld),x.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(x),m.subVectors(u,f),m.dot(h)>0)return;m.reflect(h).negate(),m.add(u),x.extractRotation(_.matrixWorld),v.set(0,0,-1),v.applyMatrix4(x),v.add(f),y.subVectors(u,v),y.reflect(h).negate(),y.add(u),N.position.copy(m),N.up.set(0,1,0),N.up.applyMatrix4(x),N.up.reflect(h),N.lookAt(y),N.far=_.far,N.updateMatrixWorld(),N.projectionMatrix.copy(_.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(N.projectionMatrix),b.multiply(N.matrixWorldInverse),b.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(h,u),d.applyMatrix4(N.matrixWorldInverse),p.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const w=N.projectionMatrix;S.x=(Math.sign(p.x)+w.elements[8])/w.elements[0],S.y=(Math.sign(p.y)+w.elements[9])/w.elements[5],S.z=-1,S.w=(1+w.elements[10])/w.elements[14],p.multiplyScalar(2/p.dot(S)),w.elements[2]=p.x,w.elements[6]=p.y,w.elements[10]=p.z+1-a,w.elements[14]=p.w,n.visible=!1;const U=z.getRenderTarget(),I=z.xr.enabled,B=z.shadowMap.autoUpdate;z.xr.enabled=!1,z.shadowMap.autoUpdate=!1,z.setRenderTarget(L),z.state.buffers.depth.setMask(!0),z.autoClear===!1&&z.clear(),z.render(V,N),z.xr.enabled=I,z.shadowMap.autoUpdate=B,z.setRenderTarget(U);const q=_.viewport;q!==void 0&&z.state.viewport(q),n.visible=!0},this.getRenderTarget=function(){return L},this.dispose=function(){L.dispose(),n.material.dispose()}}}cl.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const kd={width:18,streetZ:20,houseFrontZ:8,plateCropBottom:.2285,gateHole:{u0:.4167,u1:.6185,vTop:.453}};function pt(i,t={}){return new Kt({color:i,roughness:.9,metalness:.02,...t})}function Q(i,t,e,n,s){const o=new g(new O(i,t,e),pt(n,s));return o.castShadow=!0,o.receiveShadow=!0,o}function Um(i,t,e,n,s=10){const o=document.createElement("canvas");o.width=o.height=512;const r=o.getContext("2d");r.fillStyle=n,r.fillRect(0,0,512,512);const a=512/i,c=512/t;for(let d=0;d<i;d++)for(let h=0;h<t;h++){const u=1-s/200+Math.random()*(s/100),f=e.match(/\d+/g).map(x=>Math.min(255,Math.round(+x*u)));r.fillStyle=`rgb(${f[0]},${f[1]},${f[2]})`,r.fillRect(d*a+1.5,h*c+1.5,a-3,c-3)}const l=new Qe(o);return l.colorSpace=ve,l.wrapS=l.wrapT=Xe,l}let To=null;function Nm(){if(To)return To;const i=512,t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d");e.fillStyle="#cbb08a",e.fillRect(0,0,i,i);for(let n=0;n<90;n++){const s=Math.random()*i,o=Math.random()*i,r=40+Math.random()*90,a=.012+Math.random()*.022,c=Math.random()>.45,l=e.createRadialGradient(s,o,0,s,o,r);l.addColorStop(0,c?`rgba(126,102,72,${a})`:`rgba(230,214,186,${a})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,o,r,0,Math.PI*2),e.fill()}for(let n=0;n<900;n++)e.fillStyle=`rgba(96,78,56,${.015+Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*i,1.4,1.4);return To=new Qe(t),To.colorSpace=ve,To.wrapS=To.wrapT=Xe,To}let ks=null;function OM(){if(ks)return ks;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#a8916f",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*32,o=n*64+s-32,r=e*64,a=158+(e*7+n*5)%4*9;t.fillStyle=`rgb(${a},${a-18},${a-52})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(104,86,62,0.55)",t.fillRect(o,r,64,2),t.fillRect(o,r,2,64)}return ks=new Qe(i),ks.colorSpace=ve,ks.wrapS=ks.wrapT=Xe,ks.repeat.set(9,7),ks}let Hs=null;function BM(){if(Hs)return Hs;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#d8c7a4",t.fillRect(0,0,128,128);const e=["#4a6f7a","#7d5560","#cdbb98","#41665c","#6f8f96","#a8825f"];let n=7;const s=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<128;o+=8)for(let r=0;r<128;r+=8){const a=e[Math.floor(s()*e.length)];t.fillStyle=s()<.08?"#b9a684":a,t.fillRect(o+1,r+1,6,6),t.fillStyle=`rgba(20,16,12,${.05+s()*.16})`,t.fillRect(o+1,r+1,6,6)}return Hs=new Qe(i),Hs.colorSpace=ve,Hs.wrapS=Hs.wrapT=Xe,Hs.repeat.set(16,3),Hs}function zM(i=2.5,t=.62){const n=new Te(t,i,1,5),s=n.attributes.position;for(let o=0;o<s.count;o++){const a=(s.getY(o)+i/2)/i;s.setX(o,s.getX(o)*(1-a*.72)),s.setZ(o,-a*a*i*.42)}return n.computeVertexNormals(),n.translate(0,i/2,0),n}function Fm(i,t,e=6){const n=new Yt;n.position.set(i,0,t);const s=new g(new nt(.17,.3,e,8),pt(9071172));s.position.y=e/2,s.castShadow=!0,n.add(s);const o=pt(4156218,{side:De}),r=new g(new Wt(.34,8,6),pt(4878138));r.position.y=e+.1,r.castShadow=!0,n.add(r);const a=11;for(let c=0;c<a;c++){const l=c/a*Math.PI*2+(c%2?.12:0),d=c%3===0,h=d?3:2.4,u=new Yt;u.position.set(0,e+.12,0),u.rotation.y=l;const f=new g(zM(h,d?.7:.56),o);f.rotation.x=d?1.25:.85,f.castShadow=!0,u.add(f),n.add(u)}return n}let Vs=null;function kM(){if(Vs)return Vs;const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#3f9fbe",t.fillRect(0,0,256,256);for(let e=0;e<90;e++){const n=e*37%256,s=40+e*53%150,o=e*71%256;t.strokeStyle=e%3===0?"rgba(226,248,252,0.30)":"rgba(28,104,128,0.22)",t.lineWidth=1+e%3,t.beginPath(),t.moveTo(o,n),t.bezierCurveTo(o+s*.3,n-5,o+s*.6,n+5,o+s,n),t.stroke()}return Vs=new Qe(i),Vs.colorSpace=ve,Vs.wrapS=Vs.wrapT=Xe,Vs.repeat.set(2.5,3.5),Vs}function HM({group:i,addCollider:t,toWorld:e,addInterior:n}){const{width:s,streetZ:o,houseFrontZ:r}=kd,a=s/2,c=s/1.5,l=kd.plateCropBottom,d=c*(1-l),h=kd.gateHole,u=-.01760000000000006*s,f=(h.u0-.5)*s+u,x=(h.u1-.5)*s+u,v=(h.vTop-l)*c,p=-a+u,m=a+u,y=.6,S=new La().load("/emy-world-3d/art/villa_front_wide.webp");S.colorSpace=ve,S.wrapS=S.wrapT=Xn;const b=pt(10980454),N=(T,M,D,W,J,yt,te,Qt,Nt,de)=>{const en=new Te(M-T,W-D);let je;if(de)je=new g(en,b),je.rotation.y=Math.PI;else{const gn=S.clone();gn.needsUpdate=!0,gn.wrapS=gn.wrapT=Xn,gn.repeat.set(yt-J,Qt-te),gn.offset.set(J,te),je=new g(en,new _e({map:gn,toneMapped:!1}))}je.position.set((T+M)/2,(D+W)/2,Nt),je.receiveShadow=!de,i.add(je)};N(p,f,0,d,0,h.u0,l,1,o),N(x,m,0,d,h.u1,1,l,1,o),N(f,x,v,d,h.u0,h.u1,h.vTop,1,o),N(p,f,0,d,0,1,0,1,o-y,!0),N(x,m,0,d,0,1,0,1,o-y,!0),N(f,x,v,d,0,1,0,1,o-y,!0);const L=(T,M,D,W,J)=>{const yt=new g(new Te(T,M),b);yt.rotation.y=J,yt.position.set(D,W,o-y/2),i.add(yt)};L(y,v,f,v/2,Math.PI/2),L(y,v,x,v/2,-Math.PI/2);const P=new g(new Te(x-f,y),b);P.rotation.x=Math.PI/2,P.position.set((f+x)/2,v,o-y/2),i.add(P),[[p,f],[x,m]].forEach(([T,M])=>{const D=e((T+M)/2,o-y/2);t(D.x,D.z,M-T,y+.2)});const z=pt(2369068,{metalness:.5,roughness:.5}),V=v-.1,_=(x-f)/2;[-1,1].forEach(T=>{const M=new Yt;M.position.set(T<0?f+.05:x-.05,0,o-.16),M.rotation.y=-T*1.18;for(let D=0;D<7;D++){const W=new g(new O(.05,V,.05),z);W.position.set(-T*(.14+D*(_-.28)/6),V/2+.04,0),W.castShadow=!0,M.add(W)}[.3,V*.55,V-.16].forEach(D=>{const W=new g(new O(_-.14,.06,.05),z);W.position.set(-T*_/2,D,0),M.add(W)}),i.add(M)});const w=o-r,U=new g(new O(s-1.2,.16,w),new Kt({map:OM(),roughness:1}));U.position.set(0,.08,(o+r)/2),U.receiveShadow=!0,i.add(U);const I=-4.35,B=pt(14074266,{roughness:.9}),q=pt(5128233,{roughness:.97}),G=o-y,et=new g(new Te(1.7,2),q);et.position.set(I,1.05,G+.02),i.add(et),[-1,1].forEach(T=>{const M=Q(.22,2.15,.14,12560256);M.position.set(I+T*.96,1.075,G-.05),i.add(M);const D=Q(.3,.22,.2,11573874);D.position.set(I+T*.96,.11,G-.08),i.add(D)});const $=new g(new nt(1.07,1.07,.14,22,1,!1,0,Math.PI),B);$.rotation.x=Math.PI/2,$.position.set(I,2.15,G-.05),i.add($);const rt=new g(new nt(.86,.86,.1,20,1,!1,0,Math.PI),q);rt.rotation.x=Math.PI/2,rt.position.set(I,2.15,G+.02),i.add(rt);const mt=pt(3498031,{roughness:.9}),xt=pt(4485178,{roughness:.9}),Ht=pt(5340485,{roughness:.9});for(let T=0;T<76;T++){const M=T/75,D=.4+M*2.7,W=1.25*(1-M*.72),J=Math.sin(T*2.3)*W+Math.sin(T*.7)*.25,yt=.062+T*7%6*.015,te=new g(new Wt(yt,6,4),[mt,xt,Ht][T%3]);te.position.set(-5.9+J,D,G-.14-T*3%5*.055),te.scale.set(1,.72,.5),te.rotation.set(.3*Math.sin(T),T*.7,.4*Math.cos(T*1.3)),i.add(te)}const ne=Q(1.7,.09,.46,13087114);ne.position.set(I,.45,G-.62),i.add(ne),[-.62,.62].forEach(T=>{const M=Q(.16,.42,.4,11771256);M.position.set(I+T,.21,G-.62),i.add(M)});const st=I+1.12,vt=G-.34,Pt=3092276,Ut=Q(.05,.44,.3,Pt);Ut.position.set(st,2.36,G-.14),i.add(Ut);const oe=Q(.05,.05,.32,Pt);oe.position.set(st,2.6,G-.26),i.add(oe);const jt=new g(new On(.2,.14,4),pt(Pt,{metalness:.5,roughness:.6}));jt.rotation.y=Math.PI/4,jt.position.set(st,2.53,vt),i.add(jt);const Ct=Q(.26,.04,.26,Pt);Ct.position.set(st,2.17,vt),i.add(Ct),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([T,M])=>{const D=Q(.024,.34,.024,Pt);D.position.set(st+T*.1,2.35,vt+M*.1),i.add(D)});const Dt=new g(new O(.16,.3,.16),new Kt({color:16768174,emissive:16755023,emissiveIntensity:.26,roughness:.55,transparent:!0,opacity:.8}));Dt.position.set(st,2.35,vt),i.add(Dt);const Gt=new g(new Wt(.028,8,6),pt(Pt));Gt.position.set(st,2.62,vt),i.add(Gt);const R=new Le(16761478,2.6,6,2);R.position.set(st,2.3,vt-.18),i.add(R);const ft=Nm();ft.repeat.set(1.35,.62);const it=new Kt({map:ft,roughness:.95}),at={"-1":3.5,1:1.45};[-1,1].forEach(T=>{const M=at[String(T)],D=new g(new O(.5,M,w),it);D.position.set(T*(a-.9),M/2,(o+r)/2),D.castShadow=!0,D.receiveShadow=!0,i.add(D);const W=Q(.6,.26,w,10125401);W.position.set(T*(a-.9),.13,(o+r)/2),i.add(W);const J=Q(.66,.12,w,12757892);J.position.set(T*(a-.9),M+.06,(o+r)/2),i.add(J);const yt=e(T*(a-.9),(o+r)/2);t(yt.x,yt.z,.6,w)});const ut=new Yt;ut.position.set(0,0,14.4);const Tt=3.6,It=5,C=.45,E=new cl(new Te(Tt,It),{clipBias:.004,textureWidth:384,textureHeight:384,color:4025206});E.rotation.x=-Math.PI/2,E.position.y=.26,ut.add(E);const H=new g(new Te(Tt,It),new _e({map:kM(),transparent:!0,opacity:.34,depthWrite:!1}));H.rotation.x=-Math.PI/2,H.position.y=.272,ut.add(H);const lt=H.material.map,Mt=()=>{const T=performance.now();lt.offset.x=T*45e-6%1,lt.offset.y=T*28e-6%1,H.material.opacity=.3+Math.sin(T*7e-4)*.08,requestAnimationFrame(Mt)};requestAnimationFrame(Mt);const ht=new Kt({map:BM(),roughness:.85}),kt=.34;[[C,kt,It+C*2,-2.025,0],[C,kt,It+C*2,Tt/2+C/2,0],[Tt,kt,C,0,It/2+C/2],[Tt,kt,C,0,-2.725]].forEach(([T,M,D,W,J])=>{const yt=new g(new O(T,M,D),ht);yt.position.set(W,M/2,J),yt.castShadow=!0,yt.receiveShadow=!0,ut.add(yt)});const dt=new _e({color:3099216});[[Tt+.1,.06,0,-2.53],[Tt+.1,.06,0,It/2+.03],[.06,It,-1.83,0],[.06,It,Tt/2+.03,0]].forEach(([T,M,D,W])=>{const J=new g(new O(T,.04,M),dt);J.position.set(D,kt-.01,W),ut.add(J)}),i.add(ut);const pe=e(0,14.4);t(pe.x,pe.z,Tt+C*2,It+C*2),[-1,1].forEach(T=>{const M=Q(1.9,.06,w-.6,13218959);M.position.set(T*3.35,.19,(o+r)/2),i.add(M)}),[[-7.7,16.2],[-7.9,18.9],[7.6,17]].forEach(([T,M])=>{const D=Fm(T,M,6.5);i.add(D);const W=e(T,M);t(W.x,W.z,.8,.8)}),[[-4.4,18.6],[4.4,18.6]].forEach(([T,M])=>{const D=new g(new nt(.5,.36,.8,10),pt(11036490));D.position.set(T,.4,M),D.castShadow=!0,i.add(D);const W=[4156216,4880962,3498031,5340485];for(let J=0;J<9;J++){const yt=J/9*Math.PI*2+J%3*.3,te=.28+J*5%4*.045,Qt=new g(new Wt(te,8,6),pt(W[J%4]));Qt.position.set(T+Math.cos(yt)*.22,1.05+J*3%5*.055,M+Math.sin(yt)*.22),Qt.scale.set(1,.72,1),Qt.rotation.set(.4*Math.sin(yt),yt,.3*Math.cos(yt)),Qt.castShadow=!0,i.add(Qt)}});const At=pt(11036490),gt=pt(5208644);pt(11023710);const ct=(T,M,D=1)=>{const W=new Yt;W.position.set(T,0,M);const J=new g(new nt(.42*D,.3*D,.72*D,12),At);J.position.y=.36*D,J.castShadow=!0,W.add(J);const yt=[4156216,4880962,3498031];for(let Qt=0;Qt<11;Qt++){const Nt=new g(new Wt(.22*D,8,6),pt(yt[Qt%3])),de=Qt/11*Math.PI*2+Qt%4*.2,en=(.78+Qt*7%6/10*.5)*D;Nt.position.set(Math.cos(de)*(.16+Qt*3%5/40)*D,en,Math.sin(de)*(.16+Qt*5%5/40)*D),Nt.scale.set(1,.55,.8),Nt.rotation.set(.5*Math.sin(de),-de,.4*Math.cos(de)),Nt.castShadow=!0,W.add(Nt)}for(let Qt=0;Qt<3;Qt++){const Nt=new g(new Wt(.2*D,8,6),gt),de=Qt/3*Math.PI*2+.6;Nt.position.set(Math.cos(de)*.13*D,(1.05+Qt%2*.14)*D,Math.sin(de)*.13*D),Nt.scale.set(1,.75,1),W.add(Nt)}i.add(W);const te=e(T,M);t(te.x,te.z,.9*D,.9*D)};[[-6.4,18.3,1],[-6.7,15.6,.85],[-6.4,12.9,1.1],[6.2,18.2,.9],[6.5,12.4,1]].forEach(([T,M,D])=>ct(T,M,D));const Et=13877408,St=9071172;[[3.4,15.2],[3.4,13.3]].forEach(([T,M])=>{const D=new Yt;D.position.set(T,0,M),D.rotation.y=-.06;const W=Q(.76,.09,2,St);W.position.y=.34,D.add(W);const J=Q(.66,.1,1.3,Et,{roughness:.95});J.position.set(0,.44,.32),D.add(J);const yt=Q(.66,.1,.82,Et,{roughness:.95});yt.position.set(0,.66,-.66),yt.rotation.x=.62,D.add(yt),[-1,1].forEach(te=>{const Qt=Q(.06,.06,2,St);Qt.position.set(te*.36,.44,0),D.add(Qt)}),[[-.3,.86],[.3,.86],[-.3,-.86],[.3,-.86]].forEach(([te,Qt])=>{const Nt=Q(.07,.34,.07,St);Nt.position.set(te,.17,Qt),D.add(Nt)}),i.add(D)});const $t=8,ue=r-15,Y={uA:.4362,uB:1,vA:.5166,vB:1},ot=$t*2*(Y.vB-Y.vA)*1024/((Y.uB-Y.uA)*1536),wt={x0:-5.23,x1:-3.47,top:2.9},tt=new La().load("/emy-world-3d/art/villa_courtyard.webp");tt.colorSpace=ve,tt.wrapS=tt.wrapT=Xn,((T,M,D,W,J,yt,te,Qt,Nt,de,en,je,gn)=>{const Ri=kn=>te+(kn-M)/(D-M)*(Qt-te),Ql=kn=>Nt+kn/W*(de-Nt),ia=(kn,Ci,xo,Za,Ka,sa,Sp,wg,yg,Mg)=>{const bp=new Te(Ci-kn,Za-xo);let oa;if(Mg)oa=new g(bp,b),oa.rotation.y=Math.PI;else{const Zo=T.clone();Zo.needsUpdate=!0,Zo.wrapS=Zo.wrapT=Xn,Zo.repeat.set(sa-Ka,wg-Sp),Zo.offset.set(Ka,Sp),oa=new g(bp,new _e({map:Zo,toneMapped:!1}))}oa.position.set((kn+Ci)/2,(xo+Za)/2,yg),i.add(oa)};[!1,!0].forEach(kn=>{const Ci=kn?J-yt:J;ia(M,en,0,W,te,Ri(en),Nt,de,Ci,kn),ia(je,D,0,W,Ri(je),Qt,Nt,de,Ci,kn),ia(en,je,gn,W,Ri(en),Ri(je),Ql(gn),de,Ci,kn)});const Mp=(kn,Ci,xo,Za,Ka)=>{const sa=new g(new Te(kn,Ci),b);sa.rotation.y=Ka,sa.position.set(xo,Za,J-yt/2),i.add(sa)};Mp(yt,gn,en,gn/2,Math.PI/2),Mp(yt,gn,je,gn/2,-Math.PI/2);const td=new g(new Te(je-en,yt),b);td.rotation.x=Math.PI/2,td.position.set((en+je)/2,gn,J-yt/2),i.add(td),[[M,en],[je,D]].forEach(([kn,Ci])=>{const xo=e((kn+Ci)/2,J-yt/2);t(xo.x,xo.z,Ci-kn,yt+.2)})})(tt,-$t,$t,ot,r,.4,Y.uA,Y.uB,Y.vA,Y.vB,wt.x0,wt.x1,wt.top);const Xt=-$t,ce=.6,Jt=-14,le=-7,sn=(T,M,D,W)=>{const J=Q($t*2+D,M,r+.35-le+D/2,W);J.position.set(0,T,(r+.35+le)/2+D/4),i.add(J);const yt=Q($t-ce+D/2,M,le-Jt+.35+D/2,W);yt.position.set((ce+$t)/2+D/4,T,(le+Jt-.35)/2),i.add(yt)};sn(ot+.15,.35,0,10125148),sn(ot-.25,.4,.1,15259828);const Je=Q($t*2-.4,.2,1.8,14205856);Je.position.set(0,.1,r+.9),Je.receiveShadow=!0,i.add(Je),[-1,1].forEach(T=>{const M=Q(.14,wt.top,.56,12559484);M.position.set(T<0?wt.x0+.07:wt.x1-.07,wt.top/2,r-.2),i.add(M)});const Un=Q(wt.x1-wt.x0,.16,.56,12559484);Un.position.set((wt.x0+wt.x1)/2,wt.top-.08,r-.2),i.add(Un);const Ve=wt.x1-wt.x0-.14,on=wt.top-.26,Tn=.07,wi=6965803,ze=9069112,Mn={roughness:.32,metalness:.72},Ne=new Yt;Ne.position.set(wt.x0+.07,.02,r-.12),Ne.rotation.y=-1.02;const zn=Q(Ve,on,Tn,wi,{roughness:.74});zn.position.set(-Ve/2,on/2,0),Ne.add(zn),[[Ve*.6,on*.3,-Ve/2,on*.3],[Ve*.6,on*.4,-Ve/2,on*.72]].forEach(([T,M,D,W])=>{[-1,1].forEach(J=>{const yt=Q(T,M,.022,ze,{roughness:.8});yt.position.set(D,W,J*(Tn/2+.004)),Ne.add(yt)})}),[-1,1].forEach(T=>{const M=T*(Tn/2+.008),D=10516549;[-1,1].forEach(W=>{const J=Q(.075,on,.016,D);J.position.set(W<0?-.037:-1.5830000000000002,on/2,M),Ne.add(J)}),[.06,on*.52,on-.05].forEach(W=>{const J=Q(Ve,.07,.016,D);J.position.set(-Ve/2,W,M),Ne.add(J)})});const Ae=Q(.014,on-.06,Tn+.02,11569746);Ae.position.set(-Ve,on/2,0),Ne.add(Ae),[-1,1].forEach(T=>{const M=Q(.1,.24,.014,11569982,Mn);M.position.set(-1.4700000000000002,1.04,T*(Tn/2+.018)),Ne.add(M);const D=Q(.13,.032,.032,11569982,Mn);D.position.set(-1.4100000000000001,1.04,T*(Tn/2+.048)),Ne.add(D)}),i.add(Ne);const Re=(wt.x0+wt.x1)/2,Fe=new Le(16770236,42,24,2);Fe.position.set(Re,4.2,r+6),i.add(Fe);const Ce=new Le(16767398,12,18,2);Ce.position.set(Re,1.9,r+3.2),i.add(Ce);const A=new Le(16765602,3,9,2);A.position.set(Re,2.6,r-2.2),i.add(A);const F=$t,Z=ue,j=r,X=3.9,_t=.35;if(n){const T=e(-F,Z),M=e(F,j);n(Math.min(T.x,M.x),Math.max(T.x,M.x),Math.min(T.z,M.z),Math.max(T.z,M.z),3.9)}const Ft=(()=>{const T=document.createElement("canvas");T.width=T.height=512;const M=T.getContext("2d"),D=7,W=512/D;for(let yt=0;yt<D;yt++){const te=.88+Math.random()*.24;M.fillStyle=`rgb(${Math.round(150*te)},${Math.round(104*te)},${Math.round(66*te)})`,M.fillRect(0,yt*W,512,W);for(let Qt=0;Qt<26;Qt++){M.strokeStyle=`rgba(88,58,34,${.04+Math.random()*.07})`,M.lineWidth=1;const Nt=yt*W+Math.random()*W;M.beginPath(),M.moveTo(0,Nt);for(let de=0;de<=512;de+=32)M.lineTo(de,Nt+Math.sin(de*.014+yt*2)*1.6);M.stroke()}M.fillStyle="rgba(58,36,20,0.5)",M.fillRect(yt*.29%1*512,yt*W,2,W),M.fillStyle="rgba(52,32,18,0.45)",M.fillRect(0,yt*W,512,2)}const J=new Qe(T);return J.colorSpace=ve,J.wrapS=J.wrapT=Xe,J.repeat.set(F*2/1.4,(j-Z)/3),J})(),qt=new g(new O(F*2,.2,j-Z),new Kt({map:Ft,roughness:.72}));qt.position.set(0,.1,(j+Z)/2-.3),qt.receiveShadow=!0,i.add(qt);const Zt=(()=>{const T=document.createElement("canvas");T.width=T.height=256;const M=T.getContext("2d"),D=M.createRadialGradient(128,128,10,128,128,176);D.addColorStop(0,"#efe0c2"),D.addColorStop(.55,"#d9c6a4"),D.addColorStop(1,"#b39a78"),M.fillStyle=D,M.fillRect(0,0,256,256);const W=new Qe(T);return W.colorSpace=ve,W})(),re=new Kt({map:Zt,roughness:.95,emissive:14272164,emissiveIntensity:.34}),he=(j+Z)/2-.45+(j-Z-.9)/2,ie=(j+Z)/2-.45-(j-Z-.9)/2,Me=6.5,Ee=-1.9,ke=-6.6,Nn=(T,M,D,W)=>{const J=new g(new O(M-T,.24,D-W),re);J.position.set((T+M)/2,X,(D+W)/2),i.add(J)};Nn(-F-.2,Me,he,ie),Nn(Me,F+.2,he,Ee),Nn(Me,F+.2,ke,ie);const Pe=j-Z,ee=(j+Z)/2,an=Nm().clone();an.needsUpdate=!0,an.wrapS=an.wrapT=Xe,an.repeat.set(1.1,.9);const xe=new Kt({map:an,bumpMap:an,bumpScale:.045,color:16777215,roughness:.95});[-1,1].forEach(T=>{const M=new g(new O(_t,ot,Pe),xe);M.position.set(T*F,ot/2,ee),M.receiveShadow=!0,i.add(M);const D=e(T*F,ee);t(D.x,D.z,_t+.1,Pe)});const mn=5.7,Yn=1.4,hn=2.3,Br=mn-Yn/2,ln=mn+Yn/2;for(const[T,M]of[[-F,Br],[ln,F]]){const D=M-T,W=new g(new O(D,ot,_t),xe);W.position.set((T+M)/2,ot/2,Z),W.receiveShadow=!0,i.add(W);const J=e((T+M)/2,Z);t(J.x,J.z,D,_t+.1)}const yi=new g(new O(Yn,ot-hn,_t),xe);yi.position.set(mn,(ot+hn)/2,Z),yi.receiveShadow=!0,i.add(yi);const ko=pt(13349261,{roughness:.95});[-1,1].forEach(T=>{const M=new g(new O(.05,hn,_t+.04),ko);M.position.set(mn+T*(Yn/2-.025),hn/2,Z),i.add(M)});const $n=new g(new O(Yn,.05,_t+.04),ko);$n.position.set(mn,hn-.025,Z),i.add($n);const Ho=pt(7031342,{roughness:.7});[-1,1].forEach(T=>{const M=new g(new O(.09,hn+.09,.06),Ho);M.position.set(mn+T*(Yn/2+.045),(hn+.09)/2,Z+_t/2+.03),i.add(M)});const ka=new g(new O(Yn+.18,.09,.06),Ho);ka.position.set(mn,hn+.045,Z+_t/2+.03),i.add(ka);const zr=new g(new O(Yn+.1,.03,_t+.16),pt(9069112,{roughness:.6}));zr.position.set(mn,.215,Z),i.add(zr);const Gi=2.6,Cs=1.7,Ps=1.9,kr=new Kt({color:13624554,transparent:!0,opacity:.35,roughness:.1,metalness:.2}),hu=new g(new O(.06,Cs,Gi),kr);hu.position.set(-F+.235,Ps,1.2),i.add(hu),[-1,1].forEach(T=>{const M=Q(.1,Cs,.1,12559484);M.position.set(-F+.26,Ps,1.2+T*Gi/2),i.add(M)});const uu=Q(.28,.09,Gi+.3,15919314);uu.position.set(-F+.16,Ps-Cs/2-.05,1.2),i.add(uu);const hl=(()=>{const T=document.createElement("canvas");T.width=512,T.height=336;const M=T.getContext("2d"),D=M.createLinearGradient(0,0,0,150);D.addColorStop(0,"#efb768"),D.addColorStop(.55,"#f6cf95"),D.addColorStop(1,"#f3d6a6"),M.fillStyle=D,M.fillRect(0,0,512,150),M.fillStyle="#c8a678",M.fillRect(0,132,512,34),M.fillStyle="#a98a60",M.fillRect(0,162,512,6);for(let Nt=0;Nt<30;Nt++){const de=Nt*43%540-14,en=120+Nt*31%18;M.fillStyle="rgba(112,142,92,0.75)",M.beginPath(),M.ellipse(de,en,30+Nt%3*10,14+Nt%4*4,0,0,Math.PI*2),M.fill()}for(let Nt=0;Nt<22;Nt++){const de=Nt*61%560-24,en=150+Nt*47%22;M.fillStyle=Nt%2?"rgba(64,104,58,0.9)":"rgba(78,118,66,0.9)",M.beginPath(),M.ellipse(de,en,34+Nt%4*9,17+Nt%3*5,0,0,Math.PI*2),M.fill()}M.strokeStyle="rgba(226,214,150,0.45)",M.lineWidth=3,M.beginPath(),M.moveTo(0,152);for(let Nt=0;Nt<=512;Nt+=32)M.lineTo(Nt,150+Math.sin(Nt*.05)*5);M.stroke(),M.fillStyle="#d9c9a6",M.fillRect(0,176,512,10);const W=M.createLinearGradient(0,186,0,336);W.addColorStop(0,"#7fb0a8"),W.addColorStop(.5,"#5e9490"),W.addColorStop(1,"#3d6f74"),M.fillStyle=W,M.fillRect(0,186,512,150);const J=M.createLinearGradient(0,186,0,280);J.addColorStop(0,"rgba(247,214,164,0.45)"),J.addColorStop(1,"rgba(247,214,164,0)"),M.fillStyle=J,M.fillRect(0,186,512,94);for(let Nt=0;Nt<9;Nt++){const de=196+Nt*15,en=.3-Nt*.022;for(let je=0;je<7;je++){const gn=26+Nt*6,Ri=(je*79+Nt*37)%512-20;M.fillStyle=`rgba(250,240,220,${en})`,M.fillRect(Ri,de+je*13%7,gn,2+Nt*.4)}}const yt=M.createLinearGradient(0,0,512,0);yt.addColorStop(0,"rgba(40,26,14,0.34)"),yt.addColorStop(.14,"rgba(40,26,14,0)"),yt.addColorStop(.86,"rgba(40,26,14,0)"),yt.addColorStop(1,"rgba(40,26,14,0.34)"),M.fillStyle=yt,M.fillRect(0,0,512,336);const te=M.createLinearGradient(0,0,0,336);te.addColorStop(0,"rgba(40,26,14,0.30)"),te.addColorStop(.18,"rgba(40,26,14,0)"),te.addColorStop(.84,"rgba(40,26,14,0)"),te.addColorStop(1,"rgba(40,26,14,0.28)"),M.fillStyle=te,M.fillRect(0,0,512,336);const Qt=new Qe(T);return Qt.colorSpace=ve,Qt})(),ul=new g(new Te(Gi,Cs),new _e({map:hl}));ul.rotation.y=Math.PI/2,ul.position.set(-F+.215,Ps,1.2),i.add(ul),[[0,Cs/2+.05,Gi+.3,.1],[0,-Cs/2-.05,Gi+.3,.1]].forEach(([T,M,D,W])=>{const J=Q(.12,W,D,12559484);J.position.set(-F+.25,Ps+T,1.2+M),i.add(J)}),[-1,1].forEach(T=>{const M=Q(.12,Cs+.2,.1,12559484);M.position.set(-F+.25,Ps,1.2+T*(Gi/2+.05)),i.add(M)});const fu=Q(.08,.07,Gi,12559484);fu.position.set(-F+.265,Ps+Cs/2-.22,1.2),i.add(fu);const pu=new g(new O(.05,.04,.12),pt(12163672,{metalness:.25,roughness:.55}));pu.position.set(-F+.25,Ps-.1,1.2),i.add(pu);const mu=(T,M,D,W,J)=>{const yt=new g(new Te(D,W),new _e({map:hl}));yt.rotation.y=T>0?Math.PI/2:-Math.PI/2,yt.position.set(T*(-F+.215),J,M),i.add(yt);const te=new g(new O(.05,W,D),kr);te.position.set(T*(-F+.235),J,M),i.add(te),[-1,1].forEach(Nt=>{const de=Q(.12,W+.2,.1,12559484);de.position.set(T*(-F+.25),J,M+Nt*(D/2+.05)),i.add(de)}),[-1,1].forEach(Nt=>{const de=Q(.12,.1,D+.3,12559484);de.position.set(T*(-F+.25),J+Nt*(W/2+.05),M),i.add(de)});const Qt=Q(.3,.09,D+.3,15919314);Qt.position.set(T*(-F+.16),J-W/2-.05,M),i.add(Qt)},og=(()=>{const D=document.createElement("canvas");D.width=768,D.height=512;const W=D.getContext("2d"),J=W.createLinearGradient(0,0,0,512*.72);J.addColorStop(0,"#8c5f74"),J.addColorStop(.42,"#e08a4e"),J.addColorStop(.72,"#f6c884"),J.addColorStop(1,"#f3d9a8"),W.fillStyle=J,W.fillRect(0,0,768,512*.72);const yt=W.createRadialGradient(768*.68,512*.6,4,768*.68,512*.6,512*.4);yt.addColorStop(0,"rgba(255,244,208,0.95)"),yt.addColorStop(.25,"rgba(255,206,130,0.55)"),yt.addColorStop(1,"rgba(255,190,120,0)"),W.fillStyle=yt,W.fillRect(0,0,768,512),W.fillStyle="rgba(126,86,84,0.55)",W.beginPath(),W.moveTo(0,512*.7);for(let Nt=0;Nt<=768;Nt+=24)W.lineTo(Nt,512*.7-Math.sin(Nt*.006)*26-Math.sin(Nt*.017)*12);W.lineTo(768,512),W.lineTo(0,512),W.closePath(),W.fill(),W.fillStyle="#6f5a44",W.fillRect(0,512*.78,768,512*.22);const te=W.createLinearGradient(0,512*.78,0,512);te.addColorStop(0,"rgba(240,196,132,0.85)"),te.addColorStop(1,"rgba(150,120,96,0.6)"),W.fillStyle=te,W.fillRect(0,512*.79,768,512*.1),[[.24,1],[.34,.78]].forEach(([Nt,de])=>{const en=768*Nt,je=512*.79;W.strokeStyle="#4a3524",W.lineWidth=5*de,W.beginPath(),W.moveTo(en,je),W.quadraticCurveTo(en+8*de,je-90*de,en+2*de,je-170*de),W.stroke();for(let gn=0;gn<7;gn++){const Ri=-Math.PI*.9+gn/6*Math.PI*1.8,Ql=en+2*de+Math.cos(Ri)*70*de,ia=je-170*de+Math.sin(Ri)*46*de+26*de;W.strokeStyle="#3f5b3a",W.lineWidth=3*de,W.beginPath(),W.moveTo(en+2*de,je-170*de),W.quadraticCurveTo(en+Math.cos(Ri)*40*de,je-180*de+Math.sin(Ri)*24*de,Ql,ia),W.stroke()}});const Qt=new Qe(D);return Qt.colorSpace=ve,Qt})(),Vo=2.9,Hr=Vo*512/768,gu=new g(new Te(Vo,Hr),new Kt({map:og,roughness:.9,metalness:0}));gu.position.set(0,2.15,Z+.2),i.add(gu);const rg=pt(7031342);[[0,Hr/2+.07,Vo+.3,.14],[0,-Hr/2-.07,Vo+.3,.14],[Vo/2+.07,0,.14,Hr+.28],[-Vo/2-.07,0,.14,Hr+.28]].forEach(([T,M,D,W])=>{const J=new g(new O(D,W,.1),rg);J.position.set(T,2.15+M,Z+.22),i.add(J)});const uo=new Yt;uo.position.set(0,0,Z+.55);const _u=Q(2.6,.82,.62,7031342);_u.position.y=.55,uo.add(_u);const xu=Q(2.72,.07,.68,8215096);xu.position.y=.99,uo.add(xu),[-1,1].forEach(T=>{const M=new g(new Wt(.045,8,6),pt(12163672,{metalness:.25,roughness:.55}));M.position.set(T*.32,.6,.33),uo.add(M)}),[[-.9,9071178,.34],[-.5,3103338,.3],[.7,9058890,.28]].forEach(([T,M,D])=>{const W=Q(.1,D,.22,M);W.position.set(T,1.06+D/2,0),uo.add(W)});const vu=new g(new nt(.13,.09,.34,10),pt(10465448,{roughness:.5}));vu.position.set(.25,1.2,0),uo.add(vu),i.add(uo);const wu=e(0,Z+.55);t(wu.x,wu.z,2.7,.7);const di=new Yt;di.position.set(.4,0,-4.6);const fl=13208212,yu=Q(3.4,.5,1.1,fl);yu.position.y=.45,di.add(yu);const Mu=Q(3.4,1.05,.3,fl);Mu.position.set(0,1.02,-.4),di.add(Mu),[-.82,.82].forEach(T=>{const M=Q(1.5,.72,.2,14262438);M.position.set(T,1.02,-.24),M.rotation.x=-.06,di.add(M)}),[[-1.05,3103338],[1.05,14203e3]].forEach(([T,M])=>{const D=Q(.44,.44,.16,M);D.position.set(T,.86,-.1),D.rotation.z=.12*Math.sign(T),di.add(D)}),pt(12090243),[-.82,.82].forEach(T=>{const M=Q(1.52,.16,1,14262438);M.position.set(T,.76,.02),di.add(M),[[0,.505],[0,-.505]].forEach(([,D])=>{const W=Q(1.52,.018,.018,12090243);W.position.set(T,.845,.02+D),di.add(W)}),[-.76,.76].forEach(D=>{const W=Q(.018,.018,1,12090243);W.position.set(T+D,.845,.02),di.add(W)})}),[-1,1].forEach(T=>{const M=Q(.32,.74,1.1,fl);M.position.set(T*1.65,.7,0);const D=Q(.38,.1,1.16,14262438);D.position.set(T*1.65,1.06,0),di.add(D),di.add(M);const W=Q(.7,.18,.8,15255236);W.position.set(T*.75,.78,.05),di.add(W)}),[[-1.5,-.42],[1.5,-.42],[-1.5,.42],[1.5,.42]].forEach(([T,M])=>{const D=Q(.12,.2,.12,5914406);D.position.set(T,.1,M),di.add(D)}),i.add(di);const ag=(()=>{const T=document.createElement("canvas");T.width=384,T.height=256;const M=T.getContext("2d");M.fillStyle="#8a3a3a",M.fillRect(0,0,384,256),M.fillStyle="#2f5a6a",M.fillRect(0,0,384,26),M.fillRect(0,230,384,26),M.fillStyle="#d8b878",M.fillRect(0,26,384,5),M.fillRect(0,225,384,5);for(let W=0;W<5;W++){const J=44+W*74;M.beginPath(),M.moveTo(J,128),M.lineTo(J+26,92),M.lineTo(J+52,128),M.lineTo(J+26,164),M.closePath(),M.fill(),M.fillStyle="#8a3a3a",M.beginPath(),M.moveTo(J+13,128),M.lineTo(J+26,110),M.lineTo(J+39,128),M.lineTo(J+26,146),M.closePath(),M.fill(),M.fillStyle="#d8b878"}for(let W=0;W<2600;W++)M.fillStyle=`rgba(40,20,16,${.03+Math.random()*.05})`,M.fillRect(Math.random()*384,Math.random()*256,2,1);const D=new Qe(T);return D.colorSpace=ve,D})(),Su=new g(new O(5.4,.05,3.6),new Kt({map:ag,roughness:.95}));Su.position.set(0,.245,-2.4),i.add(Su);const bu=new g(new O(5.52,.03,3.72),pt(7286575));bu.position.set(0,.225,-2.4),i.add(bu);const Ha=pt(15524038);[[0,F-.19,F*2,.06],[0,-F+.19,F*2,.06]].forEach(([T,M,D,W])=>{const J=new g(new O(D,.14,W),Ha);J.position.set(T,.24,M),i.add(J)}),[-1,1].forEach(T=>{const M=new g(new O(.06,.14,j-Z-.4),Ha);M.position.set(T*(F-.19),.24,ee),i.add(M)});const cg=pt(14272932);[-1,1].forEach(T=>{const M=new g(new O(.14,2.5,.6),cg);M.position.set(-F+.32,1.55,1.2+T*(Gi/2+.28)),i.add(M)});const pl=new g(new nt(.035,.035,Gi+1.5,8),pt(7031342));pl.rotation.x=Math.PI/2,pl.position.set(-F+.32,2.88,1.2),i.add(pl);const Go=new Yt;Go.position.set(0,0,-2.2);const Eu=Q(1.8,.08,.95,8017462);Eu.position.y=.44,Go.add(Eu),[[-.78,.36],[.78,.36],[-.78,-.36],[.78,-.36]].forEach(([T,M])=>{const D=Q(.08,.42,.08,5914406);D.position.set(T,.21,M),Go.add(D)});const ml=Q(.42,.05,.3,3829642);ml.position.set(-.35,.5,.05),ml.rotation.y=.2,Go.add(ml);const Tu=new g(new nt(.17,.1,.09,12),pt(13214812,{metalness:.6,roughness:.4}));Tu.position.set(.4,.51,-.05),Go.add(Tu),i.add(Go);const gl=Z+.9,Au=Fm(-F+.9,gl,2.1);Au.position.set(-F+.95,.2,gl),i.add(Au);const Ru=new g(new nt(.42,.32,.62,12),pt(11036490));Ru.position.set(-F+.95,.51,gl),i.add(Ru);const Vr=new Yt;Vr.position.set(F-.55,0,-3.2),[-1.4,0,1.4].forEach(T=>{const M=Q(.35,2,.08,7031342);M.position.set(0,1,T),Vr.add(M)}),[.6,1.2,1.8].forEach(T=>{const M=Q(.42,.07,3,8018488);M.position.set(0,T,0),Vr.add(M)}),[3829642,9058890,14203e3,4880962].forEach((T,M)=>{const D=Q(.26,.3,.2,T);D.position.set(0,.78+M%2*.6,-1.2+M*.6),Vr.add(D)}),i.add(Vr);const Cu=e(F-.55,-3.2);t(Cu.x,Cu.z,.5,3);const lg=8017203,Gr=6045478,dg=(()=>{const T=document.createElement("canvas");T.width=256,T.height=256;const M=T.getContext("2d");M.fillStyle="#8a6238",M.fillRect(0,0,256,256);for(let W=0;W<90;W++){const J=Math.random()*256;M.strokeStyle=`rgba(70,44,22,${.05+Math.random()*.12})`,M.lineWidth=.6+Math.random()*1.6,M.beginPath(),M.moveTo(0,J);for(let yt=0;yt<=256;yt+=24)M.lineTo(yt,J+Math.sin(yt*.03+W)*2.4);M.stroke()}for(let W=0;W<5;W++){const J=Math.random()*256;M.strokeStyle="rgba(60,36,18,0.18)",M.lineWidth=2,M.beginPath(),M.moveTo(J,0);for(let yt=0;yt<=256;yt+=24)M.lineTo(J+Math.sin(yt*.04+W)*3,yt);M.stroke()}const D=new Qe(T);return D.colorSpace=ve,D.wrapS=D.wrapT=Xe,D})(),hg=new Kt({color:16777215,map:dg,roughness:.62}),Zn=new Yt;Zn.position.set(-F+1.1,0,1.2);const Va=new g(new O(1.18,.055,1.9),hg);Va.position.y=.76,Va.castShadow=!0,Va.receiveShadow=!0,Zn.add(Va);const Pu=new g(new O(1.24,.03,1.96),pt(Gr,{roughness:.7}));Pu.position.y=.727,Zn.add(Pu);const Iu=Q(.05,.11,1.86,Gr);Iu.position.set(.575,.665,0),Zn.add(Iu),[-1,1].forEach(T=>{const M=Q(1.14,.11,.05,Gr);M.position.set(0,.665,T*.905),Zn.add(M)});const Lu=Q(.04,.15,.62,lg);Lu.position.set(.6,.66,.34),Zn.add(Lu);const Du=new g(new Wt(.016,12,10),pt(11569982,{metalness:.72,roughness:.3}));Du.position.set(.635,.66,.34),Zn.add(Du),[[-.5,.84],[.5,.84],[-.5,-.84],[.5,-.84]].forEach(([T,M])=>{const D=Q(.065,.7,.065,Gr);D.position.set(T,.35,M),Zn.add(D);const W=Q(.085,.05,.085,Gr);W.position.set(T,.025,M),Zn.add(W)});const _l=Q(.24,.035,.32,9383724);_l.position.set(-.05,.805,-.52),_l.rotation.y=.18,Zn.add(_l);const xl=Q(.22,.03,.3,3099243);xl.position.set(-.03,.838,-.5),xl.rotation.y=-.12,Zn.add(xl);const Uu=new g(new nt(.075,.09,.03,16),pt(11569982,{metalness:.7,roughness:.35}));Uu.position.set(-.28,.8,.55),Zn.add(Uu);const Nu=new g(new nt(.012,.014,.34,10),pt(11569982,{metalness:.7,roughness:.35}));Nu.position.set(-.28,.98,.55),Zn.add(Nu);const vl=new g(new On(.15,.16,18,1,!0),pt(3104082,{roughness:.8,side:De}));vl.position.set(-.28,1.2,.55),vl.rotation.x=Math.PI,Zn.add(vl),i.add(Zn);const Fu=e(-F+1.1,1.2);t(Fu.x,Fu.z,1.3,2.1);const fo=new Yt;fo.position.set(-F+2.15,0,1.2),fo.rotation.y=-Math.PI/2;const Ou=Q(.44,.05,.42,7031342);Ou.position.y=.45,fo.add(Ou),[[-.18,.17],[.18,.17],[-.18,-.17],[.18,-.17]].forEach(([T,M])=>{const D=Q(.045,.45,.045,6045478);D.position.set(T,.225,M),fo.add(D)}),[-1,1].forEach(T=>{const M=Q(.045,.55,.045,6045478);M.position.set(T*.19,.72,-.185),fo.add(M)}),[.86,1.02].forEach((T,M)=>{const D=Q(.34,M===0?.09:.07,.03,7031342);D.position.set(0,T,-.185),fo.add(D)}),i.add(fo);const Bu=e(-F+2.15,1.2);t(Bu.x,Bu.z,.6,.6);const po=new Yt;po.position.set(F-.66,0,1.9);const zu=11043663,ku=Q(.08,2.2,1.7,7032624);ku.position.set(.21,1.1,0),po.add(ku),[-1,1].forEach(T=>{const M=Q(.5,2.2,.06,zu);M.position.set(0,1.1,T*.82),po.add(M)}),[.04,2.16].forEach(T=>{const M=Q(.5,.08,1.7,zu);M.position.set(0,T,0),po.add(M)});const Hu=[9058890,3103338,14203e3,4880962,8017462,3829642];for(let T=0;T<4;T++){const M=.42+T*.52,D=Q(.46,.05,1.6,9399362);D.position.set(0,M,0),po.add(D);let W=-.66,J=0;for(;W<.6;){const yt=.26+(T*7+J*3)%5*.03,te=.06+(T+J)%3*.02,Qt=Q(.26,yt,te,Hu[(T*3+J)%Hu.length]);Qt.position.set(-.07,M+.03+yt/2,W+te/2),po.add(Qt),W+=te+.02,J+=1}}i.add(po);const Vu=e(F-.66,1.9);t(Vu.x,Vu.z,.6,1.8);const mo=new Yt;mo.position.set(F-.95,.2,3.6);const Gu=new g(new nt(.26,.19,.42,14),pt(11565650));Gu.position.y=.21,mo.add(Gu);const Wu=new g(new nt(.28,.27,.06,14),pt(10250821));Wu.position.y=.42,mo.add(Wu);const Xu=new g(new nt(.24,.24,.04,12),pt(4863526));Xu.position.y=.43,mo.add(Xu);const ug=[4156218,4880962,3498031],fg=new Wt(1,8,6);for(let T=0;T<16;T++){const M=T/16*Math.PI*2+T%3*.2,D=.55+T*7%10/10*.75,W=new g(fg,pt(ug[T%3]));W.scale.set(.1,.03,.19),W.position.set(Math.cos(M)*(.1+T*3%7/20),D,Math.sin(M)*(.1+T*5%7/20)),W.rotation.set(.5*Math.sin(M),-M,.35),W.castShadow=!0,mo.add(W)}const qu=new g(new nt(.035,.05,.9,6),pt(5925690));qu.position.y=.85,mo.add(qu),i.add(mo);const Is=new Yt;Is.position.set(3.5,0,-1.4),Is.rotation.y=-1.9;const Yu=Q(.95,.42,.9,3103338);Yu.position.y=.46,Is.add(Yu);const wl=Q(.95,.85,.22,3103338);wl.position.set(0,.92,-.36),wl.rotation.x=-.1,Is.add(wl),[-1,1].forEach(T=>{const M=Q(.18,.3,.9,3103338);M.position.set(T*.47,.66,0),Is.add(M)}),[[-.38,-.32],[.38,-.32],[-.38,.32],[.38,.32]].forEach(([T,M])=>{const D=Q(.09,.26,.09,5914406);D.position.set(T,.13,M),Is.add(D)});const yl=Q(.4,.4,.14,14203e3);yl.position.set(.1,.78,-.18),yl.rotation.z=.16,Is.add(yl),i.add(Is);const $u=e(3.5,-1.4);t($u.x,$u.z,1,1);const Wo=new Yt;Wo.position.set(3.6,0,-2.6);const Zu=new g(new nt(.38,.38,.06,16),pt(8215096));Zu.position.y=.56,Wo.add(Zu);const Ku=new g(new nt(.06,.08,.56,10),pt(5914406));Ku.position.y=.28,Wo.add(Ku);const Ju=new g(new nt(.26,.3,.05,12),pt(5914406));Ju.position.y=.03,Wo.add(Ju);const ju=new g(new nt(.07,.06,.11,10),pt(15261128));ju.position.set(.12,.65,.05),Wo.add(ju),i.add(Wo);const Qu=new g(new nt(.22,.28,.06,12),pt(12163672,{metalness:.25,roughness:.55}));Qu.position.set(2.9,.24,-4.9),i.add(Qu);const tf=new g(new nt(.04,.04,1.5,8),pt(12163672,{metalness:.25,roughness:.55}));tf.position.set(2.9,1,-4.9),i.add(tf);const pg=pt(16179900,{side:De,emissive:16757575,emissiveIntensity:.28,roughness:.95}),ef=new g(new nt(.27,.42,.36,24,1,!0),pg);ef.position.set(2.9,1.85,-4.9),i.add(ef);const Ml=new g(new Ln(.27,.012,6,24),pt(12163672,{metalness:.25,roughness:.55}));Ml.rotation.x=Math.PI/2,Ml.position.set(2.9,2.03,-4.9),i.add(Ml);const Sl=new g(new Ln(.42,.012,6,28),pt(12163672,{metalness:.25,roughness:.55}));Sl.rotation.x=Math.PI/2,Sl.position.set(2.9,1.67,-4.9),i.add(Sl);const nf=new g(new Wt(.07,10,8),new Kt({color:16774096,emissive:16764810,emissiveIntensity:.85}));nf.position.set(2.9,1.78,-4.9),i.add(nf);const sf=new Le(16763274,9,9,2);sf.position.set(2.9,1.8,-4.9),i.add(sf);const Wi=new Yt,bl=X-.62;Wi.position.set(0,bl,-1.6);const Ga=3813416,of=new g(new nt(.11,.14,.07,12),pt(Ga));of.position.y=X-.16-bl,Wi.add(of);const rf=new g(new nt(.028,.028,.42,8),pt(Ga));rf.position.y=X-.36-bl,Wi.add(rf);const af=new g(new nt(.135,.115,.2,16),pt(Ga));af.position.y=0,Wi.add(af);const cf=new g(new nt(.06,.1,.06,14),pt(Ga));cf.position.y=-.13,Wi.add(cf);for(let T=0;T<4;T++){const M=T/4*Math.PI*2,D=Q(.24,.022,.05,4864556);D.position.set(Math.cos(M)*.2,-.04,Math.sin(M)*.2),D.rotation.y=-M,Wi.add(D);const W=Q(.86,.024,.2,8017462);W.position.set(Math.cos(M)*.66,-.04,Math.sin(M)*.66),W.rotation.y=-M,W.rotation.z=.08,Wi.add(W)}const El=new g(new Wt(.11,14,10),new Kt({color:16773842,emissive:16763526,emissiveIntensity:.55,roughness:.5}));El.position.y=-.2,El.scale.set(1,.8,1),Wi.add(El),i.add(Wi);const Tl=new Le(16768176,19,13,2);Tl.position.set(0,X-.5,.5),i.add(Tl);const lf=new g(new nt(.3,.22,.14,12),pt(3813416));lf.position.set(0,X-.55,.5),i.add(lf);const Wr=pt(15260866,{roughness:.92});[-1,1].forEach(T=>{const M=new g(new O(.14,.16,j-Z-.1),Wr);M.position.set(T*(F-.07),X-.22,ee),i.add(M)}),[Z+.07,j-.07].forEach(T=>{const M=new g(new O(F*2-.1,.16,.14),Wr);M.position.set(0,X-.22,T),i.add(M)});const df=new g(new nt(.42,.46,.06,20),Wr);df.position.set(0,X-.145,.5),i.add(df);const hf=(T,M,D)=>{const W=document.createElement("canvas");W.width=160,W.height=210;const J=W.getContext("2d"),yt=J.createLinearGradient(0,0,0,150);yt.addColorStop(0,T),yt.addColorStop(1,M),J.fillStyle=yt,J.fillRect(0,0,160,150),J.fillStyle="rgba(255,238,200,0.85)",J.beginPath(),J.arc(104,96,15,0,Math.PI*2),J.fill(),J.fillStyle=D,J.beginPath(),J.moveTo(0,150),J.bezierCurveTo(40,132,92,156,160,138),J.lineTo(160,210),J.lineTo(0,210),J.closePath(),J.fill(),J.fillStyle="rgba(60,40,24,0.55)",J.beginPath(),J.moveTo(0,168),J.bezierCurveTo(50,158,100,178,160,164),J.lineTo(160,210),J.lineTo(0,210),J.closePath(),J.fill(),J.strokeStyle="rgba(48,32,20,0.8)",J.lineWidth=3,J.beginPath(),J.moveTo(44,168),J.quadraticCurveTo(40,140,46,122),J.stroke(),J.lineWidth=2;for(let Qt=0;Qt<6;Qt++){const Nt=-.35-Qt*.42;J.beginPath(),J.moveTo(46,122),J.quadraticCurveTo(46+Math.cos(Nt)*16,122+Math.sin(Nt)*16,46+Math.cos(Nt)*26,122+Math.sin(Nt)*26+7),J.stroke()}const te=new Qe(W);return te.colorSpace=ve,te};[[-1.5,1.05,"#e8c489","#f0d6a6","#b98d5c"],[.9,.85,"#d9b98a","#e6cfa4","#a97f52"]].forEach(([T,M,D,W,J])=>{const yt=.9*M,te=1.18*M,Qt=new g(new O(yt,te,.06),pt(11569982,{metalness:.45,roughness:.45}));Qt.position.set(T,2.12,Z+.21),i.add(Qt);const Nt=new g(new Te(yt-.14,te-.14),new Kt({map:hf(D,W,J),roughness:.9}));Nt.position.set(T,2.12,Z+.245),i.add(Nt)});const as=7,Xi=Z-as,An=(Z+Xi)/2,Al=new g(new O(F*2,.2,as),new Kt({map:Ft,roughness:.72}));Al.position.set(0,.1,An),Al.receiveShadow=!0,i.add(Al);const uf=new g(new O(F*2+.4,.24,as),new Kt({map:Zt,roughness:.95,emissive:14272164,emissiveIntensity:.34}));uf.position.set(0,X,An),i.add(uf);const Xr=X+.15,Ls=1.05;[-1,1].forEach(T=>{if(T<0){const D=new g(new O(_t,Xr,as),xe);D.position.set(T*F,Xr/2,An),D.receiveShadow=!0,i.add(D);const W=new g(new O(_t,Ls,as),xe);W.position.set(T*F,Xr+Ls/2,An),W.receiveShadow=!0,i.add(W)}else{const D=new g(new O(_t,ot,as),xe);D.position.set(T*F,ot/2,An),D.receiveShadow=!0,i.add(D)}const M=e(T*F,An);t(M.x,M.z,_t+.1,as)});const Rl=new g(new O(F-.6,ot,_t),xe);Rl.position.set((.6+F)/2,ot/2,Xi),Rl.receiveShadow=!0,i.add(Rl);const Cl=new g(new O(F+.6,Xr+Ls,_t),xe);Cl.position.set((-F+.6)/2,(Xr+Ls)/2,Xi),Cl.receiveShadow=!0,i.add(Cl);const ff=e(0,Xi);if(t(ff.x,ff.z,F*2,_t+.1),[[0,Z-.19,F*2,.06],[0,Xi+.19,F*2,.06]].forEach(([T,M,D,W])=>{const J=new g(new O(D,.14,W),Ha);J.position.set(T,.07,M),i.add(J)}),[-1,1].forEach(T=>{const M=new g(new O(.06,.14,as),Ha);M.position.set(T*(F-.19),.07,An),i.add(M)}),n){const T=e(-F,Xi),M=e(F,Z);n(Math.min(T.x,M.x),Math.max(T.x,M.x),Math.min(T.z,M.z),Math.max(T.z,M.z),3.9)}const pf=7031342,Mi=new Yt;Mi.position.set(-4.4,0,An-.6);const mf=Q(2,.34,2.3,pf);mf.position.y=.2,Mi.add(mf);const gf=Q(2.14,1.05,.12,pf);gf.position.set(0,.75,-1.16),Mi.add(gf);const _f=Q(1.9,.24,2.16,15919832);_f.position.y=.48,Mi.add(_f);const xf=Q(2.02,.2,1.62,13208163);xf.position.set(0,.62,.34),Mi.add(xf);const vf=Q(2.02,.3,.06,12089941);vf.position.set(0,.52,1.16),Mi.add(vf);const wf=Q(1.98,.1,.34,16249316);wf.position.set(0,.73,-.5),Mi.add(wf);const yf=Q(2.04,.08,.5,3104090);yf.position.set(0,.73,.86),Mi.add(yf),[-.46,.46].forEach(T=>{const M=Q(.8,.22,.44,16249316);M.position.set(T,.74,-.92),M.rotation.x=-.3,Mi.add(M)});const Pl=Q(.52,.3,.14,11891279);Pl.position.set(.02,.79,-.62),Pl.rotation.x=-.22,Mi.add(Pl),[[-.92,-1.05],[.92,-1.05],[-.92,1.05],[.92,1.05]].forEach(([T,M])=>{const D=Q(.12,.2,.12,4862496);D.position.set(T,.1,M),Mi.add(D)}),i.add(Mi);const Mf=e(-4.4,An-.6);t(Mf.x,Mf.z,2.1,2.4);const mg=8017203;[[-6.05,-11.35],[-2.75,-11.35]].forEach(([T,M])=>{const D=Q(.48,.52,.42,mg);D.position.set(T,.26,M),i.add(D);const W=new g(new Wt(.025,8,6),pt(12163672,{metalness:.3,roughness:.5}));W.position.set(T,.34,M+.22),i.add(W);const J=new g(new nt(.09,.11,.04,12),pt(12163672,{metalness:.3,roughness:.5}));J.position.set(T,.54,M),i.add(J);const yt=new g(new nt(.018,.018,.26,8),pt(12163672,{metalness:.3,roughness:.5}));yt.position.set(T,.68,M),i.add(yt);const te=new g(new nt(.13,.17,.18,16,1,!0),pt(16179900,{side:De,emissive:16757575,emissiveIntensity:.25,roughness:.95}));te.position.set(T,.86,M),i.add(te);const Qt=e(T,M);t(Qt.x,Qt.z,.5,.45)});const Xo=new Yt;Xo.position.set(-F+.42,0,An-1.6);const Sf=Q(.72,2.3,2.2,9069112);Sf.position.y=1.15,Xo.add(Sf),[-.54,.54].forEach(T=>{const M=Q(.06,2.14,1,10252352);M.position.set(.38,1.15,T),Xo.add(M);const D=new g(new nt(.016,.016,.16,8),pt(12163672,{metalness:.5,roughness:.4}));D.position.set(.44,1.15,T+(T<0?.42:-.42)),Xo.add(D)});const bf=Q(.8,.06,2.26,8017203);bf.position.y=2.33,Xo.add(bf),i.add(Xo);const Ef=e(-F+.42,An-1.6);t(Ef.x,Ef.z,.8,2.3);const Tf=new g(new O(3.4,.03,3),new Kt({color:9067082,roughness:.95}));Tf.position.set(-4.4,.225,An-.4),i.add(Tf);const Af=Q(1.5,.36,.46,7031342);Af.position.set(-4.4,.34,An+1.15),i.add(Af);const Rf=new Le(16768176,13,11,2);Rf.position.set(-4.4,X-.6,An-.4),i.add(Rf);const Cf=new g(new nt(.02,.02,.5,6),pt(3813416));Cf.position.set(-4.4,X-.3,An-.4),i.add(Cf);const Pf=new g(new nt(.24,.3,.26,18,1,!0),pt(16179900,{side:De,emissive:16757575,emissiveIntensity:.3,roughness:.95}));Pf.position.set(-4.4,X-.62,An-.4),i.add(Pf),[-1,1].forEach(T=>{const M=new g(new O(.14,.16,as-.1),Wr);M.position.set(T*(F-.07),X-.22,An),i.add(M)}),[Xi+.07,Z-.07].forEach(T=>{const M=new g(new O(F*2-.1,.16,.14),Wr);M.position.set(0,X-.22,T),i.add(M)}),[[-6.3,.95,"#e6cfa4","#f2dcb6","#b98d5c"],[-2.5,.8,"#dfc39a","#efd9b0","#a97f52"]].forEach(([T,M,D,W,J])=>{const yt=.9*M,te=1.18*M,Qt=new g(new O(yt,te,.06),pt(11569982,{metalness:.45,roughness:.45}));Qt.position.set(T,2.05,Xi+.21),i.add(Qt);const Nt=new g(new Te(yt-.14,te-.14),new Kt({map:hf(D,W,J),roughness:.9}));Nt.position.set(T,2.05,Xi+.245),i.add(Nt)});const qo=.6,Yo=F,If=Xi,Lf=Z,qi=(qo+Yo)/2,Ke=(If+Lf)/2,qr=Ke-.2,Yr=1.15;{const T=qr-Yr/2,M=qr+Yr/2;for(const[yt,te]of[[If,T],[M,Lf]]){const Qt=te-yt,Nt=new g(new O(_t,ot,Qt),xe);Nt.position.set(qo,ot/2,(yt+te)/2),Nt.receiveShadow=!0,i.add(Nt);const de=e(qo,(yt+te)/2);t(de.x,de.z,_t+.1,Qt)}const D=new g(new O(_t,ot-2.3,Yr),xe);D.position.set(qo,(ot+2.3)/2,qr),D.receiveShadow=!0,i.add(D);const W=pt(13349261,{roughness:.95});[-1,1].forEach(yt=>{const te=new g(new O(_t+.04,2.3,.05),W);te.position.set(qo,1.15,qr+yt*(Yr/2-.025)),i.add(te)});const J=new g(new O(_t+.04,.05,Yr),W);J.position.set(qo,2.275,qr),i.add(J)}const Df=pt(8215100,{roughness:.7}),gg=pt(14275268,{roughness:.5}),_g=pt(15393750,{roughness:.45}),hi=Yo-.35,Il=new g(new O(.6,.82,4.4),Df);Il.position.set(hi,.41,Ke-.3),Il.castShadow=!0,i.add(Il);const Ll=new g(new O(.66,.06,4.5),gg);Ll.position.set(hi,.85,Ke-.3),Ll.receiveShadow=!0,i.add(Ll);const Uf=new g(new O(.04,.55,4.4),_g);Uf.position.set(Yo-.08,1.16,Ke-.3),i.add(Uf);{const T=e(hi,Ke-.3);t(T.x,T.z,.7,4.5)}for(let T=0;T<5;T++){const M=Ke-2.4+T*.9,D=new g(new O(.03,.72,.8),pt(9069892,{roughness:.6}));D.position.set(hi-.31,.43,M),i.add(D);const W=new g(new O(.03,.03,.12),pt(4011568,{metalness:.5,roughness:.4}));W.position.set(hi-.34,.62,M+.3),i.add(W)}const Nf=new g(new O(.42,.04,.5),pt(12172994,{metalness:.6,roughness:.35}));Nf.position.set(hi,.83,Ke-1.5),i.add(Nf);const Ff=new g(new nt(.018,.018,.26,8),pt(13225682,{metalness:.7,roughness:.3}));Ff.position.set(Yo-.2,.98,Ke-1.5),i.add(Ff);const Of=new g(new O(.55,.04,.55),pt(3025962,{roughness:.4}));Of.position.set(hi,.88,Ke+.7),i.add(Of);for(const[T,M]of[[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]]){const D=new g(new nt(.075,.075,.015,12),pt(1776153,{roughness:.5}));D.position.set(hi+T,.905,Ke+.7+M),i.add(D)}const Bf=new g(new O(.5,.16,.62),pt(13159632,{metalness:.5,roughness:.4}));Bf.position.set(hi,1.9,Ke+.7),i.add(Bf);const zf=new g(new O(.24,.55,.24),pt(13159632,{metalness:.5,roughness:.4}));zf.position.set(hi,2.25,Ke+.7),i.add(zf);const Dl=new g(new O(.34,.72,1.9),Df);Dl.position.set(Yo-.2,1.85,Ke-1.9),Dl.castShadow=!0,i.add(Dl);for(let T=0;T<2;T++){const M=new g(new O(.03,.62,.9),pt(9069892,{roughness:.6}));M.position.set(Yo-.38,1.85,Ke-2.35+T*.92),i.add(M)}const Ul=new g(new O(.72,1.75,.72),pt(14673126,{roughness:.35,metalness:.25}));Ul.position.set(hi,.88,Ke+1.35),Ul.castShadow=!0,i.add(Ul);const kf=new g(new O(.74,.02,.74),pt(11120820,{metalness:.4,roughness:.4}));kf.position.set(hi,1.12,Ke+1.35),i.add(kf);{const T=e(hi,Ke+1.35);t(T.x,T.z,.8,.8)}const Nl=new g(new O(1.05,.06,.85),pt(9135168,{roughness:.55}));Nl.position.set(qi-.5,.74,Ke-.2),Nl.castShadow=!0,i.add(Nl);for(const[T,M]of[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]]){const D=new g(new O(.06,.72,.06),pt(7294771,{roughness:.6}));D.position.set(qi-.5+T,.36,Ke-.2+M),i.add(D)}{const T=e(qi-.5,Ke-.2);t(T.x,T.z,1.1,.9)}[-1,1].forEach(T=>{const M=new g(new O(.42,.05,.42),pt(10122576,{roughness:.6}));M.position.set(qi-.5,.45,Ke-.2+T*.72),i.add(M);const D=new g(new O(.42,.45,.05),pt(10122576,{roughness:.6}));D.position.set(qi-.5,.68,Ke-.2+T*.93),i.add(D),[-1,1].forEach(W=>{const J=new g(new O(.04,.44,.04),pt(7294771,{roughness:.6}));J.position.set(qi-.5+W*.18,.22,Ke-.2+T*.72),i.add(J)})}),[-.55,.35].forEach(T=>{const M=new g(new nt(.008,.008,.5,6),pt(2827808));M.position.set(qi-.5+T,X-.35,Ke-.2),i.add(M);const D=new g(new On(.14,.16,12,1,!0),pt(12083514,{roughness:.6,side:De}));D.position.set(qi-.5+T,X-.62,Ke-.2),i.add(D);const W=new g(new Wt(.045,10,8),new Kt({color:16774102,emissive:16767392,emissiveIntensity:1.6}));W.position.set(qi-.5+T,X-.68,Ke-.2),i.add(W)});const Hf=new Le(16768176,10,8,2);Hf.position.set(qi-.3,X-.75,Ke-.2),i.add(Hf);const go=-2.6,$r=.6,Yi=-9.8,$o=-7,Fl=(go+$r)/2,Zr=(Yi+$o)/2,Ol=15002087,Vf=Um(6,6,"rgb(226,232,230)","#b9c2c0",8);Vf.repeat.set(($r-go)/1.2,($o-Yi)/1.2);const Bl=new g(new O($r-go,.02,$o-Yi),new Kt({map:Vf,roughness:.55}));Bl.position.set(Fl,.215,Zr),Bl.receiveShadow=!0,i.add(Bl);const Gf=Q(.1,X,$o-Yi,Ol);Gf.position.set(go-.05,X/2,Zr),i.add(Gf);const Wa=.9,Xa=-.6;[[go,Xa-Wa/2],[Xa+Wa/2,$r]].forEach(([T,M])=>{const D=Q(M-T,X,.1,Ol);D.position.set((T+M)/2,X/2,Yi-.05),i.add(D);const W=e((T+M)/2,Yi-.05);t(W.x,W.z,M-T,.2)});const Wf=Q(Wa,X-2.1,.1,Ol);Wf.position.set(Xa,2.1+(X-2.1)/2,Yi-.05),i.add(Wf),[-1,1].forEach(T=>{const M=Q(.07,2.1,.15,15262422);M.position.set(Xa+T*(Wa/2),1.05,Yi-.05),i.add(M)});const Xf=e(go-.05,Zr);t(Xf.x,Xf.z,.2,$o-Yi),n(go,$r,Yi,$o,X);const zl=16250867,qf=Q(.26,.36,.4,zl);qf.position.set(.36,.3,-8.9),i.add(qf);const Yf=Q(.36,.14,.44,zl);Yf.position.set(.34,.47,-8.9),i.add(Yf);const $f=Q(.4,.05,.46,16777215);$f.position.set(.34,.56,-8.9),i.add($f);const Zf=Q(.16,.52,.42,zl);Zf.position.set(.52,.62,-8.9),i.add(Zf);const Kf=Q(.2,.04,.44,15526628);Kf.position.set(.52,.9,-8.9),i.add(Kf);const Jf=Q(.62,.48,.42,9069112);Jf.position.set(-1.9,.52,-9.55),i.add(Jf);const jf=Q(.68,.06,.46,15921386);jf.position.set(-1.9,.79,-9.55),i.add(jf);const Qf=Q(.44,.1,.3,16777215);Qf.position.set(-1.9,.87,-9.55),i.add(Qf);const t0=new g(new nt(.022,.022,.22,10),pt(13159630,{metalness:.8,roughness:.25}));t0.position.set(-1.9,1,-9.72),i.add(t0);const e0=Q(.05,.04,.16,13159630,{metalness:.8,roughness:.25});e0.position.set(-1.9,1.11,-9.64),i.add(e0);const n0=Q(.62,.82,.04,14149354,{metalness:.9,roughness:.08});n0.position.set(-1.9,1.78,-9.76),i.add(n0);const i0=Q(.7,.9,.03,12559484);i0.position.set(-1.9,1.78,-9.79),i.add(i0);const s0=Q(1.1,.08,1,15659762);s0.position.set(-2.05,.18,-7.5),i.add(s0);const o0=Q(.03,1.9,1,13360352);o0.position.set(-2.56,1.35,-7.5),i.add(o0);const r0=new g(new O(.04,1.9,1),kr);r0.position.set(-1.5,1.15,-7.5),i.add(r0);const a0=new g(new O(1.1,1.9,.04),kr);a0.position.set(-2.05,1.15,-8),i.add(a0);const c0=Q(.3,.04,.04,13159630,{metalness:.8,roughness:.25});c0.position.set(-2.42,2.1,-7.5),i.add(c0);const l0=new g(new nt(.09,.07,.06,14),pt(13159630,{metalness:.8,roughness:.25}));l0.position.set(-2.28,2.06,-7.5),i.add(l0);const kl=new g(new nt(.018,.018,.6,8),pt(13159630,{metalness:.8,roughness:.25}));kl.rotation.x=Math.PI/2,kl.position.set(-2.5,1.35,-8.9),i.add(kl),[10467504,14205864].forEach((T,M)=>{const D=Q(.08,.5,.22,T);D.position.set(-2.5,1.1,-8.72-M*.26),i.add(D)});const d0=new g(new nt(.22,.22,.05,16),pt(16643810,{emissive:16773840,emissiveIntensity:.5}));d0.position.set(Fl,X-.04,Zr),i.add(d0);const h0=new Le(15397631,7,6,2);h0.position.set(Fl,X-.35,Zr),i.add(h0),mu(1,An+2,2.2,1.5,1.95),mu(-1,Ke+2.65,1.4,1.4,1.95);const He=X+.15,cs=9.05,u0=7031342,Hl=14,Vl=(He-.2)/Hl,Gl=(Ee-ke)/Hl;for(let T=0;T<Hl;T++){const M=Ee-Gl*(T+.5),D=.2+Vl*(T+1),W=Q(1.5,.06,Gl+.04,u0);W.position.set(Me+.75,D,M),i.add(W);const J=Q(1.5,Vl,.04,5913894);J.position.set(Me+.75,D-Vl/2,M+Gl/2),i.add(J)}const Wl=Q(.08,.22,Ee-ke,5913894);Wl.position.set(Me+.04,He/2+.1,(Ee+ke)/2),Wl.rotation.x=0,i.add(Wl);for(let T=0;T<=4;T++){const M=T/4,D=Ee-(Ee-ke)*M,W=.2+(He-.2)*M,J=Q(.05,.95,.05,u0);J.position.set(Me+1.46,W+.5,D),i.add(J)}const Xl=Q(.05,.05,Math.hypot(Ee-ke,He-.2),9069112);Xl.position.set(Me+1.46,He/2+.95,(Ee+ke)/2),Xl.rotation.x=Math.atan2(He-.2,Ee-ke),i.add(Xl);const ql=Q(F*2,.3,7,13216124);ql.position.set(0,He-.15,-10.5),ql.receiveShadow=!0,i.add(ql);const f0=Q(2,.3,.9,13216124);f0.position.set(Me+.75,He-.15,-6.75),i.add(f0),n(-F,F,-14,-7,cs);const Kn=.6,ls=F,Kr=-14,Yl=-7,qa=15260868,p0=Q(ls-7.5,cs-He,.12,qa);p0.position.set((7.5+ls)/2,(He+cs)/2,Yl),i.add(p0);const m0=Q(6.5-Kn,cs-He,.12,qa);m0.position.set((Kn+6.5)/2,(He+cs)/2,Yl),i.add(m0);const g0=Q(1,cs-7,.12,qa);g0.position.set(7,7+(cs-7)/2,Yl),i.add(g0);const _0=Q(.12,cs-He,7,qa);_0.position.set(Kn,(He+cs)/2,-10.5),i.add(_0);const x0=new g(new O(ls-Kn,.06,7),new Kt({map:Ft,roughness:.75}));x0.position.set((Kn+ls)/2,He+.03,-10.5),i.add(x0);const Jr=1.9,jr=1.5,Qr=6,v0=new g(new Te(Jr,jr),new _e({map:hl}));v0.position.set((Kn+ls)/2+.6,Qr,Kr+.22),i.add(v0);const w0=new g(new O(Jr,jr,.05),kr);w0.position.set((Kn+ls)/2+.6,Qr,Kr+.26),i.add(w0),[[-1,0],[1,0]].forEach(([T])=>{const M=Q(.1,jr+.2,.12,12559484);M.position.set((Kn+ls)/2+.6+T*(Jr/2+.05),Qr,Kr+.3),i.add(M)}),[[0,-1],[0,1]].forEach(([,T])=>{const M=Q(Jr+.3,.1,.12,12559484);M.position.set((Kn+ls)/2+.6,Qr+T*(jr/2+.05),Kr+.3),i.add(M)});const y0=Q(Jr+.3,.08,.26,15919314);y0.position.set((Kn+ls)/2+.6,Qr-jr/2-.05,Kr+.32),i.add(y0);const Ie=new Yt;Ie.position.y=He+.06,i.add(Ie);const _o=new Yt;_o.position.set(6.4,0,-12.6);const M0=Q(1.25,.3,2.1,9069112);M0.position.y=.18,_o.add(M0);const S0=Q(1.15,.22,1.98,16249316);S0.position.y=.44,_o.add(S0);const b0=Q(1.2,.14,1.5,14196904);b0.position.set(0,.55,.2),_o.add(b0);const $l=Q(.7,.16,.36,16644334);$l.position.set(0,.6,-.78),$l.rotation.x=-.25,_o.add($l);const E0=Q(1.35,.9,.1,9069112);E0.position.set(0,.6,-1.05),_o.add(E0),Ie.add(_o);const T0=Q(1.5,.06,.6,8017203);T0.position.set(2,.75,-13.55),Ie.add(T0),[[-.65,-.22],[.65,-.22],[-.65,.22],[.65,.22]].forEach(([T,M])=>{const D=Q(.07,.72,.07,5913894);D.position.set(2+T,.38,-13.55+M),Ie.add(D)});const A0=Q(.46,.06,.46,10252352);A0.position.set(2,.46,-12.9),Ie.add(A0);const R0=Q(.46,.5,.06,10252352);R0.position.set(2,.72,-12.68),Ie.add(R0);const C0=Q(1.1,2,.6,10252352);C0.position.set(1.3,1,-7.6),Ie.add(C0);const P0=Q(2.4,.03,1.8,12160378);P0.position.set(4.4,.03,-10.6),Ie.add(P0);const Zl=Q(.6,.14,.32,15984342);Zl.position.set(.1,.58,-.72),Zl.rotation.x=-.22,Ie.add(Zl);const I0=Q(1.24,.1,.42,3104090);I0.position.set(6.4,.62,-11.75),Ie.add(I0);const L0=Q(1.28,.12,2.12,8017203);L0.position.set(6.4,.09,-12.6),Ie.add(L0);const D0=Q(.44,.5,.44,9069112);D0.position.set(7.6,.25,-11.9),Ie.add(D0);const U0=new g(new nt(.06,.08,.2,10),pt(12559484,{metalness:.3,roughness:.5}));U0.position.set(7.6,.6,-11.9),Ie.add(U0);const N0=new g(new nt(.13,.16,.18,14,1,!0),pt(16179900,{side:De,emissive:16764820,emissiveIntensity:.55}));N0.position.set(7.6,.8,-11.9),Ie.add(N0),[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]].forEach(([T,M])=>{const D=Q(.045,.44,.045,5913894);D.position.set(2+T,.22,-12.9+M),Ie.add(D)});const F0=new g(new nt(.07,.09,.05,12),pt(3104090));F0.position.set(1.45,.8,-13.6),Ie.add(F0);const O0=new g(new nt(.018,.018,.42,8),pt(3104090));O0.position.set(1.45,1,-13.6),Ie.add(O0);const Kl=new g(new On(.12,.16,12,1,!0),pt(3104090,{side:De}));Kl.position.set(1.45,1.2,-13.55),Kl.rotation.x=.5,Ie.add(Kl),[[9259580,.06],[3104090,.05],[13216124,.04]].forEach(([T,M],D)=>{const W=Q(.24,.045,.17,T);W.position.set(2.35,.79+M+D*.045,-13.62),Ie.add(W)});const B0=new g(new nt(.045,.04,.11,10),pt(12601404));B0.position.set(2.62,.83,-13.45),Ie.add(B0);const Jl=Q(.22,.02,.28,15919314);Jl.position.set(1.95,.79,-13.35),Jl.rotation.y=.2,Ie.add(Jl),[-1,1].forEach(T=>{const M=Q(.52,1.9,.03,9069112);M.position.set(1.3+T*.28,1,-7.6+.31),Ie.add(M);const D=new g(new Wt(.035,8,6),pt(12163672,{metalness:.3,roughness:.5}));D.position.set(1.3+T*.06,1,-7.6+.35),Ie.add(D)});const z0=Q(.22,.04,1.3,9069112);z0.position.set(.74,1.5,-10.4),Ie.add(z0);const k0=Q(.22,.04,1.3,9069112);k0.position.set(.74,2.05,-10.4),Ie.add(k0),[9259580,3104090,13216124,5208646,7031342,11891279,4020843].forEach((T,M)=>{const D=.2+M%3*.05,W=Q(.16,D,.055,T);W.position.set(.74,1.52+D/2,-10.95+M*.16),Ie.add(W)}),[4020843,9259580,13216124].forEach((T,M)=>{const D=Q(.15,.18,.05,T);D.position.set(.74,2.07+.09,-10.2+M*.15),Ie.add(D)});const H0=Q(.03,.82,.62,15919314);H0.position.set(.68,2.5,-8.9),Ie.add(H0);const V0=Q(.02,.62,.44,12601404);V0.position.set(.7,2.5,-8.9),Ie.add(V0),[-1,1].forEach(T=>{const M=Q(.34,1.9,.06,15919314);M.position.set(5.4+T*1.02,5.9,-13.72),Ie.add(M)});const G0=Q(2.7,.05,.05,5913894);G0.position.set(5.4,6.88,-13.72),Ie.add(G0);const W0=new g(new nt(.2,.17,.26,12),pt(11896666,{roughness:.98}));W0.position.set(2.4,.13,-7.9),Ie.add(W0);const X0=new Le(16770752,9,8,2);X0.position.set(4.4,7.9,-10.5),i.add(X0);const q0=new g(new nt(.22,.28,.24,16,1,!0),pt(16179900,{side:De,emissive:16757575,emissiveIntensity:.3,roughness:.95}));q0.position.set(4.4,8.05,-10.5),i.add(q0);const Y0=new g(new nt(.015,.015,.9,6),pt(3813416));Y0.position.set(4.4,8.6,-10.5),i.add(Y0);const $0=Um(7,7,"rgb(206,168,124)","#9c7a52",12);$0.repeat.set((Kn-Xt)/2.1,(le-Jt)/2.1);const jl=new g(new O(Kn-Xt-.1,.04,le-Jt-.1),new Kt({map:$0,roughness:.8}));jl.position.set((Xt+Kn)/2,He+.02,(Jt+le)/2),jl.receiveShadow=!0,i.add(jl);const Z0=(T,M,D,W)=>{const J=Q(T,.08,M,15259828);J.position.set(D,He+Ls+.04,W),i.add(J)};Z0(.5,le-Jt,Xt+.08,(Jt+le)/2),Z0(Kn-Xt,.5,(Xt+Kn)/2,Jt+.08),[[-5.6,-9],[-4.4,-9]].forEach(([T,M])=>{const D=Q(.6,.08,.6,10252352);D.position.set(T,He+.46,M),i.add(D);const W=Q(.52,.06,.52,9259580);W.position.set(T,He+.52,M),i.add(W);const J=Q(.6,.5,.07,10252352);J.position.set(T,He+.72,M-.3),i.add(J),[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]].forEach(([yt,te])=>{const Qt=Q(.05,.46,.05,5913894);Qt.position.set(T+yt,He+.23,M+te),i.add(Qt)})});const K0=new g(new nt(.34,.34,.05,18),pt(10252352));K0.position.set(-5,He+.56,-9.9),i.add(K0);const J0=new g(new nt(.05,.09,.55,10),pt(5913894));J0.position.set(-5,He+.28,-9.9),i.add(J0);const j0=new g(new nt(.05,.04,.09,12),pt(15919314));j0.position.set(-4.9,He+.63,-9.85),i.add(j0);const Q0=new g(new nt(.3,.23,.44,14),pt(11891279));Q0.position.set(-7,He+.22,-13.2),i.add(Q0);const tp=new g(new nt(.045,.06,.7,8),pt(7031342));tp.position.set(-7,He+.78,-13.2),i.add(tp);for(let T=0;T<7;T++){const M=T*.9,D=Q(.46,.05,.16,5208646);D.position.set(-7+Math.cos(M)*.2,He+1.06+T%3*.12,-13.2+Math.sin(M)*.2),D.rotation.y=M,D.rotation.z=.35,i.add(D)}[[-7.55,-8.4],[-7.55,-11.2]].forEach(([T,M])=>{const D=new g(new nt(.15,.11,.24,12),pt(11891279));D.position.set(T,He+Ls+.12,M),i.add(D);const W=new g(new Wt(.18,10,8),pt(5208646));W.position.set(T,He+Ls+.34,M),i.add(W);for(let J=0;J<4;J++){const yt=new g(new Wt(.045,6,5),pt(12601404));yt.position.set(T+Math.cos(J*1.6)*.12,He+Ls+.4+J%2*.06,M+Math.sin(J*1.6)*.12),i.add(yt)}});const Ya=(wt.x0+wt.x1)/2,$i=j-.1,xg=(()=>{const T=document.createElement("canvas");T.width=128,T.height=256;const M=T.getContext("2d");M.fillStyle="#8d4a3c",M.fillRect(0,0,128,256);for(let W=0;W<256;W+=32)M.fillStyle="rgba(232,214,180,0.85)",M.fillRect(10,W+6,108,5),M.fillStyle="rgba(46,74,72,0.8)",M.fillRect(10,W+17,108,4);M.strokeStyle="rgba(240,226,196,0.9)",M.lineWidth=5,M.strokeRect(6,6,116,244);const D=new Qe(T);return D.colorSpace=ve,D})(),ep=new g(new O(1.6,.05,3.4),new Kt({map:xg,roughness:.96}));ep.position.set(Ya,.245,$i-1.9),i.add(ep);const Ds=-F+.42,Zi=$i-3.3,np=Q(.4,.07,1.7,8215096);np.position.set(Ds,.86,Zi),i.add(np),[[-1,-.75],[-1,.75],[1,-.75],[1,.75]].forEach(([T,M])=>{const D=Q(.07,.83,.07,5913894);D.position.set(Ds+T*.14,.415,Zi+M),i.add(D)});const ip=Q(.34,.05,1.5,8215096);ip.position.set(Ds,.3,Zi),i.add(ip);const sp=new g(new nt(.19,.16,.24,12),pt(11896666,{roughness:.98}));sp.position.set(Ds,.45,Zi-.45),i.add(sp);const op=new g(new Wt(.17,14,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),pt(10465448,{roughness:.4}));op.position.set(Ds,.97,Zi+.5),i.add(op);const rp=new g(new nt(.08,.11,.3,12),pt(12559484,{metalness:.3,roughness:.5}));rp.position.set(Ds,1.05,Zi-.3),i.add(rp);const ap=new g(new nt(.17,.21,.24,14,1,!0),pt(15918278,{side:De,emissive:16767392,emissiveIntensity:.25}));ap.position.set(Ds,1.32,Zi-.3),i.add(ap);const cp=e(Ds,Zi);t(cp.x,cp.z,.5,1.8);const lp=Q(.04,1.1,.72,14149354,{metalness:.88,roughness:.1});lp.position.set(-F+.2,1.85,Zi),i.add(lp);const dp=Q(.05,1.22,.84,11569982,{metalness:.4,roughness:.5});dp.position.set(-F+.18,1.85,Zi),i.add(dp);const $a=wt.x1+1,hp=Q(1.2,.09,.4,10252352);hp.position.set($a,.44,$i-.28),i.add(hp),[[-.5,-1],[.5,-1],[-.5,1],[.5,1]].forEach(([T,M])=>{const D=Q(.07,.42,.07,5913894);D.position.set($a+T,.21,$i-.28+M*.13),i.add(D)}),[[-.22,7031342],[.16,7031342]].forEach(([T,M])=>{const D=Q(.12,.03,.3,M);D.position.set($a+T,.24,$i-.3),i.add(D)});const up=e($a,$i-.28);t(up.x,up.z,1.3,.5);const ta=-F+.6,ea=$i-.7,fp=new g(new nt(.055,.065,1.78,10),pt(4862240));fp.position.set(ta,.89,ea),i.add(fp);const pp=new g(new nt(.22,.24,.05,14),pt(4862240));pp.position.set(ta,.03,ea),i.add(pp);for(let T=0;T<4;T++){const M=T/4*Math.PI*2,D=Q(.07,.07,.3,4862240);D.position.set(ta+Math.cos(M)*.13,1.62,ea+Math.sin(M)*.13),D.rotation.y=-M,i.add(D)}const mp=Q(.16,.72,.05,9259580);mp.position.set(ta+.24,1.28,ea+.04),i.add(mp);const gp=e(ta,ea);t(gp.x,gp.z,.5,.5);const _p=new Le(16766882,16,9,2);_p.position.set(Ya,X-.7,$i-1.7),i.add(_p);const xp=new g(new nt(.014,.014,.55,6),pt(3813416));xp.position.set(Ya,X-.28,$i-1.7),i.add(xp);const vp=new g(new nt(.13,.2,.2,14,1,!0),pt(15918278,{side:De,emissive:16767392,emissiveIntensity:.5}));vp.position.set(Ya,X-.62,$i-1.7),i.add(vp),i.updateMatrixWorld(!0);const vg=new Ue().copy(i.matrixWorld).invert(),na=new Map,wp=[];i.traverse(T=>{if(!T.isMesh||!T.geometry||T.userData.keepMesh)return;const M=T.material;if(!M||Array.isArray(M)||M.map||M.transparent||M.uniforms||!T.geometry.getAttribute("uv")||!T.geometry.getAttribute("normal"))return;na.has(M.uuid)||na.set(M.uuid,{mat:M,geos:[],meshes:[]});const D=T.geometry.clone();D.applyMatrix4(new Ue().multiplyMatrices(vg,T.matrixWorld)),na.get(M.uuid).geos.push(D),na.get(M.uuid).meshes.push(T)});let yp=0;return na.forEach(({mat:T,geos:M,meshes:D})=>{if(M.length<2){M.forEach(yt=>yt.dispose());return}const W=Jc(M,!1);if(M.forEach(yt=>yt.dispose()),!W)return;const J=new g(W,T);J.castShadow=!0,J.receiveShadow=!0,i.add(J),yp+=D.length,D.forEach(yt=>wp.push(yt))}),wp.forEach(T=>{T.parent&&T.parent.remove(T)}),i.userData.mergedFrom=yp,{fan:Wi,roomLight:Tl}}const ii=new Map,Om='Tajawal, "Noto Kufi Arabic", "Geeza Pro", "Segoe UI", system-ui, sans-serif';function za(i,t){const e=new Qe(i);return e.colorSpace=ve,e.anisotropy=4,t&&(e.wrapS=e.wrapT=Xe,e.repeat.set(t[0],t[1])),e}function X1(i,t={}){const{w:e=512,h:n=160,bg:s="#FFF6E2",fg:o="#2B1B3A",border:r="#E2B25F"}=t,a=`s|${i}|${e}|${n}|${s}|${o}|${r}`;if(ii.has(a))return ii.get(a);const c=document.createElement("canvas");c.width=e,c.height=n;const l=c.getContext("2d");l.fillStyle=s,l.fillRect(0,0,e,n);const d=Math.max(6,n*.055);l.strokeStyle=r,l.lineWidth=d,l.strokeRect(d/2,d/2,e-d,n-d),l.fillStyle=o,l.textAlign="center",l.textBaseline="middle",l.direction="rtl";let h=Math.floor(n*.52);for(l.font=`700 ${h}px ${Om}`;l.measureText(i).width>e*.86&&h>14;)h-=2,l.font=`700 ${h}px ${Om}`;l.fillText(i,e/2,n/2+n*.04);const u=za(c);return ii.set(a,u),u}function VM(){const i="sand";if(ii.has(i))return ii.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#E7D2A8",e.fillRect(0,0,128,128);for(let s=0;s<900;s++){const o=Math.random()*128,r=Math.random()*128;e.fillStyle=Math.random()>.5?"rgba(196,166,116,0.35)":"rgba(255,246,226,0.35)",e.fillRect(o,r,2,2)}const n=za(t,[40,40]);return ii.set(i,n),n}function Bm(){const i="stone";if(ii.has(i))return ii.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#D8C6A4",e.fillRect(0,0,128,128),e.strokeStyle="rgba(150,126,94,0.5)",e.lineWidth=2;for(let s=0;s<=128;s+=32){e.beginPath(),e.moveTo(0,s),e.lineTo(128,s),e.stroke();const o=s/32%2?32:0;for(let r=o;r<=128;r+=64)e.beginPath(),e.moveTo(r,s),e.lineTo(r,s+32),e.stroke()}const n=za(t,[1,1]);return n.wrapS=n.wrapT=Xe,ii.set(i,n),n}function zm(i="plain"){const t=`sidewin-${i}`;if(ii.has(t))return ii.get(t);const e=128,n=192,s=document.createElement("canvas");s.width=e,s.height=n;const o=s.getContext("2d");o.fillStyle="#E3CFAC",o.fillRect(0,0,e,n);const r=26,a=18,c=76,l=132;o.fillStyle="#8d7654",o.fillRect(r-5,a-5,c+10,l+10);const d=o.createLinearGradient(0,a,0,a+l);if(d.addColorStop(0,"#6f6194"),d.addColorStop(.45,"#8a7a9c"),d.addColorStop(1,"#b9906f"),o.fillStyle=d,o.fillRect(r,a,c,l),o.save(),o.globalAlpha=.18,o.fillStyle="#ffffff",o.beginPath(),o.moveTo(r,a+l*.55),o.lineTo(r+c,a+l*.12),o.lineTo(r+c,a+l*.3),o.lineTo(r,a+l*.78),o.closePath(),o.fill(),o.restore(),o.strokeStyle="#8a6b4a",o.lineWidth=6,o.strokeRect(r,a,c,l),o.lineWidth=4,o.beginPath(),o.moveTo(r+c/2,a),o.lineTo(r+c/2,a+l),o.moveTo(r,a+l*.42),o.lineTo(r+c,a+l*.42),o.stroke(),i==="shutters")for(const u of[4,e-22]){o.fillStyle="#6b4630",o.fillRect(u,a-2,18,l+4),o.fillStyle="#57381f";for(let f=0;f<9;f+=1)o.fillRect(u+3,a+6+f*(l/9),12,4)}else if(i==="mashrabiya"){o.save(),o.beginPath(),o.rect(r,a+l*.42,c,l*.58),o.clip(),o.strokeStyle="#4a2f1f",o.lineWidth=3;for(let u=-6;u<12;u+=1)o.beginPath(),o.moveTo(r+u*12,a+l*.42),o.lineTo(r+u*12+60,a+l),o.stroke(),o.beginPath(),o.moveTo(r+u*12,a+l),o.lineTo(r+u*12+60,a+l*.42),o.stroke();o.restore()}o.save(),o.globalAlpha=.22,o.fillStyle="#6b5540";for(let u=0;u<7;u+=1){const f=r+4+u*11,x=12+u*7%20;o.fillRect(f,a+l+6,3+u%3,x)}o.restore(),o.save(),o.globalAlpha=.35,o.fillStyle="#4a3524",o.fillRect(r-6,a+l+2,c+12,5),o.restore();const h=za(s);return ii.set(t,h),h}function Hd(){const i="plaster";if(ii.has(i))return ii.get(i);const t=512,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#dcc49a"),s.addColorStop(.5,"#d3b98d"),s.addColorStop(1,"#c9ad82"),n.fillStyle=s,n.fillRect(0,0,t,t);for(let r=0;r<90;r+=1){const a=Math.random()*t,c=Math.random()*t,l=24+Math.random()*90,d=Math.random()>.5,h=n.createRadialGradient(a,c,0,a,c,l);h.addColorStop(0,d?"rgba(238,222,190,0.30)":"rgba(160,132,96,0.24)"),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.beginPath(),n.arc(a,c,l,0,Math.PI*2),n.fill()}for(let r=0;r<26;r+=1){const a=Math.random()*t,c=3+Math.random()*14,l=40+Math.random()*200,d=Math.random()*(t-l),h=n.createLinearGradient(0,d,0,d+l);h.addColorStop(0,"rgba(120,95,66,0.20)"),h.addColorStop(1,"rgba(120,95,66,0)"),n.fillStyle=h,n.fillRect(a,d,c,l)}for(let r=0;r<6;r+=1){const a=Math.random()*(t-120),c=Math.random()*(t-90),l=40+Math.random()*90,d=30+Math.random()*70;n.fillStyle=Math.random()>.5?"rgba(226,206,172,0.55)":"rgba(188,160,120,0.45)",n.fillRect(a,c,l,d),n.strokeStyle="rgba(150,124,88,0.35)",n.lineWidth=1.5,n.strokeRect(a,c,l,d)}const o=za(e,[1,1]);return o.wrapS=o.wrapT=Xe,ii.set(i,o),o}const GM={cinema:12823696,gem:13809039,pyramids:13349007,mosque:13217677,uni:13086094,dorm:13480077,ashrafco:13612440,villa:12560265,cafe:12888459,mall:12099713,rest:12822664,zoo:13020558,station:12953741,bday:14268049,tower:13086349,wed:13218192,flat:12493700,train:13809302,airport:12298643},WM={airport:13693439,ashrafco:16777215,bday:16777215,cafe:16777215,cinema:15204351,dorm:16777215,flat:14285311,gem:16777215,mall:12174002,mosque:16777215,rest:15728639,tower:16121855,train:16777215,uni:15925247,villa:15859711},km=1,Bc=.15,Po=.22,Ec=.8/(1-Bc-Po),Ao=3.8,Hm=3.1,Vm=3,Gm={cinema:"stone3",gem:"stone3",uni:"stone3",train:"stone3",tower:"stone3",ashrafco:"stone3",dorm:"apart70",flat:"apart70",station:"apart70",rest:"apart70",cafe:"plaster3",mosque:"plaster3",villa:"plaster3",bday:"plaster3",mall:"modern3",airport:"modern3",nile:"nileside"},XM={cinema:"roof_cairo",gem:"roof_cairo",mosque:"roof_cairo",uni:"roof_cairo",dorm:"roof_cairo",ashrafco:"roof_cairo",villa:"roof_cairo",cafe:"roof_cairo",rest:"roof_cairo",bday:"roof_cairo",tower:"roof_cairo",wed:"roof_cairo",flat:"roof_cairo",train:"roof_cairo",mall:"roof_modern",airport:"roof_modern",park:"roof_cairo",nile:"roof_cairo",party:"roof_cairo"},Wm=.46,qM=.86,YM=new La;let zc=0,ru;const $M=new Promise(i=>{ru=i});function xa(i,t){zc+=1;const e=YM.load(i,()=>{zc-=1,t&&t(e),zc===0&&ru()});return e.colorSpace=ve,e.anisotropy=4,e}const Vd=new Map;function Be(i,t={}){const e=i+JSON.stringify(t);return Vd.has(e)||Vd.set(e,new Kt({color:i,roughness:.9,metalness:0,...t})),Vd.get(e)}function ae(i,t,e,n,s){return new g(new O(i,t,e),Be(n,s))}const Ti={sand:15390382,wall:14996402,ink:2825018,gold:14856799,cream:16774882,rose:14048384},Xm={cinema:{w:16,d:14,h:9,color:14267266,kind:"cinema"},gem:{w:26,d:20,h:14,color:15128248,kind:"museum"},pyramids:{w:38,d:28,h:0,color:Ti.sand,kind:"pyramids",open:!0},mosque:{w:16,d:16,h:9,color:15392708,kind:"mosque"},uni:{w:20,d:14,h:10,color:14732200,kind:"arches"},dorm:{w:14,d:12,h:18,color:14272166,kind:"tower"},ashrafco:{w:14,d:12,h:7,color:13220774,kind:"warehouse"},villa:{w:24,d:15,h:9.5,color:15786696,kind:"villa",slot:24,setback:12.5},cafe:{w:12,d:10,h:6,color:14264698,kind:"cafe"},park:{w:34,d:16,h:6.1,kind:"fair",band:1.6},mall:{w:18,d:14,h:12,color:15128252,kind:"mall"},nile:{w:34,d:16,h:6.1,kind:"nile",band:1.6},party:{w:26,d:16,h:7.5,kind:"party",band:1.6},rest:{w:14,d:12,h:7,color:14465172,kind:"generic"},zoo:{w:24,d:18,h:5,color:14075556,kind:"zoo",open:!0},station:{w:16,d:14,h:6,color:13616820,kind:"gas",open:!0},bday:{w:13,d:11,h:7,color:15257012,kind:"generic"},tower:{w:12,d:12,h:40,color:14734006,kind:"cairoTower"},wed:{w:20,d:16,h:5,color:15128248,kind:"garden",open:!0},flat:{w:13,d:11,h:14,color:14207148,kind:"tower"},train:{w:24,d:16,h:11,color:14865334,kind:"hall"},airport:{w:28,d:18,h:11,color:14602944,kind:"hall"}};function qm(i,t=6,e=1.5,n={}){const s=X1(i,n);return new g(new Te(t,e),new _e({map:s,toneMapped:!1}))}function ZM(i=5){const t=new Yt,e=new g(new nt(.16,.26,i,6),Be(10122576));e.position.y=i/2,t.add(e);const n=Be(6261317,{side:De});for(let s=0;s<6;s++){const o=new g(new On(.42,2.6,4),n);o.position.y=i-.2,o.rotation.z=Math.PI*.42,o.rotation.y=s/6*Math.PI*2,o.position.x=Math.cos(s/6*Math.PI*2)*.9,o.position.z=Math.sin(s/6*Math.PI*2)*.9,o.rotation.x=0,t.add(o)}return t}function KM(){const i=new Yt,t=Be(3354682),e=new g(new nt(.16,.22,.34,10),t);e.position.y=.17,i.add(e);const n=new g(new nt(.05,.075,2.45,10),t);n.position.y=1.52,i.add(n);const s=new g(new nt(.105,.105,.1,10),t);s.position.y=2.7,i.add(s);const o=new g(new nt(.075,.105,.2,6),new Kt({color:8011538,emissive:16751932,emissiveIntensity:1.15,roughness:.45,metalness:0})),r=new g(new xi(1.5,18),new _e({color:16757854,transparent:!0,opacity:.1,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.02,o.position.y=2.86,i.add(o);const a=new g(new On(.13,.12,6),t);a.position.y=3.01,i.add(a);const c=new g(new Wt(.035,8,6),t);return c.position.y=3.1,i.add(c),i.add(r),i}function JM(i){const t=[],e=[],n=(R,ft,it,at,ut)=>e.push({minX:R,maxX:ft,minZ:it,maxZ:at,ceilY:ut}),s=[],o=new Map,r=[],a=new g(new Te(900,900),new Kt({color:Ti.sand,map:VM(),roughness:1}));a.rotation.x=-Math.PI/2,a.name="ground",a.receiveShadow=!0,i.add(a);const c=(R,ft,it,at)=>{t.push({minX:R-it/2,maxX:R+it/2,minZ:ft-at/2,maxZ:ft+at/2})},l=5.2,d=3,h=2.4,u={w:14,d:12,h:8,color:Ti.wall,kind:"generic"},f=(R,ft)=>ft.slot||(ft.h>0&&R.facade?Math.min(ft.h,Ao)*Ec:ft.w),x=[],v=[],p=[];io.forEach((R,ft)=>{const it=Xm[R.id]||u,at={pl:R,cf:it,w:f(R,it)};it.h>0?(ft%2===0?x:v).push(at):p.push(at)});const m=new Map,y=[];let S=0,b=0;function N(R,ft){let at=-(R.reduce((ut,Tt)=>ut+Tt.w,0)+h*Math.max(0,R.length-1))/2;S=Math.min(S,at);for(const ut of R){const Tt=at+ut.w/2,It=ft===0?-1:1;m.set(ut.pl.id,{x:Tt,z:It*(l+d+(ut.cf.setback||0)+ut.cf.d/2),facing:ft}),at+=ut.w+h,b=Math.max(b,at)}}N(x,Math.PI),N(v,0),p.forEach((R,ft)=>{const it=ft%2===0?1:-1;m.set(R.pl.id,{x:-70+ft*42,z:it*(l+d+R.cf.d/2+46),facing:it>0?Math.PI:0})});for(const R of io){const ft=Xm[R.id]||u,it=m.get(R.id)||{x:R.x*km,z:R.z*km,facing:0},at=it.x,ut=it.z,Tt=it.facing,It=Math.cos(Tt),C=Math.sin(Tt),E=(tt,bt)=>({x:at+tt*It+bt*C,z:ut-tt*C+bt*It}),H=new Yt;if(H.position.set(at,.12,ut),H.rotation.y=Tt,i.add(H),R.id==="villa"){HM({group:H,addCollider:c,toWorld:E,addInterior:n}),y.push({x:at,side:Math.sign(ut)||1,gap:17.5}),y.push({x:at,side:-(Math.sign(ut)||1),gap:6.5});const tt=E(0,22.5);o.set(R.id,{place:R,center:{x:at,z:ut},entrance:{x:tt.x,z:tt.z},group:H});continue}const lt=ft.w+6,Mt=ft.d+6,ht=Bm().clone();ht.needsUpdate=!0,ht.wrapS=ht.wrapT=Xe,ht.repeat.set(lt/2,Mt/4);const kt=new g(new O(lt,.12,Mt),new Kt({color:13349778,map:ht,roughness:1}));kt.position.set(at,.06,ut),i.add(kt),s.push({minX:at-lt/2,maxX:at+lt/2,minZ:ut-Mt/2,maxZ:ut+Mt/2,h:.12});const Lt=new g(new O(lt+.4,.18,Mt+.4),Be(12889734));Lt.position.set(at,.09,ut),Lt.renderOrder=-1,i.add(Lt);const dt=ft.d,pe=R.facade?Gm[R.id]:null,At=pe?Hm*Vm:0,gt=pe?Math.max(1,Math.min(3,Math.round((ft.h-Ao)/At))):0,ct=pe?Ao+gt*At+.5:ft.h;ct>0&&y.push({x:at,side:Math.sign(ut)||1});const Et=ct>0&&R.facade?xa("/emy-world-3d/"+R.facade):null,St=pe?xa("/emy-world-3d/art/storeys/g_"+R.id+".webp"):null,$t=R.facade?XM[R.id]:null,Bt=$t?xa("/emy-world-3d/art/storeys/"+$t+".webp"):null,ue=Ao*(ft.band||1),Y=Et?Math.min(ct,ue):0,Rt=Y*Ec,K=ft.slot||(Et?Rt:ft.w);if(Et&&(Et.wrapS=Et.wrapT=Xn,Et.repeat.set(1,1-Bc-Po),Et.offset.set(0,Po)),ct>0){if(Et){const tt=Hd().clone();tt.needsUpdate=!0,tt.wrapS=tt.wrapT=Xe,tt.repeat.set(Math.max(1,dt/9),Math.max(1,ct/9));const bt=GM[R.id]||15786178,Xt=[0,.16,.3,.09,.22][R.id.length%5],ce=new se(bt).lerp(new se(8019778),Xt).getHex(),Jt=ce,le=new Kt({color:ce,map:tt,roughness:.95}),sn=Be(10125148),Je=new g(new O(K,ct,dt),[le,le,sn,le,le,le]);Je.position.y=ct/2,Je.castShadow=!0,Je.receiveShadow=!0,H.add(Je);const Un=new g(new Te(Rt,Y),new _e({map:Et,toneMapped:!1}));Un.position.set(0,Y/2,dt/2+.01),H.add(Un),[-1,1].forEach(Ae=>{for(let Re=.7;Re<ct-.3;Re+=1.3){const Fe=ae(.28,1.05,.3,14271131);Fe.position.set(Ae*(K/2-.04),Re,dt/2-.15),H.add(Fe)}});const Ve=ae(K+.2,.8,dt+.2,new se(ce).multiplyScalar(.82).getHex());Ve.position.y=.4,H.add(Ve),[-1,1].forEach(Ae=>{const Re=ae(.32,.3,dt+.34,Jt);Re.position.set(Ae*(K/2+.05),ct-.15,0),H.add(Re)});const on=ct>12?5:4,Tn=Math.max(2,Math.round(dt/2.7)),wi=14996142,ze=[7307116,9068354,6254458,10123854];if([-1,1].forEach(Ae=>{for(let Ce=0;Ce<on;Ce++){const A=2.4+Ce*((ct-3.4)/Math.max(1,on-1));for(let F=0;F<Tn;F++){const Z=-dt/2+dt/(Tn+1)*(F+1),j=(Ce*3+F)%5,X=ae(.12,1.66,1.26,wi);X.position.set(Ae*(K/2+.06),A,Z),H.add(X);const _t=new Kt({map:zm(j===0?"shutters":j===1?"mashrabiya":"plain"),color:10132118,roughness:.45,metalness:.1}),Ft=new g(new O(.08,1.4,1),_t);Ft.position.set(Ae*(K/2+.035),A,Z),H.add(Ft);const qt=ae(.34,.12,1.42,14206108);if(qt.position.set(Ae*(K/2+.1),A-.9,Z),H.add(qt),j===2||j===3){const Zt=ze[(Ce+F)%ze.length];[-1,1].forEach(re=>{const he=ae(.07,1.4,.44,Zt);he.position.set(Ae*(K/2+.1),A,Z+re*.42),H.add(he)})}if(j===4){const Zt=ae(.4,.42,.66,14078922);Zt.position.set(Ae*(K/2+.26),A-.58,Z),H.add(Zt);const re=ae(.03,.34,.58,9407620);re.position.set(Ae*(K/2+.47),A-.58,Z),H.add(re)}}}const Re=new g(new nt(.07,.07,ct,6),Be(9274488));Re.position.set(Ae*(K/2+.1),ct/2,dt/2-.3),H.add(Re);const Fe=ae(.02,2.2+ct%1.7,1.5,7034176,{transparent:!0,opacity:.1});Fe.position.set(Ae*(K/2+.02),1.2,-dt/2+1.6),H.add(Fe)}),St){const Ae=At*.8,Re=Math.min(1,Rt/Ae);for(let Fe=0;Fe<gt;Fe++){const Ce=Fe===0?St:St.clone();Ce.needsUpdate=!0,Ce.wrapS=Ce.wrapT=Xn;const A=Fe%2===1;Ce.repeat.set(A?-Re:Re,1),Ce.offset.set(A?(1+Re)/2:(1-Re)/2,0);const F=new g(new Te(Rt,At),new _e({map:Ce,toneMapped:!1}));F.position.set(0,Y+At*(Fe+.5),dt/2+.012+Fe*.002),H.add(F)}}if(!St&&ct>Y+1.4){const Ae=Math.max(2,Math.round(K/2.2));for(let Re=Y+1.5;Re+1.2<ct;Re+=3)for(let Fe=0;Fe<Ae;Fe++){const Ce=-K/2+K/(Ae+1)*(Fe+1),A=(Math.round(Re)+Fe)%3===1?"shutters":"plain",F=zm(A),Z=new Kt({map:F,roughness:.55,metalness:.05}),j=new g(new O(1.15,1.55,.1),Z);j.position.set(Ce,Re,dt/2+.05),H.add(j);const X=ae(1.35,.12,.3,15258798);X.position.set(Ce,Re-.84,dt/2+.09),H.add(X)}}if(Bt){Bt.wrapS=Bt.wrapT=Xn;const Ae=qM-Wm;Bt.repeat.set(1,Ae),Bt.offset.set(0,Wm);const Re=1.5/Ae,Fe=Rt/Re,Ce=new g(new Te(Rt,Fe),new Kt({map:Bt,color:WM[R.id]||16777215,roughness:1,metalness:0}));Ce.position.set(0,ct-.1+Fe/2,dt/2+.02),H.add(Ce)}const Mn=ae(K-.24,.25,dt-.24,9137997);Mn.position.y=ct+.45,H.add(Mn);const Ne=ae(Rt+1.2,.3,1.6,14469540);Ne.position.set(0,.15,dt/2+.7),H.add(Ne);const zn=ae(Rt+1.2,.06,1.65,9270096);zn.position.set(0,.03,dt/2+.7),H.add(zn)}else{const tt=Hd().clone();tt.needsUpdate=!0,tt.wrapS=tt.wrapT=Xe,tt.repeat.set(Math.max(1,K/9),Math.max(1,ct/9));const bt=new Kt({color:ft.color,map:tt,roughness:.95}),Xt=new g(new O(K,ct,dt),bt);Xt.position.y=ct/2,Xt.castShadow=!0,Xt.receiveShadow=!0,H.add(Xt);const ce=ae(K+.6,.5,dt+.6,15984328);ce.position.y=ct+.2,H.add(ce);const Jt=[...R.id].reduce((le,sn)=>le+sn.charCodeAt(0),7);FM(H,{w:K,h:ct,d:dt,kind:ft.kind,seed:Jt,mat:Be})}c(at,ut,K,dt)}if(ct===0&&R.facade){const tt=Ao,bt=5,Xt=Ao*Ec,ce=xa("/emy-world-3d/"+R.facade);ce.wrapS=ce.wrapT=Xn,ce.repeat.set(.94,1-Bc-Po),ce.offset.set(.03,Po);const Jt=ut>0?Math.PI:0,le=new Yt;le.position.set(at,.12,ut-Math.sign(ut)*(dt/2+3.2)),le.rotation.y=Jt,i.add(le);const sn=Hd().clone();sn.needsUpdate=!0,sn.wrapS=sn.wrapT=Xe,sn.repeat.set(Math.max(1,bt/9),Math.max(1,tt/9));const Je=new Kt({color:15786178,map:sn,roughness:.95}),Un=Be(10125148),Ve=new g(new O(Xt,tt,bt),[Je,Je,Un,Je,Je,Je]);Ve.position.y=tt/2,Ve.castShadow=!0,Ve.receiveShadow=!0,le.add(Ve);const on=new g(new Te(Xt*1.16,tt*1.16),new _e({map:ce,toneMapped:!1}));on.position.set(0,tt/2,bt/2+.01),le.add(on),[-1,1].forEach(Fe=>{for(let Ce=.7;Ce<tt-.3;Ce+=1.3){const A=ae(.26,1.05,.28,14271131);A.position.set(Fe*(Xt/2-.04),Ce,bt/2-.14),le.add(A)}});const Tn=ae(Xt+.1,.16,bt+.1,14271648);Tn.position.y=tt+.08,le.add(Tn);const wi=ae(Xt+.06,.18,bt+.06,9137997);wi.position.y=tt+.25,le.add(wi);const ze=ae(Xt+.5,.16,1,14469540);ze.position.set(0,.08,bt/2+.5),le.add(ze);const Mn=1.15,Ne=2.15,zn=14205856,Ae=ae(Mn,Ne,.26,2365970);Ae.position.set(0,Ne/2,bt/2+.02),le.add(Ae),[-1,1].forEach(Fe=>{const Ce=ae(.14,Ne+.12,.34,zn);Ce.position.set(Fe*(Mn/2+.07),(Ne+.12)/2,bt/2+.05),le.add(Ce)});const Re=ae(Mn+.42,.2,.38,zn);Re.position.set(0,Ne+.22,bt/2+.05),le.add(Re),c(le.position.x,le.position.z,Xt,bt)}if(!Et){const tt=Math.min(K*.2,2.6),bt=qm(R.name,tt,tt*.26);bt.position.set(0,ct>0?Math.min(ct*.62,ct-1.6):2.2,dt/2+.22),H.add(bt);const Xt=ae(tt+.3,tt*.26+.3,.12,Ti.ink);Xt.position.set(0,bt.position.y,dt/2+.06),H.add(Xt),ct===0&&[-1,1].forEach(ce=>{const Jt=ae(.1,bt.position.y,.1,9071172);Jt.position.set(ce*(tt/2-.08),bt.position.y/2,dt/2+.2),H.add(Jt)})}if(!Et||ft.kind==="villa")switch(ft.kind){case"cinema":{const tt=ae(K*.8,2.2,1.2,Ti.ink);tt.position.set(0,3.4,dt/2+.7),H.add(tt);const bt=qm(R.name,Math.min(K*.34,4.4),1.1,{bg:"#2B1B3A",fg:"#E2B25F",border:"#E2B25F"});bt.position.set(0,3.4,dt/2+1.32),H.add(bt);for(let ce=0;ce<4;ce++){const Jt=ae(K*.16,.12,1.6,ce%2?Ti.cream:Ti.rose);Jt.position.set(-K*.28+ce*K*.19,2.1,dt/2+1),H.add(Jt)}const Xt=ae(3.4,2.4,.2,3811908);Xt.position.set(0,1.2,dt/2+.08),H.add(Xt);break}case"museum":{for(let tt=0;tt<4;tt++){const bt=ae(K*.9-tt*1.6,.3,1.4,15786950);bt.position.set(0,.15+tt*.3,dt/2+1.6-tt*1.2),H.add(bt)}for(let tt=0;tt<6;tt++){const bt=new g(new nt(.45,.5,ct*.8,10),Be(15918794));bt.position.set(-K*.36+tt*(K*.72)/5,ct*.4,dt/2+.9),H.add(bt)}break}case"pyramids":{[[15,22],[11,16],[7,11]].forEach(([bt,Xt],ce)=>{const Jt=new g(new On(bt,Xt,4),Be(14469020));Jt.rotation.y=Math.PI/4,Jt.position.set(-12+ce*13,Xt/2,-4+ce*3),H.add(Jt)});break}case"mosque":{const tt=new g(new Wt(4.4,16,10,0,Math.PI*2,0,Math.PI/2),Be(15326400));tt.position.set(0,ct,0),H.add(tt);const bt=new g(new On(.25,1.6,8),Be(Ti.gold));bt.position.set(0,ct+4.7,0),H.add(bt),[-1,1].forEach(Xt=>{const ce=new g(new nt(.55,.75,16,8),Be(15524036));ce.position.set(Xt*(K/2+1.2),8,dt/2-1),H.add(ce);const Jt=new g(new On(.8,1.8,8),Be(Ti.gold));Jt.position.set(Xt*(K/2+1.2),16.8,dt/2-1),H.add(Jt)});break}case"arches":{for(let tt=0;tt<5;tt++){const bt=ae(1,ct*.7,1,15918794);bt.position.set(-K*.36+tt*(K*.72)/4,ct*.35,dt/2+1),H.add(bt)}break}case"cairoTower":{const tt=new g(new nt(2.2,3.2,40,12),Be(15129021));tt.position.y=20,H.add(tt);const bt=new g(new nt(4.4,3.4,3.2,12),Be(15787208));bt.position.y=33,H.add(bt);const Xt=new g(new nt(.6,1.2,8,8),Be(Ti.gold));Xt.position.y=39,H.add(Xt);break}case"warehouse":{for(let tt=0;tt<3;tt++){const bt=new g(new nt(.55,.55,1.2,10),Be([14048384,7317718,16767370][tt]));bt.position.set(-3+tt*2.2,.6,dt/2+2.2),H.add(bt)}break}case"villa":{const tt=ft.setback||0,bt=dt/2+tt,Xt=14207400,ce=15260864,Jt=1.15,le=ae(K-.8,.12,tt-.6,Xt);le.position.set(0,.06,dt/2+tt/2),H.add(le);const sn=ae(3.2,.14,tt-.4,ce);sn.position.set(0,.08,dt/2+tt/2),H.add(sn);const Je=2.4,Un=(K-2*Je)/2;[-1,1].forEach(ze=>{const Mn=ae(Un,Jt,.45,ce);Mn.position.set(ze*(Je+Un/2),Jt/2,bt-.3),H.add(Mn);const Ne=ae(Un+.16,.14,.62,14470575);Ne.position.set(ze*(Je+Un/2),Jt+.07,bt-.3),H.add(Ne);const zn=E(ze*(Je+Un/2),bt-.3);c(zn.x,zn.z,Un,.5);const Ae=ae(.9,2.7,.9,ce);Ae.position.set(ze*Je,1.35,bt-.3),H.add(Ae);const Re=ae(1.1,.16,1.1,14470575);Re.position.set(ze*Je,2.76,bt-.3),H.add(Re);const Fe=new g(new Wt(.22,10,8),Be(15128762));Fe.position.set(ze*Je,3,bt-.3),H.add(Fe);const Ce=E(ze*Je,bt-.3);c(Ce.x,Ce.z,1,1);const A=new Yt;A.position.set(ze*Je,0,bt-.35),A.rotation.y=ze*1.15;for(let X=0;X<5;X++){const _t=ae(.05,2.1,.05,2828848);_t.position.set(ze*(.25+X*.32),1.1,0),A.add(_t)}[.25,2.05].forEach(X=>{const _t=ae(1.7,.06,.05,2828848);_t.position.set(ze*1.05,X,0),A.add(_t)}),H.add(A);const F=ae(.45,1.7,tt,ce);F.position.set(ze*(K/2-.25),.85,dt/2+tt/2),H.add(F);const Z=ae(.6,.14,tt,14470575);Z.position.set(ze*(K/2-.25),1.75,dt/2+tt/2),H.add(Z);const j=E(ze*(K/2-.25),dt/2+tt/2);c(j.x,j.z,.55,tt)});const Ve=new Yt;Ve.position.set(6.6,0,dt/2+tt*.55);const on=ae(6.2,.1,4,6271186,{roughness:.15,metalness:.15});on.position.y=.05,Ve.add(on),[[0,2.2,6.6,.4],[0,-2.2,6.6,.4],[3.3,0,.4,4.4],[-3.3,0,.4,4.4]].forEach(([ze,Mn,Ne,zn])=>{const Ae=ae(Ne,.34,zn,14997434);Ae.position.set(ze,.17,Mn),Ve.add(Ae)}),H.add(Ve);const Tn=E(6.6,dt/2+tt*.55);c(Tn.x,Tn.z,6.8,4.6),[[-6.6,.45],[6.4,.85],[-7.6,.85]].forEach(([ze,Mn])=>{const Ne=E(ze,dt/2+tt*Mn);Ht(Ne.x,Ne.z,5)});const wi=new g(new Wt(.18,10,8),Be(16769968,{emissive:16757575,emissiveIntensity:1.2}));wi.position.set(2.6,2.9,dt/2+.3),H.add(wi);break}case"cafe":{const tt=ae(K*.9,.2,2.4,Ti.rose);tt.position.set(0,3.2,dt/2+1.1),H.add(tt);for(let bt=0;bt<3;bt++){const Xt=new g(new nt(.55,.55,.1,12),Be(16182488));Xt.position.set(-3.2+bt*3.2,.85,dt/2+2.6),H.add(Xt);const ce=new g(new nt(.08,.08,.85,6),Be(7034176));ce.position.set(-3.2+bt*3.2,.42,dt/2+2.6),H.add(ce)}break}case"fair":break;case"nile":break;case"stage":break;case"zoo":{const tt=Be(13482904);[[0,-9,24,.4],[0,9,24,.4],[-12,0,.4,18],[12,0,.4,18]].forEach(([bt,Xt,ce,Jt])=>{const le=new g(new O(ce||.4,1.2,Jt||.4),tt);le.position.set(bt,.6,Xt),H.add(le)});break}case"gas":{const tt=ae(12,.5,8,15918794);tt.position.set(0,4.6,0),H.add(tt),[-3,3].forEach(bt=>{const Xt=ae(.9,1.8,.6,14048384);Xt.position.set(bt,.9,0),H.add(Xt)});break}case"garden":{const tt=new g(new Ln(2.6,.25,6,16,Math.PI),Be(Ti.rose));tt.position.set(0,2.6,0),H.add(tt);for(let bt=0;bt<4;bt++){const Xt=ae(.8,.1,.8,16182488);Xt.position.set(-6+bt*4,.55,5),H.add(Xt)}break}case"hall":{const tt=new g(new nt(6,6,K*.9,16,1,!0,0,Math.PI),Be(15260864,{side:De}));tt.rotation.z=Math.PI/2,tt.position.set(0,ct*.8,0),H.add(tt);break}}const ot=E(0,dt/2+2.5),wt={x:ot.x,z:ot.z};o.set(R.id,{place:R,center:{x:at,z:ut},entrance:wt,group:H})}const P=b-S+26+54*2,z=(S+b)/2,V=Bm().clone();V.needsUpdate=!0,V.wrapS=V.wrapT=Xe,V.repeat.set(P/4,l*2/4);const _=new g(new O(P,.12,l*2),new Kt({color:10129539,map:V,roughness:1}));_.position.set(z,0,0),_.receiveShadow=!0,i.add(_),s.push({minX:z-P/2,maxX:z+P/2,minZ:-l,maxZ:l,h:.06});const w=1.15;[-1,1].forEach(R=>{const ft=[];for(let ut=z-P/2;ut<z+P/2;ut+=w+.06){const Tt=new O(w,.2,.36);Tt.translate(ut+w/2,.1,R*(l+.18)),ft.push(Tt)}const it=Jc(ft,!1),at=new g(it,Be(13616038));at.receiveShadow=!0,at.castShadow=!0,i.add(at)});const U=new Map;function I(R,ft,it,at){const ut=R.uuid+"|"+ft+"|"+it+"|"+at;let Tt=U.get(ut);return Tt||(Tt=R.clone(),Tt.needsUpdate=!0,Tt.wrapS=Xe,Tt.wrapT=Xn,Tt.repeat.set(ft,it),Tt.offset.set(0,at),U.set(ut,Tt)),Tt}const B=new Map;function q(R,ft){let it=B.get(R);it||(it={done:!1,subs:[],tex:null},B.set(R,it),xa(R,at=>{it.tex=at,it.done=!0,it.subs.forEach(ut=>ut(at)),it.subs.length=0})),it.done?ft(it.tex):it.subs.push(ft)}const G=io.filter(R=>R.facade&&Gm[R.id]);[1,-1].forEach(R=>{let ft=R>0?b+h:S-h;for(let it=0;it<15;it++){const at=8+it*7%6,ut=8+it*5%9+it%4*2,Tt=10+it*3%5;[-1,1].forEach(It=>{const C=ft+R*at/2,E=It*(l+d+Tt/2+it%3*1.4),H=new Yt;H.position.set(C,.12,E),H.rotation.y=It>0?Math.PI:0,i.add(H);const lt=G[(it*5+(It>0?3:0)+(R>0?7:0))%G.length],Mt="/emy-world-3d/"+lt.facade,ht="/emy-world-3d/art/storeys/g_"+lt.id+".webp",kt=[16777215,16182492,15391942,16643302,15720909,15918290],Lt=kt[(it+(It>0?2:0)+(R>0?4:0))%kt.length],dt=Math.min(Ao,Math.max(2.6,ut-2.2)),pe=Hm*Vm,At=Math.max(1,Math.min(3,Math.round((ut-dt)/pe))),gt=At*pe,ct=dt+gt,Et=dt*Ec,St=Be(10125148),$t=[{i:0,w:Tt},{i:1,w:Tt},{i:4,w:at},{i:5,w:at}],Bt=[St,St,St,St,St,St],ue=[St,St,St,St,St,St];$t.forEach(K=>{Bt[K.i]=new _e({color:Lt,toneMapped:!1}),ue[K.i]=new _e({color:Lt,toneMapped:!1})});const Y=new g(new O(at,dt,Tt),Bt);if(Y.position.y=dt/2,H.add(Y),gt>.4){const K=new g(new O(at,gt,Tt),ue);K.position.y=dt+gt/2,H.add(K)}q(Mt,K=>{$t.forEach(ot=>{const wt=Bt[ot.i];wt.map=I(K,Math.max(1,Math.round(ot.w/Et)),1-Bc-Po,Po),wt.needsUpdate=!0})}),q(ht,K=>{$t.forEach(ot=>{const wt=ue[ot.i];wt.map=I(K,Math.max(1,Math.round(ot.w/(pe*.8))),At,0),wt.needsUpdate=!0})});const Rt=ae(at+.4,.42,Tt+.4,11047290);Rt.position.set(C,ct+.21,E),i.add(Rt),c(C,E,at,Tt)}),ft+=R*(at+h)}});const et=9071172,$=7032625;function rt(R,ft,it=.62,at=0){const ut=new Yt,Tt=ae(it,it,it,et);Tt.position.y=it/2,ut.add(Tt),[-1,1].forEach(C=>{const E=ae(it*.08,it*.9,it*1.02,$);E.position.set(C*it*.32,it/2,0),ut.add(E)});const It=ae(it*1.02,it*.08,it*1.02,$);return It.position.y=it*.96,ut.add(It),ut.position.set(R,.12,ft),ut.rotation.y=at,i.add(ut),c(R,ft,it,it),ut}function mt(R,ft,it){const at=new Yt,ut=ae(1.7,.09,.46,et);ut.position.y=.45,at.add(ut);const Tt=ae(1.7,.42,.08,et);return Tt.position.set(0,.72,-.19),at.add(Tt),[-.72,.72].forEach(It=>{const C=ae(.1,.45,.42,$);C.position.set(It,.22,0),at.add(C)}),at.position.set(R,.12,ft),at.rotation.y=it,i.add(at),c(R,ft,1.7,.6),at}function xt(R,ft,it){const at=new Yt,ut=ae(2,.16,1.1,et);ut.position.y=.78,at.add(ut),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([It,C])=>{const E=ae(.08,.34,.08,$);E.position.set(It*.92,.98,C*.48),at.add(E)}),[-.72,.72].forEach(It=>{const C=new g(new nt(.42,.42,.1,14),Be(4863268));C.rotation.z=Math.PI/2,C.position.set(It,.42,.6),at.add(C)});const Tt=ae(.08,.08,1.5,$);return Tt.position.set(0,.62,-1.2),Tt.rotation.x=-.16,at.add(Tt),[[-.4,0],[.15,.1],[.6,-.05]].forEach(([It,C],E)=>{const H=new g(new Wt(.24,10,8),Be(E%2?13215864:14205850));H.scale.set(1,.8,.9),H.position.set(It,.98,C),at.add(H)}),at.position.set(R,.12,ft),at.rotation.y=it,i.add(at),c(R,ft,2,1.2),at}function Ht(R,ft,it=4.4){const at=new Yt,ut=new g(new nt(.13,.2,it*.55,8),Be(8018490));ut.position.y=it*.28,at.add(ut);const Tt=Be(6061890,{roughness:1});return[[0,.8,0,.78],[-.45,.72,.2,.58],[.45,.74,-.15,.62],[.1,.92,.1,.5]].forEach(([It,C,E,H])=>{const lt=new g(new Wt(1*H,10,8),Tt);lt.position.set(It,it*C,E),lt.scale.set(1.1,.9,1.1),at.add(lt)}),at.position.set(R,.12,ft),i.add(at),c(R,ft,.5,.5),at}const ne=(R,ft,it=2.4)=>{let at=R;for(let ut=0;ut<12;ut++){const Tt=y.find(It=>It.side===ft&&Math.abs(It.x-at)<(It.gap||it));if(!Tt)break;at=Tt.x+(Tt.gap||it)}return at},st=14,vt=Math.ceil((z-P/2+6)/st)*st;for(let R=vt;R<z+P/2-6;R+=st)[-1,1].forEach(ft=>{const it=KM(),at=ft*(l+.75);it.position.set(ne(R+(ft>0?0:st/2),ft),.12,at),i.add(it),c(it.position.x,at,.5,.5)});for(let R=vt-5;R<z+P/2-8;R+=27)[-1,1].forEach(ft=>{const it=ZM(5.2),at=ft*(l+.9);it.position.set(ne(R+(ft>0?9:0),ft),.12,at),i.add(it),c(it.position.x,at,.6,.6)});const Pt=l+1,Ut=[["crate",-34,1,.2],["cart",-27,-1,0],["bench",-21,-1,0],["tree",-19.6,1,4.6],["crate",-9,1,.6],["tree",3,-1,4.2],["bench",9,1,0],["crate",15,-1,.1],["cart",22,1,0],["tree",30,-1,4.8],["bench",37,-1,0],["crate",44,1,.4]];for(const[R,ft,it,at]of Ut){const ut=it*Pt,Tt=ne(ft,it);R==="crate"?rt(Tt,ut,.6,at):R==="bench"?mt(Tt,ut,it>0?Math.PI:0):R==="cart"?xt(Tt,ut,it>0?Math.PI:0):Ht(Tt,ut,at)}const oe=(R,ft)=>{let it=0;for(const at of s)R>at.minX&&R<at.maxX&&ft>at.minZ&&ft<at.maxZ&&(it=Math.max(it,at.h));return it};i.updateMatrixWorld(!0);const jt=new Map;i.traverse(R=>{if(!R.isMesh||!R.geometry||R.userData.dynamic)return;const ft=R.material;if(!ft||Array.isArray(ft)||ft.transparent||ft.uniforms||ft.map||!R.geometry.getAttribute("uv")||!R.geometry.getAttribute("normal"))return;jt.has(ft.uuid)||jt.set(ft.uuid,{mat:ft,geos:[],meshes:[]});const it=jt.get(ft.uuid),at=R.geometry.clone();at.applyMatrix4(R.matrixWorld),it.geos.push(at),it.meshes.push(R)});let Ct=0,Dt=0;jt.forEach(({mat:R,geos:ft,meshes:it})=>{if(ft.length<2){ft.forEach(Tt=>Tt.dispose());return}const at=Jc(ft,!1);if(!at){ft.forEach(Tt=>Tt.dispose());return}ft.forEach(Tt=>Tt.dispose());const ut=new g(at,R);ut.castShadow=!0,ut.receiveShadow=!0,ut.name="merged-static",i.add(ut),it.forEach(Tt=>{Tt.parent&&Tt.parent.remove(Tt)}),Ct+=it.length,Dt+=it.length-1}),i.userData.mergeReport={mergedMeshes:Ct,savedCalls:Dt};const Gt=R=>r.forEach(ft=>ft(R));return zc===0&&ru(),{colliders:t,walkables:s,places:o,interiors:e,heightAt:oe,update:Gt,ready:$M}}const Ym={skin:15779488,hair:7161134};function Fn(i,t={}){return new Kt({color:i,roughness:.85,metalness:0,...t})}function jM(i=1){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,128);let n=i*9301+49297;const s=()=>(n=(n*9301+49297)%233280)/233280;for(let r=0;r<22;r++){const a=s()*128,c=3+s()*8,l=.74+s()*.18,d=e.createLinearGradient(a-c,0,a+c,0);d.addColorStop(0,"rgba(255,255,255,0)"),d.addColorStop(.5,`rgba(${Math.round(255*l)},${Math.round(252*l)},${Math.round(248*l)},0.6)`),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.fillRect(a-c,0,c*2,128)}for(let r=0;r<2200;r++){const a=.04+s()*.07;e.fillStyle=s()>.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a*.85})`,e.fillRect(s()*128,s()*128,1,1)}const o=new Qe(t);return o.wrapS=o.wrapT=Xe,o.repeat.set(2.2,2.2),o.anisotropy=4,o}function ms(i,t,e,n,s){const o=new Yt;return o.name=t,o.position.set(e,n,s),i.add(o),o}function Cn(i,t,e,n=0,s=0,o=0){const r=new g(t,e);return r.position.set(s,n,o),i.add(r),r}function q1(i={}){const{height:t=1,skin:e=Ym.skin,hair:n=Ym.hair,top:s=15312814,lower:o=15312814,shoe:r=8014386,bag:a=null,girl:c=!0,hairLength:l=.13}=i,d=new Yt,h=new Yt;h.name="body",d.add(h);const u=Fn(e,{roughness:.72}),f=Fn(n,{roughness:.9}),x=jM(3),v=Fn(s,{roughness:.92,map:x}),p=Fn(o,{roughness:.92,map:x}),m=Fn(r,{roughness:.6}),y=Fn(new se(s).multiplyScalar(.82).getHex(),{roughness:.9,map:x}),S=Fn(new se(o).multiplyScalar(.84).getHex(),{roughness:.9,map:x}),b=ms(h,"hips",0,.62,0),N=ms(b,"torso",0,0,0),L=new g(new nt(.08,.076,.12,16),v);L.position.y=.06,N.add(L);const P=new g(new nt(.104,.08,.19,16),v);P.position.y=.195,P.scale.set(1,1,.7),N.add(P);for(const gt of[1,-1]){const ct=new g(new Wt(.03,12,10),v);ct.position.set(.088*gt,.262,0),ct.scale.set(1.1,.75,.85),N.add(ct)}const z=new g(new nt(.04,.055,.045,14),v);z.position.y=.286,N.add(z);const V=new g(new Ln(.041,.007,6,16),y);V.position.y=.306,V.rotation.x=Math.PI/2,N.add(V);const _=new g(new O(.012,.1,.008),y);_.position.set(0,.225,.07),N.add(_);const w=Fn(3090982,{roughness:.4});for(let gt=0;gt<3;gt++){const ct=new g(new Wt(.0055,10,8),w);ct.position.set(0,.19+gt*.033,.075),ct.scale.set(1,1,.55),N.add(ct)}const U=new g(new nt(.085,.082,.026,16),y);if(U.position.y=.004,N.add(U),c){const gt=new nt(.084,.168,.27,40,6,!0),ct=gt.attributes.position;for(let Bt=0;Bt<ct.count;Bt++){const ue=ct.getX(Bt),Y=ct.getY(Bt),Rt=ct.getZ(Bt),K=Math.atan2(Rt,ue),ot=(.135-Y)/.27,wt=1+.045*Math.sin(K*11)*ot+.02*Math.sin(K*23)*ot;ct.setX(Bt,ue*wt),ct.setZ(Bt,Rt*wt),ct.setY(Bt,Y-.012*ot*ot)}gt.computeVertexNormals();const Et=new g(gt,p);Et.position.y=-.115,Et.material.side=De,b.add(Et);const St=new g(new nt(.099,.096,.04,28),S);St.position.y=.014,b.add(St);const $t=new g(new Ln(.169,.006,6,28),S);$t.rotation.x=Math.PI/2,$t.position.y=-.252,b.add($t)}else{const gt=new g(new nt(.079,.098,.17,14),p);gt.position.y=-.072,b.add(gt)}const I=ms(N,"neck",0,.3,0);Cn(I,new nt(.026,.03,.055,10),u,.018);const B=ms(I,"head",0,.055,0),q=.075,G=q*.9;Cn(B,new Wt(q,22,18),u,G).scale.set(.9,1.06,.94);const $=Math.PI/2,rt=1.5,mt=new g(new Wt(q*1.045,30,20,0,Math.PI*2,0,Math.PI*.3),f);mt.position.y=G+.001,mt.scale.set(.94,1.06,.97),B.add(mt);const xt=new g(new Wt(q*1.045,30,20,$+rt/2,Math.PI*2-rt,Math.PI*.26,Math.PI*.2),f);xt.position.y=G+.001,xt.scale.set(.94,1.06,.97),B.add(xt);const Ht=new g(new Wt(q*1.045,30,20,$+rt/2,Math.PI*2-rt,Math.PI*.4,Math.PI*.46),f);Ht.position.y=G,Ht.scale.set(.94,1.06,.97),B.add(Ht);const ne=new g(new Wt(q*.86,26,16),f);ne.position.set(0,G+.029,.02),ne.scale.set(1.06,.4,1),ne.rotation.x=-.22,B.add(ne);for(const gt of[1,-1]){const ct=new g(new Wt(.016,8,6),u);ct.position.set(.07*gt,G-.004,-.004),ct.scale.set(.5,1,.8),B.add(ct)}if(c){const gt=Math.PI*(.72+l*2.2),ct=new g(new Wt(q*.99,30,24,$+rt/2,Math.PI*2-rt,0,gt),f);ct.position.set(0,G-.004,-.01),ct.scale.set(1,1.42,1.03),ct.material.side=De,B.add(ct)}const st=(gt,ct)=>{const Et=gt/.0675,St=(ct-G)/.0795;return .0705*Math.sqrt(Math.max(.02,1-Et*Et-St*St))},vt=Fn(16183783,{roughness:.26}),Pt=Fn(4861724,{roughness:.22}),Ut=Fn(1707784,{roughness:.18}),oe=Fn(16776696,{roughness:.08}),jt=Fn(2824720,{roughness:.5}),Ct=Fn(new se(e).multiplyScalar(.9).getHex(),{roughness:.6}),Dt=Fn(new se(e).multiplyScalar(.46).getHex(),{roughness:.65}),Gt=Fn(new se(e).multiplyScalar(.84).getHex(),{roughness:.8}),R=G+.009,ft=.027;for(const gt of[1,-1]){const ct=ft*gt,Et=st(ft,R)-.0075;Cn(B,new Wt(.0185,14,10),Gt,R+.001,ct,Et-.006).scale.set(1.05,.86,.5),Cn(B,new Wt(.0155,16,12),vt,R,ct,Et).scale.set(1,.86,.56),Cn(B,new Wt(.009,14,12),Pt,R-4e-4,ct,Et+.0145).scale.set(1,1,.35),Cn(B,new Wt(.005,12,10),Ut,R-4e-4,ct,Et+.017).scale.set(1,1,.3),Cn(B,new Wt(.0022,8,8),oe,R+.004,ct-.003,Et+.0182).scale.set(1,1,.6);const Rt=Cn(B,new Wt(.0136,16,12,0,Math.PI*2,0,Math.PI*.46),u,R+.0016,ct,Et+.0012);Rt.scale.set(1.08,.92,.74),Rt.rotation.x=-.44,Cn(B,new Wt(.0135,12,10),Gt,R+.0135,ct,Et+.002).scale.set(1.15,.34,.42);const ot=Cn(B,new Ln(.0138,.0019,5,14,Math.PI*.95),jt,R+.0092,ct,Et+.0062);ot.rotation.z=Math.PI*.04;const wt=Cn(B,new Ln(.0114,.0024,5,12,Math.PI*.62),jt,R+.0182,ct,Et+.0015);wt.scale.set(1.25,1,.55),wt.rotation.z=Math.PI*.19}const it=st(0,G+.002);Cn(B,new gi(.0055,.02,3,8),u,G-.004,0,it-.001).scale.set(.9,1,.8),Cn(B,new Wt(.0066,14,12),u,G-.0155,0,it+.0025).scale.set(1.3,.52,.85),Cn(B,new Wt(.0072,10,8),Gt,G-.0225,0,it+.001).scale.set(1.15,.4,.6);const It=G-.0335,C=st(0,It)-.001;Cn(B,new Wt(.0105,14,12),Ct,It+.0022,0,C+.001).scale.set(1.36,.21,.28),Cn(B,new Wt(.0105,14,12),Ct,It-.0026,0,C+.0015).scale.set(1.24,.26,.3),Cn(B,new O(.03,.0034,.005),Dt,It,0,C+.0026);for(const gt of[1,-1])Cn(B,new Wt(.0037,8,8),Dt,It+.0016,.0148*gt,C+.0015).scale.set(1,.7,.6);function lt(gt){const ct=gt==="L"?1:-1,Et=ms(N,`shoulder${gt}`,.086*ct,.252,0);Et.rotation.z=.13*ct;const St=new g(new Wt(.032,16,12),v);St.position.set(0,.004,0),St.scale.set(1.15,.95,1.05),Et.add(St);const $t=new g(new gi(.028,.085,3,10),v);$t.position.y=-.062,Et.add($t);const Bt=new g(new nt(.0315,.0305,.028,14),y);Bt.position.y=-.114,Et.add(Bt);const ue=ms(Et,`elbow${gt}`,0,-.126,0);ue.rotation.x=.16;const Y=new g(new gi(.0235,.105,3,10),u);Y.position.y=-.078,ue.add(Y);const Rt=new Yt;Rt.name=`hand${gt}`,Rt.position.y=-.152;const K=new g(new gi(.0195,.03,3,10),u);K.position.y=-.014,K.scale.set(1.05,1,.66),Rt.add(K);for(let wt=0;wt<4;wt++){const tt=new g(new gi(.0062,.032,2,6),u);tt.position.set(-.0125+wt*.0086,-.05,.001),tt.rotation.z=(wt-1.5)*.06,tt.rotation.x=.1,Rt.add(tt)}const ot=new g(new gi(.0072,.024,2,6),u);return ot.position.set(.02,-.026,.007),ot.rotation.z=-.95,Rt.add(ot),ue.add(Rt),{shoulder:Et,elbow:ue}}lt("L"),lt("R");function Mt(gt){const ct=gt==="L"?1:-1,Et=ms(b,`hip${gt}`,.046*ct,-.02,0),St=new g(new gi(.04,.2,3,9),c?u:p);if(St.position.y=-.12,Et.add(St),!c){const Rt=new g(new nt(.038,.036,.02,12),S);Rt.position.y=-.255,Et.add(Rt)}const $t=ms(Et,`knee${gt}`,0,-.28,0),Bt=new g(new gi(.032,.2,3,9),u);Bt.position.y=-.11,$t.add(Bt);const ue=ms($t,`ankle${gt}`,0,-.28,0),Y=new g(new O(.07,.045,.125),m);return Y.position.set(0,-.014,.028),ue.add(Y),{hip:Et,knee:$t,ankle:ue}}if(Mt("L"),Mt("R"),a){const gt=Fn(a,{roughness:.7}),ct=new O(.036,.36,.018),Et=new g(ct,gt);Et.position.set(.046,.148,.061),Et.rotation.z=-.6,Et.rotation.x=.04,N.add(Et);const St=new g(ct,gt);St.position.set(.046,.148,-.061),St.rotation.z=.6,St.rotation.x=-.04,N.add(St);const $t=new g(new O(.036,.022,.15),gt);$t.position.set(-.057,.297,0),$t.rotation.z=.06,N.add($t);const Bt=new g(new O(.15,.13,.07),gt);Bt.position.set(.155,-.055,-.015),Bt.rotation.z=-.08,b.add(Bt);const ue=new g(new O(.155,.045,.075),gt);ue.position.set(.155,.008,-.015),ue.rotation.z=-.08,b.add(ue)}const ht=new g(new xi(.34,18),new _e({color:2825018,transparent:!0,opacity:.22,depthWrite:!1}));ht.rotation.x=-Math.PI/2,ht.position.y=.015,d.add(ht),d.scale.setScalar(t);const kt=new PM(h),Lt=QM(),dt={idle:kt.clipAction(Lt.idle),walk:kt.clipAction(Lt.walk),run:kt.clipAction(Lt.run)};dt.idle.play();let pe="idle";function At(gt,ct=.18){if(pe===gt)return;const Et=dt[gt];if(!Et)return;const St=dt[pe];Et.reset(),Et.setEffectiveWeight(1),Et.play(),St&&St.crossFadeTo(Et,ct,!1),pe=gt}return{root:d,mixer:kt,actions:dt,play:At,get current(){return pe},shadow:ht}}function Oe(i,t,e,n){const s=[];return n.forEach(o=>s.push(o)),new Ia(`${i}.${t}`,e,s)}function QM(){const i=[0,.25,.5,.75,1],t=[0,.125,.25,.375,.5,.625,.75,.875,1],e=y=>y.slice(4,8).concat(y.slice(0,5)),n=[.6,.44,.18,-.16,-.44,-.2,.08,.42,.6],s=e(n),o=[.1,.16,.12,.26,.52,.95,.72,.22,.1],r=e(o),a=[-.16,.02,.06,.2,.38,-.1,-.22,-.16,-.16],c=e(a),l=[-.34,-.2,-.02,.18,.34,.2,.02,-.18,-.34],d=e(l),h=[-.3,-.24,-.2,-.26,-.34,-.4,-.42,-.36,-.3],u=e(h),f=[.598,.614,.606,.594,.598,.614,.606,.594,.598],x=[.03,.012,0,-.012,-.03,-.012,0,.012,.03],v=new Ta("walk",.95,[Oe("hipL","rotation[x]",t,n),Oe("hipR","rotation[x]",t,s),Oe("kneeL","rotation[x]",t,o),Oe("kneeR","rotation[x]",t,r),Oe("ankleL","rotation[x]",t,a),Oe("ankleR","rotation[x]",t,c),Oe("shoulderL","rotation[x]",t,l),Oe("shoulderR","rotation[x]",t,d),Oe("elbowL","rotation[x]",t,h),Oe("elbowR","rotation[x]",t,u),Oe("hips","position[y]",t,f),Oe("hips","rotation[z]",t,x),Oe("torso","rotation[y]",t,[.07,.035,0,-.035,-.07,-.035,0,.035,.07]),Oe("torso","rotation[x]",t,[.03,.03,.03,.03,.03,.03,.03,.03,.03]),Oe("head","rotation[y]",t,[-.04,-.02,0,.02,.04,.02,0,-.02,-.04])]),p=new Ta("run",.62,[Oe("hipL","rotation[x]",i,[.85,0,-.85,0,.85]),Oe("hipR","rotation[x]",i,[-.85,0,.85,0,-.85]),Oe("kneeL","rotation[x]",i,[.2,.15,.7,1.5,.2]),Oe("kneeR","rotation[x]",i,[.7,1.5,.2,.15,.7]),Oe("shoulderL","rotation[x]",i,[-.8,0,.8,0,-.8]),Oe("shoulderR","rotation[x]",i,[.8,0,-.8,0,.8]),Oe("elbowL","rotation[x]",i,[-1.2,-1,-1.2,-1.4,-1.2]),Oe("elbowR","rotation[x]",i,[-1.2,-1.4,-1.2,-1,-1.2]),Oe("hips","position[y]",i,[.6,.65,.6,.65,.6]),Oe("torso","rotation[x]",i,[.16,.16,.16,.16,.16]),Oe("torso","rotation[z]",i,[.07,0,-.07,0,.07]),Oe("head","rotation[x]",i,[-.1,-.1,-.1,-.1,-.1])]),m=new Ta("idle",3.6,[Oe("torso","rotation[x]",[0,1.8,3.6],[.02,.05,.02]),Oe("head","rotation[y]",[0,1.2,2.4,3.6],[.05,-.08,.06,.05]),Oe("shoulderL","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),Oe("shoulderR","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),Oe("hips","position[y]",[0,1.8,3.6],[.6,.606,.6])]);return{walk:v,run:p,idle:m}}function ho(i,{D:t,doorW:e,H:n,floorColor:s=10259056}){const o=t/2,r=3.2,a=e+2.2,c=Math.min(n,6),l=new Kt({color:11969670,roughness:.95}),d=new Kt({color:9075296,roughness:.95});[-1,1].forEach(P=>{const z=new g(new O(.34,c,.42),d);z.position.set(P*(e/2+.17),c/2,o),i.add(z)});const h=new g(new O(e+.68,.34,.42),d);h.position.set(0,c-.17,o),i.add(h);const u=new Kt({color:13812644,roughness:.9});[-1,1].forEach(P=>{const z=new g(new O(.26,c+.3,.16),u);z.position.set(P*(e/2+.55),(c+.3)/2,o+.26),i.add(z)});const f=new g(new O(e+1.36,.3,.16),u);f.position.set(0,c+.15,o+.26),i.add(f);const x=new g(new O(a,.2,r+.4),new Kt({color:s,roughness:1}));x.position.set(0,-.1,o+r/2),i.add(x);const v=new g(new O(e+.3,.06,.24),d);v.position.set(0,.03,o+.1),i.add(v),[-1,1].forEach(P=>{const z=new g(new O(.3,c,r),l);z.position.set(P*(a/2),c/2,o+r/2),i.add(z)});const p=new g(new O(a,c,.3),l);p.position.set(0,c/2,o+r),i.add(p);const m=new g(new O(a,.25,r),d);m.position.set(0,c,o+r/2),i.add(m);const y=Math.min(a-1.2,3),S=new g(new Te(y,2.4),new _e({color:16773327}));S.position.set(0,c*.5,o+r-.13),i.add(S);const b=new g(new O(.07,2.4,.05),d);b.position.set(0,c*.5,o+r-.12),i.add(b);const N=new g(new O(y+.3,.12,.24),d);N.position.set(0,c*.5-1.26,o+r-.2),i.add(N);const L=new Le(16768168,1.2,11,1.6);L.position.set(0,c*.7,o+r*.55),i.add(L)}const jn=18,xn=17,vn=6;function Se(i,t={}){return new Kt({color:i,roughness:.9,metalness:.02,...t})}let Gs=null;function tS(){if(Gs)return Gs;const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#9c8a70",t.fillRect(0,0,512,512);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*64,o=n*128+s-64,r=e*128,a=168+(e*5+n*11)%4*10;t.fillStyle=`rgb(${a},${a-16},${a-46})`,t.fillRect(o+3,r+3,122,122),t.fillStyle="rgba(120,100,74,0.35)",t.fillRect(o,r,128,3),t.fillRect(o,r,3,128)}return Gs=new Qe(i),Gs.colorSpace=ve,Gs.wrapS=Gs.wrapT=Xe,Gs.repeat.set(3,3),Gs}function Tc(i,t,e){const n=new Yt;n.position.set(i,0,t);const s=new g(new O(1.1,1,1.1),Se(14998472));s.position.y=.5,n.add(s);const o=new g(new O(1.2,.06,1.2),Se(13352870));o.position.y=1.03,n.add(o);const r=new g(new O(1.04,1,1.04),new Kt({color:14675698,transparent:!0,opacity:.16,roughness:.1,metalness:.1,depthWrite:!1}));r.position.y=1.56,n.add(r);const a=new g(new O(1.08,.05,1.08),Se(9075298));if(a.position.y=2.07,n.add(a),e){const c=new g(new O(.62,.02,.62),Se(3880236));c.position.y=1.07,n.add(c),e.position.y=1.09,e.scale.setScalar(1.9),n.add(e)}return n}function eS(){const i=new Yt,t=new g(new nt(.14,.1,.34,12),Se(11822394));t.position.y=.17,i.add(t);const e=new g(new nt(.07,.12,.12,12),Se(11033138));return e.position.y=.38,i.add(e),i}function nS(){const i=new Yt,t=new g(new nt(.11,.15,.36,8),Se(3095108));t.position.y=.18,i.add(t);const e=new g(new Wt(.1,10,8),Se(3819088));return e.position.y=.42,i.add(e),i}function iS(){const i=new Yt,t=new g(new Wt(.16,12,10),Se(3112298));return t.scale.set(1,.6,1.3),t.position.y=.12,i.add(t),i}function sS(){const i=new Yt,t=new g(new nt(.2,.12,.14,14),Se(9071162));return t.position.y=.08,i.add(t),i}function $m(i,t,e,n){const s=new Yt;s.position.set(i,0,t),s.rotation.y=n||0;const o=new g(new O(.9,1.1,.9),Se(14208438));o.position.y=.55,s.add(o);const r=new g(new nt(.22,.3,1.1,10),Se(e));r.position.y=1.65,s.add(r);const a=new g(new Wt(.2,12,10),Se(e));return a.position.y=2.32,s.add(a),s}function oS(i){const t=new As;t.background=new se(2760984),t.fog=new Vi(2760984,34,70);const e={minX:-jn/2+.6,maxX:jn/2-.6,minZ:-xn/2+.6,maxZ:xn/2-.6},n=new g(new O(jn,.2,xn),new Kt({map:tS(),roughness:.95}));n.position.y=-.1,t.add(n);const s=new g(new O(jn,.24,xn),Se(7035464));s.position.y=vn,t.add(s);for(let Ct=-2;Ct<=2;Ct++){const Dt=new g(new O(jn,.34,.4),Se(6048828));Dt.position.set(0,vn-.2,Ct*3.4),t.add(Dt)}for(let Ct=-2;Ct<=2;Ct++){const Dt=new g(new O(.4,.3,xn),Se(6048828));Dt.position.set(Ct*3.6,vn-.22,0),t.add(Dt)}const o=Se(12364428),r=Se(9402974),a=(Ct,Dt,Gt,R,ft,it)=>{const at=new g(new O(Ct,Dt,Gt),o);return at.position.set(R,ft,it),t.add(at),at};a(jn,vn,.3,0,vn/2,-xn/2),a(.3,vn,xn,-jn/2,vn/2,0),a(.3,vn,xn,jn/2,vn/2,0);const c=3;[[-10.5/2,0],[(jn/2+c/2)/2,0]].forEach(([Ct])=>{a(jn/2-c/2,vn,.3,Ct,vn/2,xn/2)});const l=new g(new O(c,vn-2.9,.3),o);l.position.set(0,vn-(vn-2.9)/2,xn/2),t.add(l),ho(t,{D:xn,doorW:3,H:vn}),[[-jn/2+.2,0],[jn/2-.2,0]].forEach(([Ct])=>{const Dt=new g(new O(.12,.5,xn),r);Dt.position.set(Ct,.25,0),t.add(Dt)});const d=new g(new O(jn,.5,.12),r);d.position.set(0,.25,-xn/2+.2),t.add(d);const h=new g(new O(jn/2-c/2,.5,.12),r);h.position.set(-10.5/2,.25,xn/2-.2),t.add(h);const u=h.clone();u.position.x=(jn/2+c/2)/2,t.add(u);const f=3.4,x=f*(1200/960),v=.85+x/2;if(i.interior){const Ct=new La().load("/emy-world-3d/"+i.interior);Ct.colorSpace=ve;const Dt=new g(new Te(f,x),new _e({map:Ct,toneMapped:!1}));Dt.position.set(0,v,-xn/2+.19),t.add(Dt);const Gt=Se(3811868,{roughness:.6});[[0,x/2+.09,f+.36,.18],[0,-x/2-.09,f+.36,.18]].forEach(([ft,it,at,ut])=>{const Tt=new g(new O(at,ut,.14),Gt);Tt.position.set(ft,v+it,-xn/2+.22),t.add(Tt)}),[[-f/2-.09,0],[f/2+.09,0]].forEach(([ft])=>{const it=new g(new O(.18,x+.36,.14),Gt);it.position.set(ft,v,-xn/2+.22),t.add(it)});const R=new g(new O(.7,.34,.05),Se(2761504));R.position.set(f/2+.9,1.9,-xn/2+.18),t.add(R)}t.add(Tc(-6.4,-4.6,eS())),t.add(Tc(-6.4,-1.2,nS())),t.add(Tc(6.4,-4.6,iS())),t.add(Tc(6.4,-1.2,sS())),t.add($m(-5.2,3.4,4871520,.5)),t.add($m(5.2,3.4,5917244,-.5));const p=new Yt;p.position.set(0,0,1.6);const m=Se(7166526),y=Se(9270344),S=Se(13214812,{metalness:.45,roughness:.45}),b=new g(new O(1.4,.35,3),m);b.position.y=.18,p.add(b);const N=new g(new O(1.15,.85,2.7),y);N.position.y=.78,p.add(N);const L=new g(new O(1.24,.12,2.8),m);L.position.y=1.27,p.add(L);const P=new g(new O(1.06,.14,2.5),y);P.position.y=1.39,p.add(P),[[-.52,-1.3],[.52,-1.3],[-.52,1.3],[.52,1.3]].forEach(([Ct,Dt])=>{const Gt=new g(new O(.1,.9,.1),S);Gt.position.set(Ct,.8,Dt),p.add(Gt)}),[.42,1.08].forEach(Ct=>{const Dt=new g(new O(1.19,.05,2.74),S);Dt.position.set(0,Ct,0),p.add(Dt)});const z=new g(new O(.86,.62,.06),S);z.position.set(0,1.1,-1.36),p.add(z),[-1,1].forEach(Ct=>{const Dt=new g(new O(.07,.03,.03),Se(1776152));Dt.position.set(Ct*.08,1.16,-1.41),p.add(Dt);const Gt=new g(new O(.09,.02,.03),Se(2375790));Gt.position.set(Ct*.08,1.2,-1.41),p.add(Gt)});const V=new g(new O(.045,.1,.04),m);V.position.set(0,1.1,-1.41),p.add(V),t.add(p);const _=new Yt;_.position.set(0,0,-5.8);const w=new g(new nt(.55,.65,1.1,12),Se(14208438));w.position.y=.55,_.add(w),_.scale.setScalar(1.4);const U=Se(14263610,{metalness:.75,roughness:.3,emissive:4862472,emissiveIntensity:.4}),I=Se(11041826,{metalness:.7,roughness:.4}),B=Se(2375790,{metalness:.25,roughness:.65}),q=new g(new nt(.06,.08,.34,8),I);q.position.set(0,1.24,0),_.add(q);const G=new g(new O(.46,.54,.1),U);G.position.set(0,1.62,0),_.add(G);const et=new g(new O(.54,.26,.16),B);et.position.set(0,1.94,-.02),_.add(et);for(let Ct=0;Ct<4;Ct++){const Dt=new g(new O(.055,.26,.02),I);Dt.position.set(-.19+Ct*.125,1.94,.07),_.add(Dt)}[-1,1].forEach(Ct=>{const Dt=new g(new O(.11,.06,.04),Se(1776152));Dt.position.set(Ct*.1,1.69,.06),_.add(Dt);const Gt=new g(new O(.13,.03,.04),B);Gt.position.set(Ct*.1,1.75,.06),_.add(Gt)});const $=new g(new O(.07,.14,.07),I);$.position.set(0,1.6,.07),_.add($);const rt=new g(new O(.13,.03,.04),Se(7031326));rt.position.set(0,1.49,.06),_.add(rt);const mt=new g(new O(.1,.16,.07),B);mt.position.set(0,1.38,.05),_.add(mt),t.add(_);const xt=Se(3813416,{metalness:.5,roughness:.5}),Ht=Se(8003368);for(let Ct=0;Ct<5;Ct++){const Dt=new g(new nt(.05,.06,.95,8),xt);Dt.position.set(-3.2+Ct*1.6,.47,-4.3),t.add(Dt);const Gt=new g(new Wt(.08,8,6),Se(13214812,{metalness:.6,roughness:.4}));if(Gt.position.set(-3.2+Ct*1.6,.98,-4.3),t.add(Gt),Ct<4){const R=new g(new nt(.03,.03,1.6,6),Ht);R.rotation.z=Math.PI/2,R.position.set(-3.2+Ct*1.6+.8,.86,-4.3),t.add(R)}}[-1,1].forEach(Ct=>{const Dt=new Yt;Dt.position.set(Ct*7.4,0,5.6);const Gt=new g(new O(.6,.14,2.4),Se(7031344));Gt.position.y=.46,Dt.add(Gt),[-.9,.9].forEach(R=>{const ft=new g(new O(.5,.44,.16),Se(4862752));ft.position.set(0,.22,R),Dt.add(ft)}),t.add(Dt)});const ne=new Rs(16771532,6969930,1.15);t.add(ne),[-5.2,0,5.2].forEach(Ct=>{const Dt=new Le(16769720,26,20,2);Dt.position.set(0,vn-.9,Ct),t.add(Dt);const Gt=new g(new nt(.42,.3,.16,12),Se(3813416));Gt.position.set(0,vn-.62,Ct),t.add(Gt);const R=new g(new Wt(.16,10,8),Se(16773328,{emissive:16767392,emissiveIntensity:1.8}));R.position.set(0,vn-.78,Ct),t.add(R)});const st=new Uh(16770752,40,12,.62,.7,1.6);st.position.set(0,vn-.7,-4.6),st.target.position.set(0,v,-xn/2),t.add(st),t.add(st.target);const vt=new Uh(16768160,34,10,.5,.75,1.6);vt.position.set(0,vn-.8,-3.6),vt.target.position.set(0,1.5,-5.8),t.add(vt),t.add(vt.target);const Pt=new Yt;Pt.position.set(0,0,-4);const Ut=new g(new Ln(1,.07,8,26),Se(16767370,{emissive:16767370,emissiveIntensity:.5}));Ut.rotation.x=-Math.PI/2,Ut.position.y=.05,Pt.add(Ut),t.add(Pt);let oe=0;const jt=Ct=>{oe+=Ct,Ut.scale.setScalar(1+Math.sin(oe*3)*.04),_.rotation.y=Math.sin(oe*.6)*.18};return{scene:t,bounds:e,camDist:8.5,hotspot:{x:0,z:-4,r:2.4},door:{x:0,z:xn/2-1.2,r:1.6},update:jt}}const Di=18,un=22,Gn=8.4;function gs(i,t={}){return new Kt({color:i,roughness:.92,metalness:.02,...t})}let Ws=null;function rS(){if(Ws)return Ws;const i=document.createElement("canvas");i.width=256,i.height=384;const t=i.getContext("2d");t.fillStyle="#5e1b24",t.fillRect(0,0,256,384),t.strokeStyle="#c9a45c",t.lineWidth=4,t.strokeRect(8,8,240,368);for(let e=0;e<5;e++)for(let n=0;n<2;n++){const s=22+n*110,o=20+e*72;t.strokeStyle="rgba(226,206,158,0.85)",t.lineWidth=3,t.beginPath(),t.moveTo(s,o+60),t.lineTo(s,o+18),t.quadraticCurveTo(s+44,o-14,s+88,o+18),t.lineTo(s+88,o+60),t.stroke(),t.fillStyle="rgba(160,44,58,0.55)",t.fillRect(s+4,o+20,80,38)}return Ws=new Qe(i),Ws.colorSpace=ve,Ws.wrapS=Ws.wrapT=Xe,Ws.repeat.set(2,3),Ws}function aS(i){const t=new As;t.background=new se(2759958),t.fog=new Vi(2759958,30,60),t.add(new Or(16773336,.85));const e=new Rs(16771528,6965812,.7);t.add(e);const n=new Ba(16769712,.55);n.position.set(4,9,6),t.add(n);const s=gs(13351060),o=gs(10259050),r=gs(5913126),a=gs(13214812,{metalness:.5,roughness:.45}),c=new g(new O(Di,.2,un),o);c.position.y=-.1,t.add(c);const l=new g(new Te(Di-4.6,un-4),new Kt({map:rS(),roughness:1}));l.rotation.x=-Math.PI/2,l.position.y=.02,t.add(l);const d=(q,G,et,$,rt,mt)=>{const xt=new g(new O($,rt,mt),s);return xt.position.set(q,G,et),t.add(xt),xt};d(0,Gn/2,-un/2,Di,Gn,.4),d(-Di/2,Gn/2,0,.4,Gn,un),d(Di/2,Gn/2,0,.4,Gn,un);const h=3.4;[-1,1].forEach(q=>{d(q*(Di/2+h/2)/2,Gn/2,un/2,Di/2-h/2,Gn,.4)}),d(0,Gn-.5,un/2,h,1,.4),ho(t,{D:un,doorW:h,H:Gn});const u=new g(new O(Di,.3,un),gs(9271900));u.position.y=Gn,t.add(u);for(let q=-4;q<=4;q++){const G=new g(new O(Di-.6,.34,.5),r);G.position.set(0,Gn-.3,q*2.4),t.add(G)}const f=[-7.6,-3.2,1.2,5.6],x=4.6;[-1,1].forEach(q=>{const G=q*6.4;f.forEach(et=>{const $=new g(new O(.8,x,.8),s);$.position.set(G,x/2,et),t.add($);const rt=new g(new O(1.05,.22,1.05),o);rt.position.set(G,x+.11,et),t.add(rt)});for(let et=0;et<f.length-1;et++){const $=(f[et+1]-f[et])/2-.4,rt=new g(new Ln($,.22,8,14,Math.PI),s);rt.position.set(G,x+.22,(f[et]+f[et+1])/2),rt.rotation.y=Math.PI/2,t.add(rt);const mt=new g(new O(.36,.5,$*2+.8),s);mt.position.set(G,x+$+.4,(f[et]+f[et+1])/2),t.add(mt)}});const v=new g(new O(2.2,3.6,.5),gs(3099196));v.position.set(0,1.8,-un/2+.3),t.add(v);const p=new g(new xi(1.1,22,0,Math.PI),gs(3099196));p.position.set(0,3.6,-un/2+.52),t.add(p);const m=new g(new O(2.4,.18,.7),o);m.position.set(0,.09,-un/2+.85),t.add(m);const y=new g(new O(.24,3.6,.3),a);y.position.set(-1.2,1.8,-un/2+.5),t.add(y);const S=y.clone();S.position.x=1.2,t.add(S);const b=new g(new Ln(1.2,.13,8,16,Math.PI),a);b.position.set(0,3.6,-un/2+.5),t.add(b);for(let q=0;q<3;q++){const G=new g(new O(1.9,.26,.7),r);G.position.set(3.1,.13+q*.26,-un/2+1.2+q*.7),t.add(G)}const N=new g(new O(1.9,1.5,1.4),r);N.position.set(3.1,.78+.75,-un/2+3.4),t.add(N);const L=new Kt({color:16767392,emissive:16759134,emissiveIntensity:1.1,roughness:.6}),P=[];[-6,0,6].forEach(q=>{const G=new g(new nt(.03,.03,2.2,6),gs(3025444));G.position.set(0,Gn-1.1,q),t.add(G);const et=new g(new Wt(.3,12,10),L);et.position.set(0,Gn-2.5,q),et.scale.set(1,1.25,1),t.add(et);const $=new g(new nt(.16,.22,.18,8),gs(9071162,{metalness:.6,roughness:.4}));$.position.set(0,Gn-2.18,q),t.add($),P.push(et)});const z=new Le(16761466,1.6,30,1.5);z.position.set(0,Gn-2.6,0),t.add(z);const V=new Le(16766880,1.1,22,1.6);V.position.set(0,3.2,-un/2+2.2),t.add(V);const _=new Yt;_.position.set(0,0,-un/2+4.2);const w=new g(new lo(1.5,1.85,28),new _e({color:16767370,transparent:!0,opacity:.55,side:De}));w.rotation.x=-Math.PI/2,w.position.y=.06,_.add(w),t.add(_);const U={minX:-Di/2+.7,maxX:Di/2-.7,minZ:-un/2+.7,maxZ:un/2-.7};let I=0;const B=q=>{I+=q,w.scale.setScalar(1+Math.sin(I*2.4)*.05),P.forEach((G,et)=>{G.material.emissiveIntensity=1+Math.sin(I*1.7+et)*.12})};return{scene:t,bounds:U,camDist:10,hotspot:{x:0,z:-un/2+4.2,r:2.4},door:{x:0,z:un/2-1.4,r:1.8},update:B}}const si=15,oi=28,ri=10;function bi(i,t={}){return new Kt({color:i,roughness:.95,metalness:.02,...t})}let Xs=null;function cS(){if(Xs)return Xs;const i=document.createElement("canvas");i.width=512,i.height=512;const t=i.getContext("2d");t.fillStyle="#c9b48c",t.fillRect(0,0,512,512);const e=8,n=512/e;for(let s=0;s<e;s++){const o=s%2*64;for(let r=-1;r<5;r++){const a=r*128+o,c=196+(s*7+r*13)%4*12;t.fillStyle=`rgb(${c},${c-22},${c-62})`,t.fillRect(a+3,s*n+3,122,n-6),t.fillStyle="rgba(255,246,220,0.10)",t.fillRect(a+3,s*n+3,122,5)}t.fillStyle="rgba(120,98,66,0.35)",t.fillRect(0,s*n,512,3)}return Xs=new Qe(i),Xs.colorSpace=ve,Xs.wrapS=Xs.wrapT=Xe,Xs.repeat.set(3,2),Xs}function lS(i){const t=new As;t.background=new se(1905934),t.fog=new Vi(1905934,34,62),t.add(new Or(16769976,.8));const e=new Rs(16769200,4863520,.45);t.add(e);const n=new Kt({map:cS(),roughness:.95}),s=bi(11770478),o=bi(9271376),r=bi(4866104),a=new g(new O(si,.2,oi),s);a.position.y=-.1,t.add(a);for(let _=0;_<7;_++){const w=new g(new O(si,.02,.06),o);w.position.set(0,.01,-oi/2+2+_*4),t.add(w)}const c=(_,w,U,I,B,q)=>{const G=new g(new O(I,B,q),n);G.position.set(_,w,U),t.add(G)};c(0,ri/2,-oi/2,si,ri,.6),c(-si/2,ri/2,0,.6,ri,oi),c(si/2,ri/2,0,.6,ri,oi);const l=3.2;[-1,1].forEach(_=>{c(_*(si/2+l/2)/2,ri/2,oi/2,si/2-l/2,ri,.6)}),c(0,ri-.6,oi/2,l,1.2,.6);for(let _=0;_<4;_++){const w=_*.5;[-1,1].forEach(U=>{const I=new g(new O(.7,.5,oi-.6),s);I.position.set(U*(si/2-.35-w),ri-.25-_*.5,0),t.add(I);const B=new g(new O(.12,.1,oi-.6),o);B.position.set(U*(si/2-.7-w),ri-.5-_*.5,0),t.add(B)})}const d=new g(new O(si-4.4,.4,oi-.6),bi(14271642,{emissive:4864548,emissiveIntensity:.35}));d.position.set(0,ri-2.2,0),t.add(d);const h=new Le(16767400,1.1,28,1.4);h.position.set(0,ri-4.6,2),t.add(h);const u=new g(new xi(2,26),new _e({color:16771520,transparent:!0,opacity:.22,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(0,.02,-2.5),t.add(u);const f=new Uh(16773328,2.2,26,.55,.6,1.2);f.position.set(0,ri-.4,-2.5),f.target.position.set(0,0,-2.5),t.add(f,f.target);const x=new Kt({color:16757847,emissive:16747562,emissiveIntensity:1.4,roughness:.6}),v=[];[-8,0,8].forEach(_=>{[-1,1].forEach(w=>{const U=new g(new nt(.34,.2,.34,10),bi(7033394,{metalness:.4}));U.position.set(w*5.4,1.1,_),t.add(U);const I=new g(new nt(.1,.14,1,8),bi(5915944));I.position.set(w*5.4,.5,_),t.add(I);const B=new g(new On(.2,.5,8),x.clone());B.position.set(w*5.4,1.5,_),t.add(B),v.push(B)})}),[-6.5,0,6.5].forEach(_=>{[-1,1].forEach(w=>{const U=new g(new nt(.42,.48,5.4,10),s);U.position.set(w*4.4,2.7,_),t.add(U);const I=new g(new O(1.1,.3,1.1),o);I.position.set(w*4.4,.15,_),t.add(I)})}),[-5,5].forEach(_=>{const w=new Le(16764820,.9,20,1.5);w.position.set(0,3.2,_),t.add(w)}),[-1,1].forEach(_=>{[-6,2].forEach(w=>{const U=new g(new O(.12,2.4,4.2),bi(9333564));U.position.set(_*(si/2-.36),3.2,w),t.add(U);for(let I=0;I<3;I++)for(let B=0;B<7;B++){const q=new g(new O(.06,.16+(I+B)%3*.06,.3),bi(5125664));q.position.set(_*(si/2-.42),2.4+I*.62,w-1.6+B*.54),t.add(q)}})});const p=new g(new O(6,.35,7),o);p.position.set(0,.17,-10.2),t.add(p);const m=new g(new O(6.2,.08,7.2),bi(13214812,{metalness:.4,roughness:.5}));m.position.set(0,.36,-10.2),t.add(m);const y=new g(new O(1.9,1.2,3.4),r);y.position.set(0,.9,-10.2),t.add(y);const S=new g(new O(2.02,.18,3.52),bi(3879724));S.position.set(0,1.5,-10.2),t.add(S);const b=new g(new O(1.96,.1,3.46),bi(7167820));b.position.set(0,1.42,-10.2),t.add(b),[-2,2].forEach(_=>{const w=new g(new nt(.22,.3,.7,10),bi(14208436));w.position.set(_,.35+.35,-9.4),t.add(w)}),ho(t,{D:oi,doorW:l,H:7});const N=new Yt;N.position.set(0,0,-6.6);const L=new g(new lo(1.5,1.85,28),new _e({color:16767370,transparent:!0,opacity:.5,side:De}));L.rotation.x=-Math.PI/2,L.position.y=.06,N.add(L),t.add(N);const P={minX:-si/2+.9,maxX:si/2-.9,minZ:-oi/2+.9,maxZ:oi/2-.9};let z=0;const V=_=>{z+=_,L.scale.setScalar(1+Math.sin(z*2.6)*.05),v.forEach((w,U)=>{w.scale.set(1,1+Math.sin(z*6+U)*.12,1),w.material.emissiveIntensity=1.2+Math.sin(z*7+U*2)*.25})};return{scene:t,bounds:P,camDist:10.5,hotspot:{x:0,z:-6.6,r:2.4},door:{x:0,z:oi/2-1.6,r:1.8},update:V}}const pi=17,fn=21,Ui=8.5;function Ni(i,t={}){return new Kt({color:i,roughness:.9,metalness:.02,...t})}function dS(i){const t=new As;t.background=new se(2828838),t.fog=new Vi(2828838,34,60),t.add(new Or(16774109,.85));const e=new Rs(16777215,6971472,.55);t.add(e);const n=new Ba(16772300,.6);n.position.set(-8,10,6),t.add(n);const s=Ni(14274488),o=Ni(8016434),r=Ni(6044706),a=Ni(10126436),c=new g(new O(pi,.2,fn),a);c.position.y=-.1,t.add(c);const l=(V,_,w,U,I,B)=>{const q=new g(new O(U,I,B),s);q.position.set(V,_,w),t.add(q)};l(0,Ui/2,-fn/2,pi,Ui,.4),l(-pi/2,Ui/2,0,.4,Ui,fn),l(pi/2,Ui/2,0,.4,Ui,fn);const d=3.2;[-1,1].forEach(V=>{l(V*(pi/2+d/2)/2,Ui/2,fn/2,pi/2-d/2,Ui,.4)}),l(0,Ui-.5,fn/2,d,1,.4);const h=new g(new O(pi,.3,fn),Ni(14998731));h.position.y=Ui,t.add(h);const u=new _e({color:16049864});for(let V=0;V<4;V++){const _=new g(new Te(2.2,3.4),u);_.position.set(-pi/2+.22,4.6,-6+V*4.4),_.rotation.y=Math.PI/2,t.add(_);const w=new g(new O(.06,3.4,.1),s);w.position.set(-pi/2+.24,4.6,-6+V*4.4),t.add(w)}[-4,4].forEach(V=>{const _=new Le(16771524,.75,22,1.5);_.position.set(-2,6.4,V),t.add(_)});const f=new g(new O(pi-2,.4,4.2),o);f.position.set(0,.2,-fn/2+2.6),t.add(f);const x=new g(new O(7.4,2.6,.14),Ni(2240552));x.position.set(0,3,-fn/2+.35),t.add(x);const v=new g(new O(7.9,3,.1),r);v.position.set(0,3,-fn/2+.26),t.add(v);for(let V=0;V<5;V++){const _=new g(new O(1.2+V%3*1.1,.05,.02),Ni(15262934));_.position.set(-2.6+V*1.3,3.7-V*.42,-fn/2+.44),t.add(_)}const p=new g(new O(7.6,.1,.3),r);p.position.set(0,1.66,-fn/2+.42),t.add(p);const m=new g(new O(.8,1.1,.6),r);m.position.set(3.6,.4+.55,-fn/2+2.4),t.add(m);const y=new g(new O(.9,.08,.7),o);y.position.set(3.6,.4+1.14,-fn/2+2.4),y.rotation.x=-.2,t.add(y);const S=6;for(let V=0;V<S;V++){const _=-fn/2+6.6+V*1.85,w=V*.36,U=new g(new O(pi-2.4,w+.36,1.85),Ni(11575944));U.position.set(0,(w+.36)/2-.18,_),t.add(U);for(let I=-2;I<=2;I++){const B=I*3.1,q=new g(new O(1.9,.09,.6),o);q.position.set(B,w+.72,_-.45),t.add(q);const G=new g(new O(1.9,.42,.06),o);G.position.set(B,w+.48,_-.73),t.add(G),[-.8,.8].forEach(mt=>{const xt=new g(new O(.08,.7,.5),r);xt.position.set(B+mt,w+.36,_-.45),t.add(xt)});const et=new g(new O(.5,.09,.46),Ni(4872810));et.position.set(B,w+.44,_+.16),t.add(et);const $=new g(new O(.5,.46,.07),Ni(4872810));$.position.set(B,w+.68,_+.37),t.add($);const rt=new g(new O(.07,.4,.07),Ni(3819088));rt.position.set(B,w+.25,_+.16),t.add(rt)}}ho(t,{D:fn,doorW:d,H:Ui});const b=new Yt;b.position.set(0,0,-fn/2+5.4);const N=new g(new lo(1.5,1.85,28),new _e({color:16767370,transparent:!0,opacity:.5,side:De}));N.rotation.x=-Math.PI/2,N.position.y=.06,b.add(N),t.add(b);const L={minX:-pi/2+.8,maxX:pi/2-.8,minZ:-fn/2+.8,maxZ:fn/2-.8};let P=0;const z=V=>{P+=V,N.scale.setScalar(1+Math.sin(P*2.5)*.05)};return{scene:t,bounds:L,camDist:10,hotspot:{x:0,z:-fn/2+5.4,r:2.4},door:{x:0,z:fn/2-1.5,r:1.8},update:z}}const wn=20,dn=26,_s=11,ai=4.4;function Pn(i,t={}){return new Kt({color:i,roughness:.85,metalness:.03,...t})}let qs=null;function hS(){if(qs)return qs;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#cfc6b4",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=226+(e*5+n*9)%3*8;t.fillStyle=`rgb(${s},${s-6},${s-18})`,t.fillRect(n*64+2,e*64+2,60,60)}return qs=new Qe(i),qs.colorSpace=ve,qs.wrapS=qs.wrapT=Xe,qs.repeat.set(6,8),qs}function uS(i){const t=new As;t.background=new se(3354668),t.fog=new Vi(3354668,40,70),t.add(new Or(16774370,.95));const e=new Rs(16777215,9077362,.6);t.add(e);const n=new Kt({map:hS(),roughness:.7}),s=Pn(15130576),o=Pn(9080726,{metalness:.6,roughness:.35}),r=new Kt({color:12375770,transparent:!0,opacity:.24,roughness:.15,metalness:.2,depthWrite:!1}),a=new g(new O(wn,.2,dn),n);a.position.y=-.1,t.add(a);const c=(V,_,w,U,I,B,q=s)=>{const G=new g(new O(U,I,B),q);G.position.set(V,_,w),t.add(G)};c(0,_s/2,-dn/2,wn,_s,.4);const l=3.4;[-1,1].forEach(V=>{c(V*(wn/2+l/2)/2,_s/2,dn/2,wn/2-l/2,_s,.4)}),c(0,_s-.6,dn/2,l,1.2,.4);const d=new g(new O(wn-3.6,.1,dn-6),new _e({color:16183520}));d.position.set(0,_s-.6,-1),t.add(d);for(let V=-3;V<=3;V++){const _=new g(new O(wn-3.4,.14,.12),o);_.position.set(0,_s-.65,V*3.2-1),t.add(_)}for(let V=-1;V<=1;V++){const _=new Le(16773332,.9,26,1.4);_.position.set(0,_s-2.4,V*7),t.add(_)}[-1,1].forEach(V=>{const _=new g(new O(6.2,.3,dn-2),Pn(14208956));_.position.set(V*(wn/2-3.1),ai,0),t.add(_);for(let I=-dn/2+2;I<=dn/2-2;I+=2.2){const B=new g(new O(.08,1,.08),o);B.position.set(V*(wn/2-6.2),ai+.65,I),t.add(B)}const w=new g(new O(.1,.1,dn-2),o);w.position.set(V*(wn/2-6.2),ai+1.15,0),t.add(w);const U=new g(new O(.06,.06,dn-2),o);U.position.set(V*(wn/2-6.2),ai+.65,0),t.add(U)});const h=[9059124,3103338,6969903,4155978,5914474],u=[];for(let V=-dn/2+3.6;V<=dn/2-3.6;V+=4.4)u.push(V);const f=3.6,x=2.2,v=[{y0:.15,y1:3.35,top:ai},{y0:ai+.15,y1:ai+2.95,top:_s}],p=(V,_,w,U,I,B,q=s)=>{const G=new g(new O(U,I,B),q);G.position.set(V,_,w),t.add(G)};[-1,1].forEach(V=>{const _=V*(wn/2+.2);v.forEach((w,U)=>{let I=-dn/2;u.forEach(B=>{const q=B-f/2;q>I&&p(_,(w.y0+w.top)/2,(I+q)/2,.4,w.top-w.y0,q-I),p(_,(w.y1+w.top)/2,B,.4,w.top-w.y1,f),I=B+f/2}),I<dn/2&&p(_,(w.y0+w.top)/2,(I+dn/2)/2,.4,w.top-w.y0,dn/2-I),U===0&&p(_,.075,0,.4,.15,dn)}),u.forEach((w,U)=>{v.forEach(I=>{const B=V*(wn/2-.2),q=V*(wn/2-x);p(q,I.y0+1.6,w,.12,3.2,f,Pn(14208956)),[-1,1].forEach(xt=>{p(V*(wn/2-x/2),I.y0+1.6,w+xt*(f/2),x,3.2,.12,Pn(13616562))}),p(V*(wn/2-x/2),I.y0-.06,w,x,.12,f,Pn(12168857)),p(V*(wn/2-x/2),I.y0+3.2,w,x,.1,f,Pn(14208956));const G=new g(new O(x-.3,.08,.5),new _e({color:16773324}));G.position.set(V*(wn/2-x/2),I.y0+3.1,w),t.add(G),[1,1.9].forEach(xt=>{p(q-V*.35,I.y0+xt,w,.6,.07,f-.6,Pn(9076589))});for(let xt=-1;xt<=1;xt++){const Ht=new g(new O(.35,.38,.45),Pn([11687498,4876938,11573850][xt+1]));Ht.position.set(q-V*.35,I.y0+1.26,w+xt*1.1),t.add(Ht);const ne=new g(new O(.35,.3,.4),Pn([6982234,9067130,10517066][xt+1]));ne.position.set(q-V*.35,I.y0+.62,w+xt*1.1),t.add(ne)}const et=new g(new O(.08,3,f-.2),r);et.position.set(B-V*.04,I.y0+1.55,w),t.add(et),[-.9,.9].forEach(xt=>{const Ht=new g(new O(.1,3,.09),o);Ht.position.set(B-V*.05,I.y0+1.55,w+xt),t.add(Ht)});const $=new g(new O(.09,2.3,.9),Pn(3093560));$.position.set(B-V*.05,I.y0+1.15,w+1),t.add($);const rt=new g(new O(.14,.62,f-.4),Pn(h[(U+(I.y0>1?2:0))%h.length]));rt.position.set(B-V*.08,I.y1+.42,w),t.add(rt);const mt=new g(new O(.18,.1,f),o);mt.position.set(B-V*.06,I.y1+.06,w),t.add(mt)})})});const m=new Yt;m.position.set(-wn/2+5.6,0,-2);const y=8,S=new g(new O(2.2,.14,y),Pn(10133670,{metalness:.4}));S.position.set(0,ai/2,y/2),S.rotation.x=-Math.atan2(ai,y),m.add(S);for(let V=0;V<12;V++){const _=new g(new O(2,.12,.42),o),w=V/11;_.position.set(0,.2+w*ai,.4+w*(y-.8)),m.add(_)}[-1,1].forEach(V=>{const _=new g(new O(.1,.12,y+.6),o);_.position.set(V*1.1,ai/2+1,y/2),_.rotation.x=-Math.atan2(ai,y),m.add(_);const w=new g(new O(.06,.85,y+.6),Pn(3815994));w.position.set(V*1.12,ai/2+.55,y/2),w.rotation.x=-Math.atan2(ai,y),m.add(w)}),t.add(m),[[-5.2,-6],[5.2,6],[-5.2,5],[5.2,-5]].forEach(([V,_])=>{const w=new g(new nt(.85,.7,.7,12),Pn(11577490));w.position.set(V,.35,_),t.add(w);const U=new g(new nt(.75,.75,.08,12),Pn(4141606));U.position.set(V,.72,_),t.add(U);const I=new g(new Wt(.72,10,8),Pn(4155962));I.position.set(V,1.15,_),I.scale.set(1,.85,1),t.add(I)}),[3,-3].forEach(V=>{const _=new g(new O(2.6,.14,.6),Pn(9071172));_.position.set(2.4,.45,V),t.add(_),[-1,1].forEach(w=>{const U=new g(new O(.12,.45,.5),o);U.position.set(2.4+w*1.1,.22,V),t.add(U)})}),ho(t,{D:dn,doorW:l,H:7});const b=new Yt;b.position.set(0,0,-dn/2+7);const N=new g(new lo(1.5,1.85,28),new _e({color:16767370,transparent:!0,opacity:.5,side:De}));N.rotation.x=-Math.PI/2,N.position.y=.06,b.add(N),t.add(b);const L={minX:-wn/2+.9,maxX:wn/2-.9,minZ:-dn/2+.9,maxZ:dn/2-.9};let P=0;const z=V=>{P+=V,N.scale.setScalar(1+Math.sin(P*2.4)*.05)};return{scene:t,bounds:L,camDist:11,hotspot:{x:0,z:-dn/2+7,r:2.4},door:{x:0,z:dn/2-1.6,r:1.8},update:z}}const mi=16,Sn=24,Ei=9;function Ro(i,t={}){return new Kt({color:i,roughness:.9,metalness:.02,...t})}function fS(i){const t=new As;t.background=new se(1841689),t.fog=new Vi(1841689,30,52),t.add(new Or(16773340,1.05)),t.add(new Rs(12373468,3813418,.55));const e=Ro(3814703),n=Ro(4867132),s=Ro(5918788),o=Ro(1710103),r=new g(new O(mi,.2,Sn),e);r.position.y=-.1,t.add(r);const a=($,rt,mt,xt,Ht,ne,st)=>{const vt=new g(new O(xt,Ht,ne),st);return vt.position.set($,rt,mt),t.add(vt),vt};a(0,Ei/2,-Sn/2,mi,Ei,.4,n),a(-mi/2,Ei/2,0,.4,Ei,Sn,n),a(mi/2,Ei/2,0,.4,Ei,Sn,n);const c=3;[-1,1].forEach($=>{a($*(mi/2+c/2)/2,Ei/2,Sn/2,mi/2-c/2,Ei,.4,n)}),a(0,Ei-.5,Sn/2,c,1,.4,n),a(0,Ei,0,mi,.3,Sn,Ro(2367775));const l=document.createElement("canvas");l.width=128,l.height=72;const d=l.getContext("2d"),h=d.createLinearGradient(0,0,0,72);h.addColorStop(0,"#3d5a72"),h.addColorStop(.55,"#8fa6b4"),h.addColorStop(1,"#d8c9a8"),d.fillStyle=h,d.fillRect(0,0,128,72),d.fillStyle="rgba(30,40,50,0.55)",d.beginPath(),d.moveTo(0,72),d.lineTo(38,30),d.lineTo(74,58),d.lineTo(128,20),d.lineTo(128,72),d.closePath(),d.fill(),d.fillStyle="rgba(255,244,220,0.85)",d.beginPath(),d.arc(96,22,7,0,Math.PI*2),d.fill();const u=new Qe(l);u.colorSpace=ve;const f=new g(new Te(10.4,5.4),new _e({map:u}));f.position.set(0,3.5,-Sn/2+.55),t.add(f),a(0,3.5,-Sn/2+.42,11.2,6.2,.2,o),a(0,.55,-Sn/2+.5,11.2,.9,.6,o);const x=new Le(12572906,1.5,30,1.6);x.position.set(0,3.6,-Sn/2+2.2),t.add(x),[-1,1].forEach($=>{for(let rt=0;rt<4;rt++){const mt=new g(new nt(.22,.22,6.4,8),Ro(8006196));mt.position.set($*(5.4+rt*.42),3.4,-Sn/2+.75),t.add(mt)}});const v=9,p=1.9,m=.3,y=-Sn/2+6.2;for(let $=0;$<v;$++){const rt=$*m,mt=y+$*p,xt=new g(new O(mi-1.2,rt+.4,p),e);xt.position.set(0,(rt+.4)/2-.2,mt),t.add(xt);const Ht=new g(new O(mi-1.4,.05,.1),new _e({color:6969924}));Ht.position.set(0,rt+.2,mt-p/2+.06),t.add(Ht)}const S=10,b=Ro(9056058,{roughness:.95}),N=new O(.58,.14,.5),L=new O(.58,.62,.12),P=new O(.5,.18,.1),z=new Ld(N,b,v*S),V=new Ld(L,b,v*S),_=new Ld(P,b,v*S),w=new Ue;let U=0;for(let $=0;$<v;$++){const rt=$*m,mt=y+$*p+.35;for(let xt=0;xt<S;xt++){const Ht=(xt-(S-1)/2)*.86;w.makeTranslation(Ht,rt+.55,mt),z.setMatrixAt(U,w),w.makeTranslation(Ht,rt+.9,mt+.26),V.setMatrixAt(U,w),w.makeTranslation(Ht,rt+1.24,mt+.28),_.setMatrixAt(U,w),U++}}[z,V,_].forEach($=>{$.instanceMatrix.needsUpdate=!0,t.add($)}),[-1,1].forEach($=>{for(let rt=0;rt<7;rt++){const mt=-Sn/2+2.4+rt*3.1;a($*(mi/2-.35),3.4,mt,.3,4.4,2.2,s)}for(let rt=0;rt<8;rt++){const mt=-Sn/2+1.6+rt*3;a($*(mi/2-.2),3.4,mt,.18,6.4,.3,o)}}),[-6,0,6].forEach($=>{[-3.4,3.4].forEach(mt=>{const xt=new g(new xi(.28,12),new _e({color:16771520}));xt.rotation.x=Math.PI/2,xt.position.set(mt,Ei-.18,$),t.add(xt)});const rt=new Le(16768174,.5,18,1.6);rt.position.set(0,Ei-.8,$),t.add(rt)}),ho(t,{D:Sn,doorW:c,H:6.5});const I=new Yt;I.position.set(0,0,y-1.7);const B=new g(new lo(1.5,1.85,28),new _e({color:16767370,transparent:!0,opacity:.45,side:De}));B.rotation.x=-Math.PI/2,B.position.y=.06,I.add(B),t.add(I);const q={minX:-mi/2+.9,maxX:mi/2-.9,minZ:-Sn/2+.9,maxZ:Sn/2-.9};let G=0;const et=$=>{G+=$,B.scale.setScalar(1+Math.sin(G*2.2)*.05)};return{scene:t,bounds:q,camDist:12,hotspot:{x:0,z:y-1.7,r:2.4},door:{x:0,z:Sn/2-1.6,r:1.8},update:et}}const ci=18,Ge=22,Ki=8;function Wn(i,t={}){return new Kt({color:i,roughness:.85,metalness:.05,...t})}function pS(i){const t=new As;t.background=new se(1446681),t.fog=new Vi(1446681,28,48),t.add(new Or(11577032,1)),t.add(new Rs(10127040,2760744,.8));const e=Wn(4274764),n=Wn(1315350),s=Wn(9080726,{metalness:.6,roughness:.35}),o=(v,p,m,y,S,b,N)=>{const L=new g(new O(y,S,b),N);return L.position.set(v,p,m),t.add(L),L};o(0,0,0,ci,.2,Ge,n).position.y=-.1,o(0,Ki/2,-Ge/2,ci,Ki,.4,e),o(-ci/2,Ki/2,0,.4,Ki,Ge,e),o(ci/2,Ki/2,0,.4,Ki,Ge,e);const r=3.2;[-1,1].forEach(v=>{o(v*(ci/2+r/2)/2,Ki/2,Ge/2,ci/2-r/2,Ki,.4,e)}),o(0,Ki-.5,Ge/2,r,1,.4,e),o(0,Ki,0,ci,.3,Ge,Wn(1972770)),o(0,.45,-Ge/2+2.8,11.5,.9,5,Wn(5326430)),o(0,.92,-Ge/2+5.2,11.5,.08,.3,s);for(let v=0;v<12;v++){const p=new g(new nt(.24,.24,6.6,8),Wn(8004664));p.position.set(-5.2+v*.95,4,-Ge/2+.75),t.add(p)}o(0,6.2,-Ge/2+1.4,12.4,.18,.18,s),o(0,6.2,-Ge/2+3.4,12.4,.18,.18,s),[16732064,5227775,16765519,9395455,5242800].forEach((v,p)=>{const m=-4.6+p*2.3,y=new g(new nt(.24,.3,.5,10),n);y.position.set(m,6,-Ge/2+2.4),y.rotation.x=.45,t.add(y);const S=new g(new xi(.22,10),new _e({color:v}));S.position.set(m,5.75,-Ge/2+2.28),S.rotation.x=-Math.PI/2+.45,t.add(S);const b=new Le(v,.75,16,1.6);b.position.set(m,5.4,-Ge/2+3.6),t.add(b)}),o(0,1.45,-Ge/2+2.4,3.2,1.1,.9,Wn(3024947)),o(0,2.05,-Ge/2+2.4,3.4,.1,1,s),[-.8,.8].forEach(v=>{o(v,2.15,-Ge/2+2.4,.9,.12,.7,Wn(3816004));const p=new g(new nt(.16,.16,.05,12),s);p.position.set(v,2.24,-Ge/2+2.4),t.add(p)}),[-6.4,6.4].forEach(v=>{o(v,1.6,-Ge/2+2.6,1.1,3.2,1,Wn(3156534)),[-.7,0,.7].forEach(p=>{const m=new g(new nt(.3,.3,.08,12),Wn(4868690));m.rotation.z=Math.PI/2,m.position.set(v-Math.sign(v)*.58,1.6+p,-Ge/2+2.6),t.add(m)})});const c=[16732064,5227775,16765519,9395455,5242800];for(let v=0;v<6;v++)for(let p=0;p<6;p++){const m=(v*7+p*3)%4!==0,y=new g(new O(1.05,.06,1.05),new _e({color:m?c[(v+p)%c.length]:2762032}));y.position.set((v-2.5)*1.1,.04,-Ge/2+8.2+p*1.1),t.add(y)}o(-ci/2+1,.55,2,1.4,1.1,9,Wn(3813176)),o(-ci/2+1,1.14,2,1.6,.08,9.2,s);for(let v=0;v<12;v++){const p=new g(new nt(.07,.09,.34,8),Wn([6982234,9067066,5925514][v%3]));p.position.set(-ci/2+1,1.35,-2.2+v*.72),t.add(p)}for(let v=0;v<4;v++){const p=new g(new nt(.26,.26,.1,10),Wn(9058890));p.position.set(-ci/2+2.4,.75,-1.6+v*1.9),t.add(p);const m=new g(new nt(.05,.05,.75,8),s);m.position.set(-ci/2+2.4,.37,-1.6+v*1.9),t.add(m)}const l=[16732064,16765519,5227775,5242800,9395455];for(let v=0;v<16;v++){const p=new g(new Wt(.34,10,8),Wn(l[v%l.length],{roughness:.35}));p.position.set(-6+v%8*1.7,6.6+v%3*.4,-Ge/2+1.2+Math.floor(v/8)*.7),p.scale.set(1,1.15,1),t.add(p);const m=new g(new O(.015,1.6,.015),Wn(14209728));m.position.set(p.position.x,p.position.y-1.2,p.position.z),t.add(m)}[[-3,4],[3,4],[0,8]].forEach(([v,p])=>{const m=new g(new On(.55,.5,12,1,!0),Wn(2762032));m.position.set(v,5.6,p),t.add(m);const y=new g(new Wt(.18,10,8),new _e({color:16769192}));y.position.set(v,5.35,p),t.add(y);const S=new Le(16767392,.6,16,1.5);S.position.set(v,5.2,p),t.add(S)}),[[-4.5,16738992,1.1],[4.5,5949695,1.1],[0,16767370,.9]].forEach(([v,p,m])=>{const y=new Le(p,m,26,1.3);y.position.set(v,5,-Ge/2+6),t.add(y)}),[[-5,16756848,.8],[5,12619007,.8]].forEach(([v,p,m])=>{const y=new Le(p,m,22,1.3);y.position.set(v,4.4,3.5),t.add(y)}),ho(t,{D:Ge,doorW:r,H:6.5});const d=new Yt;d.position.set(0,0,-Ge/2+7.4);const h=new g(new lo(1.5,1.85,28),new _e({color:16767370,transparent:!0,opacity:.5,side:De}));h.rotation.x=-Math.PI/2,h.position.y=.1,d.add(h),t.add(d);const u={minX:-ci/2+.9,maxX:ci/2-.9,minZ:-Ge/2+.9,maxZ:Ge/2-.9};let f=0;const x=v=>{f+=v,h.scale.setScalar(1+Math.sin(f*3)*.06)};return{scene:t,bounds:u,camDist:11,hotspot:{x:0,z:-Ge/2+7.4,r:2.4},door:{x:0,z:Ge/2-1.6,r:1.8},update:x}}const mS={cinema:"auditorium",gem:"gallery",pyramids:"gallery",mosque:"room",uni:"room",dorm:"room",ashrafco:"room",villa:"room",cafe:"room",park:"midway",mall:"room",nile:"terrace",party:"hall"};function ge(i,t={}){return new Kt({color:i,roughness:.9,metalness:0,...t})}let Ys=null;function gS(){if(Ys)return Ys;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#8a7256",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*16,o=n*64+s-32,r=e*64,a=150+(e*7+n*13)%5*9;t.fillStyle=`rgb(${a+22},${a},${a-34})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(255,240,210,0.10)",t.fillRect(o+2,r+2,60,6)}return Ys=new Qe(i),Ys.colorSpace=ve,Ys.wrapS=Ys.wrapT=Xe,Ys.repeat.set(5,12),Ys}let $s=null;function _S(){if($s)return $s;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#6b4a30",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=118+e*11%4*10;t.fillStyle=`rgb(${n+26},${n-6},${n-40})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(40,24,14,0.45)",t.fillRect(0,e*32,256,2),t.fillStyle="rgba(255,226,180,0.07)",t.fillRect(0,e*32+3,256,3)}return $s=new Qe(i),$s.colorSpace=ve,$s.wrapS=$s.wrapT=Xe,$s.repeat.set(4,14),$s}let Zs=null;function xS(){if(Zs)return Zs;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#3d241c",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=70+e*13%4*7;t.fillStyle=`rgb(${n+18},${n-8},${n-20})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(24,10,8,0.5)",t.fillRect(0,e*32,256,2)}return Zs=new Qe(i),Zs.colorSpace=ve,Zs.wrapS=Zs.wrapT=Xe,Zs.repeat.set(4,14),Zs}let Ks=null;function vS(){if(Ks)return Ks;const i=document.createElement("canvas");i.width=128,i.height=512;const t=i.getContext("2d");t.fillStyle="#7d1a22",t.fillRect(0,0,128,512),t.fillStyle="#b98a3a",t.fillRect(0,0,8,512),t.fillRect(120,0,8,512),t.fillStyle="#c9a45c",t.fillRect(14,0,3,512),t.fillRect(111,0,3,512);for(let e=0;e<512;e+=64)t.fillStyle="rgba(190,140,70,0.55)",t.beginPath(),t.moveTo(64,e+14),t.lineTo(94,e+32),t.lineTo(64,e+50),t.lineTo(34,e+32),t.closePath(),t.fill(),t.fillStyle="rgba(120,20,28,0.9)",t.beginPath(),t.moveTo(64,e+24),t.lineTo(80,e+32),t.lineTo(64,e+40),t.lineTo(48,e+32),t.closePath(),t.fill();return Ks=new Qe(i),Ks.colorSpace=ve,Ks.wrapS=Ks.wrapT=Xe,Ks.repeat.set(1,6),Ks}function wS(i){if(i.id==="gem")return oS(i);if(i.id==="mosque")return aS();if(i.id==="pyramids")return lS();if(i.id==="uni")return dS();if(i.id==="mall")return uS();if(i.id==="cinema")return fS();if(i.id==="party")return pS();const t=new As;t.background=new se(2365478),t.fog=new Vi(2365478,26,48);const e=mS[i.id]||"room",n=e==="midway",s=e==="terrace",o=e==="hall",r=n||s||o,a=11,c=r?26:13,l=r?7:6.5,d={minX:-a/2+.5,maxX:a/2-.5,minZ:-c/2+.5,maxZ:c/2-.5},h=new g(new O(a,.2,c),ge(5521978)),u=new g(new O(2.4,.04,c-1),ge(6235185));u.position.y=.02,h.position.y=-.1,t.add(h),(!r||o)&&(o&&(u.material=new Kt({map:vS(),roughness:1})),t.add(u));const f=ge(r?o?6965828:s?7297604:7033152:7033152);r||[[0,l/2,-c/2,a,l,.3],[-a/2,l/2,0,.3,l,c],[a/2,l/2,0,.3,l,c]].forEach(([I,B,q,G,et,$])=>{const rt=new g(new O(G,et,$),f);rt.position.set(I,B,q),t.add(rt)});const x=3;[[-7/2,c/2],[(a/2+x/2)/2,c/2]].forEach(([U,I])=>{const B=new g(new O(a/2-x/2,l,.3),f);B.position.set(U,l/2,I),t.add(B)});const v=new g(new O(x,.8,.3),f);v.position.set(0,l-.4,c/2),t.add(v),ho(t,{D:c,doorW:x,H:l});const p=new g(new O(a,.2,c),ge(r?4140842:2365984));if(p.position.y=l,t.add(p),r){for(let U=0;U<5;U++){const I=new g(new O(a,.22,.3),ge(2760218));I.position.set(0,l-.16,-c/2+2.6+U*5.2),t.add(I)}[6,-2,-9].forEach(U=>{const I=new Le(16763274,7,14,2);I.position.set(0,l-.8,U),t.add(I)}),[-1,1].forEach(U=>{for(let I=0;I<9;I++){const B=new g(new Wt(.07,6,5),ge(16767392,{emissive:16757575,emissiveIntensity:1.6}));B.position.set(U*(a/2-1.9),l-.7,-c/2+2+I*2.8),t.add(B)}})}if(i.interior){const U=new La().load("/emy-world-3d/"+i.interior);U.colorSpace=ve;const I=960/1200,B=a/l;o?(U.repeat.set(1,l/a*I),U.offset.set(0,.22)):s?(U.repeat.set(1,l/a*I),U.offset.set(0,.3)):n?(U.repeat.set(1,l/a*I),U.offset.set(0,.47)):B>I?(U.repeat.set(I/B,1),U.offset.set((1-I/B)/2,0)):(U.repeat.set(1,B/I),U.offset.set(0,(1-B/I)/2));const q=new g(new Te(a-.3,l-.2),new _e({map:U,toneMapped:!1}));q.position.set(0,(l-.2)/2,-c/2+.19),t.add(q)}const m=new g(new Te(6,1.7),new _e({map:X1(i.name),toneMapped:!1}));if(m.position.set(0,l-.9,c/2-.16),m.rotation.y=Math.PI,e==="auditorium"){if(!i.interior){const mt=new g(new Te(11,5.4),new _e({color:16773839}));mt.position.set(0,2.6,-c/2+.3),t.add(mt);const xt=new g(new O(11.8,6.2,.3),ge(1774112));xt.position.set(0,2.6,-c/2+.05),t.add(xt)}const U=ge(6039090),I=ge(6958138),B=ge(2756632),q=5,G=4,et=new Set(["1-1-0","2-1-2","2-0-1","3-0-3","3-1-1"]),$=ge(2831696),rt=ge(9068357);for(let mt=0;mt<q;mt++)for(const xt of[-1,1])for(let Ht=0;Ht<G;Ht++){const ne=xt*(1.7+Ht*.92),st=-4.9+mt*1.5,vt=.06+mt*.13,Pt=new Yt;Pt.position.set(ne,vt,st),t.add(Pt);const Ut=new g(new O(.66,vt+.06,.7),B);Ut.position.y=-(vt+.06)/2+.02,Pt.add(Ut);const oe=new g(new O(.64,.16,.6),U);oe.position.set(0,.3,.02),Pt.add(oe);const jt=new g(new O(.64,.62,.13),I);jt.position.set(0,.6,-.24),jt.rotation.x=-.14,Pt.add(jt);const Ct=new g(new O(.5,.16,.14),U);Ct.position.set(0,.92,-.28),Ct.rotation.x=-.14,Pt.add(Ct);for(const Dt of[-1,1]){const Gt=new g(new O(.09,.12,.58),B);Gt.position.set(Dt*.365,.44,0),Pt.add(Gt)}if(et.has(`${mt}-${xt>0?1:0}-${Ht}`)){const Dt=new g(new gi(.16,.22,3,10),$);Dt.position.set(0,.62,-.06),Dt.scale.set(1,1,.7),Pt.add(Dt);const Gt=new g(new Wt(.095,12,10),rt);Gt.position.set(0,.94,-.08),Pt.add(Gt);const R=new g(new Wt(.098,12,10,0,Math.PI*2,0,Math.PI*.6),ge(2759700));R.position.set(0,.95,-.09),Pt.add(R);for(const ft of[-1,1]){const it=new g(new gi(.075,.22,3,8),$);it.position.set(ft*.1,.4,.2),it.rotation.x=Math.PI*.42,Pt.add(it)}}}}else if(r){h.material=new Kt({map:o?xS():s?_S():gS(),roughness:1});const U=ge(8217159);[{z0:c/2,z1:6,x:a/2},{z0:6,z1:-4,x:a/2-1.2},{z0:-4,z1:-c/2,x:a/2-2.2}].forEach(q=>{[-1,1].forEach(G=>{const et=q.z0-q.z1,$=new g(new O(.4,l,et),U);if($.position.set(G*q.x,l/2,(q.z0+q.z1)/2),t.add($),q.x>a/2-2.5){const rt=new g(new O(.1,.5,et-.4),ge(o?9187130:s?3108730:12077119));rt.position.set(G*(q.x-.24),2.9,(q.z0+q.z1)/2),t.add(rt)}})});const B=new g(new O(a,l,.4),U);if(B.position.set(0,l/2,-c/2-.1),t.add(B),n){const q=new Yt;q.position.set(-3.1,0,7.5);const G=new g(new O(2.6,2.5,2.2),ge(15786696));G.position.y=1.25,q.add(G);for(let Ht=0;Ht<5;Ht++){const ne=new g(new O(.5,2.5,2.22),ge(Ht%2?12077119:15786696));ne.position.set(-1.04+Ht*.52,1.25,0),q.add(ne)}const et=new g(new O(2.8,.14,2.4),ge(15258798));et.position.y=1.05,q.add(et);const $=new g(new O(2.9,.12,1.1),ge(12077119));$.position.set(0,2.7,1.5),$.rotation.x=-.22,q.add($),t.add(q);const rt=new Yt;rt.position.set(3.2,0,5.5);const mt=new g(new O(1.8,.1,.5),ge(9071172));mt.position.y=.45,rt.add(mt);const xt=new g(new O(1.8,.45,.1),ge(9071172));xt.position.set(0,.75,-.2),rt.add(xt),[-.7,.7].forEach(Ht=>{const ne=new g(new O(.12,.45,.42),ge(7032625));ne.position.set(Ht,.22,0),rt.add(ne)}),t.add(rt)}(s||o)&&([-2.6,2.6].forEach((q,G)=>{const et=new Yt;et.position.set(q,0,o?G?.4:3.8:G?4.6:8.4);const $=new g(new nt(.72,.72,.08,20),ge(15127472));$.position.y=.74,et.add($);const rt=new g(new nt(.07,.09,.74,8),ge(4864556));rt.position.y=.37,et.add(rt);const mt=new g(new nt(.34,.34,.06,12),ge(3812900));mt.position.y=.03,et.add(mt),[-1,1].forEach(xt=>{const Ht=new g(new O(.5,.06,.5),ge(9071172));Ht.position.set(xt*.95,.46,0),et.add(Ht);const ne=new g(new O(.06,.5,.5),ge(9071172));ne.position.set(xt*1.18,.72,0),et.add(ne);const st=new g(new O(.44,.44,.06),ge(7032625));st.position.set(xt*.95,.22,0),et.add(st)}),t.add(et)}),[-1,1].forEach(q=>{const G=new g(new nt(.42,.32,.7,10),ge(11037002));G.position.set(q*(a/2-1.6),.35,2.2),t.add(G);const et=new g(new Wt(.55,10,8),ge(4156218));et.position.set(q*(a/2-1.6),1.05,2.2),t.add(et)})),[8,1,-6].forEach(q=>{[-1,1].forEach(G=>{const et=new g(new nt(.07,.09,3.2,8),ge(3813414));et.position.set(G*(a/2-.9),1.6,q),t.add(et);const $=new g(new Wt(.16,10,8),ge(16767392,{emissive:16757575,emissiveIntensity:1.4}));$.position.set(G*(a/2-.9),3.3,q),t.add($);const rt=new Le(16760954,5,11,2);rt.position.set(G*(a/2-.9),3.2,q),t.add(rt)})})}else if(e==="gallery"){for(let U=0;U<4;U++){const I=new g(new O(1.6,1.1,1.6),ge(15128248));I.position.set(-3.9+U*2.6,.55,-4.6),t.add(I);const B=new g(new O(1.2,1.2,1.2),ge(10475240,{transparent:!0,opacity:.35,roughness:.1}));B.position.set(-3.9+U*2.6,1.8,-4.6),t.add(B);const q=new g(new ol(.32,0),ge(16767370,{emissive:6967840}));q.position.set(-3.9+U*2.6,1.8,-4.6),t.add(q)}[-1,1].forEach(U=>{const I=new g(new nt(.5,.55,l,10),ge(15128248));I.position.set(U*(a/2-.8),l/2,2),t.add(I)})}else{const U=new g(new nt(1.4,1.4,.15,16),ge(15128248));U.position.set(0,.9,-4.5),t.add(U);const I=new g(new nt(.16,.16,.9,8),ge(7034176));I.position.set(0,.45,-4.5),t.add(I);const B=new g(new O(5,2.4,.5),ge(9136970));B.position.set(-5,1.2,-c/2+.5),t.add(B);const q=new g(new xi(2.4,20),ge(14048384));q.rotation.x=-Math.PI/2,q.position.set(0,.02,-2.5),t.add(q)}const y=new Yt;y.position.set(r?-2.7:0,0,r?-c/2+3.4:-c/2+1.7);const S=new g(new Ln(r?.9:1.2,r?.07:.09,8,24),ge(16767370,{emissive:16767370,emissiveIntensity:r?.5:1.2}));S.rotation.x=-Math.PI/2,S.position.y=.06,y.add(S);const b=new g(new xi(r?.55:.75,20),ge(16767370,{emissive:16757575,emissiveIntensity:r?.35:.9}));b.rotation.x=-Math.PI/2,b.position.y=.03,y.add(b);const N=new Le(16763274,n?2.5:5,6,2);if(N.position.set(0,1.2,0),y.add(N),r){const U=new g(new nt(.02,.02,2.2,6),ge(2761504));U.position.y=l-1.1,y.add(U);const I=new g(new On(.5,.42,12,1,!0),ge(9071162,{side:De}));I.position.y=l-2.3,y.add(I);const B=new g(new Wt(.15,10,8),ge(16769968,{emissive:16760944,emissiveIntensity:1.6}));B.position.y=l-2.45,y.add(B)}t.add(y);const L=new Rs(16770756,4864564,1.25);t.add(L);const P=new Le(16763274,15,r?22:20,2);if(P.position.set(0,l-.6,r?6:1),t.add(P),!r){const U=new Le(16765600,12,16,2);U.position.set(0,l-1.4,c/2-3.2),t.add(U)}const z=new Le(11059455,40,20,2);z.position.set(0,3,-c/2+1.4),t.add(z);const V=new Le(16752320,24,18,2);V.position.set(-5,2.6,-4),t.add(V);let _=0;const w=U=>{_+=U,b.scale.setScalar(1+Math.sin(_*2.2)*.08),S.scale.setScalar(1+Math.sin(_*3)*.04),N.intensity=11+Math.sin(_*2.2)*2.5};return{scene:t,bounds:d,hotspot:{x:y.position.x,z:y.position.z,r:2.6},door:{x:0,z:c/2-1.2,r:1.6},update:w}}const kc=[{id:"lantern",name:"فانوس رمضان",color:4160511,kind:"lantern",street:{near:"mosque",side:1}},{id:"tea",name:"كوباية شاي",color:16726866,kind:"tea",street:{near:"cafe",side:-1}},{id:"fez",name:"طربوش",color:14229562,kind:"fez",street:{near:"cinema",side:1}},{id:"rug",name:"سجادة ملفوفة",color:9060336,kind:"rug",street:{near:"mall",side:-1}},{id:"ball",name:"كورة قدم",color:16053492,kind:"ball",street:{near:"uni",side:1}},{id:"cat",name:"تمثال قط",color:2279608,kind:"cat",place:"gem",depth:.55,side:1},{id:"scroll",name:"بردية",color:2080618,kind:"scroll",place:"pyramids",depth:.5,side:-1},{id:"clock",name:"ساعة منبّه",color:10149935,kind:"clock",place:"dorm",depth:.6,side:1},{id:"fan",name:"مروحة ورقية",color:16732058,kind:"fan",place:"park",depth:.55,side:-1},{id:"float",name:"كرة زجاج عائمة",color:3135208,kind:"float",place:"nile",depth:.5,side:1},{id:"drum",name:"طبل",color:13709270,kind:"drum",place:"party",depth:.45,side:-1},{id:"reel",name:"بكرة فيلم",color:14213098,kind:"reel",place:"cinema",depth:.62,side:1}],Da=kc.length;let Ac=null;function Zm(){if(Ac)return Ac;const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.32,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Ac=new Qe(i),Ac}function xs(i,t={}){return new Kt({color:i,emissive:i,emissiveIntensity:.42,roughness:.42,metalness:.08,flatShading:!0,...t})}function yS(i,t){const e=new Yt,n=xs(t),s=xs(new se(t).multiplyScalar(.62).getHex());if(i==="lantern"){const o=xs(1781611),r=xs(t,{transparent:!0,opacity:.62,depthWrite:!1}),a=new g(new nt(.12,.14,.3,8),r);a.position.y=.2,e.add(a);const c=new g(new Wt(.055,8,6),xs(16771496));c.position.y=.2,c.material.emissiveIntensity=1.6,e.add(c);for(let f=0;f<8;f++){const x=f/8*Math.PI*2,v=new g(new O(.014,.3,.014),o);v.position.set(Math.sin(x)*.128,.2,Math.cos(x)*.128),e.add(v)}const l=new g(new On(.15,.1,8),o);l.position.y=.4,e.add(l);const d=new g(new Wt(.03,8,6),o);d.position.y=.47,e.add(d);const h=new g(new nt(.16,.17,.04,8),o);h.position.y=.03,e.add(h);const u=new g(new Ln(.05,.012,6,12),o);u.position.y=.53,e.add(u)}else if(i==="tea"){const o=new g(new nt(.085,.058,.16,14),n);o.position.y=.1,e.add(o);const r=new g(new nt(.078,.078,.06,14),xs(8004624));r.position.y=.12,e.add(r);const a=new g(new nt(.15,.15,.014,16),s);a.position.y=.007,e.add(a)}else if(i==="fez"){const o=new g(new nt(.125,.15,.17,14),n);o.position.y=.085,e.add(o);const r=new g(new nt(.125,.125,.012,14),s);r.position.y=.175,e.add(r);const a=new g(new nt(.006,.006,.07,5),s);a.position.set(.02,.215,0),e.add(a);const c=new g(new Wt(.03,8,6),s);c.position.set(.02,.255,0),e.add(c)}else if(i==="rug"){const o=new g(new nt(.11,.11,.5,14),n);o.rotation.z=Math.PI/2,o.position.y=.11,e.add(o),[-.25,.25].forEach(r=>{const a=new g(new nt(.115,.115,.02,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.11,0),e.add(a)})}else if(i==="ball"){const o=new g(new Wt(.19,18,14),n);o.position.y=.19,e.add(o);const r=xs(2367272);[[0,1,0],[.9,.35,.3],[-.8,.3,-.5],[.2,-.9,.35],[-.3,.2,.95]].forEach(([c,l,d])=>{const h=new g(new ol(.072,0),r),u=new k(c,l,d).normalize().multiplyScalar(.175);h.position.set(u.x,.19+u.y,u.z),e.add(h)})}else if(i==="cat"){const o=new g(new gi(.085,.14,4,10),n);o.position.y=.2,e.add(o);const r=new g(new Wt(.078,12,10),n);r.position.y=.36,e.add(r),[-1,1].forEach(l=>{const d=new g(new On(.032,.07,4),s);d.position.set(l*.045,.425,0),e.add(d)});const a=new g(new Ln(.07,.014,5,10,Math.PI*1.1),s);a.position.set(0,.13,-.07),a.rotation.set(Math.PI/2,0,.6),e.add(a);const c=new g(new O(.2,.05,.14),s);c.position.y=.025,e.add(c)}else if(i==="scroll"){const o=new g(new nt(.05,.05,.4,14),n);o.rotation.z=Math.PI/2,o.position.y=.16,e.add(o),[-.2,.2].forEach(r=>{const a=new g(new nt(.062,.062,.03,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.16,0),e.add(a)})}else if(i==="clock"){const o=new g(new nt(.13,.13,.09,18),n);o.rotation.x=Math.PI/2,o.position.y=.18,e.add(o);const r=new g(new xi(.105,20),xs(16250086));r.position.set(0,.18,.048),e.add(r),[-1,1].forEach(a=>{const c=new g(new Wt(.042,10,8),s);c.position.set(a*.06,.3,0),e.add(c);const l=new g(new nt(.012,.012,.05,6),s);l.position.set(a*.06,.03,.02),e.add(l)})}else if(i==="fan"){const o=new g(new nt(.28,.28,.012,16,1,!1,-.5,1),n);o.rotation.x=Math.PI/2,o.position.y=.24,e.add(o);for(let r=0;r<5;r++){const a=new g(new O(.008,.27,.008),s),c=-.5+r/4*1;a.position.set(Math.sin(c)*.13,.11+Math.cos(c)*.13,0),a.rotation.z=-c,e.add(a)}}else if(i==="float"){const o=new g(new Wt(.17,18,14),n);o.position.y=.19,e.add(o);const r=new g(new Ln(.17,.013,6,18),s);r.position.y=.19,r.rotation.x=Math.PI/2,e.add(r)}else if(i==="drum"){const o=new g(new nt(.16,.16,.2,16),n);o.position.y=.16,e.add(o);const r=new g(new nt(.155,.155,.012,16),xs(16250086));r.position.y=.265,e.add(r);const a=new g(new Ln(.16,.014,6,20),s);a.position.y=.26,a.rotation.x=Math.PI/2,e.add(a)}else if(i==="reel"){[-.03,.03].forEach(r=>{const a=new g(new nt(.19,.19,.016,20),n);a.rotation.x=Math.PI/2,a.position.set(0,.22,r),e.add(a)});const o=new g(new nt(.05,.05,.08,12),s);o.rotation.x=Math.PI/2,o.position.y=.22,e.add(o);for(let r=0;r<3;r++){const a=new g(new O(.3,.03,.012),s);a.position.y=.22,a.rotation.z=r/3*Math.PI,e.add(a)}}return e}let Js=null;function MS(i){try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;Js=Js||new t,Js.state==="suspended"&&Js.resume();const e=Js.currentTime;[880,1320].forEach((n,s)=>{const o=Js.createOscillator(),r=Js.createGain();o.type="sine",o.frequency.value=n*(1+i%12*.015);const a=e+s*.07;r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.16,a+.02),r.gain.exponentialRampToValueAtTime(1e-4,a+.34),o.connect(r),r.connect(Js.destination),o.start(a),o.stop(a+.36)})}catch{}}function SS({onPick:i,onAllFound:t}={}){const e=new Set,n=[],s=[];let o=0,r=!1;function a(v,p,m,y,S){const b=new Yt;b.position.set(p,m,y);const N=yS(v.kind,v.color);N.scale.setScalar(.75),b.add(N);const L=[];N.traverse(V=>{V.isMesh&&V.material&&V.material.emissiveIntensity!==void 0&&L.push(V.material)});const P=new wm(new Dh({map:Zm(),color:v.color,transparent:!0,blending:Sr,depthWrite:!1,opacity:.32}));P.scale.setScalar(.8),P.position.y=.18,b.add(P),S.add(b);const z={def:v,group:b,glow:P,mats:L,baseY:m,phase:Math.random()*6.28,scene:S};return n.push(z),z}function c(v){v.scene.remove(v.group),v.group.traverse(m=>{m.isMesh&&m.geometry.dispose()});const p=n.indexOf(v);p>=0&&n.splice(p,1)}function l(v,p,m){const y=[];for(let S=0;S<14;S++){const b=new wm(new Dh({map:Zm(),color:m,transparent:!0,blending:Sr,depthWrite:!1,opacity:1})),N=Math.random()*Math.PI*2,L=.6+Math.random()*1.4;b.position.copy(p),b.scale.setScalar(.14+Math.random()*.1),b.userData.v=new k(Math.cos(N)*(.6+Math.random()),L,Math.sin(N)*(.6+Math.random())),v.add(b),y.push(b)}s.push({sprites:y,life:0})}function d(v){const p=v.group.position.clone();p.y+=.25;const m=v.scene,y=v.def.color;c(v),l(m,p,y),MS(e.size),e.has(v.def.id)||e.add(v.def.id),i&&i(v.def,e.size),e.size>=Da&&!r&&(r=!0,t&&t())}function h(v,p){kc.filter(m=>m.street).forEach(m=>{if(e.has(m.id))return;const y=p.places.get(m.street.near);if(!y)return;const S=y.entrance.x-y.center.x,b=y.entrance.z-y.center.z,N=Math.hypot(S,b)||1,L=S/N,P=b/N,z=y.entrance.x+L*2.6-P*m.street.side*3.4,V=y.entrance.z+P*2.6+L*m.street.side*3.4,_=(p.heightAt(z,V)||0)+.78;a(m,z,_,V,v)})}function u(v,p){kc.filter(m=>m.place===v).forEach(m=>{if(e.has(m.id)||n.some(N=>N.def.id===m.id))return;const y=p.bounds,S=m.side*Math.max(1.2,y.maxX-1.9),b=y.minZ+m.depth*(y.maxZ-y.minZ);a(m,S,.78,b,p.scene)})}function f(v,p,m){o+=v;for(let y=n.length-1;y>=0;y--){const S=n[y];if(!(S.scene===m))continue;S.group.position.y=S.baseY+Math.sin(o*1.7+S.phase)*.07,S.group.rotation.y+=v*.9;const N=.55+.45*Math.sin(o*2.4+S.phase);S.glow.scale.setScalar(.72+N*.3),S.glow.material.opacity=.22+N*.22;for(const z of S.mats)z.emissiveIntensity=.34+N*.42;const L=S.group.position.x-p.x,P=S.group.position.z-p.z;L*L+P*P<1.15*1.15&&d(S)}for(let y=s.length-1;y>=0;y--){const S=s[y];S.life+=v;const b=S.life/.85;for(const N of S.sprites)N.position.addScaledVector(N.userData.v,v),N.userData.v.y-=v*2.2,N.material.opacity=Math.max(0,1-b);if(b>=1){for(const N of S.sprites)N.parent&&N.parent.remove(N),N.material.dispose();s.splice(y,1)}}}function x(v){e.clear(),(v||[]).forEach(p=>e.add(p));for(let p=n.length-1;p>=0;p--)e.has(n[p].def.id)&&c(n[p]);r=e.size>=Da}return{addStreet:h,addInterior:u,update:f,setFound:x,get found(){return e},get count(){return e.size},get items(){return kc},live:n}}function bS(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#2c5a72"),e.addColorStop(.5,"#356c85"),e.addColorStop(1,"#2a5468"),t.fillStyle=e,t.fillRect(0,0,256,256);for(let s=0;s<90;s++){const o=Math.random()*256,r=20+Math.random()*90,a=Math.random()*256;t.fillStyle=`rgba(255, 214, 160, ${.03+Math.random()*.09})`,t.fillRect(a,o,r,1.5+Math.random()*1.5)}const n=new Qe(i);return n.colorSpace=ve,n.wrapS=n.wrapT=Xe,n.repeat.set(18,18),n}function ES(){const i=new Yt,t=new Kt({color:7031342,roughness:.85}),e=new Kt({color:14272676,roughness:.8}),n=new Kt({color:15918797,roughness:.95,side:De,emissive:16767392,emissiveIntensity:.12}),s=new g(new O(2.2,.62,5.4),t);s.position.y=.2,i.add(s),[-1,1].forEach(f=>{const x=new g(new On(1.05,1.6,8,1,!1,0,Math.PI),t);x.rotation.x=-Math.PI/2,x.rotation.y=Math.PI/2,x.position.set(0,.2,f*3.4),i.add(x)});const o=new g(new O(1.9,.08,5),e);o.position.y=.52,i.add(o),[-1,1].forEach(f=>{const x=new g(new O(.1,.16,5.2),e);x.position.set(f*1.1,.6,0),i.add(x)});const r=new g(new nt(.06,.08,6.4,8),t);r.position.set(0,3.6,-.6),i.add(r);const a=new g(new nt(.045,.045,4.6,6),t);a.position.set(0,5.2,-.9),a.rotation.z=.42,a.rotation.x=-.12,i.add(a);const c=new g(new Dn,n),l=new Dn;l.setAttribute("position",new Ze([0,6,-1.1,0,1.3,-1.6,-2,2.4,-1],3)),l.setIndex([0,1,2]),l.computeVertexNormals(),c.geometry=l,i.add(c);const d=new g(new Wt(.14,10,8),new Kt({color:16769968,emissive:16757575,emissiveIntensity:1.4}));d.position.set(0,1.5,-3),i.add(d);const h=new g(new nt(.04,.04,.9,6),t);h.position.set(0,1,-3),i.add(h);const u=new Le(16763274,8,9,2);return u.position.set(0,1.6,-3),i.add(u),i}function TS({scene:i,dockX:t,groundHeight:e=0}){const n=new g(new Te(300,340),new Kt({map:bS(),roughness:.35,metalness:.25,color:10405592}));n.rotation.x=-Math.PI/2,n.position.set(t+140,e-.35,0),i.add(n);const s=new Kt({color:12428926,roughness:1}),o=new g(new O(4,1.1,60),s);o.position.set(t-2,e-.2,0),i.add(o);const r=new Kt({color:8018490,roughness:.95}),a=new g(new O(14,.25,3.2),r);a.position.set(t+5,e+.35,0),i.add(a);for(let v=0;v<4;v++)[-1,1].forEach(p=>{const m=new g(new nt(.13,.13,1.6,7),r);m.position.set(t+1.5+v*4,e+.1,p*1.5),i.add(m)});const c=ES();c.visible=!1,i.add(c);const l=new O1([new k(t+8,0,0),new k(t+26,0,6),new k(t+48,0,-18),new k(t+40,0,-52),new k(t+10,0,-46),new k(t+2,0,-8),new k(t+8,0,0)]);let d=0,h=!1;const u=42,f=new k,x=new k;return{get active(){return h},get dock(){return{x:t+5,z:0}},start(){h=!0,d=0,c.visible=!0,c.position.copy(l.getPoint(0)),c.position.y=e-.18},stop(){h=!1,c.visible=!1},update(v,p,m){if(!h)return null;d=Math.min(1,d+v/u),l.getPoint(d,f),l.getPoint(Math.min(1,d+.002),x),c.position.set(f.x,e-.18+Math.sin(performance.now()/900)*.04,f.z);const y=Math.atan2(x.x-f.x,x.z-f.z);c.rotation.y=y,c.rotation.z=Math.sin(performance.now()/1400)*.012;const S=new k(Math.sin(y),0,Math.cos(y)),b=c.position.y+.56;return p.position.set(f.x+S.x*.6,b,f.z+S.z*.6),p.rotation.y=y,m&&(m.position.set(f.x-S.x*1.1+S.z*.5,b,f.z-S.z*1.1-S.x*.5),m.rotation.y=y),d>=1?(h=!1,c.visible=!1,{done:!0}):{done:!1,progress:d}}}}await document.fonts.load("700 64px Tajawal").catch(()=>{});const nn=i=>document.getElementById(i),Y1="emyworld3d.save.v1",Ms=i=>Number(i).toLocaleString("ar-EG",{useGrouping:!1}),fe={coins:0,love:0,stopsDone:0,visited:[],found:[],inside:null,introSeen:!1};let ya=!1;const Ir=nn("game"),rs=new Hy({canvas:Ir,antialias:!0,powerPreference:"high-performance"});rs.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));rs.setSize(window.innerWidth,window.innerHeight);rs.outputColorSpace=ve;rs.toneMapping=o1;rs.toneMappingExposure=1.12;rs.shadowMap.enabled=!0;rs.shadowMap.type=i1;const ei=new ti(58,window.innerWidth/window.innerHeight,.1,500),tn=new As;tn.background=new se(16238224);tn.fog=new Vi(16238224,110,420);const Aa=new k(-.62,.3,-.72).normalize(),$1=new g(new Wt(320,32,20),new is({side:ni,depthWrite:!1,uniforms:{top:{value:new se(3878758)},mid:{value:new se(13197662)},low:{value:new se(16758906)},bot:{value:new se(16769200)},sunDir:{value:Aa}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      }`}));tn.add($1);const jc=new g(new xi(7,32),new _e({color:16774351,transparent:!0,opacity:.95,fog:!1,depthWrite:!1})),Qc=new g(new xi(15,32),new _e({color:16756838,transparent:!0,opacity:.16,fog:!1,depthWrite:!1,blending:Sr}));jc.renderOrder=-2;Qc.renderOrder=-3;tn.add(Qc);tn.add(jc);const AS=new Rs(16769725,11044703,1.75);tn.add(AS);const qn=new Ba(16761466,2.4);qn.position.copy(Aa).multiplyScalar(90);qn.castShadow=!0;qn.shadow.mapSize.set(1024,1024);qn.shadow.camera.left=-42;qn.shadow.camera.right=42;qn.shadow.camera.top=42;qn.shadow.camera.bottom=-42;qn.shadow.camera.near=1;qn.shadow.camera.far=220;qn.shadow.bias=-8e-4;qn.shadow.normalBias=.04;tn.add(qn);tn.add(qn.target);const Z1=new Ba(10467040,.5);Z1.position.set(30,18,40);tn.add(Z1);const K1=new Ba(16760970,.95);K1.position.set(34,26,88);tn.add(K1);const Nh=new Yt,RS=new _e({color:8215122,fog:!0}),Km=new _e({color:6702399,fog:!0});for(let i=0;i<120;i++){const t=i/120*Math.PI*2+.11;if(Math.abs(Math.sin(t))<.2)continue;const e=260+i*29%9*18,n=8+i*37%22,s=9+i*13%16,o=new g(new O(s,n,s),i%3===0?Km:RS);if(o.position.set(Math.cos(t)*e,n/2-1.5,Math.sin(t)*e),o.rotation.y=-t,Nh.add(o),i%7===0){const r=new g(new nt(.9,1.5,n+14,8),Km);r.position.set(Math.cos(t)*e+6,(n+14)/2-1.5,Math.sin(t)*e),Nh.add(r)}}tn.add(Nh);const cn=JM(tn),zo=SS({onPick:(i,t)=>{fe.found.push(i.id),ao(),vi(),Ts(`وجدت ${i.name} — ${Ms(t)} من ${Ms(Da)}`,3e3)},onAllFound:()=>{fe.unlockedRide=!0,vi(),Ts("لقيت التلاتة عشر كلهم! الفلوكة بقت مستنياك عند المرسى",5200)}});function au(i,{cast:t=!0}={}){i.traverse(e=>{if(!e.isMesh||e.name==="ground")return;(Array.isArray(e.material)?e.material:[e.material]).some(s=>s&&s.isMeshStandardMaterial)&&(e.castShadow=t,e.receiveShadow=!0)})}au(tn);await Promise.race([cn.ready,new Promise(i=>setTimeout(i,5e3))]);zo.addStreet(tn,cn);let Fh=-1/0;cn.places.forEach(i=>{Fh=Math.max(Fh,i.center.x)});const Ua=TS({scene:tn,dockX:Fh+18}),zt=q1({height:1.49,girl:!1,skin:15318679,hair:4861984,top:8366296,lower:4082795,shoe:6243376}),me=q1({height:1.42,girl:!0,skin:15977124,hair:5978662,top:15312814,lower:15312814,shoe:8014386,bag:9133628,hairLength:.15});tn.add(zt.root);tn.add(me.root);au(zt.root);au(me.root);const tl=Math.PI/2,Qi=new k(-20,.06,0);zt.root.position.copy(Qi);zt.root.rotation.y=tl;me.root.position.set(Qi.x+1.2,.12,Qi.z+1.6);const Uo=new Yt,ll=new g(new Ln(1.6,.1,8,30),new _e({color:16767370,transparent:!0,opacity:.95}));ll.rotation.x=-Math.PI/2;ll.position.y=.16;const cu=new g(new nt(.8,.8,8,14,1,!0),new _e({color:16767370,transparent:!0,opacity:.14,side:De,depthWrite:!1}));cu.position.y=4;Uo.add(ll,cu);tn.add(Uo);const be={yaw:tl+Math.PI,pitch:.33,dist:10.5},pn=new k(Qi.x,1.2,Qi.z);let J1=-10,yr="third";const Fi=new URLSearchParams(location.search);if(Fi.has("px")){const i=parseFloat(Fi.get("px")),t=parseFloat(Fi.get("pz")),e=cn.heightAt(i,t);zt.root.position.set(i,e,t),me.root.position.set(i+1.3,e,t+1.7),be.yaw=parseFloat(Fi.get("yaw")||"0"),be.pitch=parseFloat(Fi.get("pitch")||"0.33"),be.dist=parseFloat(Fi.get("dist")||"10.5"),pn.set(i,1.2,t),Fi.has("pyaw")&&(zt.root.rotation.y=parseFloat(Fi.get("pyaw")))}const Jm=Fi.has("pyaw")?parseFloat(Fi.get("pyaw")):null;function Gd(i){for(const t of cn.colliders)if(i.x>t.minX-.4&&i.x<t.maxX+.4&&i.z>t.minZ-.4&&i.z<t.maxZ+.4)return!0;return!1}const Rc={x:-14.45,z:-28.2},CS={living:{pos:[.2,1.55,1.9],target:[0,1.05,-6.2]},living_back:{pos:[5,1.55,-2.4],target:[-2,1.1,-6.6]},bedroom:{pos:[1.6,1.5,-10.7],target:[-5.2,1,-11.3]},bedroom_back:{pos:[-6.6,1.6,-12.6],target:[1.2,1.1,-9.8]},kitchen:{pos:[1.9,1.55,-7.9],target:[7.4,.95,-10.9]},kitchen_back:{pos:[6.2,1.55,-13.3],target:[2.2,1,-8.2]},bathroom:{pos:[-.9,1.6,-7.2],target:[-1.4,1.05,-9.6]},bathroom_in:{pos:[.3,1.6,-9.4],target:[-2.3,1.05,-7.4]},hall:{pos:[-3.6,1.6,6.5],target:[-7.4,1.35,4.7]},hall_back:{pos:[-5,1.6,4.2],target:[-3.3,1.5,7.9]},stairs:{pos:[1.2,1.7,-1],target:[6.8,3,-6]},emy_room:{pos:[6.9,5.5,-7.7],target:[6.2,5,-13.3]},emy_room_back:{pos:[4.5,5.5,-9],target:[1.4,5,-13.6]},emy_room_ward:{pos:[7.4,5.5,-11.2],target:[1.2,5,-7.4]},terrace:{pos:[0,5.4,-7.6],target:[-6,5,-11]},terrace_back:{pos:[-7.4,6.4,-7.7],target:[-2.8,5.1,-13.2]}};window.__views=Object.fromEntries(Object.entries(CS).map(([i,t])=>[i,{pos:[t.pos[0]+Rc.x,t.pos[1],t.pos[2]+Rc.z],target:[t.target[0]+Rc.x,t.target[1],t.target[2]+Rc.z]}]));window.__setView=i=>{const t=window.__views[i];return t?(window.__freeCam=t,i):"no view named "+i+"; have "+Object.keys(window.__views).join(",")};window.__clearView=()=>(window.__freeCam=null,"follow");function PS(i){if(window.__freeCam){const r=window.__freeCam;ei.position.set(r.pos[0],r.pos[1],r.pos[2]),ei.lookAt(r.target[0],r.target[1],r.target[2]),zt.root.visible=!1,me.root.visible=!1;return}if(yr==="first"){const r=zt.root.position.clone();r.y+=1.62;const a=new k(Math.sin(zt.root.rotation.y),0,Math.cos(zt.root.rotation.y));r.addScaledVector(a,.14),ei.position.copy(r);const c=new k(-Math.sin(be.yaw)*Math.cos(be.pitch),-Math.sin(be.pitch),-Math.cos(be.yaw)*Math.cos(be.pitch));ei.lookAt(r.clone().add(c)),zt.root.visible=!1;return}zt.root.visible=!0;const t=(cn.interiors||[]).find(r=>pn.x>r.minX&&pn.x<r.maxX&&pn.z>r.minZ&&pn.z<r.maxZ),e=t?Math.min(be.dist,4.4):be.dist,n=new k(Math.sin(be.yaw)*Math.cos(be.pitch),Math.sin(be.pitch),Math.cos(be.yaw)*Math.cos(be.pitch)).multiplyScalar(e);let s=pn.clone().add(n);if(Fo==="street"){const r=n.clone().normalize();let a=null;for(let c=.22;c<=1.0001;c+=.04){const l=pn.clone().add(r.clone().multiplyScalar(e*c));if(Gd(l))break;a=l}a?s=a:(s=pn.clone().add(r.clone().multiplyScalar(e*.22)),s.y=pn.y+.9)}if(s.y=Math.max(s.y,1),t&&(s.x=ys.clamp(s.x,t.minX+.45,t.maxX-.45),s.z=ys.clamp(s.z,t.minZ+.45,t.maxZ-.45),s.y=Math.min(s.y,t.ceilY-.3)),Fo==="interior"&&Hi){const r=Hi.bounds,a=ys.clamp(s.x,r.minX+.4,r.maxX-.4),c=ys.clamp(s.z,r.minZ+.4,r.maxZ-.4),l=Math.hypot(s.x-a,s.z-c);s.x=a,s.z=c,s.y=Math.min(s.y+l*.45,3.9)}if(Gd(s)){const r=s.clone().sub(pn),a=r.length();if(a>.001){r.divideScalar(a);for(let c=a;c>.5;c-=.15){const l=pn.clone().add(r.clone().multiplyScalar(c));if(!Gd(l)){s=l;break}}}}const o=1-Math.pow(.0015,i);ei.position.lerp(s,o),ei.lookAt(pn)}const bs={x:0,y:0,active:!1},Oi=new Set,Mr=nn("joyBase"),IS=nn("joyKnob");let el=null,Oh={x:0,y:0};const va=46;function j1(i,t){IS.style.transform=`translate(${i}px, ${t}px)`}Mr.addEventListener("pointerdown",i=>{el=i.pointerId;const t=Mr.getBoundingClientRect();Oh={x:t.left+t.width/2,y:t.top+t.height/2},Mr.setPointerCapture(i.pointerId),tg(i),i.preventDefault()});Mr.addEventListener("pointermove",i=>{i.pointerId===el&&tg(i)});function Q1(i){i.pointerId===el&&(el=null,bs.x=0,bs.y=0,bs.active=!1,j1(0,0))}Mr.addEventListener("pointerup",Q1);Mr.addEventListener("pointercancel",Q1);function tg(i){let t=i.clientX-Oh.x,e=i.clientY-Oh.y;const n=Math.hypot(t,e);n>va&&(t=t/n*va,e=e/n*va),j1(t,e),bs.x=t/va,bs.y=-e/va,bs.active=!0}let Na=null,Hc={x:0,y:0};Ir.addEventListener("pointerdown",i=>{Na=i.pointerId,Hc={x:i.clientX,y:i.clientY},Ir.setPointerCapture(i.pointerId)});Ir.addEventListener("pointermove",i=>{if(i.pointerId!==Na)return;const t=i.clientX-Hc.x,e=i.clientY-Hc.y;Hc={x:i.clientX,y:i.clientY},be.yaw-=t*.006,be.pitch=ys.clamp(be.pitch+e*.004,.08,1),J1=performance.now()/1e3});Ir.addEventListener("pointerup",i=>{i.pointerId===Na&&(Na=null)});Ir.addEventListener("pointercancel",()=>{Na=null});window.addEventListener("keydown",i=>Oi.add(i.key.toLowerCase()));window.addEventListener("keyup",i=>Oi.delete(i.key.toLowerCase()));function LS(i,t,e){for(const n of e){const s=n.minX-t,o=n.maxX+t,r=n.minZ-t,a=n.maxZ+t;if(i.x>s&&i.x<o&&i.z>r&&i.z<a){const c=i.x-s,l=o-i.x,d=i.z-r,h=a-i.z,u=Math.min(c,l,d,h);u===c?i.x=s:u===l?i.x=o:u===d?i.z=r:i.z=a}}}let jm=null;function Ts(i,t=3600){const e=nn("toast");e.textContent=i,e.classList.remove("hidden"),clearTimeout(jm),jm=setTimeout(()=>e.classList.add("hidden"),t)}function ao(){nn("coins").textContent=Ms(fe.coins),nn("stops").textContent=`محطة ${Ms(fe.stopsDone)} / ١٣`;const i=fe.love>=15?3:fe.love>=10?2:fe.love>=5?1:0;nn("love").textContent=`القرب: ${ji.loveTiers[i]}`,nn("found").textContent=`${Ms(fe.found.length)} / ${Ms(Da)}`}function so(i,t){const e=nn("actionBtn");if(!i){e.classList.add("hidden"),e.onclick=null;return}e.textContent=i,e.classList.remove("hidden"),e.onclick=t}function vi(){if(ya)try{localStorage.setItem(Y1,JSON.stringify({v:1,coins:fe.coins,love:fe.love,stopsDone:fe.stopsDone,visited:fe.visited,found:fe.found,x:zt.root.position.x,z:zt.root.position.z,inside:fe.inside,cam:yr,introSeen:fe.introSeen,savedAt:Date.now()}))}catch{}}function DS(){try{const i=localStorage.getItem(Y1);if(!i)return null;const t=JSON.parse(i);return!t||t.v!==1?null:t}catch{return null}}function US(i){fe.coins=i.coins||0,fe.love=i.love||0,fe.stopsDone=i.stopsDone||0,fe.visited=Array.isArray(i.visited)?i.visited.slice():[],fe.found=Array.isArray(i.found)?i.found.slice():[],zo.setFound(fe.found),fe.introSeen=!!i.introSeen,i.cam&&ng(i.cam,!0),typeof i.x=="number"&&typeof i.z=="number"&&(zt.root.position.set(i.x,cn.heightAt(i.x,i.z),i.z),me.root.position.set(i.x+1.2,cn.heightAt(i.x+1.2,i.z+1.4),i.z+1.4),pn.set(i.x,1.2,i.z)),ao(),i.inside&&ou(i.inside)&&du(i.inside,!0)}function NS(){fe.coins=0,fe.love=0,fe.stopsDone=0,fe.visited=[],fe.found=[],zo.setFound([]),zt.root.position.copy(Qi),me.root.position.set(Qi.x+1.2,.12,Qi.z+1.6),pn.set(Qi.x,1.2,Qi.z),zt.root.rotation.y=tl,be.yaw=tl+Math.PI,ao()}function Qm({title:i,lines:t=[],buttons:e=[]}){nn("ovTitle").textContent=i;const n=nn("ovLines");n.innerHTML="",t.forEach(o=>{const r=document.createElement("p");r.className="line",r.textContent=o,n.appendChild(r)});const s=nn("ovButtons");s.innerHTML="",e.forEach(o=>{const r=document.createElement("button");r.className=o.cls||"primary",r.textContent=o.label,r.onclick=o.onClick,s.appendChild(r)}),nn("overlay").classList.remove("hidden")}function Cc(){nn("overlay").classList.add("hidden")}function FS(){const i=nn("placesList");i.innerHTML="";let t=null,e=null;if(fe.inside)t=fe.inside,e="in";else{let s=1/0;io.forEach(o=>{const r=cn.places.get(o.id);if(!r)return;const a=Math.hypot(r.entrance.x-zt.root.position.x,r.entrance.z-zt.root.position.z);a<s&&(s=a,t=o.id)}),e=s<3?"in":"near"}let n=null;if(io.forEach(s=>{const o=s.id===t,r=document.createElement("button");r.className="place-item"+(fe.visited.includes(s.id)?" done":"")+(o?e==="in"?" here":" near":""),o&&(n=r);const a=document.createElement("span");if(a.textContent=s.name,o){const l=document.createElement("span");l.className="hereTag",l.textContent=e==="in"?"إنت هنا":"أقرب مكان ليك",a.appendChild(l)}const c=document.createElement("span");c.className="num",c.textContent=s.tour?Ms(s.tour):"•",r.appendChild(a),r.appendChild(c),r.onclick=()=>{nn("placesPanel").classList.add("hidden"),fe.inside&&dl(!0);const l=cn.places.get(s.id);zt.root.position.set(l.entrance.x,cn.heightAt(l.entrance.x,l.entrance.z),l.entrance.z),me.root.position.set(l.entrance.x+1.5,.12,l.entrance.z+1.6),pn.set(l.entrance.x,1.2,l.entrance.z),lu(l,l.entrance.x,l.entrance.z),Ts(s.blurb,5200),vi()},i.appendChild(r)}),n){const s=i.getBoundingClientRect(),o=n.getBoundingClientRect();(o.top<s.top||o.bottom>s.bottom)&&(i.scrollTop+=o.top-s.top-i.clientHeight/2+o.height/2)}}nn("placesBtn").onclick=()=>{nn("placesPanel").classList.remove("hidden"),FS()};nn("closePlaces").onclick=()=>nn("placesPanel").classList.add("hidden");const Wd=new Map;let Hi=null,Fo="street";function lu(i,t,e){const n=i.center.x-t,s=i.center.z-e;!n&&!s||(zt.root.rotation.y=Math.atan2(n,s),be.yaw=Math.atan2(-n,-s))}function du(i,t=!1){const e=ou(i);if(!e)return;if(!Wd.has(i)){const s=wS(e);zo.addInterior(i,s),Wd.set(i,s)}const n=Wd.get(i);Hi=n,Fo="interior",fe.inside=i,tn.remove(zt.root),tn.remove(me.root),tn.remove(Uo),n.scene.add(zt.root),n.scene.add(me.root),zt.root.position.set(0,0,1.6),zt.root.rotation.y=Math.PI,me.root.position.set(1.7,0,2.7),pn.set(0,1.6,1.6),be.dist=n.camDist||11,be.yaw=0,be.pitch=.33,nn("exitBtn").classList.remove("hidden"),so(null),t||Ts(e.blurb,4200),vi()}function dl(i=!1){const t=fe.inside;if(!t)return;const e=cn.places.get(t);Hi.scene.remove(zt.root),Hi.scene.remove(me.root),tn.add(zt.root),tn.add(me.root),tn.add(Uo),zt.root.position.set(e.entrance.x,cn.heightAt(e.entrance.x,e.entrance.z),e.entrance.z+2.2),me.root.position.set(e.entrance.x+1.5,.12,e.entrance.z+2.4),pn.set(e.entrance.x,1.2,e.entrance.z),lu(e,e.entrance.x,e.entrance.z+2.2),be.dist=11,Fo="street",fe.inside=null,Hi=null,nn("exitBtn").classList.add("hidden"),so(null),i||vi()}nn("exitBtn").onclick=()=>dl(!1);function eg(){Ua.active||(Fo==="interior"&&dl(!0),Ua.start(),be.yaw=-Math.PI/2,be.pitch=.26,be.dist=9.5,Ts("الفلوكة بقت ليك — اتفرج على البلد من المية",4600))}function OS(){const i=cn.places.get("nile");i&&(zt.root.position.set(i.entrance.x,cn.heightAt(i.entrance.x,i.entrance.z),i.entrance.z+2.2),me.root.position.set(i.entrance.x+1.5,.12,i.entrance.z+2.4),pn.set(i.entrance.x,1.2,i.entrance.z),lu(i,i.entrance.x,i.entrance.z+2.2),be.dist=11,Ts("وصلنا المرسى تاني",3600),vi())}function ng(i,t){yr=i==="first"?"first":"third",zt.root.visible=yr==="third",nn("camBtn").textContent=yr==="third"?"أول شخص":"خلف الشخص",t||vi()}nn("camBtn").onclick=()=>ng(yr==="third"?"first":"third",!1);function BS(){return IM.find(i=>!fe.visited.includes(i.id))||null}function zS(i){if(fe.visited.includes(i.id))return;fe.visited.push(i.id),fe.stopsDone=fe.visited.length,fe.coins+=5,ao();const t=13-fe.stopsDone;Ts(`محطة ${Ms(i.tour)}: ${i.name} — ٥ عملات${t>0?` · فاضل ${Ms(t)}`:" · خلصت الجولة!"}`,4200),vi()}const Qs=new k;let t1=0,Pc=0,Xd=0;function ig(){let i=bs.x,t=bs.y,e=Math.hypot(i,t);return e<.12&&(i=(Oi.has("d")||Oi.has("arrowright")?1:0)-(Oi.has("a")||Oi.has("arrowleft")?1:0),t=(Oi.has("w")||Oi.has("arrowup")?1:0)-(Oi.has("s")||Oi.has("arrowdown")?1:0),e=Math.hypot(i,t)),{ix:i,iy:t,mag:e}}function Ra(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}function Vc(i,t,e,n,s,o){i.root.position.x+=t.x*e*n,i.root.position.z+=t.z*e*n,LS(i.root.position,.34,s),i.root.position.y=o(i.root.position.x,i.root.position.z);const r=Math.atan2(t.x,t.z);i.root.rotation.y=Ra(i.root.rotation.y,r,Math.min(1,n*12))}function kS(i){const{ix:t,iy:e,mag:n}=ig(),s=n>.12;let o=!1;if(s){const l=t/n,d=e/n,h=new k(-Math.sin(be.yaw),0,-Math.cos(be.yaw)),u=new k(Math.cos(be.yaw),0,-Math.sin(be.yaw));Qs.copy(h).multiplyScalar(d).add(u.clone().multiplyScalar(l)).normalize(),o=n>.86||Oi.has("shift");const f=o?5.2:2.3;Vc(zt,Qs,f,i,cn.colliders,cn.heightAt),zt.play(o?"run":"walk"),zt.mixer.timeScale=ys.clamp(f/(o?3.23:1.6),.7,1.9),Xd+=f*i,performance.now()/1e3-J1>1.1&&(be.yaw=Ra(be.yaw,zt.root.rotation.y+Math.PI,Math.min(1,i*1.4)));const x=new k(-Qs.x,0,-Qs.z).multiplyScalar(.35),v=new k(Qs.z,0,-Qs.x).multiplyScalar(.5),p=zt.root.position.clone().add(x).add(v),m=p.clone().sub(me.root.position);m.y=0;const y=m.length();if(y>14)me.root.position.set(p.x,zt.root.position.y,p.z),me.play("idle");else if(y>.35){const S=m.normalize(),b=Math.min(f*1.15,6.2);Vc(me,S,b,i,cn.colliders,cn.heightAt),me.play(o?"run":"walk"),me.mixer.timeScale=me.current==="run"?1.05:.95+Math.min(n,1)*.35}else me.play("idle"),me.root.rotation.y=Ra(me.root.rotation.y,zt.root.rotation.y,Math.min(1,i*4));Pc+=i,Pc>17&&(Pc=0,Ts(ji.emyLines[t1%ji.emyLines.length],4200),t1+=1)}else{zt.play("idle");const l=new k(Math.sin(zt.root.rotation.y),0,Math.cos(zt.root.rotation.y)),d=zt.root.position.clone().add(l.clone().multiplyScalar(-.35)).add(new k(l.z,0,-l.x).multiplyScalar(.5)),h=d.clone().sub(me.root.position);h.y=0;const u=h.length();if(u>8)me.root.position.set(d.x,zt.root.position.y,d.z),me.root.rotation.y=zt.root.rotation.y,me.play("idle");else if(u>.26){const f=h.normalize();Vc(me,f,1.9,i,cn.colliders,cn.heightAt),me.play("walk"),me.mixer.timeScale=1.15}else me.play("idle"),me.root.rotation.y=Ra(me.root.rotation.y,zt.root.rotation.y,Math.min(1,i*4));Pc=0}pn.lerp(new k(zt.root.position.x,zt.root.position.y+1.25,zt.root.position.z),Math.min(1,i*8));const r=BS();if(r){const l=cn.places.get(r.id);Uo.position.set(l.entrance.x,.12,l.entrance.z);const d=1+Math.sin(Xd*1.6)*.06;ll.scale.setScalar(d),cu.material.opacity=.1+Math.sin(Xd*1.6)*.03,Uo.visible=!0}else Uo.visible=!1;let a=null,c=1e9;for(const l of io){const d=cn.places.get(l.id),h=Math.hypot(d.entrance.x-zt.root.position.x,d.entrance.z-zt.root.position.z);h<12&&h<c&&(c=h,a={place:l,spot:d})}a?(c<9&&zS(a.place),a.place.id==="villa"?so(null):so(a.place.enterLabel,()=>du(a.place.id))):so(null),zo.update(i,zt.root.position,tn),cn.update(i)}function HS(i){const{ix:t,iy:e,mag:n}=ig();if(n>.12){const c=t/n,l=e/n,d=new k(-Math.sin(be.yaw),0,-Math.cos(be.yaw)),h=new k(Math.cos(be.yaw),0,-Math.sin(be.yaw));Qs.copy(d).multiplyScalar(l).add(h.clone().multiplyScalar(c)).normalize();const u=2.4,f=zt.root.position.clone();Vc(zt,Qs,u,i,[],()=>0);const x=Hi.bounds;zt.root.position.x=ys.clamp(zt.root.position.x,x.minX,x.maxX),zt.root.position.z=ys.clamp(zt.root.position.z,x.minZ,x.maxZ-1.6),zt.play("walk"),zt.mixer.timeScale=ys.clamp(u/1.6,.7,1.9);const v=f.clone().sub(me.root.position);if(v.y=0,v.length()>.5){const p=v.normalize();me.root.position.addScaledVector(p,Math.min(u*1.1,4)*i),me.root.rotation.y=Ra(me.root.rotation.y,Math.atan2(p.x,p.z),Math.min(1,i*10)),me.play("walk")}else me.play("idle")}else zt.play("idle"),me.play("idle");pn.lerp(new k(zt.root.position.x,zt.root.position.y+1.15,zt.root.position.z),Math.min(1,i*8));const o=Hi.hotspot,r=Math.hypot(zt.root.position.x-o.x,zt.root.position.z-o.z),a=ou(fe.inside);r<o.r+.8?fe.inside==="nile"&&fe.found.length>=Da?so("اركب الفلوكة",()=>eg()):so(a.hotspotLabel,()=>{fe.coins+=2,fe.love+=1,ao(),Ts(`${a.hotspotLabel} — +٢ عملة`,3200),vi()}):so(ji.exit,()=>dl(!1)),zo.update(i,zt.root.position,Hi.scene),Hi.update(i)}const VS=new _M;let e1=!1;function sg(){const i=Math.min(VS.getDelta(),.05);if(Ua.active){const e=Ua.update(i,zt.root,me.root);pn.lerp(new k(zt.root.position.x,zt.root.position.y+1.15,zt.root.position.z),Math.min(1,i*8)),zt.play("idle"),me.play("idle"),e&&e.done&&OS()}else Fo==="street"?kS(i):HS(i);Jm!==null&&(zt.root.rotation.y=Jm),PS(i),zt.mixer.update(i),me.mixer.update(i);const t=zt.root.position;qn.position.copy(t).addScaledVector(Aa,90),qn.target.position.copy(t),qn.target.updateMatrixWorld(),$1.position.copy(ei.position),Qc.position.copy(ei.position).addScaledVector(Aa,300),jc.position.copy(ei.position).addScaledVector(Aa,300),Qc.lookAt(ei.position),jc.lookAt(ei.position),rs.render(Fo==="street"?tn:Hi.scene,ei),e1||(e1=!0,nn("loading").classList.add("hidden"),GS()),requestAnimationFrame(sg)}function GS(){if(Fi.has("px")){Cc(),fe.introSeen=!0,ya=!0,ao();return}const i=DS();i&&i.introSeen?Qm({title:ji.resume,lines:[],buttons:[{label:ji.resumeYes,cls:"primary",onClick:()=>{Cc(),ya=!0,US(i)}},{label:ji.resumeNo,cls:"ghost",onClick:()=>{Cc(),NS(),fe.introSeen=!0,ya=!0,vi()}}]}):Qm({title:ji.title,lines:ji.intro,buttons:[{label:ji.start,cls:"primary",onClick:()=>{Cc(),fe.introSeen=!0,ya=!0,vi()}}]}),ao()}window.__dbg={player:zt,emy:me,cam:be,camera:ei,scene:tn,renderer:rs,input:bs,enterPlace:du,collectibles:zo,ride:Ua,startRide:eg,state:fe,exitPlace:typeof exitPlace=="function"?exitPlace:null};window.addEventListener("resize",()=>{ei.aspect=window.innerWidth/window.innerHeight,ei.updateProjectionMatrix(),rs.setSize(window.innerWidth,window.innerHeight)});document.addEventListener("visibilitychange",()=>{document.hidden&&vi()});window.addEventListener("pagehide",vi);ao();sg();
