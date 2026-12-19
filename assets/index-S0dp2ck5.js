(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const bh="169",ag=0,hp=1,cg=2,zm=1,km=2,ds=3,Ks=0,Qn=1,ze=2,qs=0,rr=1,hr=2,up=3,fp=4,lg=5,xo=100,dg=101,hg=102,ug=103,fg=104,pg=200,mg=201,gg=202,_g=203,Ld=204,Dd=205,vg=206,xg=207,wg=208,yg=209,Mg=210,Sg=211,bg=212,Eg=213,Tg=214,Ud=0,Nd=1,Fd=2,ur=3,Od=4,Bd=5,zd=6,kd=7,Hm=0,Ag=1,Rg=2,Ys=0,Cg=1,Pg=2,Ig=3,Vm=4,Lg=5,Dg=6,Ug=7,Gm=300,fr=301,pr=302,Hd=303,Vd=304,Vc=306,Ve=1e3,kn=1001,Gd=1002,xi=1003,Ng=1004,Ba=1005,Ii=1006,Vl=1007,yo=1008,_s=1009,Wm=1010,Xm=1011,ga=1012,Eh=1013,So=1014,hs=1015,wr=1016,Th=1017,Ah=1018,mr=1020,qm=35902,Ym=1021,$m=1022,Di=1023,Zm=1024,Km=1025,ar=1026,gr=1027,Jm=1028,Rh=1029,jm=1030,Ch=1031,Ph=1033,_c=33776,vc=33777,xc=33778,wc=33779,Wd=35840,Xd=35841,qd=35842,Yd=35843,$d=36196,Zd=37492,Kd=37496,Jd=37808,jd=37809,Qd=37810,th=37811,eh=37812,nh=37813,ih=37814,sh=37815,oh=37816,rh=37817,ah=37818,ch=37819,lh=37820,dh=37821,yc=36492,hh=36494,uh=36495,Qm=36283,fh=36284,ph=36285,mh=36286,Fg=2200,Og=2201,Bg=2202,Cc=2300,gh=2301,Gl=2302,ir=2400,sr=2401,Pc=2402,Ih=2500,zg=2501,kg=3200,Hg=3201,t1=0,Vg=1,Xs="",we="srgb",Qs="srgb-linear",Lh="display-p3",Gc="display-p3-linear",Ic="linear",on="srgb",Lc="rec709",Dc="p3",zo=7680,pp=519,Gg=512,Wg=513,Xg=514,e1=515,qg=516,Yg=517,$g=518,Zg=519,_h=35044,mp="300 es",us=2e3,Uc=2001;class Eo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let gp=1234567;const la=Math.PI/180,_r=180/Math.PI;function qi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[e&63|128]+On[e>>8&255]+"-"+On[e>>16&255]+On[e>>24&255]+On[n&255]+On[n>>8&255]+On[n>>16&255]+On[n>>24&255]).toLowerCase()}function Cn(i,t,e){return Math.max(t,Math.min(e,i))}function Dh(i,t){return(i%t+t)%t}function Kg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Jg(i,t,e){return i!==t?(e-i)/(t-i):0}function da(i,t,e){return(1-e)*i+e*t}function jg(i,t,e,n){return da(i,t,1-Math.exp(-e*n))}function Qg(i,t=1){return t-Math.abs(Dh(i,t*2)-t)}function t2(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function e2(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function n2(i,t){return i+Math.floor(Math.random()*(t-i+1))}function i2(i,t){return i+Math.random()*(t-i)}function s2(i){return i*(.5-Math.random())}function o2(i){i!==void 0&&(gp=i);let t=gp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function r2(i){return i*la}function a2(i){return i*_r}function c2(i){return(i&i-1)===0&&i!==0}function l2(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function d2(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function h2(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),d=r((t+n)/2),h=o((t-n)/2),u=r((t-n)/2),f=o((n-t)/2),v=r((n-t)/2);switch(s){case"XYX":i.set(a*d,c*h,c*u,a*l);break;case"YZY":i.set(c*u,a*d,c*h,a*l);break;case"ZXZ":i.set(c*h,c*u,a*d,a*l);break;case"XZX":i.set(a*d,c*v,c*f,a*l);break;case"YXY":i.set(c*f,a*d,c*v,a*l);break;case"ZYZ":i.set(c*v,c*f,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Li(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function We(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const fs={DEG2RAD:la,RAD2DEG:_r,generateUUID:qi,clamp:Cn,euclideanModulo:Dh,mapLinear:Kg,inverseLerp:Jg,lerp:da,damp:jg,pingpong:Qg,smoothstep:t2,smootherstep:e2,randInt:n2,randFloat:i2,randFloatSpread:s2,seededRandom:o2,degToRad:r2,radToDeg:a2,isPowerOfTwo:c2,ceilPowerOfTwo:l2,floorPowerOfTwo:d2,setQuaternionFromProperEuler:h2,normalize:We,denormalize:Li};class Ht{constructor(t=0,e=0){Ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Cn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xe{constructor(t,e,n,s,o,r,a,c,l){xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],f=n[5],v=n[8],w=s[0],p=s[3],m=s[6],M=s[1],S=s[4],T=s[7],N=s[2],D=s[5],P=s[8];return o[0]=r*w+a*M+c*N,o[3]=r*p+a*S+c*D,o[6]=r*m+a*T+c*P,o[1]=l*w+d*M+h*N,o[4]=l*p+d*S+h*D,o[7]=l*m+d*T+h*P,o[2]=u*w+f*M+v*N,o[5]=u*p+f*S+v*D,o[8]=u*m+f*T+v*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*r*d-e*a*l-n*o*d+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=d*r-a*l,u=a*c-d*o,f=l*o-r*c,v=e*h+n*u+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/v;return t[0]=h*w,t[1]=(s*l-d*n)*w,t[2]=(a*n-s*r)*w,t[3]=u*w,t[4]=(d*e-s*c)*w,t[5]=(s*o-a*e)*w,t[6]=f*w,t[7]=(n*c-l*e)*w,t[8]=(r*e-n*o)*w,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Wl.makeScale(t,e)),this}rotate(t){return this.premultiply(Wl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Wl=new xe;function n1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function _a(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function u2(){const i=_a("canvas");return i.style.display="block",i}const _p={};function Mc(i){i in _p||(_p[i]=!0,console.warn(i))}function f2(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function p2(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function m2(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const vp=new xe().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),xp=new xe().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Zr={[Qs]:{transfer:Ic,primaries:Lc,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[we]:{transfer:on,primaries:Lc,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Gc]:{transfer:Ic,primaries:Dc,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(xp),fromReference:i=>i.applyMatrix3(vp)},[Lh]:{transfer:on,primaries:Dc,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(xp),fromReference:i=>i.applyMatrix3(vp).convertLinearToSRGB()}},g2=new Set([Qs,Gc]),He={enabled:!0,_workingColorSpace:Qs,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!g2.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Zr[t].toReference,s=Zr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Zr[i].primaries},getTransfer:function(i){return i===Xs?Ic:Zr[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(Zr[t].luminanceCoefficients)}};function cr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Xl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ko;class _2{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ko===void 0&&(ko=_a("canvas")),ko.width=t.width,ko.height=t.height;const n=ko.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ko}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=_a("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=cr(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(cr(e[n]/255)*255):e[n]=cr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let v2=0;class i1{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:v2++}),this.uuid=qi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(ql(s[r].image)):o.push(ql(s[r]))}else o=ql(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_2.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let x2=0;class Vn extends Eo{constructor(t=Vn.DEFAULT_IMAGE,e=Vn.DEFAULT_MAPPING,n=kn,s=kn,o=Ii,r=yo,a=Di,c=_s,l=Vn.DEFAULT_ANISOTROPY,d=Xs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x2++}),this.uuid=qi(),this.name="",this.source=new i1(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Gm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ve:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case Gd:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ve:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case Gd:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=Gm;Vn.DEFAULT_ANISOTROPY=1;class Ge{constructor(t=0,e=0,n=0,s=1){Ge.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],v=c[9],w=c[2],p=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-w)<.01&&Math.abs(v-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+w)<.1&&Math.abs(v+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(l+1)/2,T=(f+1)/2,N=(m+1)/2,D=(d+u)/4,P=(h+w)/4,z=(v+p)/4;return S>T&&S>N?S<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(S),s=D/n,o=P/n):T>N?T<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(T),n=D/s,o=z/s):N<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(N),n=P/o,s=z/o),this.set(n,s,o,e),this}let M=Math.sqrt((p-v)*(p-v)+(h-w)*(h-w)+(u-d)*(u-d));return Math.abs(M)<.001&&(M=1),this.x=(p-v)/M,this.y=(h-w)/M,this.z=(u-d)/M,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class w2 extends Eo{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ge(0,0,t,e),this.scissorTest=!1,this.viewport=new Ge(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ii,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Vn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new i1(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Js extends w2{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class s1 extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xi,this.minFilter=xi,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class y2 extends Vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=xi,this.minFilter=xi,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ms{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3];const u=o[r+0],f=o[r+1],v=o[r+2],w=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=v,t[e+3]=w;return}if(h!==w||c!==u||l!==f||d!==v){let p=1-a;const m=c*u+l*f+d*v+h*w,M=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){const N=Math.sqrt(S),D=Math.atan2(N,m*M);p=Math.sin(p*D)/N,a=Math.sin(a*D)/N}const T=a*M;if(c=c*p+u*T,l=l*p+f*T,d=d*p+v*T,h=h*p+w*T,p===1-a){const N=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=N,l*=N,d*=N,h*=N}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=o[r],u=o[r+1],f=o[r+2],v=o[r+3];return t[e]=a*v+d*h+c*f-l*u,t[e+1]=c*v+d*u+l*h-a*f,t[e+2]=l*v+d*f+a*u-c*h,t[e+3]=d*v-a*h-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),h=a(o/2),u=c(n/2),f=c(s/2),v=c(o/2);switch(r){case"XYZ":this._x=u*d*h+l*f*v,this._y=l*f*h-u*d*v,this._z=l*d*v+u*f*h,this._w=l*d*h-u*f*v;break;case"YXZ":this._x=u*d*h+l*f*v,this._y=l*f*h-u*d*v,this._z=l*d*v-u*f*h,this._w=l*d*h+u*f*v;break;case"ZXY":this._x=u*d*h-l*f*v,this._y=l*f*h+u*d*v,this._z=l*d*v+u*f*h,this._w=l*d*h-u*f*v;break;case"ZYX":this._x=u*d*h-l*f*v,this._y=l*f*h+u*d*v,this._z=l*d*v-u*f*h,this._w=l*d*h+u*f*v;break;case"YZX":this._x=u*d*h+l*f*v,this._y=l*f*h+u*d*v,this._z=l*d*v-u*f*h,this._w=l*d*h-u*f*v;break;case"XZY":this._x=u*d*h-l*f*v,this._y=l*f*h-u*d*v,this._z=l*d*v+u*f*h,this._w=l*d*h+u*f*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],d=e[6],h=e[10],u=n+a+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(d-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Cn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+r*a+s*l-o*c,this._y=s*d+r*c+o*a-n*l,this._z=o*d+r*l+n*c-s*a,this._w=r*d-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),h=Math.sin((1-e)*d)/l,u=Math.sin(e*d)/l;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=o*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,n=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(wp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(wp.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),d=2*(a*e-o*s),h=2*(o*n-r*e);return this.x=e+c*l+r*h-a*d,this.y=n+c*d+a*l-o*h,this.z=s+c*h+o*d-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yl.copy(this).projectOnVector(t),this.sub(Yl)}reflect(t){return this.sub(Yl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Cn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Yl=new k,wp=new ms;class Sa{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Si.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Si.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Si.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Si):Si.fromBufferAttribute(o,r),Si.applyMatrix4(t.matrixWorld),this.expandByPoint(Si);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),za.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),za.copy(n.boundingBox)),za.applyMatrix4(t.matrixWorld),this.union(za)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Si),Si.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Kr),ka.subVectors(this.max,Kr),Ho.subVectors(t.a,Kr),Vo.subVectors(t.b,Kr),Go.subVectors(t.c,Kr),Es.subVectors(Vo,Ho),Ts.subVectors(Go,Vo),ao.subVectors(Ho,Go);let e=[0,-Es.z,Es.y,0,-Ts.z,Ts.y,0,-ao.z,ao.y,Es.z,0,-Es.x,Ts.z,0,-Ts.x,ao.z,0,-ao.x,-Es.y,Es.x,0,-Ts.y,Ts.x,0,-ao.y,ao.x,0];return!$l(e,Ho,Vo,Go,ka)||(e=[1,0,0,0,1,0,0,0,1],!$l(e,Ho,Vo,Go,ka))?!1:(Ha.crossVectors(Es,Ts),e=[Ha.x,Ha.y,Ha.z],$l(e,Ho,Vo,Go,ka))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Si).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Si).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const es=[new k,new k,new k,new k,new k,new k,new k,new k],Si=new k,za=new Sa,Ho=new k,Vo=new k,Go=new k,Es=new k,Ts=new k,ao=new k,Kr=new k,ka=new k,Ha=new k,co=new k;function $l(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){co.fromArray(i,o);const a=s.x*Math.abs(co.x)+s.y*Math.abs(co.y)+s.z*Math.abs(co.z),c=t.dot(co),l=e.dot(co),d=n.dot(co);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const M2=new Sa,Jr=new k,Zl=new k;class Uh{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):M2.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);const e=Jr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Zl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add(Zl)),this.expandByPoint(Jr.copy(t.center).sub(Zl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ns=new k,Kl=new k,Va=new k,As=new k,Jl=new k,Ga=new k,jl=new k;class S2{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ns)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ns.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ns.copy(this.origin).addScaledVector(this.direction,e),ns.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Kl.copy(t).add(e).multiplyScalar(.5),Va.copy(e).sub(t).normalize(),As.copy(this.origin).sub(Kl);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Va),a=As.dot(this.direction),c=-As.dot(Va),l=As.lengthSq(),d=Math.abs(1-r*r);let h,u,f,v;if(d>0)if(h=r*c-a,u=r*a-c,v=o*d,h>=0)if(u>=-v)if(u<=v){const w=1/d;h*=w,u*=w,f=h*(h+r*u+2*a)+u*(r*h+u+2*c)+l}else u=o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;else u=-o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;else u<=-v?(h=Math.max(0,-(-r*o+a)),u=h>0?-o:Math.min(Math.max(-o,-c),o),f=-h*h+u*(u+2*c)+l):u<=v?(h=0,u=Math.min(Math.max(-o,-c),o),f=u*(u+2*c)+l):(h=Math.max(0,-(r*o+a)),u=h>0?o:Math.min(Math.max(-o,-c),o),f=-h*h+u*(u+2*c)+l);else u=r>0?-o:o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Kl).addScaledVector(Va,u),f}intersectSphere(t,e){ns.subVectors(t.center,this.origin);const n=ns.dot(this.direction),s=ns.dot(ns)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),d>=0?(o=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(o=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ns)!==null}intersectTriangle(t,e,n,s,o){Jl.subVectors(e,t),Ga.subVectors(n,t),jl.crossVectors(Jl,Ga);let r=this.direction.dot(jl),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;As.subVectors(this.origin,t);const c=a*this.direction.dot(Ga.crossVectors(As,Ga));if(c<0)return null;const l=a*this.direction.dot(Jl.cross(As));if(l<0||c+l>r)return null;const d=-a*As.dot(jl);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qe{constructor(t,e,n,s,o,r,a,c,l,d,h,u,f,v,w,p){qe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,d,h,u,f,v,w,p)}set(t,e,n,s,o,r,a,c,l,d,h,u,f,v,w,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=v,m[11]=w,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new qe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Wo.setFromMatrixColumn(t,0).length(),o=1/Wo.setFromMatrixColumn(t,1).length(),r=1/Wo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const u=r*d,f=r*h,v=a*d,w=a*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=f+v*l,e[5]=u-w*l,e[9]=-a*c,e[2]=w-u*l,e[6]=v+f*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*d,f=c*h,v=l*d,w=l*h;e[0]=u+w*a,e[4]=v*a-f,e[8]=r*l,e[1]=r*h,e[5]=r*d,e[9]=-a,e[2]=f*a-v,e[6]=w+u*a,e[10]=r*c}else if(t.order==="ZXY"){const u=c*d,f=c*h,v=l*d,w=l*h;e[0]=u-w*a,e[4]=-r*h,e[8]=v+f*a,e[1]=f+v*a,e[5]=r*d,e[9]=w-u*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const u=r*d,f=r*h,v=a*d,w=a*h;e[0]=c*d,e[4]=v*l-f,e[8]=u*l+w,e[1]=c*h,e[5]=w*l+u,e[9]=f*l-v,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,f=r*l,v=a*c,w=a*l;e[0]=c*d,e[4]=w-u*h,e[8]=v*h+f,e[1]=h,e[5]=r*d,e[9]=-a*d,e[2]=-l*d,e[6]=f*h+v,e[10]=u-w*h}else if(t.order==="XZY"){const u=r*c,f=r*l,v=a*c,w=a*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=u*h+w,e[5]=r*d,e[9]=f*h-v,e[2]=v*h-f,e[6]=a*d,e[10]=w*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(b2,t,E2)}lookAt(t,e,n){const s=this.elements;return ai.subVectors(t,e),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Rs.crossVectors(n,ai),Rs.lengthSq()===0&&(Math.abs(n.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Rs.crossVectors(n,ai)),Rs.normalize(),Wa.crossVectors(ai,Rs),s[0]=Rs.x,s[4]=Wa.x,s[8]=ai.x,s[1]=Rs.y,s[5]=Wa.y,s[9]=ai.y,s[2]=Rs.z,s[6]=Wa.z,s[10]=ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],f=n[13],v=n[2],w=n[6],p=n[10],m=n[14],M=n[3],S=n[7],T=n[11],N=n[15],D=s[0],P=s[4],z=s[8],V=s[12],_=s[1],x=s[5],U=s[9],I=s[13],B=s[2],Y=s[6],G=s[10],et=s[14],K=s[3],mt=s[7],Et=s[11],bt=s[15];return o[0]=r*D+a*_+c*B+l*K,o[4]=r*P+a*x+c*Y+l*mt,o[8]=r*z+a*U+c*G+l*Et,o[12]=r*V+a*I+c*et+l*bt,o[1]=d*D+h*_+u*B+f*K,o[5]=d*P+h*x+u*Y+f*mt,o[9]=d*z+h*U+u*G+f*Et,o[13]=d*V+h*I+u*et+f*bt,o[2]=v*D+w*_+p*B+m*K,o[6]=v*P+w*x+p*Y+m*mt,o[10]=v*z+w*U+p*G+m*Et,o[14]=v*V+w*I+p*et+m*bt,o[3]=M*D+S*_+T*B+N*K,o[7]=M*P+S*x+T*Y+N*mt,o[11]=M*z+S*U+T*G+N*Et,o[15]=M*V+S*I+T*et+N*bt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],d=t[2],h=t[6],u=t[10],f=t[14],v=t[3],w=t[7],p=t[11],m=t[15];return v*(+o*c*h-s*l*h-o*a*u+n*l*u+s*a*f-n*c*f)+w*(+e*c*f-e*l*u+o*r*u-s*r*f+s*l*d-o*c*d)+p*(+e*l*h-e*a*f-o*r*h+n*r*f+o*a*d-n*l*d)+m*(-s*a*d-e*c*h+e*a*u+s*r*h-n*r*u+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=t[9],u=t[10],f=t[11],v=t[12],w=t[13],p=t[14],m=t[15],M=h*p*l-w*u*l+w*c*f-a*p*f-h*c*m+a*u*m,S=v*u*l-d*p*l-v*c*f+r*p*f+d*c*m-r*u*m,T=d*w*l-v*h*l+v*a*f-r*w*f-d*a*m+r*h*m,N=v*h*c-d*w*c-v*a*u+r*w*u+d*a*p-r*h*p,D=e*M+n*S+s*T+o*N;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/D;return t[0]=M*P,t[1]=(w*u*o-h*p*o-w*s*f+n*p*f+h*s*m-n*u*m)*P,t[2]=(a*p*o-w*c*o+w*s*l-n*p*l-a*s*m+n*c*m)*P,t[3]=(h*c*o-a*u*o-h*s*l+n*u*l+a*s*f-n*c*f)*P,t[4]=S*P,t[5]=(d*p*o-v*u*o+v*s*f-e*p*f-d*s*m+e*u*m)*P,t[6]=(v*c*o-r*p*o-v*s*l+e*p*l+r*s*m-e*c*m)*P,t[7]=(r*u*o-d*c*o+d*s*l-e*u*l-r*s*f+e*c*f)*P,t[8]=T*P,t[9]=(v*h*o-d*w*o-v*n*f+e*w*f+d*n*m-e*h*m)*P,t[10]=(r*w*o-v*a*o+v*n*l-e*w*l-r*n*m+e*a*m)*P,t[11]=(d*a*o-r*h*o-d*n*l+e*h*l+r*n*f-e*a*f)*P,t[12]=N*P,t[13]=(d*w*s-v*h*s+v*n*u-e*w*u-d*n*p+e*h*p)*P,t[14]=(v*a*s-r*w*s-v*n*c+e*w*c+r*n*p-e*a*p)*P,t[15]=(r*h*s-d*a*s+d*n*c-e*h*c-r*n*u+e*a*u)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,d=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*r,0,l*c-s*a,d*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,d=r+r,h=a+a,u=o*l,f=o*d,v=o*h,w=r*d,p=r*h,m=a*h,M=c*l,S=c*d,T=c*h,N=n.x,D=n.y,P=n.z;return s[0]=(1-(w+m))*N,s[1]=(f+T)*N,s[2]=(v-S)*N,s[3]=0,s[4]=(f-T)*D,s[5]=(1-(u+m))*D,s[6]=(p+M)*D,s[7]=0,s[8]=(v+S)*P,s[9]=(p-M)*P,s[10]=(1-(u+w))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Wo.set(s[0],s[1],s[2]).length();const r=Wo.set(s[4],s[5],s[6]).length(),a=Wo.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],bi.copy(this);const l=1/o,d=1/r,h=1/a;return bi.elements[0]*=l,bi.elements[1]*=l,bi.elements[2]*=l,bi.elements[4]*=d,bi.elements[5]*=d,bi.elements[6]*=d,bi.elements[8]*=h,bi.elements[9]*=h,bi.elements[10]*=h,e.setFromRotationMatrix(bi),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=us){const c=this.elements,l=2*o/(e-t),d=2*o/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s);let f,v;if(a===us)f=-(r+o)/(r-o),v=-2*r*o/(r-o);else if(a===Uc)f=-r/(r-o),v=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=us){const c=this.elements,l=1/(e-t),d=1/(n-s),h=1/(r-o),u=(e+t)*l,f=(n+s)*d;let v,w;if(a===us)v=(r+o)*h,w=-2*h;else if(a===Uc)v=o*h,w=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=w,c[14]=-v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Wo=new k,bi=new qe,b2=new k(0,0,0),E2=new k(1,1,1),Rs=new k,Wa=new k,ai=new k,yp=new qe,Mp=new ms;class Yi{constructor(t=0,e=0,n=0,s=Yi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Cn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Cn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Cn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Cn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Cn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mp.setFromEuler(this),this.setFromQuaternion(Mp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Yi.DEFAULT_ORDER="XYZ";class o1{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let T2=0;const Sp=new k,Xo=new ms,is=new qe,Xa=new k,jr=new k,A2=new k,R2=new ms,bp=new k(1,0,0),Ep=new k(0,1,0),Tp=new k(0,0,1),Ap={type:"added"},C2={type:"removed"},qo={type:"childadded",child:null},Ql={type:"childremoved",child:null};class wn extends Eo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:T2++}),this.uuid=qi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wn.DEFAULT_UP.clone();const t=new k,e=new Yi,n=new ms,s=new k(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qe},normalMatrix:{value:new xe}}),this.matrix=new qe,this.matrixWorld=new qe,this.matrixAutoUpdate=wn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new o1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xo.setFromAxisAngle(t,e),this.quaternion.multiply(Xo),this}rotateOnWorldAxis(t,e){return Xo.setFromAxisAngle(t,e),this.quaternion.premultiply(Xo),this}rotateX(t){return this.rotateOnAxis(bp,t)}rotateY(t){return this.rotateOnAxis(Ep,t)}rotateZ(t){return this.rotateOnAxis(Tp,t)}translateOnAxis(t,e){return Sp.copy(t).applyQuaternion(this.quaternion),this.position.add(Sp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bp,t)}translateY(t){return this.translateOnAxis(Ep,t)}translateZ(t){return this.translateOnAxis(Tp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(is.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xa.copy(t):Xa.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?is.lookAt(jr,Xa,this.up):is.lookAt(Xa,jr,this.up),this.quaternion.setFromRotationMatrix(is),s&&(is.extractRotation(s.matrixWorld),Xo.setFromRotationMatrix(is),this.quaternion.premultiply(Xo.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ap),qo.child=t,this.dispatchEvent(qo),qo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(C2),Ql.child=t,this.dispatchEvent(Ql),Ql.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),is.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),is.multiply(t.parent.matrixWorld)),t.applyMatrix4(is),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ap),qo.child=t,this.dispatchEvent(qo),qo.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,t,A2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,R2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];o(t.shapes,h)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),v=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=s,n;function r(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}wn.DEFAULT_UP=new k(0,1,0);wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ei=new k,ss=new k,td=new k,os=new k,Yo=new k,$o=new k,Rp=new k,ed=new k,nd=new k,id=new k,sd=new Ge,od=new Ge,rd=new Ge;class vi{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ei.subVectors(t,e),s.cross(Ei);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){Ei.subVectors(s,e),ss.subVectors(n,e),td.subVectors(t,e);const r=Ei.dot(Ei),a=Ei.dot(ss),c=Ei.dot(td),l=ss.dot(ss),d=ss.dot(td),h=r*l-a*a;if(h===0)return o.set(0,0,0),null;const u=1/h,f=(l*c-a*d)*u,v=(r*d-a*c)*u;return o.set(1-f-v,v,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,os)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,os.x),c.addScaledVector(r,os.y),c.addScaledVector(a,os.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return sd.setScalar(0),od.setScalar(0),rd.setScalar(0),sd.fromBufferAttribute(t,e),od.fromBufferAttribute(t,n),rd.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(sd,o.x),r.addScaledVector(od,o.y),r.addScaledVector(rd,o.z),r}static isFrontFacing(t,e,n,s){return Ei.subVectors(n,e),ss.subVectors(t,e),Ei.cross(ss).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ei.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),Ei.cross(ss).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return vi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return vi.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return vi.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return vi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return vi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;Yo.subVectors(s,n),$o.subVectors(o,n),ed.subVectors(t,n);const c=Yo.dot(ed),l=$o.dot(ed);if(c<=0&&l<=0)return e.copy(n);nd.subVectors(t,s);const d=Yo.dot(nd),h=$o.dot(nd);if(d>=0&&h<=d)return e.copy(s);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return r=c/(c-d),e.copy(n).addScaledVector(Yo,r);id.subVectors(t,o);const f=Yo.dot(id),v=$o.dot(id);if(v>=0&&f<=v)return e.copy(o);const w=f*l-c*v;if(w<=0&&l>=0&&v<=0)return a=l/(l-v),e.copy(n).addScaledVector($o,a);const p=d*v-f*h;if(p<=0&&h-d>=0&&f-v>=0)return Rp.subVectors(o,s),a=(h-d)/(h-d+(f-v)),e.copy(s).addScaledVector(Rp,a);const m=1/(p+w+u);return r=w*m,a=u*m,e.copy(n).addScaledVector(Yo,r).addScaledVector($o,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const r1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cs={h:0,s:0,l:0},qa={h:0,s:0,l:0};function ad(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class oe{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,He.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=He.workingColorSpace){return this.r=t,this.g=e,this.b=n,He.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=He.workingColorSpace){if(t=Dh(t,1),e=Cn(e,0,1),n=Cn(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=ad(r,o,t+1/3),this.g=ad(r,o,t),this.b=ad(r,o,t-1/3)}return He.toWorkingColorSpace(this,s),this}setStyle(t,e=we){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){const n=r1[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=cr(t.r),this.g=cr(t.g),this.b=cr(t.b),this}copyLinearToSRGB(t){return this.r=Xl(t.r),this.g=Xl(t.g),this.b=Xl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return He.fromWorkingColorSpace(Bn.copy(this),t),Math.round(Cn(Bn.r*255,0,255))*65536+Math.round(Cn(Bn.g*255,0,255))*256+Math.round(Cn(Bn.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=He.workingColorSpace){He.fromWorkingColorSpace(Bn.copy(this),e);const n=Bn.r,s=Bn.g,o=Bn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const d=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=d<=.5?h/(r+a):h/(2-r-a),r){case n:c=(s-o)/h+(s<o?6:0);break;case s:c=(o-n)/h+2;break;case o:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=He.workingColorSpace){return He.fromWorkingColorSpace(Bn.copy(this),e),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=we){He.fromWorkingColorSpace(Bn.copy(this),t);const e=Bn.r,n=Bn.g,s=Bn.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Cs),this.setHSL(Cs.h+t,Cs.s+e,Cs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Cs),t.getHSL(qa);const n=da(Cs.h,qa.h,e),s=da(Cs.s,qa.s,e),o=da(Cs.l,qa.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new oe;oe.NAMES=r1;let P2=0;class yr extends Eo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P2++}),this.uuid=qi(),this.name="",this.type="Material",this.blending=rr,this.side=Ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ld,this.blendDst=Dd,this.blendEquation=xo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=zo,this.stencilZFail=zo,this.stencilZPass=zo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==rr&&(n.blending=this.blending),this.side!==Ks&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ld&&(n.blendSrc=this.blendSrc),this.blendDst!==Dd&&(n.blendDst=this.blendDst),this.blendEquation!==xo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==zo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==zo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==zo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class be extends yr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.combine=Hm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const gn=new k,Ya=new Ht;class wi{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=_h,this.updateRanges=[],this.gpuType=hs,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ya.fromBufferAttribute(this,e),Ya.applyMatrix3(t),this.setXY(e,Ya.x,Ya.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix3(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=We(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Li(e,this.array)),e}setX(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Li(e,this.array)),e}setY(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Li(e,this.array)),e}setW(t,e){return this.normalized&&(e=We(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array),s=We(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=We(e,this.array),n=We(n,this.array),s=We(s,this.array),o=We(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_h&&(t.usage=this.usage),t}}class a1 extends wi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class c1 extends wi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ye extends wi{constructor(t,e,n){super(new Float32Array(t),e,n)}}let I2=0;const mi=new qe,cd=new wn,Zo=new k,ci=new Sa,Qr=new Sa,Tn=new k;class In extends Eo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:I2++}),this.uuid=qi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(n1(t)?c1:a1)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new xe().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return mi.makeRotationFromQuaternion(t),this.applyMatrix4(mi),this}rotateX(t){return mi.makeRotationX(t),this.applyMatrix4(mi),this}rotateY(t){return mi.makeRotationY(t),this.applyMatrix4(mi),this}rotateZ(t){return mi.makeRotationZ(t),this.applyMatrix4(mi),this}translate(t,e,n){return mi.makeTranslation(t,e,n),this.applyMatrix4(mi),this}scale(t,e,n){return mi.makeScale(t,e,n),this.applyMatrix4(mi),this}lookAt(t){return cd.lookAt(t),cd.updateMatrix(),this.applyMatrix4(cd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Zo).negate(),this.translate(Zo.x,Zo.y,Zo.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];e.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new Ye(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];ci.setFromBufferAttribute(o),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Uh);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Qr.setFromBufferAttribute(a),this.morphTargetsRelative?(Tn.addVectors(ci.min,Qr.min),ci.expandByPoint(Tn),Tn.addVectors(ci.max,Qr.max),ci.expandByPoint(Tn)):(ci.expandByPoint(Qr.min),ci.expandByPoint(Qr.max))}ci.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Tn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Tn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Tn.fromBufferAttribute(a,l),c&&(Zo.fromBufferAttribute(t,l),Tn.add(Zo)),s=Math.max(s,n.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new wi(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let z=0;z<n.count;z++)a[z]=new k,c[z]=new k;const l=new k,d=new k,h=new k,u=new Ht,f=new Ht,v=new Ht,w=new k,p=new k;function m(z,V,_){l.fromBufferAttribute(n,z),d.fromBufferAttribute(n,V),h.fromBufferAttribute(n,_),u.fromBufferAttribute(o,z),f.fromBufferAttribute(o,V),v.fromBufferAttribute(o,_),d.sub(l),h.sub(l),f.sub(u),v.sub(u);const x=1/(f.x*v.y-v.x*f.y);isFinite(x)&&(w.copy(d).multiplyScalar(v.y).addScaledVector(h,-f.y).multiplyScalar(x),p.copy(h).multiplyScalar(f.x).addScaledVector(d,-v.x).multiplyScalar(x),a[z].add(w),a[V].add(w),a[_].add(w),c[z].add(p),c[V].add(p),c[_].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let z=0,V=M.length;z<V;++z){const _=M[z],x=_.start,U=_.count;for(let I=x,B=x+U;I<B;I+=3)m(t.getX(I+0),t.getX(I+1),t.getX(I+2))}const S=new k,T=new k,N=new k,D=new k;function P(z){N.fromBufferAttribute(s,z),D.copy(N);const V=a[z];S.copy(V),S.sub(N.multiplyScalar(N.dot(V))).normalize(),T.crossVectors(D,V);const x=T.dot(c[z])<0?-1:1;r.setXYZW(z,S.x,S.y,S.z,x)}for(let z=0,V=M.length;z<V;++z){const _=M[z],x=_.start,U=_.count;for(let I=x,B=x+U;I<B;I+=3)P(t.getX(I+0)),P(t.getX(I+1)),P(t.getX(I+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new wi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new k,o=new k,r=new k,a=new k,c=new k,l=new k,d=new k,h=new k;if(t)for(let u=0,f=t.count;u<f;u+=3){const v=t.getX(u+0),w=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,w),r.fromBufferAttribute(e,p),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),a.fromBufferAttribute(n,v),c.fromBufferAttribute(n,w),l.fromBufferAttribute(n,p),a.add(d),c.add(d),l.add(d),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(w,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Tn.fromBufferAttribute(t,e),Tn.normalize(),t.setXYZ(e,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(a,c){const l=a.array,d=a.itemSize,h=a.normalized,u=new l.constructor(c.length*d);let f=0,v=0;for(let w=0,p=c.length;w<p;w++){a.isInterleavedBufferAttribute?f=c[w]*a.data.stride+a.offset:f=c[w]*d;for(let m=0;m<d;m++)u[v++]=l[f++]}return new wi(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new In,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(t.data))}d.length>0&&(s[c]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(e))}const o=t.morphAttributes;for(const l in o){const d=[],h=o[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,d=r.length;l<d;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cp=new qe,lo=new S2,$a=new Uh,Pp=new k,Za=new k,Ka=new k,Ja=new k,ld=new k,ja=new k,Ip=new k,Qa=new k;class g extends wn{constructor(t=new In,e=new be){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){ja.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const d=a[c],h=o[c];d!==0&&(ld.fromBufferAttribute(h,t),r?ja.addScaledVector(ld,d):ja.addScaledVector(ld.sub(e),d))}e.add(ja)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(o),lo.copy(t.ray).recast(t.near),!($a.containsPoint(lo.origin)===!1&&(lo.intersectSphere($a,Pp)===null||lo.origin.distanceToSquared(Pp)>(t.far-t.near)**2))&&(Cp.copy(o).invert(),lo.copy(t.ray).applyMatrix4(Cp),!(n.boundingBox!==null&&lo.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,lo)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,d=o.attributes.uv1,h=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let v=0,w=u.length;v<w;v++){const p=u[v],m=r[p.materialIndex],M=Math.max(p.start,f.start),S=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let T=M,N=S;T<N;T+=3){const D=a.getX(T),P=a.getX(T+1),z=a.getX(T+2);s=tc(this,m,t,n,l,d,h,D,P,z),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),w=Math.min(a.count,f.start+f.count);for(let p=v,m=w;p<m;p+=3){const M=a.getX(p),S=a.getX(p+1),T=a.getX(p+2);s=tc(this,r,t,n,l,d,h,M,S,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let v=0,w=u.length;v<w;v++){const p=u[v],m=r[p.materialIndex],M=Math.max(p.start,f.start),S=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let T=M,N=S;T<N;T+=3){const D=T,P=T+1,z=T+2;s=tc(this,m,t,n,l,d,h,D,P,z),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const v=Math.max(0,f.start),w=Math.min(c.count,f.start+f.count);for(let p=v,m=w;p<m;p+=3){const M=p,S=p+1,T=p+2;s=tc(this,r,t,n,l,d,h,M,S,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function L2(i,t,e,n,s,o,r,a){let c;if(t.side===Qn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===Ks,a),c===null)return null;Qa.copy(a),Qa.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Qa);return l<e.near||l>e.far?null:{distance:l,point:Qa.clone(),object:i}}function tc(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Za),i.getVertexPosition(c,Ka),i.getVertexPosition(l,Ja);const d=L2(i,t,e,n,Za,Ka,Ja,Ip);if(d){const h=new k;vi.getBarycoord(Ip,Za,Ka,Ja,h),s&&(d.uv=vi.getInterpolatedAttribute(s,a,c,l,h,new Ht)),o&&(d.uv1=vi.getInterpolatedAttribute(o,a,c,l,h,new Ht)),r&&(d.normal=vi.getInterpolatedAttribute(r,a,c,l,h,new k),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new k,materialIndex:0};vi.getNormal(Za,Ka,Ja,u.normal),d.face=u,d.barycoord=h}return d}class O extends In{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],d=[],h=[];let u=0,f=0;v("z","y","x",-1,-1,n,e,t,r,o,0),v("z","y","x",1,-1,n,e,-t,r,o,1),v("x","z","y",1,1,t,n,e,s,r,2),v("x","z","y",1,-1,t,n,-e,s,r,3),v("x","y","z",1,-1,t,e,n,s,o,4),v("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(h,2));function v(w,p,m,M,S,T,N,D,P,z,V){const _=T/P,x=N/z,U=T/2,I=N/2,B=D/2,Y=P+1,G=z+1;let et=0,K=0;const mt=new k;for(let Et=0;Et<G;Et++){const bt=Et*x-I;for(let jt=0;jt<Y;jt++){const ie=jt*_-U;mt[w]=ie*M,mt[p]=bt*S,mt[m]=B,l.push(mt.x,mt.y,mt.z),mt[w]=0,mt[p]=0,mt[m]=D>0?1:-1,d.push(mt.x,mt.y,mt.z),h.push(jt/P),h.push(1-Et/z),et+=1}}for(let Et=0;Et<z;Et++)for(let bt=0;bt<P;bt++){const jt=u+bt+Y*Et,ie=u+bt+Y*(Et+1),ot=u+(bt+1)+Y*(Et+1),xt=u+(bt+1)+Y*Et;c.push(jt,ie,xt),c.push(ie,ot,xt),K+=6}a.addGroup(f,K,V),f+=K,u+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new O(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function vr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Kn(i){const t={};for(let e=0;e<i.length;e++){const n=vr(i[e]);for(const s in n)t[s]=n[s]}return t}function D2(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function l1(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:He.workingColorSpace}const d1={clone:vr,merge:Kn};var U2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,N2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $i extends yr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=U2,this.fragmentShader=N2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=vr(t.uniforms),this.uniformsGroups=D2(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class h1 extends wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qe,this.projectionMatrix=new qe,this.projectionMatrixInverse=new qe,this.coordinateSystem=us}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ps=new k,Lp=new Ht,Dp=new Ht;class Jn extends h1{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=_r*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _r*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-t/Ps.z)}getViewSize(t,e){return this.getViewBounds(t,Lp,Dp),e.subVectors(Dp,Lp)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(la*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ko=-90,Jo=1;class F2 extends wn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Jn(Ko,Jo,t,e);s.layers=this.layers,this.add(s);const o=new Jn(Ko,Jo,t,e);o.layers=this.layers,this.add(o);const r=new Jn(Ko,Jo,t,e);r.layers=this.layers,this.add(r);const a=new Jn(Ko,Jo,t,e);a.layers=this.layers,this.add(a);const c=new Jn(Ko,Jo,t,e);c.layers=this.layers,this.add(c);const l=new Jn(Ko,Jo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===us)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Uc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;const w=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=w,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}}class u1 extends Vn{constructor(t,e,n,s,o,r,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:fr,super(t,e,n,s,o,r,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class O2 extends Js{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new u1(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ii}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new O(5,5,5),o=new $i({name:"CubemapFromEquirect",uniforms:vr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Qn,blending:qs});o.uniforms.tEquirect.value=e;const r=new g(s,o),a=e.minFilter;return e.minFilter===yo&&(e.minFilter=Ii),new F2(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const dd=new k,B2=new k,z2=new xe;class Gs{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=dd.subVectors(n,e).cross(B2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(dd),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||z2.getNormalMatrix(t),s=this.coplanarPoint(dd).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ho=new Uh,ec=new k;class Nh{constructor(t=new Gs,e=new Gs,n=new Gs,s=new Gs,o=new Gs,r=new Gs){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=us){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],d=s[5],h=s[6],u=s[7],f=s[8],v=s[9],w=s[10],p=s[11],m=s[12],M=s[13],S=s[14],T=s[15];if(n[0].setComponents(c-o,u-l,p-f,T-m).normalize(),n[1].setComponents(c+o,u+l,p+f,T+m).normalize(),n[2].setComponents(c+r,u+d,p+v,T+M).normalize(),n[3].setComponents(c-r,u-d,p-v,T-M).normalize(),n[4].setComponents(c-a,u-h,p-w,T-S).normalize(),e===us)n[5].setComponents(c+a,u+h,p+w,T+S).normalize();else if(e===Uc)n[5].setComponents(a,h,w,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ho.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ho.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ho)}intersectsSprite(t){return ho.center.set(0,0,0),ho.radius=.7071067811865476,ho.applyMatrix4(t.matrixWorld),this.intersectsSphere(ho)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(ec.x=s.normal.x>0?t.max.x:t.min.x,ec.y=s.normal.y>0?t.max.y:t.min.y,ec.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ec)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function f1(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function k2(i){const t=new WeakMap;function e(a,c){const l=a.array,d=a.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const d=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,d);else{h.sort((f,v)=>f.start-v.start);let u=0;for(let f=1;f<h.length;f++){const v=h[u],w=h[f];w.start<=v.start+v.count+1?v.count=Math.max(v.count,w.start+w.count-v.start):(++u,h[u]=w)}h.length=u+1;for(let f=0,v=h.length;f<v;f++){const w=h[f];i.bufferSubData(l,w.start*d.BYTES_PER_ELEMENT,d,w.start,w.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class Ae extends In{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,h=t/a,u=e/c,f=[],v=[],w=[],p=[];for(let m=0;m<d;m++){const M=m*u-r;for(let S=0;S<l;S++){const T=S*h-o;v.push(T,-M,0),w.push(0,0,1),p.push(S/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<a;M++){const S=M+l*m,T=M+l*(m+1),N=M+1+l*(m+1),D=M+1+l*m;f.push(S,T,D),f.push(T,N,D)}this.setIndex(f),this.setAttribute("position",new Ye(v,3)),this.setAttribute("normal",new Ye(w,3)),this.setAttribute("uv",new Ye(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.width,t.height,t.widthSegments,t.heightSegments)}}var H2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V2=`#ifdef USE_ALPHAHASH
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
#endif`,G2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y2=`#ifdef USE_AOMAP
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
#endif`,$2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z2=`#ifdef USE_BATCHING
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
#endif`,K2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,J2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,j2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,t_=`#ifdef USE_IRIDESCENCE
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
#endif`,e_=`#ifdef USE_BUMPMAP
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
#endif`,n_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,i_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,s_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,r_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,a_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,c_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,l_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,d_=`#define PI 3.141592653589793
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
} // validated`,h_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,u_=`vec3 transformedNormal = objectNormal;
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
#endif`,f_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,p_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,m_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,g_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,__="gl_FragColor = linearToOutputTexel( gl_FragColor );",v_=`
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
}`,x_=`#ifdef USE_ENVMAP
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
#endif`,w_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,y_=`#ifdef USE_ENVMAP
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
#endif`,M_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S_=`#ifdef USE_ENVMAP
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
#endif`,b_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,A_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,R_=`#ifdef USE_GRADIENTMAP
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
}`,C_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,P_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,I_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,L_=`uniform bool receiveShadow;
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
#endif`,D_=`#ifdef USE_ENVMAP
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
#endif`,U_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,N_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,F_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B_=`PhysicalMaterial material;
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
#endif`,z_=`struct PhysicalMaterial {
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
}`,k_=`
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
#endif`,H_=`#if defined( RE_IndirectDiffuse )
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
#endif`,V_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,G_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,W_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,q_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Y_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Z_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,K_=`#if defined( USE_POINTS_UV )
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
#endif`,J_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,j_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ev=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nv=`#ifdef USE_MORPHTARGETS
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
#endif`,iv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ov=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,av=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lv=`#ifdef USE_NORMALMAP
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
#endif`,dv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_v=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ev=`float getShadowMask() {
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
}`,Tv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Av=`#ifdef USE_SKINNING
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
#endif`,Rv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cv=`#ifdef USE_SKINNING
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
#endif`,Pv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Iv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Uv=`#ifdef USE_TRANSMISSION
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
#endif`,Nv=`#ifdef USE_TRANSMISSION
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
#endif`,Fv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ov=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Hv=`uniform sampler2D t2D;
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
}`,Vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qv=`#include <common>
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
}`,Yv=`#if DEPTH_PACKING == 3200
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
}`,$v=`#define DISTANCE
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
}`,Zv=`#define DISTANCE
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
}`,Kv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jv=`uniform float scale;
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
}`,Qv=`uniform vec3 diffuse;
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
}`,tx=`#include <common>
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
}`,ex=`uniform vec3 diffuse;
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
}`,nx=`#define LAMBERT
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
}`,ix=`#define LAMBERT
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
}`,sx=`#define MATCAP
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
}`,ox=`#define MATCAP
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
}`,rx=`#define NORMAL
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
}`,ax=`#define NORMAL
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
}`,cx=`#define PHONG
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
}`,lx=`#define PHONG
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
}`,dx=`#define STANDARD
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
}`,hx=`#define STANDARD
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
}`,ux=`#define TOON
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
}`,fx=`#define TOON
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
}`,px=`uniform float size;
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
}`,mx=`uniform vec3 diffuse;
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
}`,gx=`#include <common>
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
}`,_x=`uniform vec3 color;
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
}`,vx=`uniform float rotation;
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
}`,xx=`uniform vec3 diffuse;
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
}`,ve={alphahash_fragment:H2,alphahash_pars_fragment:V2,alphamap_fragment:G2,alphamap_pars_fragment:W2,alphatest_fragment:X2,alphatest_pars_fragment:q2,aomap_fragment:Y2,aomap_pars_fragment:$2,batching_pars_vertex:Z2,batching_vertex:K2,begin_vertex:J2,beginnormal_vertex:j2,bsdfs:Q2,iridescence_fragment:t_,bumpmap_pars_fragment:e_,clipping_planes_fragment:n_,clipping_planes_pars_fragment:i_,clipping_planes_pars_vertex:s_,clipping_planes_vertex:o_,color_fragment:r_,color_pars_fragment:a_,color_pars_vertex:c_,color_vertex:l_,common:d_,cube_uv_reflection_fragment:h_,defaultnormal_vertex:u_,displacementmap_pars_vertex:f_,displacementmap_vertex:p_,emissivemap_fragment:m_,emissivemap_pars_fragment:g_,colorspace_fragment:__,colorspace_pars_fragment:v_,envmap_fragment:x_,envmap_common_pars_fragment:w_,envmap_pars_fragment:y_,envmap_pars_vertex:M_,envmap_physical_pars_fragment:D_,envmap_vertex:S_,fog_vertex:b_,fog_pars_vertex:E_,fog_fragment:T_,fog_pars_fragment:A_,gradientmap_pars_fragment:R_,lightmap_pars_fragment:C_,lights_lambert_fragment:P_,lights_lambert_pars_fragment:I_,lights_pars_begin:L_,lights_toon_fragment:U_,lights_toon_pars_fragment:N_,lights_phong_fragment:F_,lights_phong_pars_fragment:O_,lights_physical_fragment:B_,lights_physical_pars_fragment:z_,lights_fragment_begin:k_,lights_fragment_maps:H_,lights_fragment_end:V_,logdepthbuf_fragment:G_,logdepthbuf_pars_fragment:W_,logdepthbuf_pars_vertex:X_,logdepthbuf_vertex:q_,map_fragment:Y_,map_pars_fragment:$_,map_particle_fragment:Z_,map_particle_pars_fragment:K_,metalnessmap_fragment:J_,metalnessmap_pars_fragment:j_,morphinstance_vertex:Q_,morphcolor_vertex:tv,morphnormal_vertex:ev,morphtarget_pars_vertex:nv,morphtarget_vertex:iv,normal_fragment_begin:sv,normal_fragment_maps:ov,normal_pars_fragment:rv,normal_pars_vertex:av,normal_vertex:cv,normalmap_pars_fragment:lv,clearcoat_normal_fragment_begin:dv,clearcoat_normal_fragment_maps:hv,clearcoat_pars_fragment:uv,iridescence_pars_fragment:fv,opaque_fragment:pv,packing:mv,premultiplied_alpha_fragment:gv,project_vertex:_v,dithering_fragment:vv,dithering_pars_fragment:xv,roughnessmap_fragment:wv,roughnessmap_pars_fragment:yv,shadowmap_pars_fragment:Mv,shadowmap_pars_vertex:Sv,shadowmap_vertex:bv,shadowmask_pars_fragment:Ev,skinbase_vertex:Tv,skinning_pars_vertex:Av,skinning_vertex:Rv,skinnormal_vertex:Cv,specularmap_fragment:Pv,specularmap_pars_fragment:Iv,tonemapping_fragment:Lv,tonemapping_pars_fragment:Dv,transmission_fragment:Uv,transmission_pars_fragment:Nv,uv_pars_fragment:Fv,uv_pars_vertex:Ov,uv_vertex:Bv,worldpos_vertex:zv,background_vert:kv,background_frag:Hv,backgroundCube_vert:Vv,backgroundCube_frag:Gv,cube_vert:Wv,cube_frag:Xv,depth_vert:qv,depth_frag:Yv,distanceRGBA_vert:$v,distanceRGBA_frag:Zv,equirect_vert:Kv,equirect_frag:Jv,linedashed_vert:jv,linedashed_frag:Qv,meshbasic_vert:tx,meshbasic_frag:ex,meshlambert_vert:nx,meshlambert_frag:ix,meshmatcap_vert:sx,meshmatcap_frag:ox,meshnormal_vert:rx,meshnormal_frag:ax,meshphong_vert:cx,meshphong_frag:lx,meshphysical_vert:dx,meshphysical_frag:hx,meshtoon_vert:ux,meshtoon_frag:fx,points_vert:px,points_frag:mx,shadow_vert:gx,shadow_frag:_x,sprite_vert:vx,sprite_frag:xx},Ot={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Gi={basic:{uniforms:Kn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:ve.meshbasic_vert,fragmentShader:ve.meshbasic_frag},lambert:{uniforms:Kn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new oe(0)}}]),vertexShader:ve.meshlambert_vert,fragmentShader:ve.meshlambert_frag},phong:{uniforms:Kn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30}}]),vertexShader:ve.meshphong_vert,fragmentShader:ve.meshphong_frag},standard:{uniforms:Kn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag},toon:{uniforms:Kn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new oe(0)}}]),vertexShader:ve.meshtoon_vert,fragmentShader:ve.meshtoon_frag},matcap:{uniforms:Kn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:ve.meshmatcap_vert,fragmentShader:ve.meshmatcap_frag},points:{uniforms:Kn([Ot.points,Ot.fog]),vertexShader:ve.points_vert,fragmentShader:ve.points_frag},dashed:{uniforms:Kn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ve.linedashed_vert,fragmentShader:ve.linedashed_frag},depth:{uniforms:Kn([Ot.common,Ot.displacementmap]),vertexShader:ve.depth_vert,fragmentShader:ve.depth_frag},normal:{uniforms:Kn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:ve.meshnormal_vert,fragmentShader:ve.meshnormal_frag},sprite:{uniforms:Kn([Ot.sprite,Ot.fog]),vertexShader:ve.sprite_vert,fragmentShader:ve.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ve.background_vert,fragmentShader:ve.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:ve.backgroundCube_vert,fragmentShader:ve.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ve.cube_vert,fragmentShader:ve.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ve.equirect_vert,fragmentShader:ve.equirect_frag},distanceRGBA:{uniforms:Kn([Ot.common,Ot.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ve.distanceRGBA_vert,fragmentShader:ve.distanceRGBA_frag},shadow:{uniforms:Kn([Ot.lights,Ot.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:ve.shadow_vert,fragmentShader:ve.shadow_frag}};Gi.physical={uniforms:Kn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:ve.meshphysical_vert,fragmentShader:ve.meshphysical_frag};const nc={r:0,b:0,g:0},uo=new Yi,wx=new qe;function yx(i,t,e,n,s,o,r){const a=new oe(0);let c=o===!0?0:1,l,d,h=null,u=0,f=null;function v(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?e:t).get(S)),S}function w(M){let S=!1;const T=v(M);T===null?m(a,c):T&&T.isColor&&(m(T,1),S=!0);const N=i.xr.getEnvironmentBlendMode();N==="additive"?n.buffers.color.setClear(0,0,0,1,r):N==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(M,S){const T=v(S);T&&(T.isCubeTexture||T.mapping===Vc)?(d===void 0&&(d=new g(new O(1,1,1),new $i({name:"BackgroundCubeMaterial",uniforms:vr(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(N,D,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),uo.copy(S.backgroundRotation),uo.x*=-1,uo.y*=-1,uo.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(uo.y*=-1,uo.z*=-1),d.material.uniforms.envMap.value=T,d.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(wx.makeRotationFromEuler(uo)),d.material.toneMapped=He.getTransfer(T.colorSpace)!==on,(h!==T||u!==T.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=T,u=T.version,f=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new g(new Ae(2,2),new $i({name:"BackgroundMaterial",uniforms:vr(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:Ks,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=He.getTransfer(T.colorSpace)!==on,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||u!==T.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,u=T.version,f=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,S){M.getRGB(nc,l1(i)),n.buffers.color.setClear(nc.r,nc.g,nc.b,S,r)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),c=S,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(M){c=M,m(a,c)},render:w,addToRenderList:p}}function Mx(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let o=s,r=!1;function a(_,x,U,I,B){let Y=!1;const G=h(I,U,x);o!==G&&(o=G,l(o.object)),Y=f(_,I,U,B),Y&&v(_,I,U,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(Y||r)&&(r=!1,T(_,x,U,I),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function h(_,x,U){const I=U.wireframe===!0;let B=n[_.id];B===void 0&&(B={},n[_.id]=B);let Y=B[x.id];Y===void 0&&(Y={},B[x.id]=Y);let G=Y[I];return G===void 0&&(G=u(c()),Y[I]=G),G}function u(_){const x=[],U=[],I=[];for(let B=0;B<e;B++)x[B]=0,U[B]=0,I[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:U,attributeDivisors:I,object:_,attributes:{},index:null}}function f(_,x,U,I){const B=o.attributes,Y=x.attributes;let G=0;const et=U.getAttributes();for(const K in et)if(et[K].location>=0){const Et=B[K];let bt=Y[K];if(bt===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(bt=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(bt=_.instanceColor)),Et===void 0||Et.attribute!==bt||bt&&Et.data!==bt.data)return!0;G++}return o.attributesNum!==G||o.index!==I}function v(_,x,U,I){const B={},Y=x.attributes;let G=0;const et=U.getAttributes();for(const K in et)if(et[K].location>=0){let Et=Y[K];Et===void 0&&(K==="instanceMatrix"&&_.instanceMatrix&&(Et=_.instanceMatrix),K==="instanceColor"&&_.instanceColor&&(Et=_.instanceColor));const bt={};bt.attribute=Et,Et&&Et.data&&(bt.data=Et.data),B[K]=bt,G++}o.attributes=B,o.attributesNum=G,o.index=I}function w(){const _=o.newAttributes;for(let x=0,U=_.length;x<U;x++)_[x]=0}function p(_){m(_,0)}function m(_,x){const U=o.newAttributes,I=o.enabledAttributes,B=o.attributeDivisors;U[_]=1,I[_]===0&&(i.enableVertexAttribArray(_),I[_]=1),B[_]!==x&&(i.vertexAttribDivisor(_,x),B[_]=x)}function M(){const _=o.newAttributes,x=o.enabledAttributes;for(let U=0,I=x.length;U<I;U++)x[U]!==_[U]&&(i.disableVertexAttribArray(U),x[U]=0)}function S(_,x,U,I,B,Y,G){G===!0?i.vertexAttribIPointer(_,x,U,B,Y):i.vertexAttribPointer(_,x,U,I,B,Y)}function T(_,x,U,I){w();const B=I.attributes,Y=U.getAttributes(),G=x.defaultAttributeValues;for(const et in Y){const K=Y[et];if(K.location>=0){let mt=B[et];if(mt===void 0&&(et==="instanceMatrix"&&_.instanceMatrix&&(mt=_.instanceMatrix),et==="instanceColor"&&_.instanceColor&&(mt=_.instanceColor)),mt!==void 0){const Et=mt.normalized,bt=mt.itemSize,jt=t.get(mt);if(jt===void 0)continue;const ie=jt.buffer,ot=jt.type,xt=jt.bytesPerElement,Pt=ot===i.INT||ot===i.UNSIGNED_INT||mt.gpuType===Eh;if(mt.isInterleavedBufferAttribute){const Ut=mt.data,se=Ut.stride,Kt=mt.offset;if(Ut.isInstancedInterleavedBuffer){for(let Ct=0;Ct<K.locationSize;Ct++)m(K.location+Ct,Ut.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let Ct=0;Ct<K.locationSize;Ct++)p(K.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Ct=0;Ct<K.locationSize;Ct++)S(K.location+Ct,bt/K.locationSize,ot,Et,se*xt,(Kt+bt/K.locationSize*Ct)*xt,Pt)}else{if(mt.isInstancedBufferAttribute){for(let Ut=0;Ut<K.locationSize;Ut++)m(K.location+Ut,mt.meshPerAttribute);_.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let Ut=0;Ut<K.locationSize;Ut++)p(K.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Ut=0;Ut<K.locationSize;Ut++)S(K.location+Ut,bt/K.locationSize,ot,Et,bt*xt,bt/K.locationSize*Ut*xt,Pt)}}else if(G!==void 0){const Et=G[et];if(Et!==void 0)switch(Et.length){case 2:i.vertexAttrib2fv(K.location,Et);break;case 3:i.vertexAttrib3fv(K.location,Et);break;case 4:i.vertexAttrib4fv(K.location,Et);break;default:i.vertexAttrib1fv(K.location,Et)}}}}M()}function N(){z();for(const _ in n){const x=n[_];for(const U in x){const I=x[U];for(const B in I)d(I[B].object),delete I[B];delete x[U]}delete n[_]}}function D(_){if(n[_.id]===void 0)return;const x=n[_.id];for(const U in x){const I=x[U];for(const B in I)d(I[B].object),delete I[B];delete x[U]}delete n[_.id]}function P(_){for(const x in n){const U=n[x];if(U[_.id]===void 0)continue;const I=U[_.id];for(const B in I)d(I[B].object),delete I[B];delete U[_.id]}}function z(){V(),r=!0,o!==s&&(o=s,l(o.object))}function V(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:z,resetDefaultState:V,dispose:N,releaseStatesOfGeometry:D,releaseStatesOfProgram:P,initAttributes:w,enableAttribute:p,disableUnusedAttributes:M}}function Sx(i,t,e){let n;function s(l){n=l}function o(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function r(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),e.update(d,n,h))}function a(l,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let f=0;for(let v=0;v<h;v++)f+=d[v];e.update(f,n,1)}function c(l,d,h,u){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let v=0;v<l.length;v++)r(l[v],d[v],u[v]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let v=0;for(let w=0;w<h;w++)v+=d[w];for(let w=0;w<u.length;w++)e.update(v,n,u[w])}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function bx(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(P){return!(P!==Di&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const z=P===wr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==_s&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==hs&&!z)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){const P=t.get("EXT_clip_control");P.clipControlEXT(P.LOWER_LEFT_EXT,P.ZERO_TO_ONE_EXT)}const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),N=v>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:v,maxTextureSize:w,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:T,vertexTextures:N,maxSamples:D}}function Ex(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new Gs,a=new xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const v=h.clippingPlanes,w=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||v===null||v.length===0||o&&!p)o?d(null):l();else{const M=o?0:n,S=M*4;let T=m.clippingState||null;c.value=T,T=d(v,u,S,f);for(let N=0;N!==S;++N)T[N]=e[N];m.clippingState=T,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,f,v){const w=h!==null?h.length:0;let p=null;if(w!==0){if(p=c.value,v!==!0||p===null){const m=f+w*4,M=u.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,T=f;S!==w;++S,T+=4)r.copy(h[S]).applyMatrix4(M,a),r.normal.toArray(p,T),p[T+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,p}}function Tx(i){let t=new WeakMap;function e(r,a){return a===Hd?r.mapping=fr:a===Vd&&(r.mapping=pr),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Hd||a===Vd)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new O2(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class p1 extends h1{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const or=4,Up=[.125,.215,.35,.446,.526,.582],wo=20,hd=new p1,Np=new oe;let ud=null,fd=0,pd=0,md=!1;const _o=(1+Math.sqrt(5))/2,jo=1/_o,Fp=[new k(-_o,jo,0),new k(_o,jo,0),new k(-jo,0,_o),new k(jo,0,_o),new k(0,_o,-jo),new k(0,_o,jo),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class Op{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ud=this._renderer.getRenderTarget(),fd=this._renderer.getActiveCubeFace(),pd=this._renderer.getActiveMipmapLevel(),md=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ud,fd,pd),this._renderer.xr.enabled=md,t.scissorTest=!1,ic(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===fr||t.mapping===pr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ud=this._renderer.getRenderTarget(),fd=this._renderer.getActiveCubeFace(),pd=this._renderer.getActiveMipmapLevel(),md=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ii,minFilter:Ii,generateMipmaps:!1,type:wr,format:Di,colorSpace:Qs,depthBuffer:!1},s=Bp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bp(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ax(o)),this._blurMaterial=Rx(o,t,e)}return s}_compileMaterial(t){const e=new g(this._lodPlanes[0],t);this._renderer.compile(e,hd)}_sceneToCubeUV(t,e,n,s){const a=new Jn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(Np),d.toneMapping=Ys,d.autoClear=!1;const f=new be({name:"PMREM.Background",side:Qn,depthWrite:!1,depthTest:!1}),v=new g(new O,f);let w=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,w=!0):(f.color.copy(Np),w=!0);for(let m=0;m<6;m++){const M=m%3;M===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):M===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const S=this._cubeSize;ic(s,M*S,m>2?S:0,S,S),d.setRenderTarget(s),w&&d.render(v,a),d.render(t,a)}v.geometry.dispose(),v.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===fr||t.mapping===pr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=kp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zp());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new g(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;ic(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,hd)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Fp[(s-o-1)%Fp.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new g(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,v=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*wo-1),w=o/v,p=isFinite(o)?1+Math.floor(d*w):wo;p>wo&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${wo}`);const m=[];let M=0;for(let P=0;P<wo;++P){const z=P/w,V=Math.exp(-z*z/2);m.push(V),P===0?M+=V:P<p&&(M+=2*V)}for(let P=0;P<m.length;P++)m[P]=m[P]/M;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:S}=this;u.dTheta.value=v,u.mipInt.value=S-n;const T=this._sizeLods[s],N=3*T*(s>S-or?s-S+or:0),D=4*(this._cubeSize-T);ic(e,N,D,3*T,2*T),c.setRenderTarget(e),c.render(h,hd)}}function Ax(i){const t=[],e=[],n=[];let s=i;const o=i-or+1+Up.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-or?c=Up[r-i+or-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,v=6,w=3,p=2,m=1,M=new Float32Array(w*v*f),S=new Float32Array(p*v*f),T=new Float32Array(m*v*f);for(let D=0;D<f;D++){const P=D%3*2/3-1,z=D>2?0:-1,V=[P,z,0,P+2/3,z,0,P+2/3,z+1,0,P,z,0,P+2/3,z+1,0,P,z+1,0];M.set(V,w*v*D),S.set(u,p*v*D);const _=[D,D,D,D,D,D];T.set(_,m*v*D)}const N=new In;N.setAttribute("position",new wi(M,w)),N.setAttribute("uv",new wi(S,p)),N.setAttribute("faceIndex",new wi(T,m)),t.push(N),s>or&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Bp(i,t,e){const n=new Js(i,t,e);return n.texture.mapping=Vc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ic(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Rx(i,t,e){const n=new Float32Array(wo),s=new k(0,1,0);return new $i({name:"SphericalGaussianBlur",defines:{n:wo,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:qs,depthTest:!1,depthWrite:!1})}function zp(){return new $i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fh(),fragmentShader:`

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
		`,blending:qs,depthTest:!1,depthWrite:!1})}function kp(){return new $i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qs,depthTest:!1,depthWrite:!1})}function Fh(){return`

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
	`}function Cx(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Hd||c===Vd,d=c===fr||c===pr;if(l||d){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Op(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new Op(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function Px(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Mc("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Ix(i,t,e,n){const s={},o=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const v in u.attributes)t.remove(u.attributes[v]);for(const v in u.morphAttributes){const w=u.morphAttributes[v];for(let p=0,m=w.length;p<m;p++)t.remove(w[p])}u.removeEventListener("dispose",r),delete s[u.id];const f=o.get(u);f&&(t.remove(f),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function c(h){const u=h.attributes;for(const v in u)t.update(u[v],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const v in f){const w=f[v];for(let p=0,m=w.length;p<m;p++)t.update(w[p],i.ARRAY_BUFFER)}}function l(h){const u=[],f=h.index,v=h.attributes.position;let w=0;if(f!==null){const M=f.array;w=f.version;for(let S=0,T=M.length;S<T;S+=3){const N=M[S+0],D=M[S+1],P=M[S+2];u.push(N,D,D,P,P,N)}}else if(v!==void 0){const M=v.array;w=v.version;for(let S=0,T=M.length/3-1;S<T;S+=3){const N=S+0,D=S+1,P=S+2;u.push(N,D,D,P,P,N)}}else return;const p=new(n1(u)?c1:a1)(u,1);p.version=w;const m=o.get(h);m&&t.remove(m),o.set(h,p)}function d(h){const u=o.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return o.get(h)}return{get:a,update:c,getWireframeAttribute:d}}function Lx(i,t,e){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function c(u,f){i.drawElements(n,f,o,u*r),e.update(f,n,1)}function l(u,f,v){v!==0&&(i.drawElementsInstanced(n,f,o,u*r,v),e.update(f,n,v))}function d(u,f,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,u,0,v);let p=0;for(let m=0;m<v;m++)p+=f[m];e.update(p,n,1)}function h(u,f,v,w){if(v===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)l(u[m]/r,f[m],w[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,u,0,w,0,v);let m=0;for(let M=0;M<v;M++)m+=f[M];for(let M=0;M<w.length;M++)e.update(m,n,w[M])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function Dx(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Ux(i,t,e){const n=new WeakMap,s=new Ge;function o(r,a,c){const l=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let V=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",V)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],M=a.morphAttributes.color||[];let S=0;f===!0&&(S=1),v===!0&&(S=2),w===!0&&(S=3);let T=a.attributes.position.count*S,N=1;T>t.maxTextureSize&&(N=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const D=new Float32Array(T*N*4*h),P=new s1(D,T,N,h);P.type=hs,P.needsUpdate=!0;const z=S*4;for(let _=0;_<h;_++){const x=p[_],U=m[_],I=M[_],B=T*N*4*_;for(let Y=0;Y<x.count;Y++){const G=Y*z;f===!0&&(s.fromBufferAttribute(x,Y),D[B+G+0]=s.x,D[B+G+1]=s.y,D[B+G+2]=s.z,D[B+G+3]=0),v===!0&&(s.fromBufferAttribute(U,Y),D[B+G+4]=s.x,D[B+G+5]=s.y,D[B+G+6]=s.z,D[B+G+7]=0),w===!0&&(s.fromBufferAttribute(I,Y),D[B+G+8]=s.x,D[B+G+9]=s.y,D[B+G+10]=s.z,D[B+G+11]=I.itemSize===4?s.w:1)}}u={count:h,texture:P,size:new Ht(T,N)},n.set(a,u),a.addEventListener("dispose",V)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let f=0;for(let w=0;w<l.length;w++)f+=l[w];const v=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",v),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function Nx(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,d=c.geometry,h=t.get(c,d);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class m1 extends Vn{constructor(t,e,n,s,o,r,a,c,l,d=ar){if(d!==ar&&d!==gr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===ar&&(n=So),n===void 0&&d===gr&&(n=mr),super(null,s,o,r,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:xi,this.minFilter=c!==void 0?c:xi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const g1=new Vn,Hp=new m1(1,1),_1=new s1,v1=new y2,x1=new u1,Vp=[],Gp=[],Wp=new Float32Array(16),Xp=new Float32Array(9),qp=new Float32Array(4);function Mr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Vp[s];if(o===void 0&&(o=new Float32Array(s),Vp[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Sn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wc(i,t){let e=Gp[t];e===void 0&&(e=new Int32Array(t),Gp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Fx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ox(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2fv(this.addr,t),Sn(e,t)}}function Bx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Mn(e,t))return;i.uniform3fv(this.addr,t),Sn(e,t)}}function zx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4fv(this.addr,t),Sn(e,t)}}function kx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,n))return;qp.set(n),i.uniformMatrix2fv(this.addr,!1,qp),Sn(e,n)}}function Hx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,n))return;Xp.set(n),i.uniformMatrix3fv(this.addr,!1,Xp),Sn(e,n)}}function Vx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Sn(e,t)}else{if(Mn(e,n))return;Wp.set(n),i.uniformMatrix4fv(this.addr,!1,Wp),Sn(e,n)}}function Gx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Wx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2iv(this.addr,t),Sn(e,t)}}function Xx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3iv(this.addr,t),Sn(e,t)}}function qx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4iv(this.addr,t),Sn(e,t)}}function Yx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $x(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Mn(e,t))return;i.uniform2uiv(this.addr,t),Sn(e,t)}}function Zx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Mn(e,t))return;i.uniform3uiv(this.addr,t),Sn(e,t)}}function Kx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Mn(e,t))return;i.uniform4uiv(this.addr,t),Sn(e,t)}}function Jx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Hp.compareFunction=e1,o=Hp):o=g1,e.setTexture2D(t||o,s)}function jx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||v1,s)}function Qx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||x1,s)}function tw(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_1,s)}function ew(i){switch(i){case 5126:return Fx;case 35664:return Ox;case 35665:return Bx;case 35666:return zx;case 35674:return kx;case 35675:return Hx;case 35676:return Vx;case 5124:case 35670:return Gx;case 35667:case 35671:return Wx;case 35668:case 35672:return Xx;case 35669:case 35673:return qx;case 5125:return Yx;case 36294:return $x;case 36295:return Zx;case 36296:return Kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Jx;case 35679:case 36299:case 36307:return jx;case 35680:case 36300:case 36308:case 36293:return Qx;case 36289:case 36303:case 36311:case 36292:return tw}}function nw(i,t){i.uniform1fv(this.addr,t)}function iw(i,t){const e=Mr(t,this.size,2);i.uniform2fv(this.addr,e)}function sw(i,t){const e=Mr(t,this.size,3);i.uniform3fv(this.addr,e)}function ow(i,t){const e=Mr(t,this.size,4);i.uniform4fv(this.addr,e)}function rw(i,t){const e=Mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function aw(i,t){const e=Mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function cw(i,t){const e=Mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function lw(i,t){i.uniform1iv(this.addr,t)}function dw(i,t){i.uniform2iv(this.addr,t)}function hw(i,t){i.uniform3iv(this.addr,t)}function uw(i,t){i.uniform4iv(this.addr,t)}function fw(i,t){i.uniform1uiv(this.addr,t)}function pw(i,t){i.uniform2uiv(this.addr,t)}function mw(i,t){i.uniform3uiv(this.addr,t)}function gw(i,t){i.uniform4uiv(this.addr,t)}function _w(i,t,e){const n=this.cache,s=t.length,o=Wc(e,s);Mn(n,o)||(i.uniform1iv(this.addr,o),Sn(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||g1,o[r])}function vw(i,t,e){const n=this.cache,s=t.length,o=Wc(e,s);Mn(n,o)||(i.uniform1iv(this.addr,o),Sn(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||v1,o[r])}function xw(i,t,e){const n=this.cache,s=t.length,o=Wc(e,s);Mn(n,o)||(i.uniform1iv(this.addr,o),Sn(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||x1,o[r])}function ww(i,t,e){const n=this.cache,s=t.length,o=Wc(e,s);Mn(n,o)||(i.uniform1iv(this.addr,o),Sn(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||_1,o[r])}function yw(i){switch(i){case 5126:return nw;case 35664:return iw;case 35665:return sw;case 35666:return ow;case 35674:return rw;case 35675:return aw;case 35676:return cw;case 5124:case 35670:return lw;case 35667:case 35671:return dw;case 35668:case 35672:return hw;case 35669:case 35673:return uw;case 5125:return fw;case 36294:return pw;case 36295:return mw;case 36296:return gw;case 35678:case 36198:case 36298:case 36306:case 35682:return _w;case 35679:case 36299:case 36307:return vw;case 35680:case 36300:case 36308:case 36293:return xw;case 36289:case 36303:case 36311:case 36292:return ww}}class Mw{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ew(e.type)}}class Sw{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yw(e.type)}}class bw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const gd=/(\w+)(\])?(\[|\.)?/g;function Yp(i,t){i.seq.push(t),i.map[t.id]=t}function Ew(i,t,e){const n=i.name,s=n.length;for(gd.lastIndex=0;;){const o=gd.exec(n),r=gd.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Yp(e,l===void 0?new Mw(a,i,t):new Sw(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new bw(a),Yp(e,h)),e=h}}}class Sc{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Ew(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function $p(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Tw=37297;let Aw=0;function Rw(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}function Cw(i){const t=He.getPrimaries(He.workingColorSpace),e=He.getPrimaries(i);let n;switch(t===e?n="":t===Dc&&e===Lc?n="LinearDisplayP3ToLinearSRGB":t===Lc&&e===Dc&&(n="LinearSRGBToLinearDisplayP3"),i){case Qs:case Gc:return[n,"LinearTransferOETF"];case we:case Lh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Zp(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Rw(i.getShaderSource(t),r)}else return s}function Pw(i,t){const e=Cw(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Iw(i,t){let e;switch(t){case Cg:e="Linear";break;case Pg:e="Reinhard";break;case Ig:e="Cineon";break;case Vm:e="ACESFilmic";break;case Dg:e="AgX";break;case Ug:e="Neutral";break;case Lg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const sc=new k;function Lw(){He.getLuminanceCoefficients(sc);const i=sc.x.toFixed(4),t=sc.y.toFixed(4),e=sc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(aa).join(`
`)}function Uw(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Nw(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function aa(i){return i!==""}function Kp(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Fw=/^[ \t]*#include +<([\w\d./]+)>/gm;function vh(i){return i.replace(Fw,Bw)}const Ow=new Map;function Bw(i,t){let e=ve[t];if(e===void 0){const n=Ow.get(t);if(n!==void 0)e=ve[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return vh(e)}const zw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jp(i){return i.replace(zw,kw)}function kw(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Qp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Hw(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===zm?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===km?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ds&&(t="SHADOWMAP_TYPE_VSM"),t}function Vw(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case fr:case pr:t="ENVMAP_TYPE_CUBE";break;case Vc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gw(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case pr:t="ENVMAP_MODE_REFRACTION";break}return t}function Ww(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Hm:t="ENVMAP_BLENDING_MULTIPLY";break;case Ag:t="ENVMAP_BLENDING_MIX";break;case Rg:t="ENVMAP_BLENDING_ADD";break}return t}function Xw(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function qw(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Hw(e),l=Vw(e),d=Gw(e),h=Ww(e),u=Xw(e),f=Dw(e),v=Uw(o),w=s.createProgram();let p,m,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(aa).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(aa).join(`
`),m.length>0&&(m+=`
`)):(p=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(aa).join(`
`),m=[Qp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ys?"#define TONE_MAPPING":"",e.toneMapping!==Ys?ve.tonemapping_pars_fragment:"",e.toneMapping!==Ys?Iw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ve.colorspace_pars_fragment,Pw("linearToOutputTexel",e.outputColorSpace),Lw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(aa).join(`
`)),r=vh(r),r=Kp(r,e),r=Jp(r,e),a=vh(a),a=Kp(a,e),a=Jp(a,e),r=jp(r),a=jp(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===mp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const S=M+p+r,T=M+m+a,N=$p(s,s.VERTEX_SHADER,S),D=$p(s,s.FRAGMENT_SHADER,T);s.attachShader(w,N),s.attachShader(w,D),e.index0AttributeName!==void 0?s.bindAttribLocation(w,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function P(x){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(w).trim(),I=s.getShaderInfoLog(N).trim(),B=s.getShaderInfoLog(D).trim();let Y=!0,G=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,w,N,D);else{const et=Zp(s,N,"vertex"),K=Zp(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+U+`
`+et+`
`+K)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(I===""||B==="")&&(G=!1);G&&(x.diagnostics={runnable:Y,programLog:U,vertexShader:{log:I,prefix:p},fragmentShader:{log:B,prefix:m}})}s.deleteShader(N),s.deleteShader(D),z=new Sc(s,w),V=Nw(s,w)}let z;this.getUniforms=function(){return z===void 0&&P(this),z};let V;this.getAttributes=function(){return V===void 0&&P(this),V};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(w,Tw)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Aw++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=N,this.fragmentShader=D,this}let Yw=0;class $w{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Zw(t),e.set(t,n)),n}}class Zw{constructor(t){this.id=Yw++,this.code=t,this.usedTimes=0}}function Kw(i,t,e,n,s,o,r){const a=new o1,c=new $w,l=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.reverseDepthBuffer,f=s.vertexTextures;let v=s.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,x,U,I,B){const Y=I.fog,G=B.geometry,et=_.isMeshStandardMaterial?I.environment:null,K=(_.isMeshStandardMaterial?e:t).get(_.envMap||et),mt=K&&K.mapping===Vc?K.image.height:null,Et=w[_.type];_.precision!==null&&(v=s.getMaxPrecision(_.precision),v!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",v,"instead."));const bt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,jt=bt!==void 0?bt.length:0;let ie=0;G.morphAttributes.position!==void 0&&(ie=1),G.morphAttributes.normal!==void 0&&(ie=2),G.morphAttributes.color!==void 0&&(ie=3);let ot,xt,Pt,Ut;if(Et){const le=Gi[Et];ot=le.vertexShader,xt=le.fragmentShader}else ot=_.vertexShader,xt=_.fragmentShader,c.update(_),Pt=c.getVertexShaderID(_),Ut=c.getFragmentShaderID(_);const se=i.getRenderTarget(),Kt=B.isInstancedMesh===!0,Ct=B.isBatchedMesh===!0,Dt=!!_.map,Vt=!!_.matcap,R=!!K,ut=!!_.aoMap,nt=!!_.lightMap,rt=!!_.bumpMap,ht=!!_.normalMap,Tt=!!_.displacementMap,It=!!_.emissiveMap,C=!!_.metalnessMap,b=!!_.roughnessMap,H=_.anisotropy>0,ct=_.clearcoat>0,wt=_.dispersion>0,dt=_.iridescence>0,kt=_.sheen>0,Lt=_.transmission>0,lt=H&&!!_.anisotropyMap,pe=ct&&!!_.clearcoatMap,At=ct&&!!_.clearcoatNormalMap,pt=ct&&!!_.clearcoatRoughnessMap,at=dt&&!!_.iridescenceMap,St=dt&&!!_.iridescenceThicknessMap,yt=kt&&!!_.sheenColorMap,qt=kt&&!!_.sheenRoughnessMap,Bt=!!_.specularMap,ue=!!_.specularColorMap,q=!!_.specularIntensityMap,Rt=Lt&&!!_.transmissionMap,Z=Lt&&!!_.thicknessMap,st=!!_.gradientMap,_t=!!_.alphaMap,tt=_.alphaTest>0,Mt=!!_.alphaHash,Gt=!!_.extensions;let ce=Ys;_.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(ce=i.toneMapping);const Zt={shaderID:Et,shaderType:_.type,shaderName:_.name,vertexShader:ot,fragmentShader:xt,defines:_.defines,customVertexShaderID:Pt,customFragmentShaderID:Ut,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:v,batching:Ct,batchingColor:Ct&&B._colorsTexture!==null,instancing:Kt,instancingColor:Kt&&B.instanceColor!==null,instancingMorph:Kt&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Qs,alphaToCoverage:!!_.alphaToCoverage,map:Dt,matcap:Vt,envMap:R,envMapMode:R&&K.mapping,envMapCubeUVHeight:mt,aoMap:ut,lightMap:nt,bumpMap:rt,normalMap:ht,displacementMap:f&&Tt,emissiveMap:It,normalMapObjectSpace:ht&&_.normalMapType===Vg,normalMapTangentSpace:ht&&_.normalMapType===t1,metalnessMap:C,roughnessMap:b,anisotropy:H,anisotropyMap:lt,clearcoat:ct,clearcoatMap:pe,clearcoatNormalMap:At,clearcoatRoughnessMap:pt,dispersion:wt,iridescence:dt,iridescenceMap:at,iridescenceThicknessMap:St,sheen:kt,sheenColorMap:yt,sheenRoughnessMap:qt,specularMap:Bt,specularColorMap:ue,specularIntensityMap:q,transmission:Lt,transmissionMap:Rt,thicknessMap:Z,gradientMap:st,opaque:_.transparent===!1&&_.blending===rr&&_.alphaToCoverage===!1,alphaMap:_t,alphaTest:tt,alphaHash:Mt,combine:_.combine,mapUv:Dt&&p(_.map.channel),aoMapUv:ut&&p(_.aoMap.channel),lightMapUv:nt&&p(_.lightMap.channel),bumpMapUv:rt&&p(_.bumpMap.channel),normalMapUv:ht&&p(_.normalMap.channel),displacementMapUv:Tt&&p(_.displacementMap.channel),emissiveMapUv:It&&p(_.emissiveMap.channel),metalnessMapUv:C&&p(_.metalnessMap.channel),roughnessMapUv:b&&p(_.roughnessMap.channel),anisotropyMapUv:lt&&p(_.anisotropyMap.channel),clearcoatMapUv:pe&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:At&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:St&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:qt&&p(_.sheenRoughnessMap.channel),specularMapUv:Bt&&p(_.specularMap.channel),specularColorMapUv:ue&&p(_.specularColorMap.channel),specularIntensityMapUv:q&&p(_.specularIntensityMap.channel),transmissionMapUv:Rt&&p(_.transmissionMap.channel),thicknessMapUv:Z&&p(_.thicknessMap.channel),alphaMapUv:_t&&p(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ht||H),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!G.attributes.uv&&(Dt||_t),fog:!!Y,useFog:_.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:u,skinning:B.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:jt,morphTextureStride:ie,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:Dt&&_.map.isVideoTexture===!0&&He.getTransfer(_.map.colorSpace)===on,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===ze,flipSided:_.side===Qn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Gt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&_.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt}function M(_){const x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(const U in _.defines)x.push(U),x.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(S(x,_),T(x,_),x.push(i.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function S(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function T(_,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.alphaToCoverage&&a.enable(20),_.push(a.mask)}function N(_){const x=w[_.type];let U;if(x){const I=Gi[x];U=d1.clone(I.uniforms)}else U=_.uniforms;return U}function D(_,x){let U;for(let I=0,B=d.length;I<B;I++){const Y=d[I];if(Y.cacheKey===x){U=Y,++U.usedTimes;break}}return U===void 0&&(U=new qw(i,x,_,o),d.push(U)),U}function P(_){if(--_.usedTimes===0){const x=d.indexOf(_);d[x]=d[d.length-1],d.pop(),_.destroy()}}function z(_){c.remove(_)}function V(){c.dispose()}return{getParameters:m,getProgramCacheKey:M,getUniforms:N,acquireProgram:D,releaseProgram:P,releaseShaderCache:z,programs:d,dispose:V}}function Jw(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function jw(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function tm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function em(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(h,u,f,v,w,p){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:u,material:f,groupOrder:v,renderOrder:h.renderOrder,z:w,group:p},i[t]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=f,m.groupOrder=v,m.renderOrder=h.renderOrder,m.z=w,m.group=p),t++,m}function a(h,u,f,v,w,p){const m=r(h,u,f,v,w,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(h,u,f,v,w,p){const m=r(h,u,f,v,w,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,u){e.length>1&&e.sort(h||jw),n.length>1&&n.sort(u||tm),s.length>1&&s.sort(u||tm)}function d(){for(let h=t,u=i.length;h<u;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:d,sort:l}}function Qw(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new em,i.set(n,[r])):s>=o.length?(r=new em,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function ty(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new oe};break;case"SpotLight":e={position:new k,direction:new k,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function ey(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let ny=0;function iy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function sy(i){const t=new ty,e=ey(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);const s=new k,o=new qe,r=new qe;function a(l){let d=0,h=0,u=0;for(let V=0;V<9;V++)n.probe[V].set(0,0,0);let f=0,v=0,w=0,p=0,m=0,M=0,S=0,T=0,N=0,D=0,P=0;l.sort(iy);for(let V=0,_=l.length;V<_;V++){const x=l[V],U=x.color,I=x.intensity,B=x.distance,Y=x.shadow&&x.shadow.map?x.shadow.map.texture:null;if(x.isAmbientLight)d+=U.r*I,h+=U.g*I,u+=U.b*I;else if(x.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(x.sh.coefficients[G],I);P++}else if(x.isDirectionalLight){const G=t.get(x);if(G.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){const et=x.shadow,K=e.get(x);K.shadowIntensity=et.intensity,K.shadowBias=et.bias,K.shadowNormalBias=et.normalBias,K.shadowRadius=et.radius,K.shadowMapSize=et.mapSize,n.directionalShadow[f]=K,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=x.shadow.matrix,M++}n.directional[f]=G,f++}else if(x.isSpotLight){const G=t.get(x);G.position.setFromMatrixPosition(x.matrixWorld),G.color.copy(U).multiplyScalar(I),G.distance=B,G.coneCos=Math.cos(x.angle),G.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),G.decay=x.decay,n.spot[w]=G;const et=x.shadow;if(x.map&&(n.spotLightMap[N]=x.map,N++,et.updateMatrices(x),x.castShadow&&D++),n.spotLightMatrix[w]=et.matrix,x.castShadow){const K=e.get(x);K.shadowIntensity=et.intensity,K.shadowBias=et.bias,K.shadowNormalBias=et.normalBias,K.shadowRadius=et.radius,K.shadowMapSize=et.mapSize,n.spotShadow[w]=K,n.spotShadowMap[w]=Y,T++}w++}else if(x.isRectAreaLight){const G=t.get(x);G.color.copy(U).multiplyScalar(I),G.halfWidth.set(x.width*.5,0,0),G.halfHeight.set(0,x.height*.5,0),n.rectArea[p]=G,p++}else if(x.isPointLight){const G=t.get(x);if(G.color.copy(x.color).multiplyScalar(x.intensity),G.distance=x.distance,G.decay=x.decay,x.castShadow){const et=x.shadow,K=e.get(x);K.shadowIntensity=et.intensity,K.shadowBias=et.bias,K.shadowNormalBias=et.normalBias,K.shadowRadius=et.radius,K.shadowMapSize=et.mapSize,K.shadowCameraNear=et.camera.near,K.shadowCameraFar=et.camera.far,n.pointShadow[v]=K,n.pointShadowMap[v]=Y,n.pointShadowMatrix[v]=x.shadow.matrix,S++}n.point[v]=G,v++}else if(x.isHemisphereLight){const G=t.get(x);G.skyColor.copy(x.color).multiplyScalar(I),G.groundColor.copy(x.groundColor).multiplyScalar(I),n.hemi[m]=G,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const z=n.hash;(z.directionalLength!==f||z.pointLength!==v||z.spotLength!==w||z.rectAreaLength!==p||z.hemiLength!==m||z.numDirectionalShadows!==M||z.numPointShadows!==S||z.numSpotShadows!==T||z.numSpotMaps!==N||z.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=w,n.rectArea.length=p,n.point.length=v,n.hemi.length=m,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=T+N-D,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=P,z.directionalLength=f,z.pointLength=v,z.spotLength=w,z.rectAreaLength=p,z.hemiLength=m,z.numDirectionalShadows=M,z.numPointShadows=S,z.numSpotShadows=T,z.numSpotMaps=N,z.numLightProbes=P,n.version=ny++)}function c(l,d){let h=0,u=0,f=0,v=0,w=0;const p=d.matrixWorldInverse;for(let m=0,M=l.length;m<M;m++){const S=l[m];if(S.isDirectionalLight){const T=n.directional[h];T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),h++}else if(S.isSpotLight){const T=n.spot[f];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),f++}else if(S.isRectAreaLight){const T=n.rectArea[v];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),r.identity(),o.copy(S.matrixWorld),o.premultiply(p),r.extractRotation(o),T.halfWidth.set(S.width*.5,0,0),T.halfHeight.set(0,S.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),v++}else if(S.isPointLight){const T=n.point[u];T.position.setFromMatrixPosition(S.matrixWorld),T.position.applyMatrix4(p),u++}else if(S.isHemisphereLight){const T=n.hemi[w];T.direction.setFromMatrixPosition(S.matrixWorld),T.direction.transformDirection(p),w++}}}return{setup:a,setupView:c,state:n}}function nm(i){const t=new sy(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function o(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function oy(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new nm(i),t.set(s,[a])):o>=r.length?(a=new nm(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class ry extends yr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ay extends yr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const cy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ly=`uniform sampler2D shadow_pass;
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
}`;function dy(i,t,e){let n=new Nh;const s=new Ht,o=new Ht,r=new Ge,a=new ry({depthPacking:Hg}),c=new ay,l={},d=e.maxTextureSize,h={[Ks]:Qn,[Qn]:Ks,[ze]:ze},u=new $i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:cy,fragmentShader:ly}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const v=new In;v.setAttribute("position",new wi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new g(v,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zm;let m=this.type;this.render=function(D,P,z){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||D.length===0)return;const V=i.getRenderTarget(),_=i.getActiveCubeFace(),x=i.getActiveMipmapLevel(),U=i.state;U.setBlending(qs),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const I=m!==ds&&this.type===ds,B=m===ds&&this.type!==ds;for(let Y=0,G=D.length;Y<G;Y++){const et=D[Y],K=et.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);const mt=K.getFrameExtents();if(s.multiply(mt),o.copy(K.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/mt.x),s.x=o.x*mt.x,K.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/mt.y),s.y=o.y*mt.y,K.mapSize.y=o.y)),K.map===null||I===!0||B===!0){const bt=this.type!==ds?{minFilter:xi,magFilter:xi}:{};K.map!==null&&K.map.dispose(),K.map=new Js(s.x,s.y,bt),K.map.texture.name=et.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();const Et=K.getViewportCount();for(let bt=0;bt<Et;bt++){const jt=K.getViewport(bt);r.set(o.x*jt.x,o.y*jt.y,o.x*jt.z,o.y*jt.w),U.viewport(r),K.updateMatrices(et,bt),n=K.getFrustum(),T(P,z,K.camera,et,this.type)}K.isPointLightShadow!==!0&&this.type===ds&&M(K,z),K.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(V,_,x)};function M(D,P){const z=t.update(w);u.defines.VSM_SAMPLES!==D.blurSamples&&(u.defines.VSM_SAMPLES=D.blurSamples,f.defines.VSM_SAMPLES=D.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Js(s.x,s.y)),u.uniforms.shadow_pass.value=D.map.texture,u.uniforms.resolution.value=D.mapSize,u.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(P,null,z,u,w,null),f.uniforms.shadow_pass.value=D.mapPass.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(P,null,z,f,w,null)}function S(D,P,z,V){let _=null;const x=z.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(x!==void 0)_=x;else if(_=z.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const U=_.uuid,I=P.uuid;let B=l[U];B===void 0&&(B={},l[U]=B);let Y=B[I];Y===void 0&&(Y=_.clone(),B[I]=Y,P.addEventListener("dispose",N)),_=Y}if(_.visible=P.visible,_.wireframe=P.wireframe,V===ds?_.side=P.shadowSide!==null?P.shadowSide:P.side:_.side=P.shadowSide!==null?P.shadowSide:h[P.side],_.alphaMap=P.alphaMap,_.alphaTest=P.alphaTest,_.map=P.map,_.clipShadows=P.clipShadows,_.clippingPlanes=P.clippingPlanes,_.clipIntersection=P.clipIntersection,_.displacementMap=P.displacementMap,_.displacementScale=P.displacementScale,_.displacementBias=P.displacementBias,_.wireframeLinewidth=P.wireframeLinewidth,_.linewidth=P.linewidth,z.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const U=i.properties.get(_);U.light=z}return _}function T(D,P,z,V,_){if(D.visible===!1)return;if(D.layers.test(P.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&_===ds)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,D.matrixWorld);const I=t.update(D),B=D.material;if(Array.isArray(B)){const Y=I.groups;for(let G=0,et=Y.length;G<et;G++){const K=Y[G],mt=B[K.materialIndex];if(mt&&mt.visible){const Et=S(D,mt,V,_);D.onBeforeShadow(i,D,P,z,I,Et,K),i.renderBufferDirect(z,null,I,Et,D,K),D.onAfterShadow(i,D,P,z,I,Et,K)}}}else if(B.visible){const Y=S(D,B,V,_);D.onBeforeShadow(i,D,P,z,I,Y,null),i.renderBufferDirect(z,null,I,Y,D,null),D.onAfterShadow(i,D,P,z,I,Y,null)}}const U=D.children;for(let I=0,B=U.length;I<B;I++)T(U[I],P,z,V,_)}function N(D){D.target.removeEventListener("dispose",N);for(const z in l){const V=l[z],_=D.target.uuid;_ in V&&(V[_].dispose(),delete V[_])}}}const hy={[Ud]:Nd,[Fd]:zd,[Od]:kd,[ur]:Bd,[Nd]:Ud,[zd]:Fd,[kd]:Od,[Bd]:ur};function uy(i){function t(){let q=!1;const Rt=new Ge;let Z=null;const st=new Ge(0,0,0,0);return{setMask:function(_t){Z!==_t&&!q&&(i.colorMask(_t,_t,_t,_t),Z=_t)},setLocked:function(_t){q=_t},setClear:function(_t,tt,Mt,Gt,ce){ce===!0&&(_t*=Gt,tt*=Gt,Mt*=Gt),Rt.set(_t,tt,Mt,Gt),st.equals(Rt)===!1&&(i.clearColor(_t,tt,Mt,Gt),st.copy(Rt))},reset:function(){q=!1,Z=null,st.set(-1,0,0,0)}}}function e(){let q=!1,Rt=!1,Z=null,st=null,_t=null;return{setReversed:function(tt){Rt=tt},setTest:function(tt){tt?Pt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(tt){Z!==tt&&!q&&(i.depthMask(tt),Z=tt)},setFunc:function(tt){if(Rt&&(tt=hy[tt]),st!==tt){switch(tt){case Ud:i.depthFunc(i.NEVER);break;case Nd:i.depthFunc(i.ALWAYS);break;case Fd:i.depthFunc(i.LESS);break;case ur:i.depthFunc(i.LEQUAL);break;case Od:i.depthFunc(i.EQUAL);break;case Bd:i.depthFunc(i.GEQUAL);break;case zd:i.depthFunc(i.GREATER);break;case kd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=tt}},setLocked:function(tt){q=tt},setClear:function(tt){_t!==tt&&(i.clearDepth(tt),_t=tt)},reset:function(){q=!1,Z=null,st=null,_t=null}}}function n(){let q=!1,Rt=null,Z=null,st=null,_t=null,tt=null,Mt=null,Gt=null,ce=null;return{setTest:function(Zt){q||(Zt?Pt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Zt){Rt!==Zt&&!q&&(i.stencilMask(Zt),Rt=Zt)},setFunc:function(Zt,le,nn){(Z!==Zt||st!==le||_t!==nn)&&(i.stencilFunc(Zt,le,nn),Z=Zt,st=le,_t=nn)},setOp:function(Zt,le,nn){(tt!==Zt||Mt!==le||Gt!==nn)&&(i.stencilOp(Zt,le,nn),tt=Zt,Mt=le,Gt=nn)},setLocked:function(Zt){q=Zt},setClear:function(Zt){ce!==Zt&&(i.clearStencil(Zt),ce=Zt)},reset:function(){q=!1,Rt=null,Z=null,st=null,_t=null,tt=null,Mt=null,Gt=null,ce=null}}}const s=new t,o=new e,r=new n,a=new WeakMap,c=new WeakMap;let l={},d={},h=new WeakMap,u=[],f=null,v=!1,w=null,p=null,m=null,M=null,S=null,T=null,N=null,D=new oe(0,0,0),P=0,z=!1,V=null,_=null,x=null,U=null,I=null;const B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,G=0;const et=i.getParameter(i.VERSION);et.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(et)[1]),Y=G>=1):et.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(et)[1]),Y=G>=2);let K=null,mt={};const Et=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),jt=new Ge().fromArray(Et),ie=new Ge().fromArray(bt);function ot(q,Rt,Z,st){const _t=new Uint8Array(4),tt=i.createTexture();i.bindTexture(q,tt),i.texParameteri(q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<Z;Mt++)q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(Rt+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return tt}const xt={};xt[i.TEXTURE_2D]=ot(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=ot(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=ot(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=ot(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),Pt(i.DEPTH_TEST),o.setFunc(ur),nt(!1),rt(hp),Pt(i.CULL_FACE),R(qs);function Pt(q){l[q]!==!0&&(i.enable(q),l[q]=!0)}function Ut(q){l[q]!==!1&&(i.disable(q),l[q]=!1)}function se(q,Rt){return d[q]!==Rt?(i.bindFramebuffer(q,Rt),d[q]=Rt,q===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Rt),q===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function Kt(q,Rt){let Z=u,st=!1;if(q){Z=h.get(Rt),Z===void 0&&(Z=[],h.set(Rt,Z));const _t=q.textures;if(Z.length!==_t.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,Mt=_t.length;tt<Mt;tt++)Z[tt]=i.COLOR_ATTACHMENT0+tt;Z.length=_t.length,st=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,st=!0);st&&i.drawBuffers(Z)}function Ct(q){return f!==q?(i.useProgram(q),f=q,!0):!1}const Dt={[xo]:i.FUNC_ADD,[dg]:i.FUNC_SUBTRACT,[hg]:i.FUNC_REVERSE_SUBTRACT};Dt[ug]=i.MIN,Dt[fg]=i.MAX;const Vt={[pg]:i.ZERO,[mg]:i.ONE,[gg]:i.SRC_COLOR,[Ld]:i.SRC_ALPHA,[Mg]:i.SRC_ALPHA_SATURATE,[wg]:i.DST_COLOR,[vg]:i.DST_ALPHA,[_g]:i.ONE_MINUS_SRC_COLOR,[Dd]:i.ONE_MINUS_SRC_ALPHA,[yg]:i.ONE_MINUS_DST_COLOR,[xg]:i.ONE_MINUS_DST_ALPHA,[Sg]:i.CONSTANT_COLOR,[bg]:i.ONE_MINUS_CONSTANT_COLOR,[Eg]:i.CONSTANT_ALPHA,[Tg]:i.ONE_MINUS_CONSTANT_ALPHA};function R(q,Rt,Z,st,_t,tt,Mt,Gt,ce,Zt){if(q===qs){v===!0&&(Ut(i.BLEND),v=!1);return}if(v===!1&&(Pt(i.BLEND),v=!0),q!==lg){if(q!==w||Zt!==z){if((p!==xo||S!==xo)&&(i.blendEquation(i.FUNC_ADD),p=xo,S=xo),Zt)switch(q){case rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hr:i.blendFunc(i.ONE,i.ONE);break;case up:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fp:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}else switch(q){case rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case up:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fp:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",q);break}m=null,M=null,T=null,N=null,D.set(0,0,0),P=0,w=q,z=Zt}return}_t=_t||Rt,tt=tt||Z,Mt=Mt||st,(Rt!==p||_t!==S)&&(i.blendEquationSeparate(Dt[Rt],Dt[_t]),p=Rt,S=_t),(Z!==m||st!==M||tt!==T||Mt!==N)&&(i.blendFuncSeparate(Vt[Z],Vt[st],Vt[tt],Vt[Mt]),m=Z,M=st,T=tt,N=Mt),(Gt.equals(D)===!1||ce!==P)&&(i.blendColor(Gt.r,Gt.g,Gt.b,ce),D.copy(Gt),P=ce),w=q,z=!1}function ut(q,Rt){q.side===ze?Ut(i.CULL_FACE):Pt(i.CULL_FACE);let Z=q.side===Qn;Rt&&(Z=!Z),nt(Z),q.blending===rr&&q.transparent===!1?R(qs):R(q.blending,q.blendEquation,q.blendSrc,q.blendDst,q.blendEquationAlpha,q.blendSrcAlpha,q.blendDstAlpha,q.blendColor,q.blendAlpha,q.premultipliedAlpha),o.setFunc(q.depthFunc),o.setTest(q.depthTest),o.setMask(q.depthWrite),s.setMask(q.colorWrite);const st=q.stencilWrite;r.setTest(st),st&&(r.setMask(q.stencilWriteMask),r.setFunc(q.stencilFunc,q.stencilRef,q.stencilFuncMask),r.setOp(q.stencilFail,q.stencilZFail,q.stencilZPass)),Tt(q.polygonOffset,q.polygonOffsetFactor,q.polygonOffsetUnits),q.alphaToCoverage===!0?Pt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(q){V!==q&&(q?i.frontFace(i.CW):i.frontFace(i.CCW),V=q)}function rt(q){q!==ag?(Pt(i.CULL_FACE),q!==_&&(q===hp?i.cullFace(i.BACK):q===cg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),_=q}function ht(q){q!==x&&(Y&&i.lineWidth(q),x=q)}function Tt(q,Rt,Z){q?(Pt(i.POLYGON_OFFSET_FILL),(U!==Rt||I!==Z)&&(i.polygonOffset(Rt,Z),U=Rt,I=Z)):Ut(i.POLYGON_OFFSET_FILL)}function It(q){q?Pt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function C(q){q===void 0&&(q=i.TEXTURE0+B-1),K!==q&&(i.activeTexture(q),K=q)}function b(q,Rt,Z){Z===void 0&&(K===null?Z=i.TEXTURE0+B-1:Z=K);let st=mt[Z];st===void 0&&(st={type:void 0,texture:void 0},mt[Z]=st),(st.type!==q||st.texture!==Rt)&&(K!==Z&&(i.activeTexture(Z),K=Z),i.bindTexture(q,Rt||xt[q]),st.type=q,st.texture=Rt)}function H(){const q=mt[K];q!==void 0&&q.type!==void 0&&(i.bindTexture(q.type,null),q.type=void 0,q.texture=void 0)}function ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function wt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function dt(){try{i.texSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function kt(){try{i.texSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function Lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function lt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pe(){try{i.texStorage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function At(){try{i.texStorage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function pt(){try{i.texImage2D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function at(){try{i.texImage3D.apply(i,arguments)}catch(q){console.error("THREE.WebGLState:",q)}}function St(q){jt.equals(q)===!1&&(i.scissor(q.x,q.y,q.z,q.w),jt.copy(q))}function yt(q){ie.equals(q)===!1&&(i.viewport(q.x,q.y,q.z,q.w),ie.copy(q))}function qt(q,Rt){let Z=c.get(Rt);Z===void 0&&(Z=new WeakMap,c.set(Rt,Z));let st=Z.get(q);st===void 0&&(st=i.getUniformBlockIndex(Rt,q.name),Z.set(q,st))}function Bt(q,Rt){const st=c.get(Rt).get(q);a.get(Rt)!==st&&(i.uniformBlockBinding(Rt,st,q.__bindingPointIndex),a.set(Rt,st))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},K=null,mt={},d={},h=new WeakMap,u=[],f=null,v=!1,w=null,p=null,m=null,M=null,S=null,T=null,N=null,D=new oe(0,0,0),P=0,z=!1,V=null,_=null,x=null,U=null,I=null,jt.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:Pt,disable:Ut,bindFramebuffer:se,drawBuffers:Kt,useProgram:Ct,setBlending:R,setMaterial:ut,setFlipSided:nt,setCullFace:rt,setLineWidth:ht,setPolygonOffset:Tt,setScissorTest:It,activeTexture:C,bindTexture:b,unbindTexture:H,compressedTexImage2D:ct,compressedTexImage3D:wt,texImage2D:pt,texImage3D:at,updateUBOMapping:qt,uniformBlockBinding:Bt,texStorage2D:pe,texStorage3D:At,texSubImage2D:dt,texSubImage3D:kt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:lt,scissor:St,viewport:yt,reset:ue}}function im(i,t,e,n){const s=fy(n);switch(e){case Ym:return i*t;case Zm:return i*t;case Km:return i*t*2;case Jm:return i*t/s.components*s.byteLength;case Rh:return i*t/s.components*s.byteLength;case jm:return i*t*2/s.components*s.byteLength;case Ch:return i*t*2/s.components*s.byteLength;case $m:return i*t*3/s.components*s.byteLength;case Di:return i*t*4/s.components*s.byteLength;case Ph:return i*t*4/s.components*s.byteLength;case _c:case vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xc:case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xd:case Yd:return Math.max(i,16)*Math.max(t,8)/4;case Wd:case qd:return Math.max(i,8)*Math.max(t,8)/2;case $d:case Zd:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Kd:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jd:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jd:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qd:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case eh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ih:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case oh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ah:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ch:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case yc:case hh:case uh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Qm:case fh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ph:case mh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function fy(i){switch(i){case _s:case Wm:return{byteLength:1,components:1};case ga:case Xm:case wr:return{byteLength:2,components:1};case Th:case Ah:return{byteLength:2,components:4};case So:case Eh:case hs:return{byteLength:4,components:1};case qm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function py(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ht,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(C,b){return f?new OffscreenCanvas(C,b):_a("canvas")}function w(C,b,H){let ct=1;const wt=It(C);if((wt.width>H||wt.height>H)&&(ct=H/Math.max(wt.width,wt.height)),ct<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const dt=Math.floor(ct*wt.width),kt=Math.floor(ct*wt.height);h===void 0&&(h=v(dt,kt));const Lt=b?v(dt,kt):h;return Lt.width=dt,Lt.height=kt,Lt.getContext("2d").drawImage(C,0,0,dt,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+wt.width+"x"+wt.height+") to ("+dt+"x"+kt+")."),Lt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+wt.width+"x"+wt.height+")."),C;return C}function p(C){return C.generateMipmaps&&C.minFilter!==xi&&C.minFilter!==Ii}function m(C){i.generateMipmap(C)}function M(C,b,H,ct,wt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let dt=b;if(b===i.RED&&(H===i.FLOAT&&(dt=i.R32F),H===i.HALF_FLOAT&&(dt=i.R16F),H===i.UNSIGNED_BYTE&&(dt=i.R8)),b===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(dt=i.R8UI),H===i.UNSIGNED_SHORT&&(dt=i.R16UI),H===i.UNSIGNED_INT&&(dt=i.R32UI),H===i.BYTE&&(dt=i.R8I),H===i.SHORT&&(dt=i.R16I),H===i.INT&&(dt=i.R32I)),b===i.RG&&(H===i.FLOAT&&(dt=i.RG32F),H===i.HALF_FLOAT&&(dt=i.RG16F),H===i.UNSIGNED_BYTE&&(dt=i.RG8)),b===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(dt=i.RG8UI),H===i.UNSIGNED_SHORT&&(dt=i.RG16UI),H===i.UNSIGNED_INT&&(dt=i.RG32UI),H===i.BYTE&&(dt=i.RG8I),H===i.SHORT&&(dt=i.RG16I),H===i.INT&&(dt=i.RG32I)),b===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),H===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),H===i.UNSIGNED_INT&&(dt=i.RGB32UI),H===i.BYTE&&(dt=i.RGB8I),H===i.SHORT&&(dt=i.RGB16I),H===i.INT&&(dt=i.RGB32I)),b===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),H===i.UNSIGNED_INT&&(dt=i.RGBA32UI),H===i.BYTE&&(dt=i.RGBA8I),H===i.SHORT&&(dt=i.RGBA16I),H===i.INT&&(dt=i.RGBA32I)),b===i.RGB&&H===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),b===i.RGBA){const kt=wt?Ic:He.getTransfer(ct);H===i.FLOAT&&(dt=i.RGBA32F),H===i.HALF_FLOAT&&(dt=i.RGBA16F),H===i.UNSIGNED_BYTE&&(dt=kt===on?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function S(C,b){let H;return C?b===null||b===So||b===mr?H=i.DEPTH24_STENCIL8:b===hs?H=i.DEPTH32F_STENCIL8:b===ga&&(H=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===So||b===mr?H=i.DEPTH_COMPONENT24:b===hs?H=i.DEPTH_COMPONENT32F:b===ga&&(H=i.DEPTH_COMPONENT16),H}function T(C,b){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==xi&&C.minFilter!==Ii?Math.log2(Math.max(b.width,b.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?b.mipmaps.length:1}function N(C){const b=C.target;b.removeEventListener("dispose",N),P(b),b.isVideoTexture&&d.delete(b)}function D(C){const b=C.target;b.removeEventListener("dispose",D),V(b)}function P(C){const b=n.get(C);if(b.__webglInit===void 0)return;const H=C.source,ct=u.get(H);if(ct){const wt=ct[b.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&z(C),Object.keys(ct).length===0&&u.delete(H)}n.remove(C)}function z(C){const b=n.get(C);i.deleteTexture(b.__webglTexture);const H=C.source,ct=u.get(H);delete ct[b.__cacheKey],r.memory.textures--}function V(C){const b=n.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(b.__webglFramebuffer[ct]))for(let wt=0;wt<b.__webglFramebuffer[ct].length;wt++)i.deleteFramebuffer(b.__webglFramebuffer[ct][wt]);else i.deleteFramebuffer(b.__webglFramebuffer[ct]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ct])}else{if(Array.isArray(b.__webglFramebuffer))for(let ct=0;ct<b.__webglFramebuffer.length;ct++)i.deleteFramebuffer(b.__webglFramebuffer[ct]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ct=0;ct<b.__webglColorRenderbuffer.length;ct++)b.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ct]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const H=C.textures;for(let ct=0,wt=H.length;ct<wt;ct++){const dt=n.get(H[ct]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),r.memory.textures--),n.remove(H[ct])}n.remove(C)}let _=0;function x(){_=0}function U(){const C=_;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),_+=1,C}function I(C){const b=[];return b.push(C.wrapS),b.push(C.wrapT),b.push(C.wrapR||0),b.push(C.magFilter),b.push(C.minFilter),b.push(C.anisotropy),b.push(C.internalFormat),b.push(C.format),b.push(C.type),b.push(C.generateMipmaps),b.push(C.premultiplyAlpha),b.push(C.flipY),b.push(C.unpackAlignment),b.push(C.colorSpace),b.join()}function B(C,b){const H=n.get(C);if(C.isVideoTexture&&ht(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){const ct=C.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(H,C,b);return}}e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+b)}function Y(C,b){const H=n.get(C);if(C.version>0&&H.__version!==C.version){ie(H,C,b);return}e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+b)}function G(C,b){const H=n.get(C);if(C.version>0&&H.__version!==C.version){ie(H,C,b);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+b)}function et(C,b){const H=n.get(C);if(C.version>0&&H.__version!==C.version){ot(H,C,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+b)}const K={[Ve]:i.REPEAT,[kn]:i.CLAMP_TO_EDGE,[Gd]:i.MIRRORED_REPEAT},mt={[xi]:i.NEAREST,[Ng]:i.NEAREST_MIPMAP_NEAREST,[Ba]:i.NEAREST_MIPMAP_LINEAR,[Ii]:i.LINEAR,[Vl]:i.LINEAR_MIPMAP_NEAREST,[yo]:i.LINEAR_MIPMAP_LINEAR},Et={[Gg]:i.NEVER,[Zg]:i.ALWAYS,[Wg]:i.LESS,[e1]:i.LEQUAL,[Xg]:i.EQUAL,[$g]:i.GEQUAL,[qg]:i.GREATER,[Yg]:i.NOTEQUAL};function bt(C,b){if(b.type===hs&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===Ii||b.magFilter===Vl||b.magFilter===Ba||b.magFilter===yo||b.minFilter===Ii||b.minFilter===Vl||b.minFilter===Ba||b.minFilter===yo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,K[b.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,K[b.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,K[b.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,mt[b.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,mt[b.minFilter]),b.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Et[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===xi||b.minFilter!==Ba&&b.minFilter!==yo||b.type===hs&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function jt(C,b){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,b.addEventListener("dispose",N));const ct=b.source;let wt=u.get(ct);wt===void 0&&(wt={},u.set(ct,wt));const dt=I(b);if(dt!==C.__cacheKey){wt[dt]===void 0&&(wt[dt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,H=!0),wt[dt].usedTimes++;const kt=wt[C.__cacheKey];kt!==void 0&&(wt[C.__cacheKey].usedTimes--,kt.usedTimes===0&&z(b)),C.__cacheKey=dt,C.__webglTexture=wt[dt].texture}return H}function ie(C,b,H){let ct=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ct=i.TEXTURE_3D);const wt=jt(C,b),dt=b.source;e.bindTexture(ct,C.__webglTexture,i.TEXTURE0+H);const kt=n.get(dt);if(dt.version!==kt.__version||wt===!0){e.activeTexture(i.TEXTURE0+H);const Lt=He.getPrimaries(He.workingColorSpace),lt=b.colorSpace===Xs?null:He.getPrimaries(b.colorSpace),pe=b.colorSpace===Xs||Lt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let At=w(b.image,!1,s.maxTextureSize);At=Tt(b,At);const pt=o.convert(b.format,b.colorSpace),at=o.convert(b.type);let St=M(b.internalFormat,pt,at,b.colorSpace,b.isVideoTexture);bt(ct,b);let yt;const qt=b.mipmaps,Bt=b.isVideoTexture!==!0,ue=kt.__version===void 0||wt===!0,q=dt.dataReady,Rt=T(b,At);if(b.isDepthTexture)St=S(b.format===gr,b.type),ue&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,St,At.width,At.height):e.texImage2D(i.TEXTURE_2D,0,St,At.width,At.height,0,pt,at,null));else if(b.isDataTexture)if(qt.length>0){Bt&&ue&&e.texStorage2D(i.TEXTURE_2D,Rt,St,qt[0].width,qt[0].height);for(let Z=0,st=qt.length;Z<st;Z++)yt=qt[Z],Bt?q&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,yt.width,yt.height,pt,at,yt.data):e.texImage2D(i.TEXTURE_2D,Z,St,yt.width,yt.height,0,pt,at,yt.data);b.generateMipmaps=!1}else Bt?(ue&&e.texStorage2D(i.TEXTURE_2D,Rt,St,At.width,At.height),q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At.width,At.height,pt,at,At.data)):e.texImage2D(i.TEXTURE_2D,0,St,At.width,At.height,0,pt,at,At.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Bt&&ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,St,qt[0].width,qt[0].height,At.depth);for(let Z=0,st=qt.length;Z<st;Z++)if(yt=qt[Z],b.format!==Di)if(pt!==null)if(Bt){if(q)if(b.layerUpdates.size>0){const _t=im(yt.width,yt.height,b.format,b.type);for(const tt of b.layerUpdates){const Mt=yt.data.subarray(tt*_t/yt.data.BYTES_PER_ELEMENT,(tt+1)*_t/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,tt,yt.width,yt.height,1,pt,Mt,0,0)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,yt.width,yt.height,At.depth,pt,yt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,St,yt.width,yt.height,At.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,yt.width,yt.height,At.depth,pt,at,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Z,St,yt.width,yt.height,At.depth,0,pt,at,yt.data)}else{Bt&&ue&&e.texStorage2D(i.TEXTURE_2D,Rt,St,qt[0].width,qt[0].height);for(let Z=0,st=qt.length;Z<st;Z++)yt=qt[Z],b.format!==Di?pt!==null?Bt?q&&e.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,yt.width,yt.height,pt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,Z,St,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?q&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,yt.width,yt.height,pt,at,yt.data):e.texImage2D(i.TEXTURE_2D,Z,St,yt.width,yt.height,0,pt,at,yt.data)}else if(b.isDataArrayTexture)if(Bt){if(ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,St,At.width,At.height,At.depth),q)if(b.layerUpdates.size>0){const Z=im(At.width,At.height,b.format,b.type);for(const st of b.layerUpdates){const _t=At.data.subarray(st*Z/At.data.BYTES_PER_ELEMENT,(st+1)*Z/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,At.width,At.height,1,pt,at,_t)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,pt,at,At.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,At.width,At.height,At.depth,0,pt,at,At.data);else if(b.isData3DTexture)Bt?(ue&&e.texStorage3D(i.TEXTURE_3D,Rt,St,At.width,At.height,At.depth),q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,pt,at,At.data)):e.texImage3D(i.TEXTURE_3D,0,St,At.width,At.height,At.depth,0,pt,at,At.data);else if(b.isFramebufferTexture){if(ue)if(Bt)e.texStorage2D(i.TEXTURE_2D,Rt,St,At.width,At.height);else{let Z=At.width,st=At.height;for(let _t=0;_t<Rt;_t++)e.texImage2D(i.TEXTURE_2D,_t,St,Z,st,0,pt,at,null),Z>>=1,st>>=1}}else if(qt.length>0){if(Bt&&ue){const Z=It(qt[0]);e.texStorage2D(i.TEXTURE_2D,Rt,St,Z.width,Z.height)}for(let Z=0,st=qt.length;Z<st;Z++)yt=qt[Z],Bt?q&&e.texSubImage2D(i.TEXTURE_2D,Z,0,0,pt,at,yt):e.texImage2D(i.TEXTURE_2D,Z,St,pt,at,yt);b.generateMipmaps=!1}else if(Bt){if(ue){const Z=It(At);e.texStorage2D(i.TEXTURE_2D,Rt,St,Z.width,Z.height)}q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,at,At)}else e.texImage2D(i.TEXTURE_2D,0,St,pt,at,At);p(b)&&m(ct),kt.__version=dt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function ot(C,b,H){if(b.image.length!==6)return;const ct=jt(C,b),wt=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);const dt=n.get(wt);if(wt.version!==dt.__version||ct===!0){e.activeTexture(i.TEXTURE0+H);const kt=He.getPrimaries(He.workingColorSpace),Lt=b.colorSpace===Xs?null:He.getPrimaries(b.colorSpace),lt=b.colorSpace===Xs||kt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);const pe=b.isCompressedTexture||b.image[0].isCompressedTexture,At=b.image[0]&&b.image[0].isDataTexture,pt=[];for(let st=0;st<6;st++)!pe&&!At?pt[st]=w(b.image[st],!0,s.maxCubemapSize):pt[st]=At?b.image[st].image:b.image[st],pt[st]=Tt(b,pt[st]);const at=pt[0],St=o.convert(b.format,b.colorSpace),yt=o.convert(b.type),qt=M(b.internalFormat,St,yt,b.colorSpace),Bt=b.isVideoTexture!==!0,ue=dt.__version===void 0||ct===!0,q=wt.dataReady;let Rt=T(b,at);bt(i.TEXTURE_CUBE_MAP,b);let Z;if(pe){Bt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,qt,at.width,at.height);for(let st=0;st<6;st++){Z=pt[st].mipmaps;for(let _t=0;_t<Z.length;_t++){const tt=Z[_t];b.format!==Di?St!==null?Bt?q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,_t,0,0,tt.width,tt.height,St,tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,_t,qt,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,_t,0,0,tt.width,tt.height,St,yt,tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,_t,qt,tt.width,tt.height,0,St,yt,tt.data)}}}else{if(Z=b.mipmaps,Bt&&ue){Z.length>0&&Rt++;const st=It(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,qt,st.width,st.height)}for(let st=0;st<6;st++)if(At){Bt?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,pt[st].width,pt[st].height,St,yt,pt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,qt,pt[st].width,pt[st].height,0,St,yt,pt[st].data);for(let _t=0;_t<Z.length;_t++){const Mt=Z[_t].image[st].image;Bt?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,_t+1,0,0,Mt.width,Mt.height,St,yt,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,_t+1,qt,Mt.width,Mt.height,0,St,yt,Mt.data)}}else{Bt?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,St,yt,pt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,qt,St,yt,pt[st]);for(let _t=0;_t<Z.length;_t++){const tt=Z[_t];Bt?q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,_t+1,0,0,St,yt,tt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,_t+1,qt,St,yt,tt.image[st])}}}p(b)&&m(i.TEXTURE_CUBE_MAP),dt.__version=wt.version,b.onUpdate&&b.onUpdate(b)}C.__version=b.version}function xt(C,b,H,ct,wt,dt){const kt=o.convert(H.format,H.colorSpace),Lt=o.convert(H.type),lt=M(H.internalFormat,kt,Lt,H.colorSpace);if(!n.get(b).__hasExternalTextures){const At=Math.max(1,b.width>>dt),pt=Math.max(1,b.height>>dt);wt===i.TEXTURE_3D||wt===i.TEXTURE_2D_ARRAY?e.texImage3D(wt,dt,lt,At,pt,b.depth,0,kt,Lt,null):e.texImage2D(wt,dt,lt,At,pt,0,kt,Lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),rt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,wt,n.get(H).__webglTexture,0,nt(b)):(wt===i.TEXTURE_2D||wt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,wt,n.get(H).__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(C,b,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),b.depthBuffer){const ct=b.depthTexture,wt=ct&&ct.isDepthTexture?ct.type:null,dt=S(b.stencilBuffer,wt),kt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=nt(b);rt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,dt,b.width,b.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,dt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,dt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,C)}else{const ct=b.textures;for(let wt=0;wt<ct.length;wt++){const dt=ct[wt],kt=o.convert(dt.format,dt.colorSpace),Lt=o.convert(dt.type),lt=M(dt.internalFormat,kt,Lt,dt.colorSpace),pe=nt(b);H&&rt(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,lt,b.width,b.height):rt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,lt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,lt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(C,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(b.depthTexture).__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),B(b.depthTexture,0);const ct=n.get(b.depthTexture).__webglTexture,wt=nt(b);if(b.depthTexture.format===ar)rt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,wt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(b.depthTexture.format===gr)rt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,wt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function se(C){const b=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==C.depthTexture){const ct=C.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ct){const wt=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ct.removeEventListener("dispose",wt)};ct.addEventListener("dispose",wt),b.__depthDisposeCallback=wt}b.__boundDepthTexture=ct}if(C.depthTexture&&!b.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Ut(b.__webglFramebuffer,C)}else if(H){b.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ct]),b.__webglDepthbuffer[ct]===void 0)b.__webglDepthbuffer[ct]=i.createRenderbuffer(),Pt(b.__webglDepthbuffer[ct],C,!1);else{const wt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=b.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,dt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Pt(b.__webglDepthbuffer,C,!1);else{const ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Kt(C,b,H){const ct=n.get(C);b!==void 0&&xt(ct.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&se(C)}function Ct(C){const b=C.texture,H=n.get(C),ct=n.get(b);C.addEventListener("dispose",D);const wt=C.textures,dt=C.isWebGLCubeRenderTarget===!0,kt=wt.length>1;if(kt||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=b.version,r.memory.textures++),dt){H.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer[Lt]=[];for(let lt=0;lt<b.mipmaps.length;lt++)H.__webglFramebuffer[Lt][lt]=i.createFramebuffer()}else H.__webglFramebuffer[Lt]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){H.__webglFramebuffer=[];for(let Lt=0;Lt<b.mipmaps.length;Lt++)H.__webglFramebuffer[Lt]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(kt)for(let Lt=0,lt=wt.length;Lt<lt;Lt++){const pe=n.get(wt[Lt]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&rt(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let Lt=0;Lt<wt.length;Lt++){const lt=wt[Lt];H.__webglColorRenderbuffer[Lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[Lt]);const pe=o.convert(lt.format,lt.colorSpace),At=o.convert(lt.type),pt=M(lt.internalFormat,pe,At,lt.colorSpace,C.isXRRenderTarget===!0),at=nt(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,pt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,H.__webglColorRenderbuffer[Lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),bt(i.TEXTURE_CUBE_MAP,b);for(let Lt=0;Lt<6;Lt++)if(b.mipmaps&&b.mipmaps.length>0)for(let lt=0;lt<b.mipmaps.length;lt++)xt(H.__webglFramebuffer[Lt][lt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,lt);else xt(H.__webglFramebuffer[Lt],C,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);p(b)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let Lt=0,lt=wt.length;Lt<lt;Lt++){const pe=wt[Lt],At=n.get(pe);e.bindTexture(i.TEXTURE_2D,At.__webglTexture),bt(i.TEXTURE_2D,pe),xt(H.__webglFramebuffer,C,pe,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,0),p(pe)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Lt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Lt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Lt,ct.__webglTexture),bt(Lt,b),b.mipmaps&&b.mipmaps.length>0)for(let lt=0;lt<b.mipmaps.length;lt++)xt(H.__webglFramebuffer[lt],C,b,i.COLOR_ATTACHMENT0,Lt,lt);else xt(H.__webglFramebuffer,C,b,i.COLOR_ATTACHMENT0,Lt,0);p(b)&&m(Lt),e.unbindTexture()}C.depthBuffer&&se(C)}function Dt(C){const b=C.textures;for(let H=0,ct=b.length;H<ct;H++){const wt=b[H];if(p(wt)){const dt=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,kt=n.get(wt).__webglTexture;e.bindTexture(dt,kt),m(dt),e.unbindTexture()}}}const Vt=[],R=[];function ut(C){if(C.samples>0){if(rt(C)===!1){const b=C.textures,H=C.width,ct=C.height;let wt=i.COLOR_BUFFER_BIT;const dt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(C),Lt=b.length>1;if(Lt)for(let lt=0;lt<b.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let lt=0;lt<b.length;lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(wt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(wt|=i.STENCIL_BUFFER_BIT)),Lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[lt]);const pe=n.get(b[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,H,ct,0,0,H,ct,wt,i.NEAREST),c===!0&&(Vt.length=0,R.length=0,Vt.push(i.COLOR_ATTACHMENT0+lt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Vt.push(dt),R.push(dt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Lt)for(let lt=0;lt<b.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,kt.__webglColorRenderbuffer[lt]);const pe=n.get(b[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,pe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const b=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function nt(C){return Math.min(s.maxSamples,C.samples)}function rt(C){const b=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ht(C){const b=r.render.frame;d.get(C)!==b&&(d.set(C,b),C.update())}function Tt(C,b){const H=C.colorSpace,ct=C.format,wt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Qs&&H!==Xs&&(He.getTransfer(H)===on?(ct!==Di||wt!==_s)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),b}function It(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=x,this.setTexture2D=B,this.setTexture2DArray=Y,this.setTexture3D=G,this.setTextureCube=et,this.rebindTextures=Kt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=rt}function my(i,t){function e(n,s=Xs){let o;const r=He.getTransfer(s);if(n===_s)return i.UNSIGNED_BYTE;if(n===Th)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ah)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wm)return i.BYTE;if(n===Xm)return i.SHORT;if(n===ga)return i.UNSIGNED_SHORT;if(n===Eh)return i.INT;if(n===So)return i.UNSIGNED_INT;if(n===hs)return i.FLOAT;if(n===wr)return i.HALF_FLOAT;if(n===Ym)return i.ALPHA;if(n===$m)return i.RGB;if(n===Di)return i.RGBA;if(n===Zm)return i.LUMINANCE;if(n===Km)return i.LUMINANCE_ALPHA;if(n===ar)return i.DEPTH_COMPONENT;if(n===gr)return i.DEPTH_STENCIL;if(n===Jm)return i.RED;if(n===Rh)return i.RED_INTEGER;if(n===jm)return i.RG;if(n===Ch)return i.RG_INTEGER;if(n===Ph)return i.RGBA_INTEGER;if(n===_c||n===vc||n===xc||n===wc)if(r===on)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===_c)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===vc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===wc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===_c)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===vc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===wc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wd||n===Xd||n===qd||n===Yd)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Wd)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xd)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qd)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yd)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===$d||n===Zd||n===Kd)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===$d||n===Zd)return r===on?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Kd)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Jd||n===jd||n===Qd||n===th||n===eh||n===nh||n===ih||n===sh||n===oh||n===rh||n===ah||n===ch||n===lh||n===dh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Jd)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jd)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qd)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===th)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eh)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nh)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ih)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sh)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===oh)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rh)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ah)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ch)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lh)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dh)return r===on?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===yc||n===hh||n===uh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===yc)return r===on?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===hh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qm||n===fh||n===ph||n===mh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===yc)return o.COMPRESSED_RED_RGTC1_EXT;if(n===fh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ph)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===mr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class gy extends Jn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class $t extends wn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const _y={type:"move"};class _d{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const w of t.hand.values()){const p=e.getJointPose(w,n),m=this._getHandJoint(l,w);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,v=.005;l.inputState.pinching&&u>f+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(_y)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new $t;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,xy=`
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

}`;class wy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Vn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new $i({vertexShader:vy,fragmentShader:xy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new g(new Ae(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class yy extends Eo{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,v=null;const w=new wy,p=e.getContextAttributes();let m=null,M=null;const S=[],T=[],N=new Ht;let D=null;const P=new Jn;P.layers.enable(1),P.viewport=new Ge;const z=new Jn;z.layers.enable(2),z.viewport=new Ge;const V=[P,z],_=new gy;_.layers.enable(1),_.layers.enable(2);let x=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let xt=S[ot];return xt===void 0&&(xt=new _d,S[ot]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(ot){let xt=S[ot];return xt===void 0&&(xt=new _d,S[ot]=xt),xt.getGripSpace()},this.getHand=function(ot){let xt=S[ot];return xt===void 0&&(xt=new _d,S[ot]=xt),xt.getHandSpace()};function I(ot){const xt=T.indexOf(ot.inputSource);if(xt===-1)return;const Pt=S[xt];Pt!==void 0&&(Pt.update(ot.inputSource,ot.frame,l||r),Pt.dispatchEvent({type:ot.type,data:ot.inputSource}))}function B(){s.removeEventListener("select",I),s.removeEventListener("selectstart",I),s.removeEventListener("selectend",I),s.removeEventListener("squeeze",I),s.removeEventListener("squeezestart",I),s.removeEventListener("squeezeend",I),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Y);for(let ot=0;ot<S.length;ot++){const xt=T[ot];xt!==null&&(T[ot]=null,S[ot].disconnect(xt))}x=null,U=null,w.reset(),t.setRenderTarget(m),f=null,u=null,h=null,s=null,M=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(N.width,N.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){o=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){a=ot,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(ot){l=ot},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",I),s.addEventListener("selectstart",I),s.addEventListener("selectend",I),s.addEventListener("squeeze",I),s.addEventListener("squeezestart",I),s.addEventListener("squeezeend",I),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Y),p.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(N),s.renderState.layers===void 0){const xt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new Js(f.framebufferWidth,f.framebufferHeight,{format:Di,type:_s,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let xt=null,Pt=null,Ut=null;p.depth&&(Ut=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=p.stencil?gr:ar,Pt=p.stencil?mr:So);const se={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:o};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(se),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new Js(u.textureWidth,u.textureHeight,{format:Di,type:_s,depthTexture:new m1(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function Y(ot){for(let xt=0;xt<ot.removed.length;xt++){const Pt=ot.removed[xt],Ut=T.indexOf(Pt);Ut>=0&&(T[Ut]=null,S[Ut].disconnect(Pt))}for(let xt=0;xt<ot.added.length;xt++){const Pt=ot.added[xt];let Ut=T.indexOf(Pt);if(Ut===-1){for(let Kt=0;Kt<S.length;Kt++)if(Kt>=T.length){T.push(Pt),Ut=Kt;break}else if(T[Kt]===null){T[Kt]=Pt,Ut=Kt;break}if(Ut===-1)break}const se=S[Ut];se&&se.connect(Pt)}}const G=new k,et=new k;function K(ot,xt,Pt){G.setFromMatrixPosition(xt.matrixWorld),et.setFromMatrixPosition(Pt.matrixWorld);const Ut=G.distanceTo(et),se=xt.projectionMatrix.elements,Kt=Pt.projectionMatrix.elements,Ct=se[14]/(se[10]-1),Dt=se[14]/(se[10]+1),Vt=(se[9]+1)/se[5],R=(se[9]-1)/se[5],ut=(se[8]-1)/se[0],nt=(Kt[8]+1)/Kt[0],rt=Ct*ut,ht=Ct*nt,Tt=Ut/(-ut+nt),It=Tt*-ut;if(xt.matrixWorld.decompose(ot.position,ot.quaternion,ot.scale),ot.translateX(It),ot.translateZ(Tt),ot.matrixWorld.compose(ot.position,ot.quaternion,ot.scale),ot.matrixWorldInverse.copy(ot.matrixWorld).invert(),se[10]===-1)ot.projectionMatrix.copy(xt.projectionMatrix),ot.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{const C=Ct+Tt,b=Dt+Tt,H=rt-It,ct=ht+(Ut-It),wt=Vt*Dt/b*C,dt=R*Dt/b*C;ot.projectionMatrix.makePerspective(H,ct,wt,dt,C,b),ot.projectionMatrixInverse.copy(ot.projectionMatrix).invert()}}function mt(ot,xt){xt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(xt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let xt=ot.near,Pt=ot.far;w.texture!==null&&(w.depthNear>0&&(xt=w.depthNear),w.depthFar>0&&(Pt=w.depthFar)),_.near=z.near=P.near=xt,_.far=z.far=P.far=Pt,(x!==_.near||U!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),x=_.near,U=_.far);const Ut=ot.parent,se=_.cameras;mt(_,Ut);for(let Kt=0;Kt<se.length;Kt++)mt(se[Kt],Ut);se.length===2?K(_,P,z):_.projectionMatrix.copy(P.projectionMatrix),Et(ot,_,Ut)};function Et(ot,xt,Pt){Pt===null?ot.matrix.copy(xt.matrixWorld):(ot.matrix.copy(Pt.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(xt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(xt.projectionMatrix),ot.projectionMatrixInverse.copy(xt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=_r*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(ot){c=ot,u!==null&&(u.fixedFoveation=ot),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ot)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(_)};let bt=null;function jt(ot,xt){if(d=xt.getViewerPose(l||r),v=xt,d!==null){const Pt=d.views;f!==null&&(t.setRenderTargetFramebuffer(M,f.framebuffer),t.setRenderTarget(M));let Ut=!1;Pt.length!==_.cameras.length&&(_.cameras.length=0,Ut=!0);for(let Kt=0;Kt<Pt.length;Kt++){const Ct=Pt[Kt];let Dt=null;if(f!==null)Dt=f.getViewport(Ct);else{const R=h.getViewSubImage(u,Ct);Dt=R.viewport,Kt===0&&(t.setRenderTargetTextures(M,R.colorTexture,u.ignoreDepthValues?void 0:R.depthStencilTexture),t.setRenderTarget(M))}let Vt=V[Kt];Vt===void 0&&(Vt=new Jn,Vt.layers.enable(Kt),Vt.viewport=new Ge,V[Kt]=Vt),Vt.matrix.fromArray(Ct.transform.matrix),Vt.matrix.decompose(Vt.position,Vt.quaternion,Vt.scale),Vt.projectionMatrix.fromArray(Ct.projectionMatrix),Vt.projectionMatrixInverse.copy(Vt.projectionMatrix).invert(),Vt.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),Kt===0&&(_.matrix.copy(Vt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Ut===!0&&_.cameras.push(Vt)}const se=s.enabledFeatures;if(se&&se.includes("depth-sensing")){const Kt=h.getDepthInformation(Pt[0]);Kt&&Kt.isValid&&Kt.texture&&w.init(t,Kt,s.renderState)}}for(let Pt=0;Pt<S.length;Pt++){const Ut=T[Pt],se=S[Pt];Ut!==null&&se!==void 0&&se.update(Ut,xt,l||r)}bt&&bt(ot,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),v=null}const ie=new f1;ie.setAnimationLoop(jt),this.setAnimationLoop=function(ot){bt=ot},this.dispose=function(){}}}const fo=new Yi,My=new qe;function Sy(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,l1(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,S,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),h(p,m)):m.isMeshPhongMaterial?(o(p,m),d(p,m)):m.isMeshStandardMaterial?(o(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,T)):m.isMeshMatcapMaterial?(o(p,m),v(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),w(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,M,S):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Qn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Qn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=t.get(m),S=M.envMap,T=M.envMapRotation;S&&(p.envMap.value=S,fo.copy(T),fo.x*=-1,fo.y*=-1,fo.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(fo.y*=-1,fo.z*=-1),p.envMapRotation.value.setFromMatrix4(My.makeRotationFromEuler(fo)),p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=S*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Qn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,m){m.matcap&&(p.matcap.value=m.matcap)}function w(p,m){const M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function by(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(M,S){const T=S.program;n.uniformBlockBinding(M,T)}function l(M,S){let T=s[M.id];T===void 0&&(v(M),T=d(M),s[M.id]=T,M.addEventListener("dispose",p));const N=S.program;n.updateUBOMapping(M,N);const D=t.render.frame;o[M.id]!==D&&(u(M),o[M.id]=D)}function d(M){const S=h();M.__bindingPointIndex=S;const T=i.createBuffer(),N=M.__size,D=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,N,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,T),T}function h(){for(let M=0;M<a;M++)if(r.indexOf(M)===-1)return r.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(M){const S=s[M.id],T=M.uniforms,N=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let D=0,P=T.length;D<P;D++){const z=Array.isArray(T[D])?T[D]:[T[D]];for(let V=0,_=z.length;V<_;V++){const x=z[V];if(f(x,D,V,N)===!0){const U=x.__offset,I=Array.isArray(x.value)?x.value:[x.value];let B=0;for(let Y=0;Y<I.length;Y++){const G=I[Y],et=w(G);typeof G=="number"||typeof G=="boolean"?(x.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,U+B,x.__data)):G.isMatrix3?(x.__data[0]=G.elements[0],x.__data[1]=G.elements[1],x.__data[2]=G.elements[2],x.__data[3]=0,x.__data[4]=G.elements[3],x.__data[5]=G.elements[4],x.__data[6]=G.elements[5],x.__data[7]=0,x.__data[8]=G.elements[6],x.__data[9]=G.elements[7],x.__data[10]=G.elements[8],x.__data[11]=0):(G.toArray(x.__data,B),B+=et.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,x.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,S,T,N){const D=M.value,P=S+"_"+T;if(N[P]===void 0)return typeof D=="number"||typeof D=="boolean"?N[P]=D:N[P]=D.clone(),!0;{const z=N[P];if(typeof D=="number"||typeof D=="boolean"){if(z!==D)return N[P]=D,!0}else if(z.equals(D)===!1)return z.copy(D),!0}return!1}function v(M){const S=M.uniforms;let T=0;const N=16;for(let P=0,z=S.length;P<z;P++){const V=Array.isArray(S[P])?S[P]:[S[P]];for(let _=0,x=V.length;_<x;_++){const U=V[_],I=Array.isArray(U.value)?U.value:[U.value];for(let B=0,Y=I.length;B<Y;B++){const G=I[B],et=w(G),K=T%N,mt=K%et.boundary,Et=K+mt;T+=mt,Et!==0&&N-Et<et.storage&&(T+=N-Et),U.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=T,T+=et.storage}}}const D=T%N;return D>0&&(T+=N-D),M.__size=T,M.__cache={},this}function w(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function p(M){const S=M.target;S.removeEventListener("dispose",p);const T=r.indexOf(S.__bindingPointIndex);r.splice(T,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete o[S.id]}function m(){for(const M in s)i.deleteBuffer(s[M]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class Ey{constructor(t={}){const{canvas:e=u2(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;const f=new Uint32Array(4),v=new Int32Array(4);let w=null,p=null;const m=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=we,this.toneMapping=Ys,this.toneMappingExposure=1;const S=this;let T=!1,N=0,D=0,P=null,z=-1,V=null;const _=new Ge,x=new Ge;let U=null;const I=new oe(0);let B=0,Y=e.width,G=e.height,et=1,K=null,mt=null;const Et=new Ge(0,0,Y,G),bt=new Ge(0,0,Y,G);let jt=!1;const ie=new Nh;let ot=!1,xt=!1;const Pt=new qe,Ut=new qe,se=new k,Kt=new Ge,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Dt=!1;function Vt(){return P===null?et:1}let R=n;function ut(A,F){return e.getContext(A,F)}try{const A={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${bh}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",tt,!1),R===null){const F="webgl2";if(R=ut(F,A),R===null)throw ut(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let nt,rt,ht,Tt,It,C,b,H,ct,wt,dt,kt,Lt,lt,pe,At,pt,at,St,yt,qt,Bt,ue,q;function Rt(){nt=new Px(R),nt.init(),Bt=new my(R,nt),rt=new bx(R,nt,t,Bt),ht=new uy(R),rt.reverseDepthBuffer&&ht.buffers.depth.setReversed(!0),Tt=new Dx(R),It=new Jw,C=new py(R,nt,ht,It,rt,Bt,Tt),b=new Tx(S),H=new Cx(S),ct=new k2(R),ue=new Mx(R,ct),wt=new Ix(R,ct,Tt,ue),dt=new Nx(R,wt,ct,Tt),St=new Ux(R,rt,C),At=new Ex(It),kt=new Kw(S,b,H,nt,rt,ue,At),Lt=new Sy(S,It),lt=new Qw,pe=new oy(nt),at=new yx(S,b,H,ht,dt,u,c),pt=new dy(S,dt,rt),q=new by(R,Tt,rt,ht),yt=new Sx(R,nt,Tt),qt=new Lx(R,nt,Tt),Tt.programs=kt.programs,S.capabilities=rt,S.extensions=nt,S.properties=It,S.renderLists=lt,S.shadowMap=pt,S.state=ht,S.info=Tt}Rt();const Z=new yy(S,R);this.xr=Z,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const A=nt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=nt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(A){A!==void 0&&(et=A,this.setSize(Y,G,!1))},this.getSize=function(A){return A.set(Y,G)},this.setSize=function(A,F,$=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=A,G=F,e.width=Math.floor(A*et),e.height=Math.floor(F*et),$===!0&&(e.style.width=A+"px",e.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(Y*et,G*et).floor()},this.setDrawingBufferSize=function(A,F,$){Y=A,G=F,et=$,e.width=Math.floor(A*$),e.height=Math.floor(F*$),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(_)},this.getViewport=function(A){return A.copy(Et)},this.setViewport=function(A,F,$,j){A.isVector4?Et.set(A.x,A.y,A.z,A.w):Et.set(A,F,$,j),ht.viewport(_.copy(Et).multiplyScalar(et).round())},this.getScissor=function(A){return A.copy(bt)},this.setScissor=function(A,F,$,j){A.isVector4?bt.set(A.x,A.y,A.z,A.w):bt.set(A,F,$,j),ht.scissor(x.copy(bt).multiplyScalar(et).round())},this.getScissorTest=function(){return jt},this.setScissorTest=function(A){ht.setScissorTest(jt=A)},this.setOpaqueSort=function(A){K=A},this.setTransparentSort=function(A){mt=A},this.getClearColor=function(A){return A.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor.apply(at,arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha.apply(at,arguments)},this.clear=function(A=!0,F=!0,$=!0){let j=0;if(A){let X=!1;if(P!==null){const gt=P.texture.format;X=gt===Ph||gt===Ch||gt===Rh}if(X){const gt=P.texture.type,Ft=gt===_s||gt===So||gt===ga||gt===mr||gt===Th||gt===Ah,Xt=at.getClearColor(),Yt=at.getClearAlpha(),re=Xt.r,he=Xt.g,ne=Xt.b;Ft?(f[0]=re,f[1]=he,f[2]=ne,f[3]=Yt,R.clearBufferuiv(R.COLOR,0,f)):(v[0]=re,v[1]=he,v[2]=ne,v[3]=Yt,R.clearBufferiv(R.COLOR,0,v))}else j|=R.COLOR_BUFFER_BIT}F&&(j|=R.DEPTH_BUFFER_BIT,R.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),$&&(j|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),lt.dispose(),pe.dispose(),It.dispose(),b.dispose(),H.dispose(),dt.dispose(),ue.dispose(),q.dispose(),kt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",Ze),Z.removeEventListener("sessionend",Ln),ke.stop()};function st(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const A=Tt.autoReset,F=pt.enabled,$=pt.autoUpdate,j=pt.needsUpdate,X=pt.type;Rt(),Tt.autoReset=A,pt.enabled=F,pt.autoUpdate=$,pt.needsUpdate=j,pt.type=X}function tt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Mt(A){const F=A.target;F.removeEventListener("dispose",Mt),Gt(F)}function Gt(A){ce(A),It.remove(A)}function ce(A){const F=It.get(A).programs;F!==void 0&&(F.forEach(function($){kt.releaseProgram($)}),A.isShaderMaterial&&kt.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,$,j,X,gt){F===null&&(F=Ct);const Ft=X.isMesh&&X.matrixWorld.determinant()<0,Xt=Re(A,F,$,j,X);ht.setMaterial(j,Ft);let Yt=$.index,re=1;if(j.wireframe===!0){if(Yt=wt.getWireframeAttribute($),Yt===void 0)return;re=2}const he=$.drawRange,ne=$.attributes.position;let ye=he.start*re,Ee=(he.start+he.count)*re;gt!==null&&(ye=Math.max(ye,gt.start*re),Ee=Math.min(Ee,(gt.start+gt.count)*re)),Yt!==null?(ye=Math.max(ye,0),Ee=Math.min(Ee,Yt.count)):ne!=null&&(ye=Math.max(ye,0),Ee=Math.min(Ee,ne.count));const Oe=Ee-ye;if(Oe<0||Oe===1/0)return;ue.setup(X,j,Xt,$,Yt);let Dn,Pe=yt;if(Yt!==null&&(Dn=ct.get(Yt),Pe=qt,Pe.setIndex(Dn)),X.isMesh)j.wireframe===!0?(ht.setLineWidth(j.wireframeLinewidth*Vt()),Pe.setMode(R.LINES)):Pe.setMode(R.TRIANGLES);else if(X.isLine){let ee=j.linewidth;ee===void 0&&(ee=1),ht.setLineWidth(ee*Vt()),X.isLineSegments?Pe.setMode(R.LINES):X.isLineLoop?Pe.setMode(R.LINE_LOOP):Pe.setMode(R.LINE_STRIP)}else X.isPoints?Pe.setMode(R.POINTS):X.isSprite&&Pe.setMode(R.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Pe.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(nt.get("WEBGL_multi_draw"))Pe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const ee=X._multiDrawStarts,rn=X._multiDrawCounts,_e=X._multiDrawCount,pn=Yt?ct.get(Yt).bytesPerElement:1,Wn=It.get(j).currentProgram.getUniforms();for(let dn=0;dn<_e;dn++)Wn.setValue(R,"_gl_DrawID",dn),Pe.render(ee[dn]/pn,rn[dn])}else if(X.isInstancedMesh)Pe.renderInstances(ye,Oe,X.count);else if($.isInstancedBufferGeometry){const ee=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,rn=Math.min($.instanceCount,ee);Pe.renderInstances(ye,Oe,rn)}else Pe.render(ye,Oe)};function Zt(A,F,$){A.transparent===!0&&A.side===ze&&A.forceSinglePass===!1?(A.side=Qn,A.needsUpdate=!0,Le(A,F,$),A.side=Ks,A.needsUpdate=!0,Le(A,F,$),A.side=ze):Le(A,F,$)}this.compile=function(A,F,$=null){$===null&&($=A),p=pe.get($),p.init(F),M.push(p),$.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),A!==$&&A.traverseVisible(function(X){X.isLight&&X.layers.test(F.layers)&&(p.pushLight(X),X.castShadow&&p.pushShadow(X))}),p.setupLights();const j=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const gt=X.material;if(gt)if(Array.isArray(gt))for(let Ft=0;Ft<gt.length;Ft++){const Xt=gt[Ft];Zt(Xt,$,X),j.add(Xt)}else Zt(gt,$,X),j.add(gt)}),M.pop(),p=null,j},this.compileAsync=function(A,F,$=null){const j=this.compile(A,F,$);return new Promise(X=>{function gt(){if(j.forEach(function(Ft){It.get(Ft).currentProgram.isReady()&&j.delete(Ft)}),j.size===0){X(A);return}setTimeout(gt,10)}nt.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let le=null;function nn(A){le&&le(A)}function Ze(){ke.stop()}function Ln(){ke.start()}const ke=new f1;ke.setAnimationLoop(nn),typeof self<"u"&&ke.setContext(self),this.setAnimationLoop=function(A){le=A,Z.setAnimationLoop(A),A===null?ke.stop():ke.start()},Z.addEventListener("sessionstart",Ze),Z.addEventListener("sessionend",Ln),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(F),F=Z.getCamera()),A.isScene===!0&&A.onBeforeRender(S,A,F,P),p=pe.get(A,M.length),p.init(F),M.push(p),Ut.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ie.setFromProjectionMatrix(Ut),xt=this.localClippingEnabled,ot=At.init(this.clippingPlanes,xt),w=lt.get(A,m.length),w.init(),m.push(w),Z.enabled===!0&&Z.isPresenting===!0){const gt=S.xr.getDepthSensingMesh();gt!==null&&sn(gt,F,-1/0,S.sortObjects)}sn(A,F,0,S.sortObjects),w.finish(),S.sortObjects===!0&&w.sort(K,mt),Dt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Dt&&at.addToRenderList(w,A),this.info.render.frame++,ot===!0&&At.beginShadows();const $=p.state.shadowsArray;pt.render($,A,F),ot===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=w.opaque,X=w.transmissive;if(p.setupLights(),F.isArrayCamera){const gt=F.cameras;if(X.length>0)for(let Ft=0,Xt=gt.length;Ft<Xt;Ft++){const Yt=gt[Ft];ui(j,X,A,Yt)}Dt&&at.render(A);for(let Ft=0,Xt=gt.length;Ft<Xt;Ft++){const Yt=gt[Ft];bn(w,A,Yt,Yt.viewport)}}else X.length>0&&ui(j,X,A,F),Dt&&at.render(A),bn(w,A,F);P!==null&&(C.updateMultisampleRenderTarget(P),C.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(S,A,F),ue.resetDefaultState(),z=-1,V=null,M.pop(),M.length>0?(p=M[M.length-1],ot===!0&&At.setGlobalState(S.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?w=m[m.length-1]:w=null};function sn(A,F,$,j){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ie.intersectsSprite(A)){j&&Kt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ut);const Ft=dt.update(A),Xt=A.material;Xt.visible&&w.push(A,Ft,Xt,$,Kt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ie.intersectsObject(A))){const Ft=dt.update(A),Xt=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Kt.copy(A.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Kt.copy(Ft.boundingSphere.center)),Kt.applyMatrix4(A.matrixWorld).applyMatrix4(Ut)),Array.isArray(Xt)){const Yt=Ft.groups;for(let re=0,he=Yt.length;re<he;re++){const ne=Yt[re],ye=Xt[ne.materialIndex];ye&&ye.visible&&w.push(A,Ft,ye,$,Kt.z,ne)}}else Xt.visible&&w.push(A,Ft,Xt,$,Kt.z,null)}}const gt=A.children;for(let Ft=0,Xt=gt.length;Ft<Xt;Ft++)sn(gt[Ft],F,$,j)}function bn(A,F,$,j){const X=A.opaque,gt=A.transmissive,Ft=A.transparent;p.setupLightsView($),ot===!0&&At.setGlobalState(S.clippingPlanes,$),j&&ht.viewport(_.copy(j)),X.length>0&&Fe(X,F,$),gt.length>0&&Fe(gt,F,$),Ft.length>0&&Fe(Ft,F,$),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function ui(A,F,$,j){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[j.id]===void 0&&(p.state.transmissionRenderTarget[j.id]=new Js(1,1,{generateMipmaps:!0,type:nt.has("EXT_color_buffer_half_float")||nt.has("EXT_color_buffer_float")?wr:_s,minFilter:yo,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:He.workingColorSpace}));const gt=p.state.transmissionRenderTarget[j.id],Ft=j.viewport||_;gt.setSize(Ft.z,Ft.w);const Xt=S.getRenderTarget();S.setRenderTarget(gt),S.getClearColor(I),B=S.getClearAlpha(),B<1&&S.setClearColor(16777215,.5),S.clear(),Dt&&at.render($);const Yt=S.toneMapping;S.toneMapping=Ys;const re=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),p.setupLightsView(j),ot===!0&&At.setGlobalState(S.clippingPlanes,j),Fe(A,$,j),C.updateMultisampleRenderTarget(gt),C.updateRenderTargetMipmap(gt),nt.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let ne=0,ye=F.length;ne<ye;ne++){const Ee=F[ne],Oe=Ee.object,Dn=Ee.geometry,Pe=Ee.material,ee=Ee.group;if(Pe.side===ze&&Oe.layers.test(j.layers)){const rn=Pe.side;Pe.side=Qn,Pe.needsUpdate=!0,yn(Oe,$,j,Dn,Pe,ee),Pe.side=rn,Pe.needsUpdate=!0,he=!0}}he===!0&&(C.updateMultisampleRenderTarget(gt),C.updateRenderTargetMipmap(gt))}S.setRenderTarget(Xt),S.setClearColor(I,B),re!==void 0&&(j.viewport=re),S.toneMapping=Yt}function Fe(A,F,$){const j=F.isScene===!0?F.overrideMaterial:null;for(let X=0,gt=A.length;X<gt;X++){const Ft=A[X],Xt=Ft.object,Yt=Ft.geometry,re=j===null?Ft.material:j,he=Ft.group;Xt.layers.test($.layers)&&yn(Xt,F,$,Yt,re,he)}}function yn(A,F,$,j,X,gt){A.onBeforeRender(S,F,$,j,X,gt),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(S,F,$,j,A,gt),X.transparent===!0&&X.side===ze&&X.forceSinglePass===!1?(X.side=Qn,X.needsUpdate=!0,S.renderBufferDirect($,F,j,X,A,gt),X.side=Ks,X.needsUpdate=!0,S.renderBufferDirect($,F,j,X,A,gt),X.side=ze):S.renderBufferDirect($,F,j,X,A,gt),A.onAfterRender(S,F,$,j,X,gt)}function Le(A,F,$){F.isScene!==!0&&(F=Ct);const j=It.get(A),X=p.state.lights,gt=p.state.shadowsArray,Ft=X.state.version,Xt=kt.getParameters(A,X.state,gt,F,$),Yt=kt.getProgramCacheKey(Xt);let re=j.programs;j.environment=A.isMeshStandardMaterial?F.environment:null,j.fog=F.fog,j.envMap=(A.isMeshStandardMaterial?H:b).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,re===void 0&&(A.addEventListener("dispose",Mt),re=new Map,j.programs=re);let he=re.get(Yt);if(he!==void 0){if(j.currentProgram===he&&j.lightsStateVersion===Ft)return Te(A,Xt),he}else Xt.uniforms=kt.getUniforms(A),A.onBeforeCompile(Xt,S),he=kt.acquireProgram(Xt,Yt),re.set(Yt,he),j.uniforms=Xt.uniforms;const ne=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ne.clippingPlanes=At.uniform),Te(A,Xt),j.needsLights=Ce(A),j.lightsStateVersion=Ft,j.needsLights&&(ne.ambientLightColor.value=X.state.ambient,ne.lightProbe.value=X.state.probe,ne.directionalLights.value=X.state.directional,ne.directionalLightShadows.value=X.state.directionalShadow,ne.spotLights.value=X.state.spot,ne.spotLightShadows.value=X.state.spotShadow,ne.rectAreaLights.value=X.state.rectArea,ne.ltc_1.value=X.state.rectAreaLTC1,ne.ltc_2.value=X.state.rectAreaLTC2,ne.pointLights.value=X.state.point,ne.pointLightShadows.value=X.state.pointShadow,ne.hemisphereLights.value=X.state.hemi,ne.directionalShadowMap.value=X.state.directionalShadowMap,ne.directionalShadowMatrix.value=X.state.directionalShadowMatrix,ne.spotShadowMap.value=X.state.spotShadowMap,ne.spotLightMatrix.value=X.state.spotLightMatrix,ne.spotLightMap.value=X.state.spotLightMap,ne.pointShadowMap.value=X.state.pointShadowMap,ne.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=he,j.uniformsList=null,he}function Nn(A){if(A.uniformsList===null){const F=A.currentProgram.getUniforms();A.uniformsList=Sc.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function Te(A,F){const $=It.get(A);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function Re(A,F,$,j,X){F.isScene!==!0&&(F=Ct),C.resetTextureUnits();const gt=F.fog,Ft=j.isMeshStandardMaterial?F.environment:null,Xt=P===null?S.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Qs,Yt=(j.isMeshStandardMaterial?H:b).get(j.envMap||Ft),re=j.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,he=!!$.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),ne=!!$.morphAttributes.position,ye=!!$.morphAttributes.normal,Ee=!!$.morphAttributes.color;let Oe=Ys;j.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Oe=S.toneMapping);const Dn=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Pe=Dn!==void 0?Dn.length:0,ee=It.get(j),rn=p.state.lights;if(ot===!0&&(xt===!0||A!==V)){const Xn=A===V&&j.id===z;At.setState(j,A,Xn)}let _e=!1;j.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==rn.state.version||ee.outputColorSpace!==Xt||X.isBatchedMesh&&ee.batching===!1||!X.isBatchedMesh&&ee.batching===!0||X.isBatchedMesh&&ee.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&ee.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&ee.instancing===!1||!X.isInstancedMesh&&ee.instancing===!0||X.isSkinnedMesh&&ee.skinning===!1||!X.isSkinnedMesh&&ee.skinning===!0||X.isInstancedMesh&&ee.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ee.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ee.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ee.instancingMorph===!1&&X.morphTexture!==null||ee.envMap!==Yt||j.fog===!0&&ee.fog!==gt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==At.numPlanes||ee.numIntersection!==At.numIntersection)||ee.vertexAlphas!==re||ee.vertexTangents!==he||ee.morphTargets!==ne||ee.morphNormals!==ye||ee.morphColors!==Ee||ee.toneMapping!==Oe||ee.morphTargetsCount!==Pe)&&(_e=!0):(_e=!0,ee.__version=j.version);let pn=ee.currentProgram;_e===!0&&(pn=Le(j,F,X));let Wn=!1,dn=!1,Ar=!1;const cn=pn.getUniforms(),fi=ee.uniforms;if(ht.useProgram(pn.program)&&(Wn=!0,dn=!0,Ar=!0),j.id!==z&&(z=j.id,dn=!0),Wn||V!==A){rt.reverseDepthBuffer?(Pt.copy(A.projectionMatrix),p2(Pt),m2(Pt),cn.setValue(R,"projectionMatrix",Pt)):cn.setValue(R,"projectionMatrix",A.projectionMatrix),cn.setValue(R,"viewMatrix",A.matrixWorldInverse);const Xn=cn.map.cameraPosition;Xn!==void 0&&Xn.setValue(R,se.setFromMatrixPosition(A.matrixWorld)),rt.logarithmicDepthBuffer&&cn.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&cn.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),V!==A&&(V=A,dn=!0,Ar=!0)}if(X.isSkinnedMesh){cn.setOptional(R,X,"bindMatrix"),cn.setOptional(R,X,"bindMatrixInverse");const Xn=X.skeleton;Xn&&(Xn.boneTexture===null&&Xn.computeBoneTexture(),cn.setValue(R,"boneTexture",Xn.boneTexture,C))}X.isBatchedMesh&&(cn.setOptional(R,X,"batchingTexture"),cn.setValue(R,"batchingTexture",X._matricesTexture,C),cn.setOptional(R,X,"batchingIdTexture"),cn.setValue(R,"batchingIdTexture",X._indirectTexture,C),cn.setOptional(R,X,"batchingColorTexture"),X._colorsTexture!==null&&cn.setValue(R,"batchingColorTexture",X._colorsTexture,C));const Co=$.morphAttributes;if((Co.position!==void 0||Co.normal!==void 0||Co.color!==void 0)&&St.update(X,$,pn),(dn||ee.receiveShadow!==X.receiveShadow)&&(ee.receiveShadow=X.receiveShadow,cn.setValue(R,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(fi.envMap.value=Yt,fi.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&F.environment!==null&&(fi.envMapIntensity.value=F.environmentIntensity),dn&&(cn.setValue(R,"toneMappingExposure",S.toneMappingExposure),ee.needsLights&&De(fi,Ar),gt&&j.fog===!0&&Lt.refreshFogUniforms(fi,gt),Lt.refreshMaterialUniforms(fi,j,et,G,p.state.transmissionRenderTarget[A.id]),Sc.upload(R,Nn(ee),fi,C)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Sc.upload(R,Nn(ee),fi,C),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&cn.setValue(R,"center",X.center),cn.setValue(R,"modelViewMatrix",X.modelViewMatrix),cn.setValue(R,"normalMatrix",X.normalMatrix),cn.setValue(R,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const Xn=j.uniformsGroups;for(let Po=0,Aa=Xn.length;Po<Aa;Po++){const Rr=Xn[Po];q.update(Rr,pn),q.bind(Rr,pn)}}return pn}function De(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Ce(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return N},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,F,$){It.get(A.texture).__webglTexture=F,It.get(A.depthTexture).__webglTexture=$;const j=It.get(A);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=$===void 0,j.__autoAllocateDepthBuffer||nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,F){const $=It.get(A);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,$=0){P=A,N=F,D=$;let j=!0,X=null,gt=!1,Ft=!1;if(A){const Yt=It.get(A);if(Yt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(R.FRAMEBUFFER,null),j=!1;else if(Yt.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(Yt.__hasExternalTextures)C.rebindTextures(A,It.get(A.texture).__webglTexture,It.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ne=A.depthTexture;if(Yt.__boundDepthTexture!==ne){if(ne!==null&&It.has(ne)&&(A.width!==ne.image.width||A.height!==ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}const re=A.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Ft=!0);const he=It.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(he[F])?X=he[F][$]:X=he[F],gt=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?X=It.get(A).__webglMultisampledFramebuffer:Array.isArray(he)?X=he[$]:X=he,_.copy(A.viewport),x.copy(A.scissor),U=A.scissorTest}else _.copy(Et).multiplyScalar(et).floor(),x.copy(bt).multiplyScalar(et).floor(),U=jt;if(ht.bindFramebuffer(R.FRAMEBUFFER,X)&&j&&ht.drawBuffers(A,X),ht.viewport(_),ht.scissor(x),ht.setScissorTest(U),gt){const Yt=It.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+F,Yt.__webglTexture,$)}else if(Ft){const Yt=It.get(A.texture),re=F||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Yt.__webglTexture,$||0,re)}z=-1},this.readRenderTargetPixels=function(A,F,$,j,X,gt,Ft){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=It.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(Xt=Xt[Ft]),Xt){ht.bindFramebuffer(R.FRAMEBUFFER,Xt);try{const Yt=A.texture,re=Yt.format,he=Yt.type;if(!rt.textureFormatReadable(re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!rt.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-j&&$>=0&&$<=A.height-X&&R.readPixels(F,$,j,X,Bt.convert(re),Bt.convert(he),gt)}finally{const Yt=P!==null?It.get(P).__webglFramebuffer:null;ht.bindFramebuffer(R.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(A,F,$,j,X,gt,Ft){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=It.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(Xt=Xt[Ft]),Xt){const Yt=A.texture,re=Yt.format,he=Yt.type;if(!rt.textureFormatReadable(re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!rt.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=A.width-j&&$>=0&&$<=A.height-X){ht.bindFramebuffer(R.FRAMEBUFFER,Xt);const ne=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ne),R.bufferData(R.PIXEL_PACK_BUFFER,gt.byteLength,R.STREAM_READ),R.readPixels(F,$,j,X,Bt.convert(re),Bt.convert(he),0);const ye=P!==null?It.get(P).__webglFramebuffer:null;ht.bindFramebuffer(R.FRAMEBUFFER,ye);const Ee=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await f2(R,Ee,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ne),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,gt),R.deleteBuffer(ne),R.deleteSync(Ee),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,F=null,$=0){A.isTexture!==!0&&(Mc("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,A=arguments[1]);const j=Math.pow(2,-$),X=Math.floor(A.image.width*j),gt=Math.floor(A.image.height*j),Ft=F!==null?F.x:0,Xt=F!==null?F.y:0;C.setTexture2D(A,0),R.copyTexSubImage2D(R.TEXTURE_2D,$,0,0,Ft,Xt,X,gt),ht.unbindTexture()},this.copyTextureToTexture=function(A,F,$=null,j=null,X=0){A.isTexture!==!0&&(Mc("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,A=arguments[1],F=arguments[2],X=arguments[3]||0,$=null);let gt,Ft,Xt,Yt,re,he;$!==null?(gt=$.max.x-$.min.x,Ft=$.max.y-$.min.y,Xt=$.min.x,Yt=$.min.y):(gt=A.image.width,Ft=A.image.height,Xt=0,Yt=0),j!==null?(re=j.x,he=j.y):(re=0,he=0);const ne=Bt.convert(F.format),ye=Bt.convert(F.type);C.setTexture2D(F,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,F.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,F.unpackAlignment);const Ee=R.getParameter(R.UNPACK_ROW_LENGTH),Oe=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Dn=R.getParameter(R.UNPACK_SKIP_PIXELS),Pe=R.getParameter(R.UNPACK_SKIP_ROWS),ee=R.getParameter(R.UNPACK_SKIP_IMAGES),rn=A.isCompressedTexture?A.mipmaps[X]:A.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,rn.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,rn.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Xt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Yt),A.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,X,re,he,gt,Ft,ne,ye,rn.data):A.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,X,re,he,rn.width,rn.height,ne,rn.data):R.texSubImage2D(R.TEXTURE_2D,X,re,he,gt,Ft,ne,ye,rn),R.pixelStorei(R.UNPACK_ROW_LENGTH,Ee),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Oe),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Dn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Pe),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ee),X===0&&F.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),ht.unbindTexture()},this.copyTextureToTexture3D=function(A,F,$=null,j=null,X=0){A.isTexture!==!0&&(Mc("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,j=arguments[1]||null,A=arguments[2],F=arguments[3],X=arguments[4]||0);let gt,Ft,Xt,Yt,re,he,ne,ye,Ee;const Oe=A.isCompressedTexture?A.mipmaps[X]:A.image;$!==null?(gt=$.max.x-$.min.x,Ft=$.max.y-$.min.y,Xt=$.max.z-$.min.z,Yt=$.min.x,re=$.min.y,he=$.min.z):(gt=Oe.width,Ft=Oe.height,Xt=Oe.depth,Yt=0,re=0,he=0),j!==null?(ne=j.x,ye=j.y,Ee=j.z):(ne=0,ye=0,Ee=0);const Dn=Bt.convert(F.format),Pe=Bt.convert(F.type);let ee;if(F.isData3DTexture)C.setTexture3D(F,0),ee=R.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)C.setTexture2DArray(F,0),ee=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,F.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,F.unpackAlignment);const rn=R.getParameter(R.UNPACK_ROW_LENGTH),_e=R.getParameter(R.UNPACK_IMAGE_HEIGHT),pn=R.getParameter(R.UNPACK_SKIP_PIXELS),Wn=R.getParameter(R.UNPACK_SKIP_ROWS),dn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Oe.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Oe.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Yt),R.pixelStorei(R.UNPACK_SKIP_ROWS,re),R.pixelStorei(R.UNPACK_SKIP_IMAGES,he),A.isDataTexture||A.isData3DTexture?R.texSubImage3D(ee,X,ne,ye,Ee,gt,Ft,Xt,Dn,Pe,Oe.data):F.isCompressedArrayTexture?R.compressedTexSubImage3D(ee,X,ne,ye,Ee,gt,Ft,Xt,Dn,Oe.data):R.texSubImage3D(ee,X,ne,ye,Ee,gt,Ft,Xt,Dn,Pe,Oe),R.pixelStorei(R.UNPACK_ROW_LENGTH,rn),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,_e),R.pixelStorei(R.UNPACK_SKIP_PIXELS,pn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Wn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,dn),X===0&&F.generateMipmaps&&R.generateMipmap(ee),ht.unbindTexture()},this.initRenderTarget=function(A){It.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),ht.unbindTexture()},this.resetState=function(){N=0,D=0,P=null,ht.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return us}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Lh?"display-p3":"srgb",e.unpackColorSpace=He.workingColorSpace===Gc?"display-p3":"srgb"}}class xs{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new oe(t),this.near=e,this.far=n}clone(){return new xs(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class To extends wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yi,this.environmentIntensity=1,this.environmentRotation=new Yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ty{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=_h,this.updateRanges=[],this.version=0,this.uuid=qi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=qi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const $n=new k;class Nc{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyMatrix4(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.applyNormalMatrix(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$n.fromBufferAttribute(this,e),$n.transformDirection(t),this.setXYZ(e,$n.x,$n.y,$n.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Li(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=We(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=We(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=We(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=We(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=We(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Li(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Li(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Li(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Li(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=We(e,this.array),n=We(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=We(e,this.array),n=We(n,this.array),s=We(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=We(e,this.array),n=We(n,this.array),s=We(s,this.array),o=We(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new wi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Nc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class xh extends yr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Qo;const ta=new k,tr=new k,er=new k,nr=new Ht,ea=new Ht,w1=new qe,oc=new k,na=new k,rc=new k,sm=new Ht,vd=new Ht,om=new Ht;class rm extends wn{constructor(t=new xh){if(super(),this.isSprite=!0,this.type="Sprite",Qo===void 0){Qo=new In;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ty(e,5);Qo.setIndex([0,1,2,0,2,3]),Qo.setAttribute("position",new Nc(n,3,0,!1)),Qo.setAttribute("uv",new Nc(n,2,3,!1))}this.geometry=Qo,this.material=t,this.center=new Ht(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),tr.setFromMatrixScale(this.matrixWorld),w1.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),er.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tr.multiplyScalar(-er.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;ac(oc.set(-.5,-.5,0),er,r,tr,s,o),ac(na.set(.5,-.5,0),er,r,tr,s,o),ac(rc.set(.5,.5,0),er,r,tr,s,o),sm.set(0,0),vd.set(1,0),om.set(1,1);let a=t.ray.intersectTriangle(oc,na,rc,!1,ta);if(a===null&&(ac(na.set(-.5,.5,0),er,r,tr,s,o),vd.set(0,1),a=t.ray.intersectTriangle(oc,rc,na,!1,ta),a===null))return;const c=t.ray.origin.distanceTo(ta);c<t.near||c>t.far||e.push({distance:c,point:ta.clone(),uv:vi.getInterpolation(ta,oc,na,rc,sm,vd,om,new Ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ac(i,t,e,n,s,o){nr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ea.x=o*nr.x-s*nr.y,ea.y=s*nr.x+o*nr.y):ea.copy(nr),i.copy(t),i.x+=ea.x,i.y+=ea.y,i.applyMatrix4(w1)}class tn extends Vn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Zi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const d=n[s],u=n[s+1]-d,f=(r-d)/u;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new Ht:new k);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new k,s=[],o=[],r=[],a=new k,c=new qe;for(let f=0;f<=t;f++){const v=f/t;s[f]=this.getTangentAt(v,new k)}o[0]=new k,r[0]=new k;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const v=Math.acos(Cn(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,v))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(Cn(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let v=1;v<=t;v++)o[v].applyMatrix4(c.makeRotationAxis(s[v],f*v)),r[v].crossVectors(s[v],o[v])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Oh extends Zi{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Ht){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*d-f*h+this.aX,l=u*h+f*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Ay extends Oh{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function Bh(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,d,h){let u=(r-o)/l-(a-o)/(l+d)+(a-r)/d,f=(a-r)/d-(c-r)/(d+h)+(c-a)/h;u*=d,f*=d,s(r,a,u,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const cc=new k,xd=new Bh,wd=new Bh,yd=new Bh;class y1 extends Zi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%o]:(cc.subVectors(s[0],s[1]).add(s[0]),l=cc);const h=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(cc.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=cc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let v=Math.pow(l.distanceToSquared(h),f),w=Math.pow(h.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(d),f);w<1e-4&&(w=1),v<1e-4&&(v=w),p<1e-4&&(p=w),xd.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,v,w,p),wd.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,v,w,p),yd.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,v,w,p)}else this.curveType==="catmullrom"&&(xd.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),wd.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),yd.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return n.set(xd.calc(c),wd.calc(c),yd.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function am(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function Ry(i,t){const e=1-i;return e*e*t}function Cy(i,t){return 2*(1-i)*i*t}function Py(i,t){return i*i*t}function ha(i,t,e,n){return Ry(i,t)+Cy(i,e)+Py(i,n)}function Iy(i,t){const e=1-i;return e*e*e*t}function Ly(i,t){const e=1-i;return 3*e*e*i*t}function Dy(i,t){return 3*(1-i)*i*i*t}function Uy(i,t){return i*i*i*t}function ua(i,t,e,n,s){return Iy(i,t)+Ly(i,e)+Dy(i,n)+Uy(i,s)}class M1 extends Zi{constructor(t=new Ht,e=new Ht,n=new Ht,s=new Ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ht){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ua(t,s.x,o.x,r.x,a.x),ua(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ny extends Zi{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(ua(t,s.x,o.x,r.x,a.x),ua(t,s.y,o.y,r.y,a.y),ua(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class S1 extends Zi{constructor(t=new Ht,e=new Ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fy extends Zi{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class b1 extends Zi{constructor(t=new Ht,e=new Ht,n=new Ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ht){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(ha(t,s.x,o.x,r.x),ha(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Oy extends Zi{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(ha(t,s.x,o.x,r.x),ha(t,s.y,o.y,r.y),ha(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class E1 extends Zi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ht){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],d=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(am(a,c.x,l.x,d.x,h.x),am(a,c.y,l.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Ht().fromArray(s))}return this}}var cm=Object.freeze({__proto__:null,ArcCurve:Ay,CatmullRomCurve3:y1,CubicBezierCurve:M1,CubicBezierCurve3:Ny,EllipseCurve:Oh,LineCurve:S1,LineCurve3:Fy,QuadraticBezierCurve:b1,QuadraticBezierCurve3:Oy,SplineCurve:E1});class By extends Zi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cm[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new cm[s.type]().fromJSON(s))}return this}}class zy extends By{constructor(t){super(),this.type="Path",this.currentPoint=new Ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new S1(this.currentPoint.clone(),new Ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new b1(this.currentPoint.clone(),new Ht(t,e),new Ht(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new M1(this.currentPoint.clone(),new Ht(t,e),new Ht(n,s),new Ht(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new E1(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new Oh(t,e,n,s,o,r,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class zh extends In{constructor(t=[new Ht(0,-.5),new Ht(.5,0),new Ht(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Cn(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],d=1/e,h=new k,u=new Ht,f=new k,v=new k,w=new k;let p=0,m=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-p,f.z=m*0,w.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(w.x,w.y,w.z);break;default:p=t[M+1].x-t[M].x,m=t[M+1].y-t[M].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.x+=w.x,f.y+=w.y,f.z+=w.z,f.normalize(),c.push(f.x,f.y,f.z),w.copy(v)}for(let M=0;M<=e;M++){const S=n+M*d*s,T=Math.sin(S),N=Math.cos(S);for(let D=0;D<=t.length-1;D++){h.x=t[D].x*T,h.y=t[D].y,h.z=t[D].x*N,r.push(h.x,h.y,h.z),u.x=M/e,u.y=D/(t.length-1),a.push(u.x,u.y);const P=c[3*D+0]*T,z=c[3*D+1],V=c[3*D+0]*N;l.push(P,z,V)}}for(let M=0;M<e;M++)for(let S=0;S<t.length-1;S++){const T=S+M*t.length,N=T,D=T+t.length,P=T+t.length+1,z=T+1;o.push(N,D,z),o.push(P,z,D)}this.setIndex(o),this.setAttribute("position",new Ye(r,3)),this.setAttribute("uv",new Ye(a,2)),this.setAttribute("normal",new Ye(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new zh(t.points,t.segments,t.phiStart,t.phiLength)}}class di extends zh{constructor(t=1,e=1,n=4,s=8){const o=new zy;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new di(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ni extends In{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new k,d=new Ht;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=n+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(r[u]/t+1)/2,d.y=(r[u+1]/t+1)/2,c.push(d.x,d.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(a,3)),this.setAttribute("uv",new Ye(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ni(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class it extends In{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const d=[],h=[],u=[],f=[];let v=0;const w=[],p=n/2;let m=0;M(),r===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(d),this.setAttribute("position",new Ye(h,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(f,2));function M(){const T=new k,N=new k;let D=0;const P=(e-t)/n;for(let z=0;z<=o;z++){const V=[],_=z/o,x=_*(e-t)+t;for(let U=0;U<=s;U++){const I=U/s,B=I*c+a,Y=Math.sin(B),G=Math.cos(B);N.x=x*Y,N.y=-_*n+p,N.z=x*G,h.push(N.x,N.y,N.z),T.set(Y,P,G).normalize(),u.push(T.x,T.y,T.z),f.push(I,1-_),V.push(v++)}w.push(V)}for(let z=0;z<s;z++)for(let V=0;V<o;V++){const _=w[V][z],x=w[V+1][z],U=w[V+1][z+1],I=w[V][z+1];t>0&&(d.push(_,x,I),D+=3),e>0&&(d.push(x,U,I),D+=3)}l.addGroup(m,D,0),m+=D}function S(T){const N=v,D=new Ht,P=new k;let z=0;const V=T===!0?t:e,_=T===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,p*_,0),u.push(0,_,0),f.push(.5,.5),v++;const x=v;for(let U=0;U<=s;U++){const B=U/s*c+a,Y=Math.cos(B),G=Math.sin(B);P.x=V*G,P.y=p*_,P.z=V*Y,h.push(P.x,P.y,P.z),u.push(0,_,0),D.x=Y*.5+.5,D.y=G*.5*_+.5,f.push(D.x,D.y),v++}for(let U=0;U<s;U++){const I=N+U,B=x+U;T===!0?d.push(B,B+1,I):d.push(B+1,B,I),z+=3}l.addGroup(m,z,T===!0?1:2),m+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new it(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Hn extends it{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Hn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class kh extends In{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),d(),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(o.slice(),3)),this.setAttribute("uv",new Ye(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const S=new k,T=new k,N=new k;for(let D=0;D<e.length;D+=3)f(e[D+0],S),f(e[D+1],T),f(e[D+2],N),c(S,T,N,M)}function c(M,S,T,N){const D=N+1,P=[];for(let z=0;z<=D;z++){P[z]=[];const V=M.clone().lerp(T,z/D),_=S.clone().lerp(T,z/D),x=D-z;for(let U=0;U<=x;U++)U===0&&z===D?P[z][U]=V:P[z][U]=V.clone().lerp(_,U/x)}for(let z=0;z<D;z++)for(let V=0;V<2*(D-z)-1;V++){const _=Math.floor(V/2);V%2===0?(u(P[z][_+1]),u(P[z+1][_]),u(P[z][_])):(u(P[z][_+1]),u(P[z+1][_+1]),u(P[z+1][_]))}}function l(M){const S=new k;for(let T=0;T<o.length;T+=3)S.x=o[T+0],S.y=o[T+1],S.z=o[T+2],S.normalize().multiplyScalar(M),o[T+0]=S.x,o[T+1]=S.y,o[T+2]=S.z}function d(){const M=new k;for(let S=0;S<o.length;S+=3){M.x=o[S+0],M.y=o[S+1],M.z=o[S+2];const T=p(M)/2/Math.PI+.5,N=m(M)/Math.PI+.5;r.push(T,1-N)}v(),h()}function h(){for(let M=0;M<r.length;M+=6){const S=r[M+0],T=r[M+2],N=r[M+4],D=Math.max(S,T,N),P=Math.min(S,T,N);D>.9&&P<.1&&(S<.2&&(r[M+0]+=1),T<.2&&(r[M+2]+=1),N<.2&&(r[M+4]+=1))}}function u(M){o.push(M.x,M.y,M.z)}function f(M,S){const T=M*3;S.x=t[T+0],S.y=t[T+1],S.z=t[T+2]}function v(){const M=new k,S=new k,T=new k,N=new k,D=new Ht,P=new Ht,z=new Ht;for(let V=0,_=0;V<o.length;V+=9,_+=6){M.set(o[V+0],o[V+1],o[V+2]),S.set(o[V+3],o[V+4],o[V+5]),T.set(o[V+6],o[V+7],o[V+8]),D.set(r[_+0],r[_+1]),P.set(r[_+2],r[_+3]),z.set(r[_+4],r[_+5]),N.copy(M).add(S).add(T).divideScalar(3);const x=p(N);w(D,_+0,M,x),w(P,_+2,S,x),w(z,_+4,T,x)}}function w(M,S,T,N){N<0&&M.x===1&&(r[S]=M.x-1),T.x===0&&T.z===0&&(r[S]=N/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kh(t.vertices,t.indices,t.radius,t.details)}}class Xc extends kh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Xc(t.radius,t.detail)}}class Sr extends In{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],d=[];let h=t;const u=(e-t)/s,f=new k,v=new Ht;for(let w=0;w<=s;w++){for(let p=0;p<=n;p++){const m=o+p/n*r;f.x=h*Math.cos(m),f.y=h*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),v.x=(f.x/e+1)/2,v.y=(f.y/e+1)/2,d.push(v.x,v.y)}h+=u}for(let w=0;w<s;w++){const p=w*(n+1);for(let m=0;m<n;m++){const M=m+p,S=M,T=M+n+1,N=M+n+2,D=M+1;a.push(S,T,D),a.push(T,N,D)}}this.setIndex(a),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sr(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Wt extends In{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const d=[],h=new k,u=new k,f=[],v=[],w=[],p=[];for(let m=0;m<=n;m++){const M=[],S=m/n;let T=0;m===0&&r===0?T=.5/e:m===n&&c===Math.PI&&(T=-.5/e);for(let N=0;N<=e;N++){const D=N/e;h.x=-t*Math.cos(s+D*o)*Math.sin(r+S*a),h.y=t*Math.cos(r+S*a),h.z=t*Math.sin(s+D*o)*Math.sin(r+S*a),v.push(h.x,h.y,h.z),u.copy(h).normalize(),w.push(u.x,u.y,u.z),p.push(D+T,1-S),M.push(l++)}d.push(M)}for(let m=0;m<n;m++)for(let M=0;M<e;M++){const S=d[m][M+1],T=d[m][M],N=d[m+1][M],D=d[m+1][M+1];(m!==0||r>0)&&f.push(S,T,D),(m!==n-1||c<Math.PI)&&f.push(T,N,D)}this.setIndex(f),this.setAttribute("position",new Ye(v,3)),this.setAttribute("normal",new Ye(w,3)),this.setAttribute("uv",new Ye(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Pn extends In{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],d=new k,h=new k,u=new k;for(let f=0;f<=n;f++)for(let v=0;v<=s;v++){const w=v/s*o,p=f/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(w),h.y=(t+e*Math.cos(p))*Math.sin(w),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),d.x=t*Math.cos(w),d.y=t*Math.sin(w),u.subVectors(h,d).normalize(),c.push(u.x,u.y,u.z),l.push(v/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let v=1;v<=s;v++){const w=(s+1)*f+v-1,p=(s+1)*(f-1)+v-1,m=(s+1)*(f-1)+v,M=(s+1)*f+v;r.push(w,p,M),r.push(p,m,M)}this.setIndex(r),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Jt extends yr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=t1,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function lc(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ky(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Hy(i){function t(s,o){return i[s]-i[o]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function lm(i,t,e){const n=i.length,s=new i.constructor(n);for(let o=0,r=0;r!==n;++o){const a=e[o]*t;for(let c=0;c!==t;++c)s[r++]=i[a+c]}return s}function T1(i,t,e,n){let s=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[s++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(t.push(o.time),e.push.apply(e,r)),o=i[s++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(t.push(o.time),r.toArray(e,e.length)),o=i[s++];while(o!==void 0);else do r=o[n],r!==void 0&&(t.push(o.time),e.push(r)),o=i[s++];while(o!==void 0)}class qc{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],o=e[n-1];t:{e:{let r;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=e[++n],t<s)break e}r=e.length;break n}if(!(t>=o)){const a=e[1];t<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=e[--n-1],t>=o)break e}r=n,n=0;break n}break t}for(;n<r;){const a=n+r>>>1;t<e[a]?r=a:n=a+1}if(s=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s;for(let r=0;r!==s;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Vy extends qc{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ir,endingEnd:ir}}intervalChanged_(t,e,n){const s=this.parameterPositions;let o=t-2,r=t+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case sr:o=t,a=2*e-n;break;case Pc:o=s.length-2,a=e+s[o]-s[o+1];break;default:o=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case sr:r=t,c=2*n-e;break;case Pc:r=1,c=n+s[1]-s[0];break;default:r=t-1,c=e}const l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=o*d,this._offsetNext=r*d}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,v=(n-e)/(s-e),w=v*v,p=w*v,m=-u*p+2*u*w-u*v,M=(1+u)*p+(-1.5-2*u)*w+(-.5+u)*v+1,S=(-1-f)*p+(1.5+f)*w+.5*v,T=f*p-f*w;for(let N=0;N!==a;++N)o[N]=m*r[d+N]+M*r[l+N]+S*r[c+N]+T*r[h+N];return o}}class A1 extends qc{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),h=1-d;for(let u=0;u!==a;++u)o[u]=r[l+u]*h+r[c+u]*d;return o}}class Gy extends qc{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class Ki{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=lc(e,this.TimeBufferType),this.values=lc(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:lc(t.times,Array),values:lc(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Gy(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new A1(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vy(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Cc:e=this.InterpolantFactoryMethodDiscrete;break;case gh:e=this.InterpolantFactoryMethodLinear;break;case Gl:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cc;case this.InterpolantFactoryMethodLinear:return gh;case this.InterpolantFactoryMethodSmooth:return Gl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let o=0,r=s-1;for(;o!==s&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),t=!1;break}r=c}if(s!==void 0&&ky(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Gl,o=t.length-1;let r=1;for(let a=1;a<o;++a){let c=!1;const l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{const h=a*n,u=h-n,f=h+n;for(let v=0;v!==n;++v){const w=e[h+v];if(w!==e[u+v]||w!==e[f+v]){c=!0;break}}}if(c){if(a!==r){t[r]=t[a];const h=a*n,u=r*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)e[c+l]=e[a+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}Ki.prototype.TimeBufferType=Float32Array;Ki.prototype.ValueBufferType=Float32Array;Ki.prototype.DefaultInterpolation=gh;class br extends Ki{constructor(t,e,n){super(t,e,n)}}br.prototype.ValueTypeName="bool";br.prototype.ValueBufferType=Array;br.prototype.DefaultInterpolation=Cc;br.prototype.InterpolantFactoryMethodLinear=void 0;br.prototype.InterpolantFactoryMethodSmooth=void 0;class R1 extends Ki{}R1.prototype.ValueTypeName="color";class va extends Ki{}va.prototype.ValueTypeName="number";class Wy extends qc{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e);let l=t*a;for(let d=l+a;l!==d;l+=4)ms.slerpFlat(o,0,r,l-a,r,l,c);return o}}class Yc extends Ki{InterpolantFactoryMethodLinear(t){return new Wy(this.times,this.values,this.getValueSize(),t)}}Yc.prototype.ValueTypeName="quaternion";Yc.prototype.InterpolantFactoryMethodSmooth=void 0;class Er extends Ki{constructor(t,e,n){super(t,e,n)}}Er.prototype.ValueTypeName="string";Er.prototype.ValueBufferType=Array;Er.prototype.DefaultInterpolation=Cc;Er.prototype.InterpolantFactoryMethodLinear=void 0;Er.prototype.InterpolantFactoryMethodSmooth=void 0;class Fc extends Ki{}Fc.prototype.ValueTypeName="vector";class fa{constructor(t="",e=-1,n=[],s=Ih){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=qi(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let r=0,a=n.length;r!==a;++r)e.push(qy(n[r]).scale(s));const o=new this(t.name,t.duration,e,t.blendMode);return o.uuid=t.uuid,o}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let o=0,r=n.length;o!==r;++o)e.push(Ki.toJSON(n[o]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const o=e.length,r=[];for(let a=0;a<o;a++){let c=[],l=[];c.push((a+o-1)%o,a,(a+1)%o),l.push(0,1,0);const d=Hy(c);c=lm(c,1,d),l=lm(l,1,d),!s&&c[0]===0&&(c.push(o),l.push(l[0])),r.push(new va(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],d=l.name.match(o);if(d&&d.length>1){const h=d[1];let u=s[h];u||(s[h]=u=[]),u.push(l)}}const r=[];for(const a in s)r.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return r}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,f,v,w){if(f.length!==0){const p=[],m=[];T1(f,p,m,v),p.length!==0&&w.push(new h(u,p,m))}},s=[],o=t.name||"default",r=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let h=0;h<l.length;h++){const u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let v;for(v=0;v<u.length;v++)if(u[v].morphTargets)for(let w=0;w<u[v].morphTargets.length;w++)f[u[v].morphTargets[w]]=-1;for(const w in f){const p=[],m=[];for(let M=0;M!==u[v].morphTargets.length;++M){const S=u[v];p.push(S.time),m.push(S.morphTarget===w?1:0)}s.push(new va(".morphTargetInfluence["+w+"]",p,m))}c=f.length*r}else{const f=".bones["+e[h].name+"]";n(Fc,f+".position",u,"pos",s),n(Yc,f+".quaternion",u,"rot",s),n(Fc,f+".scale",u,"scl",s)}}return s.length===0?null:new this(o,c,s,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const o=this.tracks[n];e=Math.max(e,o.times[o.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Xy(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return va;case"vector":case"vector2":case"vector3":case"vector4":return Fc;case"color":return R1;case"quaternion":return Yc;case"bool":case"boolean":return br;case"string":return Er}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function qy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Xy(i.type);if(i.times===void 0){const e=[],n=[];T1(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const dm={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Yy{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,o===!1&&s.onStart!==void 0&&s.onStart(d,r,a),o=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){const f=l[h],v=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return v}return null}}}const $y=new Yy;class Hh{constructor(t){this.manager=t!==void 0?t:$y,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Hh.DEFAULT_MATERIAL_NAME="__DEFAULT";class Zy extends Hh{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=dm.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=_a("img");function c(){d(),dm.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(h){d(),s&&s(h),o.manager.itemError(t),o.manager.itemEnd(t)}function d(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class xa extends Hh{constructor(t){super(t)}load(t,e,n,s){const o=new Vn,r=new Zy(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class ba extends wn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ao extends ba{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Md=new qe,hm=new k,um=new k;class Vh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.map=null,this.mapPass=null,this.matrix=new qe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nh,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;hm.setFromMatrixPosition(t.matrixWorld),e.position.copy(hm),um.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(um),e.updateMatrixWorld(),Md.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Md),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Md)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Ky extends Vh{constructor(){super(new Jn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=_r*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class wh extends ba{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Ky}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const fm=new qe,ia=new k,Sd=new k;class Jy extends Vh{constructor(){super(new Jn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ht(4,2),this._viewportCount=6,this._viewports=[new Ge(2,1,1,1),new Ge(0,1,1,1),new Ge(3,1,1,1),new Ge(1,1,1,1),new Ge(3,0,1,1),new Ge(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),ia.setFromMatrixPosition(t.matrixWorld),n.position.copy(ia),Sd.copy(n.position),Sd.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Sd),n.updateMatrixWorld(),s.makeTranslation(-ia.x,-ia.y,-ia.z),fm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(fm)}}class Je extends ba{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jy}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class jy extends Vh{constructor(){super(new p1(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ea extends ba{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new jy}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class $c extends ba{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Qy{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=pm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=pm();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function pm(){return performance.now()}class tM{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,o,r;switch(e){case"quaternion":s=this._slerp,o=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,o=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,o=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=o,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,s=this.valueSize,o=t*s+s;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==s;++a)n[o+a]=n[a];r=e}else{r+=e;const a=e/r;this._mixBufferRegion(n,o,0,a,s)}this.cumulativeWeight=r}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,s=t*e+e,o=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,o<1){const c=e*this._origIndex;this._mixBufferRegion(n,s,c,1-o,e)}r>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let o=n,r=s;o!==r;++o)e[o]=e[s+o%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,o){if(s>=.5)for(let r=0;r!==o;++r)t[e+r]=t[n+r]}_slerp(t,e,n,s){ms.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,o){const r=this._workIndex*o;ms.multiplyQuaternionsFlat(t,r,t,e,t,n),ms.slerpFlat(t,e,t,e,t,r,s)}_lerp(t,e,n,s,o){const r=1-s;for(let a=0;a!==o;++a){const c=e+a;t[c]=t[c]*r+t[n+a]*s}}_lerpAdditive(t,e,n,s,o){for(let r=0;r!==o;++r){const a=e+r;t[a]=t[a]+t[n+r]*s}}}const Gh="\\[\\]\\.:\\/",eM=new RegExp("["+Gh+"]","g"),Wh="[^"+Gh+"]",nM="[^"+Gh.replace("\\.","")+"]",iM=/((?:WC+[\/:])*)/.source.replace("WC",Wh),sM=/(WCOD+)?/.source.replace("WCOD",nM),oM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wh),rM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wh),aM=new RegExp("^"+iM+sM+oM+rM+"$"),cM=["material","materials","bones","map"];class lM{constructor(t,e,n){const s=n||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Xe{constructor(t,e,n){this.path=e,this.parsedPath=n||Xe.parseTrackName(e),this.node=Xe.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Xe.Composite(t,e,n):new Xe(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(eM,"")}static parseTrackName(t){const e=aM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const o=n.nodeName.substring(s+1);cM.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let o=e.propertyIndex;if(t||(t=Xe.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const r=t[s];if(r===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Xe.Composite=lM;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class dM{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;const o=e.tracks,r=o.length,a=new Array(r),c={endingStart:ir,endingEnd:ir};for(let l=0;l!==r;++l){const d=o[l].createInterpolant(null);a[l]=d,d.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Og,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const s=this._clip.duration,o=t._clip.duration,r=o/s,a=s/o;t.warp(1,r,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const s=this._mixer,o=s.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=o,c[1]=o+n,l[0]=t/r,l[1]=e/r,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}const o=this._startTime;if(o!==null){const c=(t-o)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const r=this._updateTime(e),a=this._updateWeight(t);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case zg:for(let d=0,h=c.length;d!==h;++d)c[d].evaluate(r),l[d].accumulateAdditive(a);break;case Ih:default:for(let d=0,h=c.length;d!==h;++d)c[d].evaluate(r),l[d].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let s=this.time+t,o=this._loopCount;const r=n===Bg;if(t===0)return o===-1?s:r&&(o&1)===1?e-s:s;if(n===Fg){o===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(o===-1&&(t>=0?(o=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),s>=e||s<0){const a=Math.floor(s/e);s-=e*a,o+=Math.abs(a);const c=this.repetitions-o;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,r)}else this._setEndings(!1,!1,r);this._loopCount=o,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(r&&(o&1)===1)return e-s}return s}_setEndings(t,e,n){const s=this._interpolantSettings;n?(s.endingStart=sr,s.endingEnd=sr):(t?s.endingStart=this.zeroSlopeAtStart?sr:ir:s.endingStart=Pc,e?s.endingEnd=this.zeroSlopeAtEnd?sr:ir:s.endingEnd=Pc)}_scheduleFading(t,e,n){const s=this._mixer,o=s.time;let r=this._weightInterpolant;r===null&&(r=s._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,c=r.sampleValues;return a[0]=o,c[0]=e,a[1]=o+t,c[1]=n,this}}const hM=new Float32Array(1);class uM extends Eo{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,s=t._clip.tracks,o=s.length,r=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let d=l[c];d===void 0&&(d={},l[c]=d);for(let h=0;h!==o;++h){const u=s[h],f=u.name;let v=d[f];if(v!==void 0)++v.referenceCount,r[h]=v;else{if(v=r[h],v!==void 0){v._cacheIndex===null&&(++v.referenceCount,this._addInactiveBinding(v,c,f));continue}const w=e&&e._propertyBindings[h].binding.parsedPath;v=new tM(Xe.create(n,f,w),u.ValueTypeName,u.getValueSize()),++v.referenceCount,this._addInactiveBinding(v,c,f),r[h]=v}a[h].resultBuffer=v.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,s=t._clip.uuid,o=this._actionsByClip[s];this._bindAction(t,o&&o.knownActions[0]),this._addInactiveAction(t,s,n)}const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];o.useCount++===0&&(this._lendBinding(o),o.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.useCount===0&&(o.restoreOriginalState(),this._takeBackBinding(o))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const s=this._actions,o=this._actionsByClip;let r=o[e];if(r===void 0)r={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,o[e]=r;else{const a=r.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),r.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;const o=t._clip.uuid,r=this._actionsByClip,a=r[o],c=a.knownActions,l=c[c.length-1],d=t._byClipCacheIndex;l._byClipCacheIndex=d,c[d]=l,c.pop(),t._byClipCacheIndex=null;const h=a.actionByRoot,u=(t._localRoot||this._root).uuid;delete h[u],c.length===0&&delete r[o],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.referenceCount===0&&this._removeInactiveBinding(o)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_addInactiveBinding(t,e,n){const s=this._bindingsByRootAndName,o=this._bindings;let r=s[e];r===void 0&&(r={},s[e]=r),r[n]=t,t._cacheIndex=o.length,o.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,s=n.rootNode.uuid,o=n.path,r=this._bindingsByRootAndName,a=r[s],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[o],Object.keys(a).length===0&&delete r[s]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new A1(new Float32Array(2),new Float32Array(2),1,hM),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,o=e[s];t.__cacheIndex=s,e[s]=t,o.__cacheIndex=n,e[n]=o}clipAction(t,e,n){const s=e||this._root,o=s.uuid;let r=typeof t=="string"?fa.findByName(s,t):t;const a=r!==null?r.uuid:t,c=this._actionsByClip[a];let l=null;if(n===void 0&&(r!==null?n=r.blendMode:n=Ih),c!==void 0){const h=c.actionByRoot[o];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],r===null&&(r=l._clip)}if(r===null)return null;const d=new dM(this,r,e,n);return this._bindAction(d,l),this._addInactiveAction(d,a,o),d}existingAction(t,e){const n=e||this._root,s=n.uuid,o=typeof t=="string"?fa.findByName(n,t):t,r=o?o.uuid:t,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,s=this.time+=t,o=Math.sign(t),r=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(s,t,o,r);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(r);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,s=this._actionsByClip,o=s[n];if(o!==void 0){const r=o.knownActions;for(let a=0,c=r.length;a!==c;++a){const l=r[a];this._deactivateAction(l);const d=l._cacheIndex,h=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=d,e[d]=h,e.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const r in n){const a=n[r].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,o=s[e];if(o!==void 0)for(const r in o){const a=o[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:bh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=bh);const $s=[{id:"cinema",facade:"art/facade_cinema.webp",interior:"art/int_cinema.webp",name:"سينما ليدو",blurb:"قلب البلد. سينما ليدو على الطريق، والفيلم اللي معروض اسمه «حدوتة».",x:0,z:-16,radius:14,enterLabel:"ادخل القاعة",hotspotLabel:"اتفرج على «حدوتة»",tour:1},{id:"gem",facade:"art/facade_gem.webp",interior:"art/int_museum.webp",name:"المتحف المصري الكبير",blurb:"المتحف بواجهته العالية، والأهرامات وراه على طول.",x:86,z:-64,radius:18,enterLabel:"ادخل القاعات",hotspotLabel:"شوف القناع الذهبي",tour:2},{id:"pyramids",facade:"art/facade_pyramids.webp",interior:"art/int_pyramid.webp",name:"الأهرامات",blurb:"تلات أهرام في الرملة، والقعدة هناك هادية والهوا حلو.",x:90,z:-150,radius:30,enterLabel:"ادخل الهرم",hotspotLabel:"افتح حجرة الملك",tour:3},{id:"mosque",facade:"art/facade_mosque.webp",interior:"art/int_mosque.webp",name:"مسجد نوري خطاب",blurb:"مسجد نوري خطاب بقبته ومنارتين، وساحته واسعة.",x:-56,z:-26,radius:14,enterLabel:"ادخل الجامع",hotspotLabel:"اقرا الفاتحة",tour:4},{id:"uni",facade:"art/facade_uni.webp",name:"جامعة الأزهر",blurb:"جامعة الأزهر بأقواسها وأروقتها، والمدينة الجامعية جنبها.",x:45,z:56,radius:16,enterLabel:"ادخل الجامعة",hotspotLabel:"اقعد في الحوش",tour:5},{id:"dorm",facade:"art/facade_dorm.webp",interior:"art/int_dorm.webp",name:"المدينة الجامعية",blurb:"المدينة الجامعية: عمارة طويلة بنور وبلكونات وشبابيك كتير.",x:95,z:42,radius:14,enterLabel:"ادخل الأوضة",hotspotLabel:"ذاكر شوية",tour:6},{id:"ashrafco",facade:"art/facade_ashrafco.webp",name:"أشرفكو للدهانات",blurb:"أشرفكو للدهانات: مخزن وعلب ألوان ورشّة، وريحة بوية حلوة.",x:24,z:74,radius:12,enterLabel:"ادخل المخزن",hotspotLabel:"اختار لون",tour:7},{id:"villa",facade:"art/facade_villa.webp",name:"فيلا إيمان",blurb:"البيت. فيلا واسعة بحوش وشجر وحمام سباحة، وإيمان قاعدة مستنياك.",x:-58,z:70,radius:16,enterLabel:"ادخل البيت",hotspotLabel:"قعدة في الحوش",tour:8},{id:"cafe",facade:"art/facade_cafe.webp",interior:"art/int_cafe.webp",name:"كافيه إيمي",blurb:"كافيه إيمي على الناصية: طربيزات برة وقعدة هادية مع إيمي.",x:-74,z:20,radius:12,enterLabel:"اقعد في الكافيه",hotspotLabel:"اطلب حاجة ساقعة",tour:9},{id:"park",facade:"art/facade_park.webp",interior:"art/int_park.webp",name:"مدينة الملاهي",blurb:"مدينة الملاهي: عجلة كبيرة بتلف، كاروسيل، وقطار صغير بيلف حوالين الحديقة.",x:-104,z:-58,radius:20,enterLabel:"ادخل المدينة",hotspotLabel:"اركب العجلة",tour:10},{id:"mall",facade:"art/facade_mall.webp",interior:"art/int_mall.webp",name:"مول إيمي",blurb:"مول إيمي: هدوم وإكسسوارات تلبّسها لإيمي وتغيّر شكلها.",x:26,z:130,radius:15,enterLabel:"ادخل المول",hotspotLabel:"غيّر هدوم إيمي",tour:11},{id:"nile",facade:"art/facade_nile.webp",interior:"art/int_nile.webp",name:"مرسى النيل",blurb:"مرسى النيل: فلوكة بشراع تلف بيها وتشوف المعالم من المية.",x:122,z:44,radius:14,enterLabel:"اركب الفلوكة",hotspotLabel:"لفة في النيل",tour:12},{id:"party",facade:"art/facade_party.webp",interior:"art/int_party.webp",name:"حفلة وسط البلد",blurb:"حفلة وسط البلد: مسرح وكشافات وحاجات ملوّنة، والدنيا بتبقى ليل.",x:9,z:16,radius:13,enterLabel:"ادخل الحفلة",hotspotLabel:"اطلع على المسرح",tour:13},{id:"rest",facade:"art/facade_rest.webp",interior:"art/int_rest.webp",name:"مطعم إيمي",blurb:"مطعم إيمي: افتح المطعم، استقبل الزباين، وخلّيه من مطعم صغير لمشهور.",x:-40,z:128,radius:14,enterLabel:"ادخل المطعم",hotspotLabel:"حضّر طلب",tour:null},{id:"zoo",facade:"art/facade_zoo.webp",interior:"art/int_zoo.webp",name:"حديقة الحيوانات",blurb:"حديقة الحيوانات: أسد وفيل وزرافة، تدخل وتتفرج وتطعمهم بإيدك.",x:80,z:124,radius:18,enterLabel:"ادخل الحديقة",hotspotLabel:"اطعم الزرافة",tour:null},{id:"station",facade:"art/facade_station.webp",interior:"art/int_station.webp",name:"محطة بنزين",blurb:"محطة بنزين: عبّي العربية واغسلها، والبنزين بيخلص من السواقة.",x:-20,z:112,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"عبّي بنزين",tour:null},{id:"bday",facade:"art/facade_bday.webp",interior:"art/int_bday.webp",name:"عيد ميلاد إيمي",blurb:"حفلة عيد ميلاد إيمي: كعكة وشموع وهدايا وبالونات.",x:52,z:98,radius:14,enterLabel:"ادخل الحفلة",hotspotLabel:"اطفي الشمع",tour:null},{id:"tower",facade:"art/facade_tower.webp",interior:"art/int_tower.webp",name:"برج القاهرة",blurb:"برج القاهرة: اطلع فوقه وشوف المدينة كلها من فوق.",x:-118,z:24,radius:16,enterLabel:"اطلع البرج",hotspotLabel:"شوف المدينة من فوق",tour:null},{id:"wed",facade:"art/facade_wed.webp",interior:"art/int_wed.webp",name:"جنينة الفرح",blurb:"جنينة الفرح: كوشة وكراسي وورد، ومكان تقول فيه لإيمي اللي في قلبك.",x:-104,z:150,radius:16,enterLabel:"ادخل الجنينة",hotspotLabel:"قول اللي في قلبك",tour:null},{id:"flat",facade:"art/facade_flat.webp",interior:"art/int_flat.webp",name:"شقة أحمد",blurb:"شقتك انت. بتفرشها باللي بتجمعه من اللعبة.",x:60,z:-40,radius:12,enterLabel:"ادخل الشقة",hotspotLabel:"رتّب الشقة",tour:null},{id:"train",facade:"art/facade_train.webp",interior:"art/int_train.webp",name:"محطة مصر",blurb:"محطة مصر: من هنا تركب القطر لإسكندرية، وتلف البحر والكورنيش وترجع.",x:100,z:80,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"اركب القطر",tour:null},{id:"airport",facade:"art/facade_airport.webp",interior:"art/int_airport.webp",name:"مطار القاهرة",blurb:"مطار القاهرة: من هنا تسافر إسكندرية وتشوف القلعة والمكتبة والكورنيش.",x:150,z:118,radius:20,enterLabel:"ادخل المطار",hotspotLabel:"اسافر إسكندرية",tour:null}],fM=$s.filter(i=>i.tour).sort((i,t)=>i.tour-t.tour),Xh=i=>$s.find(t=>t.id===i),Wi={title:"عالم إيمي",intro:["إنت أحمد، وإيمي معاك. امشي بالچويستيك اللي تحت شمال، واجري لو مستعجل.","الجولة ١٣ محطة. امشي على السهم، وكل محطة توصّلها بتاخد ٥ عملات.","تقدمك بيتحفظ لوحده، وتقدر تكمل من نفس المكان."],start:"ابدأ الجولة",resume:"كمّل من حيث ما وقفت؟",resumeYes:"كمّل",resumeNo:"من الأول",emyLines:["هوا الجو هنا حلو أوي، خدني نتمشى؟","بص على الأهرامات، كل مرة بشوفها بحس إني في حدوتة.","إحنا رايحين فين بعد كده؟","بحب المشي معاك في البلد.","لسه فاضل مشوار؟ خد وقتك، أنا مبسوطة."],loveTiers:["أصحاب","قريبين من بعض","إيمي بتحبك","قلب واحد"],exit:"اخرج"};function Oc(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new In;let l=0;for(let d=0;d<i.length;++d){const h=i[d];let u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,d),l+=f}}if(e){let d=0;const h=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let v=0;v<f.count;++v)h.push(f.getX(v)+d);d+=i[u].attributes.position.count}c.setIndex(h)}for(const d in o){const h=mm(o[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,h)}for(const d in r){const h=r[d][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let u=0;u<h;++u){const f=[];for(let w=0;w<r[d].length;++w)f.push(r[d][w][u]);const v=mm(f);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(v)}}return c}function mm(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const d=i[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=d.count*e}const r=new t(o),a=new wi(r,e,n);let c=0;for(let l=0;l<i.length;++l){const d=i[l];if(d.isInterleavedBufferAttribute){const h=c/e;for(let u=0,f=d.count;u<f;u++)for(let v=0;v<e;v++){const w=d.getComponent(u,v);a.setComponent(u+h,v,w)}}else r.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}const po=14995624,bd=12757118,pM=12428156,mM=2832194,Ed=7030054,dc=3813414,gm=[4156248,3104122,7162671,9062970,4873579];let sa=null;function gM(){if(sa)return sa;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,62);return e.addColorStop(0,"rgba(255,226,180,0.95)"),e.addColorStop(.35,"rgba(255,186,120,0.45)"),e.addColorStop(.7,"rgba(255,160,90,0.14)"),e.addColorStop(1,"rgba(255,150,80,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),sa=new tn(i),sa.colorSpace=we,sa}function _M(i){let t=i*2654435761%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647)/2147483647}function vM(i,t){const{w:e,h:n,d:s,kind:o="generic",seed:r=1,mat:a}=t,c=s/2,l=_M(r),d=new Map,h=(x,U)=>{d.has(U)||d.set(U,[]),d.get(U).push(x)},u=(x,U,I,B,Y,G,et)=>{const K=new O(x,U,I);K.translate(Y,G,et),h(K,B)},f=gm[Math.floor(l()*gm.length)],v=["cafe","mall","warehouse","gas","hall"].includes(o),w=n>=10;u(e+.24,1,s+.24,pM,0,.5,0);const p=Math.min(2.2,Math.max(1.5,e*.15)),m=2.75,M=(l()<.5?-1:1)*Math.min(e*.24,2.6);u(p,m,.16,4862756,M,m/2+.12,c-.12),u(p*.46,m-.12,.09,Ed,M-p*.24,m/2+.12,c-.05),u(p*.46,m-.12,.09,Ed,M+p*.24,m/2+.12,c-.05),u(.22,m+.32,.36,po,M-p/2-.11,(m+.32)/2+.1,c-.06),u(.22,m+.32,.36,po,M+p/2+.11,(m+.32)/2+.1,c-.06),u(p+.7,.36,.4,po,M,m+.3,c-.04),u(p+.9,.16,.55,bd,M,.25,c+.2),u(p+1.3,.15,.95,po,M,.13,c+.5);function S(x,U,I,B,Y){u(I,B,.14,mM,x,U,c-.11),u(I+.34,.15,.34,po,x,U-B/2-.075,c-.02),u(I+.26,.18,.28,po,x,U+B/2+.09,c-.02),Y&&(u(I*.48,B*.98,.07,f,x-I*.73,U,c+.07),u(I*.48,B*.98,.07,f,x+I*.73,U,c+.07))}const T=Math.max(1,Math.floor((n-3.6)/3)),N=1,D=1.45;for(let x=0;x<T;x++){const U=1.75+x*3;if(U+D/2>n-1)break;const I=e-1.4,B=Math.max(2,Math.round(I/2.9));for(let Y=0;Y<B;Y++){const G=-I/2+I/(B-1||1)*Y;x===0&&Math.abs(G-M)<p*.5+N*.9||v&&x===0||S(G,U,N,D,l()>.35)}}if(v){const x=Math.min(e*.72,9);u(x,2,.12,2042419,0,1.35,c-.08),u(x+.4,.24,.34,Ed,0,2.5,c+.04);const U=Math.min(e*.84,11);u(U,.12,1.7,10115658,0,2.95,c+.85);for(let I=0;I<5;I++){const B=U/5;u(B*.5,.13,1.72,15260092,-U/2+B*(I+.5),2.95,c+.85)}}if(w){const U=Math.min(e*.52,5.2);u(U,.18,1.25,po,0,4.6,c+.62),u(U,.1,.12,dc,0,4.6+1.02,c+1.2);for(let I=-2;I<=2;I++)u(.07,.9,.07,dc,I*U/5,4.6+.56,c+1.2);u(.2,.5,1.2,bd,-U/2+.3,4.6-.3,c+.5),u(.2,.5,1.2,bd,U/2-.3,4.6-.3,c+.5)}const P=M+(M>0?-1:1)*(p/2+.95);u(.1,.1,.34,dc,P,3.02,c+.16),u(.26,.06,.26,dc,P,3.24,c+.34);const z=new g(new O(.19,.3,.19),a(16767392,{emissive:16757596,emissiveIntensity:.85,roughness:.4}));z.position.set(P,3.08,c+.34),i.add(z);const V=gM(),_=new g(new Ae(2.9,3.4),new be({map:V,color:16758903,transparent:!0,opacity:.55,blending:hr,depthWrite:!1,toneMapped:!1}));_.position.set(P-.35,2.3,c+.05),i.add(_);for(const[x,U]of d){const I=Oc(U,!1);if(!I)continue;const B=new g(I,a(x));B.castShadow=!0,B.receiveShadow=!0,i.add(B)}}class Zc extends g{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Jn;const n=this,s=e.color!==void 0?new oe(e.color):new oe(8355711),o=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,c=e.shader||Zc.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,d=new Gs,h=new k,u=new k,f=new k,v=new qe,w=new k(0,0,-1),p=new Ge,m=new k,M=new k,S=new Ge,T=new qe,N=this.camera,D=new Js(o,r,{samples:l,type:wr}),P=new $i({name:c.name!==void 0?c.name:"unspecified",uniforms:d1.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});P.uniforms.tDiffuse.value=D.texture,P.uniforms.color.value=s,P.uniforms.textureMatrix.value=T,this.material=P,this.onBeforeRender=function(z,V,_){if(u.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(_.matrixWorld),v.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(v),m.subVectors(u,f),m.dot(h)>0)return;m.reflect(h).negate(),m.add(u),v.extractRotation(_.matrixWorld),w.set(0,0,-1),w.applyMatrix4(v),w.add(f),M.subVectors(u,w),M.reflect(h).negate(),M.add(u),N.position.copy(m),N.up.set(0,1,0),N.up.applyMatrix4(v),N.up.reflect(h),N.lookAt(M),N.far=_.far,N.updateMatrixWorld(),N.projectionMatrix.copy(_.projectionMatrix),T.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),T.multiply(N.projectionMatrix),T.multiply(N.matrixWorldInverse),T.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(h,u),d.applyMatrix4(N.matrixWorldInverse),p.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const x=N.projectionMatrix;S.x=(Math.sign(p.x)+x.elements[8])/x.elements[0],S.y=(Math.sign(p.y)+x.elements[9])/x.elements[5],S.z=-1,S.w=(1+x.elements[10])/x.elements[14],p.multiplyScalar(2/p.dot(S)),x.elements[2]=p.x,x.elements[6]=p.y,x.elements[10]=p.z+1-a,x.elements[14]=p.w,n.visible=!1;const U=z.getRenderTarget(),I=z.xr.enabled,B=z.shadowMap.autoUpdate;z.xr.enabled=!1,z.shadowMap.autoUpdate=!1,z.setRenderTarget(D),z.state.buffers.depth.setMask(!0),z.autoClear===!1&&z.clear(),z.render(V,N),z.xr.enabled=I,z.shadowMap.autoUpdate=B,z.setRenderTarget(U);const Y=_.viewport;Y!==void 0&&z.state.viewport(Y),n.visible=!0},this.getRenderTarget=function(){return D},this.dispose=function(){D.dispose(),n.material.dispose()}}}Zc.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Td={width:18,streetZ:20,houseFrontZ:8,plateCropBottom:.2285,gateHole:{u0:.4167,u1:.6185,vTop:.453}};function ft(i,t={}){return new Jt({color:i,roughness:.9,metalness:.02,...t})}function Q(i,t,e,n,s){const o=new g(new O(i,t,e),ft(n,s));return o.castShadow=!0,o.receiveShadow=!0,o}function _m(i,t,e,n,s=10){const o=document.createElement("canvas");o.width=o.height=512;const r=o.getContext("2d");r.fillStyle=n,r.fillRect(0,0,512,512);const a=512/i,c=512/t;for(let d=0;d<i;d++)for(let h=0;h<t;h++){const u=1-s/200+Math.random()*(s/100),f=e.match(/\d+/g).map(v=>Math.min(255,Math.round(+v*u)));r.fillStyle=`rgb(${f[0]},${f[1]},${f[2]})`,r.fillRect(d*a+1.5,h*c+1.5,a-3,c-3)}const l=new tn(o);return l.colorSpace=we,l.wrapS=l.wrapT=Ve,l}let mo=null;function vm(){if(mo)return mo;const i=512,t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d");e.fillStyle="#cbb08a",e.fillRect(0,0,i,i);for(let n=0;n<90;n++){const s=Math.random()*i,o=Math.random()*i,r=40+Math.random()*90,a=.012+Math.random()*.022,c=Math.random()>.45,l=e.createRadialGradient(s,o,0,s,o,r);l.addColorStop(0,c?`rgba(126,102,72,${a})`:`rgba(230,214,186,${a})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,o,r,0,Math.PI*2),e.fill()}for(let n=0;n<900;n++)e.fillStyle=`rgba(96,78,56,${.015+Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*i,1.4,1.4);return mo=new tn(t),mo.colorSpace=we,mo.wrapS=mo.wrapT=Ve,mo}let Is=null;function xM(){if(Is)return Is;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#a8916f",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*32,o=n*64+s-32,r=e*64,a=158+(e*7+n*5)%4*9;t.fillStyle=`rgb(${a},${a-18},${a-52})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(104,86,62,0.55)",t.fillRect(o,r,64,2),t.fillRect(o,r,2,64)}return Is=new tn(i),Is.colorSpace=we,Is.wrapS=Is.wrapT=Ve,Is.repeat.set(9,7),Is}let Ls=null;function wM(){if(Ls)return Ls;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#d8c7a4",t.fillRect(0,0,128,128);const e=["#4a6f7a","#7d5560","#cdbb98","#41665c","#6f8f96","#a8825f"];let n=7;const s=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<128;o+=8)for(let r=0;r<128;r+=8){const a=e[Math.floor(s()*e.length)];t.fillStyle=s()<.08?"#b9a684":a,t.fillRect(o+1,r+1,6,6),t.fillStyle=`rgba(20,16,12,${.05+s()*.16})`,t.fillRect(o+1,r+1,6,6)}return Ls=new tn(i),Ls.colorSpace=we,Ls.wrapS=Ls.wrapT=Ve,Ls.repeat.set(16,3),Ls}function yM(i=2.5,t=.62){const n=new Ae(t,i,1,5),s=n.attributes.position;for(let o=0;o<s.count;o++){const a=(s.getY(o)+i/2)/i;s.setX(o,s.getX(o)*(1-a*.72)),s.setZ(o,-a*a*i*.42)}return n.computeVertexNormals(),n.translate(0,i/2,0),n}function xm(i,t,e=6){const n=new $t;n.position.set(i,0,t);const s=new g(new it(.17,.3,e,8),ft(9071172));s.position.y=e/2,s.castShadow=!0,n.add(s);const o=ft(4156218,{side:ze}),r=new g(new Wt(.34,8,6),ft(4878138));r.position.y=e+.1,r.castShadow=!0,n.add(r);const a=11;for(let c=0;c<a;c++){const l=c/a*Math.PI*2+(c%2?.12:0),d=c%3===0,h=d?3:2.4,u=new $t;u.position.set(0,e+.12,0),u.rotation.y=l;const f=new g(yM(h,d?.7:.56),o);f.rotation.x=d?1.25:.85,f.castShadow=!0,u.add(f),n.add(u)}return n}let Ds=null;function MM(){if(Ds)return Ds;const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#3f9fbe",t.fillRect(0,0,256,256);for(let e=0;e<90;e++){const n=e*37%256,s=40+e*53%150,o=e*71%256;t.strokeStyle=e%3===0?"rgba(226,248,252,0.30)":"rgba(28,104,128,0.22)",t.lineWidth=1+e%3,t.beginPath(),t.moveTo(o,n),t.bezierCurveTo(o+s*.3,n-5,o+s*.6,n+5,o+s,n),t.stroke()}return Ds=new tn(i),Ds.colorSpace=we,Ds.wrapS=Ds.wrapT=Ve,Ds.repeat.set(2.5,3.5),Ds}function SM({group:i,addCollider:t,toWorld:e,addInterior:n}){const{width:s,streetZ:o,houseFrontZ:r}=Td,a=s/2,c=s/1.5,l=Td.plateCropBottom,d=c*(1-l),h=Td.gateHole,u=-.01760000000000006*s,f=(h.u0-.5)*s+u,v=(h.u1-.5)*s+u,w=(h.vTop-l)*c,p=-a+u,m=a+u,M=.6,S=new xa().load("/emy-world-3d/art/villa_front_wide.webp");S.colorSpace=we,S.wrapS=S.wrapT=kn;const T=ft(10980454),N=(E,y,L,W,J,vt,te,Qt,Nt,de)=>{const Qe=new Ae(y-E,W-L);let Ke;if(de)Ke=new g(Qe,T),Ke.rotation.y=Math.PI;else{const mn=S.clone();mn.needsUpdate=!0,mn.wrapS=mn.wrapT=kn,mn.repeat.set(vt-J,Qt-te),mn.offset.set(J,te),Ke=new g(Qe,new be({map:mn,toneMapped:!1}))}Ke.position.set((E+y)/2,(L+W)/2,Nt),Ke.receiveShadow=!de,i.add(Ke)};N(p,f,0,d,0,h.u0,l,1,o),N(v,m,0,d,h.u1,1,l,1,o),N(f,v,w,d,h.u0,h.u1,h.vTop,1,o),N(p,f,0,d,0,1,0,1,o-M,!0),N(v,m,0,d,0,1,0,1,o-M,!0),N(f,v,w,d,0,1,0,1,o-M,!0);const D=(E,y,L,W,J)=>{const vt=new g(new Ae(E,y),T);vt.rotation.y=J,vt.position.set(L,W,o-M/2),i.add(vt)};D(M,w,f,w/2,Math.PI/2),D(M,w,v,w/2,-Math.PI/2);const P=new g(new Ae(v-f,M),T);P.rotation.x=Math.PI/2,P.position.set((f+v)/2,w,o-M/2),i.add(P),[[p,f],[v,m]].forEach(([E,y])=>{const L=e((E+y)/2,o-M/2);t(L.x,L.z,y-E,M+.2)});const z=ft(2369068,{metalness:.5,roughness:.5}),V=w-.1,_=(v-f)/2;[-1,1].forEach(E=>{const y=new $t;y.position.set(E<0?f+.05:v-.05,0,o-.16),y.rotation.y=-E*1.18;for(let L=0;L<7;L++){const W=new g(new O(.05,V,.05),z);W.position.set(-E*(.14+L*(_-.28)/6),V/2+.04,0),W.castShadow=!0,y.add(W)}[.3,V*.55,V-.16].forEach(L=>{const W=new g(new O(_-.14,.06,.05),z);W.position.set(-E*_/2,L,0),y.add(W)}),i.add(y)});const x=o-r,U=new g(new O(s-1.2,.16,x),new Jt({map:xM(),roughness:1}));U.position.set(0,.08,(o+r)/2),U.receiveShadow=!0,i.add(U);const I=-4.35,B=ft(14074266,{roughness:.9}),Y=ft(5128233,{roughness:.97}),G=o-M,et=new g(new Ae(1.7,2),Y);et.position.set(I,1.05,G+.02),i.add(et),[-1,1].forEach(E=>{const y=Q(.22,2.15,.14,12560256);y.position.set(I+E*.96,1.075,G-.05),i.add(y);const L=Q(.3,.22,.2,11573874);L.position.set(I+E*.96,.11,G-.08),i.add(L)});const K=new g(new it(1.07,1.07,.14,22,1,!1,0,Math.PI),B);K.rotation.x=Math.PI/2,K.position.set(I,2.15,G-.05),i.add(K);const mt=new g(new it(.86,.86,.1,20,1,!1,0,Math.PI),Y);mt.rotation.x=Math.PI/2,mt.position.set(I,2.15,G+.02),i.add(mt);const Et=ft(3498031,{roughness:.9}),bt=ft(4485178,{roughness:.9}),jt=ft(5340485,{roughness:.9});for(let E=0;E<76;E++){const y=E/75,L=.4+y*2.7,W=1.25*(1-y*.72),J=Math.sin(E*2.3)*W+Math.sin(E*.7)*.25,vt=.062+E*7%6*.015,te=new g(new Wt(vt,6,4),[Et,bt,jt][E%3]);te.position.set(-5.9+J,L,G-.14-E*3%5*.055),te.scale.set(1,.72,.5),te.rotation.set(.3*Math.sin(E),E*.7,.4*Math.cos(E*1.3)),i.add(te)}const ie=Q(1.7,.09,.46,13087114);ie.position.set(I,.45,G-.62),i.add(ie),[-.62,.62].forEach(E=>{const y=Q(.16,.42,.4,11771256);y.position.set(I+E,.21,G-.62),i.add(y)});const ot=I+1.12,xt=G-.34,Pt=3092276,Ut=Q(.05,.44,.3,Pt);Ut.position.set(ot,2.36,G-.14),i.add(Ut);const se=Q(.05,.05,.32,Pt);se.position.set(ot,2.6,G-.26),i.add(se);const Kt=new g(new Hn(.2,.14,4),ft(Pt,{metalness:.5,roughness:.6}));Kt.rotation.y=Math.PI/4,Kt.position.set(ot,2.53,xt),i.add(Kt);const Ct=Q(.26,.04,.26,Pt);Ct.position.set(ot,2.17,xt),i.add(Ct),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([E,y])=>{const L=Q(.024,.34,.024,Pt);L.position.set(ot+E*.1,2.35,xt+y*.1),i.add(L)});const Dt=new g(new O(.16,.3,.16),new Jt({color:16768174,emissive:16755023,emissiveIntensity:.26,roughness:.55,transparent:!0,opacity:.8}));Dt.position.set(ot,2.35,xt),i.add(Dt);const Vt=new g(new Wt(.028,8,6),ft(Pt));Vt.position.set(ot,2.62,xt),i.add(Vt);const R=new Je(16761478,2.6,6,2);R.position.set(ot,2.3,xt-.18),i.add(R);const ut=vm();ut.repeat.set(1.35,.62);const nt=new Jt({map:ut,roughness:.95}),rt={"-1":3.5,1:1.45};[-1,1].forEach(E=>{const y=rt[String(E)],L=new g(new O(.5,y,x),nt);L.position.set(E*(a-.9),y/2,(o+r)/2),L.castShadow=!0,L.receiveShadow=!0,i.add(L);const W=Q(.6,.26,x,10125401);W.position.set(E*(a-.9),.13,(o+r)/2),i.add(W);const J=Q(.66,.12,x,12757892);J.position.set(E*(a-.9),y+.06,(o+r)/2),i.add(J);const vt=e(E*(a-.9),(o+r)/2);t(vt.x,vt.z,.6,x)});const ht=new $t;ht.position.set(0,0,14.4);const Tt=3.6,It=5,C=.45,b=new Zc(new Ae(Tt,It),{clipBias:.004,textureWidth:384,textureHeight:384,color:4025206});b.rotation.x=-Math.PI/2,b.position.y=.26,ht.add(b);const H=new g(new Ae(Tt,It),new be({map:MM(),transparent:!0,opacity:.34,depthWrite:!1}));H.rotation.x=-Math.PI/2,H.position.y=.272,ht.add(H);const ct=H.material.map,wt=()=>{const E=performance.now();ct.offset.x=E*45e-6%1,ct.offset.y=E*28e-6%1,H.material.opacity=.3+Math.sin(E*7e-4)*.08,requestAnimationFrame(wt)};requestAnimationFrame(wt);const dt=new Jt({map:wM(),roughness:.85}),kt=.34;[[C,kt,It+C*2,-2.025,0],[C,kt,It+C*2,Tt/2+C/2,0],[Tt,kt,C,0,It/2+C/2],[Tt,kt,C,0,-2.725]].forEach(([E,y,L,W,J])=>{const vt=new g(new O(E,y,L),dt);vt.position.set(W,y/2,J),vt.castShadow=!0,vt.receiveShadow=!0,ht.add(vt)});const lt=new be({color:3099216});[[Tt+.1,.06,0,-2.53],[Tt+.1,.06,0,It/2+.03],[.06,It,-1.83,0],[.06,It,Tt/2+.03,0]].forEach(([E,y,L,W])=>{const J=new g(new O(E,.04,y),lt);J.position.set(L,kt-.01,W),ht.add(J)}),i.add(ht);const pe=e(0,14.4);t(pe.x,pe.z,Tt+C*2,It+C*2),[-1,1].forEach(E=>{const y=Q(1.9,.06,x-.6,13218959);y.position.set(E*3.35,.19,(o+r)/2),i.add(y)}),[[-7.7,16.2],[-7.9,18.9],[7.6,17]].forEach(([E,y])=>{const L=xm(E,y,6.5);i.add(L);const W=e(E,y);t(W.x,W.z,.8,.8)}),[[-4.4,18.6],[4.4,18.6]].forEach(([E,y])=>{const L=new g(new it(.5,.36,.8,10),ft(11036490));L.position.set(E,.4,y),L.castShadow=!0,i.add(L);const W=[4156216,4880962,3498031,5340485];for(let J=0;J<9;J++){const vt=J/9*Math.PI*2+J%3*.3,te=.28+J*5%4*.045,Qt=new g(new Wt(te,8,6),ft(W[J%4]));Qt.position.set(E+Math.cos(vt)*.22,1.05+J*3%5*.055,y+Math.sin(vt)*.22),Qt.scale.set(1,.72,1),Qt.rotation.set(.4*Math.sin(vt),vt,.3*Math.cos(vt)),Qt.castShadow=!0,i.add(Qt)}});const At=ft(11036490),pt=ft(5208644);ft(11023710);const at=(E,y,L=1)=>{const W=new $t;W.position.set(E,0,y);const J=new g(new it(.42*L,.3*L,.72*L,12),At);J.position.y=.36*L,J.castShadow=!0,W.add(J);const vt=[4156216,4880962,3498031];for(let Qt=0;Qt<11;Qt++){const Nt=new g(new Wt(.22*L,8,6),ft(vt[Qt%3])),de=Qt/11*Math.PI*2+Qt%4*.2,Qe=(.78+Qt*7%6/10*.5)*L;Nt.position.set(Math.cos(de)*(.16+Qt*3%5/40)*L,Qe,Math.sin(de)*(.16+Qt*5%5/40)*L),Nt.scale.set(1,.55,.8),Nt.rotation.set(.5*Math.sin(de),-de,.4*Math.cos(de)),Nt.castShadow=!0,W.add(Nt)}for(let Qt=0;Qt<3;Qt++){const Nt=new g(new Wt(.2*L,8,6),pt),de=Qt/3*Math.PI*2+.6;Nt.position.set(Math.cos(de)*.13*L,(1.05+Qt%2*.14)*L,Math.sin(de)*.13*L),Nt.scale.set(1,.75,1),W.add(Nt)}i.add(W);const te=e(E,y);t(te.x,te.z,.9*L,.9*L)};[[-6.4,18.3,1],[-6.7,15.6,.85],[-6.4,12.9,1.1],[6.2,18.2,.9],[6.5,12.4,1]].forEach(([E,y,L])=>at(E,y,L));const St=13877408,yt=9071172;[[3.4,15.2],[3.4,13.3]].forEach(([E,y])=>{const L=new $t;L.position.set(E,0,y),L.rotation.y=-.06;const W=Q(.76,.09,2,yt);W.position.y=.34,L.add(W);const J=Q(.66,.1,1.3,St,{roughness:.95});J.position.set(0,.44,.32),L.add(J);const vt=Q(.66,.1,.82,St,{roughness:.95});vt.position.set(0,.66,-.66),vt.rotation.x=.62,L.add(vt),[-1,1].forEach(te=>{const Qt=Q(.06,.06,2,yt);Qt.position.set(te*.36,.44,0),L.add(Qt)}),[[-.3,.86],[.3,.86],[-.3,-.86],[.3,-.86]].forEach(([te,Qt])=>{const Nt=Q(.07,.34,.07,yt);Nt.position.set(te,.17,Qt),L.add(Nt)}),i.add(L)});const qt=8,ue=r-15,q={uA:.4362,uB:1,vA:.5166,vB:1},st=qt*2*(q.vB-q.vA)*1024/((q.uB-q.uA)*1536),_t={x0:-5.23,x1:-3.47,top:2.9},tt=new xa().load("/emy-world-3d/art/villa_courtyard.webp");tt.colorSpace=we,tt.wrapS=tt.wrapT=kn,((E,y,L,W,J,vt,te,Qt,Nt,de,Qe,Ke,mn)=>{const yi=Fn=>te+(Fn-y)/(L-y)*(Qt-te),kl=Fn=>Nt+Fn/W*(de-Nt),qr=(Fn,Mi,ro,Fa,Oa,Yr,lp,sg,og,rg)=>{const dp=new Ae(Mi-Fn,Fa-ro);let $r;if(rg)$r=new g(dp,T),$r.rotation.y=Math.PI;else{const Bo=E.clone();Bo.needsUpdate=!0,Bo.wrapS=Bo.wrapT=kn,Bo.repeat.set(Yr-Oa,sg-lp),Bo.offset.set(Oa,lp),$r=new g(dp,new be({map:Bo,toneMapped:!1}))}$r.position.set((Fn+Mi)/2,(ro+Fa)/2,og),i.add($r)};[!1,!0].forEach(Fn=>{const Mi=Fn?J-vt:J;qr(y,Qe,0,W,te,yi(Qe),Nt,de,Mi,Fn),qr(Ke,L,0,W,yi(Ke),Qt,Nt,de,Mi,Fn),qr(Qe,Ke,mn,W,yi(Qe),yi(Ke),kl(mn),de,Mi,Fn)});const cp=(Fn,Mi,ro,Fa,Oa)=>{const Yr=new g(new Ae(Fn,Mi),T);Yr.rotation.y=Oa,Yr.position.set(ro,Fa,J-vt/2),i.add(Yr)};cp(vt,mn,Qe,mn/2,Math.PI/2),cp(vt,mn,Ke,mn/2,-Math.PI/2);const Hl=new g(new Ae(Ke-Qe,vt),T);Hl.rotation.x=Math.PI/2,Hl.position.set((Qe+Ke)/2,mn,J-vt/2),i.add(Hl),[[y,Qe],[Ke,L]].forEach(([Fn,Mi])=>{const ro=e((Fn+Mi)/2,J-vt/2);t(ro.x,ro.z,Mi-Fn,vt+.2)})})(tt,-qt,qt,st,r,.4,q.uA,q.uB,q.vA,q.vB,_t.x0,_t.x1,_t.top);const Gt=-qt,ce=.6,Zt=-14,le=-7,nn=(E,y,L,W)=>{const J=Q(qt*2+L,y,r+.35-le+L/2,W);J.position.set(0,E,(r+.35+le)/2+L/4),i.add(J);const vt=Q(qt-ce+L/2,y,le-Zt+.35+L/2,W);vt.position.set((ce+qt)/2+L/4,E,(le+Zt-.35)/2),i.add(vt)};nn(st+.15,.35,0,10125148),nn(st-.25,.4,.1,15259828);const Ze=Q(qt*2-.4,.2,1.8,14205856);Ze.position.set(0,.1,r+.9),Ze.receiveShadow=!0,i.add(Ze),[-1,1].forEach(E=>{const y=Q(.14,_t.top,.56,12559484);y.position.set(E<0?_t.x0+.07:_t.x1-.07,_t.top/2,r-.2),i.add(y)});const Ln=Q(_t.x1-_t.x0,.16,.56,12559484);Ln.position.set((_t.x0+_t.x1)/2,_t.top-.08,r-.2),i.add(Ln);const ke=_t.x1-_t.x0-.14,sn=_t.top-.26,bn=.07,ui=6965803,Fe=9069112,yn={roughness:.32,metalness:.72},Le=new $t;Le.position.set(_t.x0+.07,.02,r-.12),Le.rotation.y=-1.02;const Nn=Q(ke,sn,bn,ui,{roughness:.74});Nn.position.set(-ke/2,sn/2,0),Le.add(Nn),[[ke*.6,sn*.3,-ke/2,sn*.3],[ke*.6,sn*.4,-ke/2,sn*.72]].forEach(([E,y,L,W])=>{[-1,1].forEach(J=>{const vt=Q(E,y,.022,Fe,{roughness:.8});vt.position.set(L,W,J*(bn/2+.004)),Le.add(vt)})}),[-1,1].forEach(E=>{const y=E*(bn/2+.008),L=10516549;[-1,1].forEach(W=>{const J=Q(.075,sn,.016,L);J.position.set(W<0?-.037:-1.5830000000000002,sn/2,y),Le.add(J)}),[.06,sn*.52,sn-.05].forEach(W=>{const J=Q(ke,.07,.016,L);J.position.set(-ke/2,W,y),Le.add(J)})});const Te=Q(.014,sn-.06,bn+.02,11569746);Te.position.set(-ke,sn/2,0),Le.add(Te),[-1,1].forEach(E=>{const y=Q(.1,.24,.014,11569982,yn);y.position.set(-1.4700000000000002,1.04,E*(bn/2+.018)),Le.add(y);const L=Q(.13,.032,.032,11569982,yn);L.position.set(-1.4100000000000001,1.04,E*(bn/2+.048)),Le.add(L)}),i.add(Le);const Re=(_t.x0+_t.x1)/2,De=new Je(16770236,42,24,2);De.position.set(Re,4.2,r+6),i.add(De);const Ce=new Je(16767398,12,18,2);Ce.position.set(Re,1.9,r+3.2),i.add(Ce);const A=new Je(16765602,3,9,2);A.position.set(Re,2.6,r-2.2),i.add(A);const F=qt,$=ue,j=r,X=3.9,gt=.35;if(n){const E=e(-F,$),y=e(F,j);n(Math.min(E.x,y.x),Math.max(E.x,y.x),Math.min(E.z,y.z),Math.max(E.z,y.z),3.9)}const Ft=(()=>{const E=document.createElement("canvas");E.width=E.height=512;const y=E.getContext("2d"),L=7,W=512/L;for(let vt=0;vt<L;vt++){const te=.88+Math.random()*.24;y.fillStyle=`rgb(${Math.round(150*te)},${Math.round(104*te)},${Math.round(66*te)})`,y.fillRect(0,vt*W,512,W);for(let Qt=0;Qt<26;Qt++){y.strokeStyle=`rgba(88,58,34,${.04+Math.random()*.07})`,y.lineWidth=1;const Nt=vt*W+Math.random()*W;y.beginPath(),y.moveTo(0,Nt);for(let de=0;de<=512;de+=32)y.lineTo(de,Nt+Math.sin(de*.014+vt*2)*1.6);y.stroke()}y.fillStyle="rgba(58,36,20,0.5)",y.fillRect(vt*.29%1*512,vt*W,2,W),y.fillStyle="rgba(52,32,18,0.45)",y.fillRect(0,vt*W,512,2)}const J=new tn(E);return J.colorSpace=we,J.wrapS=J.wrapT=Ve,J.repeat.set(F*2/1.4,(j-$)/3),J})(),Xt=new g(new O(F*2,.2,j-$),new Jt({map:Ft,roughness:.72}));Xt.position.set(0,.1,(j+$)/2-.3),Xt.receiveShadow=!0,i.add(Xt);const Yt=(()=>{const E=document.createElement("canvas");E.width=E.height=256;const y=E.getContext("2d"),L=y.createRadialGradient(128,128,10,128,128,176);L.addColorStop(0,"#efe0c2"),L.addColorStop(.55,"#d9c6a4"),L.addColorStop(1,"#b39a78"),y.fillStyle=L,y.fillRect(0,0,256,256);const W=new tn(E);return W.colorSpace=we,W})(),re=new Jt({map:Yt,roughness:.95,emissive:14272164,emissiveIntensity:.34}),he=(j+$)/2-.45+(j-$-.9)/2,ne=(j+$)/2-.45-(j-$-.9)/2,ye=6.5,Ee=-1.9,Oe=-6.6,Dn=(E,y,L,W)=>{const J=new g(new O(y-E,.24,L-W),re);J.position.set((E+y)/2,X,(L+W)/2),i.add(J)};Dn(-F-.2,ye,he,ne),Dn(ye,F+.2,he,Ee),Dn(ye,F+.2,Oe,ne);const Pe=j-$,ee=(j+$)/2,rn=vm().clone();rn.needsUpdate=!0,rn.wrapS=rn.wrapT=Ve,rn.repeat.set(1.1,.9);const _e=new Jt({map:rn,bumpMap:rn,bumpScale:.045,color:16777215,roughness:.95});[-1,1].forEach(E=>{const y=new g(new O(gt,st,Pe),_e);y.position.set(E*F,st/2,ee),y.receiveShadow=!0,i.add(y);const L=e(E*F,ee);t(L.x,L.z,gt+.1,Pe)});const pn=5.7,Wn=1.4,dn=2.3,Ar=pn-Wn/2,cn=pn+Wn/2;for(const[E,y]of[[-F,Ar],[cn,F]]){const L=y-E,W=new g(new O(L,st,gt),_e);W.position.set((E+y)/2,st/2,$),W.receiveShadow=!0,i.add(W);const J=e((E+y)/2,$);t(J.x,J.z,L,gt+.1)}const fi=new g(new O(Wn,st-dn,gt),_e);fi.position.set(pn,(st+dn)/2,$),fi.receiveShadow=!0,i.add(fi);const Co=ft(13349261,{roughness:.95});[-1,1].forEach(E=>{const y=new g(new O(.05,dn,gt+.04),Co);y.position.set(pn+E*(Wn/2-.025),dn/2,$),i.add(y)});const Xn=new g(new O(Wn,.05,gt+.04),Co);Xn.position.set(pn,dn-.025,$),i.add(Xn);const Po=ft(7031342,{roughness:.7});[-1,1].forEach(E=>{const y=new g(new O(.09,dn+.09,.06),Po);y.position.set(pn+E*(Wn/2+.045),(dn+.09)/2,$+gt/2+.03),i.add(y)});const Aa=new g(new O(Wn+.18,.09,.06),Po);Aa.position.set(pn,dn+.045,$+gt/2+.03),i.add(Aa);const Rr=new g(new O(Wn+.1,.03,gt+.16),ft(9069112,{roughness:.6}));Rr.position.set(pn,.215,$),i.add(Rr);const Fi=2.6,ws=1.7,ys=1.9,Cr=new Jt({color:13624554,transparent:!0,opacity:.35,roughness:.1,metalness:.2}),Jh=new g(new O(.06,ws,Fi),Cr);Jh.position.set(-F+.235,ys,1.2),i.add(Jh),[-1,1].forEach(E=>{const y=Q(.1,ws,.1,12559484);y.position.set(-F+.26,ys,1.2+E*Fi/2),i.add(y)});const jh=Q(.28,.09,Fi+.3,15919314);jh.position.set(-F+.16,ys-ws/2-.05,1.2),i.add(jh);const jc=(()=>{const E=document.createElement("canvas");E.width=512,E.height=336;const y=E.getContext("2d"),L=y.createLinearGradient(0,0,0,150);L.addColorStop(0,"#efb768"),L.addColorStop(.55,"#f6cf95"),L.addColorStop(1,"#f3d6a6"),y.fillStyle=L,y.fillRect(0,0,512,150),y.fillStyle="#c8a678",y.fillRect(0,132,512,34),y.fillStyle="#a98a60",y.fillRect(0,162,512,6);for(let Nt=0;Nt<30;Nt++){const de=Nt*43%540-14,Qe=120+Nt*31%18;y.fillStyle="rgba(112,142,92,0.75)",y.beginPath(),y.ellipse(de,Qe,30+Nt%3*10,14+Nt%4*4,0,0,Math.PI*2),y.fill()}for(let Nt=0;Nt<22;Nt++){const de=Nt*61%560-24,Qe=150+Nt*47%22;y.fillStyle=Nt%2?"rgba(64,104,58,0.9)":"rgba(78,118,66,0.9)",y.beginPath(),y.ellipse(de,Qe,34+Nt%4*9,17+Nt%3*5,0,0,Math.PI*2),y.fill()}y.strokeStyle="rgba(226,214,150,0.45)",y.lineWidth=3,y.beginPath(),y.moveTo(0,152);for(let Nt=0;Nt<=512;Nt+=32)y.lineTo(Nt,150+Math.sin(Nt*.05)*5);y.stroke(),y.fillStyle="#d9c9a6",y.fillRect(0,176,512,10);const W=y.createLinearGradient(0,186,0,336);W.addColorStop(0,"#7fb0a8"),W.addColorStop(.5,"#5e9490"),W.addColorStop(1,"#3d6f74"),y.fillStyle=W,y.fillRect(0,186,512,150);const J=y.createLinearGradient(0,186,0,280);J.addColorStop(0,"rgba(247,214,164,0.45)"),J.addColorStop(1,"rgba(247,214,164,0)"),y.fillStyle=J,y.fillRect(0,186,512,94);for(let Nt=0;Nt<9;Nt++){const de=196+Nt*15,Qe=.3-Nt*.022;for(let Ke=0;Ke<7;Ke++){const mn=26+Nt*6,yi=(Ke*79+Nt*37)%512-20;y.fillStyle=`rgba(250,240,220,${Qe})`,y.fillRect(yi,de+Ke*13%7,mn,2+Nt*.4)}}const vt=y.createLinearGradient(0,0,512,0);vt.addColorStop(0,"rgba(40,26,14,0.34)"),vt.addColorStop(.14,"rgba(40,26,14,0)"),vt.addColorStop(.86,"rgba(40,26,14,0)"),vt.addColorStop(1,"rgba(40,26,14,0.34)"),y.fillStyle=vt,y.fillRect(0,0,512,336);const te=y.createLinearGradient(0,0,0,336);te.addColorStop(0,"rgba(40,26,14,0.30)"),te.addColorStop(.18,"rgba(40,26,14,0)"),te.addColorStop(.84,"rgba(40,26,14,0)"),te.addColorStop(1,"rgba(40,26,14,0.28)"),y.fillStyle=te,y.fillRect(0,0,512,336);const Qt=new tn(E);return Qt.colorSpace=we,Qt})(),Qc=new g(new Ae(Fi,ws),new be({map:jc}));Qc.rotation.y=Math.PI/2,Qc.position.set(-F+.215,ys,1.2),i.add(Qc),[[0,ws/2+.05,Fi+.3,.1],[0,-ws/2-.05,Fi+.3,.1]].forEach(([E,y,L,W])=>{const J=Q(.12,W,L,12559484);J.position.set(-F+.25,ys+E,1.2+y),i.add(J)}),[-1,1].forEach(E=>{const y=Q(.12,ws+.2,.1,12559484);y.position.set(-F+.25,ys,1.2+E*(Fi/2+.05)),i.add(y)});const Qh=Q(.08,.07,Fi,12559484);Qh.position.set(-F+.265,ys+ws/2-.22,1.2),i.add(Qh);const tu=new g(new O(.05,.04,.12),ft(12163672,{metalness:.25,roughness:.55}));tu.position.set(-F+.25,ys-.1,1.2),i.add(tu);const eu=(E,y,L,W,J)=>{const vt=new g(new Ae(L,W),new be({map:jc}));vt.rotation.y=E>0?Math.PI/2:-Math.PI/2,vt.position.set(E*(-F+.215),J,y),i.add(vt);const te=new g(new O(.05,W,L),Cr);te.position.set(E*(-F+.235),J,y),i.add(te),[-1,1].forEach(Nt=>{const de=Q(.12,W+.2,.1,12559484);de.position.set(E*(-F+.25),J,y+Nt*(L/2+.05)),i.add(de)}),[-1,1].forEach(Nt=>{const de=Q(.12,.1,L+.3,12559484);de.position.set(E*(-F+.25),J+Nt*(W/2+.05),y),i.add(de)});const Qt=Q(.3,.09,L+.3,15919314);Qt.position.set(E*(-F+.16),J-W/2-.05,y),i.add(Qt)},G1=(()=>{const L=document.createElement("canvas");L.width=768,L.height=512;const W=L.getContext("2d"),J=W.createLinearGradient(0,0,0,512*.72);J.addColorStop(0,"#8c5f74"),J.addColorStop(.42,"#e08a4e"),J.addColorStop(.72,"#f6c884"),J.addColorStop(1,"#f3d9a8"),W.fillStyle=J,W.fillRect(0,0,768,512*.72);const vt=W.createRadialGradient(768*.68,512*.6,4,768*.68,512*.6,512*.4);vt.addColorStop(0,"rgba(255,244,208,0.95)"),vt.addColorStop(.25,"rgba(255,206,130,0.55)"),vt.addColorStop(1,"rgba(255,190,120,0)"),W.fillStyle=vt,W.fillRect(0,0,768,512),W.fillStyle="rgba(126,86,84,0.55)",W.beginPath(),W.moveTo(0,512*.7);for(let Nt=0;Nt<=768;Nt+=24)W.lineTo(Nt,512*.7-Math.sin(Nt*.006)*26-Math.sin(Nt*.017)*12);W.lineTo(768,512),W.lineTo(0,512),W.closePath(),W.fill(),W.fillStyle="#6f5a44",W.fillRect(0,512*.78,768,512*.22);const te=W.createLinearGradient(0,512*.78,0,512);te.addColorStop(0,"rgba(240,196,132,0.85)"),te.addColorStop(1,"rgba(150,120,96,0.6)"),W.fillStyle=te,W.fillRect(0,512*.79,768,512*.1),[[.24,1],[.34,.78]].forEach(([Nt,de])=>{const Qe=768*Nt,Ke=512*.79;W.strokeStyle="#4a3524",W.lineWidth=5*de,W.beginPath(),W.moveTo(Qe,Ke),W.quadraticCurveTo(Qe+8*de,Ke-90*de,Qe+2*de,Ke-170*de),W.stroke();for(let mn=0;mn<7;mn++){const yi=-Math.PI*.9+mn/6*Math.PI*1.8,kl=Qe+2*de+Math.cos(yi)*70*de,qr=Ke-170*de+Math.sin(yi)*46*de+26*de;W.strokeStyle="#3f5b3a",W.lineWidth=3*de,W.beginPath(),W.moveTo(Qe+2*de,Ke-170*de),W.quadraticCurveTo(Qe+Math.cos(yi)*40*de,Ke-180*de+Math.sin(yi)*24*de,kl,qr),W.stroke()}});const Qt=new tn(L);return Qt.colorSpace=we,Qt})(),Io=2.9,Pr=Io*512/768,nu=new g(new Ae(Io,Pr),new Jt({map:G1,roughness:.9,metalness:0}));nu.position.set(0,2.15,$+.2),i.add(nu);const W1=ft(7031342);[[0,Pr/2+.07,Io+.3,.14],[0,-Pr/2-.07,Io+.3,.14],[Io/2+.07,0,.14,Pr+.28],[-Io/2-.07,0,.14,Pr+.28]].forEach(([E,y,L,W])=>{const J=new g(new O(L,W,.1),W1);J.position.set(E,2.15+y,$+.22),i.add(J)});const to=new $t;to.position.set(0,0,$+.55);const iu=Q(2.6,.82,.62,7031342);iu.position.y=.55,to.add(iu);const su=Q(2.72,.07,.68,8215096);su.position.y=.99,to.add(su),[-1,1].forEach(E=>{const y=new g(new Wt(.045,8,6),ft(12163672,{metalness:.25,roughness:.55}));y.position.set(E*.32,.6,.33),to.add(y)}),[[-.9,9071178,.34],[-.5,3103338,.3],[.7,9058890,.28]].forEach(([E,y,L])=>{const W=Q(.1,L,.22,y);W.position.set(E,1.06+L/2,0),to.add(W)});const ou=new g(new it(.13,.09,.34,10),ft(10465448,{roughness:.5}));ou.position.set(.25,1.2,0),to.add(ou),i.add(to);const ru=e(0,$+.55);t(ru.x,ru.z,2.7,.7);const oi=new $t;oi.position.set(.4,0,-4.6);const tl=13208212,au=Q(3.4,.5,1.1,tl);au.position.y=.45,oi.add(au);const cu=Q(3.4,1.05,.3,tl);cu.position.set(0,1.02,-.4),oi.add(cu),[-.82,.82].forEach(E=>{const y=Q(1.5,.72,.2,14262438);y.position.set(E,1.02,-.24),y.rotation.x=-.06,oi.add(y)}),[[-1.05,3103338],[1.05,14203e3]].forEach(([E,y])=>{const L=Q(.44,.44,.16,y);L.position.set(E,.86,-.1),L.rotation.z=.12*Math.sign(E),oi.add(L)}),ft(12090243),[-.82,.82].forEach(E=>{const y=Q(1.52,.16,1,14262438);y.position.set(E,.76,.02),oi.add(y),[[0,.505],[0,-.505]].forEach(([,L])=>{const W=Q(1.52,.018,.018,12090243);W.position.set(E,.845,.02+L),oi.add(W)}),[-.76,.76].forEach(L=>{const W=Q(.018,.018,1,12090243);W.position.set(E+L,.845,.02),oi.add(W)})}),[-1,1].forEach(E=>{const y=Q(.32,.74,1.1,tl);y.position.set(E*1.65,.7,0);const L=Q(.38,.1,1.16,14262438);L.position.set(E*1.65,1.06,0),oi.add(L),oi.add(y);const W=Q(.7,.18,.8,15255236);W.position.set(E*.75,.78,.05),oi.add(W)}),[[-1.5,-.42],[1.5,-.42],[-1.5,.42],[1.5,.42]].forEach(([E,y])=>{const L=Q(.12,.2,.12,5914406);L.position.set(E,.1,y),oi.add(L)}),i.add(oi);const X1=(()=>{const E=document.createElement("canvas");E.width=384,E.height=256;const y=E.getContext("2d");y.fillStyle="#8a3a3a",y.fillRect(0,0,384,256),y.fillStyle="#2f5a6a",y.fillRect(0,0,384,26),y.fillRect(0,230,384,26),y.fillStyle="#d8b878",y.fillRect(0,26,384,5),y.fillRect(0,225,384,5);for(let W=0;W<5;W++){const J=44+W*74;y.beginPath(),y.moveTo(J,128),y.lineTo(J+26,92),y.lineTo(J+52,128),y.lineTo(J+26,164),y.closePath(),y.fill(),y.fillStyle="#8a3a3a",y.beginPath(),y.moveTo(J+13,128),y.lineTo(J+26,110),y.lineTo(J+39,128),y.lineTo(J+26,146),y.closePath(),y.fill(),y.fillStyle="#d8b878"}for(let W=0;W<2600;W++)y.fillStyle=`rgba(40,20,16,${.03+Math.random()*.05})`,y.fillRect(Math.random()*384,Math.random()*256,2,1);const L=new tn(E);return L.colorSpace=we,L})(),lu=new g(new O(5.4,.05,3.6),new Jt({map:X1,roughness:.95}));lu.position.set(0,.245,-2.4),i.add(lu);const du=new g(new O(5.52,.03,3.72),ft(7286575));du.position.set(0,.225,-2.4),i.add(du);const Ra=ft(15524038);[[0,F-.19,F*2,.06],[0,-F+.19,F*2,.06]].forEach(([E,y,L,W])=>{const J=new g(new O(L,.14,W),Ra);J.position.set(E,.24,y),i.add(J)}),[-1,1].forEach(E=>{const y=new g(new O(.06,.14,j-$-.4),Ra);y.position.set(E*(F-.19),.24,ee),i.add(y)});const q1=ft(14272932);[-1,1].forEach(E=>{const y=new g(new O(.14,2.5,.6),q1);y.position.set(-F+.32,1.55,1.2+E*(Fi/2+.28)),i.add(y)});const el=new g(new it(.035,.035,Fi+1.5,8),ft(7031342));el.rotation.x=Math.PI/2,el.position.set(-F+.32,2.88,1.2),i.add(el);const Lo=new $t;Lo.position.set(0,0,-2.2);const hu=Q(1.8,.08,.95,8017462);hu.position.y=.44,Lo.add(hu),[[-.78,.36],[.78,.36],[-.78,-.36],[.78,-.36]].forEach(([E,y])=>{const L=Q(.08,.42,.08,5914406);L.position.set(E,.21,y),Lo.add(L)});const nl=Q(.42,.05,.3,3829642);nl.position.set(-.35,.5,.05),nl.rotation.y=.2,Lo.add(nl);const uu=new g(new it(.17,.1,.09,12),ft(13214812,{metalness:.6,roughness:.4}));uu.position.set(.4,.51,-.05),Lo.add(uu),i.add(Lo);const il=$+.9,fu=xm(-F+.9,il,2.1);fu.position.set(-F+.95,.2,il),i.add(fu);const pu=new g(new it(.42,.32,.62,12),ft(11036490));pu.position.set(-F+.95,.51,il),i.add(pu);const Ir=new $t;Ir.position.set(F-.55,0,-3.2),[-1.4,0,1.4].forEach(E=>{const y=Q(.35,2,.08,7031342);y.position.set(0,1,E),Ir.add(y)}),[.6,1.2,1.8].forEach(E=>{const y=Q(.42,.07,3,8018488);y.position.set(0,E,0),Ir.add(y)}),[3829642,9058890,14203e3,4880962].forEach((E,y)=>{const L=Q(.26,.3,.2,E);L.position.set(0,.78+y%2*.6,-1.2+y*.6),Ir.add(L)}),i.add(Ir);const mu=e(F-.55,-3.2);t(mu.x,mu.z,.5,3);const Y1=8017203,Lr=6045478,$1=(()=>{const E=document.createElement("canvas");E.width=256,E.height=256;const y=E.getContext("2d");y.fillStyle="#8a6238",y.fillRect(0,0,256,256);for(let W=0;W<90;W++){const J=Math.random()*256;y.strokeStyle=`rgba(70,44,22,${.05+Math.random()*.12})`,y.lineWidth=.6+Math.random()*1.6,y.beginPath(),y.moveTo(0,J);for(let vt=0;vt<=256;vt+=24)y.lineTo(vt,J+Math.sin(vt*.03+W)*2.4);y.stroke()}for(let W=0;W<5;W++){const J=Math.random()*256;y.strokeStyle="rgba(60,36,18,0.18)",y.lineWidth=2,y.beginPath(),y.moveTo(J,0);for(let vt=0;vt<=256;vt+=24)y.lineTo(J+Math.sin(vt*.04+W)*3,vt);y.stroke()}const L=new tn(E);return L.colorSpace=we,L.wrapS=L.wrapT=Ve,L})(),Z1=new Jt({color:16777215,map:$1,roughness:.62}),qn=new $t;qn.position.set(-F+1.1,0,1.2);const Ca=new g(new O(1.18,.055,1.9),Z1);Ca.position.y=.76,Ca.castShadow=!0,Ca.receiveShadow=!0,qn.add(Ca);const gu=new g(new O(1.24,.03,1.96),ft(Lr,{roughness:.7}));gu.position.y=.727,qn.add(gu);const _u=Q(.05,.11,1.86,Lr);_u.position.set(.575,.665,0),qn.add(_u),[-1,1].forEach(E=>{const y=Q(1.14,.11,.05,Lr);y.position.set(0,.665,E*.905),qn.add(y)});const vu=Q(.04,.15,.62,Y1);vu.position.set(.6,.66,.34),qn.add(vu);const xu=new g(new Wt(.016,12,10),ft(11569982,{metalness:.72,roughness:.3}));xu.position.set(.635,.66,.34),qn.add(xu),[[-.5,.84],[.5,.84],[-.5,-.84],[.5,-.84]].forEach(([E,y])=>{const L=Q(.065,.7,.065,Lr);L.position.set(E,.35,y),qn.add(L);const W=Q(.085,.05,.085,Lr);W.position.set(E,.025,y),qn.add(W)});const sl=Q(.24,.035,.32,9383724);sl.position.set(-.05,.805,-.52),sl.rotation.y=.18,qn.add(sl);const ol=Q(.22,.03,.3,3099243);ol.position.set(-.03,.838,-.5),ol.rotation.y=-.12,qn.add(ol);const wu=new g(new it(.075,.09,.03,16),ft(11569982,{metalness:.7,roughness:.35}));wu.position.set(-.28,.8,.55),qn.add(wu);const yu=new g(new it(.012,.014,.34,10),ft(11569982,{metalness:.7,roughness:.35}));yu.position.set(-.28,.98,.55),qn.add(yu);const rl=new g(new Hn(.15,.16,18,1,!0),ft(3104082,{roughness:.8,side:ze}));rl.position.set(-.28,1.2,.55),rl.rotation.x=Math.PI,qn.add(rl),i.add(qn);const Mu=e(-F+1.1,1.2);t(Mu.x,Mu.z,1.3,2.1);const eo=new $t;eo.position.set(-F+2.15,0,1.2),eo.rotation.y=-Math.PI/2;const Su=Q(.44,.05,.42,7031342);Su.position.y=.45,eo.add(Su),[[-.18,.17],[.18,.17],[-.18,-.17],[.18,-.17]].forEach(([E,y])=>{const L=Q(.045,.45,.045,6045478);L.position.set(E,.225,y),eo.add(L)}),[-1,1].forEach(E=>{const y=Q(.045,.55,.045,6045478);y.position.set(E*.19,.72,-.185),eo.add(y)}),[.86,1.02].forEach((E,y)=>{const L=Q(.34,y===0?.09:.07,.03,7031342);L.position.set(0,E,-.185),eo.add(L)}),i.add(eo);const bu=e(-F+2.15,1.2);t(bu.x,bu.z,.6,.6);const no=new $t;no.position.set(F-.66,0,1.9);const Eu=11043663,Tu=Q(.08,2.2,1.7,7032624);Tu.position.set(.21,1.1,0),no.add(Tu),[-1,1].forEach(E=>{const y=Q(.5,2.2,.06,Eu);y.position.set(0,1.1,E*.82),no.add(y)}),[.04,2.16].forEach(E=>{const y=Q(.5,.08,1.7,Eu);y.position.set(0,E,0),no.add(y)});const Au=[9058890,3103338,14203e3,4880962,8017462,3829642];for(let E=0;E<4;E++){const y=.42+E*.52,L=Q(.46,.05,1.6,9399362);L.position.set(0,y,0),no.add(L);let W=-.66,J=0;for(;W<.6;){const vt=.26+(E*7+J*3)%5*.03,te=.06+(E+J)%3*.02,Qt=Q(.26,vt,te,Au[(E*3+J)%Au.length]);Qt.position.set(-.07,y+.03+vt/2,W+te/2),no.add(Qt),W+=te+.02,J+=1}}i.add(no);const Ru=e(F-.66,1.9);t(Ru.x,Ru.z,.6,1.8);const io=new $t;io.position.set(F-.95,.2,3.6);const Cu=new g(new it(.26,.19,.42,14),ft(11565650));Cu.position.y=.21,io.add(Cu);const Pu=new g(new it(.28,.27,.06,14),ft(10250821));Pu.position.y=.42,io.add(Pu);const Iu=new g(new it(.24,.24,.04,12),ft(4863526));Iu.position.y=.43,io.add(Iu);const K1=[4156218,4880962,3498031],J1=new Wt(1,8,6);for(let E=0;E<16;E++){const y=E/16*Math.PI*2+E%3*.2,L=.55+E*7%10/10*.75,W=new g(J1,ft(K1[E%3]));W.scale.set(.1,.03,.19),W.position.set(Math.cos(y)*(.1+E*3%7/20),L,Math.sin(y)*(.1+E*5%7/20)),W.rotation.set(.5*Math.sin(y),-y,.35),W.castShadow=!0,io.add(W)}const Lu=new g(new it(.035,.05,.9,6),ft(5925690));Lu.position.y=.85,io.add(Lu),i.add(io);const Ms=new $t;Ms.position.set(3.5,0,-1.4),Ms.rotation.y=-1.9;const Du=Q(.95,.42,.9,3103338);Du.position.y=.46,Ms.add(Du);const al=Q(.95,.85,.22,3103338);al.position.set(0,.92,-.36),al.rotation.x=-.1,Ms.add(al),[-1,1].forEach(E=>{const y=Q(.18,.3,.9,3103338);y.position.set(E*.47,.66,0),Ms.add(y)}),[[-.38,-.32],[.38,-.32],[-.38,.32],[.38,.32]].forEach(([E,y])=>{const L=Q(.09,.26,.09,5914406);L.position.set(E,.13,y),Ms.add(L)});const cl=Q(.4,.4,.14,14203e3);cl.position.set(.1,.78,-.18),cl.rotation.z=.16,Ms.add(cl),i.add(Ms);const Uu=e(3.5,-1.4);t(Uu.x,Uu.z,1,1);const Do=new $t;Do.position.set(3.6,0,-2.6);const Nu=new g(new it(.38,.38,.06,16),ft(8215096));Nu.position.y=.56,Do.add(Nu);const Fu=new g(new it(.06,.08,.56,10),ft(5914406));Fu.position.y=.28,Do.add(Fu);const Ou=new g(new it(.26,.3,.05,12),ft(5914406));Ou.position.y=.03,Do.add(Ou);const Bu=new g(new it(.07,.06,.11,10),ft(15261128));Bu.position.set(.12,.65,.05),Do.add(Bu),i.add(Do);const zu=new g(new it(.22,.28,.06,12),ft(12163672,{metalness:.25,roughness:.55}));zu.position.set(2.9,.24,-4.9),i.add(zu);const ku=new g(new it(.04,.04,1.5,8),ft(12163672,{metalness:.25,roughness:.55}));ku.position.set(2.9,1,-4.9),i.add(ku);const j1=ft(16179900,{side:ze,emissive:16757575,emissiveIntensity:.28,roughness:.95}),Hu=new g(new it(.27,.42,.36,24,1,!0),j1);Hu.position.set(2.9,1.85,-4.9),i.add(Hu);const ll=new g(new Pn(.27,.012,6,24),ft(12163672,{metalness:.25,roughness:.55}));ll.rotation.x=Math.PI/2,ll.position.set(2.9,2.03,-4.9),i.add(ll);const dl=new g(new Pn(.42,.012,6,28),ft(12163672,{metalness:.25,roughness:.55}));dl.rotation.x=Math.PI/2,dl.position.set(2.9,1.67,-4.9),i.add(dl);const Vu=new g(new Wt(.07,10,8),new Jt({color:16774096,emissive:16764810,emissiveIntensity:.85}));Vu.position.set(2.9,1.78,-4.9),i.add(Vu);const Gu=new Je(16763274,9,9,2);Gu.position.set(2.9,1.8,-4.9),i.add(Gu);const Oi=new $t,hl=X-.62;Oi.position.set(0,hl,-1.6);const Pa=3813416,Wu=new g(new it(.11,.14,.07,12),ft(Pa));Wu.position.y=X-.16-hl,Oi.add(Wu);const Xu=new g(new it(.028,.028,.42,8),ft(Pa));Xu.position.y=X-.36-hl,Oi.add(Xu);const qu=new g(new it(.135,.115,.2,16),ft(Pa));qu.position.y=0,Oi.add(qu);const Yu=new g(new it(.06,.1,.06,14),ft(Pa));Yu.position.y=-.13,Oi.add(Yu);for(let E=0;E<4;E++){const y=E/4*Math.PI*2,L=Q(.24,.022,.05,4864556);L.position.set(Math.cos(y)*.2,-.04,Math.sin(y)*.2),L.rotation.y=-y,Oi.add(L);const W=Q(.86,.024,.2,8017462);W.position.set(Math.cos(y)*.66,-.04,Math.sin(y)*.66),W.rotation.y=-y,W.rotation.z=.08,Oi.add(W)}const ul=new g(new Wt(.11,14,10),new Jt({color:16773842,emissive:16763526,emissiveIntensity:.55,roughness:.5}));ul.position.y=-.2,ul.scale.set(1,.8,1),Oi.add(ul),i.add(Oi);const fl=new Je(16768176,19,13,2);fl.position.set(0,X-.5,.5),i.add(fl);const $u=new g(new it(.3,.22,.14,12),ft(3813416));$u.position.set(0,X-.55,.5),i.add($u);const Dr=ft(15260866,{roughness:.92});[-1,1].forEach(E=>{const y=new g(new O(.14,.16,j-$-.1),Dr);y.position.set(E*(F-.07),X-.22,ee),i.add(y)}),[$+.07,j-.07].forEach(E=>{const y=new g(new O(F*2-.1,.16,.14),Dr);y.position.set(0,X-.22,E),i.add(y)});const Zu=new g(new it(.42,.46,.06,20),Dr);Zu.position.set(0,X-.145,.5),i.add(Zu);const Ku=(E,y,L)=>{const W=document.createElement("canvas");W.width=160,W.height=210;const J=W.getContext("2d"),vt=J.createLinearGradient(0,0,0,150);vt.addColorStop(0,E),vt.addColorStop(1,y),J.fillStyle=vt,J.fillRect(0,0,160,150),J.fillStyle="rgba(255,238,200,0.85)",J.beginPath(),J.arc(104,96,15,0,Math.PI*2),J.fill(),J.fillStyle=L,J.beginPath(),J.moveTo(0,150),J.bezierCurveTo(40,132,92,156,160,138),J.lineTo(160,210),J.lineTo(0,210),J.closePath(),J.fill(),J.fillStyle="rgba(60,40,24,0.55)",J.beginPath(),J.moveTo(0,168),J.bezierCurveTo(50,158,100,178,160,164),J.lineTo(160,210),J.lineTo(0,210),J.closePath(),J.fill(),J.strokeStyle="rgba(48,32,20,0.8)",J.lineWidth=3,J.beginPath(),J.moveTo(44,168),J.quadraticCurveTo(40,140,46,122),J.stroke(),J.lineWidth=2;for(let Qt=0;Qt<6;Qt++){const Nt=-.35-Qt*.42;J.beginPath(),J.moveTo(46,122),J.quadraticCurveTo(46+Math.cos(Nt)*16,122+Math.sin(Nt)*16,46+Math.cos(Nt)*26,122+Math.sin(Nt)*26+7),J.stroke()}const te=new tn(W);return te.colorSpace=we,te};[[-1.5,1.05,"#e8c489","#f0d6a6","#b98d5c"],[.9,.85,"#d9b98a","#e6cfa4","#a97f52"]].forEach(([E,y,L,W,J])=>{const vt=.9*y,te=1.18*y,Qt=new g(new O(vt,te,.06),ft(11569982,{metalness:.45,roughness:.45}));Qt.position.set(E,2.12,$+.21),i.add(Qt);const Nt=new g(new Ae(vt-.14,te-.14),new Jt({map:Ku(L,W,J),roughness:.9}));Nt.position.set(E,2.12,$+.245),i.add(Nt)});const ji=7,Bi=$-ji,En=($+Bi)/2,pl=new g(new O(F*2,.2,ji),new Jt({map:Ft,roughness:.72}));pl.position.set(0,.1,En),pl.receiveShadow=!0,i.add(pl);const Ju=new g(new O(F*2+.4,.24,ji),new Jt({map:Yt,roughness:.95,emissive:14272164,emissiveIntensity:.34}));Ju.position.set(0,X,En),i.add(Ju);const Ur=X+.15,Ss=1.05;[-1,1].forEach(E=>{if(E<0){const L=new g(new O(gt,Ur,ji),_e);L.position.set(E*F,Ur/2,En),L.receiveShadow=!0,i.add(L);const W=new g(new O(gt,Ss,ji),_e);W.position.set(E*F,Ur+Ss/2,En),W.receiveShadow=!0,i.add(W)}else{const L=new g(new O(gt,st,ji),_e);L.position.set(E*F,st/2,En),L.receiveShadow=!0,i.add(L)}const y=e(E*F,En);t(y.x,y.z,gt+.1,ji)});const ml=new g(new O(F-.6,st,gt),_e);ml.position.set((.6+F)/2,st/2,Bi),ml.receiveShadow=!0,i.add(ml);const gl=new g(new O(F+.6,Ur+Ss,gt),_e);gl.position.set((-F+.6)/2,(Ur+Ss)/2,Bi),gl.receiveShadow=!0,i.add(gl);const ju=e(0,Bi);if(t(ju.x,ju.z,F*2,gt+.1),[[0,$-.19,F*2,.06],[0,Bi+.19,F*2,.06]].forEach(([E,y,L,W])=>{const J=new g(new O(L,.14,W),Ra);J.position.set(E,.07,y),i.add(J)}),[-1,1].forEach(E=>{const y=new g(new O(.06,.14,ji),Ra);y.position.set(E*(F-.19),.07,En),i.add(y)}),n){const E=e(-F,Bi),y=e(F,$);n(Math.min(E.x,y.x),Math.max(E.x,y.x),Math.min(E.z,y.z),Math.max(E.z,y.z),3.9)}const Qu=7031342,pi=new $t;pi.position.set(-4.4,0,En-.6);const tf=Q(2,.34,2.3,Qu);tf.position.y=.2,pi.add(tf);const ef=Q(2.14,1.05,.12,Qu);ef.position.set(0,.75,-1.16),pi.add(ef);const nf=Q(1.9,.24,2.16,15919832);nf.position.y=.48,pi.add(nf);const sf=Q(2.02,.2,1.62,13208163);sf.position.set(0,.62,.34),pi.add(sf);const of=Q(2.02,.3,.06,12089941);of.position.set(0,.52,1.16),pi.add(of);const rf=Q(1.98,.1,.34,16249316);rf.position.set(0,.73,-.5),pi.add(rf);const af=Q(2.04,.08,.5,3104090);af.position.set(0,.73,.86),pi.add(af),[-.46,.46].forEach(E=>{const y=Q(.8,.22,.44,16249316);y.position.set(E,.74,-.92),y.rotation.x=-.3,pi.add(y)});const _l=Q(.52,.3,.14,11891279);_l.position.set(.02,.79,-.62),_l.rotation.x=-.22,pi.add(_l),[[-.92,-1.05],[.92,-1.05],[-.92,1.05],[.92,1.05]].forEach(([E,y])=>{const L=Q(.12,.2,.12,4862496);L.position.set(E,.1,y),pi.add(L)}),i.add(pi);const cf=e(-4.4,En-.6);t(cf.x,cf.z,2.1,2.4);const Q1=8017203;[[-6.05,-11.35],[-2.75,-11.35]].forEach(([E,y])=>{const L=Q(.48,.52,.42,Q1);L.position.set(E,.26,y),i.add(L);const W=new g(new Wt(.025,8,6),ft(12163672,{metalness:.3,roughness:.5}));W.position.set(E,.34,y+.22),i.add(W);const J=new g(new it(.09,.11,.04,12),ft(12163672,{metalness:.3,roughness:.5}));J.position.set(E,.54,y),i.add(J);const vt=new g(new it(.018,.018,.26,8),ft(12163672,{metalness:.3,roughness:.5}));vt.position.set(E,.68,y),i.add(vt);const te=new g(new it(.13,.17,.18,16,1,!0),ft(16179900,{side:ze,emissive:16757575,emissiveIntensity:.25,roughness:.95}));te.position.set(E,.86,y),i.add(te);const Qt=e(E,y);t(Qt.x,Qt.z,.5,.45)});const Uo=new $t;Uo.position.set(-F+.42,0,En-1.6);const lf=Q(.72,2.3,2.2,9069112);lf.position.y=1.15,Uo.add(lf),[-.54,.54].forEach(E=>{const y=Q(.06,2.14,1,10252352);y.position.set(.38,1.15,E),Uo.add(y);const L=new g(new it(.016,.016,.16,8),ft(12163672,{metalness:.5,roughness:.4}));L.position.set(.44,1.15,E+(E<0?.42:-.42)),Uo.add(L)});const df=Q(.8,.06,2.26,8017203);df.position.y=2.33,Uo.add(df),i.add(Uo);const hf=e(-F+.42,En-1.6);t(hf.x,hf.z,.8,2.3);const uf=new g(new O(3.4,.03,3),new Jt({color:9067082,roughness:.95}));uf.position.set(-4.4,.225,En-.4),i.add(uf);const ff=Q(1.5,.36,.46,7031342);ff.position.set(-4.4,.34,En+1.15),i.add(ff);const pf=new Je(16768176,13,11,2);pf.position.set(-4.4,X-.6,En-.4),i.add(pf);const mf=new g(new it(.02,.02,.5,6),ft(3813416));mf.position.set(-4.4,X-.3,En-.4),i.add(mf);const gf=new g(new it(.24,.3,.26,18,1,!0),ft(16179900,{side:ze,emissive:16757575,emissiveIntensity:.3,roughness:.95}));gf.position.set(-4.4,X-.62,En-.4),i.add(gf),[-1,1].forEach(E=>{const y=new g(new O(.14,.16,ji-.1),Dr);y.position.set(E*(F-.07),X-.22,En),i.add(y)}),[Bi+.07,$-.07].forEach(E=>{const y=new g(new O(F*2-.1,.16,.14),Dr);y.position.set(0,X-.22,E),i.add(y)}),[[-6.3,.95,"#e6cfa4","#f2dcb6","#b98d5c"],[-2.5,.8,"#dfc39a","#efd9b0","#a97f52"]].forEach(([E,y,L,W,J])=>{const vt=.9*y,te=1.18*y,Qt=new g(new O(vt,te,.06),ft(11569982,{metalness:.45,roughness:.45}));Qt.position.set(E,2.05,Bi+.21),i.add(Qt);const Nt=new g(new Ae(vt-.14,te-.14),new Jt({map:Ku(L,W,J),roughness:.9}));Nt.position.set(E,2.05,Bi+.245),i.add(Nt)});const No=.6,Fo=F,_f=Bi,vf=$,zi=(No+Fo)/2,$e=(_f+vf)/2,Nr=$e-.2,Fr=1.15;{const E=Nr-Fr/2,y=Nr+Fr/2;for(const[vt,te]of[[_f,E],[y,vf]]){const Qt=te-vt,Nt=new g(new O(gt,st,Qt),_e);Nt.position.set(No,st/2,(vt+te)/2),Nt.receiveShadow=!0,i.add(Nt);const de=e(No,(vt+te)/2);t(de.x,de.z,gt+.1,Qt)}const L=new g(new O(gt,st-2.3,Fr),_e);L.position.set(No,(st+2.3)/2,Nr),L.receiveShadow=!0,i.add(L);const W=ft(13349261,{roughness:.95});[-1,1].forEach(vt=>{const te=new g(new O(gt+.04,2.3,.05),W);te.position.set(No,1.15,Nr+vt*(Fr/2-.025)),i.add(te)});const J=new g(new O(gt+.04,.05,Fr),W);J.position.set(No,2.275,Nr),i.add(J)}const xf=ft(8215100,{roughness:.7}),tg=ft(14275268,{roughness:.5}),eg=ft(15393750,{roughness:.45}),ri=Fo-.35,vl=new g(new O(.6,.82,4.4),xf);vl.position.set(ri,.41,$e-.3),vl.castShadow=!0,i.add(vl);const xl=new g(new O(.66,.06,4.5),tg);xl.position.set(ri,.85,$e-.3),xl.receiveShadow=!0,i.add(xl);const wf=new g(new O(.04,.55,4.4),eg);wf.position.set(Fo-.08,1.16,$e-.3),i.add(wf);{const E=e(ri,$e-.3);t(E.x,E.z,.7,4.5)}for(let E=0;E<5;E++){const y=$e-2.4+E*.9,L=new g(new O(.03,.72,.8),ft(9069892,{roughness:.6}));L.position.set(ri-.31,.43,y),i.add(L);const W=new g(new O(.03,.03,.12),ft(4011568,{metalness:.5,roughness:.4}));W.position.set(ri-.34,.62,y+.3),i.add(W)}const yf=new g(new O(.42,.04,.5),ft(12172994,{metalness:.6,roughness:.35}));yf.position.set(ri,.83,$e-1.5),i.add(yf);const Mf=new g(new it(.018,.018,.26,8),ft(13225682,{metalness:.7,roughness:.3}));Mf.position.set(Fo-.2,.98,$e-1.5),i.add(Mf);const Sf=new g(new O(.55,.04,.55),ft(3025962,{roughness:.4}));Sf.position.set(ri,.88,$e+.7),i.add(Sf);for(const[E,y]of[[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]]){const L=new g(new it(.075,.075,.015,12),ft(1776153,{roughness:.5}));L.position.set(ri+E,.905,$e+.7+y),i.add(L)}const bf=new g(new O(.5,.16,.62),ft(13159632,{metalness:.5,roughness:.4}));bf.position.set(ri,1.9,$e+.7),i.add(bf);const Ef=new g(new O(.24,.55,.24),ft(13159632,{metalness:.5,roughness:.4}));Ef.position.set(ri,2.25,$e+.7),i.add(Ef);const wl=new g(new O(.34,.72,1.9),xf);wl.position.set(Fo-.2,1.85,$e-1.9),wl.castShadow=!0,i.add(wl);for(let E=0;E<2;E++){const y=new g(new O(.03,.62,.9),ft(9069892,{roughness:.6}));y.position.set(Fo-.38,1.85,$e-2.35+E*.92),i.add(y)}const yl=new g(new O(.72,1.75,.72),ft(14673126,{roughness:.35,metalness:.25}));yl.position.set(ri,.88,$e+1.35),yl.castShadow=!0,i.add(yl);const Tf=new g(new O(.74,.02,.74),ft(11120820,{metalness:.4,roughness:.4}));Tf.position.set(ri,1.12,$e+1.35),i.add(Tf);{const E=e(ri,$e+1.35);t(E.x,E.z,.8,.8)}const Ml=new g(new O(1.05,.06,.85),ft(9135168,{roughness:.55}));Ml.position.set(zi-.5,.74,$e-.2),Ml.castShadow=!0,i.add(Ml);for(const[E,y]of[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]]){const L=new g(new O(.06,.72,.06),ft(7294771,{roughness:.6}));L.position.set(zi-.5+E,.36,$e-.2+y),i.add(L)}{const E=e(zi-.5,$e-.2);t(E.x,E.z,1.1,.9)}[-1,1].forEach(E=>{const y=new g(new O(.42,.05,.42),ft(10122576,{roughness:.6}));y.position.set(zi-.5,.45,$e-.2+E*.72),i.add(y);const L=new g(new O(.42,.45,.05),ft(10122576,{roughness:.6}));L.position.set(zi-.5,.68,$e-.2+E*.93),i.add(L),[-1,1].forEach(W=>{const J=new g(new O(.04,.44,.04),ft(7294771,{roughness:.6}));J.position.set(zi-.5+W*.18,.22,$e-.2+E*.72),i.add(J)})}),[-.55,.35].forEach(E=>{const y=new g(new it(.008,.008,.5,6),ft(2827808));y.position.set(zi-.5+E,X-.35,$e-.2),i.add(y);const L=new g(new Hn(.14,.16,12,1,!0),ft(12083514,{roughness:.6,side:ze}));L.position.set(zi-.5+E,X-.62,$e-.2),i.add(L);const W=new g(new Wt(.045,10,8),new Jt({color:16774102,emissive:16767392,emissiveIntensity:1.6}));W.position.set(zi-.5+E,X-.68,$e-.2),i.add(W)});const Af=new Je(16768176,10,8,2);Af.position.set(zi-.3,X-.75,$e-.2),i.add(Af);const so=-2.6,Or=.6,ki=-9.8,Oo=-7,Sl=(so+Or)/2,Br=(ki+Oo)/2,bl=15002087,Rf=_m(6,6,"rgb(226,232,230)","#b9c2c0",8);Rf.repeat.set((Or-so)/1.2,(Oo-ki)/1.2);const El=new g(new O(Or-so,.02,Oo-ki),new Jt({map:Rf,roughness:.55}));El.position.set(Sl,.215,Br),El.receiveShadow=!0,i.add(El);const Cf=Q(.1,X,Oo-ki,bl);Cf.position.set(so-.05,X/2,Br),i.add(Cf);const Ia=.9,La=-.6;[[so,La-Ia/2],[La+Ia/2,Or]].forEach(([E,y])=>{const L=Q(y-E,X,.1,bl);L.position.set((E+y)/2,X/2,ki-.05),i.add(L);const W=e((E+y)/2,ki-.05);t(W.x,W.z,y-E,.2)});const Pf=Q(Ia,X-2.1,.1,bl);Pf.position.set(La,2.1+(X-2.1)/2,ki-.05),i.add(Pf),[-1,1].forEach(E=>{const y=Q(.07,2.1,.15,15262422);y.position.set(La+E*(Ia/2),1.05,ki-.05),i.add(y)});const If=e(so-.05,Br);t(If.x,If.z,.2,Oo-ki),n(so,Or,ki,Oo,X);const Tl=16250867,Lf=Q(.26,.36,.4,Tl);Lf.position.set(.36,.3,-8.9),i.add(Lf);const Df=Q(.36,.14,.44,Tl);Df.position.set(.34,.47,-8.9),i.add(Df);const Uf=Q(.4,.05,.46,16777215);Uf.position.set(.34,.56,-8.9),i.add(Uf);const Nf=Q(.16,.52,.42,Tl);Nf.position.set(.52,.62,-8.9),i.add(Nf);const Ff=Q(.2,.04,.44,15526628);Ff.position.set(.52,.9,-8.9),i.add(Ff);const Of=Q(.62,.48,.42,9069112);Of.position.set(-1.9,.52,-9.55),i.add(Of);const Bf=Q(.68,.06,.46,15921386);Bf.position.set(-1.9,.79,-9.55),i.add(Bf);const zf=Q(.44,.1,.3,16777215);zf.position.set(-1.9,.87,-9.55),i.add(zf);const kf=new g(new it(.022,.022,.22,10),ft(13159630,{metalness:.8,roughness:.25}));kf.position.set(-1.9,1,-9.72),i.add(kf);const Hf=Q(.05,.04,.16,13159630,{metalness:.8,roughness:.25});Hf.position.set(-1.9,1.11,-9.64),i.add(Hf);const Vf=Q(.62,.82,.04,14149354,{metalness:.9,roughness:.08});Vf.position.set(-1.9,1.78,-9.76),i.add(Vf);const Gf=Q(.7,.9,.03,12559484);Gf.position.set(-1.9,1.78,-9.79),i.add(Gf);const Wf=Q(1.1,.08,1,15659762);Wf.position.set(-2.05,.18,-7.5),i.add(Wf);const Xf=Q(.03,1.9,1,13360352);Xf.position.set(-2.56,1.35,-7.5),i.add(Xf);const qf=new g(new O(.04,1.9,1),Cr);qf.position.set(-1.5,1.15,-7.5),i.add(qf);const Yf=new g(new O(1.1,1.9,.04),Cr);Yf.position.set(-2.05,1.15,-8),i.add(Yf);const $f=Q(.3,.04,.04,13159630,{metalness:.8,roughness:.25});$f.position.set(-2.42,2.1,-7.5),i.add($f);const Zf=new g(new it(.09,.07,.06,14),ft(13159630,{metalness:.8,roughness:.25}));Zf.position.set(-2.28,2.06,-7.5),i.add(Zf);const Al=new g(new it(.018,.018,.6,8),ft(13159630,{metalness:.8,roughness:.25}));Al.rotation.x=Math.PI/2,Al.position.set(-2.5,1.35,-8.9),i.add(Al),[10467504,14205864].forEach((E,y)=>{const L=Q(.08,.5,.22,E);L.position.set(-2.5,1.1,-8.72-y*.26),i.add(L)});const Kf=new g(new it(.22,.22,.05,16),ft(16643810,{emissive:16773840,emissiveIntensity:.5}));Kf.position.set(Sl,X-.04,Br),i.add(Kf);const Jf=new Je(15397631,7,6,2);Jf.position.set(Sl,X-.35,Br),i.add(Jf),eu(1,En+2,2.2,1.5,1.95),eu(-1,$e+2.65,1.4,1.4,1.95);const Be=X+.15,Qi=9.05,jf=7031342,Rl=14,Cl=(Be-.2)/Rl,Pl=(Ee-Oe)/Rl;for(let E=0;E<Rl;E++){const y=Ee-Pl*(E+.5),L=.2+Cl*(E+1),W=Q(1.5,.06,Pl+.04,jf);W.position.set(ye+.75,L,y),i.add(W);const J=Q(1.5,Cl,.04,5913894);J.position.set(ye+.75,L-Cl/2,y+Pl/2),i.add(J)}const Il=Q(.08,.22,Ee-Oe,5913894);Il.position.set(ye+.04,Be/2+.1,(Ee+Oe)/2),Il.rotation.x=0,i.add(Il);for(let E=0;E<=4;E++){const y=E/4,L=Ee-(Ee-Oe)*y,W=.2+(Be-.2)*y,J=Q(.05,.95,.05,jf);J.position.set(ye+1.46,W+.5,L),i.add(J)}const Ll=Q(.05,.05,Math.hypot(Ee-Oe,Be-.2),9069112);Ll.position.set(ye+1.46,Be/2+.95,(Ee+Oe)/2),Ll.rotation.x=Math.atan2(Be-.2,Ee-Oe),i.add(Ll);const Dl=Q(F*2,.3,7,13216124);Dl.position.set(0,Be-.15,-10.5),Dl.receiveShadow=!0,i.add(Dl);const Qf=Q(2,.3,.9,13216124);Qf.position.set(ye+.75,Be-.15,-6.75),i.add(Qf),n(-F,F,-14,-7,Qi);const Yn=.6,ts=F,zr=-14,Ul=-7,Da=15260868,t0=Q(ts-7.5,Qi-Be,.12,Da);t0.position.set((7.5+ts)/2,(Be+Qi)/2,Ul),i.add(t0);const e0=Q(6.5-Yn,Qi-Be,.12,Da);e0.position.set((Yn+6.5)/2,(Be+Qi)/2,Ul),i.add(e0);const n0=Q(1,Qi-7,.12,Da);n0.position.set(7,7+(Qi-7)/2,Ul),i.add(n0);const i0=Q(.12,Qi-Be,7,Da);i0.position.set(Yn,(Be+Qi)/2,-10.5),i.add(i0);const s0=new g(new O(ts-Yn,.06,7),new Jt({map:Ft,roughness:.75}));s0.position.set((Yn+ts)/2,Be+.03,-10.5),i.add(s0);const kr=1.9,Hr=1.5,Vr=6,o0=new g(new Ae(kr,Hr),new be({map:jc}));o0.position.set((Yn+ts)/2+.6,Vr,zr+.22),i.add(o0);const r0=new g(new O(kr,Hr,.05),Cr);r0.position.set((Yn+ts)/2+.6,Vr,zr+.26),i.add(r0),[[-1,0],[1,0]].forEach(([E])=>{const y=Q(.1,Hr+.2,.12,12559484);y.position.set((Yn+ts)/2+.6+E*(kr/2+.05),Vr,zr+.3),i.add(y)}),[[0,-1],[0,1]].forEach(([,E])=>{const y=Q(kr+.3,.1,.12,12559484);y.position.set((Yn+ts)/2+.6,Vr+E*(Hr/2+.05),zr+.3),i.add(y)});const a0=Q(kr+.3,.08,.26,15919314);a0.position.set((Yn+ts)/2+.6,Vr-Hr/2-.05,zr+.32),i.add(a0);const Ie=new $t;Ie.position.y=Be+.06,i.add(Ie);const oo=new $t;oo.position.set(6.4,0,-12.6);const c0=Q(1.25,.3,2.1,9069112);c0.position.y=.18,oo.add(c0);const l0=Q(1.15,.22,1.98,16249316);l0.position.y=.44,oo.add(l0);const d0=Q(1.2,.14,1.5,14196904);d0.position.set(0,.55,.2),oo.add(d0);const Nl=Q(.7,.16,.36,16644334);Nl.position.set(0,.6,-.78),Nl.rotation.x=-.25,oo.add(Nl);const h0=Q(1.35,.9,.1,9069112);h0.position.set(0,.6,-1.05),oo.add(h0),Ie.add(oo);const u0=Q(1.5,.06,.6,8017203);u0.position.set(2,.75,-13.55),Ie.add(u0),[[-.65,-.22],[.65,-.22],[-.65,.22],[.65,.22]].forEach(([E,y])=>{const L=Q(.07,.72,.07,5913894);L.position.set(2+E,.38,-13.55+y),Ie.add(L)});const f0=Q(.46,.06,.46,10252352);f0.position.set(2,.46,-12.9),Ie.add(f0);const p0=Q(.46,.5,.06,10252352);p0.position.set(2,.72,-12.68),Ie.add(p0);const m0=Q(1.1,2,.6,10252352);m0.position.set(1.3,1,-7.6),Ie.add(m0);const g0=Q(2.4,.03,1.8,12160378);g0.position.set(4.4,.03,-10.6),Ie.add(g0);const Fl=Q(.6,.14,.32,15984342);Fl.position.set(.1,.58,-.72),Fl.rotation.x=-.22,Ie.add(Fl);const _0=Q(1.24,.1,.42,3104090);_0.position.set(6.4,.62,-11.75),Ie.add(_0);const v0=Q(1.28,.12,2.12,8017203);v0.position.set(6.4,.09,-12.6),Ie.add(v0);const x0=Q(.44,.5,.44,9069112);x0.position.set(7.6,.25,-11.9),Ie.add(x0);const w0=new g(new it(.06,.08,.2,10),ft(12559484,{metalness:.3,roughness:.5}));w0.position.set(7.6,.6,-11.9),Ie.add(w0);const y0=new g(new it(.13,.16,.18,14,1,!0),ft(16179900,{side:ze,emissive:16764820,emissiveIntensity:.55}));y0.position.set(7.6,.8,-11.9),Ie.add(y0),[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]].forEach(([E,y])=>{const L=Q(.045,.44,.045,5913894);L.position.set(2+E,.22,-12.9+y),Ie.add(L)});const M0=new g(new it(.07,.09,.05,12),ft(3104090));M0.position.set(1.45,.8,-13.6),Ie.add(M0);const S0=new g(new it(.018,.018,.42,8),ft(3104090));S0.position.set(1.45,1,-13.6),Ie.add(S0);const Ol=new g(new Hn(.12,.16,12,1,!0),ft(3104090,{side:ze}));Ol.position.set(1.45,1.2,-13.55),Ol.rotation.x=.5,Ie.add(Ol),[[9259580,.06],[3104090,.05],[13216124,.04]].forEach(([E,y],L)=>{const W=Q(.24,.045,.17,E);W.position.set(2.35,.79+y+L*.045,-13.62),Ie.add(W)});const b0=new g(new it(.045,.04,.11,10),ft(12601404));b0.position.set(2.62,.83,-13.45),Ie.add(b0);const Bl=Q(.22,.02,.28,15919314);Bl.position.set(1.95,.79,-13.35),Bl.rotation.y=.2,Ie.add(Bl),[-1,1].forEach(E=>{const y=Q(.52,1.9,.03,9069112);y.position.set(1.3+E*.28,1,-7.6+.31),Ie.add(y);const L=new g(new Wt(.035,8,6),ft(12163672,{metalness:.3,roughness:.5}));L.position.set(1.3+E*.06,1,-7.6+.35),Ie.add(L)});const E0=Q(.22,.04,1.3,9069112);E0.position.set(.74,1.5,-10.4),Ie.add(E0);const T0=Q(.22,.04,1.3,9069112);T0.position.set(.74,2.05,-10.4),Ie.add(T0),[9259580,3104090,13216124,5208646,7031342,11891279,4020843].forEach((E,y)=>{const L=.2+y%3*.05,W=Q(.16,L,.055,E);W.position.set(.74,1.52+L/2,-10.95+y*.16),Ie.add(W)}),[4020843,9259580,13216124].forEach((E,y)=>{const L=Q(.15,.18,.05,E);L.position.set(.74,2.07+.09,-10.2+y*.15),Ie.add(L)});const A0=Q(.03,.82,.62,15919314);A0.position.set(.68,2.5,-8.9),Ie.add(A0);const R0=Q(.02,.62,.44,12601404);R0.position.set(.7,2.5,-8.9),Ie.add(R0),[-1,1].forEach(E=>{const y=Q(.34,1.9,.06,15919314);y.position.set(5.4+E*1.02,5.9,-13.72),Ie.add(y)});const C0=Q(2.7,.05,.05,5913894);C0.position.set(5.4,6.88,-13.72),Ie.add(C0);const P0=new g(new it(.2,.17,.26,12),ft(11896666,{roughness:.98}));P0.position.set(2.4,.13,-7.9),Ie.add(P0);const I0=new Je(16770752,9,8,2);I0.position.set(4.4,7.9,-10.5),i.add(I0);const L0=new g(new it(.22,.28,.24,16,1,!0),ft(16179900,{side:ze,emissive:16757575,emissiveIntensity:.3,roughness:.95}));L0.position.set(4.4,8.05,-10.5),i.add(L0);const D0=new g(new it(.015,.015,.9,6),ft(3813416));D0.position.set(4.4,8.6,-10.5),i.add(D0);const U0=_m(7,7,"rgb(206,168,124)","#9c7a52",12);U0.repeat.set((Yn-Gt)/2.1,(le-Zt)/2.1);const zl=new g(new O(Yn-Gt-.1,.04,le-Zt-.1),new Jt({map:U0,roughness:.8}));zl.position.set((Gt+Yn)/2,Be+.02,(Zt+le)/2),zl.receiveShadow=!0,i.add(zl);const N0=(E,y,L,W)=>{const J=Q(E,.08,y,15259828);J.position.set(L,Be+Ss+.04,W),i.add(J)};N0(.5,le-Zt,Gt+.08,(Zt+le)/2),N0(Yn-Gt,.5,(Gt+Yn)/2,Zt+.08),[[-5.6,-9],[-4.4,-9]].forEach(([E,y])=>{const L=Q(.6,.08,.6,10252352);L.position.set(E,Be+.46,y),i.add(L);const W=Q(.52,.06,.52,9259580);W.position.set(E,Be+.52,y),i.add(W);const J=Q(.6,.5,.07,10252352);J.position.set(E,Be+.72,y-.3),i.add(J),[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]].forEach(([vt,te])=>{const Qt=Q(.05,.46,.05,5913894);Qt.position.set(E+vt,Be+.23,y+te),i.add(Qt)})});const F0=new g(new it(.34,.34,.05,18),ft(10252352));F0.position.set(-5,Be+.56,-9.9),i.add(F0);const O0=new g(new it(.05,.09,.55,10),ft(5913894));O0.position.set(-5,Be+.28,-9.9),i.add(O0);const B0=new g(new it(.05,.04,.09,12),ft(15919314));B0.position.set(-4.9,Be+.63,-9.85),i.add(B0);const z0=new g(new it(.3,.23,.44,14),ft(11891279));z0.position.set(-7,Be+.22,-13.2),i.add(z0);const k0=new g(new it(.045,.06,.7,8),ft(7031342));k0.position.set(-7,Be+.78,-13.2),i.add(k0);for(let E=0;E<7;E++){const y=E*.9,L=Q(.46,.05,.16,5208646);L.position.set(-7+Math.cos(y)*.2,Be+1.06+E%3*.12,-13.2+Math.sin(y)*.2),L.rotation.y=y,L.rotation.z=.35,i.add(L)}[[-7.55,-8.4],[-7.55,-11.2]].forEach(([E,y])=>{const L=new g(new it(.15,.11,.24,12),ft(11891279));L.position.set(E,Be+Ss+.12,y),i.add(L);const W=new g(new Wt(.18,10,8),ft(5208646));W.position.set(E,Be+Ss+.34,y),i.add(W);for(let J=0;J<4;J++){const vt=new g(new Wt(.045,6,5),ft(12601404));vt.position.set(E+Math.cos(J*1.6)*.12,Be+Ss+.4+J%2*.06,y+Math.sin(J*1.6)*.12),i.add(vt)}});const Ua=(_t.x0+_t.x1)/2,Hi=j-.1,ng=(()=>{const E=document.createElement("canvas");E.width=128,E.height=256;const y=E.getContext("2d");y.fillStyle="#8d4a3c",y.fillRect(0,0,128,256);for(let W=0;W<256;W+=32)y.fillStyle="rgba(232,214,180,0.85)",y.fillRect(10,W+6,108,5),y.fillStyle="rgba(46,74,72,0.8)",y.fillRect(10,W+17,108,4);y.strokeStyle="rgba(240,226,196,0.9)",y.lineWidth=5,y.strokeRect(6,6,116,244);const L=new tn(E);return L.colorSpace=we,L})(),H0=new g(new O(1.6,.05,3.4),new Jt({map:ng,roughness:.96}));H0.position.set(Ua,.245,Hi-1.9),i.add(H0);const bs=-F+.42,Vi=Hi-3.3,V0=Q(.4,.07,1.7,8215096);V0.position.set(bs,.86,Vi),i.add(V0),[[-1,-.75],[-1,.75],[1,-.75],[1,.75]].forEach(([E,y])=>{const L=Q(.07,.83,.07,5913894);L.position.set(bs+E*.14,.415,Vi+y),i.add(L)});const G0=Q(.34,.05,1.5,8215096);G0.position.set(bs,.3,Vi),i.add(G0);const W0=new g(new it(.19,.16,.24,12),ft(11896666,{roughness:.98}));W0.position.set(bs,.45,Vi-.45),i.add(W0);const X0=new g(new Wt(.17,14,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),ft(10465448,{roughness:.4}));X0.position.set(bs,.97,Vi+.5),i.add(X0);const q0=new g(new it(.08,.11,.3,12),ft(12559484,{metalness:.3,roughness:.5}));q0.position.set(bs,1.05,Vi-.3),i.add(q0);const Y0=new g(new it(.17,.21,.24,14,1,!0),ft(15918278,{side:ze,emissive:16767392,emissiveIntensity:.25}));Y0.position.set(bs,1.32,Vi-.3),i.add(Y0);const $0=e(bs,Vi);t($0.x,$0.z,.5,1.8);const Z0=Q(.04,1.1,.72,14149354,{metalness:.88,roughness:.1});Z0.position.set(-F+.2,1.85,Vi),i.add(Z0);const K0=Q(.05,1.22,.84,11569982,{metalness:.4,roughness:.5});K0.position.set(-F+.18,1.85,Vi),i.add(K0);const Na=_t.x1+1,J0=Q(1.2,.09,.4,10252352);J0.position.set(Na,.44,Hi-.28),i.add(J0),[[-.5,-1],[.5,-1],[-.5,1],[.5,1]].forEach(([E,y])=>{const L=Q(.07,.42,.07,5913894);L.position.set(Na+E,.21,Hi-.28+y*.13),i.add(L)}),[[-.22,7031342],[.16,7031342]].forEach(([E,y])=>{const L=Q(.12,.03,.3,y);L.position.set(Na+E,.24,Hi-.3),i.add(L)});const j0=e(Na,Hi-.28);t(j0.x,j0.z,1.3,.5);const Gr=-F+.6,Wr=Hi-.7,Q0=new g(new it(.055,.065,1.78,10),ft(4862240));Q0.position.set(Gr,.89,Wr),i.add(Q0);const tp=new g(new it(.22,.24,.05,14),ft(4862240));tp.position.set(Gr,.03,Wr),i.add(tp);for(let E=0;E<4;E++){const y=E/4*Math.PI*2,L=Q(.07,.07,.3,4862240);L.position.set(Gr+Math.cos(y)*.13,1.62,Wr+Math.sin(y)*.13),L.rotation.y=-y,i.add(L)}const ep=Q(.16,.72,.05,9259580);ep.position.set(Gr+.24,1.28,Wr+.04),i.add(ep);const np=e(Gr,Wr);t(np.x,np.z,.5,.5);const ip=new Je(16766882,16,9,2);ip.position.set(Ua,X-.7,Hi-1.7),i.add(ip);const sp=new g(new it(.014,.014,.55,6),ft(3813416));sp.position.set(Ua,X-.28,Hi-1.7),i.add(sp);const op=new g(new it(.13,.2,.2,14,1,!0),ft(15918278,{side:ze,emissive:16767392,emissiveIntensity:.5}));op.position.set(Ua,X-.62,Hi-1.7),i.add(op),i.updateMatrixWorld(!0);const ig=new qe().copy(i.matrixWorld).invert(),Xr=new Map,rp=[];i.traverse(E=>{if(!E.isMesh||!E.geometry||E.userData.keepMesh)return;const y=E.material;if(!y||Array.isArray(y)||y.map||y.transparent||y.uniforms||!E.geometry.getAttribute("uv")||!E.geometry.getAttribute("normal"))return;Xr.has(y.uuid)||Xr.set(y.uuid,{mat:y,geos:[],meshes:[]});const L=E.geometry.clone();L.applyMatrix4(new qe().multiplyMatrices(ig,E.matrixWorld)),Xr.get(y.uuid).geos.push(L),Xr.get(y.uuid).meshes.push(E)});let ap=0;return Xr.forEach(({mat:E,geos:y,meshes:L})=>{if(y.length<2){y.forEach(vt=>vt.dispose());return}const W=Oc(y,!1);if(y.forEach(vt=>vt.dispose()),!W)return;const J=new g(W,E);J.castShadow=!0,J.receiveShadow=!0,i.add(J),ap+=L.length,L.forEach(vt=>rp.push(vt))}),rp.forEach(E=>{E.parent&&E.parent.remove(E)}),i.userData.mergedFrom=ap,{fan:Oi,roomLight:fl}}const ti=new Map,wm='Tajawal, "Noto Kufi Arabic", "Geeza Pro", "Segoe UI", system-ui, sans-serif';function Ta(i,t){const e=new tn(i);return e.colorSpace=we,e.anisotropy=4,t&&(e.wrapS=e.wrapT=Ve,e.repeat.set(t[0],t[1])),e}function C1(i,t={}){const{w:e=512,h:n=160,bg:s="#FFF6E2",fg:o="#2B1B3A",border:r="#E2B25F"}=t,a=`s|${i}|${e}|${n}|${s}|${o}|${r}`;if(ti.has(a))return ti.get(a);const c=document.createElement("canvas");c.width=e,c.height=n;const l=c.getContext("2d");l.fillStyle=s,l.fillRect(0,0,e,n);const d=Math.max(6,n*.055);l.strokeStyle=r,l.lineWidth=d,l.strokeRect(d/2,d/2,e-d,n-d),l.fillStyle=o,l.textAlign="center",l.textBaseline="middle",l.direction="rtl";let h=Math.floor(n*.52);for(l.font=`700 ${h}px ${wm}`;l.measureText(i).width>e*.86&&h>14;)h-=2,l.font=`700 ${h}px ${wm}`;l.fillText(i,e/2,n/2+n*.04);const u=Ta(c);return ti.set(a,u),u}function bM(){const i="sand";if(ti.has(i))return ti.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#E7D2A8",e.fillRect(0,0,128,128);for(let s=0;s<900;s++){const o=Math.random()*128,r=Math.random()*128;e.fillStyle=Math.random()>.5?"rgba(196,166,116,0.35)":"rgba(255,246,226,0.35)",e.fillRect(o,r,2,2)}const n=Ta(t,[40,40]);return ti.set(i,n),n}function ym(){const i="stone";if(ti.has(i))return ti.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#D8C6A4",e.fillRect(0,0,128,128),e.strokeStyle="rgba(150,126,94,0.5)",e.lineWidth=2;for(let s=0;s<=128;s+=32){e.beginPath(),e.moveTo(0,s),e.lineTo(128,s),e.stroke();const o=s/32%2?32:0;for(let r=o;r<=128;r+=64)e.beginPath(),e.moveTo(r,s),e.lineTo(r,s+32),e.stroke()}const n=Ta(t,[1,1]);return n.wrapS=n.wrapT=Ve,ti.set(i,n),n}function Mm(i="plain"){const t=`sidewin-${i}`;if(ti.has(t))return ti.get(t);const e=128,n=192,s=document.createElement("canvas");s.width=e,s.height=n;const o=s.getContext("2d");o.fillStyle="#E3CFAC",o.fillRect(0,0,e,n);const r=26,a=18,c=76,l=132;o.fillStyle="#8d7654",o.fillRect(r-5,a-5,c+10,l+10);const d=o.createLinearGradient(0,a,0,a+l);if(d.addColorStop(0,"#6f6194"),d.addColorStop(.45,"#8a7a9c"),d.addColorStop(1,"#b9906f"),o.fillStyle=d,o.fillRect(r,a,c,l),o.save(),o.globalAlpha=.18,o.fillStyle="#ffffff",o.beginPath(),o.moveTo(r,a+l*.55),o.lineTo(r+c,a+l*.12),o.lineTo(r+c,a+l*.3),o.lineTo(r,a+l*.78),o.closePath(),o.fill(),o.restore(),o.strokeStyle="#8a6b4a",o.lineWidth=6,o.strokeRect(r,a,c,l),o.lineWidth=4,o.beginPath(),o.moveTo(r+c/2,a),o.lineTo(r+c/2,a+l),o.moveTo(r,a+l*.42),o.lineTo(r+c,a+l*.42),o.stroke(),i==="shutters")for(const u of[4,e-22]){o.fillStyle="#6b4630",o.fillRect(u,a-2,18,l+4),o.fillStyle="#57381f";for(let f=0;f<9;f+=1)o.fillRect(u+3,a+6+f*(l/9),12,4)}else if(i==="mashrabiya"){o.save(),o.beginPath(),o.rect(r,a+l*.42,c,l*.58),o.clip(),o.strokeStyle="#4a2f1f",o.lineWidth=3;for(let u=-6;u<12;u+=1)o.beginPath(),o.moveTo(r+u*12,a+l*.42),o.lineTo(r+u*12+60,a+l),o.stroke(),o.beginPath(),o.moveTo(r+u*12,a+l),o.lineTo(r+u*12+60,a+l*.42),o.stroke();o.restore()}o.save(),o.globalAlpha=.22,o.fillStyle="#6b5540";for(let u=0;u<7;u+=1){const f=r+4+u*11,v=12+u*7%20;o.fillRect(f,a+l+6,3+u%3,v)}o.restore(),o.save(),o.globalAlpha=.35,o.fillStyle="#4a3524",o.fillRect(r-6,a+l+2,c+12,5),o.restore();const h=Ta(s);return ti.set(t,h),h}function Ad(){const i="plaster";if(ti.has(i))return ti.get(i);const t=512,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#dcc49a"),s.addColorStop(.5,"#d3b98d"),s.addColorStop(1,"#c9ad82"),n.fillStyle=s,n.fillRect(0,0,t,t);for(let r=0;r<90;r+=1){const a=Math.random()*t,c=Math.random()*t,l=24+Math.random()*90,d=Math.random()>.5,h=n.createRadialGradient(a,c,0,a,c,l);h.addColorStop(0,d?"rgba(238,222,190,0.30)":"rgba(160,132,96,0.24)"),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.beginPath(),n.arc(a,c,l,0,Math.PI*2),n.fill()}for(let r=0;r<26;r+=1){const a=Math.random()*t,c=3+Math.random()*14,l=40+Math.random()*200,d=Math.random()*(t-l),h=n.createLinearGradient(0,d,0,d+l);h.addColorStop(0,"rgba(120,95,66,0.20)"),h.addColorStop(1,"rgba(120,95,66,0)"),n.fillStyle=h,n.fillRect(a,d,c,l)}for(let r=0;r<6;r+=1){const a=Math.random()*(t-120),c=Math.random()*(t-90),l=40+Math.random()*90,d=30+Math.random()*70;n.fillStyle=Math.random()>.5?"rgba(226,206,172,0.55)":"rgba(188,160,120,0.45)",n.fillRect(a,c,l,d),n.strokeStyle="rgba(150,124,88,0.35)",n.lineWidth=1.5,n.strokeRect(a,c,l,d)}const o=Ta(e,[1,1]);return o.wrapS=o.wrapT=Ve,ti.set(i,o),o}const EM={cinema:12823696,gem:13809039,pyramids:13349007,mosque:13217677,uni:13086094,dorm:13480077,ashrafco:13612440,villa:12560265,cafe:12888459,mall:12099713,rest:12822664,zoo:13020558,station:12953741,bday:14268049,tower:13086349,wed:13218192,flat:12493700,train:13809302,airport:12298643},TM={airport:13693439,ashrafco:16777215,bday:16777215,cafe:16777215,cinema:15204351,dorm:16777215,flat:14285311,gem:16777215,mall:12174002,mosque:16777215,rest:15728639,tower:16121855,train:16777215,uni:15925247,villa:15859711},Sm=1,bc=.15,vo=.22,hc=.8/(1-bc-vo),go=3.8,bm=3.1,Em=3,Tm={cinema:"stone3",gem:"stone3",uni:"stone3",train:"stone3",tower:"stone3",ashrafco:"stone3",dorm:"apart70",flat:"apart70",station:"apart70",rest:"apart70",cafe:"plaster3",mosque:"plaster3",villa:"plaster3",bday:"plaster3",mall:"modern3",airport:"modern3",nile:"nileside"},AM={cinema:"roof_cairo",gem:"roof_cairo",mosque:"roof_cairo",uni:"roof_cairo",dorm:"roof_cairo",ashrafco:"roof_cairo",villa:"roof_cairo",cafe:"roof_cairo",rest:"roof_cairo",bday:"roof_cairo",tower:"roof_cairo",wed:"roof_cairo",flat:"roof_cairo",train:"roof_cairo",mall:"roof_modern",airport:"roof_modern",park:"roof_cairo",nile:"roof_cairo",party:"roof_cairo"},Am=.46,RM=.86,CM=new xa;let Ec=0,qh;const PM=new Promise(i=>{qh=i});function oa(i,t){Ec+=1;const e=CM.load(i,()=>{Ec-=1,t&&t(e),Ec===0&&qh()});return e.colorSpace=we,e.anisotropy=4,e}const Rd=new Map;function Ne(i,t={}){const e=i+JSON.stringify(t);return Rd.has(e)||Rd.set(e,new Jt({color:i,roughness:.9,metalness:0,...t})),Rd.get(e)}function ae(i,t,e,n,s){return new g(new O(i,t,e),Ne(n,s))}const _i={sand:15390382,wall:14996402,ink:2825018,gold:14856799,cream:16774882,rose:14048384},Rm={cinema:{w:16,d:14,h:9,color:14267266,kind:"cinema"},gem:{w:26,d:20,h:14,color:15128248,kind:"museum"},pyramids:{w:38,d:28,h:0,color:_i.sand,kind:"pyramids",open:!0},mosque:{w:16,d:16,h:9,color:15392708,kind:"mosque"},uni:{w:20,d:14,h:10,color:14732200,kind:"arches"},dorm:{w:14,d:12,h:18,color:14272166,kind:"tower"},ashrafco:{w:14,d:12,h:7,color:13220774,kind:"warehouse"},villa:{w:24,d:15,h:9.5,color:15786696,kind:"villa",slot:24,setback:12.5},cafe:{w:12,d:10,h:6,color:14264698,kind:"cafe"},park:{w:34,d:16,h:6.1,kind:"fair",band:1.6},mall:{w:18,d:14,h:12,color:15128252,kind:"mall"},nile:{w:34,d:16,h:6.1,kind:"nile",band:1.6},party:{w:26,d:16,h:7.5,kind:"party",band:1.6},rest:{w:14,d:12,h:7,color:14465172,kind:"generic"},zoo:{w:24,d:18,h:5,color:14075556,kind:"zoo",open:!0},station:{w:16,d:14,h:6,color:13616820,kind:"gas",open:!0},bday:{w:13,d:11,h:7,color:15257012,kind:"generic"},tower:{w:12,d:12,h:40,color:14734006,kind:"cairoTower"},wed:{w:20,d:16,h:5,color:15128248,kind:"garden",open:!0},flat:{w:13,d:11,h:14,color:14207148,kind:"tower"},train:{w:24,d:16,h:11,color:14865334,kind:"hall"},airport:{w:28,d:18,h:11,color:14602944,kind:"hall"}};function Cm(i,t=6,e=1.5,n={}){const s=C1(i,n);return new g(new Ae(t,e),new be({map:s,toneMapped:!1}))}function IM(i=5){const t=new $t,e=new g(new it(.16,.26,i,6),Ne(10122576));e.position.y=i/2,t.add(e);const n=Ne(6261317,{side:ze});for(let s=0;s<6;s++){const o=new g(new Hn(.42,2.6,4),n);o.position.y=i-.2,o.rotation.z=Math.PI*.42,o.rotation.y=s/6*Math.PI*2,o.position.x=Math.cos(s/6*Math.PI*2)*.9,o.position.z=Math.sin(s/6*Math.PI*2)*.9,o.rotation.x=0,t.add(o)}return t}function LM(){const i=new $t,t=Ne(3354682),e=new g(new it(.16,.22,.34,10),t);e.position.y=.17,i.add(e);const n=new g(new it(.05,.075,2.45,10),t);n.position.y=1.52,i.add(n);const s=new g(new it(.105,.105,.1,10),t);s.position.y=2.7,i.add(s);const o=new g(new it(.075,.105,.2,6),new Jt({color:8011538,emissive:16751932,emissiveIntensity:1.15,roughness:.45,metalness:0})),r=new g(new Ni(1.5,18),new be({color:16757854,transparent:!0,opacity:.1,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.02,o.position.y=2.86,i.add(o);const a=new g(new Hn(.13,.12,6),t);a.position.y=3.01,i.add(a);const c=new g(new Wt(.035,8,6),t);return c.position.y=3.1,i.add(c),i.add(r),i}function DM(i){const t=[],e=[],n=(R,ut,nt,rt,ht)=>e.push({minX:R,maxX:ut,minZ:nt,maxZ:rt,ceilY:ht}),s=[],o=new Map,r=[],a=new g(new Ae(900,900),new Jt({color:_i.sand,map:bM(),roughness:1}));a.rotation.x=-Math.PI/2,a.name="ground",a.receiveShadow=!0,i.add(a);const c=(R,ut,nt,rt)=>{t.push({minX:R-nt/2,maxX:R+nt/2,minZ:ut-rt/2,maxZ:ut+rt/2})},l=5.2,d=3,h=2.4,u={w:14,d:12,h:8,color:_i.wall,kind:"generic"},f=(R,ut)=>ut.slot||(ut.h>0&&R.facade?Math.min(ut.h,go)*hc:ut.w),v=[],w=[],p=[];$s.forEach((R,ut)=>{const nt=Rm[R.id]||u,rt={pl:R,cf:nt,w:f(R,nt)};nt.h>0?(ut%2===0?v:w).push(rt):p.push(rt)});const m=new Map,M=[];let S=0,T=0;function N(R,ut){let rt=-(R.reduce((ht,Tt)=>ht+Tt.w,0)+h*Math.max(0,R.length-1))/2;S=Math.min(S,rt);for(const ht of R){const Tt=rt+ht.w/2,It=ut===0?-1:1;m.set(ht.pl.id,{x:Tt,z:It*(l+d+(ht.cf.setback||0)+ht.cf.d/2),facing:ut}),rt+=ht.w+h,T=Math.max(T,rt)}}N(v,Math.PI),N(w,0),p.forEach((R,ut)=>{const nt=ut%2===0?1:-1;m.set(R.pl.id,{x:-70+ut*42,z:nt*(l+d+R.cf.d/2+46),facing:nt>0?Math.PI:0})});for(const R of $s){const ut=Rm[R.id]||u,nt=m.get(R.id)||{x:R.x*Sm,z:R.z*Sm,facing:0},rt=nt.x,ht=nt.z,Tt=nt.facing,It=Math.cos(Tt),C=Math.sin(Tt),b=(tt,Mt)=>({x:rt+tt*It+Mt*C,z:ht-tt*C+Mt*It}),H=new $t;if(H.position.set(rt,.12,ht),H.rotation.y=Tt,i.add(H),R.id==="villa"){SM({group:H,addCollider:c,toWorld:b,addInterior:n}),M.push({x:rt,side:Math.sign(ht)||1,gap:17.5}),M.push({x:rt,side:-(Math.sign(ht)||1),gap:6.5});const tt=b(0,22.5);o.set(R.id,{place:R,center:{x:rt,z:ht},entrance:{x:tt.x,z:tt.z},group:H});continue}const ct=ut.w+6,wt=ut.d+6,dt=ym().clone();dt.needsUpdate=!0,dt.wrapS=dt.wrapT=Ve,dt.repeat.set(ct/2,wt/4);const kt=new g(new O(ct,.12,wt),new Jt({color:13349778,map:dt,roughness:1}));kt.position.set(rt,.06,ht),i.add(kt),s.push({minX:rt-ct/2,maxX:rt+ct/2,minZ:ht-wt/2,maxZ:ht+wt/2,h:.12});const Lt=new g(new O(ct+.4,.18,wt+.4),Ne(12889734));Lt.position.set(rt,.09,ht),Lt.renderOrder=-1,i.add(Lt);const lt=ut.d,pe=R.facade?Tm[R.id]:null,At=pe?bm*Em:0,pt=pe?Math.max(1,Math.min(3,Math.round((ut.h-go)/At))):0,at=pe?go+pt*At+.5:ut.h;at>0&&M.push({x:rt,side:Math.sign(ht)||1});const St=at>0&&R.facade?oa("/emy-world-3d/"+R.facade):null,yt=pe?oa("/emy-world-3d/art/storeys/g_"+R.id+".webp"):null,qt=R.facade?AM[R.id]:null,Bt=qt?oa("/emy-world-3d/art/storeys/"+qt+".webp"):null,ue=go*(ut.band||1),q=St?Math.min(at,ue):0,Rt=q*hc,Z=ut.slot||(St?Rt:ut.w);if(St&&(St.wrapS=St.wrapT=kn,St.repeat.set(1,1-bc-vo),St.offset.set(0,vo)),at>0){if(St){const tt=Ad().clone();tt.needsUpdate=!0,tt.wrapS=tt.wrapT=Ve,tt.repeat.set(Math.max(1,lt/9),Math.max(1,at/9));const Mt=EM[R.id]||15786178,Gt=[0,.16,.3,.09,.22][R.id.length%5],ce=new oe(Mt).lerp(new oe(8019778),Gt).getHex(),Zt=ce,le=new Jt({color:ce,map:tt,roughness:.95}),nn=Ne(10125148),Ze=new g(new O(Z,at,lt),[le,le,nn,le,le,le]);Ze.position.y=at/2,Ze.castShadow=!0,Ze.receiveShadow=!0,H.add(Ze);const Ln=new g(new Ae(Rt,q),new be({map:St,toneMapped:!1}));Ln.position.set(0,q/2,lt/2+.01),H.add(Ln),[-1,1].forEach(Te=>{for(let Re=.7;Re<at-.3;Re+=1.3){const De=ae(.28,1.05,.3,14271131);De.position.set(Te*(Z/2-.04),Re,lt/2-.15),H.add(De)}});const ke=ae(Z+.2,.8,lt+.2,new oe(ce).multiplyScalar(.82).getHex());ke.position.y=.4,H.add(ke),[-1,1].forEach(Te=>{const Re=ae(.32,.3,lt+.34,Zt);Re.position.set(Te*(Z/2+.05),at-.15,0),H.add(Re)});const sn=at>12?5:4,bn=Math.max(2,Math.round(lt/2.7)),ui=14996142,Fe=[7307116,9068354,6254458,10123854];if([-1,1].forEach(Te=>{for(let Ce=0;Ce<sn;Ce++){const A=2.4+Ce*((at-3.4)/Math.max(1,sn-1));for(let F=0;F<bn;F++){const $=-lt/2+lt/(bn+1)*(F+1),j=(Ce*3+F)%5,X=ae(.12,1.66,1.26,ui);X.position.set(Te*(Z/2+.06),A,$),H.add(X);const gt=new Jt({map:Mm(j===0?"shutters":j===1?"mashrabiya":"plain"),color:10132118,roughness:.45,metalness:.1}),Ft=new g(new O(.08,1.4,1),gt);Ft.position.set(Te*(Z/2+.035),A,$),H.add(Ft);const Xt=ae(.34,.12,1.42,14206108);if(Xt.position.set(Te*(Z/2+.1),A-.9,$),H.add(Xt),j===2||j===3){const Yt=Fe[(Ce+F)%Fe.length];[-1,1].forEach(re=>{const he=ae(.07,1.4,.44,Yt);he.position.set(Te*(Z/2+.1),A,$+re*.42),H.add(he)})}if(j===4){const Yt=ae(.4,.42,.66,14078922);Yt.position.set(Te*(Z/2+.26),A-.58,$),H.add(Yt);const re=ae(.03,.34,.58,9407620);re.position.set(Te*(Z/2+.47),A-.58,$),H.add(re)}}}const Re=new g(new it(.07,.07,at,6),Ne(9274488));Re.position.set(Te*(Z/2+.1),at/2,lt/2-.3),H.add(Re);const De=ae(.02,2.2+at%1.7,1.5,7034176,{transparent:!0,opacity:.1});De.position.set(Te*(Z/2+.02),1.2,-lt/2+1.6),H.add(De)}),yt){const Te=At*.8,Re=Math.min(1,Rt/Te);for(let De=0;De<pt;De++){const Ce=De===0?yt:yt.clone();Ce.needsUpdate=!0,Ce.wrapS=Ce.wrapT=kn;const A=De%2===1;Ce.repeat.set(A?-Re:Re,1),Ce.offset.set(A?(1+Re)/2:(1-Re)/2,0);const F=new g(new Ae(Rt,At),new be({map:Ce,toneMapped:!1}));F.position.set(0,q+At*(De+.5),lt/2+.012+De*.002),H.add(F)}}if(!yt&&at>q+1.4){const Te=Math.max(2,Math.round(Z/2.2));for(let Re=q+1.5;Re+1.2<at;Re+=3)for(let De=0;De<Te;De++){const Ce=-Z/2+Z/(Te+1)*(De+1),A=(Math.round(Re)+De)%3===1?"shutters":"plain",F=Mm(A),$=new Jt({map:F,roughness:.55,metalness:.05}),j=new g(new O(1.15,1.55,.1),$);j.position.set(Ce,Re,lt/2+.05),H.add(j);const X=ae(1.35,.12,.3,15258798);X.position.set(Ce,Re-.84,lt/2+.09),H.add(X)}}if(Bt){Bt.wrapS=Bt.wrapT=kn;const Te=RM-Am;Bt.repeat.set(1,Te),Bt.offset.set(0,Am);const Re=1.5/Te,De=Rt/Re,Ce=new g(new Ae(Rt,De),new Jt({map:Bt,color:TM[R.id]||16777215,roughness:1,metalness:0}));Ce.position.set(0,at-.1+De/2,lt/2+.02),H.add(Ce)}const yn=ae(Z-.24,.25,lt-.24,9137997);yn.position.y=at+.45,H.add(yn);const Le=ae(Rt+1.2,.3,1.6,14469540);Le.position.set(0,.15,lt/2+.7),H.add(Le);const Nn=ae(Rt+1.2,.06,1.65,9270096);Nn.position.set(0,.03,lt/2+.7),H.add(Nn)}else{const tt=Ad().clone();tt.needsUpdate=!0,tt.wrapS=tt.wrapT=Ve,tt.repeat.set(Math.max(1,Z/9),Math.max(1,at/9));const Mt=new Jt({color:ut.color,map:tt,roughness:.95}),Gt=new g(new O(Z,at,lt),Mt);Gt.position.y=at/2,Gt.castShadow=!0,Gt.receiveShadow=!0,H.add(Gt);const ce=ae(Z+.6,.5,lt+.6,15984328);ce.position.y=at+.2,H.add(ce);const Zt=[...R.id].reduce((le,nn)=>le+nn.charCodeAt(0),7);vM(H,{w:Z,h:at,d:lt,kind:ut.kind,seed:Zt,mat:Ne})}c(rt,ht,Z,lt)}if(at===0&&R.facade){const tt=go,Mt=5,Gt=go*hc,ce=oa("/emy-world-3d/"+R.facade);ce.wrapS=ce.wrapT=kn,ce.repeat.set(.94,1-bc-vo),ce.offset.set(.03,vo);const Zt=ht>0?Math.PI:0,le=new $t;le.position.set(rt,.12,ht-Math.sign(ht)*(lt/2+3.2)),le.rotation.y=Zt,i.add(le);const nn=Ad().clone();nn.needsUpdate=!0,nn.wrapS=nn.wrapT=Ve,nn.repeat.set(Math.max(1,Mt/9),Math.max(1,tt/9));const Ze=new Jt({color:15786178,map:nn,roughness:.95}),Ln=Ne(10125148),ke=new g(new O(Gt,tt,Mt),[Ze,Ze,Ln,Ze,Ze,Ze]);ke.position.y=tt/2,ke.castShadow=!0,ke.receiveShadow=!0,le.add(ke);const sn=new g(new Ae(Gt*1.16,tt*1.16),new be({map:ce,toneMapped:!1}));sn.position.set(0,tt/2,Mt/2+.01),le.add(sn),[-1,1].forEach(De=>{for(let Ce=.7;Ce<tt-.3;Ce+=1.3){const A=ae(.26,1.05,.28,14271131);A.position.set(De*(Gt/2-.04),Ce,Mt/2-.14),le.add(A)}});const bn=ae(Gt+.1,.16,Mt+.1,14271648);bn.position.y=tt+.08,le.add(bn);const ui=ae(Gt+.06,.18,Mt+.06,9137997);ui.position.y=tt+.25,le.add(ui);const Fe=ae(Gt+.5,.16,1,14469540);Fe.position.set(0,.08,Mt/2+.5),le.add(Fe);const yn=1.15,Le=2.15,Nn=14205856,Te=ae(yn,Le,.26,2365970);Te.position.set(0,Le/2,Mt/2+.02),le.add(Te),[-1,1].forEach(De=>{const Ce=ae(.14,Le+.12,.34,Nn);Ce.position.set(De*(yn/2+.07),(Le+.12)/2,Mt/2+.05),le.add(Ce)});const Re=ae(yn+.42,.2,.38,Nn);Re.position.set(0,Le+.22,Mt/2+.05),le.add(Re),c(le.position.x,le.position.z,Gt,Mt)}if(!St){const tt=Math.min(Z*.2,2.6),Mt=Cm(R.name,tt,tt*.26);Mt.position.set(0,at>0?Math.min(at*.62,at-1.6):2.2,lt/2+.22),H.add(Mt);const Gt=ae(tt+.3,tt*.26+.3,.12,_i.ink);Gt.position.set(0,Mt.position.y,lt/2+.06),H.add(Gt),at===0&&[-1,1].forEach(ce=>{const Zt=ae(.1,Mt.position.y,.1,9071172);Zt.position.set(ce*(tt/2-.08),Mt.position.y/2,lt/2+.2),H.add(Zt)})}if(!St||ut.kind==="villa")switch(ut.kind){case"cinema":{const tt=ae(Z*.8,2.2,1.2,_i.ink);tt.position.set(0,3.4,lt/2+.7),H.add(tt);const Mt=Cm(R.name,Math.min(Z*.34,4.4),1.1,{bg:"#2B1B3A",fg:"#E2B25F",border:"#E2B25F"});Mt.position.set(0,3.4,lt/2+1.32),H.add(Mt);for(let ce=0;ce<4;ce++){const Zt=ae(Z*.16,.12,1.6,ce%2?_i.cream:_i.rose);Zt.position.set(-Z*.28+ce*Z*.19,2.1,lt/2+1),H.add(Zt)}const Gt=ae(3.4,2.4,.2,3811908);Gt.position.set(0,1.2,lt/2+.08),H.add(Gt);break}case"museum":{for(let tt=0;tt<4;tt++){const Mt=ae(Z*.9-tt*1.6,.3,1.4,15786950);Mt.position.set(0,.15+tt*.3,lt/2+1.6-tt*1.2),H.add(Mt)}for(let tt=0;tt<6;tt++){const Mt=new g(new it(.45,.5,at*.8,10),Ne(15918794));Mt.position.set(-Z*.36+tt*(Z*.72)/5,at*.4,lt/2+.9),H.add(Mt)}break}case"pyramids":{[[15,22],[11,16],[7,11]].forEach(([Mt,Gt],ce)=>{const Zt=new g(new Hn(Mt,Gt,4),Ne(14469020));Zt.rotation.y=Math.PI/4,Zt.position.set(-12+ce*13,Gt/2,-4+ce*3),H.add(Zt)});break}case"mosque":{const tt=new g(new Wt(4.4,16,10,0,Math.PI*2,0,Math.PI/2),Ne(15326400));tt.position.set(0,at,0),H.add(tt);const Mt=new g(new Hn(.25,1.6,8),Ne(_i.gold));Mt.position.set(0,at+4.7,0),H.add(Mt),[-1,1].forEach(Gt=>{const ce=new g(new it(.55,.75,16,8),Ne(15524036));ce.position.set(Gt*(Z/2+1.2),8,lt/2-1),H.add(ce);const Zt=new g(new Hn(.8,1.8,8),Ne(_i.gold));Zt.position.set(Gt*(Z/2+1.2),16.8,lt/2-1),H.add(Zt)});break}case"arches":{for(let tt=0;tt<5;tt++){const Mt=ae(1,at*.7,1,15918794);Mt.position.set(-Z*.36+tt*(Z*.72)/4,at*.35,lt/2+1),H.add(Mt)}break}case"cairoTower":{const tt=new g(new it(2.2,3.2,40,12),Ne(15129021));tt.position.y=20,H.add(tt);const Mt=new g(new it(4.4,3.4,3.2,12),Ne(15787208));Mt.position.y=33,H.add(Mt);const Gt=new g(new it(.6,1.2,8,8),Ne(_i.gold));Gt.position.y=39,H.add(Gt);break}case"warehouse":{for(let tt=0;tt<3;tt++){const Mt=new g(new it(.55,.55,1.2,10),Ne([14048384,7317718,16767370][tt]));Mt.position.set(-3+tt*2.2,.6,lt/2+2.2),H.add(Mt)}break}case"villa":{const tt=ut.setback||0,Mt=lt/2+tt,Gt=14207400,ce=15260864,Zt=1.15,le=ae(Z-.8,.12,tt-.6,Gt);le.position.set(0,.06,lt/2+tt/2),H.add(le);const nn=ae(3.2,.14,tt-.4,ce);nn.position.set(0,.08,lt/2+tt/2),H.add(nn);const Ze=2.4,Ln=(Z-2*Ze)/2;[-1,1].forEach(Fe=>{const yn=ae(Ln,Zt,.45,ce);yn.position.set(Fe*(Ze+Ln/2),Zt/2,Mt-.3),H.add(yn);const Le=ae(Ln+.16,.14,.62,14470575);Le.position.set(Fe*(Ze+Ln/2),Zt+.07,Mt-.3),H.add(Le);const Nn=b(Fe*(Ze+Ln/2),Mt-.3);c(Nn.x,Nn.z,Ln,.5);const Te=ae(.9,2.7,.9,ce);Te.position.set(Fe*Ze,1.35,Mt-.3),H.add(Te);const Re=ae(1.1,.16,1.1,14470575);Re.position.set(Fe*Ze,2.76,Mt-.3),H.add(Re);const De=new g(new Wt(.22,10,8),Ne(15128762));De.position.set(Fe*Ze,3,Mt-.3),H.add(De);const Ce=b(Fe*Ze,Mt-.3);c(Ce.x,Ce.z,1,1);const A=new $t;A.position.set(Fe*Ze,0,Mt-.35),A.rotation.y=Fe*1.15;for(let X=0;X<5;X++){const gt=ae(.05,2.1,.05,2828848);gt.position.set(Fe*(.25+X*.32),1.1,0),A.add(gt)}[.25,2.05].forEach(X=>{const gt=ae(1.7,.06,.05,2828848);gt.position.set(Fe*1.05,X,0),A.add(gt)}),H.add(A);const F=ae(.45,1.7,tt,ce);F.position.set(Fe*(Z/2-.25),.85,lt/2+tt/2),H.add(F);const $=ae(.6,.14,tt,14470575);$.position.set(Fe*(Z/2-.25),1.75,lt/2+tt/2),H.add($);const j=b(Fe*(Z/2-.25),lt/2+tt/2);c(j.x,j.z,.55,tt)});const ke=new $t;ke.position.set(6.6,0,lt/2+tt*.55);const sn=ae(6.2,.1,4,6271186,{roughness:.15,metalness:.15});sn.position.y=.05,ke.add(sn),[[0,2.2,6.6,.4],[0,-2.2,6.6,.4],[3.3,0,.4,4.4],[-3.3,0,.4,4.4]].forEach(([Fe,yn,Le,Nn])=>{const Te=ae(Le,.34,Nn,14997434);Te.position.set(Fe,.17,yn),ke.add(Te)}),H.add(ke);const bn=b(6.6,lt/2+tt*.55);c(bn.x,bn.z,6.8,4.6),[[-6.6,.45],[6.4,.85],[-7.6,.85]].forEach(([Fe,yn])=>{const Le=b(Fe,lt/2+tt*yn);jt(Le.x,Le.z,5)});const ui=new g(new Wt(.18,10,8),Ne(16769968,{emissive:16757575,emissiveIntensity:1.2}));ui.position.set(2.6,2.9,lt/2+.3),H.add(ui);break}case"cafe":{const tt=ae(Z*.9,.2,2.4,_i.rose);tt.position.set(0,3.2,lt/2+1.1),H.add(tt);for(let Mt=0;Mt<3;Mt++){const Gt=new g(new it(.55,.55,.1,12),Ne(16182488));Gt.position.set(-3.2+Mt*3.2,.85,lt/2+2.6),H.add(Gt);const ce=new g(new it(.08,.08,.85,6),Ne(7034176));ce.position.set(-3.2+Mt*3.2,.42,lt/2+2.6),H.add(ce)}break}case"fair":break;case"nile":break;case"stage":break;case"zoo":{const tt=Ne(13482904);[[0,-9,24,.4],[0,9,24,.4],[-12,0,.4,18],[12,0,.4,18]].forEach(([Mt,Gt,ce,Zt])=>{const le=new g(new O(ce||.4,1.2,Zt||.4),tt);le.position.set(Mt,.6,Gt),H.add(le)});break}case"gas":{const tt=ae(12,.5,8,15918794);tt.position.set(0,4.6,0),H.add(tt),[-3,3].forEach(Mt=>{const Gt=ae(.9,1.8,.6,14048384);Gt.position.set(Mt,.9,0),H.add(Gt)});break}case"garden":{const tt=new g(new Pn(2.6,.25,6,16,Math.PI),Ne(_i.rose));tt.position.set(0,2.6,0),H.add(tt);for(let Mt=0;Mt<4;Mt++){const Gt=ae(.8,.1,.8,16182488);Gt.position.set(-6+Mt*4,.55,5),H.add(Gt)}break}case"hall":{const tt=new g(new it(6,6,Z*.9,16,1,!0,0,Math.PI),Ne(15260864,{side:ze}));tt.rotation.z=Math.PI/2,tt.position.set(0,at*.8,0),H.add(tt);break}}const st=b(0,lt/2+2.5),_t={x:st.x,z:st.z};o.set(R.id,{place:R,center:{x:rt,z:ht},entrance:_t,group:H})}const P=T-S+26+54*2,z=(S+T)/2,V=ym().clone();V.needsUpdate=!0,V.wrapS=V.wrapT=Ve,V.repeat.set(P/4,l*2/4);const _=new g(new O(P,.12,l*2),new Jt({color:10129539,map:V,roughness:1}));_.position.set(z,0,0),_.receiveShadow=!0,i.add(_),s.push({minX:z-P/2,maxX:z+P/2,minZ:-l,maxZ:l,h:.06});const x=1.15;[-1,1].forEach(R=>{const ut=[];for(let ht=z-P/2;ht<z+P/2;ht+=x+.06){const Tt=new O(x,.2,.36);Tt.translate(ht+x/2,.1,R*(l+.18)),ut.push(Tt)}const nt=Oc(ut,!1),rt=new g(nt,Ne(13616038));rt.receiveShadow=!0,rt.castShadow=!0,i.add(rt)});const U=new Map;function I(R,ut,nt,rt){const ht=R.uuid+"|"+ut+"|"+nt+"|"+rt;let Tt=U.get(ht);return Tt||(Tt=R.clone(),Tt.needsUpdate=!0,Tt.wrapS=Ve,Tt.wrapT=kn,Tt.repeat.set(ut,nt),Tt.offset.set(0,rt),U.set(ht,Tt)),Tt}const B=new Map;function Y(R,ut){let nt=B.get(R);nt||(nt={done:!1,subs:[],tex:null},B.set(R,nt),oa(R,rt=>{nt.tex=rt,nt.done=!0,nt.subs.forEach(ht=>ht(rt)),nt.subs.length=0})),nt.done?ut(nt.tex):nt.subs.push(ut)}const G=$s.filter(R=>R.facade&&Tm[R.id]);[1,-1].forEach(R=>{let ut=R>0?T+h:S-h;for(let nt=0;nt<15;nt++){const rt=8+nt*7%6,ht=8+nt*5%9+nt%4*2,Tt=10+nt*3%5;[-1,1].forEach(It=>{const C=ut+R*rt/2,b=It*(l+d+Tt/2+nt%3*1.4),H=new $t;H.position.set(C,.12,b),H.rotation.y=It>0?Math.PI:0,i.add(H);const ct=G[(nt*5+(It>0?3:0)+(R>0?7:0))%G.length],wt="/emy-world-3d/"+ct.facade,dt="/emy-world-3d/art/storeys/g_"+ct.id+".webp",kt=[16777215,16182492,15391942,16643302,15720909,15918290],Lt=kt[(nt+(It>0?2:0)+(R>0?4:0))%kt.length],lt=Math.min(go,Math.max(2.6,ht-2.2)),pe=bm*Em,At=Math.max(1,Math.min(3,Math.round((ht-lt)/pe))),pt=At*pe,at=lt+pt,St=lt*hc,yt=Ne(10125148),qt=[{i:0,w:Tt},{i:1,w:Tt},{i:4,w:rt},{i:5,w:rt}],Bt=[yt,yt,yt,yt,yt,yt],ue=[yt,yt,yt,yt,yt,yt];qt.forEach(Z=>{Bt[Z.i]=new be({color:Lt,toneMapped:!1}),ue[Z.i]=new be({color:Lt,toneMapped:!1})});const q=new g(new O(rt,lt,Tt),Bt);if(q.position.y=lt/2,H.add(q),pt>.4){const Z=new g(new O(rt,pt,Tt),ue);Z.position.y=lt+pt/2,H.add(Z)}Y(wt,Z=>{qt.forEach(st=>{const _t=Bt[st.i];_t.map=I(Z,Math.max(1,Math.round(st.w/St)),1-bc-vo,vo),_t.needsUpdate=!0})}),Y(dt,Z=>{qt.forEach(st=>{const _t=ue[st.i];_t.map=I(Z,Math.max(1,Math.round(st.w/(pe*.8))),At,0),_t.needsUpdate=!0})});const Rt=ae(rt+.4,.42,Tt+.4,11047290);Rt.position.set(C,at+.21,b),i.add(Rt),c(C,b,rt,Tt)}),ut+=R*(rt+h)}});const et=9071172,K=7032625;function mt(R,ut,nt=.62,rt=0){const ht=new $t,Tt=ae(nt,nt,nt,et);Tt.position.y=nt/2,ht.add(Tt),[-1,1].forEach(C=>{const b=ae(nt*.08,nt*.9,nt*1.02,K);b.position.set(C*nt*.32,nt/2,0),ht.add(b)});const It=ae(nt*1.02,nt*.08,nt*1.02,K);return It.position.y=nt*.96,ht.add(It),ht.position.set(R,.12,ut),ht.rotation.y=rt,i.add(ht),c(R,ut,nt,nt),ht}function Et(R,ut,nt){const rt=new $t,ht=ae(1.7,.09,.46,et);ht.position.y=.45,rt.add(ht);const Tt=ae(1.7,.42,.08,et);return Tt.position.set(0,.72,-.19),rt.add(Tt),[-.72,.72].forEach(It=>{const C=ae(.1,.45,.42,K);C.position.set(It,.22,0),rt.add(C)}),rt.position.set(R,.12,ut),rt.rotation.y=nt,i.add(rt),c(R,ut,1.7,.6),rt}function bt(R,ut,nt){const rt=new $t,ht=ae(2,.16,1.1,et);ht.position.y=.78,rt.add(ht),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([It,C])=>{const b=ae(.08,.34,.08,K);b.position.set(It*.92,.98,C*.48),rt.add(b)}),[-.72,.72].forEach(It=>{const C=new g(new it(.42,.42,.1,14),Ne(4863268));C.rotation.z=Math.PI/2,C.position.set(It,.42,.6),rt.add(C)});const Tt=ae(.08,.08,1.5,K);return Tt.position.set(0,.62,-1.2),Tt.rotation.x=-.16,rt.add(Tt),[[-.4,0],[.15,.1],[.6,-.05]].forEach(([It,C],b)=>{const H=new g(new Wt(.24,10,8),Ne(b%2?13215864:14205850));H.scale.set(1,.8,.9),H.position.set(It,.98,C),rt.add(H)}),rt.position.set(R,.12,ut),rt.rotation.y=nt,i.add(rt),c(R,ut,2,1.2),rt}function jt(R,ut,nt=4.4){const rt=new $t,ht=new g(new it(.13,.2,nt*.55,8),Ne(8018490));ht.position.y=nt*.28,rt.add(ht);const Tt=Ne(6061890,{roughness:1});return[[0,.8,0,.78],[-.45,.72,.2,.58],[.45,.74,-.15,.62],[.1,.92,.1,.5]].forEach(([It,C,b,H])=>{const ct=new g(new Wt(1*H,10,8),Tt);ct.position.set(It,nt*C,b),ct.scale.set(1.1,.9,1.1),rt.add(ct)}),rt.position.set(R,.12,ut),i.add(rt),c(R,ut,.5,.5),rt}const ie=(R,ut,nt=2.4)=>{let rt=R;for(let ht=0;ht<12;ht++){const Tt=M.find(It=>It.side===ut&&Math.abs(It.x-rt)<(It.gap||nt));if(!Tt)break;rt=Tt.x+(Tt.gap||nt)}return rt},ot=14,xt=Math.ceil((z-P/2+6)/ot)*ot;for(let R=xt;R<z+P/2-6;R+=ot)[-1,1].forEach(ut=>{const nt=LM(),rt=ut*(l+.75);nt.position.set(ie(R+(ut>0?0:ot/2),ut),.12,rt),i.add(nt),c(nt.position.x,rt,.5,.5)});for(let R=xt-5;R<z+P/2-8;R+=27)[-1,1].forEach(ut=>{const nt=IM(5.2),rt=ut*(l+.9);nt.position.set(ie(R+(ut>0?9:0),ut),.12,rt),i.add(nt),c(nt.position.x,rt,.6,.6)});const Pt=l+1,Ut=[["crate",-34,1,.2],["cart",-27,-1,0],["bench",-21,-1,0],["tree",-19.6,1,4.6],["crate",-9,1,.6],["tree",3,-1,4.2],["bench",9,1,0],["crate",15,-1,.1],["cart",22,1,0],["tree",30,-1,4.8],["bench",37,-1,0],["crate",44,1,.4]];for(const[R,ut,nt,rt]of Ut){const ht=nt*Pt,Tt=ie(ut,nt);R==="crate"?mt(Tt,ht,.6,rt):R==="bench"?Et(Tt,ht,nt>0?Math.PI:0):R==="cart"?bt(Tt,ht,nt>0?Math.PI:0):jt(Tt,ht,rt)}const se=(R,ut)=>{let nt=0;for(const rt of s)R>rt.minX&&R<rt.maxX&&ut>rt.minZ&&ut<rt.maxZ&&(nt=Math.max(nt,rt.h));return nt};i.updateMatrixWorld(!0);const Kt=new Map;i.traverse(R=>{if(!R.isMesh||!R.geometry||R.userData.dynamic)return;const ut=R.material;if(!ut||Array.isArray(ut)||ut.transparent||ut.uniforms||ut.map||!R.geometry.getAttribute("uv")||!R.geometry.getAttribute("normal"))return;Kt.has(ut.uuid)||Kt.set(ut.uuid,{mat:ut,geos:[],meshes:[]});const nt=Kt.get(ut.uuid),rt=R.geometry.clone();rt.applyMatrix4(R.matrixWorld),nt.geos.push(rt),nt.meshes.push(R)});let Ct=0,Dt=0;Kt.forEach(({mat:R,geos:ut,meshes:nt})=>{if(ut.length<2){ut.forEach(Tt=>Tt.dispose());return}const rt=Oc(ut,!1);if(!rt){ut.forEach(Tt=>Tt.dispose());return}ut.forEach(Tt=>Tt.dispose());const ht=new g(rt,R);ht.castShadow=!0,ht.receiveShadow=!0,ht.name="merged-static",i.add(ht),nt.forEach(Tt=>{Tt.parent&&Tt.parent.remove(Tt)}),Ct+=nt.length,Dt+=nt.length-1}),i.userData.mergeReport={mergedMeshes:Ct,savedCalls:Dt};const Vt=R=>r.forEach(ut=>ut(R));return Ec===0&&qh(),{colliders:t,walkables:s,places:o,interiors:e,heightAt:se,update:Vt,ready:PM}}const Pm={skin:15779488,hair:7161134};function Un(i,t={}){return new Jt({color:i,roughness:.85,metalness:0,...t})}function UM(i=1){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,128);let n=i*9301+49297;const s=()=>(n=(n*9301+49297)%233280)/233280;for(let r=0;r<22;r++){const a=s()*128,c=3+s()*8,l=.74+s()*.18,d=e.createLinearGradient(a-c,0,a+c,0);d.addColorStop(0,"rgba(255,255,255,0)"),d.addColorStop(.5,`rgba(${Math.round(255*l)},${Math.round(252*l)},${Math.round(248*l)},0.6)`),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.fillRect(a-c,0,c*2,128)}for(let r=0;r<2200;r++){const a=.04+s()*.07;e.fillStyle=s()>.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a*.85})`,e.fillRect(s()*128,s()*128,1,1)}const o=new tn(t);return o.wrapS=o.wrapT=Ve,o.repeat.set(2.2,2.2),o.anisotropy=4,o}function rs(i,t,e,n,s){const o=new $t;return o.name=t,o.position.set(e,n,s),i.add(o),o}function An(i,t,e,n=0,s=0,o=0){const r=new g(t,e);return r.position.set(s,n,o),i.add(r),r}function P1(i={}){const{height:t=1,skin:e=Pm.skin,hair:n=Pm.hair,top:s=15312814,lower:o=15312814,shoe:r=8014386,bag:a=null,girl:c=!0,hairLength:l=.13}=i,d=new $t,h=new $t;h.name="body",d.add(h);const u=Un(e,{roughness:.72}),f=Un(n,{roughness:.9}),v=UM(3),w=Un(s,{roughness:.92,map:v}),p=Un(o,{roughness:.92,map:v}),m=Un(r,{roughness:.6}),M=Un(new oe(s).multiplyScalar(.82).getHex(),{roughness:.9,map:v}),S=Un(new oe(o).multiplyScalar(.84).getHex(),{roughness:.9,map:v}),T=rs(h,"hips",0,.62,0),N=rs(T,"torso",0,0,0),D=new g(new it(.08,.076,.12,16),w);D.position.y=.06,N.add(D);const P=new g(new it(.104,.08,.19,16),w);P.position.y=.195,P.scale.set(1,1,.7),N.add(P);for(const pt of[1,-1]){const at=new g(new Wt(.03,12,10),w);at.position.set(.088*pt,.262,0),at.scale.set(1.1,.75,.85),N.add(at)}const z=new g(new it(.04,.055,.045,14),w);z.position.y=.286,N.add(z);const V=new g(new Pn(.041,.007,6,16),M);V.position.y=.306,V.rotation.x=Math.PI/2,N.add(V);const _=new g(new O(.012,.1,.008),M);_.position.set(0,.225,.07),N.add(_);const x=Un(3090982,{roughness:.4});for(let pt=0;pt<3;pt++){const at=new g(new Wt(.0055,10,8),x);at.position.set(0,.19+pt*.033,.075),at.scale.set(1,1,.55),N.add(at)}const U=new g(new it(.085,.082,.026,16),M);if(U.position.y=.004,N.add(U),c){const pt=new it(.084,.168,.27,40,6,!0),at=pt.attributes.position;for(let Bt=0;Bt<at.count;Bt++){const ue=at.getX(Bt),q=at.getY(Bt),Rt=at.getZ(Bt),Z=Math.atan2(Rt,ue),st=(.135-q)/.27,_t=1+.045*Math.sin(Z*11)*st+.02*Math.sin(Z*23)*st;at.setX(Bt,ue*_t),at.setZ(Bt,Rt*_t),at.setY(Bt,q-.012*st*st)}pt.computeVertexNormals();const St=new g(pt,p);St.position.y=-.115,St.material.side=ze,T.add(St);const yt=new g(new it(.099,.096,.04,28),S);yt.position.y=.014,T.add(yt);const qt=new g(new Pn(.169,.006,6,28),S);qt.rotation.x=Math.PI/2,qt.position.y=-.252,T.add(qt)}else{const pt=new g(new it(.079,.098,.17,14),p);pt.position.y=-.072,T.add(pt)}const I=rs(N,"neck",0,.3,0);An(I,new it(.026,.03,.055,10),u,.018);const B=rs(I,"head",0,.055,0),Y=.075,G=Y*.9;An(B,new Wt(Y,22,18),u,G).scale.set(.9,1.06,.94);const K=Math.PI/2,mt=1.5,Et=new g(new Wt(Y*1.045,30,20,0,Math.PI*2,0,Math.PI*.3),f);Et.position.y=G+.001,Et.scale.set(.94,1.06,.97),B.add(Et);const bt=new g(new Wt(Y*1.045,30,20,K+mt/2,Math.PI*2-mt,Math.PI*.26,Math.PI*.2),f);bt.position.y=G+.001,bt.scale.set(.94,1.06,.97),B.add(bt);const jt=new g(new Wt(Y*1.045,30,20,K+mt/2,Math.PI*2-mt,Math.PI*.4,Math.PI*.46),f);jt.position.y=G,jt.scale.set(.94,1.06,.97),B.add(jt);const ie=new g(new Wt(Y*.86,26,16),f);ie.position.set(0,G+.029,.02),ie.scale.set(1.06,.4,1),ie.rotation.x=-.22,B.add(ie);for(const pt of[1,-1]){const at=new g(new Wt(.016,8,6),u);at.position.set(.07*pt,G-.004,-.004),at.scale.set(.5,1,.8),B.add(at)}if(c){const pt=Math.PI*(.72+l*2.2),at=new g(new Wt(Y*.99,30,24,K+mt/2,Math.PI*2-mt,0,pt),f);at.position.set(0,G-.004,-.01),at.scale.set(1,1.42,1.03),at.material.side=ze,B.add(at)}const ot=(pt,at)=>{const St=pt/.0675,yt=(at-G)/.0795;return .0705*Math.sqrt(Math.max(.02,1-St*St-yt*yt))},xt=Un(16183783,{roughness:.26}),Pt=Un(4861724,{roughness:.22}),Ut=Un(1707784,{roughness:.18}),se=Un(16776696,{roughness:.08}),Kt=Un(2824720,{roughness:.5}),Ct=Un(new oe(e).multiplyScalar(.9).getHex(),{roughness:.6}),Dt=Un(new oe(e).multiplyScalar(.46).getHex(),{roughness:.65}),Vt=Un(new oe(e).multiplyScalar(.84).getHex(),{roughness:.8}),R=G+.009,ut=.027;for(const pt of[1,-1]){const at=ut*pt,St=ot(ut,R)-.0075;An(B,new Wt(.0185,14,10),Vt,R+.001,at,St-.006).scale.set(1.05,.86,.5),An(B,new Wt(.0155,16,12),xt,R,at,St).scale.set(1,.86,.56),An(B,new Wt(.009,14,12),Pt,R-4e-4,at,St+.0145).scale.set(1,1,.35),An(B,new Wt(.005,12,10),Ut,R-4e-4,at,St+.017).scale.set(1,1,.3),An(B,new Wt(.0022,8,8),se,R+.004,at-.003,St+.0182).scale.set(1,1,.6);const Rt=An(B,new Wt(.0136,16,12,0,Math.PI*2,0,Math.PI*.46),u,R+.0016,at,St+.0012);Rt.scale.set(1.08,.92,.74),Rt.rotation.x=-.44,An(B,new Wt(.0135,12,10),Vt,R+.0135,at,St+.002).scale.set(1.15,.34,.42);const st=An(B,new Pn(.0138,.0019,5,14,Math.PI*.95),Kt,R+.0092,at,St+.0062);st.rotation.z=Math.PI*.04;const _t=An(B,new Pn(.0114,.0024,5,12,Math.PI*.62),Kt,R+.0182,at,St+.0015);_t.scale.set(1.25,1,.55),_t.rotation.z=Math.PI*.19}const nt=ot(0,G+.002);An(B,new di(.0055,.02,3,8),u,G-.004,0,nt-.001).scale.set(.9,1,.8),An(B,new Wt(.0066,14,12),u,G-.0155,0,nt+.0025).scale.set(1.3,.52,.85),An(B,new Wt(.0072,10,8),Vt,G-.0225,0,nt+.001).scale.set(1.15,.4,.6);const It=G-.0335,C=ot(0,It)-.001;An(B,new Wt(.0105,14,12),Ct,It+.0022,0,C+.001).scale.set(1.36,.21,.28),An(B,new Wt(.0105,14,12),Ct,It-.0026,0,C+.0015).scale.set(1.24,.26,.3),An(B,new O(.03,.0034,.005),Dt,It,0,C+.0026);for(const pt of[1,-1])An(B,new Wt(.0037,8,8),Dt,It+.0016,.0148*pt,C+.0015).scale.set(1,.7,.6);function ct(pt){const at=pt==="L"?1:-1,St=rs(N,`shoulder${pt}`,.086*at,.252,0);St.rotation.z=.13*at;const yt=new g(new Wt(.032,16,12),w);yt.position.set(0,.004,0),yt.scale.set(1.15,.95,1.05),St.add(yt);const qt=new g(new di(.028,.085,3,10),w);qt.position.y=-.062,St.add(qt);const Bt=new g(new it(.0315,.0305,.028,14),M);Bt.position.y=-.114,St.add(Bt);const ue=rs(St,`elbow${pt}`,0,-.126,0);ue.rotation.x=.16;const q=new g(new di(.0235,.105,3,10),u);q.position.y=-.078,ue.add(q);const Rt=new $t;Rt.name=`hand${pt}`,Rt.position.y=-.152;const Z=new g(new di(.0195,.03,3,10),u);Z.position.y=-.014,Z.scale.set(1.05,1,.66),Rt.add(Z);for(let _t=0;_t<4;_t++){const tt=new g(new di(.0062,.032,2,6),u);tt.position.set(-.0125+_t*.0086,-.05,.001),tt.rotation.z=(_t-1.5)*.06,tt.rotation.x=.1,Rt.add(tt)}const st=new g(new di(.0072,.024,2,6),u);return st.position.set(.02,-.026,.007),st.rotation.z=-.95,Rt.add(st),ue.add(Rt),{shoulder:St,elbow:ue}}ct("L"),ct("R");function wt(pt){const at=pt==="L"?1:-1,St=rs(T,`hip${pt}`,.046*at,-.02,0),yt=new g(new di(.04,.2,3,9),c?u:p);if(yt.position.y=-.12,St.add(yt),!c){const Rt=new g(new it(.038,.036,.02,12),S);Rt.position.y=-.255,St.add(Rt)}const qt=rs(St,`knee${pt}`,0,-.28,0),Bt=new g(new di(.032,.2,3,9),u);Bt.position.y=-.11,qt.add(Bt);const ue=rs(qt,`ankle${pt}`,0,-.28,0),q=new g(new O(.07,.045,.125),m);return q.position.set(0,-.014,.028),ue.add(q),{hip:St,knee:qt,ankle:ue}}if(wt("L"),wt("R"),a){const pt=Un(a,{roughness:.7}),at=new O(.036,.36,.018),St=new g(at,pt);St.position.set(.046,.148,.061),St.rotation.z=-.6,St.rotation.x=.04,N.add(St);const yt=new g(at,pt);yt.position.set(.046,.148,-.061),yt.rotation.z=.6,yt.rotation.x=-.04,N.add(yt);const qt=new g(new O(.036,.022,.15),pt);qt.position.set(-.057,.297,0),qt.rotation.z=.06,N.add(qt);const Bt=new g(new O(.15,.13,.07),pt);Bt.position.set(.155,-.055,-.015),Bt.rotation.z=-.08,T.add(Bt);const ue=new g(new O(.155,.045,.075),pt);ue.position.set(.155,.008,-.015),ue.rotation.z=-.08,T.add(ue)}const dt=new g(new Ni(.34,18),new be({color:2825018,transparent:!0,opacity:.22,depthWrite:!1}));dt.rotation.x=-Math.PI/2,dt.position.y=.015,d.add(dt),d.scale.setScalar(t);const kt=new uM(h),Lt=NM(),lt={idle:kt.clipAction(Lt.idle),walk:kt.clipAction(Lt.walk),run:kt.clipAction(Lt.run)};lt.idle.play();let pe="idle";function At(pt,at=.18){if(pe===pt)return;const St=lt[pt];if(!St)return;const yt=lt[pe];St.reset(),St.setEffectiveWeight(1),St.play(),yt&&yt.crossFadeTo(St,at,!1),pe=pt}return{root:d,mixer:kt,actions:lt,play:At,get current(){return pe},shadow:dt}}function Ue(i,t,e,n){const s=[];return n.forEach(o=>s.push(o)),new va(`${i}.${t}`,e,s)}function NM(){const i=[0,.25,.5,.75,1],t=[0,.125,.25,.375,.5,.625,.75,.875,1],e=M=>M.slice(4,8).concat(M.slice(0,5)),n=[.6,.44,.18,-.16,-.44,-.2,.08,.42,.6],s=e(n),o=[.1,.16,.12,.26,.52,.95,.72,.22,.1],r=e(o),a=[-.16,.02,.06,.2,.38,-.1,-.22,-.16,-.16],c=e(a),l=[-.34,-.2,-.02,.18,.34,.2,.02,-.18,-.34],d=e(l),h=[-.3,-.24,-.2,-.26,-.34,-.4,-.42,-.36,-.3],u=e(h),f=[.598,.614,.606,.594,.598,.614,.606,.594,.598],v=[.03,.012,0,-.012,-.03,-.012,0,.012,.03],w=new fa("walk",.95,[Ue("hipL","rotation[x]",t,n),Ue("hipR","rotation[x]",t,s),Ue("kneeL","rotation[x]",t,o),Ue("kneeR","rotation[x]",t,r),Ue("ankleL","rotation[x]",t,a),Ue("ankleR","rotation[x]",t,c),Ue("shoulderL","rotation[x]",t,l),Ue("shoulderR","rotation[x]",t,d),Ue("elbowL","rotation[x]",t,h),Ue("elbowR","rotation[x]",t,u),Ue("hips","position[y]",t,f),Ue("hips","rotation[z]",t,v),Ue("torso","rotation[y]",t,[.07,.035,0,-.035,-.07,-.035,0,.035,.07]),Ue("torso","rotation[x]",t,[.03,.03,.03,.03,.03,.03,.03,.03,.03]),Ue("head","rotation[y]",t,[-.04,-.02,0,.02,.04,.02,0,-.02,-.04])]),p=new fa("run",.62,[Ue("hipL","rotation[x]",i,[.85,0,-.85,0,.85]),Ue("hipR","rotation[x]",i,[-.85,0,.85,0,-.85]),Ue("kneeL","rotation[x]",i,[.2,.15,.7,1.5,.2]),Ue("kneeR","rotation[x]",i,[.7,1.5,.2,.15,.7]),Ue("shoulderL","rotation[x]",i,[-.8,0,.8,0,-.8]),Ue("shoulderR","rotation[x]",i,[.8,0,-.8,0,.8]),Ue("elbowL","rotation[x]",i,[-1.2,-1,-1.2,-1.4,-1.2]),Ue("elbowR","rotation[x]",i,[-1.2,-1.4,-1.2,-1,-1.2]),Ue("hips","position[y]",i,[.6,.65,.6,.65,.6]),Ue("torso","rotation[x]",i,[.16,.16,.16,.16,.16]),Ue("torso","rotation[z]",i,[.07,0,-.07,0,.07]),Ue("head","rotation[x]",i,[-.1,-.1,-.1,-.1,-.1])]),m=new fa("idle",3.6,[Ue("torso","rotation[x]",[0,1.8,3.6],[.02,.05,.02]),Ue("head","rotation[y]",[0,1.2,2.4,3.6],[.05,-.08,.06,.05]),Ue("shoulderL","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),Ue("shoulderR","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),Ue("hips","position[y]",[0,1.8,3.6],[.6,.606,.6])]);return{walk:w,run:p,idle:m}}function Tr(i,{D:t,doorW:e,H:n,floorColor:s=10259056}){const o=t/2,r=3.2,a=e+2.2,c=Math.min(n,6),l=new Jt({color:11969670,roughness:.95}),d=new Jt({color:9075296,roughness:.95});[-1,1].forEach(P=>{const z=new g(new O(.34,c,.42),d);z.position.set(P*(e/2+.17),c/2,o),i.add(z)});const h=new g(new O(e+.68,.34,.42),d);h.position.set(0,c-.17,o),i.add(h);const u=new Jt({color:13812644,roughness:.9});[-1,1].forEach(P=>{const z=new g(new O(.26,c+.3,.16),u);z.position.set(P*(e/2+.55),(c+.3)/2,o+.26),i.add(z)});const f=new g(new O(e+1.36,.3,.16),u);f.position.set(0,c+.15,o+.26),i.add(f);const v=new g(new O(a,.2,r+.4),new Jt({color:s,roughness:1}));v.position.set(0,-.1,o+r/2),i.add(v);const w=new g(new O(e+.3,.06,.24),d);w.position.set(0,.03,o+.1),i.add(w),[-1,1].forEach(P=>{const z=new g(new O(.3,c,r),l);z.position.set(P*(a/2),c/2,o+r/2),i.add(z)});const p=new g(new O(a,c,.3),l);p.position.set(0,c/2,o+r),i.add(p);const m=new g(new O(a,.25,r),d);m.position.set(0,c,o+r/2),i.add(m);const M=Math.min(a-1.2,3),S=new g(new Ae(M,2.4),new be({color:16773327}));S.position.set(0,c*.5,o+r-.13),i.add(S);const T=new g(new O(.07,2.4,.05),d);T.position.set(0,c*.5,o+r-.12),i.add(T);const N=new g(new O(M+.3,.12,.24),d);N.position.set(0,c*.5-1.26,o+r-.2),i.add(N);const D=new Je(16768168,1.2,11,1.6);D.position.set(0,c*.7,o+r*.55),i.add(D)}const Zn=18,_n=17,vn=6;function Me(i,t={}){return new Jt({color:i,roughness:.9,metalness:.02,...t})}let Us=null;function FM(){if(Us)return Us;const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#9c8a70",t.fillRect(0,0,512,512);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*64,o=n*128+s-64,r=e*128,a=168+(e*5+n*11)%4*10;t.fillStyle=`rgb(${a},${a-16},${a-46})`,t.fillRect(o+3,r+3,122,122),t.fillStyle="rgba(120,100,74,0.35)",t.fillRect(o,r,128,3),t.fillRect(o,r,3,128)}return Us=new tn(i),Us.colorSpace=we,Us.wrapS=Us.wrapT=Ve,Us.repeat.set(3,3),Us}function uc(i,t,e){const n=new $t;n.position.set(i,0,t);const s=new g(new O(1.1,1,1.1),Me(14998472));s.position.y=.5,n.add(s);const o=new g(new O(1.2,.06,1.2),Me(13352870));o.position.y=1.03,n.add(o);const r=new g(new O(1.04,1,1.04),new Jt({color:14675698,transparent:!0,opacity:.16,roughness:.1,metalness:.1,depthWrite:!1}));r.position.y=1.56,n.add(r);const a=new g(new O(1.08,.05,1.08),Me(9075298));if(a.position.y=2.07,n.add(a),e){const c=new g(new O(.62,.02,.62),Me(3880236));c.position.y=1.07,n.add(c),e.position.y=1.09,e.scale.setScalar(1.9),n.add(e)}return n}function OM(){const i=new $t,t=new g(new it(.14,.1,.34,12),Me(11822394));t.position.y=.17,i.add(t);const e=new g(new it(.07,.12,.12,12),Me(11033138));return e.position.y=.38,i.add(e),i}function BM(){const i=new $t,t=new g(new it(.11,.15,.36,8),Me(3095108));t.position.y=.18,i.add(t);const e=new g(new Wt(.1,10,8),Me(3819088));return e.position.y=.42,i.add(e),i}function zM(){const i=new $t,t=new g(new Wt(.16,12,10),Me(3112298));return t.scale.set(1,.6,1.3),t.position.y=.12,i.add(t),i}function kM(){const i=new $t,t=new g(new it(.2,.12,.14,14),Me(9071162));return t.position.y=.08,i.add(t),i}function Im(i,t,e,n){const s=new $t;s.position.set(i,0,t),s.rotation.y=n||0;const o=new g(new O(.9,1.1,.9),Me(14208438));o.position.y=.55,s.add(o);const r=new g(new it(.22,.3,1.1,10),Me(e));r.position.y=1.65,s.add(r);const a=new g(new Wt(.2,12,10),Me(e));return a.position.y=2.32,s.add(a),s}function HM(i){const t=new To;t.background=new oe(2760984),t.fog=new xs(2760984,34,70);const e={minX:-Zn/2+.6,maxX:Zn/2-.6,minZ:-_n/2+.6,maxZ:_n/2-.6},n=new g(new O(Zn,.2,_n),new Jt({map:FM(),roughness:.95}));n.position.y=-.1,t.add(n);const s=new g(new O(Zn,.24,_n),Me(7035464));s.position.y=vn,t.add(s);for(let Ct=-2;Ct<=2;Ct++){const Dt=new g(new O(Zn,.34,.4),Me(6048828));Dt.position.set(0,vn-.2,Ct*3.4),t.add(Dt)}for(let Ct=-2;Ct<=2;Ct++){const Dt=new g(new O(.4,.3,_n),Me(6048828));Dt.position.set(Ct*3.6,vn-.22,0),t.add(Dt)}const o=Me(12364428),r=Me(9402974),a=(Ct,Dt,Vt,R,ut,nt)=>{const rt=new g(new O(Ct,Dt,Vt),o);return rt.position.set(R,ut,nt),t.add(rt),rt};a(Zn,vn,.3,0,vn/2,-_n/2),a(.3,vn,_n,-Zn/2,vn/2,0),a(.3,vn,_n,Zn/2,vn/2,0);const c=3;[[-10.5/2,0],[(Zn/2+c/2)/2,0]].forEach(([Ct])=>{a(Zn/2-c/2,vn,.3,Ct,vn/2,_n/2)});const l=new g(new O(c,vn-2.9,.3),o);l.position.set(0,vn-(vn-2.9)/2,_n/2),t.add(l),Tr(t,{D:_n,doorW:3,H:vn}),[[-Zn/2+.2,0],[Zn/2-.2,0]].forEach(([Ct])=>{const Dt=new g(new O(.12,.5,_n),r);Dt.position.set(Ct,.25,0),t.add(Dt)});const d=new g(new O(Zn,.5,.12),r);d.position.set(0,.25,-_n/2+.2),t.add(d);const h=new g(new O(Zn/2-c/2,.5,.12),r);h.position.set(-10.5/2,.25,_n/2-.2),t.add(h);const u=h.clone();u.position.x=(Zn/2+c/2)/2,t.add(u);const f=3.4,v=f*(1200/960),w=.85+v/2;if(i.interior){const Ct=new xa().load("/emy-world-3d/"+i.interior);Ct.colorSpace=we;const Dt=new g(new Ae(f,v),new be({map:Ct,toneMapped:!1}));Dt.position.set(0,w,-_n/2+.19),t.add(Dt);const Vt=Me(3811868,{roughness:.6});[[0,v/2+.09,f+.36,.18],[0,-v/2-.09,f+.36,.18]].forEach(([ut,nt,rt,ht])=>{const Tt=new g(new O(rt,ht,.14),Vt);Tt.position.set(ut,w+nt,-_n/2+.22),t.add(Tt)}),[[-f/2-.09,0],[f/2+.09,0]].forEach(([ut])=>{const nt=new g(new O(.18,v+.36,.14),Vt);nt.position.set(ut,w,-_n/2+.22),t.add(nt)});const R=new g(new O(.7,.34,.05),Me(2761504));R.position.set(f/2+.9,1.9,-_n/2+.18),t.add(R)}t.add(uc(-6.4,-4.6,OM())),t.add(uc(-6.4,-1.2,BM())),t.add(uc(6.4,-4.6,zM())),t.add(uc(6.4,-1.2,kM())),t.add(Im(-5.2,3.4,4871520,.5)),t.add(Im(5.2,3.4,5917244,-.5));const p=new $t;p.position.set(0,0,1.6);const m=Me(7166526),M=Me(9270344),S=Me(13214812,{metalness:.45,roughness:.45}),T=new g(new O(1.4,.35,3),m);T.position.y=.18,p.add(T);const N=new g(new O(1.15,.85,2.7),M);N.position.y=.78,p.add(N);const D=new g(new O(1.24,.12,2.8),m);D.position.y=1.27,p.add(D);const P=new g(new O(1.06,.14,2.5),M);P.position.y=1.39,p.add(P),[[-.52,-1.3],[.52,-1.3],[-.52,1.3],[.52,1.3]].forEach(([Ct,Dt])=>{const Vt=new g(new O(.1,.9,.1),S);Vt.position.set(Ct,.8,Dt),p.add(Vt)}),[.42,1.08].forEach(Ct=>{const Dt=new g(new O(1.19,.05,2.74),S);Dt.position.set(0,Ct,0),p.add(Dt)});const z=new g(new O(.86,.62,.06),S);z.position.set(0,1.1,-1.36),p.add(z),[-1,1].forEach(Ct=>{const Dt=new g(new O(.07,.03,.03),Me(1776152));Dt.position.set(Ct*.08,1.16,-1.41),p.add(Dt);const Vt=new g(new O(.09,.02,.03),Me(2375790));Vt.position.set(Ct*.08,1.2,-1.41),p.add(Vt)});const V=new g(new O(.045,.1,.04),m);V.position.set(0,1.1,-1.41),p.add(V),t.add(p);const _=new $t;_.position.set(0,0,-5.8);const x=new g(new it(.55,.65,1.1,12),Me(14208438));x.position.y=.55,_.add(x),_.scale.setScalar(1.4);const U=Me(14263610,{metalness:.75,roughness:.3,emissive:4862472,emissiveIntensity:.4}),I=Me(11041826,{metalness:.7,roughness:.4}),B=Me(2375790,{metalness:.25,roughness:.65}),Y=new g(new it(.06,.08,.34,8),I);Y.position.set(0,1.24,0),_.add(Y);const G=new g(new O(.46,.54,.1),U);G.position.set(0,1.62,0),_.add(G);const et=new g(new O(.54,.26,.16),B);et.position.set(0,1.94,-.02),_.add(et);for(let Ct=0;Ct<4;Ct++){const Dt=new g(new O(.055,.26,.02),I);Dt.position.set(-.19+Ct*.125,1.94,.07),_.add(Dt)}[-1,1].forEach(Ct=>{const Dt=new g(new O(.11,.06,.04),Me(1776152));Dt.position.set(Ct*.1,1.69,.06),_.add(Dt);const Vt=new g(new O(.13,.03,.04),B);Vt.position.set(Ct*.1,1.75,.06),_.add(Vt)});const K=new g(new O(.07,.14,.07),I);K.position.set(0,1.6,.07),_.add(K);const mt=new g(new O(.13,.03,.04),Me(7031326));mt.position.set(0,1.49,.06),_.add(mt);const Et=new g(new O(.1,.16,.07),B);Et.position.set(0,1.38,.05),_.add(Et),t.add(_);const bt=Me(3813416,{metalness:.5,roughness:.5}),jt=Me(8003368);for(let Ct=0;Ct<5;Ct++){const Dt=new g(new it(.05,.06,.95,8),bt);Dt.position.set(-3.2+Ct*1.6,.47,-4.3),t.add(Dt);const Vt=new g(new Wt(.08,8,6),Me(13214812,{metalness:.6,roughness:.4}));if(Vt.position.set(-3.2+Ct*1.6,.98,-4.3),t.add(Vt),Ct<4){const R=new g(new it(.03,.03,1.6,6),jt);R.rotation.z=Math.PI/2,R.position.set(-3.2+Ct*1.6+.8,.86,-4.3),t.add(R)}}[-1,1].forEach(Ct=>{const Dt=new $t;Dt.position.set(Ct*7.4,0,5.6);const Vt=new g(new O(.6,.14,2.4),Me(7031344));Vt.position.y=.46,Dt.add(Vt),[-.9,.9].forEach(R=>{const ut=new g(new O(.5,.44,.16),Me(4862752));ut.position.set(0,.22,R),Dt.add(ut)}),t.add(Dt)});const ie=new Ao(16771532,6969930,1.15);t.add(ie),[-5.2,0,5.2].forEach(Ct=>{const Dt=new Je(16769720,26,20,2);Dt.position.set(0,vn-.9,Ct),t.add(Dt);const Vt=new g(new it(.42,.3,.16,12),Me(3813416));Vt.position.set(0,vn-.62,Ct),t.add(Vt);const R=new g(new Wt(.16,10,8),Me(16773328,{emissive:16767392,emissiveIntensity:1.8}));R.position.set(0,vn-.78,Ct),t.add(R)});const ot=new wh(16770752,40,12,.62,.7,1.6);ot.position.set(0,vn-.7,-4.6),ot.target.position.set(0,w,-_n/2),t.add(ot),t.add(ot.target);const xt=new wh(16768160,34,10,.5,.75,1.6);xt.position.set(0,vn-.8,-3.6),xt.target.position.set(0,1.5,-5.8),t.add(xt),t.add(xt.target);const Pt=new $t;Pt.position.set(0,0,-4);const Ut=new g(new Pn(1,.07,8,26),Me(16767370,{emissive:16767370,emissiveIntensity:.5}));Ut.rotation.x=-Math.PI/2,Ut.position.y=.05,Pt.add(Ut),t.add(Pt);let se=0;const Kt=Ct=>{se+=Ct,Ut.scale.setScalar(1+Math.sin(se*3)*.04),_.rotation.y=Math.sin(se*.6)*.18};return{scene:t,bounds:e,camDist:8.5,hotspot:{x:0,z:-4,r:2.4},door:{x:0,z:_n/2-1.2,r:1.6},update:Kt}}const Ti=18,hn=22,zn=8.4;function as(i,t={}){return new Jt({color:i,roughness:.92,metalness:.02,...t})}let Ns=null;function VM(){if(Ns)return Ns;const i=document.createElement("canvas");i.width=256,i.height=384;const t=i.getContext("2d");t.fillStyle="#5e1b24",t.fillRect(0,0,256,384),t.strokeStyle="#c9a45c",t.lineWidth=4,t.strokeRect(8,8,240,368);for(let e=0;e<5;e++)for(let n=0;n<2;n++){const s=22+n*110,o=20+e*72;t.strokeStyle="rgba(226,206,158,0.85)",t.lineWidth=3,t.beginPath(),t.moveTo(s,o+60),t.lineTo(s,o+18),t.quadraticCurveTo(s+44,o-14,s+88,o+18),t.lineTo(s+88,o+60),t.stroke(),t.fillStyle="rgba(160,44,58,0.55)",t.fillRect(s+4,o+20,80,38)}return Ns=new tn(i),Ns.colorSpace=we,Ns.wrapS=Ns.wrapT=Ve,Ns.repeat.set(2,3),Ns}function GM(i){const t=new To;t.background=new oe(2759958),t.fog=new xs(2759958,30,60),t.add(new $c(16773336,.85));const e=new Ao(16771528,6965812,.7);t.add(e);const n=new Ea(16769712,.55);n.position.set(4,9,6),t.add(n);const s=as(13351060),o=as(10259050),r=as(5913126),a=as(13214812,{metalness:.5,roughness:.45}),c=new g(new O(Ti,.2,hn),o);c.position.y=-.1,t.add(c);const l=new g(new Ae(Ti-4.6,hn-4),new Jt({map:VM(),roughness:1}));l.rotation.x=-Math.PI/2,l.position.y=.02,t.add(l);const d=(Y,G,et,K,mt,Et)=>{const bt=new g(new O(K,mt,Et),s);return bt.position.set(Y,G,et),t.add(bt),bt};d(0,zn/2,-hn/2,Ti,zn,.4),d(-Ti/2,zn/2,0,.4,zn,hn),d(Ti/2,zn/2,0,.4,zn,hn);const h=3.4;[-1,1].forEach(Y=>{d(Y*(Ti/2+h/2)/2,zn/2,hn/2,Ti/2-h/2,zn,.4)}),d(0,zn-.5,hn/2,h,1,.4),Tr(t,{D:hn,doorW:h,H:zn});const u=new g(new O(Ti,.3,hn),as(9271900));u.position.y=zn,t.add(u);for(let Y=-4;Y<=4;Y++){const G=new g(new O(Ti-.6,.34,.5),r);G.position.set(0,zn-.3,Y*2.4),t.add(G)}const f=[-7.6,-3.2,1.2,5.6],v=4.6;[-1,1].forEach(Y=>{const G=Y*6.4;f.forEach(et=>{const K=new g(new O(.8,v,.8),s);K.position.set(G,v/2,et),t.add(K);const mt=new g(new O(1.05,.22,1.05),o);mt.position.set(G,v+.11,et),t.add(mt)});for(let et=0;et<f.length-1;et++){const K=(f[et+1]-f[et])/2-.4,mt=new g(new Pn(K,.22,8,14,Math.PI),s);mt.position.set(G,v+.22,(f[et]+f[et+1])/2),mt.rotation.y=Math.PI/2,t.add(mt);const Et=new g(new O(.36,.5,K*2+.8),s);Et.position.set(G,v+K+.4,(f[et]+f[et+1])/2),t.add(Et)}});const w=new g(new O(2.2,3.6,.5),as(3099196));w.position.set(0,1.8,-hn/2+.3),t.add(w);const p=new g(new Ni(1.1,22,0,Math.PI),as(3099196));p.position.set(0,3.6,-hn/2+.52),t.add(p);const m=new g(new O(2.4,.18,.7),o);m.position.set(0,.09,-hn/2+.85),t.add(m);const M=new g(new O(.24,3.6,.3),a);M.position.set(-1.2,1.8,-hn/2+.5),t.add(M);const S=M.clone();S.position.x=1.2,t.add(S);const T=new g(new Pn(1.2,.13,8,16,Math.PI),a);T.position.set(0,3.6,-hn/2+.5),t.add(T);for(let Y=0;Y<3;Y++){const G=new g(new O(1.9,.26,.7),r);G.position.set(3.1,.13+Y*.26,-hn/2+1.2+Y*.7),t.add(G)}const N=new g(new O(1.9,1.5,1.4),r);N.position.set(3.1,.78+.75,-hn/2+3.4),t.add(N);const D=new Jt({color:16767392,emissive:16759134,emissiveIntensity:1.1,roughness:.6}),P=[];[-6,0,6].forEach(Y=>{const G=new g(new it(.03,.03,2.2,6),as(3025444));G.position.set(0,zn-1.1,Y),t.add(G);const et=new g(new Wt(.3,12,10),D);et.position.set(0,zn-2.5,Y),et.scale.set(1,1.25,1),t.add(et);const K=new g(new it(.16,.22,.18,8),as(9071162,{metalness:.6,roughness:.4}));K.position.set(0,zn-2.18,Y),t.add(K),P.push(et)});const z=new Je(16761466,1.6,30,1.5);z.position.set(0,zn-2.6,0),t.add(z);const V=new Je(16766880,1.1,22,1.6);V.position.set(0,3.2,-hn/2+2.2),t.add(V);const _=new $t;_.position.set(0,0,-hn/2+4.2);const x=new g(new Sr(1.5,1.85,28),new be({color:16767370,transparent:!0,opacity:.55,side:ze}));x.rotation.x=-Math.PI/2,x.position.y=.06,_.add(x),t.add(_);const U={minX:-Ti/2+.7,maxX:Ti/2-.7,minZ:-hn/2+.7,maxZ:hn/2-.7};let I=0;const B=Y=>{I+=Y,x.scale.setScalar(1+Math.sin(I*2.4)*.05),P.forEach((G,et)=>{G.material.emissiveIntensity=1+Math.sin(I*1.7+et)*.12})};return{scene:t,bounds:U,camDist:10,hotspot:{x:0,z:-hn/2+4.2,r:2.4},door:{x:0,z:hn/2-1.4,r:1.8},update:B}}const ei=15,ni=28,ii=10;function gi(i,t={}){return new Jt({color:i,roughness:.95,metalness:.02,...t})}let Fs=null;function WM(){if(Fs)return Fs;const i=document.createElement("canvas");i.width=512,i.height=512;const t=i.getContext("2d");t.fillStyle="#c9b48c",t.fillRect(0,0,512,512);const e=8,n=512/e;for(let s=0;s<e;s++){const o=s%2*64;for(let r=-1;r<5;r++){const a=r*128+o,c=196+(s*7+r*13)%4*12;t.fillStyle=`rgb(${c},${c-22},${c-62})`,t.fillRect(a+3,s*n+3,122,n-6),t.fillStyle="rgba(255,246,220,0.10)",t.fillRect(a+3,s*n+3,122,5)}t.fillStyle="rgba(120,98,66,0.35)",t.fillRect(0,s*n,512,3)}return Fs=new tn(i),Fs.colorSpace=we,Fs.wrapS=Fs.wrapT=Ve,Fs.repeat.set(3,2),Fs}function XM(i){const t=new To;t.background=new oe(1905934),t.fog=new xs(1905934,34,62),t.add(new $c(16769976,.8));const e=new Ao(16769200,4863520,.45);t.add(e);const n=new Jt({map:WM(),roughness:.95}),s=gi(11770478),o=gi(9271376),r=gi(4866104),a=new g(new O(ei,.2,ni),s);a.position.y=-.1,t.add(a);for(let _=0;_<7;_++){const x=new g(new O(ei,.02,.06),o);x.position.set(0,.01,-ni/2+2+_*4),t.add(x)}const c=(_,x,U,I,B,Y)=>{const G=new g(new O(I,B,Y),n);G.position.set(_,x,U),t.add(G)};c(0,ii/2,-ni/2,ei,ii,.6),c(-ei/2,ii/2,0,.6,ii,ni),c(ei/2,ii/2,0,.6,ii,ni);const l=3.2;[-1,1].forEach(_=>{c(_*(ei/2+l/2)/2,ii/2,ni/2,ei/2-l/2,ii,.6)}),c(0,ii-.6,ni/2,l,1.2,.6);for(let _=0;_<4;_++){const x=_*.5;[-1,1].forEach(U=>{const I=new g(new O(.7,.5,ni-.6),s);I.position.set(U*(ei/2-.35-x),ii-.25-_*.5,0),t.add(I);const B=new g(new O(.12,.1,ni-.6),o);B.position.set(U*(ei/2-.7-x),ii-.5-_*.5,0),t.add(B)})}const d=new g(new O(ei-4.4,.4,ni-.6),gi(14271642,{emissive:4864548,emissiveIntensity:.35}));d.position.set(0,ii-2.2,0),t.add(d);const h=new Je(16767400,1.1,28,1.4);h.position.set(0,ii-4.6,2),t.add(h);const u=new g(new Ni(2,26),new be({color:16771520,transparent:!0,opacity:.22,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(0,.02,-2.5),t.add(u);const f=new wh(16773328,2.2,26,.55,.6,1.2);f.position.set(0,ii-.4,-2.5),f.target.position.set(0,0,-2.5),t.add(f,f.target);const v=new Jt({color:16757847,emissive:16747562,emissiveIntensity:1.4,roughness:.6}),w=[];[-8,0,8].forEach(_=>{[-1,1].forEach(x=>{const U=new g(new it(.34,.2,.34,10),gi(7033394,{metalness:.4}));U.position.set(x*5.4,1.1,_),t.add(U);const I=new g(new it(.1,.14,1,8),gi(5915944));I.position.set(x*5.4,.5,_),t.add(I);const B=new g(new Hn(.2,.5,8),v.clone());B.position.set(x*5.4,1.5,_),t.add(B),w.push(B)})}),[-6.5,0,6.5].forEach(_=>{[-1,1].forEach(x=>{const U=new g(new it(.42,.48,5.4,10),s);U.position.set(x*4.4,2.7,_),t.add(U);const I=new g(new O(1.1,.3,1.1),o);I.position.set(x*4.4,.15,_),t.add(I)})}),[-5,5].forEach(_=>{const x=new Je(16764820,.9,20,1.5);x.position.set(0,3.2,_),t.add(x)}),[-1,1].forEach(_=>{[-6,2].forEach(x=>{const U=new g(new O(.12,2.4,4.2),gi(9333564));U.position.set(_*(ei/2-.36),3.2,x),t.add(U);for(let I=0;I<3;I++)for(let B=0;B<7;B++){const Y=new g(new O(.06,.16+(I+B)%3*.06,.3),gi(5125664));Y.position.set(_*(ei/2-.42),2.4+I*.62,x-1.6+B*.54),t.add(Y)}})});const p=new g(new O(6,.35,7),o);p.position.set(0,.17,-10.2),t.add(p);const m=new g(new O(6.2,.08,7.2),gi(13214812,{metalness:.4,roughness:.5}));m.position.set(0,.36,-10.2),t.add(m);const M=new g(new O(1.9,1.2,3.4),r);M.position.set(0,.9,-10.2),t.add(M);const S=new g(new O(2.02,.18,3.52),gi(3879724));S.position.set(0,1.5,-10.2),t.add(S);const T=new g(new O(1.96,.1,3.46),gi(7167820));T.position.set(0,1.42,-10.2),t.add(T),[-2,2].forEach(_=>{const x=new g(new it(.22,.3,.7,10),gi(14208436));x.position.set(_,.35+.35,-9.4),t.add(x)}),Tr(t,{D:ni,doorW:l,H:7});const N=new $t;N.position.set(0,0,-6.6);const D=new g(new Sr(1.5,1.85,28),new be({color:16767370,transparent:!0,opacity:.5,side:ze}));D.rotation.x=-Math.PI/2,D.position.y=.06,N.add(D),t.add(N);const P={minX:-ei/2+.9,maxX:ei/2-.9,minZ:-ni/2+.9,maxZ:ni/2-.9};let z=0;const V=_=>{z+=_,D.scale.setScalar(1+Math.sin(z*2.6)*.05),w.forEach((x,U)=>{x.scale.set(1,1+Math.sin(z*6+U)*.12,1),x.material.emissiveIntensity=1.2+Math.sin(z*7+U*2)*.25})};return{scene:t,bounds:P,camDist:10.5,hotspot:{x:0,z:-6.6,r:2.4},door:{x:0,z:ni/2-1.6,r:1.8},update:V}}const li=17,un=21,Ai=8.5;function Ri(i,t={}){return new Jt({color:i,roughness:.9,metalness:.02,...t})}function qM(i){const t=new To;t.background=new oe(2828838),t.fog=new xs(2828838,34,60),t.add(new $c(16774109,.85));const e=new Ao(16777215,6971472,.55);t.add(e);const n=new Ea(16772300,.6);n.position.set(-8,10,6),t.add(n);const s=Ri(14274488),o=Ri(8016434),r=Ri(6044706),a=Ri(10126436),c=new g(new O(li,.2,un),a);c.position.y=-.1,t.add(c);const l=(V,_,x,U,I,B)=>{const Y=new g(new O(U,I,B),s);Y.position.set(V,_,x),t.add(Y)};l(0,Ai/2,-un/2,li,Ai,.4),l(-li/2,Ai/2,0,.4,Ai,un),l(li/2,Ai/2,0,.4,Ai,un);const d=3.2;[-1,1].forEach(V=>{l(V*(li/2+d/2)/2,Ai/2,un/2,li/2-d/2,Ai,.4)}),l(0,Ai-.5,un/2,d,1,.4);const h=new g(new O(li,.3,un),Ri(14998731));h.position.y=Ai,t.add(h);const u=new be({color:16049864});for(let V=0;V<4;V++){const _=new g(new Ae(2.2,3.4),u);_.position.set(-li/2+.22,4.6,-6+V*4.4),_.rotation.y=Math.PI/2,t.add(_);const x=new g(new O(.06,3.4,.1),s);x.position.set(-li/2+.24,4.6,-6+V*4.4),t.add(x)}[-4,4].forEach(V=>{const _=new Je(16771524,.75,22,1.5);_.position.set(-2,6.4,V),t.add(_)});const f=new g(new O(li-2,.4,4.2),o);f.position.set(0,.2,-un/2+2.6),t.add(f);const v=new g(new O(7.4,2.6,.14),Ri(2240552));v.position.set(0,3,-un/2+.35),t.add(v);const w=new g(new O(7.9,3,.1),r);w.position.set(0,3,-un/2+.26),t.add(w);for(let V=0;V<5;V++){const _=new g(new O(1.2+V%3*1.1,.05,.02),Ri(15262934));_.position.set(-2.6+V*1.3,3.7-V*.42,-un/2+.44),t.add(_)}const p=new g(new O(7.6,.1,.3),r);p.position.set(0,1.66,-un/2+.42),t.add(p);const m=new g(new O(.8,1.1,.6),r);m.position.set(3.6,.4+.55,-un/2+2.4),t.add(m);const M=new g(new O(.9,.08,.7),o);M.position.set(3.6,.4+1.14,-un/2+2.4),M.rotation.x=-.2,t.add(M);const S=6;for(let V=0;V<S;V++){const _=-un/2+6.6+V*1.85,x=V*.36,U=new g(new O(li-2.4,x+.36,1.85),Ri(11575944));U.position.set(0,(x+.36)/2-.18,_),t.add(U);for(let I=-2;I<=2;I++){const B=I*3.1,Y=new g(new O(1.9,.09,.6),o);Y.position.set(B,x+.72,_-.45),t.add(Y);const G=new g(new O(1.9,.42,.06),o);G.position.set(B,x+.48,_-.73),t.add(G),[-.8,.8].forEach(Et=>{const bt=new g(new O(.08,.7,.5),r);bt.position.set(B+Et,x+.36,_-.45),t.add(bt)});const et=new g(new O(.5,.09,.46),Ri(4872810));et.position.set(B,x+.44,_+.16),t.add(et);const K=new g(new O(.5,.46,.07),Ri(4872810));K.position.set(B,x+.68,_+.37),t.add(K);const mt=new g(new O(.07,.4,.07),Ri(3819088));mt.position.set(B,x+.25,_+.16),t.add(mt)}}Tr(t,{D:un,doorW:d,H:Ai});const T=new $t;T.position.set(0,0,-un/2+5.4);const N=new g(new Sr(1.5,1.85,28),new be({color:16767370,transparent:!0,opacity:.5,side:ze}));N.rotation.x=-Math.PI/2,N.position.y=.06,T.add(N),t.add(T);const D={minX:-li/2+.8,maxX:li/2-.8,minZ:-un/2+.8,maxZ:un/2-.8};let P=0;const z=V=>{P+=V,N.scale.setScalar(1+Math.sin(P*2.5)*.05)};return{scene:t,bounds:D,camDist:10,hotspot:{x:0,z:-un/2+5.4,r:2.4},door:{x:0,z:un/2-1.5,r:1.8},update:z}}const xn=20,ln=26,cs=11,si=4.4;function Rn(i,t={}){return new Jt({color:i,roughness:.85,metalness:.03,...t})}let Os=null;function YM(){if(Os)return Os;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#cfc6b4",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=226+(e*5+n*9)%3*8;t.fillStyle=`rgb(${s},${s-6},${s-18})`,t.fillRect(n*64+2,e*64+2,60,60)}return Os=new tn(i),Os.colorSpace=we,Os.wrapS=Os.wrapT=Ve,Os.repeat.set(6,8),Os}function $M(i){const t=new To;t.background=new oe(3354668),t.fog=new xs(3354668,40,70),t.add(new $c(16774370,.95));const e=new Ao(16777215,9077362,.6);t.add(e);const n=new Jt({map:YM(),roughness:.7}),s=Rn(15130576),o=Rn(9080726,{metalness:.6,roughness:.35}),r=new Jt({color:12375770,transparent:!0,opacity:.24,roughness:.15,metalness:.2,depthWrite:!1}),a=new g(new O(xn,.2,ln),n);a.position.y=-.1,t.add(a);const c=(V,_,x,U,I,B,Y=s)=>{const G=new g(new O(U,I,B),Y);G.position.set(V,_,x),t.add(G)};c(0,cs/2,-ln/2,xn,cs,.4);const l=3.4;[-1,1].forEach(V=>{c(V*(xn/2+l/2)/2,cs/2,ln/2,xn/2-l/2,cs,.4)}),c(0,cs-.6,ln/2,l,1.2,.4);const d=new g(new O(xn-3.6,.1,ln-6),new be({color:16183520}));d.position.set(0,cs-.6,-1),t.add(d);for(let V=-3;V<=3;V++){const _=new g(new O(xn-3.4,.14,.12),o);_.position.set(0,cs-.65,V*3.2-1),t.add(_)}for(let V=-1;V<=1;V++){const _=new Je(16773332,.9,26,1.4);_.position.set(0,cs-2.4,V*7),t.add(_)}[-1,1].forEach(V=>{const _=new g(new O(6.2,.3,ln-2),Rn(14208956));_.position.set(V*(xn/2-3.1),si,0),t.add(_);for(let I=-ln/2+2;I<=ln/2-2;I+=2.2){const B=new g(new O(.08,1,.08),o);B.position.set(V*(xn/2-6.2),si+.65,I),t.add(B)}const x=new g(new O(.1,.1,ln-2),o);x.position.set(V*(xn/2-6.2),si+1.15,0),t.add(x);const U=new g(new O(.06,.06,ln-2),o);U.position.set(V*(xn/2-6.2),si+.65,0),t.add(U)});const h=[9059124,3103338,6969903,4155978,5914474],u=[];for(let V=-ln/2+3.6;V<=ln/2-3.6;V+=4.4)u.push(V);const f=3.6,v=2.2,w=[{y0:.15,y1:3.35,top:si},{y0:si+.15,y1:si+2.95,top:cs}],p=(V,_,x,U,I,B,Y=s)=>{const G=new g(new O(U,I,B),Y);G.position.set(V,_,x),t.add(G)};[-1,1].forEach(V=>{const _=V*(xn/2+.2);w.forEach((x,U)=>{let I=-ln/2;u.forEach(B=>{const Y=B-f/2;Y>I&&p(_,(x.y0+x.top)/2,(I+Y)/2,.4,x.top-x.y0,Y-I),p(_,(x.y1+x.top)/2,B,.4,x.top-x.y1,f),I=B+f/2}),I<ln/2&&p(_,(x.y0+x.top)/2,(I+ln/2)/2,.4,x.top-x.y0,ln/2-I),U===0&&p(_,.075,0,.4,.15,ln)}),u.forEach((x,U)=>{w.forEach(I=>{const B=V*(xn/2-.2),Y=V*(xn/2-v);p(Y,I.y0+1.6,x,.12,3.2,f,Rn(14208956)),[-1,1].forEach(bt=>{p(V*(xn/2-v/2),I.y0+1.6,x+bt*(f/2),v,3.2,.12,Rn(13616562))}),p(V*(xn/2-v/2),I.y0-.06,x,v,.12,f,Rn(12168857)),p(V*(xn/2-v/2),I.y0+3.2,x,v,.1,f,Rn(14208956));const G=new g(new O(v-.3,.08,.5),new be({color:16773324}));G.position.set(V*(xn/2-v/2),I.y0+3.1,x),t.add(G),[1,1.9].forEach(bt=>{p(Y-V*.35,I.y0+bt,x,.6,.07,f-.6,Rn(9076589))});for(let bt=-1;bt<=1;bt++){const jt=new g(new O(.35,.38,.45),Rn([11687498,4876938,11573850][bt+1]));jt.position.set(Y-V*.35,I.y0+1.26,x+bt*1.1),t.add(jt);const ie=new g(new O(.35,.3,.4),Rn([6982234,9067130,10517066][bt+1]));ie.position.set(Y-V*.35,I.y0+.62,x+bt*1.1),t.add(ie)}const et=new g(new O(.08,3,f-.2),r);et.position.set(B-V*.04,I.y0+1.55,x),t.add(et),[-.9,.9].forEach(bt=>{const jt=new g(new O(.1,3,.09),o);jt.position.set(B-V*.05,I.y0+1.55,x+bt),t.add(jt)});const K=new g(new O(.09,2.3,.9),Rn(3093560));K.position.set(B-V*.05,I.y0+1.15,x+1),t.add(K);const mt=new g(new O(.14,.62,f-.4),Rn(h[(U+(I.y0>1?2:0))%h.length]));mt.position.set(B-V*.08,I.y1+.42,x),t.add(mt);const Et=new g(new O(.18,.1,f),o);Et.position.set(B-V*.06,I.y1+.06,x),t.add(Et)})})});const m=new $t;m.position.set(-xn/2+5.6,0,-2);const M=8,S=new g(new O(2.2,.14,M),Rn(10133670,{metalness:.4}));S.position.set(0,si/2,M/2),S.rotation.x=-Math.atan2(si,M),m.add(S);for(let V=0;V<12;V++){const _=new g(new O(2,.12,.42),o),x=V/11;_.position.set(0,.2+x*si,.4+x*(M-.8)),m.add(_)}[-1,1].forEach(V=>{const _=new g(new O(.1,.12,M+.6),o);_.position.set(V*1.1,si/2+1,M/2),_.rotation.x=-Math.atan2(si,M),m.add(_);const x=new g(new O(.06,.85,M+.6),Rn(3815994));x.position.set(V*1.12,si/2+.55,M/2),x.rotation.x=-Math.atan2(si,M),m.add(x)}),t.add(m),[[-5.2,-6],[5.2,6],[-5.2,5],[5.2,-5]].forEach(([V,_])=>{const x=new g(new it(.85,.7,.7,12),Rn(11577490));x.position.set(V,.35,_),t.add(x);const U=new g(new it(.75,.75,.08,12),Rn(4141606));U.position.set(V,.72,_),t.add(U);const I=new g(new Wt(.72,10,8),Rn(4155962));I.position.set(V,1.15,_),I.scale.set(1,.85,1),t.add(I)}),[3,-3].forEach(V=>{const _=new g(new O(2.6,.14,.6),Rn(9071172));_.position.set(2.4,.45,V),t.add(_),[-1,1].forEach(x=>{const U=new g(new O(.12,.45,.5),o);U.position.set(2.4+x*1.1,.22,V),t.add(U)})}),Tr(t,{D:ln,doorW:l,H:7});const T=new $t;T.position.set(0,0,-ln/2+7);const N=new g(new Sr(1.5,1.85,28),new be({color:16767370,transparent:!0,opacity:.5,side:ze}));N.rotation.x=-Math.PI/2,N.position.y=.06,T.add(N),t.add(T);const D={minX:-xn/2+.9,maxX:xn/2-.9,minZ:-ln/2+.9,maxZ:ln/2-.9};let P=0;const z=V=>{P+=V,N.scale.setScalar(1+Math.sin(P*2.4)*.05)};return{scene:t,bounds:D,camDist:11,hotspot:{x:0,z:-ln/2+7,r:2.4},door:{x:0,z:ln/2-1.6,r:1.8},update:z}}const ZM={cinema:"auditorium",gem:"gallery",pyramids:"gallery",mosque:"room",uni:"room",dorm:"room",ashrafco:"room",villa:"room",cafe:"room",park:"midway",mall:"room",nile:"terrace",party:"hall"};function ge(i,t={}){return new Jt({color:i,roughness:.9,metalness:0,...t})}let Bs=null;function KM(){if(Bs)return Bs;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#8a7256",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*16,o=n*64+s-32,r=e*64,a=150+(e*7+n*13)%5*9;t.fillStyle=`rgb(${a+22},${a},${a-34})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(255,240,210,0.10)",t.fillRect(o+2,r+2,60,6)}return Bs=new tn(i),Bs.colorSpace=we,Bs.wrapS=Bs.wrapT=Ve,Bs.repeat.set(5,12),Bs}let zs=null;function JM(){if(zs)return zs;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#6b4a30",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=118+e*11%4*10;t.fillStyle=`rgb(${n+26},${n-6},${n-40})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(40,24,14,0.45)",t.fillRect(0,e*32,256,2),t.fillStyle="rgba(255,226,180,0.07)",t.fillRect(0,e*32+3,256,3)}return zs=new tn(i),zs.colorSpace=we,zs.wrapS=zs.wrapT=Ve,zs.repeat.set(4,14),zs}let ks=null;function jM(){if(ks)return ks;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#3d241c",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=70+e*13%4*7;t.fillStyle=`rgb(${n+18},${n-8},${n-20})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(24,10,8,0.5)",t.fillRect(0,e*32,256,2)}return ks=new tn(i),ks.colorSpace=we,ks.wrapS=ks.wrapT=Ve,ks.repeat.set(4,14),ks}let Hs=null;function QM(){if(Hs)return Hs;const i=document.createElement("canvas");i.width=128,i.height=512;const t=i.getContext("2d");t.fillStyle="#7d1a22",t.fillRect(0,0,128,512),t.fillStyle="#b98a3a",t.fillRect(0,0,8,512),t.fillRect(120,0,8,512),t.fillStyle="#c9a45c",t.fillRect(14,0,3,512),t.fillRect(111,0,3,512);for(let e=0;e<512;e+=64)t.fillStyle="rgba(190,140,70,0.55)",t.beginPath(),t.moveTo(64,e+14),t.lineTo(94,e+32),t.lineTo(64,e+50),t.lineTo(34,e+32),t.closePath(),t.fill(),t.fillStyle="rgba(120,20,28,0.9)",t.beginPath(),t.moveTo(64,e+24),t.lineTo(80,e+32),t.lineTo(64,e+40),t.lineTo(48,e+32),t.closePath(),t.fill();return Hs=new tn(i),Hs.colorSpace=we,Hs.wrapS=Hs.wrapT=Ve,Hs.repeat.set(1,6),Hs}function tS(i){if(i.id==="gem")return HM(i);if(i.id==="mosque")return GM();if(i.id==="pyramids")return XM();if(i.id==="uni")return qM();if(i.id==="mall")return $M();const t=new To;t.background=new oe(2365478),t.fog=new xs(2365478,26,48);const e=ZM[i.id]||"room",n=e==="midway",s=e==="terrace",o=e==="hall",r=n||s||o,a=11,c=r?26:13,l=r?7:6.5,d={minX:-a/2+.5,maxX:a/2-.5,minZ:-c/2+.5,maxZ:c/2-.5},h=new g(new O(a,.2,c),ge(5521978)),u=new g(new O(2.4,.04,c-1),ge(6235185));u.position.y=.02,h.position.y=-.1,t.add(h),(!r||o)&&(o&&(u.material=new Jt({map:QM(),roughness:1})),t.add(u));const f=ge(r?o?6965828:s?7297604:7033152:7033152);r||[[0,l/2,-c/2,a,l,.3],[-a/2,l/2,0,.3,l,c],[a/2,l/2,0,.3,l,c]].forEach(([I,B,Y,G,et,K])=>{const mt=new g(new O(G,et,K),f);mt.position.set(I,B,Y),t.add(mt)});const v=3;[[-7/2,c/2],[(a/2+v/2)/2,c/2]].forEach(([U,I])=>{const B=new g(new O(a/2-v/2,l,.3),f);B.position.set(U,l/2,I),t.add(B)});const w=new g(new O(v,.8,.3),f);w.position.set(0,l-.4,c/2),t.add(w),Tr(t,{D:c,doorW:v,H:l});const p=new g(new O(a,.2,c),ge(r?4140842:2365984));if(p.position.y=l,t.add(p),r){for(let U=0;U<5;U++){const I=new g(new O(a,.22,.3),ge(2760218));I.position.set(0,l-.16,-c/2+2.6+U*5.2),t.add(I)}[6,-2,-9].forEach(U=>{const I=new Je(16763274,7,14,2);I.position.set(0,l-.8,U),t.add(I)}),[-1,1].forEach(U=>{for(let I=0;I<9;I++){const B=new g(new Wt(.07,6,5),ge(16767392,{emissive:16757575,emissiveIntensity:1.6}));B.position.set(U*(a/2-1.9),l-.7,-c/2+2+I*2.8),t.add(B)}})}if(i.interior){const U=new xa().load("/emy-world-3d/"+i.interior);U.colorSpace=we;const I=960/1200,B=a/l;o?(U.repeat.set(1,l/a*I),U.offset.set(0,.22)):s?(U.repeat.set(1,l/a*I),U.offset.set(0,.3)):n?(U.repeat.set(1,l/a*I),U.offset.set(0,.47)):B>I?(U.repeat.set(I/B,1),U.offset.set((1-I/B)/2,0)):(U.repeat.set(1,B/I),U.offset.set(0,(1-B/I)/2));const Y=new g(new Ae(a-.3,l-.2),new be({map:U,toneMapped:!1}));Y.position.set(0,(l-.2)/2,-c/2+.19),t.add(Y)}const m=new g(new Ae(6,1.7),new be({map:C1(i.name),toneMapped:!1}));if(m.position.set(0,l-.9,c/2-.16),m.rotation.y=Math.PI,e==="auditorium"){if(!i.interior){const Et=new g(new Ae(11,5.4),new be({color:16773839}));Et.position.set(0,2.6,-c/2+.3),t.add(Et);const bt=new g(new O(11.8,6.2,.3),ge(1774112));bt.position.set(0,2.6,-c/2+.05),t.add(bt)}const U=ge(6039090),I=ge(6958138),B=ge(2756632),Y=5,G=4,et=new Set(["1-1-0","2-1-2","2-0-1","3-0-3","3-1-1"]),K=ge(2831696),mt=ge(9068357);for(let Et=0;Et<Y;Et++)for(const bt of[-1,1])for(let jt=0;jt<G;jt++){const ie=bt*(1.7+jt*.92),ot=-4.9+Et*1.5,xt=.06+Et*.13,Pt=new $t;Pt.position.set(ie,xt,ot),t.add(Pt);const Ut=new g(new O(.66,xt+.06,.7),B);Ut.position.y=-(xt+.06)/2+.02,Pt.add(Ut);const se=new g(new O(.64,.16,.6),U);se.position.set(0,.3,.02),Pt.add(se);const Kt=new g(new O(.64,.62,.13),I);Kt.position.set(0,.6,-.24),Kt.rotation.x=-.14,Pt.add(Kt);const Ct=new g(new O(.5,.16,.14),U);Ct.position.set(0,.92,-.28),Ct.rotation.x=-.14,Pt.add(Ct);for(const Dt of[-1,1]){const Vt=new g(new O(.09,.12,.58),B);Vt.position.set(Dt*.365,.44,0),Pt.add(Vt)}if(et.has(`${Et}-${bt>0?1:0}-${jt}`)){const Dt=new g(new di(.16,.22,3,10),K);Dt.position.set(0,.62,-.06),Dt.scale.set(1,1,.7),Pt.add(Dt);const Vt=new g(new Wt(.095,12,10),mt);Vt.position.set(0,.94,-.08),Pt.add(Vt);const R=new g(new Wt(.098,12,10,0,Math.PI*2,0,Math.PI*.6),ge(2759700));R.position.set(0,.95,-.09),Pt.add(R);for(const ut of[-1,1]){const nt=new g(new di(.075,.22,3,8),K);nt.position.set(ut*.1,.4,.2),nt.rotation.x=Math.PI*.42,Pt.add(nt)}}}}else if(r){h.material=new Jt({map:o?jM():s?JM():KM(),roughness:1});const U=ge(8217159);[{z0:c/2,z1:6,x:a/2},{z0:6,z1:-4,x:a/2-1.2},{z0:-4,z1:-c/2,x:a/2-2.2}].forEach(Y=>{[-1,1].forEach(G=>{const et=Y.z0-Y.z1,K=new g(new O(.4,l,et),U);if(K.position.set(G*Y.x,l/2,(Y.z0+Y.z1)/2),t.add(K),Y.x>a/2-2.5){const mt=new g(new O(.1,.5,et-.4),ge(o?9187130:s?3108730:12077119));mt.position.set(G*(Y.x-.24),2.9,(Y.z0+Y.z1)/2),t.add(mt)}})});const B=new g(new O(a,l,.4),U);if(B.position.set(0,l/2,-c/2-.1),t.add(B),n){const Y=new $t;Y.position.set(-3.1,0,7.5);const G=new g(new O(2.6,2.5,2.2),ge(15786696));G.position.y=1.25,Y.add(G);for(let jt=0;jt<5;jt++){const ie=new g(new O(.5,2.5,2.22),ge(jt%2?12077119:15786696));ie.position.set(-1.04+jt*.52,1.25,0),Y.add(ie)}const et=new g(new O(2.8,.14,2.4),ge(15258798));et.position.y=1.05,Y.add(et);const K=new g(new O(2.9,.12,1.1),ge(12077119));K.position.set(0,2.7,1.5),K.rotation.x=-.22,Y.add(K),t.add(Y);const mt=new $t;mt.position.set(3.2,0,5.5);const Et=new g(new O(1.8,.1,.5),ge(9071172));Et.position.y=.45,mt.add(Et);const bt=new g(new O(1.8,.45,.1),ge(9071172));bt.position.set(0,.75,-.2),mt.add(bt),[-.7,.7].forEach(jt=>{const ie=new g(new O(.12,.45,.42),ge(7032625));ie.position.set(jt,.22,0),mt.add(ie)}),t.add(mt)}(s||o)&&([-2.6,2.6].forEach((Y,G)=>{const et=new $t;et.position.set(Y,0,o?G?.4:3.8:G?4.6:8.4);const K=new g(new it(.72,.72,.08,20),ge(15127472));K.position.y=.74,et.add(K);const mt=new g(new it(.07,.09,.74,8),ge(4864556));mt.position.y=.37,et.add(mt);const Et=new g(new it(.34,.34,.06,12),ge(3812900));Et.position.y=.03,et.add(Et),[-1,1].forEach(bt=>{const jt=new g(new O(.5,.06,.5),ge(9071172));jt.position.set(bt*.95,.46,0),et.add(jt);const ie=new g(new O(.06,.5,.5),ge(9071172));ie.position.set(bt*1.18,.72,0),et.add(ie);const ot=new g(new O(.44,.44,.06),ge(7032625));ot.position.set(bt*.95,.22,0),et.add(ot)}),t.add(et)}),[-1,1].forEach(Y=>{const G=new g(new it(.42,.32,.7,10),ge(11037002));G.position.set(Y*(a/2-1.6),.35,2.2),t.add(G);const et=new g(new Wt(.55,10,8),ge(4156218));et.position.set(Y*(a/2-1.6),1.05,2.2),t.add(et)})),[8,1,-6].forEach(Y=>{[-1,1].forEach(G=>{const et=new g(new it(.07,.09,3.2,8),ge(3813414));et.position.set(G*(a/2-.9),1.6,Y),t.add(et);const K=new g(new Wt(.16,10,8),ge(16767392,{emissive:16757575,emissiveIntensity:1.4}));K.position.set(G*(a/2-.9),3.3,Y),t.add(K);const mt=new Je(16760954,5,11,2);mt.position.set(G*(a/2-.9),3.2,Y),t.add(mt)})})}else if(e==="gallery"){for(let U=0;U<4;U++){const I=new g(new O(1.6,1.1,1.6),ge(15128248));I.position.set(-3.9+U*2.6,.55,-4.6),t.add(I);const B=new g(new O(1.2,1.2,1.2),ge(10475240,{transparent:!0,opacity:.35,roughness:.1}));B.position.set(-3.9+U*2.6,1.8,-4.6),t.add(B);const Y=new g(new Xc(.32,0),ge(16767370,{emissive:6967840}));Y.position.set(-3.9+U*2.6,1.8,-4.6),t.add(Y)}[-1,1].forEach(U=>{const I=new g(new it(.5,.55,l,10),ge(15128248));I.position.set(U*(a/2-.8),l/2,2),t.add(I)})}else{const U=new g(new it(1.4,1.4,.15,16),ge(15128248));U.position.set(0,.9,-4.5),t.add(U);const I=new g(new it(.16,.16,.9,8),ge(7034176));I.position.set(0,.45,-4.5),t.add(I);const B=new g(new O(5,2.4,.5),ge(9136970));B.position.set(-5,1.2,-c/2+.5),t.add(B);const Y=new g(new Ni(2.4,20),ge(14048384));Y.rotation.x=-Math.PI/2,Y.position.set(0,.02,-2.5),t.add(Y)}const M=new $t;M.position.set(r?-2.7:0,0,r?-c/2+3.4:-c/2+1.7);const S=new g(new Pn(r?.9:1.2,r?.07:.09,8,24),ge(16767370,{emissive:16767370,emissiveIntensity:r?.5:1.2}));S.rotation.x=-Math.PI/2,S.position.y=.06,M.add(S);const T=new g(new Ni(r?.55:.75,20),ge(16767370,{emissive:16757575,emissiveIntensity:r?.35:.9}));T.rotation.x=-Math.PI/2,T.position.y=.03,M.add(T);const N=new Je(16763274,n?2.5:5,6,2);if(N.position.set(0,1.2,0),M.add(N),r){const U=new g(new it(.02,.02,2.2,6),ge(2761504));U.position.y=l-1.1,M.add(U);const I=new g(new Hn(.5,.42,12,1,!0),ge(9071162,{side:ze}));I.position.y=l-2.3,M.add(I);const B=new g(new Wt(.15,10,8),ge(16769968,{emissive:16760944,emissiveIntensity:1.6}));B.position.y=l-2.45,M.add(B)}t.add(M);const D=new Ao(16770756,4864564,1.25);t.add(D);const P=new Je(16763274,15,r?22:20,2);if(P.position.set(0,l-.6,r?6:1),t.add(P),!r){const U=new Je(16765600,12,16,2);U.position.set(0,l-1.4,c/2-3.2),t.add(U)}const z=new Je(11059455,40,20,2);z.position.set(0,3,-c/2+1.4),t.add(z);const V=new Je(16752320,24,18,2);V.position.set(-5,2.6,-4),t.add(V);let _=0;const x=U=>{_+=U,T.scale.setScalar(1+Math.sin(_*2.2)*.08),S.scale.setScalar(1+Math.sin(_*3)*.04),N.intensity=11+Math.sin(_*2.2)*2.5};return{scene:t,bounds:d,hotspot:{x:M.position.x,z:M.position.z,r:2.6},door:{x:0,z:c/2-1.2,r:1.6},update:x}}const Tc=[{id:"lantern",name:"فانوس رمضان",color:4160511,kind:"lantern",street:{near:"mosque",side:1}},{id:"tea",name:"كوباية شاي",color:16726866,kind:"tea",street:{near:"cafe",side:-1}},{id:"fez",name:"طربوش",color:14229562,kind:"fez",street:{near:"cinema",side:1}},{id:"rug",name:"سجادة ملفوفة",color:9060336,kind:"rug",street:{near:"mall",side:-1}},{id:"ball",name:"كورة قدم",color:16053492,kind:"ball",street:{near:"uni",side:1}},{id:"cat",name:"تمثال قط",color:2279608,kind:"cat",place:"gem",depth:.55,side:1},{id:"scroll",name:"بردية",color:2080618,kind:"scroll",place:"pyramids",depth:.5,side:-1},{id:"clock",name:"ساعة منبّه",color:10149935,kind:"clock",place:"dorm",depth:.6,side:1},{id:"fan",name:"مروحة ورقية",color:16732058,kind:"fan",place:"park",depth:.55,side:-1},{id:"float",name:"كرة زجاج عائمة",color:3135208,kind:"float",place:"nile",depth:.5,side:1},{id:"drum",name:"طبل",color:13709270,kind:"drum",place:"party",depth:.45,side:-1},{id:"reel",name:"بكرة فيلم",color:14213098,kind:"reel",place:"cinema",depth:.62,side:1}],wa=Tc.length;let fc=null;function Lm(){if(fc)return fc;const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.32,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),fc=new tn(i),fc}function ls(i,t={}){return new Jt({color:i,emissive:i,emissiveIntensity:.42,roughness:.42,metalness:.08,flatShading:!0,...t})}function eS(i,t){const e=new $t,n=ls(t),s=ls(new oe(t).multiplyScalar(.62).getHex());if(i==="lantern"){const o=ls(1781611),r=ls(t,{transparent:!0,opacity:.62,depthWrite:!1}),a=new g(new it(.12,.14,.3,8),r);a.position.y=.2,e.add(a);const c=new g(new Wt(.055,8,6),ls(16771496));c.position.y=.2,c.material.emissiveIntensity=1.6,e.add(c);for(let f=0;f<8;f++){const v=f/8*Math.PI*2,w=new g(new O(.014,.3,.014),o);w.position.set(Math.sin(v)*.128,.2,Math.cos(v)*.128),e.add(w)}const l=new g(new Hn(.15,.1,8),o);l.position.y=.4,e.add(l);const d=new g(new Wt(.03,8,6),o);d.position.y=.47,e.add(d);const h=new g(new it(.16,.17,.04,8),o);h.position.y=.03,e.add(h);const u=new g(new Pn(.05,.012,6,12),o);u.position.y=.53,e.add(u)}else if(i==="tea"){const o=new g(new it(.085,.058,.16,14),n);o.position.y=.1,e.add(o);const r=new g(new it(.078,.078,.06,14),ls(8004624));r.position.y=.12,e.add(r);const a=new g(new it(.15,.15,.014,16),s);a.position.y=.007,e.add(a)}else if(i==="fez"){const o=new g(new it(.125,.15,.17,14),n);o.position.y=.085,e.add(o);const r=new g(new it(.125,.125,.012,14),s);r.position.y=.175,e.add(r);const a=new g(new it(.006,.006,.07,5),s);a.position.set(.02,.215,0),e.add(a);const c=new g(new Wt(.03,8,6),s);c.position.set(.02,.255,0),e.add(c)}else if(i==="rug"){const o=new g(new it(.11,.11,.5,14),n);o.rotation.z=Math.PI/2,o.position.y=.11,e.add(o),[-.25,.25].forEach(r=>{const a=new g(new it(.115,.115,.02,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.11,0),e.add(a)})}else if(i==="ball"){const o=new g(new Wt(.19,18,14),n);o.position.y=.19,e.add(o);const r=ls(2367272);[[0,1,0],[.9,.35,.3],[-.8,.3,-.5],[.2,-.9,.35],[-.3,.2,.95]].forEach(([c,l,d])=>{const h=new g(new Xc(.072,0),r),u=new k(c,l,d).normalize().multiplyScalar(.175);h.position.set(u.x,.19+u.y,u.z),e.add(h)})}else if(i==="cat"){const o=new g(new di(.085,.14,4,10),n);o.position.y=.2,e.add(o);const r=new g(new Wt(.078,12,10),n);r.position.y=.36,e.add(r),[-1,1].forEach(l=>{const d=new g(new Hn(.032,.07,4),s);d.position.set(l*.045,.425,0),e.add(d)});const a=new g(new Pn(.07,.014,5,10,Math.PI*1.1),s);a.position.set(0,.13,-.07),a.rotation.set(Math.PI/2,0,.6),e.add(a);const c=new g(new O(.2,.05,.14),s);c.position.y=.025,e.add(c)}else if(i==="scroll"){const o=new g(new it(.05,.05,.4,14),n);o.rotation.z=Math.PI/2,o.position.y=.16,e.add(o),[-.2,.2].forEach(r=>{const a=new g(new it(.062,.062,.03,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.16,0),e.add(a)})}else if(i==="clock"){const o=new g(new it(.13,.13,.09,18),n);o.rotation.x=Math.PI/2,o.position.y=.18,e.add(o);const r=new g(new Ni(.105,20),ls(16250086));r.position.set(0,.18,.048),e.add(r),[-1,1].forEach(a=>{const c=new g(new Wt(.042,10,8),s);c.position.set(a*.06,.3,0),e.add(c);const l=new g(new it(.012,.012,.05,6),s);l.position.set(a*.06,.03,.02),e.add(l)})}else if(i==="fan"){const o=new g(new it(.28,.28,.012,16,1,!1,-.5,1),n);o.rotation.x=Math.PI/2,o.position.y=.24,e.add(o);for(let r=0;r<5;r++){const a=new g(new O(.008,.27,.008),s),c=-.5+r/4*1;a.position.set(Math.sin(c)*.13,.11+Math.cos(c)*.13,0),a.rotation.z=-c,e.add(a)}}else if(i==="float"){const o=new g(new Wt(.17,18,14),n);o.position.y=.19,e.add(o);const r=new g(new Pn(.17,.013,6,18),s);r.position.y=.19,r.rotation.x=Math.PI/2,e.add(r)}else if(i==="drum"){const o=new g(new it(.16,.16,.2,16),n);o.position.y=.16,e.add(o);const r=new g(new it(.155,.155,.012,16),ls(16250086));r.position.y=.265,e.add(r);const a=new g(new Pn(.16,.014,6,20),s);a.position.y=.26,a.rotation.x=Math.PI/2,e.add(a)}else if(i==="reel"){[-.03,.03].forEach(r=>{const a=new g(new it(.19,.19,.016,20),n);a.rotation.x=Math.PI/2,a.position.set(0,.22,r),e.add(a)});const o=new g(new it(.05,.05,.08,12),s);o.rotation.x=Math.PI/2,o.position.y=.22,e.add(o);for(let r=0;r<3;r++){const a=new g(new O(.3,.03,.012),s);a.position.y=.22,a.rotation.z=r/3*Math.PI,e.add(a)}}return e}let Vs=null;function nS(i){try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;Vs=Vs||new t,Vs.state==="suspended"&&Vs.resume();const e=Vs.currentTime;[880,1320].forEach((n,s)=>{const o=Vs.createOscillator(),r=Vs.createGain();o.type="sine",o.frequency.value=n*(1+i%12*.015);const a=e+s*.07;r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.16,a+.02),r.gain.exponentialRampToValueAtTime(1e-4,a+.34),o.connect(r),r.connect(Vs.destination),o.start(a),o.stop(a+.36)})}catch{}}function iS({onPick:i,onAllFound:t}={}){const e=new Set,n=[],s=[];let o=0,r=!1;function a(w,p,m,M,S){const T=new $t;T.position.set(p,m,M);const N=eS(w.kind,w.color);N.scale.setScalar(.75),T.add(N);const D=[];N.traverse(V=>{V.isMesh&&V.material&&V.material.emissiveIntensity!==void 0&&D.push(V.material)});const P=new rm(new xh({map:Lm(),color:w.color,transparent:!0,blending:hr,depthWrite:!1,opacity:.32}));P.scale.setScalar(.8),P.position.y=.18,T.add(P),S.add(T);const z={def:w,group:T,glow:P,mats:D,baseY:m,phase:Math.random()*6.28,scene:S};return n.push(z),z}function c(w){w.scene.remove(w.group),w.group.traverse(m=>{m.isMesh&&m.geometry.dispose()});const p=n.indexOf(w);p>=0&&n.splice(p,1)}function l(w,p,m){const M=[];for(let S=0;S<14;S++){const T=new rm(new xh({map:Lm(),color:m,transparent:!0,blending:hr,depthWrite:!1,opacity:1})),N=Math.random()*Math.PI*2,D=.6+Math.random()*1.4;T.position.copy(p),T.scale.setScalar(.14+Math.random()*.1),T.userData.v=new k(Math.cos(N)*(.6+Math.random()),D,Math.sin(N)*(.6+Math.random())),w.add(T),M.push(T)}s.push({sprites:M,life:0})}function d(w){const p=w.group.position.clone();p.y+=.25;const m=w.scene,M=w.def.color;c(w),l(m,p,M),nS(e.size),e.has(w.def.id)||e.add(w.def.id),i&&i(w.def,e.size),e.size>=wa&&!r&&(r=!0,t&&t())}function h(w,p){Tc.filter(m=>m.street).forEach(m=>{if(e.has(m.id))return;const M=p.places.get(m.street.near);if(!M)return;const S=M.entrance.x-M.center.x,T=M.entrance.z-M.center.z,N=Math.hypot(S,T)||1,D=S/N,P=T/N,z=M.entrance.x+D*2.6-P*m.street.side*3.4,V=M.entrance.z+P*2.6+D*m.street.side*3.4,_=(p.heightAt(z,V)||0)+.78;a(m,z,_,V,w)})}function u(w,p){Tc.filter(m=>m.place===w).forEach(m=>{if(e.has(m.id)||n.some(N=>N.def.id===m.id))return;const M=p.bounds,S=m.side*Math.max(1.2,M.maxX-1.9),T=M.minZ+m.depth*(M.maxZ-M.minZ);a(m,S,.78,T,p.scene)})}function f(w,p,m){o+=w;for(let M=n.length-1;M>=0;M--){const S=n[M];if(!(S.scene===m))continue;S.group.position.y=S.baseY+Math.sin(o*1.7+S.phase)*.07,S.group.rotation.y+=w*.9;const N=.55+.45*Math.sin(o*2.4+S.phase);S.glow.scale.setScalar(.72+N*.3),S.glow.material.opacity=.22+N*.22;for(const z of S.mats)z.emissiveIntensity=.34+N*.42;const D=S.group.position.x-p.x,P=S.group.position.z-p.z;D*D+P*P<1.15*1.15&&d(S)}for(let M=s.length-1;M>=0;M--){const S=s[M];S.life+=w;const T=S.life/.85;for(const N of S.sprites)N.position.addScaledVector(N.userData.v,w),N.userData.v.y-=w*2.2,N.material.opacity=Math.max(0,1-T);if(T>=1){for(const N of S.sprites)N.parent&&N.parent.remove(N),N.material.dispose();s.splice(M,1)}}}function v(w){e.clear(),(w||[]).forEach(p=>e.add(p));for(let p=n.length-1;p>=0;p--)e.has(n[p].def.id)&&c(n[p]);r=e.size>=wa}return{addStreet:h,addInterior:u,update:f,setFound:v,get found(){return e},get count(){return e.size},get items(){return Tc},live:n}}function sS(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#2c5a72"),e.addColorStop(.5,"#356c85"),e.addColorStop(1,"#2a5468"),t.fillStyle=e,t.fillRect(0,0,256,256);for(let s=0;s<90;s++){const o=Math.random()*256,r=20+Math.random()*90,a=Math.random()*256;t.fillStyle=`rgba(255, 214, 160, ${.03+Math.random()*.09})`,t.fillRect(a,o,r,1.5+Math.random()*1.5)}const n=new tn(i);return n.colorSpace=we,n.wrapS=n.wrapT=Ve,n.repeat.set(18,18),n}function oS(){const i=new $t,t=new Jt({color:7031342,roughness:.85}),e=new Jt({color:14272676,roughness:.8}),n=new Jt({color:15918797,roughness:.95,side:ze,emissive:16767392,emissiveIntensity:.12}),s=new g(new O(2.2,.62,5.4),t);s.position.y=.2,i.add(s),[-1,1].forEach(f=>{const v=new g(new Hn(1.05,1.6,8,1,!1,0,Math.PI),t);v.rotation.x=-Math.PI/2,v.rotation.y=Math.PI/2,v.position.set(0,.2,f*3.4),i.add(v)});const o=new g(new O(1.9,.08,5),e);o.position.y=.52,i.add(o),[-1,1].forEach(f=>{const v=new g(new O(.1,.16,5.2),e);v.position.set(f*1.1,.6,0),i.add(v)});const r=new g(new it(.06,.08,6.4,8),t);r.position.set(0,3.6,-.6),i.add(r);const a=new g(new it(.045,.045,4.6,6),t);a.position.set(0,5.2,-.9),a.rotation.z=.42,a.rotation.x=-.12,i.add(a);const c=new g(new In,n),l=new In;l.setAttribute("position",new Ye([0,6,-1.1,0,1.3,-1.6,-2,2.4,-1],3)),l.setIndex([0,1,2]),l.computeVertexNormals(),c.geometry=l,i.add(c);const d=new g(new Wt(.14,10,8),new Jt({color:16769968,emissive:16757575,emissiveIntensity:1.4}));d.position.set(0,1.5,-3),i.add(d);const h=new g(new it(.04,.04,.9,6),t);h.position.set(0,1,-3),i.add(h);const u=new Je(16763274,8,9,2);return u.position.set(0,1.6,-3),i.add(u),i}function rS({scene:i,dockX:t,groundHeight:e=0}){const n=new g(new Ae(300,340),new Jt({map:sS(),roughness:.35,metalness:.25,color:10405592}));n.rotation.x=-Math.PI/2,n.position.set(t+140,e-.35,0),i.add(n);const s=new Jt({color:12428926,roughness:1}),o=new g(new O(4,1.1,60),s);o.position.set(t-2,e-.2,0),i.add(o);const r=new Jt({color:8018490,roughness:.95}),a=new g(new O(14,.25,3.2),r);a.position.set(t+5,e+.35,0),i.add(a);for(let w=0;w<4;w++)[-1,1].forEach(p=>{const m=new g(new it(.13,.13,1.6,7),r);m.position.set(t+1.5+w*4,e+.1,p*1.5),i.add(m)});const c=oS();c.visible=!1,i.add(c);const l=new y1([new k(t+8,0,0),new k(t+26,0,6),new k(t+48,0,-18),new k(t+40,0,-52),new k(t+10,0,-46),new k(t+2,0,-8),new k(t+8,0,0)]);let d=0,h=!1;const u=42,f=new k,v=new k;return{get active(){return h},get dock(){return{x:t+5,z:0}},start(){h=!0,d=0,c.visible=!0,c.position.copy(l.getPoint(0)),c.position.y=e-.18},stop(){h=!1,c.visible=!1},update(w,p,m){if(!h)return null;d=Math.min(1,d+w/u),l.getPoint(d,f),l.getPoint(Math.min(1,d+.002),v),c.position.set(f.x,e-.18+Math.sin(performance.now()/900)*.04,f.z);const M=Math.atan2(v.x-f.x,v.z-f.z);c.rotation.y=M,c.rotation.z=Math.sin(performance.now()/1400)*.012;const S=new k(Math.sin(M),0,Math.cos(M)),T=c.position.y+.56;return p.position.set(f.x+S.x*.6,T,f.z+S.z*.6),p.rotation.y=M,m&&(m.position.set(f.x-S.x*1.1+S.z*.5,T,f.z-S.z*1.1-S.x*.5),m.rotation.y=M),d>=1?(h=!1,c.visible=!1,{done:!0}):{done:!1,progress:d}}}}await document.fonts.load("700 64px Tajawal").catch(()=>{});const en=i=>document.getElementById(i),I1="emyworld3d.save.v1",ps=i=>Number(i).toLocaleString("ar-EG",{useGrouping:!1}),fe={coins:0,love:0,stopsDone:0,visited:[],found:[],inside:null,introSeen:!1};let ca=!1;const xr=en("game"),Ji=new Ey({canvas:xr,antialias:!0,powerPreference:"high-performance"});Ji.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));Ji.setSize(window.innerWidth,window.innerHeight);Ji.outputColorSpace=we;Ji.toneMapping=Vm;Ji.toneMappingExposure=1.12;Ji.shadowMap.enabled=!0;Ji.shadowMap.type=km;const jn=new Jn(58,window.innerWidth/window.innerHeight,.1,500),je=new To;je.background=new oe(16238224);je.fog=new xs(16238224,110,420);const pa=new k(-.62,.3,-.72).normalize(),L1=new g(new Wt(320,32,20),new $i({side:Qn,depthWrite:!1,uniforms:{top:{value:new oe(3878758)},mid:{value:new oe(13197662)},low:{value:new oe(16758906)},bot:{value:new oe(16769200)},sunDir:{value:pa}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      }`}));je.add(L1);const Bc=new g(new Ni(7,32),new be({color:16774351,transparent:!0,opacity:.95,fog:!1,depthWrite:!1})),zc=new g(new Ni(15,32),new be({color:16756838,transparent:!0,opacity:.16,fog:!1,depthWrite:!1,blending:hr}));Bc.renderOrder=-2;zc.renderOrder=-3;je.add(zc);je.add(Bc);const aS=new Ao(16769725,11044703,1.75);je.add(aS);const Gn=new Ea(16761466,2.4);Gn.position.copy(pa).multiplyScalar(90);Gn.castShadow=!0;Gn.shadow.mapSize.set(1024,1024);Gn.shadow.camera.left=-42;Gn.shadow.camera.right=42;Gn.shadow.camera.top=42;Gn.shadow.camera.bottom=-42;Gn.shadow.camera.near=1;Gn.shadow.camera.far=220;Gn.shadow.bias=-8e-4;Gn.shadow.normalBias=.04;je.add(Gn);je.add(Gn.target);const D1=new Ea(10467040,.5);D1.position.set(30,18,40);je.add(D1);const U1=new Ea(16760970,.95);U1.position.set(34,26,88);je.add(U1);const yh=new $t,cS=new be({color:8215122,fog:!0}),Dm=new be({color:6702399,fog:!0});for(let i=0;i<120;i++){const t=i/120*Math.PI*2+.11;if(Math.abs(Math.sin(t))<.2)continue;const e=260+i*29%9*18,n=8+i*37%22,s=9+i*13%16,o=new g(new O(s,n,s),i%3===0?Dm:cS);if(o.position.set(Math.cos(t)*e,n/2-1.5,Math.sin(t)*e),o.rotation.y=-t,yh.add(o),i%7===0){const r=new g(new it(.9,1.5,n+14,8),Dm);r.position.set(Math.cos(t)*e+6,(n+14)/2-1.5,Math.sin(t)*e),yh.add(r)}}je.add(yh);const an=DM(je),Ro=iS({onPick:(i,t)=>{fe.found.push(i.id),js(),hi(),vs(`وجدت ${i.name} — ${ps(t)} من ${ps(wa)}`,3e3)},onAllFound:()=>{fe.unlockedRide=!0,hi(),vs("لقيت التلاتة عشر كلهم! الفلوكة بقت مستنياك عند المرسى",5200)}});function Yh(i,{cast:t=!0}={}){i.traverse(e=>{if(!e.isMesh||e.name==="ground")return;(Array.isArray(e.material)?e.material:[e.material]).some(s=>s&&s.isMeshStandardMaterial)&&(e.castShadow=t,e.receiveShadow=!0)})}Yh(je);await Promise.race([an.ready,new Promise(i=>setTimeout(i,5e3))]);Ro.addStreet(je,an);let Mh=-1/0;an.places.forEach(i=>{Mh=Math.max(Mh,i.center.x)});const ya=rS({scene:je,dockX:Mh+18}),zt=P1({height:1.49,girl:!1,skin:15318679,hair:4861984,top:8366296,lower:4082795,shoe:6243376}),me=P1({height:1.42,girl:!0,skin:15977124,hair:5978662,top:15312814,lower:15312814,shoe:8014386,bag:9133628,hairLength:.15});je.add(zt.root);je.add(me.root);Yh(zt.root);Yh(me.root);const kc=Math.PI/2,Xi=new k(-20,.06,0);zt.root.position.copy(Xi);zt.root.rotation.y=kc;me.root.position.set(Xi.x+1.2,.12,Xi.z+1.6);const Mo=new $t,Kc=new g(new Pn(1.6,.1,8,30),new be({color:16767370,transparent:!0,opacity:.95}));Kc.rotation.x=-Math.PI/2;Kc.position.y=.16;const $h=new g(new it(.8,.8,8,14,1,!0),new be({color:16767370,transparent:!0,opacity:.14,side:ze,depthWrite:!1}));$h.position.y=4;Mo.add(Kc,$h);je.add(Mo);const Se={yaw:kc+Math.PI,pitch:.33,dist:10.5},fn=new k(Xi.x,1.2,Xi.z);let N1=-10,lr="third";const Ci=new URLSearchParams(location.search);if(Ci.has("px")){const i=parseFloat(Ci.get("px")),t=parseFloat(Ci.get("pz")),e=an.heightAt(i,t);zt.root.position.set(i,e,t),me.root.position.set(i+1.3,e,t+1.7),Se.yaw=parseFloat(Ci.get("yaw")||"0"),Se.pitch=parseFloat(Ci.get("pitch")||"0.33"),Se.dist=parseFloat(Ci.get("dist")||"10.5"),fn.set(i,1.2,t),Ci.has("pyaw")&&(zt.root.rotation.y=parseFloat(Ci.get("pyaw")))}const Um=Ci.has("pyaw")?parseFloat(Ci.get("pyaw")):null;function Cd(i){for(const t of an.colliders)if(i.x>t.minX-.4&&i.x<t.maxX+.4&&i.z>t.minZ-.4&&i.z<t.maxZ+.4)return!0;return!1}const pc={x:-14.45,z:-28.2},lS={living:{pos:[.2,1.55,1.9],target:[0,1.05,-6.2]},living_back:{pos:[5,1.55,-2.4],target:[-2,1.1,-6.6]},bedroom:{pos:[1.6,1.5,-10.7],target:[-5.2,1,-11.3]},bedroom_back:{pos:[-6.6,1.6,-12.6],target:[1.2,1.1,-9.8]},kitchen:{pos:[1.9,1.55,-7.9],target:[7.4,.95,-10.9]},kitchen_back:{pos:[6.2,1.55,-13.3],target:[2.2,1,-8.2]},bathroom:{pos:[-.9,1.6,-7.2],target:[-1.4,1.05,-9.6]},bathroom_in:{pos:[.3,1.6,-9.4],target:[-2.3,1.05,-7.4]},hall:{pos:[-3.6,1.6,6.5],target:[-7.4,1.35,4.7]},hall_back:{pos:[-5,1.6,4.2],target:[-3.3,1.5,7.9]},stairs:{pos:[1.2,1.7,-1],target:[6.8,3,-6]},emy_room:{pos:[6.9,5.5,-7.7],target:[6.2,5,-13.3]},emy_room_back:{pos:[4.5,5.5,-9],target:[1.4,5,-13.6]},emy_room_ward:{pos:[7.4,5.5,-11.2],target:[1.2,5,-7.4]},terrace:{pos:[0,5.4,-7.6],target:[-6,5,-11]},terrace_back:{pos:[-7.4,6.4,-7.7],target:[-2.8,5.1,-13.2]}};window.__views=Object.fromEntries(Object.entries(lS).map(([i,t])=>[i,{pos:[t.pos[0]+pc.x,t.pos[1],t.pos[2]+pc.z],target:[t.target[0]+pc.x,t.target[1],t.target[2]+pc.z]}]));window.__setView=i=>{const t=window.__views[i];return t?(window.__freeCam=t,i):"no view named "+i+"; have "+Object.keys(window.__views).join(",")};window.__clearView=()=>(window.__freeCam=null,"follow");function dS(i){if(window.__freeCam){const r=window.__freeCam;jn.position.set(r.pos[0],r.pos[1],r.pos[2]),jn.lookAt(r.target[0],r.target[1],r.target[2]),zt.root.visible=!1,me.root.visible=!1;return}if(lr==="first"){const r=zt.root.position.clone();r.y+=1.62;const a=new k(Math.sin(zt.root.rotation.y),0,Math.cos(zt.root.rotation.y));r.addScaledVector(a,.14),jn.position.copy(r);const c=new k(-Math.sin(Se.yaw)*Math.cos(Se.pitch),-Math.sin(Se.pitch),-Math.cos(Se.yaw)*Math.cos(Se.pitch));jn.lookAt(r.clone().add(c)),zt.root.visible=!1;return}zt.root.visible=!0;const t=(an.interiors||[]).find(r=>fn.x>r.minX&&fn.x<r.maxX&&fn.z>r.minZ&&fn.z<r.maxZ),e=t?Math.min(Se.dist,4.4):Se.dist,n=new k(Math.sin(Se.yaw)*Math.cos(Se.pitch),Math.sin(Se.pitch),Math.cos(Se.yaw)*Math.cos(Se.pitch)).multiplyScalar(e);let s=fn.clone().add(n);if(bo==="street"){const r=n.clone().normalize();let a=null;for(let c=.22;c<=1.0001;c+=.04){const l=fn.clone().add(r.clone().multiplyScalar(e*c));if(Cd(l))break;a=l}a?s=a:(s=fn.clone().add(r.clone().multiplyScalar(e*.22)),s.y=fn.y+.9)}if(s.y=Math.max(s.y,1),t&&(s.x=fs.clamp(s.x,t.minX+.45,t.maxX-.45),s.z=fs.clamp(s.z,t.minZ+.45,t.maxZ-.45),s.y=Math.min(s.y,t.ceilY-.3)),bo==="interior"&&Ui){const r=Ui.bounds,a=fs.clamp(s.x,r.minX+.4,r.maxX-.4),c=fs.clamp(s.z,r.minZ+.4,r.maxZ-.4),l=Math.hypot(s.x-a,s.z-c);s.x=a,s.z=c,s.y=Math.min(s.y+l*.45,3.9)}if(Cd(s)){const r=s.clone().sub(fn),a=r.length();if(a>.001){r.divideScalar(a);for(let c=a;c>.5;c-=.15){const l=fn.clone().add(r.clone().multiplyScalar(c));if(!Cd(l)){s=l;break}}}}const o=1-Math.pow(.0015,i);jn.position.lerp(s,o),jn.lookAt(fn)}const gs={x:0,y:0,active:!1},Pi=new Set,dr=en("joyBase"),hS=en("joyKnob");let Hc=null,Sh={x:0,y:0};const ra=46;function F1(i,t){hS.style.transform=`translate(${i}px, ${t}px)`}dr.addEventListener("pointerdown",i=>{Hc=i.pointerId;const t=dr.getBoundingClientRect();Sh={x:t.left+t.width/2,y:t.top+t.height/2},dr.setPointerCapture(i.pointerId),B1(i),i.preventDefault()});dr.addEventListener("pointermove",i=>{i.pointerId===Hc&&B1(i)});function O1(i){i.pointerId===Hc&&(Hc=null,gs.x=0,gs.y=0,gs.active=!1,F1(0,0))}dr.addEventListener("pointerup",O1);dr.addEventListener("pointercancel",O1);function B1(i){let t=i.clientX-Sh.x,e=i.clientY-Sh.y;const n=Math.hypot(t,e);n>ra&&(t=t/n*ra,e=e/n*ra),F1(t,e),gs.x=t/ra,gs.y=-e/ra,gs.active=!0}let Ma=null,Ac={x:0,y:0};xr.addEventListener("pointerdown",i=>{Ma=i.pointerId,Ac={x:i.clientX,y:i.clientY},xr.setPointerCapture(i.pointerId)});xr.addEventListener("pointermove",i=>{if(i.pointerId!==Ma)return;const t=i.clientX-Ac.x,e=i.clientY-Ac.y;Ac={x:i.clientX,y:i.clientY},Se.yaw-=t*.006,Se.pitch=fs.clamp(Se.pitch+e*.004,.08,1),N1=performance.now()/1e3});xr.addEventListener("pointerup",i=>{i.pointerId===Ma&&(Ma=null)});xr.addEventListener("pointercancel",()=>{Ma=null});window.addEventListener("keydown",i=>Pi.add(i.key.toLowerCase()));window.addEventListener("keyup",i=>Pi.delete(i.key.toLowerCase()));function uS(i,t,e){for(const n of e){const s=n.minX-t,o=n.maxX+t,r=n.minZ-t,a=n.maxZ+t;if(i.x>s&&i.x<o&&i.z>r&&i.z<a){const c=i.x-s,l=o-i.x,d=i.z-r,h=a-i.z,u=Math.min(c,l,d,h);u===c?i.x=s:u===l?i.x=o:u===d?i.z=r:i.z=a}}}let Nm=null;function vs(i,t=3600){const e=en("toast");e.textContent=i,e.classList.remove("hidden"),clearTimeout(Nm),Nm=setTimeout(()=>e.classList.add("hidden"),t)}function js(){en("coins").textContent=ps(fe.coins),en("stops").textContent=`محطة ${ps(fe.stopsDone)} / ١٣`;const i=fe.love>=15?3:fe.love>=10?2:fe.love>=5?1:0;en("love").textContent=`القرب: ${Wi.loveTiers[i]}`,en("found").textContent=`${ps(fe.found.length)} / ${ps(wa)}`}function Zs(i,t){const e=en("actionBtn");if(!i){e.classList.add("hidden"),e.onclick=null;return}e.textContent=i,e.classList.remove("hidden"),e.onclick=t}function hi(){if(ca)try{localStorage.setItem(I1,JSON.stringify({v:1,coins:fe.coins,love:fe.love,stopsDone:fe.stopsDone,visited:fe.visited,found:fe.found,x:zt.root.position.x,z:zt.root.position.z,inside:fe.inside,cam:lr,introSeen:fe.introSeen,savedAt:Date.now()}))}catch{}}function fS(){try{const i=localStorage.getItem(I1);if(!i)return null;const t=JSON.parse(i);return!t||t.v!==1?null:t}catch{return null}}function pS(i){fe.coins=i.coins||0,fe.love=i.love||0,fe.stopsDone=i.stopsDone||0,fe.visited=Array.isArray(i.visited)?i.visited.slice():[],fe.found=Array.isArray(i.found)?i.found.slice():[],Ro.setFound(fe.found),fe.introSeen=!!i.introSeen,i.cam&&k1(i.cam,!0),typeof i.x=="number"&&typeof i.z=="number"&&(zt.root.position.set(i.x,an.heightAt(i.x,i.z),i.z),me.root.position.set(i.x+1.2,an.heightAt(i.x+1.2,i.z+1.4),i.z+1.4),fn.set(i.x,1.2,i.z)),js(),i.inside&&Xh(i.inside)&&Kh(i.inside,!0)}function mS(){fe.coins=0,fe.love=0,fe.stopsDone=0,fe.visited=[],fe.found=[],Ro.setFound([]),zt.root.position.copy(Xi),me.root.position.set(Xi.x+1.2,.12,Xi.z+1.6),fn.set(Xi.x,1.2,Xi.z),zt.root.rotation.y=kc,Se.yaw=kc+Math.PI,js()}function Fm({title:i,lines:t=[],buttons:e=[]}){en("ovTitle").textContent=i;const n=en("ovLines");n.innerHTML="",t.forEach(o=>{const r=document.createElement("p");r.className="line",r.textContent=o,n.appendChild(r)});const s=en("ovButtons");s.innerHTML="",e.forEach(o=>{const r=document.createElement("button");r.className=o.cls||"primary",r.textContent=o.label,r.onclick=o.onClick,s.appendChild(r)}),en("overlay").classList.remove("hidden")}function mc(){en("overlay").classList.add("hidden")}function gS(){const i=en("placesList");i.innerHTML="";let t=null,e=null;if(fe.inside)t=fe.inside,e="in";else{let s=1/0;$s.forEach(o=>{const r=an.places.get(o.id);if(!r)return;const a=Math.hypot(r.entrance.x-zt.root.position.x,r.entrance.z-zt.root.position.z);a<s&&(s=a,t=o.id)}),e=s<3?"in":"near"}let n=null;if($s.forEach(s=>{const o=s.id===t,r=document.createElement("button");r.className="place-item"+(fe.visited.includes(s.id)?" done":"")+(o?e==="in"?" here":" near":""),o&&(n=r);const a=document.createElement("span");if(a.textContent=s.name,o){const l=document.createElement("span");l.className="hereTag",l.textContent=e==="in"?"إنت هنا":"أقرب مكان ليك",a.appendChild(l)}const c=document.createElement("span");c.className="num",c.textContent=s.tour?ps(s.tour):"•",r.appendChild(a),r.appendChild(c),r.onclick=()=>{en("placesPanel").classList.add("hidden"),fe.inside&&Jc(!0);const l=an.places.get(s.id);zt.root.position.set(l.entrance.x,an.heightAt(l.entrance.x,l.entrance.z),l.entrance.z),me.root.position.set(l.entrance.x+1.5,.12,l.entrance.z+1.6),fn.set(l.entrance.x,1.2,l.entrance.z),Zh(l,l.entrance.x,l.entrance.z),vs(s.blurb,5200),hi()},i.appendChild(r)}),n){const s=i.getBoundingClientRect(),o=n.getBoundingClientRect();(o.top<s.top||o.bottom>s.bottom)&&(i.scrollTop+=o.top-s.top-i.clientHeight/2+o.height/2)}}en("placesBtn").onclick=()=>{en("placesPanel").classList.remove("hidden"),gS()};en("closePlaces").onclick=()=>en("placesPanel").classList.add("hidden");const Pd=new Map;let Ui=null,bo="street";function Zh(i,t,e){const n=i.center.x-t,s=i.center.z-e;!n&&!s||(zt.root.rotation.y=Math.atan2(n,s),Se.yaw=Math.atan2(-n,-s))}function Kh(i,t=!1){const e=Xh(i);if(!e)return;if(!Pd.has(i)){const s=tS(e);Ro.addInterior(i,s),Pd.set(i,s)}const n=Pd.get(i);Ui=n,bo="interior",fe.inside=i,je.remove(zt.root),je.remove(me.root),je.remove(Mo),n.scene.add(zt.root),n.scene.add(me.root),zt.root.position.set(0,0,1.6),zt.root.rotation.y=Math.PI,me.root.position.set(1.7,0,2.7),fn.set(0,1.6,1.6),Se.dist=n.camDist||11,Se.yaw=0,Se.pitch=.33,en("exitBtn").classList.remove("hidden"),Zs(null),t||vs(e.blurb,4200),hi()}function Jc(i=!1){const t=fe.inside;if(!t)return;const e=an.places.get(t);Ui.scene.remove(zt.root),Ui.scene.remove(me.root),je.add(zt.root),je.add(me.root),je.add(Mo),zt.root.position.set(e.entrance.x,an.heightAt(e.entrance.x,e.entrance.z),e.entrance.z+2.2),me.root.position.set(e.entrance.x+1.5,.12,e.entrance.z+2.4),fn.set(e.entrance.x,1.2,e.entrance.z),Zh(e,e.entrance.x,e.entrance.z+2.2),Se.dist=11,bo="street",fe.inside=null,Ui=null,en("exitBtn").classList.add("hidden"),Zs(null),i||hi()}en("exitBtn").onclick=()=>Jc(!1);function z1(){ya.active||(bo==="interior"&&Jc(!0),ya.start(),Se.yaw=-Math.PI/2,Se.pitch=.26,Se.dist=9.5,vs("الفلوكة بقت ليك — اتفرج على البلد من المية",4600))}function _S(){const i=an.places.get("nile");i&&(zt.root.position.set(i.entrance.x,an.heightAt(i.entrance.x,i.entrance.z),i.entrance.z+2.2),me.root.position.set(i.entrance.x+1.5,.12,i.entrance.z+2.4),fn.set(i.entrance.x,1.2,i.entrance.z),Zh(i,i.entrance.x,i.entrance.z+2.2),Se.dist=11,vs("وصلنا المرسى تاني",3600),hi())}function k1(i,t){lr=i==="first"?"first":"third",zt.root.visible=lr==="third",en("camBtn").textContent=lr==="third"?"أول شخص":"خلف الشخص",t||hi()}en("camBtn").onclick=()=>k1(lr==="third"?"first":"third",!1);function vS(){return fM.find(i=>!fe.visited.includes(i.id))||null}function xS(i){if(fe.visited.includes(i.id))return;fe.visited.push(i.id),fe.stopsDone=fe.visited.length,fe.coins+=5,js();const t=13-fe.stopsDone;vs(`محطة ${ps(i.tour)}: ${i.name} — ٥ عملات${t>0?` · فاضل ${ps(t)}`:" · خلصت الجولة!"}`,4200),hi()}const Ws=new k;let Om=0,gc=0,Id=0;function H1(){let i=gs.x,t=gs.y,e=Math.hypot(i,t);return e<.12&&(i=(Pi.has("d")||Pi.has("arrowright")?1:0)-(Pi.has("a")||Pi.has("arrowleft")?1:0),t=(Pi.has("w")||Pi.has("arrowup")?1:0)-(Pi.has("s")||Pi.has("arrowdown")?1:0),e=Math.hypot(i,t)),{ix:i,iy:t,mag:e}}function ma(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}function Rc(i,t,e,n,s,o){i.root.position.x+=t.x*e*n,i.root.position.z+=t.z*e*n,uS(i.root.position,.34,s),i.root.position.y=o(i.root.position.x,i.root.position.z);const r=Math.atan2(t.x,t.z);i.root.rotation.y=ma(i.root.rotation.y,r,Math.min(1,n*12))}function wS(i){const{ix:t,iy:e,mag:n}=H1(),s=n>.12;let o=!1;if(s){const l=t/n,d=e/n,h=new k(-Math.sin(Se.yaw),0,-Math.cos(Se.yaw)),u=new k(Math.cos(Se.yaw),0,-Math.sin(Se.yaw));Ws.copy(h).multiplyScalar(d).add(u.clone().multiplyScalar(l)).normalize(),o=n>.86||Pi.has("shift");const f=o?5.2:2.3;Rc(zt,Ws,f,i,an.colliders,an.heightAt),zt.play(o?"run":"walk"),zt.mixer.timeScale=fs.clamp(f/(o?3.23:1.6),.7,1.9),Id+=f*i,performance.now()/1e3-N1>1.1&&(Se.yaw=ma(Se.yaw,zt.root.rotation.y+Math.PI,Math.min(1,i*1.4)));const v=new k(-Ws.x,0,-Ws.z).multiplyScalar(.35),w=new k(Ws.z,0,-Ws.x).multiplyScalar(.5),p=zt.root.position.clone().add(v).add(w),m=p.clone().sub(me.root.position);m.y=0;const M=m.length();if(M>14)me.root.position.set(p.x,zt.root.position.y,p.z),me.play("idle");else if(M>.35){const S=m.normalize(),T=Math.min(f*1.15,6.2);Rc(me,S,T,i,an.colliders,an.heightAt),me.play(o?"run":"walk"),me.mixer.timeScale=me.current==="run"?1.05:.95+Math.min(n,1)*.35}else me.play("idle"),me.root.rotation.y=ma(me.root.rotation.y,zt.root.rotation.y,Math.min(1,i*4));gc+=i,gc>17&&(gc=0,vs(Wi.emyLines[Om%Wi.emyLines.length],4200),Om+=1)}else{zt.play("idle");const l=new k(Math.sin(zt.root.rotation.y),0,Math.cos(zt.root.rotation.y)),d=zt.root.position.clone().add(l.clone().multiplyScalar(-.35)).add(new k(l.z,0,-l.x).multiplyScalar(.5)),h=d.clone().sub(me.root.position);h.y=0;const u=h.length();if(u>8)me.root.position.set(d.x,zt.root.position.y,d.z),me.root.rotation.y=zt.root.rotation.y,me.play("idle");else if(u>.26){const f=h.normalize();Rc(me,f,1.9,i,an.colliders,an.heightAt),me.play("walk"),me.mixer.timeScale=1.15}else me.play("idle"),me.root.rotation.y=ma(me.root.rotation.y,zt.root.rotation.y,Math.min(1,i*4));gc=0}fn.lerp(new k(zt.root.position.x,zt.root.position.y+1.25,zt.root.position.z),Math.min(1,i*8));const r=vS();if(r){const l=an.places.get(r.id);Mo.position.set(l.entrance.x,.12,l.entrance.z);const d=1+Math.sin(Id*1.6)*.06;Kc.scale.setScalar(d),$h.material.opacity=.1+Math.sin(Id*1.6)*.03,Mo.visible=!0}else Mo.visible=!1;let a=null,c=1e9;for(const l of $s){const d=an.places.get(l.id),h=Math.hypot(d.entrance.x-zt.root.position.x,d.entrance.z-zt.root.position.z);h<12&&h<c&&(c=h,a={place:l,spot:d})}a?(c<9&&xS(a.place),a.place.id==="villa"?Zs(null):Zs(a.place.enterLabel,()=>Kh(a.place.id))):Zs(null),Ro.update(i,zt.root.position,je),an.update(i)}function yS(i){const{ix:t,iy:e,mag:n}=H1();if(n>.12){const c=t/n,l=e/n,d=new k(-Math.sin(Se.yaw),0,-Math.cos(Se.yaw)),h=new k(Math.cos(Se.yaw),0,-Math.sin(Se.yaw));Ws.copy(d).multiplyScalar(l).add(h.clone().multiplyScalar(c)).normalize();const u=2.4,f=zt.root.position.clone();Rc(zt,Ws,u,i,[],()=>0);const v=Ui.bounds;zt.root.position.x=fs.clamp(zt.root.position.x,v.minX,v.maxX),zt.root.position.z=fs.clamp(zt.root.position.z,v.minZ,v.maxZ-1.6),zt.play("walk"),zt.mixer.timeScale=fs.clamp(u/1.6,.7,1.9);const w=f.clone().sub(me.root.position);if(w.y=0,w.length()>.5){const p=w.normalize();me.root.position.addScaledVector(p,Math.min(u*1.1,4)*i),me.root.rotation.y=ma(me.root.rotation.y,Math.atan2(p.x,p.z),Math.min(1,i*10)),me.play("walk")}else me.play("idle")}else zt.play("idle"),me.play("idle");fn.lerp(new k(zt.root.position.x,zt.root.position.y+1.15,zt.root.position.z),Math.min(1,i*8));const o=Ui.hotspot,r=Math.hypot(zt.root.position.x-o.x,zt.root.position.z-o.z),a=Xh(fe.inside);r<o.r+.8?fe.inside==="nile"&&fe.found.length>=wa?Zs("اركب الفلوكة",()=>z1()):Zs(a.hotspotLabel,()=>{fe.coins+=2,fe.love+=1,js(),vs(`${a.hotspotLabel} — +٢ عملة`,3200),hi()}):Zs(Wi.exit,()=>Jc(!1)),Ro.update(i,zt.root.position,Ui.scene),Ui.update(i)}const MS=new Qy;let Bm=!1;function V1(){const i=Math.min(MS.getDelta(),.05);if(ya.active){const e=ya.update(i,zt.root,me.root);fn.lerp(new k(zt.root.position.x,zt.root.position.y+1.15,zt.root.position.z),Math.min(1,i*8)),zt.play("idle"),me.play("idle"),e&&e.done&&_S()}else bo==="street"?wS(i):yS(i);Um!==null&&(zt.root.rotation.y=Um),dS(i),zt.mixer.update(i),me.mixer.update(i);const t=zt.root.position;Gn.position.copy(t).addScaledVector(pa,90),Gn.target.position.copy(t),Gn.target.updateMatrixWorld(),L1.position.copy(jn.position),zc.position.copy(jn.position).addScaledVector(pa,300),Bc.position.copy(jn.position).addScaledVector(pa,300),zc.lookAt(jn.position),Bc.lookAt(jn.position),Ji.render(bo==="street"?je:Ui.scene,jn),Bm||(Bm=!0,en("loading").classList.add("hidden"),SS()),requestAnimationFrame(V1)}function SS(){if(Ci.has("px")){mc(),fe.introSeen=!0,ca=!0,js();return}const i=fS();i&&i.introSeen?Fm({title:Wi.resume,lines:[],buttons:[{label:Wi.resumeYes,cls:"primary",onClick:()=>{mc(),ca=!0,pS(i)}},{label:Wi.resumeNo,cls:"ghost",onClick:()=>{mc(),mS(),fe.introSeen=!0,ca=!0,hi()}}]}):Fm({title:Wi.title,lines:Wi.intro,buttons:[{label:Wi.start,cls:"primary",onClick:()=>{mc(),fe.introSeen=!0,ca=!0,hi()}}]}),js()}window.__dbg={player:zt,emy:me,cam:Se,camera:jn,scene:je,renderer:Ji,input:gs,enterPlace:Kh,collectibles:Ro,ride:ya,startRide:z1,state:fe,exitPlace:typeof exitPlace=="function"?exitPlace:null};window.addEventListener("resize",()=>{jn.aspect=window.innerWidth/window.innerHeight,jn.updateProjectionMatrix(),Ji.setSize(window.innerWidth,window.innerHeight)});document.addEventListener("visibilitychange",()=>{document.hidden&&hi()});window.addEventListener("pagehide",hi);js();V1();
