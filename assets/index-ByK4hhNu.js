(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const oh="169",W1=0,Y0=1,X1=2,Mm=1,Sm=2,Ji=3,Us=0,Zn=1,Ye=2,Ps=0,Go=1,$o=2,$0=3,Z0=4,q1=5,io=100,Y1=101,$1=102,Z1=103,K1=104,J1=200,j1=201,Q1=202,tg=203,pd=204,md=205,eg=206,ng=207,ig=208,sg=209,og=210,rg=211,ag=212,cg=213,lg=214,gd=0,_d=1,vd=2,Zo=3,xd=4,wd=5,yd=6,Md=7,bm=0,dg=1,hg=2,Is=0,ug=1,fg=2,pg=3,Em=4,mg=5,gg=6,_g=7,Tm=300,Ko=301,Jo=302,Sd=303,bd=304,Mc=306,$e=1e3,Tn=1001,Ed=1002,li=1003,vg=1004,va=1005,xi=1006,bl=1007,oo=1008,ss=1009,Am=1010,Rm=1011,jr=1012,rh=1013,ao=1014,ji=1015,ir=1016,ah=1017,ch=1018,jo=1020,Cm=35902,Pm=1021,Im=1022,yi=1023,Lm=1024,Dm=1025,Wo=1026,Qo=1027,Um=1028,lh=1029,Nm=1030,dh=1031,hh=1033,Ja=33776,ja=33777,Qa=33778,tc=33779,Td=35840,Ad=35841,Rd=35842,Cd=35843,Pd=36196,Id=37492,Ld=37496,Dd=37808,Ud=37809,Nd=37810,Fd=37811,Od=37812,Bd=37813,zd=37814,kd=37815,Hd=37816,Vd=37817,Gd=37818,Wd=37819,Xd=37820,qd=37821,ec=36492,Yd=36494,$d=36495,Fm=36283,Zd=36284,Kd=36285,Jd=36286,xg=2200,wg=2201,yg=2202,lc=2300,jd=2301,El=2302,ko=2400,Ho=2401,dc=2402,uh=2500,Mg=2501,Sg=3200,bg=3201,Om=0,Eg=1,Cs="",ve="srgb",Bs="srgb-linear",fh="display-p3",Sc="display-p3-linear",hc="linear",nn="srgb",uc="rec709",fc="p3",Mo=7680,K0=519,Tg=512,Ag=513,Rg=514,Bm=515,Cg=516,Pg=517,Ig=518,Lg=519,Qd=35044,J0="300 es",Qi=2e3,pc=2001;class lo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let j0=1234567;const Xr=Math.PI/180,tr=180/Math.PI;function Di(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function En(i,t,e){return Math.max(t,Math.min(e,i))}function ph(i,t){return(i%t+t)%t}function Dg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Ug(i,t,e){return i!==t?(e-i)/(t-i):0}function qr(i,t,e){return(1-e)*i+e*t}function Ng(i,t,e,n){return qr(i,t,1-Math.exp(-e*n))}function Fg(i,t=1){return t-Math.abs(ph(i,t*2)-t)}function Og(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Bg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function zg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function kg(i,t){return i+Math.random()*(t-i)}function Hg(i){return i*(.5-Math.random())}function Vg(i){i!==void 0&&(j0=i);let t=j0+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Gg(i){return i*Xr}function Wg(i){return i*tr}function Xg(i){return(i&i-1)===0&&i!==0}function qg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Yg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function $g(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),d=r((t+n)/2),h=o((t-n)/2),u=r((t-n)/2),f=o((n-t)/2),g=r((n-t)/2);switch(s){case"XYX":i.set(a*d,c*h,c*u,a*l);break;case"YZY":i.set(c*u,a*d,c*h,a*l);break;case"ZXZ":i.set(c*h,c*u,a*d,a*l);break;case"XZX":i.set(a*d,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*d,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function wi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ve(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ts={DEG2RAD:Xr,RAD2DEG:tr,generateUUID:Di,clamp:En,euclideanModulo:ph,mapLinear:Dg,inverseLerp:Ug,lerp:qr,damp:Ng,pingpong:Fg,smoothstep:Og,smootherstep:Bg,randInt:zg,randFloat:kg,randFloatSpread:Hg,seededRandom:Vg,degToRad:Gg,radToDeg:Wg,isPowerOfTwo:Xg,ceilPowerOfTwo:qg,floorPowerOfTwo:Yg,setQuaternionFromProperEuler:$g,normalize:Ve,denormalize:wi};class Vt{constructor(t=0,e=0){Vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(En(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class we{constructor(t,e,n,s,o,r,a,c,l){we.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],f=n[5],g=n[8],w=s[0],p=s[3],m=s[6],y=s[1],M=s[4],T=s[7],U=s[2],D=s[5],I=s[8];return o[0]=r*w+a*y+c*U,o[3]=r*p+a*M+c*D,o[6]=r*m+a*T+c*I,o[1]=l*w+d*y+h*U,o[4]=l*p+d*M+h*D,o[7]=l*m+d*T+h*I,o[2]=u*w+f*y+g*U,o[5]=u*p+f*M+g*D,o[8]=u*m+f*T+g*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*r*d-e*a*l-n*o*d+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=d*r-a*l,u=a*c-d*o,f=l*o-r*c,g=e*h+n*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/g;return t[0]=h*w,t[1]=(s*l-d*n)*w,t[2]=(a*n-s*r)*w,t[3]=u*w,t[4]=(d*e-s*c)*w,t[5]=(s*o-a*e)*w,t[6]=f*w,t[7]=(n*c-l*e)*w,t[8]=(r*e-n*o)*w,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Tl.makeScale(t,e)),this}rotate(t){return this.premultiply(Tl.makeRotation(-t)),this}translate(t,e){return this.premultiply(Tl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Tl=new we;function zm(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Qr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zg(){const i=Qr("canvas");return i.style.display="block",i}const Q0={};function nc(i){i in Q0||(Q0[i]=!0,console.warn(i))}function Kg(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Jg(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function jg(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const tp=new we().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ep=new we().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Ir={[Bs]:{transfer:hc,primaries:uc,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[ve]:{transfer:nn,primaries:uc,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Sc]:{transfer:hc,primaries:fc,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(ep),fromReference:i=>i.applyMatrix3(tp)},[fh]:{transfer:nn,primaries:fc,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(ep),fromReference:i=>i.applyMatrix3(tp).convertLinearToSRGB()}},Qg=new Set([Bs,Sc]),ke={enabled:!0,_workingColorSpace:Bs,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Qg.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Ir[t].toReference,s=Ir[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Ir[i].primaries},getTransfer:function(i){return i===Cs?hc:Ir[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(Ir[t].luminanceCoefficients)}};function Xo(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Al(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let So;class t_{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{So===void 0&&(So=Qr("canvas")),So.width=t.width,So.height=t.height;const n=So.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=So}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Qr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Xo(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xo(e[n]/255)*255):e[n]=Xo(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let e_=0;class km{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=Di(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Rl(s[r].image)):o.push(Rl(s[r]))}else o=Rl(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Rl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?t_.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let n_=0;class Fn extends lo{constructor(t=Fn.DEFAULT_IMAGE,e=Fn.DEFAULT_MAPPING,n=Tn,s=Tn,o=xi,r=oo,a=yi,c=ss,l=Fn.DEFAULT_ANISOTROPY,d=Cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:n_++}),this.uuid=Di(),this.name="",this.source=new km(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new we,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Tm)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $e:t.x=t.x-Math.floor(t.x);break;case Tn:t.x=t.x<0?0:1;break;case Ed:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $e:t.y=t.y-Math.floor(t.y);break;case Tn:t.y=t.y<0?0:1;break;case Ed:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=Tm;Fn.DEFAULT_ANISOTROPY=1;class He{constructor(t=0,e=0,n=0,s=1){He.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],g=c[9],w=c[2],p=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-w)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+w)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,T=(f+1)/2,U=(m+1)/2,D=(d+u)/4,I=(h+w)/4,B=(g+p)/4;return M>T&&M>U?M<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(M),s=D/n,o=I/n):T>U?T<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(T),n=D/s,o=B/s):U<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(U),n=I/o,s=B/o),this.set(n,s,o,e),this}let y=Math.sqrt((p-g)*(p-g)+(h-w)*(h-w)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(h-w)/y,this.z=(u-d)/y,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class i_ extends lo{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new He(0,0,t,e),this.scissorTest=!1,this.viewport=new He(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Fn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new km(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ns extends i_{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Hm extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=li,this.minFilter=li,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class s_ extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=li,this.minFilter=li,this.wrapR=Tn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ns{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3];const u=o[r+0],f=o[r+1],g=o[r+2],w=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=w;return}if(h!==w||c!==u||l!==f||d!==g){let p=1-a;const m=c*u+l*f+d*g+h*w,y=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const U=Math.sqrt(M),D=Math.atan2(U,m*y);p=Math.sin(p*D)/U,a=Math.sin(a*D)/U}const T=a*y;if(c=c*p+u*T,l=l*p+f*T,d=d*p+g*T,h=h*p+w*T,p===1-a){const U=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=U,l*=U,d*=U,h*=U}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=o[r],u=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+d*h+c*f-l*u,t[e+1]=c*g+d*u+l*h-a*f,t[e+2]=l*g+d*f+a*u-c*h,t[e+3]=d*g-a*h-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),h=a(o/2),u=c(n/2),f=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=u*d*h+l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h+u*f*g;break;case"YZX":this._x=u*d*h+l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h-u*f*g;break;case"XZY":this._x=u*d*h-l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],d=e[6],h=e[10],u=n+a+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(d-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(En(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+r*a+s*l-o*c,this._y=s*d+r*c+o*a-n*l,this._z=o*d+r*l+n*c-s*a,this._w=r*d-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),h=Math.sin((1-e)*d)/l,u=Math.sin(e*d)/l;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=o*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(np.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(np.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),d=2*(a*e-o*s),h=2*(o*n-r*e);return this.x=e+c*l+r*h-a*d,this.y=n+c*d+a*l-o*h,this.z=s+c*h+o*d-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Cl.copy(this).projectOnVector(t),this.sub(Cl)}reflect(t){return this.sub(Cl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(En(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Cl=new N,np=new ns;class sa{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,fi):fi.fromBufferAttribute(o,r),fi.applyMatrix4(t.matrixWorld),this.expandByPoint(fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),xa.copy(n.boundingBox)),xa.applyMatrix4(t.matrixWorld),this.union(xa)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,fi),fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Lr),wa.subVectors(this.max,Lr),bo.subVectors(t.a,Lr),Eo.subVectors(t.b,Lr),To.subVectors(t.c,Lr),hs.subVectors(Eo,bo),us.subVectors(To,Eo),qs.subVectors(bo,To);let e=[0,-hs.z,hs.y,0,-us.z,us.y,0,-qs.z,qs.y,hs.z,0,-hs.x,us.z,0,-us.x,qs.z,0,-qs.x,-hs.y,hs.x,0,-us.y,us.x,0,-qs.y,qs.x,0];return!Pl(e,bo,Eo,To,wa)||(e=[1,0,0,0,1,0,0,0,1],!Pl(e,bo,Eo,To,wa))?!1:(ya.crossVectors(hs,us),e=[ya.x,ya.y,ya.z],Pl(e,bo,Eo,To,wa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Gi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Gi=[new N,new N,new N,new N,new N,new N,new N,new N],fi=new N,xa=new sa,bo=new N,Eo=new N,To=new N,hs=new N,us=new N,qs=new N,Lr=new N,wa=new N,ya=new N,Ys=new N;function Pl(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Ys.fromArray(i,o);const a=s.x*Math.abs(Ys.x)+s.y*Math.abs(Ys.y)+s.z*Math.abs(Ys.z),c=t.dot(Ys),l=e.dot(Ys),d=n.dot(Ys);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const o_=new sa,Dr=new N,Il=new N;class mh{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):o_.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Dr.subVectors(t,this.center);const e=Dr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Dr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Il.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Dr.copy(t.center).add(Il)),this.expandByPoint(Dr.copy(t.center).sub(Il))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Wi=new N,Ll=new N,Ma=new N,fs=new N,Dl=new N,Sa=new N,Ul=new N;class r_{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wi.copy(this.origin).addScaledVector(this.direction,e),Wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ll.copy(t).add(e).multiplyScalar(.5),Ma.copy(e).sub(t).normalize(),fs.copy(this.origin).sub(Ll);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Ma),a=fs.dot(this.direction),c=-fs.dot(Ma),l=fs.lengthSq(),d=Math.abs(1-r*r);let h,u,f,g;if(d>0)if(h=r*c-a,u=r*a-c,g=o*d,h>=0)if(u>=-g)if(u<=g){const w=1/d;h*=w,u*=w,f=h*(h+r*u+2*a)+u*(r*h+u+2*c)+l}else u=o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;else u=-o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;else u<=-g?(h=Math.max(0,-(-r*o+a)),u=h>0?-o:Math.min(Math.max(-o,-c),o),f=-h*h+u*(u+2*c)+l):u<=g?(h=0,u=Math.min(Math.max(-o,-c),o),f=u*(u+2*c)+l):(h=Math.max(0,-(r*o+a)),u=h>0?o:Math.min(Math.max(-o,-c),o),f=-h*h+u*(u+2*c)+l);else u=r>0?-o:o,h=Math.max(0,-(r*u+a)),f=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Ll).addScaledVector(Ma,u),f}intersectSphere(t,e){Wi.subVectors(t.center,this.origin);const n=Wi.dot(this.direction),s=Wi.dot(Wi)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),d>=0?(o=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(o=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Wi)!==null}intersectTriangle(t,e,n,s,o){Dl.subVectors(e,t),Sa.subVectors(n,t),Ul.crossVectors(Dl,Sa);let r=this.direction.dot(Ul),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;fs.subVectors(this.origin,t);const c=a*this.direction.dot(Sa.crossVectors(fs,Sa));if(c<0)return null;const l=a*this.direction.dot(Dl.cross(fs));if(l<0||c+l>r)return null;const d=-a*fs.dot(Ul);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class We{constructor(t,e,n,s,o,r,a,c,l,d,h,u,f,g,w,p){We.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,d,h,u,f,g,w,p)}set(t,e,n,s,o,r,a,c,l,d,h,u,f,g,w,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=d,m[10]=h,m[14]=u,m[3]=f,m[7]=g,m[11]=w,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new We().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Ao.setFromMatrixColumn(t,0).length(),o=1/Ao.setFromMatrixColumn(t,1).length(),r=1/Ao.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const u=r*d,f=r*h,g=a*d,w=a*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=f+g*l,e[5]=u-w*l,e[9]=-a*c,e[2]=w-u*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*d,f=c*h,g=l*d,w=l*h;e[0]=u+w*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*h,e[5]=r*d,e[9]=-a,e[2]=f*a-g,e[6]=w+u*a,e[10]=r*c}else if(t.order==="ZXY"){const u=c*d,f=c*h,g=l*d,w=l*h;e[0]=u-w*a,e[4]=-r*h,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*d,e[9]=w-u*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const u=r*d,f=r*h,g=a*d,w=a*h;e[0]=c*d,e[4]=g*l-f,e[8]=u*l+w,e[1]=c*h,e[5]=w*l+u,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,f=r*l,g=a*c,w=a*l;e[0]=c*d,e[4]=w-u*h,e[8]=g*h+f,e[1]=h,e[5]=r*d,e[9]=-a*d,e[2]=-l*d,e[6]=f*h+g,e[10]=u-w*h}else if(t.order==="XZY"){const u=r*c,f=r*l,g=a*c,w=a*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=u*h+w,e[5]=r*d,e[9]=f*h-g,e[2]=g*h-f,e[6]=a*d,e[10]=w*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(a_,t,c_)}lookAt(t,e,n){const s=this.elements;return Qn.subVectors(t,e),Qn.lengthSq()===0&&(Qn.z=1),Qn.normalize(),ps.crossVectors(n,Qn),ps.lengthSq()===0&&(Math.abs(n.z)===1?Qn.x+=1e-4:Qn.z+=1e-4,Qn.normalize(),ps.crossVectors(n,Qn)),ps.normalize(),ba.crossVectors(Qn,ps),s[0]=ps.x,s[4]=ba.x,s[8]=Qn.x,s[1]=ps.y,s[5]=ba.y,s[9]=Qn.y,s[2]=ps.z,s[6]=ba.z,s[10]=Qn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],f=n[13],g=n[2],w=n[6],p=n[10],m=n[14],y=n[3],M=n[7],T=n[11],U=n[15],D=s[0],I=s[4],B=s[8],tt=s[12],x=s[1],E=s[5],F=s[9],z=s[13],V=s[2],q=s[6],G=s[10],nt=s[14],K=s[3],_t=s[7],Rt=s[11],It=s[15];return o[0]=r*D+a*x+c*V+l*K,o[4]=r*I+a*E+c*q+l*_t,o[8]=r*B+a*F+c*G+l*Rt,o[12]=r*tt+a*z+c*nt+l*It,o[1]=d*D+h*x+u*V+f*K,o[5]=d*I+h*E+u*q+f*_t,o[9]=d*B+h*F+u*G+f*Rt,o[13]=d*tt+h*z+u*nt+f*It,o[2]=g*D+w*x+p*V+m*K,o[6]=g*I+w*E+p*q+m*_t,o[10]=g*B+w*F+p*G+m*Rt,o[14]=g*tt+w*z+p*nt+m*It,o[3]=y*D+M*x+T*V+U*K,o[7]=y*I+M*E+T*q+U*_t,o[11]=y*B+M*F+T*G+U*Rt,o[15]=y*tt+M*z+T*nt+U*It,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],d=t[2],h=t[6],u=t[10],f=t[14],g=t[3],w=t[7],p=t[11],m=t[15];return g*(+o*c*h-s*l*h-o*a*u+n*l*u+s*a*f-n*c*f)+w*(+e*c*f-e*l*u+o*r*u-s*r*f+s*l*d-o*c*d)+p*(+e*l*h-e*a*f-o*r*h+n*r*f+o*a*d-n*l*d)+m*(-s*a*d-e*c*h+e*a*u+s*r*h-n*r*u+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=t[9],u=t[10],f=t[11],g=t[12],w=t[13],p=t[14],m=t[15],y=h*p*l-w*u*l+w*c*f-a*p*f-h*c*m+a*u*m,M=g*u*l-d*p*l-g*c*f+r*p*f+d*c*m-r*u*m,T=d*w*l-g*h*l+g*a*f-r*w*f-d*a*m+r*h*m,U=g*h*c-d*w*c-g*a*u+r*w*u+d*a*p-r*h*p,D=e*y+n*M+s*T+o*U;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/D;return t[0]=y*I,t[1]=(w*u*o-h*p*o-w*s*f+n*p*f+h*s*m-n*u*m)*I,t[2]=(a*p*o-w*c*o+w*s*l-n*p*l-a*s*m+n*c*m)*I,t[3]=(h*c*o-a*u*o-h*s*l+n*u*l+a*s*f-n*c*f)*I,t[4]=M*I,t[5]=(d*p*o-g*u*o+g*s*f-e*p*f-d*s*m+e*u*m)*I,t[6]=(g*c*o-r*p*o-g*s*l+e*p*l+r*s*m-e*c*m)*I,t[7]=(r*u*o-d*c*o+d*s*l-e*u*l-r*s*f+e*c*f)*I,t[8]=T*I,t[9]=(g*h*o-d*w*o-g*n*f+e*w*f+d*n*m-e*h*m)*I,t[10]=(r*w*o-g*a*o+g*n*l-e*w*l-r*n*m+e*a*m)*I,t[11]=(d*a*o-r*h*o-d*n*l+e*h*l+r*n*f-e*a*f)*I,t[12]=U*I,t[13]=(d*w*s-g*h*s+g*n*u-e*w*u-d*n*p+e*h*p)*I,t[14]=(g*a*s-r*w*s-g*n*c+e*w*c+r*n*p-e*a*p)*I,t[15]=(r*h*s-d*a*s+d*n*c-e*h*c-r*n*u+e*a*u)*I,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,d=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*r,0,l*c-s*a,d*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,d=r+r,h=a+a,u=o*l,f=o*d,g=o*h,w=r*d,p=r*h,m=a*h,y=c*l,M=c*d,T=c*h,U=n.x,D=n.y,I=n.z;return s[0]=(1-(w+m))*U,s[1]=(f+T)*U,s[2]=(g-M)*U,s[3]=0,s[4]=(f-T)*D,s[5]=(1-(u+m))*D,s[6]=(p+y)*D,s[7]=0,s[8]=(g+M)*I,s[9]=(p-y)*I,s[10]=(1-(u+w))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=Ao.set(s[0],s[1],s[2]).length();const r=Ao.set(s[4],s[5],s[6]).length(),a=Ao.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],pi.copy(this);const l=1/o,d=1/r,h=1/a;return pi.elements[0]*=l,pi.elements[1]*=l,pi.elements[2]*=l,pi.elements[4]*=d,pi.elements[5]*=d,pi.elements[6]*=d,pi.elements[8]*=h,pi.elements[9]*=h,pi.elements[10]*=h,e.setFromRotationMatrix(pi),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Qi){const c=this.elements,l=2*o/(e-t),d=2*o/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s);let f,g;if(a===Qi)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===pc)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Qi){const c=this.elements,l=1/(e-t),d=1/(n-s),h=1/(r-o),u=(e+t)*l,f=(n+s)*d;let g,w;if(a===Qi)g=(r+o)*h,w=-2*h;else if(a===pc)g=o*h,w=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=w,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Ao=new N,pi=new We,a_=new N(0,0,0),c_=new N(1,1,1),ps=new N,ba=new N,Qn=new N,ip=new We,sp=new ns;class Ui{constructor(t=0,e=0,n=0,s=Ui.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(En(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-En(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(En(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-En(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(En(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-En(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return ip.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ip,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sp.setFromEuler(this),this.setFromQuaternion(sp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ui.DEFAULT_ORDER="XYZ";class Vm{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let l_=0;const op=new N,Ro=new ns,Xi=new We,Ea=new N,Ur=new N,d_=new N,h_=new ns,rp=new N(1,0,0),ap=new N(0,1,0),cp=new N(0,0,1),lp={type:"added"},u_={type:"removed"},Co={type:"childadded",child:null},Nl={type:"childremoved",child:null};class gn extends lo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=gn.DEFAULT_UP.clone();const t=new N,e=new Ui,n=new ns,s=new N(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new we}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ro.setFromAxisAngle(t,e),this.quaternion.multiply(Ro),this}rotateOnWorldAxis(t,e){return Ro.setFromAxisAngle(t,e),this.quaternion.premultiply(Ro),this}rotateX(t){return this.rotateOnAxis(rp,t)}rotateY(t){return this.rotateOnAxis(ap,t)}rotateZ(t){return this.rotateOnAxis(cp,t)}translateOnAxis(t,e){return op.copy(t).applyQuaternion(this.quaternion),this.position.add(op.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(rp,t)}translateY(t){return this.translateOnAxis(ap,t)}translateZ(t){return this.translateOnAxis(cp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ea.copy(t):Ea.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Ur,Ea,this.up):Xi.lookAt(Ea,Ur,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),Ro.setFromRotationMatrix(Xi),this.quaternion.premultiply(Ro.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(lp),Co.child=t,this.dispatchEvent(Co),Co.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(u_),Nl.child=t,this.dispatchEvent(Nl),Nl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(lp),Co.child=t,this.dispatchEvent(Co),Co.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,d_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,h_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];o(t.shapes,h)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}gn.DEFAULT_UP=new N(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mi=new N,qi=new N,Fl=new N,Yi=new N,Po=new N,Io=new N,dp=new N,Ol=new N,Bl=new N,zl=new N,kl=new He,Hl=new He,Vl=new He;class ci{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),mi.subVectors(t,e),s.cross(mi);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){mi.subVectors(s,e),qi.subVectors(n,e),Fl.subVectors(t,e);const r=mi.dot(mi),a=mi.dot(qi),c=mi.dot(Fl),l=qi.dot(qi),d=qi.dot(Fl),h=r*l-a*a;if(h===0)return o.set(0,0,0),null;const u=1/h,f=(l*c-a*d)*u,g=(r*d-a*c)*u;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,Yi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Yi.x),c.addScaledVector(r,Yi.y),c.addScaledVector(a,Yi.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return kl.setScalar(0),Hl.setScalar(0),Vl.setScalar(0),kl.fromBufferAttribute(t,e),Hl.fromBufferAttribute(t,n),Vl.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(kl,o.x),r.addScaledVector(Hl,o.y),r.addScaledVector(Vl,o.z),r}static isFrontFacing(t,e,n,s){return mi.subVectors(n,e),qi.subVectors(t,e),mi.cross(qi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),mi.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ci.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ci.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return ci.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return ci.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ci.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;Po.subVectors(s,n),Io.subVectors(o,n),Ol.subVectors(t,n);const c=Po.dot(Ol),l=Io.dot(Ol);if(c<=0&&l<=0)return e.copy(n);Bl.subVectors(t,s);const d=Po.dot(Bl),h=Io.dot(Bl);if(d>=0&&h<=d)return e.copy(s);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return r=c/(c-d),e.copy(n).addScaledVector(Po,r);zl.subVectors(t,o);const f=Po.dot(zl),g=Io.dot(zl);if(g>=0&&f<=g)return e.copy(o);const w=f*l-c*g;if(w<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Io,a);const p=d*g-f*h;if(p<=0&&h-d>=0&&f-g>=0)return dp.subVectors(o,s),a=(h-d)/(h-d+(f-g)),e.copy(s).addScaledVector(dp,a);const m=1/(p+w+u);return r=w*m,a=u*m,e.copy(n).addScaledVector(Po,r).addScaledVector(Io,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Gm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ms={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function Gl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class de{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ke.workingColorSpace){return this.r=t,this.g=e,this.b=n,ke.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ke.workingColorSpace){if(t=ph(t,1),e=En(e,0,1),n=En(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Gl(r,o,t+1/3),this.g=Gl(r,o,t),this.b=Gl(r,o,t-1/3)}return ke.toWorkingColorSpace(this,s),this}setStyle(t,e=ve){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){const n=Gm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xo(t.r),this.g=Xo(t.g),this.b=Xo(t.b),this}copyLinearToSRGB(t){return this.r=Al(t.r),this.g=Al(t.g),this.b=Al(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return ke.fromWorkingColorSpace(Nn.copy(this),t),Math.round(En(Nn.r*255,0,255))*65536+Math.round(En(Nn.g*255,0,255))*256+Math.round(En(Nn.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ke.workingColorSpace){ke.fromWorkingColorSpace(Nn.copy(this),e);const n=Nn.r,s=Nn.g,o=Nn.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const d=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=d<=.5?h/(r+a):h/(2-r-a),r){case n:c=(s-o)/h+(s<o?6:0);break;case s:c=(o-n)/h+2;break;case o:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=ke.workingColorSpace){return ke.fromWorkingColorSpace(Nn.copy(this),e),t.r=Nn.r,t.g=Nn.g,t.b=Nn.b,t}getStyle(t=ve){ke.fromWorkingColorSpace(Nn.copy(this),t);const e=Nn.r,n=Nn.g,s=Nn.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ms),this.setHSL(ms.h+t,ms.s+e,ms.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ms),t.getHSL(Ta);const n=qr(ms.h,Ta.h,e),s=qr(ms.s,Ta.s,e),o=qr(ms.l,Ta.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Nn=new de;de.NAMES=Gm;let f_=0;class sr extends lo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f_++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=Go,this.side=Us,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pd,this.blendDst=md,this.blendEquation=io,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=Zo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=K0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mo,this.stencilZFail=Mo,this.stencilZPass=Mo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Go&&(n.blending=this.blending),this.side!==Us&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pd&&(n.blendSrc=this.blendSrc),this.blendDst!==md&&(n.blendDst=this.blendDst),this.blendEquation!==io&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==K0&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ne extends sr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=bm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const pn=new N,Aa=new Vt;class di{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qd,this.updateRanges=[],this.gpuType=ji,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Aa.fromBufferAttribute(this,e),Aa.applyMatrix3(t),this.setXY(e,Aa.x,Aa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix3(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyMatrix4(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.applyNormalMatrix(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)pn.fromBufferAttribute(this,e),pn.transformDirection(t),this.setXYZ(e,pn.x,pn.y,pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=wi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=wi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=wi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=wi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array),o=Ve(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Qd&&(t.usage=this.usage),t}}class Wm extends di{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Xm extends di{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Xe extends di{constructor(t,e,n){super(new Float32Array(t),e,n)}}let p_=0;const ri=new We,Wl=new gn,Lo=new N,ti=new sa,Nr=new sa,Sn=new N;class Rn extends lo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p_++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zm(t)?Xm:Wm)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new we().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ri.makeRotationFromQuaternion(t),this.applyMatrix4(ri),this}rotateX(t){return ri.makeRotationX(t),this.applyMatrix4(ri),this}rotateY(t){return ri.makeRotationY(t),this.applyMatrix4(ri),this}rotateZ(t){return ri.makeRotationZ(t),this.applyMatrix4(ri),this}translate(t,e,n){return ri.makeTranslation(t,e,n),this.applyMatrix4(ri),this}scale(t,e,n){return ri.makeScale(t,e,n),this.applyMatrix4(ri),this}lookAt(t){return Wl.lookAt(t),Wl.updateMatrix(),this.applyMatrix4(Wl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Lo).negate(),this.translate(Lo.x,Lo.y,Lo.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];e.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new Xe(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new sa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];ti.setFromBufferAttribute(o),this.morphTargetsRelative?(Sn.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(Sn),Sn.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(Sn)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new mh);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(ti.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(Sn.addVectors(ti.min,Nr.min),ti.expandByPoint(Sn),Sn.addVectors(ti.max,Nr.max),ti.expandByPoint(Sn)):(ti.expandByPoint(Nr.min),ti.expandByPoint(Nr.max))}ti.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Sn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Sn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Sn.fromBufferAttribute(a,l),c&&(Lo.fromBufferAttribute(t,l),Sn.add(Lo)),s=Math.max(s,n.distanceToSquared(Sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new di(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let B=0;B<n.count;B++)a[B]=new N,c[B]=new N;const l=new N,d=new N,h=new N,u=new Vt,f=new Vt,g=new Vt,w=new N,p=new N;function m(B,tt,x){l.fromBufferAttribute(n,B),d.fromBufferAttribute(n,tt),h.fromBufferAttribute(n,x),u.fromBufferAttribute(o,B),f.fromBufferAttribute(o,tt),g.fromBufferAttribute(o,x),d.sub(l),h.sub(l),f.sub(u),g.sub(u);const E=1/(f.x*g.y-g.x*f.y);isFinite(E)&&(w.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(E),p.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(E),a[B].add(w),a[tt].add(w),a[x].add(w),c[B].add(p),c[tt].add(p),c[x].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let B=0,tt=y.length;B<tt;++B){const x=y[B],E=x.start,F=x.count;for(let z=E,V=E+F;z<V;z+=3)m(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const M=new N,T=new N,U=new N,D=new N;function I(B){U.fromBufferAttribute(s,B),D.copy(U);const tt=a[B];M.copy(tt),M.sub(U.multiplyScalar(U.dot(tt))).normalize(),T.crossVectors(D,tt);const E=T.dot(c[B])<0?-1:1;r.setXYZW(B,M.x,M.y,M.z,E)}for(let B=0,tt=y.length;B<tt;++B){const x=y[B],E=x.start,F=x.count;for(let z=E,V=E+F;z<V;z+=3)I(t.getX(z+0)),I(t.getX(z+1)),I(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new di(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);const s=new N,o=new N,r=new N,a=new N,c=new N,l=new N,d=new N,h=new N;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),w=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,w),r.fromBufferAttribute(e,p),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,w),l.fromBufferAttribute(n,p),a.add(d),c.add(d),l.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(w,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Sn.fromBufferAttribute(t,e),Sn.normalize(),t.setXYZ(e,Sn.x,Sn.y,Sn.z)}toNonIndexed(){function t(a,c){const l=a.array,d=a.itemSize,h=a.normalized,u=new l.constructor(c.length*d);let f=0,g=0;for(let w=0,p=c.length;w<p;w++){a.isInterleavedBufferAttribute?f=c[w]*a.data.stride+a.offset:f=c[w]*d;for(let m=0;m<d;m++)u[g++]=l[f++]}return new di(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Rn,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=t(u,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(t.data))}d.length>0&&(s[c]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(e))}const o=t.morphAttributes;for(const l in o){const d=[],h=o[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,d=r.length;l<d;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hp=new We,$s=new r_,Ra=new mh,up=new N,Ca=new N,Pa=new N,Ia=new N,Xl=new N,La=new N,fp=new N,Da=new N;class _ extends gn{constructor(t=new Rn,e=new Ne){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){La.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const d=a[c],h=o[c];d!==0&&(Xl.fromBufferAttribute(h,t),r?La.addScaledVector(Xl,d):La.addScaledVector(Xl.sub(e),d))}e.add(La)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ra.copy(n.boundingSphere),Ra.applyMatrix4(o),$s.copy(t.ray).recast(t.near),!(Ra.containsPoint($s.origin)===!1&&($s.intersectSphere(Ra,up)===null||$s.origin.distanceToSquared(up)>(t.far-t.near)**2))&&(hp.copy(o).invert(),$s.copy(t.ray).applyMatrix4(hp),!(n.boundingBox!==null&&$s.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$s)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,d=o.attributes.uv1,h=o.attributes.normal,u=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,w=u.length;g<w;g++){const p=u[g],m=r[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let T=y,U=M;T<U;T+=3){const D=a.getX(T),I=a.getX(T+1),B=a.getX(T+2);s=Ua(this,m,t,n,l,d,h,D,I,B),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),w=Math.min(a.count,f.start+f.count);for(let p=g,m=w;p<m;p+=3){const y=a.getX(p),M=a.getX(p+1),T=a.getX(p+2);s=Ua(this,r,t,n,l,d,h,y,M,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,w=u.length;g<w;g++){const p=u[g],m=r[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let T=y,U=M;T<U;T+=3){const D=T,I=T+1,B=T+2;s=Ua(this,m,t,n,l,d,h,D,I,B),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),w=Math.min(c.count,f.start+f.count);for(let p=g,m=w;p<m;p+=3){const y=p,M=p+1,T=p+2;s=Ua(this,r,t,n,l,d,h,y,M,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function m_(i,t,e,n,s,o,r,a){let c;if(t.side===Zn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===Us,a),c===null)return null;Da.copy(a),Da.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Da);return l<e.near||l>e.far?null:{distance:l,point:Da.clone(),object:i}}function Ua(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Ca),i.getVertexPosition(c,Pa),i.getVertexPosition(l,Ia);const d=m_(i,t,e,n,Ca,Pa,Ia,fp);if(d){const h=new N;ci.getBarycoord(fp,Ca,Pa,Ia,h),s&&(d.uv=ci.getInterpolatedAttribute(s,a,c,l,h,new Vt)),o&&(d.uv1=ci.getInterpolatedAttribute(o,a,c,l,h,new Vt)),r&&(d.normal=ci.getInterpolatedAttribute(r,a,c,l,h,new N),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new N,materialIndex:0};ci.getNormal(Ca,Pa,Ia,u.normal),d.face=u,d.barycoord=h}return d}class Y extends Rn{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new Xe(l,3)),this.setAttribute("normal",new Xe(d,3)),this.setAttribute("uv",new Xe(h,2));function g(w,p,m,y,M,T,U,D,I,B,tt){const x=T/I,E=U/B,F=T/2,z=U/2,V=D/2,q=I+1,G=B+1;let nt=0,K=0;const _t=new N;for(let Rt=0;Rt<G;Rt++){const It=Rt*E-z;for(let ee=0;ee<q;ee++){const ie=ee*x-F;_t[w]=ie*y,_t[p]=It*M,_t[m]=V,l.push(_t.x,_t.y,_t.z),_t[w]=0,_t[p]=0,_t[m]=D>0?1:-1,d.push(_t.x,_t.y,_t.z),h.push(ee/I),h.push(1-Rt/B),nt+=1}}for(let Rt=0;Rt<B;Rt++)for(let It=0;It<I;It++){const ee=u+It+q*Rt,ie=u+It+q*(Rt+1),st=u+(It+1)+q*(Rt+1),xt=u+(It+1)+q*Rt;c.push(ee,ie,xt),c.push(ie,st,xt),K+=6}a.addGroup(f,K,tt),f+=K,u+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Y(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function er(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Xn(i){const t={};for(let e=0;e<i.length;e++){const n=er(i[e]);for(const s in n)t[s]=n[s]}return t}function g_(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function qm(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ke.workingColorSpace}const Ym={clone:er,merge:Xn};var __=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ni extends sr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=__,this.fragmentShader=v_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=er(t.uniforms),this.uniformsGroups=g_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class $m extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Qi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const gs=new N,pp=new Vt,mp=new Vt;class qn extends $m{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=tr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Xr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return tr*2*Math.atan(Math.tan(Xr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(gs.x,gs.y).multiplyScalar(-t/gs.z),gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(gs.x,gs.y).multiplyScalar(-t/gs.z)}getViewSize(t,e){return this.getViewBounds(t,pp,mp),e.subVectors(mp,pp)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Xr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Do=-90,Uo=1;class x_ extends gn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new qn(Do,Uo,t,e);s.layers=this.layers,this.add(s);const o=new qn(Do,Uo,t,e);o.layers=this.layers,this.add(o);const r=new qn(Do,Uo,t,e);r.layers=this.layers,this.add(r);const a=new qn(Do,Uo,t,e);a.layers=this.layers,this.add(a);const c=new qn(Do,Uo,t,e);c.layers=this.layers,this.add(c);const l=new qn(Do,Uo,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Qi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===pc)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const w=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=w,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(h,u,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Zm extends Fn{constructor(t,e,n,s,o,r,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:Ko,super(t,e,n,s,o,r,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class w_ extends Ns{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zm(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Y(5,5,5),o=new Ni({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zn,blending:Ps});o.uniforms.tEquirect.value=e;const r=new _(s,o),a=e.minFilter;return e.minFilter===oo&&(e.minFilter=xi),new x_(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const ql=new N,y_=new N,M_=new we;class As{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ql.subVectors(n,e).cross(y_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ql),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||M_.getNormalMatrix(t),s=this.coplanarPoint(ql).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Zs=new mh,Na=new N;class gh{constructor(t=new As,e=new As,n=new As,s=new As,o=new As,r=new As){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Qi){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],d=s[5],h=s[6],u=s[7],f=s[8],g=s[9],w=s[10],p=s[11],m=s[12],y=s[13],M=s[14],T=s[15];if(n[0].setComponents(c-o,u-l,p-f,T-m).normalize(),n[1].setComponents(c+o,u+l,p+f,T+m).normalize(),n[2].setComponents(c+r,u+d,p+g,T+y).normalize(),n[3].setComponents(c-r,u-d,p-g,T-y).normalize(),n[4].setComponents(c-a,u-h,p-w,T-M).normalize(),e===Qi)n[5].setComponents(c+a,u+h,p+w,T+M).normalize();else if(e===pc)n[5].setComponents(a,h,w,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(t){return Zs.center.set(0,0,0),Zs.radius=.7071067811865476,Zs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Na.x=s.normal.x>0?t.max.x:t.min.x,Na.y=s.normal.y>0?t.max.y:t.min.y,Na.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Na)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Km(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function S_(i){const t=new WeakMap;function e(a,c){const l=a.array,d=a.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const d=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],w=h[f];w.start<=g.start+g.count+1?g.count=Math.max(g.count,w.start+w.count-g.start):(++u,h[u]=w)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const w=h[f];i.bufferSubData(l,w.start*d.BYTES_PER_ELEMENT,d,w.start,w.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class Ee extends Rn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,h=t/a,u=e/c,f=[],g=[],w=[],p=[];for(let m=0;m<d;m++){const y=m*u-r;for(let M=0;M<l;M++){const T=M*h-o;g.push(T,-y,0),w.push(0,0,1),p.push(M/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){const M=y+l*m,T=y+l*(m+1),U=y+1+l*(m+1),D=y+1+l*m;f.push(M,T,D),f.push(T,U,D)}this.setIndex(f),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(w,3)),this.setAttribute("uv",new Xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.width,t.height,t.widthSegments,t.heightSegments)}}var b_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E_=`#ifdef USE_ALPHAHASH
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
#endif`,T_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P_=`#ifdef USE_AOMAP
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
#endif`,I_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L_=`#ifdef USE_BATCHING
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
#endif`,D_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O_=`#ifdef USE_IRIDESCENCE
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
#endif`,B_=`#ifdef USE_BUMPMAP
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
#endif`,z_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,k_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,G_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,W_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,X_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,q_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Y_=`#define PI 3.141592653589793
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
} // validated`,$_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Z_=`vec3 transformedNormal = objectNormal;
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
#endif`,K_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,J_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,j_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Q_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,t2="gl_FragColor = linearToOutputTexel( gl_FragColor );",e2=`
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
}`,n2=`#ifdef USE_ENVMAP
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
#endif`,i2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,s2=`#ifdef USE_ENVMAP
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
#endif`,o2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r2=`#ifdef USE_ENVMAP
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
#endif`,a2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,c2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h2=`#ifdef USE_GRADIENTMAP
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
}`,u2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,p2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,m2=`uniform bool receiveShadow;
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
#endif`,g2=`#ifdef USE_ENVMAP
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
#endif`,_2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,v2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,x2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,w2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y2=`PhysicalMaterial material;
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
#endif`,M2=`struct PhysicalMaterial {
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
}`,S2=`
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
#endif`,b2=`#if defined( RE_IndirectDiffuse )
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
#endif`,E2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,P2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,I2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D2=`#if defined( USE_POINTS_UV )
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
#endif`,U2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,N2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,B2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z2=`#ifdef USE_MORPHTARGETS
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
#endif`,k2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,V2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,G2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,q2=`#ifdef USE_NORMALMAP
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
#endif`,Y2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Z2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,J2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,j2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Q2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ev=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,iv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ov=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,av=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cv=`float getShadowMask() {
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
}`,lv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,dv=`#ifdef USE_SKINNING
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
#endif`,hv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,uv=`#ifdef USE_SKINNING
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
#endif`,fv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_v=`#ifdef USE_TRANSMISSION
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
#endif`,vv=`#ifdef USE_TRANSMISSION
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bv=`uniform sampler2D t2D;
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
}`,Ev=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Av=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cv=`#include <common>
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
}`,Pv=`#if DEPTH_PACKING == 3200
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
}`,Iv=`#define DISTANCE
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
}`,Lv=`#define DISTANCE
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
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nv=`uniform float scale;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Ov=`#include <common>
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
}`,Bv=`uniform vec3 diffuse;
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
}`,zv=`#define LAMBERT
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
}`,kv=`#define LAMBERT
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
}`,Hv=`#define MATCAP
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
}`,Vv=`#define MATCAP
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
}`,Gv=`#define NORMAL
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
}`,Wv=`#define NORMAL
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
}`,Xv=`#define PHONG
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
}`,qv=`#define PHONG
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
}`,Yv=`#define STANDARD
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
}`,$v=`#define STANDARD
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
}`,Zv=`#define TOON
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
}`,Kv=`#define TOON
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
}`,Jv=`uniform float size;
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
}`,jv=`uniform vec3 diffuse;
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
}`,Qv=`#include <common>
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
}`,tx=`uniform vec3 color;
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
}`,ex=`uniform float rotation;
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
}`,nx=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:b_,alphahash_pars_fragment:E_,alphamap_fragment:T_,alphamap_pars_fragment:A_,alphatest_fragment:R_,alphatest_pars_fragment:C_,aomap_fragment:P_,aomap_pars_fragment:I_,batching_pars_vertex:L_,batching_vertex:D_,begin_vertex:U_,beginnormal_vertex:N_,bsdfs:F_,iridescence_fragment:O_,bumpmap_pars_fragment:B_,clipping_planes_fragment:z_,clipping_planes_pars_fragment:k_,clipping_planes_pars_vertex:H_,clipping_planes_vertex:V_,color_fragment:G_,color_pars_fragment:W_,color_pars_vertex:X_,color_vertex:q_,common:Y_,cube_uv_reflection_fragment:$_,defaultnormal_vertex:Z_,displacementmap_pars_vertex:K_,displacementmap_vertex:J_,emissivemap_fragment:j_,emissivemap_pars_fragment:Q_,colorspace_fragment:t2,colorspace_pars_fragment:e2,envmap_fragment:n2,envmap_common_pars_fragment:i2,envmap_pars_fragment:s2,envmap_pars_vertex:o2,envmap_physical_pars_fragment:g2,envmap_vertex:r2,fog_vertex:a2,fog_pars_vertex:c2,fog_fragment:l2,fog_pars_fragment:d2,gradientmap_pars_fragment:h2,lightmap_pars_fragment:u2,lights_lambert_fragment:f2,lights_lambert_pars_fragment:p2,lights_pars_begin:m2,lights_toon_fragment:_2,lights_toon_pars_fragment:v2,lights_phong_fragment:x2,lights_phong_pars_fragment:w2,lights_physical_fragment:y2,lights_physical_pars_fragment:M2,lights_fragment_begin:S2,lights_fragment_maps:b2,lights_fragment_end:E2,logdepthbuf_fragment:T2,logdepthbuf_pars_fragment:A2,logdepthbuf_pars_vertex:R2,logdepthbuf_vertex:C2,map_fragment:P2,map_pars_fragment:I2,map_particle_fragment:L2,map_particle_pars_fragment:D2,metalnessmap_fragment:U2,metalnessmap_pars_fragment:N2,morphinstance_vertex:F2,morphcolor_vertex:O2,morphnormal_vertex:B2,morphtarget_pars_vertex:z2,morphtarget_vertex:k2,normal_fragment_begin:H2,normal_fragment_maps:V2,normal_pars_fragment:G2,normal_pars_vertex:W2,normal_vertex:X2,normalmap_pars_fragment:q2,clearcoat_normal_fragment_begin:Y2,clearcoat_normal_fragment_maps:$2,clearcoat_pars_fragment:Z2,iridescence_pars_fragment:K2,opaque_fragment:J2,packing:j2,premultiplied_alpha_fragment:Q2,project_vertex:tv,dithering_fragment:ev,dithering_pars_fragment:nv,roughnessmap_fragment:iv,roughnessmap_pars_fragment:sv,shadowmap_pars_fragment:ov,shadowmap_pars_vertex:rv,shadowmap_vertex:av,shadowmask_pars_fragment:cv,skinbase_vertex:lv,skinning_pars_vertex:dv,skinning_vertex:hv,skinnormal_vertex:uv,specularmap_fragment:fv,specularmap_pars_fragment:pv,tonemapping_fragment:mv,tonemapping_pars_fragment:gv,transmission_fragment:_v,transmission_pars_fragment:vv,uv_pars_fragment:xv,uv_pars_vertex:wv,uv_vertex:yv,worldpos_vertex:Mv,background_vert:Sv,background_frag:bv,backgroundCube_vert:Ev,backgroundCube_frag:Tv,cube_vert:Av,cube_frag:Rv,depth_vert:Cv,depth_frag:Pv,distanceRGBA_vert:Iv,distanceRGBA_frag:Lv,equirect_vert:Dv,equirect_frag:Uv,linedashed_vert:Nv,linedashed_frag:Fv,meshbasic_vert:Ov,meshbasic_frag:Bv,meshlambert_vert:zv,meshlambert_frag:kv,meshmatcap_vert:Hv,meshmatcap_frag:Vv,meshnormal_vert:Gv,meshnormal_frag:Wv,meshphong_vert:Xv,meshphong_frag:qv,meshphysical_vert:Yv,meshphysical_frag:$v,meshtoon_vert:Zv,meshtoon_frag:Kv,points_vert:Jv,points_frag:jv,shadow_vert:Qv,shadow_frag:tx,sprite_vert:ex,sprite_frag:nx},Ot={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new we}},envmap:{envMap:{value:null},envMapRotation:{value:new we},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new we}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new we}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new we},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new we},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new we},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new we}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new we}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new we}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0},uvTransform:{value:new we}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new we},alphaMap:{value:null},alphaMapTransform:{value:new we},alphaTest:{value:0}}},Pi={basic:{uniforms:Xn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Xn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new de(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Xn([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Xn([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Xn([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new de(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Xn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Xn([Ot.points,Ot.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Xn([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Xn([Ot.common,Ot.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Xn([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Xn([Ot.sprite,Ot.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new we},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new we}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Xn([Ot.common,Ot.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Xn([Ot.lights,Ot.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};Pi.physical={uniforms:Xn([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new we},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new we},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new we},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new we},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new we},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new we},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new we},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new we},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new we},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new we},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new we},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new we}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const Fa={r:0,b:0,g:0},Ks=new Ui,ix=new We;function sx(i,t,e,n,s,o,r){const a=new de(0);let c=o===!0?0:1,l,d,h=null,u=0,f=null;function g(y){let M=y.isScene===!0?y.background:null;return M&&M.isTexture&&(M=(y.backgroundBlurriness>0?e:t).get(M)),M}function w(y){let M=!1;const T=g(y);T===null?m(a,c):T&&T.isColor&&(m(T,1),M=!0);const U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,r):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(y,M){const T=g(M);T&&(T.isCubeTexture||T.mapping===Mc)?(d===void 0&&(d=new _(new Y(1,1,1),new Ni({name:"BackgroundCubeMaterial",uniforms:er(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(U,D,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Ks.copy(M.backgroundRotation),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),d.material.uniforms.envMap.value=T,d.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(ix.makeRotationFromEuler(Ks)),d.material.toneMapped=ke.getTransfer(T.colorSpace)!==nn,(h!==T||u!==T.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,h=T,u=T.version,f=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new _(new Ee(2,2),new Ni({name:"BackgroundMaterial",uniforms:er(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Us,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ke.getTransfer(T.colorSpace)!==nn,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||u!==T.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,u=T.version,f=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,M){y.getRGB(Fa,qm(i)),n.buffers.color.setClear(Fa.r,Fa.g,Fa.b,M,r)}return{getClearColor:function(){return a},setClearColor:function(y,M=1){a.set(y),c=M,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:w,addToRenderList:p}}function ox(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let o=s,r=!1;function a(x,E,F,z,V){let q=!1;const G=h(z,F,E);o!==G&&(o=G,l(o.object)),q=f(x,z,F,V),q&&g(x,z,F,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,T(x,E,F,z),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function d(x){return i.deleteVertexArray(x)}function h(x,E,F){const z=F.wireframe===!0;let V=n[x.id];V===void 0&&(V={},n[x.id]=V);let q=V[E.id];q===void 0&&(q={},V[E.id]=q);let G=q[z];return G===void 0&&(G=u(c()),q[z]=G),G}function u(x){const E=[],F=[],z=[];for(let V=0;V<e;V++)E[V]=0,F[V]=0,z[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:F,attributeDivisors:z,object:x,attributes:{},index:null}}function f(x,E,F,z){const V=o.attributes,q=E.attributes;let G=0;const nt=F.getAttributes();for(const K in nt)if(nt[K].location>=0){const Rt=V[K];let It=q[K];if(It===void 0&&(K==="instanceMatrix"&&x.instanceMatrix&&(It=x.instanceMatrix),K==="instanceColor"&&x.instanceColor&&(It=x.instanceColor)),Rt===void 0||Rt.attribute!==It||It&&Rt.data!==It.data)return!0;G++}return o.attributesNum!==G||o.index!==z}function g(x,E,F,z){const V={},q=E.attributes;let G=0;const nt=F.getAttributes();for(const K in nt)if(nt[K].location>=0){let Rt=q[K];Rt===void 0&&(K==="instanceMatrix"&&x.instanceMatrix&&(Rt=x.instanceMatrix),K==="instanceColor"&&x.instanceColor&&(Rt=x.instanceColor));const It={};It.attribute=Rt,Rt&&Rt.data&&(It.data=Rt.data),V[K]=It,G++}o.attributes=V,o.attributesNum=G,o.index=z}function w(){const x=o.newAttributes;for(let E=0,F=x.length;E<F;E++)x[E]=0}function p(x){m(x,0)}function m(x,E){const F=o.newAttributes,z=o.enabledAttributes,V=o.attributeDivisors;F[x]=1,z[x]===0&&(i.enableVertexAttribArray(x),z[x]=1),V[x]!==E&&(i.vertexAttribDivisor(x,E),V[x]=E)}function y(){const x=o.newAttributes,E=o.enabledAttributes;for(let F=0,z=E.length;F<z;F++)E[F]!==x[F]&&(i.disableVertexAttribArray(F),E[F]=0)}function M(x,E,F,z,V,q,G){G===!0?i.vertexAttribIPointer(x,E,F,V,q):i.vertexAttribPointer(x,E,F,z,V,q)}function T(x,E,F,z){w();const V=z.attributes,q=F.getAttributes(),G=E.defaultAttributeValues;for(const nt in q){const K=q[nt];if(K.location>=0){let _t=V[nt];if(_t===void 0&&(nt==="instanceMatrix"&&x.instanceMatrix&&(_t=x.instanceMatrix),nt==="instanceColor"&&x.instanceColor&&(_t=x.instanceColor)),_t!==void 0){const Rt=_t.normalized,It=_t.itemSize,ee=t.get(_t);if(ee===void 0)continue;const ie=ee.buffer,st=ee.type,xt=ee.bytesPerElement,Ct=st===i.INT||st===i.UNSIGNED_INT||_t.gpuType===rh;if(_t.isInterleavedBufferAttribute){const Ut=_t.data,ne=Ut.stride,Zt=_t.offset;if(Ut.isInstancedInterleavedBuffer){for(let Tt=0;Tt<K.locationSize;Tt++)m(K.location+Tt,Ut.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let Tt=0;Tt<K.locationSize;Tt++)p(K.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Tt=0;Tt<K.locationSize;Tt++)M(K.location+Tt,It/K.locationSize,st,Rt,ne*xt,(Zt+It/K.locationSize*Tt)*xt,Ct)}else{if(_t.isInstancedBufferAttribute){for(let Ut=0;Ut<K.locationSize;Ut++)m(K.location+Ut,_t.meshPerAttribute);x.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Ut=0;Ut<K.locationSize;Ut++)p(K.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,ie);for(let Ut=0;Ut<K.locationSize;Ut++)M(K.location+Ut,It/K.locationSize,st,Rt,It*xt,It/K.locationSize*Ut*xt,Ct)}}else if(G!==void 0){const Rt=G[nt];if(Rt!==void 0)switch(Rt.length){case 2:i.vertexAttrib2fv(K.location,Rt);break;case 3:i.vertexAttrib3fv(K.location,Rt);break;case 4:i.vertexAttrib4fv(K.location,Rt);break;default:i.vertexAttrib1fv(K.location,Rt)}}}}y()}function U(){B();for(const x in n){const E=n[x];for(const F in E){const z=E[F];for(const V in z)d(z[V].object),delete z[V];delete E[F]}delete n[x]}}function D(x){if(n[x.id]===void 0)return;const E=n[x.id];for(const F in E){const z=E[F];for(const V in z)d(z[V].object),delete z[V];delete E[F]}delete n[x.id]}function I(x){for(const E in n){const F=n[E];if(F[x.id]===void 0)continue;const z=F[x.id];for(const V in z)d(z[V].object),delete z[V];delete F[x.id]}}function B(){tt(),r=!0,o!==s&&(o=s,l(o.object))}function tt(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:tt,dispose:U,releaseStatesOfGeometry:D,releaseStatesOfProgram:I,initAttributes:w,enableAttribute:p,disableUnusedAttributes:y}}function rx(i,t,e){let n;function s(l){n=l}function o(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function r(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),e.update(d,n,h))}function a(l,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];e.update(f,n,1)}function c(l,d,h,u){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],d[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let g=0;for(let w=0;w<h;w++)g+=d[w];for(let w=0;w<u.length;w++)e.update(g,n,u[w])}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ax(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(I){return!(I!==yi&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){const B=I===ir&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==ss&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==ji&&!B)}function c(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){const I=t.get("EXT_clip_control");I.clipControlEXT(I.LOWER_LEFT_EXT,I.ZERO_TO_ONE_EXT)}const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,D=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:w,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:T,vertexTextures:U,maxSamples:D}}function cx(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new As,a=new we,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,w=h.clipIntersection,p=h.clipShadows,m=i.get(h);if(!s||g===null||g.length===0||o&&!p)o?d(null):l();else{const y=o?0:n,M=y*4;let T=m.clippingState||null;c.value=T,T=d(g,u,M,f);for(let U=0;U!==M;++U)T[U]=e[U];m.clippingState=T,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,f,g){const w=h!==null?h.length:0;let p=null;if(w!==0){if(p=c.value,g!==!0||p===null){const m=f+w*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,T=f;M!==w;++M,T+=4)r.copy(h[M]).applyMatrix4(y,a),r.normal.toArray(p,T),p[T+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,p}}function lx(i){let t=new WeakMap;function e(r,a){return a===Sd?r.mapping=Ko:a===bd&&(r.mapping=Jo),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===Sd||a===bd)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new w_(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class Jm extends $m{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Vo=4,gp=[.125,.215,.35,.446,.526,.582],so=20,Yl=new Jm,_p=new de;let $l=null,Zl=0,Kl=0,Jl=!1;const eo=(1+Math.sqrt(5))/2,No=1/eo,vp=[new N(-eo,No,0),new N(eo,No,0),new N(-No,0,eo),new N(No,0,eo),new N(0,eo,-No),new N(0,eo,No),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class xp{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){$l=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel(),Jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($l,Zl,Kl),this._renderer.xr.enabled=Jl,t.scissorTest=!1,Oa(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ko||t.mapping===Jo?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$l=this._renderer.getRenderTarget(),Zl=this._renderer.getActiveCubeFace(),Kl=this._renderer.getActiveMipmapLevel(),Jl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:xi,minFilter:xi,generateMipmaps:!1,type:ir,format:yi,colorSpace:Bs,depthBuffer:!1},s=wp(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wp(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=dx(o)),this._blurMaterial=hx(o,t,e)}return s}_compileMaterial(t){const e=new _(this._lodPlanes[0],t);this._renderer.compile(e,Yl)}_sceneToCubeUV(t,e,n,s){const a=new qn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(_p),d.toneMapping=Is,d.autoClear=!1;const f=new Ne({name:"PMREM.Background",side:Zn,depthWrite:!1,depthTest:!1}),g=new _(new Y,f);let w=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,w=!0):(f.color.copy(_p),w=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):y===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const M=this._cubeSize;Oa(s,y*M,m>2?M:0,M,M),d.setRenderTarget(s),w&&d.render(g,a),d.render(t,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ko||t.mapping===Jo;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mp()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yp());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new _(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Oa(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Yl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=vp[(s-o-1)%vp.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new _(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*so-1),w=o/g,p=isFinite(o)?1+Math.floor(d*w):so;p>so&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${so}`);const m=[];let y=0;for(let I=0;I<so;++I){const B=I/w,tt=Math.exp(-B*B/2);m.push(tt),I===0?y+=tt:I<p&&(y+=2*tt)}for(let I=0;I<m.length;I++)m[I]=m[I]/y;u.envMap.value=t.texture,u.samples.value=p,u.weights.value=m,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:M}=this;u.dTheta.value=g,u.mipInt.value=M-n;const T=this._sizeLods[s],U=3*T*(s>M-Vo?s-M+Vo:0),D=4*(this._cubeSize-T);Oa(e,U,D,3*T,2*T),c.setRenderTarget(e),c.render(h,Yl)}}function dx(i){const t=[],e=[],n=[];let s=i;const o=i-Vo+1+gp.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-Vo?c=gp[r-i+Vo-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,w=3,p=2,m=1,y=new Float32Array(w*g*f),M=new Float32Array(p*g*f),T=new Float32Array(m*g*f);for(let D=0;D<f;D++){const I=D%3*2/3-1,B=D>2?0:-1,tt=[I,B,0,I+2/3,B,0,I+2/3,B+1,0,I,B,0,I+2/3,B+1,0,I,B+1,0];y.set(tt,w*g*D),M.set(u,p*g*D);const x=[D,D,D,D,D,D];T.set(x,m*g*D)}const U=new Rn;U.setAttribute("position",new di(y,w)),U.setAttribute("uv",new di(M,p)),U.setAttribute("faceIndex",new di(T,m)),t.push(U),s>Vo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function wp(i,t,e){const n=new Ns(i,t,e);return n.texture.mapping=Mc,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Oa(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function hx(i,t,e){const n=new Float32Array(so),s=new N(0,1,0);return new Ni({name:"SphericalGaussianBlur",defines:{n:so,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_h(),fragmentShader:`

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
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function yp(){return new Ni({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_h(),fragmentShader:`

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
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function Mp(){return new Ni({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ps,depthTest:!1,depthWrite:!1})}function _h(){return`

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
	`}function ux(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Sd||c===bd,d=c===Ko||c===Jo;if(l||d){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new xp(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return l&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new xp(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function fx(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&nc("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function px(i,t,e,n){const s={},o=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const w=u.morphAttributes[g];for(let p=0,m=w.length;p<m;p++)t.remove(w[p])}u.removeEventListener("dispose",r),delete s[u.id];const f=o.get(u);f&&(t.remove(f),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function c(h){const u=h.attributes;for(const g in u)t.update(u[g],i.ARRAY_BUFFER);const f=h.morphAttributes;for(const g in f){const w=f[g];for(let p=0,m=w.length;p<m;p++)t.update(w[p],i.ARRAY_BUFFER)}}function l(h){const u=[],f=h.index,g=h.attributes.position;let w=0;if(f!==null){const y=f.array;w=f.version;for(let M=0,T=y.length;M<T;M+=3){const U=y[M+0],D=y[M+1],I=y[M+2];u.push(U,D,D,I,I,U)}}else if(g!==void 0){const y=g.array;w=g.version;for(let M=0,T=y.length/3-1;M<T;M+=3){const U=M+0,D=M+1,I=M+2;u.push(U,D,D,I,I,U)}}else return;const p=new(zm(u)?Xm:Wm)(u,1);p.version=w;const m=o.get(h);m&&t.remove(m),o.set(h,p)}function d(h){const u=o.get(h);if(u){const f=h.index;f!==null&&u.version<f.version&&l(h)}else l(h);return o.get(h)}return{get:a,update:c,getWireframeAttribute:d}}function mx(i,t,e){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function c(u,f){i.drawElements(n,f,o,u*r),e.update(f,n,1)}function l(u,f,g){g!==0&&(i.drawElementsInstanced(n,f,o,u*r,g),e.update(f,n,g))}function d(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,u,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function h(u,f,g,w){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<u.length;m++)l(u[m]/r,f[m],w[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,u,0,w,0,g);let m=0;for(let y=0;y<g;y++)m+=f[y];for(let y=0;y<w.length;y++)e.update(m,n,w[y])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function gx(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _x(i,t,e){const n=new WeakMap,s=new He;function o(r,a,c){const l=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let tt=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",tt)};u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let M=0;f===!0&&(M=1),g===!0&&(M=2),w===!0&&(M=3);let T=a.attributes.position.count*M,U=1;T>t.maxTextureSize&&(U=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const D=new Float32Array(T*U*4*h),I=new Hm(D,T,U,h);I.type=ji,I.needsUpdate=!0;const B=M*4;for(let x=0;x<h;x++){const E=p[x],F=m[x],z=y[x],V=T*U*4*x;for(let q=0;q<E.count;q++){const G=q*B;f===!0&&(s.fromBufferAttribute(E,q),D[V+G+0]=s.x,D[V+G+1]=s.y,D[V+G+2]=s.z,D[V+G+3]=0),g===!0&&(s.fromBufferAttribute(F,q),D[V+G+4]=s.x,D[V+G+5]=s.y,D[V+G+6]=s.z,D[V+G+7]=0),w===!0&&(s.fromBufferAttribute(z,q),D[V+G+8]=s.x,D[V+G+9]=s.y,D[V+G+10]=s.z,D[V+G+11]=z.itemSize===4?s.w:1)}}u={count:h,texture:I,size:new Vt(T,U)},n.set(a,u),a.addEventListener("dispose",tt)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let f=0;for(let w=0;w<l.length;w++)f+=l[w];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function vx(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,d=c.geometry,h=t.get(c,d);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class jm extends Fn{constructor(t,e,n,s,o,r,a,c,l,d=Wo){if(d!==Wo&&d!==Qo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Wo&&(n=ao),n===void 0&&d===Qo&&(n=jo),super(null,s,o,r,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:li,this.minFilter=c!==void 0?c:li,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Qm=new Fn,Sp=new jm(1,1),t1=new Hm,e1=new s_,n1=new Zm,bp=[],Ep=[],Tp=new Float32Array(16),Ap=new Float32Array(9),Rp=new Float32Array(4);function or(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=bp[s];if(o===void 0&&(o=new Float32Array(s),bp[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function xn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function wn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function bc(i,t){let e=Ep[t];e===void 0&&(e=new Int32Array(t),Ep[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function xx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function wx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2fv(this.addr,t),wn(e,t)}}function yx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xn(e,t))return;i.uniform3fv(this.addr,t),wn(e,t)}}function Mx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4fv(this.addr,t),wn(e,t)}}function Sx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),wn(e,t)}else{if(xn(e,n))return;Rp.set(n),i.uniformMatrix2fv(this.addr,!1,Rp),wn(e,n)}}function bx(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),wn(e,t)}else{if(xn(e,n))return;Ap.set(n),i.uniformMatrix3fv(this.addr,!1,Ap),wn(e,n)}}function Ex(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(xn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),wn(e,t)}else{if(xn(e,n))return;Tp.set(n),i.uniformMatrix4fv(this.addr,!1,Tp),wn(e,n)}}function Tx(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ax(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2iv(this.addr,t),wn(e,t)}}function Rx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3iv(this.addr,t),wn(e,t)}}function Cx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4iv(this.addr,t),wn(e,t)}}function Px(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ix(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xn(e,t))return;i.uniform2uiv(this.addr,t),wn(e,t)}}function Lx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xn(e,t))return;i.uniform3uiv(this.addr,t),wn(e,t)}}function Dx(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xn(e,t))return;i.uniform4uiv(this.addr,t),wn(e,t)}}function Ux(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Sp.compareFunction=Bm,o=Sp):o=Qm,e.setTexture2D(t||o,s)}function Nx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||e1,s)}function Fx(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||n1,s)}function Ox(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||t1,s)}function Bx(i){switch(i){case 5126:return xx;case 35664:return wx;case 35665:return yx;case 35666:return Mx;case 35674:return Sx;case 35675:return bx;case 35676:return Ex;case 5124:case 35670:return Tx;case 35667:case 35671:return Ax;case 35668:case 35672:return Rx;case 35669:case 35673:return Cx;case 5125:return Px;case 36294:return Ix;case 36295:return Lx;case 36296:return Dx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ux;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Fx;case 36289:case 36303:case 36311:case 36292:return Ox}}function zx(i,t){i.uniform1fv(this.addr,t)}function kx(i,t){const e=or(t,this.size,2);i.uniform2fv(this.addr,e)}function Hx(i,t){const e=or(t,this.size,3);i.uniform3fv(this.addr,e)}function Vx(i,t){const e=or(t,this.size,4);i.uniform4fv(this.addr,e)}function Gx(i,t){const e=or(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wx(i,t){const e=or(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Xx(i,t){const e=or(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qx(i,t){i.uniform1iv(this.addr,t)}function Yx(i,t){i.uniform2iv(this.addr,t)}function $x(i,t){i.uniform3iv(this.addr,t)}function Zx(i,t){i.uniform4iv(this.addr,t)}function Kx(i,t){i.uniform1uiv(this.addr,t)}function Jx(i,t){i.uniform2uiv(this.addr,t)}function jx(i,t){i.uniform3uiv(this.addr,t)}function Qx(i,t){i.uniform4uiv(this.addr,t)}function tw(i,t,e){const n=this.cache,s=t.length,o=bc(e,s);xn(n,o)||(i.uniform1iv(this.addr,o),wn(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||Qm,o[r])}function ew(i,t,e){const n=this.cache,s=t.length,o=bc(e,s);xn(n,o)||(i.uniform1iv(this.addr,o),wn(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||e1,o[r])}function nw(i,t,e){const n=this.cache,s=t.length,o=bc(e,s);xn(n,o)||(i.uniform1iv(this.addr,o),wn(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||n1,o[r])}function iw(i,t,e){const n=this.cache,s=t.length,o=bc(e,s);xn(n,o)||(i.uniform1iv(this.addr,o),wn(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||t1,o[r])}function sw(i){switch(i){case 5126:return zx;case 35664:return kx;case 35665:return Hx;case 35666:return Vx;case 35674:return Gx;case 35675:return Wx;case 35676:return Xx;case 5124:case 35670:return qx;case 35667:case 35671:return Yx;case 35668:case 35672:return $x;case 35669:case 35673:return Zx;case 5125:return Kx;case 36294:return Jx;case 36295:return jx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return tw;case 35679:case 36299:case 36307:return ew;case 35680:case 36300:case 36308:case 36293:return nw;case 36289:case 36303:case 36311:case 36292:return iw}}class ow{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bx(e.type)}}class rw{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sw(e.type)}}class aw{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const jl=/(\w+)(\])?(\[|\.)?/g;function Cp(i,t){i.seq.push(t),i.map[t.id]=t}function cw(i,t,e){const n=i.name,s=n.length;for(jl.lastIndex=0;;){const o=jl.exec(n),r=jl.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Cp(e,l===void 0?new ow(a,i,t):new rw(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new aw(a),Cp(e,h)),e=h}}}class ic{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);cw(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Pp(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const lw=37297;let dw=0;function hw(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}function uw(i){const t=ke.getPrimaries(ke.workingColorSpace),e=ke.getPrimaries(i);let n;switch(t===e?n="":t===fc&&e===uc?n="LinearDisplayP3ToLinearSRGB":t===uc&&e===fc&&(n="LinearSRGBToLinearDisplayP3"),i){case Bs:case Sc:return[n,"LinearTransferOETF"];case ve:case fh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Ip(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+hw(i.getShaderSource(t),r)}else return s}function fw(i,t){const e=uw(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function pw(i,t){let e;switch(t){case ug:e="Linear";break;case fg:e="Reinhard";break;case pg:e="Cineon";break;case Em:e="ACESFilmic";break;case gg:e="AgX";break;case _g:e="Neutral";break;case mg:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ba=new N;function mw(){ke.getLuminanceCoefficients(Ba);const i=Ba.x.toFixed(4),t=Ba.y.toFixed(4),e=Ba.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gr).join(`
`)}function _w(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vw(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Gr(i){return i!==""}function Lp(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Dp(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const xw=/^[ \t]*#include +<([\w\d./]+)>/gm;function th(i){return i.replace(xw,yw)}const ww=new Map;function yw(i,t){let e=xe[t];if(e===void 0){const n=ww.get(t);if(n!==void 0)e=xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return th(e)}const Mw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Up(i){return i.replace(Mw,Sw)}function Sw(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Np(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function bw(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Mm?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Sm?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ji&&(t="SHADOWMAP_TYPE_VSM"),t}function Ew(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ko:case Jo:t="ENVMAP_TYPE_CUBE";break;case Mc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tw(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Jo:t="ENVMAP_MODE_REFRACTION";break}return t}function Aw(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bm:t="ENVMAP_BLENDING_MULTIPLY";break;case dg:t="ENVMAP_BLENDING_MIX";break;case hg:t="ENVMAP_BLENDING_ADD";break}return t}function Rw(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Cw(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=bw(e),l=Ew(e),d=Tw(e),h=Aw(e),u=Rw(e),f=gw(e),g=_w(o),w=s.createProgram();let p,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gr).join(`
`),m.length>0&&(m+=`
`)):(p=[Np(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gr).join(`
`),m=[Np(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Is?"#define TONE_MAPPING":"",e.toneMapping!==Is?xe.tonemapping_pars_fragment:"",e.toneMapping!==Is?pw("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,fw("linearToOutputTexel",e.outputColorSpace),mw(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gr).join(`
`)),r=th(r),r=Lp(r,e),r=Dp(r,e),a=th(a),a=Lp(a,e),a=Dp(a,e),r=Up(r),a=Up(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===J0?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===J0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=y+p+r,T=y+m+a,U=Pp(s,s.VERTEX_SHADER,M),D=Pp(s,s.FRAGMENT_SHADER,T);s.attachShader(w,U),s.attachShader(w,D),e.index0AttributeName!==void 0?s.bindAttribLocation(w,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function I(E){if(i.debug.checkShaderErrors){const F=s.getProgramInfoLog(w).trim(),z=s.getShaderInfoLog(U).trim(),V=s.getShaderInfoLog(D).trim();let q=!0,G=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,w,U,D);else{const nt=Ip(s,U,"vertex"),K=Ip(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+F+`
`+nt+`
`+K)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(z===""||V==="")&&(G=!1);G&&(E.diagnostics={runnable:q,programLog:F,vertexShader:{log:z,prefix:p},fragmentShader:{log:V,prefix:m}})}s.deleteShader(U),s.deleteShader(D),B=new ic(s,w),tt=vw(s,w)}let B;this.getUniforms=function(){return B===void 0&&I(this),B};let tt;this.getAttributes=function(){return tt===void 0&&I(this),tt};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(w,lw)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dw++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=U,this.fragmentShader=D,this}let Pw=0;class Iw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Lw(t),e.set(t,n)),n}}class Lw{constructor(t){this.id=Pw++,this.code=t,this.usedTimes=0}}function Dw(i,t,e,n,s,o,r){const a=new Vm,c=new Iw,l=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.reverseDepthBuffer,f=s.vertexTextures;let g=s.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,E,F,z,V){const q=z.fog,G=V.geometry,nt=x.isMeshStandardMaterial?z.environment:null,K=(x.isMeshStandardMaterial?e:t).get(x.envMap||nt),_t=K&&K.mapping===Mc?K.image.height:null,Rt=w[x.type];x.precision!==null&&(g=s.getMaxPrecision(x.precision),g!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",g,"instead."));const It=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ee=It!==void 0?It.length:0;let ie=0;G.morphAttributes.position!==void 0&&(ie=1),G.morphAttributes.normal!==void 0&&(ie=2),G.morphAttributes.color!==void 0&&(ie=3);let st,xt,Ct,Ut;if(Rt){const ae=Pi[Rt];st=ae.vertexShader,xt=ae.fragmentShader}else st=x.vertexShader,xt=x.fragmentShader,c.update(x),Ct=c.getVertexShaderID(x),Ut=c.getFragmentShaderID(x);const ne=i.getRenderTarget(),Zt=V.isInstancedMesh===!0,Tt=V.isBatchedMesh===!0,Lt=!!x.map,Bt=!!x.matcap,R=!!K,ut=!!x.aoMap,et=!!x.lightMap,ot=!!x.bumpMap,ht=!!x.normalMap,bt=!!x.displacementMap,Pt=!!x.emissiveMap,C=!!x.metalnessMap,S=!!x.roughnessMap,O=x.anisotropy>0,ct=x.clearcoat>0,wt=x.dispersion>0,dt=x.iridescence>0,Ht=x.sheen>0,Dt=x.transmission>0,lt=O&&!!x.anisotropyMap,pe=ct&&!!x.clearcoatMap,Et=ct&&!!x.clearcoatNormalMap,pt=ct&&!!x.clearcoatRoughnessMap,at=dt&&!!x.iridescenceMap,St=dt&&!!x.iridescenceThicknessMap,yt=Ht&&!!x.sheenColorMap,qt=Ht&&!!x.sheenRoughnessMap,zt=!!x.specularMap,ue=!!x.specularColorMap,W=!!x.specularIntensityMap,At=Dt&&!!x.transmissionMap,$=Dt&&!!x.thicknessMap,it=!!x.gradientMap,gt=!!x.alphaMap,Q=x.alphaTest>0,Mt=!!x.alphaHash,Gt=!!x.extensions;let re=Is;x.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(re=i.toneMapping);const $t={shaderID:Rt,shaderType:x.type,shaderName:x.name,vertexShader:st,fragmentShader:xt,defines:x.defines,customVertexShaderID:Ct,customFragmentShaderID:Ut,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:g,batching:Tt,batchingColor:Tt&&V._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&V.instanceColor!==null,instancingMorph:Zt&&V.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Bs,alphaToCoverage:!!x.alphaToCoverage,map:Lt,matcap:Bt,envMap:R,envMapMode:R&&K.mapping,envMapCubeUVHeight:_t,aoMap:ut,lightMap:et,bumpMap:ot,normalMap:ht,displacementMap:f&&bt,emissiveMap:Pt,normalMapObjectSpace:ht&&x.normalMapType===Eg,normalMapTangentSpace:ht&&x.normalMapType===Om,metalnessMap:C,roughnessMap:S,anisotropy:O,anisotropyMap:lt,clearcoat:ct,clearcoatMap:pe,clearcoatNormalMap:Et,clearcoatRoughnessMap:pt,dispersion:wt,iridescence:dt,iridescenceMap:at,iridescenceThicknessMap:St,sheen:Ht,sheenColorMap:yt,sheenRoughnessMap:qt,specularMap:zt,specularColorMap:ue,specularIntensityMap:W,transmission:Dt,transmissionMap:At,thicknessMap:$,gradientMap:it,opaque:x.transparent===!1&&x.blending===Go&&x.alphaToCoverage===!1,alphaMap:gt,alphaTest:Q,alphaHash:Mt,combine:x.combine,mapUv:Lt&&p(x.map.channel),aoMapUv:ut&&p(x.aoMap.channel),lightMapUv:et&&p(x.lightMap.channel),bumpMapUv:ot&&p(x.bumpMap.channel),normalMapUv:ht&&p(x.normalMap.channel),displacementMapUv:bt&&p(x.displacementMap.channel),emissiveMapUv:Pt&&p(x.emissiveMap.channel),metalnessMapUv:C&&p(x.metalnessMap.channel),roughnessMapUv:S&&p(x.roughnessMap.channel),anisotropyMapUv:lt&&p(x.anisotropyMap.channel),clearcoatMapUv:pe&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:Et&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&p(x.clearcoatRoughnessMap.channel),iridescenceMapUv:at&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:St&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:qt&&p(x.sheenRoughnessMap.channel),specularMapUv:zt&&p(x.specularMap.channel),specularColorMapUv:ue&&p(x.specularColorMap.channel),specularIntensityMapUv:W&&p(x.specularIntensityMap.channel),transmissionMapUv:At&&p(x.transmissionMap.channel),thicknessMapUv:$&&p(x.thicknessMap.channel),alphaMapUv:gt&&p(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ht||O),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!G.attributes.uv&&(Lt||gt),fog:!!q,useFog:x.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:u,skinning:V.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ie,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:re,decodeVideoTexture:Lt&&x.map.isVideoTexture===!0&&ke.getTransfer(x.map.colorSpace)===nn,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ye,flipSided:x.side===Zn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Gt&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&x.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return $t.vertexUv1s=l.has(1),$t.vertexUv2s=l.has(2),$t.vertexUv3s=l.has(3),l.clear(),$t}function y(x){const E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(const F in x.defines)E.push(F),E.push(x.defines[F]);return x.isRawShaderMaterial===!1&&(M(E,x),T(E,x),E.push(i.outputColorSpace)),E.push(x.customProgramCacheKey),E.join()}function M(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbes),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function T(x,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reverseDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.alphaToCoverage&&a.enable(20),x.push(a.mask)}function U(x){const E=w[x.type];let F;if(E){const z=Pi[E];F=Ym.clone(z.uniforms)}else F=x.uniforms;return F}function D(x,E){let F;for(let z=0,V=d.length;z<V;z++){const q=d[z];if(q.cacheKey===E){F=q,++F.usedTimes;break}}return F===void 0&&(F=new Cw(i,E,x,o),d.push(F)),F}function I(x){if(--x.usedTimes===0){const E=d.indexOf(x);d[E]=d[d.length-1],d.pop(),x.destroy()}}function B(x){c.remove(x)}function tt(){c.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:U,acquireProgram:D,releaseProgram:I,releaseShaderCache:B,programs:d,dispose:tt}}function Uw(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function Nw(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Fp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Op(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(h,u,f,g,w,p){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:u,material:f,groupOrder:g,renderOrder:h.renderOrder,z:w,group:p},i[t]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=f,m.groupOrder=g,m.renderOrder=h.renderOrder,m.z=w,m.group=p),t++,m}function a(h,u,f,g,w,p){const m=r(h,u,f,g,w,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(h,u,f,g,w,p){const m=r(h,u,f,g,w,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,u){e.length>1&&e.sort(h||Nw),n.length>1&&n.sort(u||Fp),s.length>1&&s.sort(u||Fp)}function d(){for(let h=t,u=i.length;h<u;h++){const f=i[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:d,sort:l}}function Fw(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Op,i.set(n,[r])):s>=o.length?(r=new Op,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ow(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new de};break;case"SpotLight":e={position:new N,direction:new N,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function Bw(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let zw=0;function kw(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Hw(i){const t=new Ow,e=Bw(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const s=new N,o=new We,r=new We;function a(l){let d=0,h=0,u=0;for(let tt=0;tt<9;tt++)n.probe[tt].set(0,0,0);let f=0,g=0,w=0,p=0,m=0,y=0,M=0,T=0,U=0,D=0,I=0;l.sort(kw);for(let tt=0,x=l.length;tt<x;tt++){const E=l[tt],F=E.color,z=E.intensity,V=E.distance,q=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)d+=F.r*z,h+=F.g*z,u+=F.b*z;else if(E.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(E.sh.coefficients[G],z);I++}else if(E.isDirectionalLight){const G=t.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){const nt=E.shadow,K=e.get(E);K.shadowIntensity=nt.intensity,K.shadowBias=nt.bias,K.shadowNormalBias=nt.normalBias,K.shadowRadius=nt.radius,K.shadowMapSize=nt.mapSize,n.directionalShadow[f]=K,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=E.shadow.matrix,y++}n.directional[f]=G,f++}else if(E.isSpotLight){const G=t.get(E);G.position.setFromMatrixPosition(E.matrixWorld),G.color.copy(F).multiplyScalar(z),G.distance=V,G.coneCos=Math.cos(E.angle),G.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),G.decay=E.decay,n.spot[w]=G;const nt=E.shadow;if(E.map&&(n.spotLightMap[U]=E.map,U++,nt.updateMatrices(E),E.castShadow&&D++),n.spotLightMatrix[w]=nt.matrix,E.castShadow){const K=e.get(E);K.shadowIntensity=nt.intensity,K.shadowBias=nt.bias,K.shadowNormalBias=nt.normalBias,K.shadowRadius=nt.radius,K.shadowMapSize=nt.mapSize,n.spotShadow[w]=K,n.spotShadowMap[w]=q,T++}w++}else if(E.isRectAreaLight){const G=t.get(E);G.color.copy(F).multiplyScalar(z),G.halfWidth.set(E.width*.5,0,0),G.halfHeight.set(0,E.height*.5,0),n.rectArea[p]=G,p++}else if(E.isPointLight){const G=t.get(E);if(G.color.copy(E.color).multiplyScalar(E.intensity),G.distance=E.distance,G.decay=E.decay,E.castShadow){const nt=E.shadow,K=e.get(E);K.shadowIntensity=nt.intensity,K.shadowBias=nt.bias,K.shadowNormalBias=nt.normalBias,K.shadowRadius=nt.radius,K.shadowMapSize=nt.mapSize,K.shadowCameraNear=nt.camera.near,K.shadowCameraFar=nt.camera.far,n.pointShadow[g]=K,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=E.shadow.matrix,M++}n.point[g]=G,g++}else if(E.isHemisphereLight){const G=t.get(E);G.skyColor.copy(E.color).multiplyScalar(z),G.groundColor.copy(E.groundColor).multiplyScalar(z),n.hemi[m]=G,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const B=n.hash;(B.directionalLength!==f||B.pointLength!==g||B.spotLength!==w||B.rectAreaLength!==p||B.hemiLength!==m||B.numDirectionalShadows!==y||B.numPointShadows!==M||B.numSpotShadows!==T||B.numSpotMaps!==U||B.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=w,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=T+U-D,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=I,B.directionalLength=f,B.pointLength=g,B.spotLength=w,B.rectAreaLength=p,B.hemiLength=m,B.numDirectionalShadows=y,B.numPointShadows=M,B.numSpotShadows=T,B.numSpotMaps=U,B.numLightProbes=I,n.version=zw++)}function c(l,d){let h=0,u=0,f=0,g=0,w=0;const p=d.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){const M=l[m];if(M.isDirectionalLight){const T=n.directional[h];T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),h++}else if(M.isSpotLight){const T=n.spot[f];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),f++}else if(M.isRectAreaLight){const T=n.rectArea[g];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),r.identity(),o.copy(M.matrixWorld),o.premultiply(p),r.extractRotation(o),T.halfWidth.set(M.width*.5,0,0),T.halfHeight.set(0,M.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),g++}else if(M.isPointLight){const T=n.point[u];T.position.setFromMatrixPosition(M.matrixWorld),T.position.applyMatrix4(p),u++}else if(M.isHemisphereLight){const T=n.hemi[w];T.direction.setFromMatrixPosition(M.matrixWorld),T.direction.transformDirection(p),w++}}}return{setup:a,setupView:c,state:n}}function Bp(i){const t=new Hw(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function o(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Vw(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new Bp(i),t.set(s,[a])):o>=r.length?(a=new Bp(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Gw extends sr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Ww extends sr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Xw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qw=`uniform sampler2D shadow_pass;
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
}`;function Yw(i,t,e){let n=new gh;const s=new Vt,o=new Vt,r=new He,a=new Gw({depthPacking:bg}),c=new Ww,l={},d=e.maxTextureSize,h={[Us]:Zn,[Zn]:Us,[Ye]:Ye},u=new Ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:Xw,fragmentShader:qw}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new Rn;g.setAttribute("position",new di(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new _(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mm;let m=this.type;this.render=function(D,I,B){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||D.length===0)return;const tt=i.getRenderTarget(),x=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),F=i.state;F.setBlending(Ps),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const z=m!==Ji&&this.type===Ji,V=m===Ji&&this.type!==Ji;for(let q=0,G=D.length;q<G;q++){const nt=D[q],K=nt.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;s.copy(K.mapSize);const _t=K.getFrameExtents();if(s.multiply(_t),o.copy(K.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/_t.x),s.x=o.x*_t.x,K.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/_t.y),s.y=o.y*_t.y,K.mapSize.y=o.y)),K.map===null||z===!0||V===!0){const It=this.type!==Ji?{minFilter:li,magFilter:li}:{};K.map!==null&&K.map.dispose(),K.map=new Ns(s.x,s.y,It),K.map.texture.name=nt.name+".shadowMap",K.camera.updateProjectionMatrix()}i.setRenderTarget(K.map),i.clear();const Rt=K.getViewportCount();for(let It=0;It<Rt;It++){const ee=K.getViewport(It);r.set(o.x*ee.x,o.y*ee.y,o.x*ee.z,o.y*ee.w),F.viewport(r),K.updateMatrices(nt,It),n=K.getFrustum(),T(I,B,K.camera,nt,this.type)}K.isPointLightShadow!==!0&&this.type===Ji&&y(K,B),K.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(tt,x,E)};function y(D,I){const B=t.update(w);u.defines.VSM_SAMPLES!==D.blurSamples&&(u.defines.VSM_SAMPLES=D.blurSamples,f.defines.VSM_SAMPLES=D.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Ns(s.x,s.y)),u.uniforms.shadow_pass.value=D.map.texture,u.uniforms.resolution.value=D.mapSize,u.uniforms.radius.value=D.radius,i.setRenderTarget(D.mapPass),i.clear(),i.renderBufferDirect(I,null,B,u,w,null),f.uniforms.shadow_pass.value=D.mapPass.texture,f.uniforms.resolution.value=D.mapSize,f.uniforms.radius.value=D.radius,i.setRenderTarget(D.map),i.clear(),i.renderBufferDirect(I,null,B,f,w,null)}function M(D,I,B,tt){let x=null;const E=B.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(E!==void 0)x=E;else if(x=B.isPointLight===!0?c:a,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const F=x.uuid,z=I.uuid;let V=l[F];V===void 0&&(V={},l[F]=V);let q=V[z];q===void 0&&(q=x.clone(),V[z]=q,I.addEventListener("dispose",U)),x=q}if(x.visible=I.visible,x.wireframe=I.wireframe,tt===Ji?x.side=I.shadowSide!==null?I.shadowSide:I.side:x.side=I.shadowSide!==null?I.shadowSide:h[I.side],x.alphaMap=I.alphaMap,x.alphaTest=I.alphaTest,x.map=I.map,x.clipShadows=I.clipShadows,x.clippingPlanes=I.clippingPlanes,x.clipIntersection=I.clipIntersection,x.displacementMap=I.displacementMap,x.displacementScale=I.displacementScale,x.displacementBias=I.displacementBias,x.wireframeLinewidth=I.wireframeLinewidth,x.linewidth=I.linewidth,B.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const F=i.properties.get(x);F.light=B}return x}function T(D,I,B,tt,x){if(D.visible===!1)return;if(D.layers.test(I.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&x===Ji)&&(!D.frustumCulled||n.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,D.matrixWorld);const z=t.update(D),V=D.material;if(Array.isArray(V)){const q=z.groups;for(let G=0,nt=q.length;G<nt;G++){const K=q[G],_t=V[K.materialIndex];if(_t&&_t.visible){const Rt=M(D,_t,tt,x);D.onBeforeShadow(i,D,I,B,z,Rt,K),i.renderBufferDirect(B,null,z,Rt,D,K),D.onAfterShadow(i,D,I,B,z,Rt,K)}}}else if(V.visible){const q=M(D,V,tt,x);D.onBeforeShadow(i,D,I,B,z,q,null),i.renderBufferDirect(B,null,z,q,D,null),D.onAfterShadow(i,D,I,B,z,q,null)}}const F=D.children;for(let z=0,V=F.length;z<V;z++)T(F[z],I,B,tt,x)}function U(D){D.target.removeEventListener("dispose",U);for(const B in l){const tt=l[B],x=D.target.uuid;x in tt&&(tt[x].dispose(),delete tt[x])}}}const $w={[gd]:_d,[vd]:yd,[xd]:Md,[Zo]:wd,[_d]:gd,[yd]:vd,[Md]:xd,[wd]:Zo};function Zw(i){function t(){let W=!1;const At=new He;let $=null;const it=new He(0,0,0,0);return{setMask:function(gt){$!==gt&&!W&&(i.colorMask(gt,gt,gt,gt),$=gt)},setLocked:function(gt){W=gt},setClear:function(gt,Q,Mt,Gt,re){re===!0&&(gt*=Gt,Q*=Gt,Mt*=Gt),At.set(gt,Q,Mt,Gt),it.equals(At)===!1&&(i.clearColor(gt,Q,Mt,Gt),it.copy(At))},reset:function(){W=!1,$=null,it.set(-1,0,0,0)}}}function e(){let W=!1,At=!1,$=null,it=null,gt=null;return{setReversed:function(Q){At=Q},setTest:function(Q){Q?Ct(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(Q){$!==Q&&!W&&(i.depthMask(Q),$=Q)},setFunc:function(Q){if(At&&(Q=$w[Q]),it!==Q){switch(Q){case gd:i.depthFunc(i.NEVER);break;case _d:i.depthFunc(i.ALWAYS);break;case vd:i.depthFunc(i.LESS);break;case Zo:i.depthFunc(i.LEQUAL);break;case xd:i.depthFunc(i.EQUAL);break;case wd:i.depthFunc(i.GEQUAL);break;case yd:i.depthFunc(i.GREATER);break;case Md:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=Q}},setLocked:function(Q){W=Q},setClear:function(Q){gt!==Q&&(i.clearDepth(Q),gt=Q)},reset:function(){W=!1,$=null,it=null,gt=null}}}function n(){let W=!1,At=null,$=null,it=null,gt=null,Q=null,Mt=null,Gt=null,re=null;return{setTest:function($t){W||($t?Ct(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function($t){At!==$t&&!W&&(i.stencilMask($t),At=$t)},setFunc:function($t,ae,tn){($!==$t||it!==ae||gt!==tn)&&(i.stencilFunc($t,ae,tn),$=$t,it=ae,gt=tn)},setOp:function($t,ae,tn){(Q!==$t||Mt!==ae||Gt!==tn)&&(i.stencilOp($t,ae,tn),Q=$t,Mt=ae,Gt=tn)},setLocked:function($t){W=$t},setClear:function($t){re!==$t&&(i.clearStencil($t),re=$t)},reset:function(){W=!1,At=null,$=null,it=null,gt=null,Q=null,Mt=null,Gt=null,re=null}}}const s=new t,o=new e,r=new n,a=new WeakMap,c=new WeakMap;let l={},d={},h=new WeakMap,u=[],f=null,g=!1,w=null,p=null,m=null,y=null,M=null,T=null,U=null,D=new de(0,0,0),I=0,B=!1,tt=null,x=null,E=null,F=null,z=null;const V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,G=0;const nt=i.getParameter(i.VERSION);nt.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(nt)[1]),q=G>=1):nt.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),q=G>=2);let K=null,_t={};const Rt=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),ee=new He().fromArray(Rt),ie=new He().fromArray(It);function st(W,At,$,it){const gt=new Uint8Array(4),Q=i.createTexture();i.bindTexture(W,Q),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Mt=0;Mt<$;Mt++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(At,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(At+Mt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return Q}const xt={};xt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),xt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),Ct(i.DEPTH_TEST),o.setFunc(Zo),et(!1),ot(Y0),Ct(i.CULL_FACE),R(Ps);function Ct(W){l[W]!==!0&&(i.enable(W),l[W]=!0)}function Ut(W){l[W]!==!1&&(i.disable(W),l[W]=!1)}function ne(W,At){return d[W]!==At?(i.bindFramebuffer(W,At),d[W]=At,W===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=At),W===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=At),!0):!1}function Zt(W,At){let $=u,it=!1;if(W){$=h.get(At),$===void 0&&($=[],h.set(At,$));const gt=W.textures;if($.length!==gt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,Mt=gt.length;Q<Mt;Q++)$[Q]=i.COLOR_ATTACHMENT0+Q;$.length=gt.length,it=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,it=!0);it&&i.drawBuffers($)}function Tt(W){return f!==W?(i.useProgram(W),f=W,!0):!1}const Lt={[io]:i.FUNC_ADD,[Y1]:i.FUNC_SUBTRACT,[$1]:i.FUNC_REVERSE_SUBTRACT};Lt[Z1]=i.MIN,Lt[K1]=i.MAX;const Bt={[J1]:i.ZERO,[j1]:i.ONE,[Q1]:i.SRC_COLOR,[pd]:i.SRC_ALPHA,[og]:i.SRC_ALPHA_SATURATE,[ig]:i.DST_COLOR,[eg]:i.DST_ALPHA,[tg]:i.ONE_MINUS_SRC_COLOR,[md]:i.ONE_MINUS_SRC_ALPHA,[sg]:i.ONE_MINUS_DST_COLOR,[ng]:i.ONE_MINUS_DST_ALPHA,[rg]:i.CONSTANT_COLOR,[ag]:i.ONE_MINUS_CONSTANT_COLOR,[cg]:i.CONSTANT_ALPHA,[lg]:i.ONE_MINUS_CONSTANT_ALPHA};function R(W,At,$,it,gt,Q,Mt,Gt,re,$t){if(W===Ps){g===!0&&(Ut(i.BLEND),g=!1);return}if(g===!1&&(Ct(i.BLEND),g=!0),W!==q1){if(W!==w||$t!==B){if((p!==io||M!==io)&&(i.blendEquation(i.FUNC_ADD),p=io,M=io),$t)switch(W){case Go:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFunc(i.ONE,i.ONE);break;case $0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Z0:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Go:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $o:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case $0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Z0:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}m=null,y=null,T=null,U=null,D.set(0,0,0),I=0,w=W,B=$t}return}gt=gt||At,Q=Q||$,Mt=Mt||it,(At!==p||gt!==M)&&(i.blendEquationSeparate(Lt[At],Lt[gt]),p=At,M=gt),($!==m||it!==y||Q!==T||Mt!==U)&&(i.blendFuncSeparate(Bt[$],Bt[it],Bt[Q],Bt[Mt]),m=$,y=it,T=Q,U=Mt),(Gt.equals(D)===!1||re!==I)&&(i.blendColor(Gt.r,Gt.g,Gt.b,re),D.copy(Gt),I=re),w=W,B=!1}function ut(W,At){W.side===Ye?Ut(i.CULL_FACE):Ct(i.CULL_FACE);let $=W.side===Zn;At&&($=!$),et($),W.blending===Go&&W.transparent===!1?R(Ps):R(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),s.setMask(W.colorWrite);const it=W.stencilWrite;r.setTest(it),it&&(r.setMask(W.stencilWriteMask),r.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),r.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),bt(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Ct(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function et(W){tt!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),tt=W)}function ot(W){W!==W1?(Ct(i.CULL_FACE),W!==x&&(W===Y0?i.cullFace(i.BACK):W===X1?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),x=W}function ht(W){W!==E&&(q&&i.lineWidth(W),E=W)}function bt(W,At,$){W?(Ct(i.POLYGON_OFFSET_FILL),(F!==At||z!==$)&&(i.polygonOffset(At,$),F=At,z=$)):Ut(i.POLYGON_OFFSET_FILL)}function Pt(W){W?Ct(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function C(W){W===void 0&&(W=i.TEXTURE0+V-1),K!==W&&(i.activeTexture(W),K=W)}function S(W,At,$){$===void 0&&(K===null?$=i.TEXTURE0+V-1:$=K);let it=_t[$];it===void 0&&(it={type:void 0,texture:void 0},_t[$]=it),(it.type!==W||it.texture!==At)&&(K!==$&&(i.activeTexture($),K=$),i.bindTexture(W,At||xt[W]),it.type=W,it.texture=At)}function O(){const W=_t[K];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ct(){try{i.compressedTexImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function wt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function dt(){try{i.texSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ht(){try{i.texSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function lt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pe(){try{i.texStorage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Et(){try{i.texStorage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function pt(){try{i.texImage2D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function at(){try{i.texImage3D.apply(i,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function St(W){ee.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),ee.copy(W))}function yt(W){ie.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),ie.copy(W))}function qt(W,At){let $=c.get(At);$===void 0&&($=new WeakMap,c.set(At,$));let it=$.get(W);it===void 0&&(it=i.getUniformBlockIndex(At,W.name),$.set(W,it))}function zt(W,At){const it=c.get(At).get(W);a.get(At)!==it&&(i.uniformBlockBinding(At,it,W.__bindingPointIndex),a.set(At,it))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},K=null,_t={},d={},h=new WeakMap,u=[],f=null,g=!1,w=null,p=null,m=null,y=null,M=null,T=null,U=null,D=new de(0,0,0),I=0,B=!1,tt=null,x=null,E=null,F=null,z=null,ee.set(0,0,i.canvas.width,i.canvas.height),ie.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:Ct,disable:Ut,bindFramebuffer:ne,drawBuffers:Zt,useProgram:Tt,setBlending:R,setMaterial:ut,setFlipSided:et,setCullFace:ot,setLineWidth:ht,setPolygonOffset:bt,setScissorTest:Pt,activeTexture:C,bindTexture:S,unbindTexture:O,compressedTexImage2D:ct,compressedTexImage3D:wt,texImage2D:pt,texImage3D:at,updateUBOMapping:qt,uniformBlockBinding:zt,texStorage2D:pe,texStorage3D:Et,texSubImage2D:dt,texSubImage3D:Ht,compressedTexSubImage2D:Dt,compressedTexSubImage3D:lt,scissor:St,viewport:yt,reset:ue}}function zp(i,t,e,n){const s=Kw(n);switch(e){case Pm:return i*t;case Lm:return i*t;case Dm:return i*t*2;case Um:return i*t/s.components*s.byteLength;case lh:return i*t/s.components*s.byteLength;case Nm:return i*t*2/s.components*s.byteLength;case dh:return i*t*2/s.components*s.byteLength;case Im:return i*t*3/s.components*s.byteLength;case yi:return i*t*4/s.components*s.byteLength;case hh:return i*t*4/s.components*s.byteLength;case Ja:case ja:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Qa:case tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ad:case Cd:return Math.max(i,16)*Math.max(t,8)/4;case Td:case Rd:return Math.max(i,8)*Math.max(t,8)/2;case Pd:case Id:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ld:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Dd:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ud:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nd:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fd:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Od:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Bd:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zd:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case kd:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hd:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vd:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Gd:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wd:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xd:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qd:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ec:case Yd:case $d:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Fm:case Zd:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Kd:case Jd:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kw(i){switch(i){case ss:case Am:return{byteLength:1,components:1};case jr:case Rm:case ir:return{byteLength:2,components:1};case ah:case ch:return{byteLength:2,components:4};case ao:case rh:case ji:return{byteLength:4,components:1};case Cm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Jw(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Vt,d=new WeakMap;let h;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(C,S){return f?new OffscreenCanvas(C,S):Qr("canvas")}function w(C,S,O){let ct=1;const wt=Pt(C);if((wt.width>O||wt.height>O)&&(ct=O/Math.max(wt.width,wt.height)),ct<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const dt=Math.floor(ct*wt.width),Ht=Math.floor(ct*wt.height);h===void 0&&(h=g(dt,Ht));const Dt=S?g(dt,Ht):h;return Dt.width=dt,Dt.height=Ht,Dt.getContext("2d").drawImage(C,0,0,dt,Ht),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+wt.width+"x"+wt.height+") to ("+dt+"x"+Ht+")."),Dt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+wt.width+"x"+wt.height+")."),C;return C}function p(C){return C.generateMipmaps&&C.minFilter!==li&&C.minFilter!==xi}function m(C){i.generateMipmap(C)}function y(C,S,O,ct,wt=!1){if(C!==null){if(i[C]!==void 0)return i[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let dt=S;if(S===i.RED&&(O===i.FLOAT&&(dt=i.R32F),O===i.HALF_FLOAT&&(dt=i.R16F),O===i.UNSIGNED_BYTE&&(dt=i.R8)),S===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(dt=i.R8UI),O===i.UNSIGNED_SHORT&&(dt=i.R16UI),O===i.UNSIGNED_INT&&(dt=i.R32UI),O===i.BYTE&&(dt=i.R8I),O===i.SHORT&&(dt=i.R16I),O===i.INT&&(dt=i.R32I)),S===i.RG&&(O===i.FLOAT&&(dt=i.RG32F),O===i.HALF_FLOAT&&(dt=i.RG16F),O===i.UNSIGNED_BYTE&&(dt=i.RG8)),S===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(dt=i.RG8UI),O===i.UNSIGNED_SHORT&&(dt=i.RG16UI),O===i.UNSIGNED_INT&&(dt=i.RG32UI),O===i.BYTE&&(dt=i.RG8I),O===i.SHORT&&(dt=i.RG16I),O===i.INT&&(dt=i.RG32I)),S===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(dt=i.RGB8UI),O===i.UNSIGNED_SHORT&&(dt=i.RGB16UI),O===i.UNSIGNED_INT&&(dt=i.RGB32UI),O===i.BYTE&&(dt=i.RGB8I),O===i.SHORT&&(dt=i.RGB16I),O===i.INT&&(dt=i.RGB32I)),S===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(dt=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(dt=i.RGBA16UI),O===i.UNSIGNED_INT&&(dt=i.RGBA32UI),O===i.BYTE&&(dt=i.RGBA8I),O===i.SHORT&&(dt=i.RGBA16I),O===i.INT&&(dt=i.RGBA32I)),S===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(dt=i.RGB9_E5),S===i.RGBA){const Ht=wt?hc:ke.getTransfer(ct);O===i.FLOAT&&(dt=i.RGBA32F),O===i.HALF_FLOAT&&(dt=i.RGBA16F),O===i.UNSIGNED_BYTE&&(dt=Ht===nn?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(dt=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(dt=i.RGB5_A1)}return(dt===i.R16F||dt===i.R32F||dt===i.RG16F||dt===i.RG32F||dt===i.RGBA16F||dt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),dt}function M(C,S){let O;return C?S===null||S===ao||S===jo?O=i.DEPTH24_STENCIL8:S===ji?O=i.DEPTH32F_STENCIL8:S===jr&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ao||S===jo?O=i.DEPTH_COMPONENT24:S===ji?O=i.DEPTH_COMPONENT32F:S===jr&&(O=i.DEPTH_COMPONENT16),O}function T(C,S){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==li&&C.minFilter!==xi?Math.log2(Math.max(S.width,S.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?S.mipmaps.length:1}function U(C){const S=C.target;S.removeEventListener("dispose",U),I(S),S.isVideoTexture&&d.delete(S)}function D(C){const S=C.target;S.removeEventListener("dispose",D),tt(S)}function I(C){const S=n.get(C);if(S.__webglInit===void 0)return;const O=C.source,ct=u.get(O);if(ct){const wt=ct[S.__cacheKey];wt.usedTimes--,wt.usedTimes===0&&B(C),Object.keys(ct).length===0&&u.delete(O)}n.remove(C)}function B(C){const S=n.get(C);i.deleteTexture(S.__webglTexture);const O=C.source,ct=u.get(O);delete ct[S.__cacheKey],r.memory.textures--}function tt(C){const S=n.get(C);if(C.depthTexture&&C.depthTexture.dispose(),C.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(S.__webglFramebuffer[ct]))for(let wt=0;wt<S.__webglFramebuffer[ct].length;wt++)i.deleteFramebuffer(S.__webglFramebuffer[ct][wt]);else i.deleteFramebuffer(S.__webglFramebuffer[ct]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[ct])}else{if(Array.isArray(S.__webglFramebuffer))for(let ct=0;ct<S.__webglFramebuffer.length;ct++)i.deleteFramebuffer(S.__webglFramebuffer[ct]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let ct=0;ct<S.__webglColorRenderbuffer.length;ct++)S.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[ct]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const O=C.textures;for(let ct=0,wt=O.length;ct<wt;ct++){const dt=n.get(O[ct]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),r.memory.textures--),n.remove(O[ct])}n.remove(C)}let x=0;function E(){x=0}function F(){const C=x;return C>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+s.maxTextures),x+=1,C}function z(C){const S=[];return S.push(C.wrapS),S.push(C.wrapT),S.push(C.wrapR||0),S.push(C.magFilter),S.push(C.minFilter),S.push(C.anisotropy),S.push(C.internalFormat),S.push(C.format),S.push(C.type),S.push(C.generateMipmaps),S.push(C.premultiplyAlpha),S.push(C.flipY),S.push(C.unpackAlignment),S.push(C.colorSpace),S.join()}function V(C,S){const O=n.get(C);if(C.isVideoTexture&&ht(C),C.isRenderTargetTexture===!1&&C.version>0&&O.__version!==C.version){const ct=C.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ie(O,C,S);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+S)}function q(C,S){const O=n.get(C);if(C.version>0&&O.__version!==C.version){ie(O,C,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+S)}function G(C,S){const O=n.get(C);if(C.version>0&&O.__version!==C.version){ie(O,C,S);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+S)}function nt(C,S){const O=n.get(C);if(C.version>0&&O.__version!==C.version){st(O,C,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+S)}const K={[$e]:i.REPEAT,[Tn]:i.CLAMP_TO_EDGE,[Ed]:i.MIRRORED_REPEAT},_t={[li]:i.NEAREST,[vg]:i.NEAREST_MIPMAP_NEAREST,[va]:i.NEAREST_MIPMAP_LINEAR,[xi]:i.LINEAR,[bl]:i.LINEAR_MIPMAP_NEAREST,[oo]:i.LINEAR_MIPMAP_LINEAR},Rt={[Tg]:i.NEVER,[Lg]:i.ALWAYS,[Ag]:i.LESS,[Bm]:i.LEQUAL,[Rg]:i.EQUAL,[Ig]:i.GEQUAL,[Cg]:i.GREATER,[Pg]:i.NOTEQUAL};function It(C,S){if(S.type===ji&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===xi||S.magFilter===bl||S.magFilter===va||S.magFilter===oo||S.minFilter===xi||S.minFilter===bl||S.minFilter===va||S.minFilter===oo)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(C,i.TEXTURE_WRAP_S,K[S.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,K[S.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,K[S.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,_t[S.magFilter]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,_t[S.minFilter]),S.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,Rt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===li||S.minFilter!==va&&S.minFilter!==oo||S.type===ji&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ee(C,S){let O=!1;C.__webglInit===void 0&&(C.__webglInit=!0,S.addEventListener("dispose",U));const ct=S.source;let wt=u.get(ct);wt===void 0&&(wt={},u.set(ct,wt));const dt=z(S);if(dt!==C.__cacheKey){wt[dt]===void 0&&(wt[dt]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,O=!0),wt[dt].usedTimes++;const Ht=wt[C.__cacheKey];Ht!==void 0&&(wt[C.__cacheKey].usedTimes--,Ht.usedTimes===0&&B(S)),C.__cacheKey=dt,C.__webglTexture=wt[dt].texture}return O}function ie(C,S,O){let ct=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(ct=i.TEXTURE_3D);const wt=ee(C,S),dt=S.source;e.bindTexture(ct,C.__webglTexture,i.TEXTURE0+O);const Ht=n.get(dt);if(dt.version!==Ht.__version||wt===!0){e.activeTexture(i.TEXTURE0+O);const Dt=ke.getPrimaries(ke.workingColorSpace),lt=S.colorSpace===Cs?null:ke.getPrimaries(S.colorSpace),pe=S.colorSpace===Cs||Dt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Et=w(S.image,!1,s.maxTextureSize);Et=bt(S,Et);const pt=o.convert(S.format,S.colorSpace),at=o.convert(S.type);let St=y(S.internalFormat,pt,at,S.colorSpace,S.isVideoTexture);It(ct,S);let yt;const qt=S.mipmaps,zt=S.isVideoTexture!==!0,ue=Ht.__version===void 0||wt===!0,W=dt.dataReady,At=T(S,Et);if(S.isDepthTexture)St=M(S.format===Qo,S.type),ue&&(zt?e.texStorage2D(i.TEXTURE_2D,1,St,Et.width,Et.height):e.texImage2D(i.TEXTURE_2D,0,St,Et.width,Et.height,0,pt,at,null));else if(S.isDataTexture)if(qt.length>0){zt&&ue&&e.texStorage2D(i.TEXTURE_2D,At,St,qt[0].width,qt[0].height);for(let $=0,it=qt.length;$<it;$++)yt=qt[$],zt?W&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,yt.width,yt.height,pt,at,yt.data):e.texImage2D(i.TEXTURE_2D,$,St,yt.width,yt.height,0,pt,at,yt.data);S.generateMipmaps=!1}else zt?(ue&&e.texStorage2D(i.TEXTURE_2D,At,St,Et.width,Et.height),W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et.width,Et.height,pt,at,Et.data)):e.texImage2D(i.TEXTURE_2D,0,St,Et.width,Et.height,0,pt,at,Et.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){zt&&ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,St,qt[0].width,qt[0].height,Et.depth);for(let $=0,it=qt.length;$<it;$++)if(yt=qt[$],S.format!==yi)if(pt!==null)if(zt){if(W)if(S.layerUpdates.size>0){const gt=zp(yt.width,yt.height,S.format,S.type);for(const Q of S.layerUpdates){const Mt=yt.data.subarray(Q*gt/yt.data.BYTES_PER_ELEMENT,(Q+1)*gt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,Q,yt.width,yt.height,1,pt,Mt,0,0)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,yt.width,yt.height,Et.depth,pt,yt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,St,yt.width,yt.height,Et.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else zt?W&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,yt.width,yt.height,Et.depth,pt,at,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,St,yt.width,yt.height,Et.depth,0,pt,at,yt.data)}else{zt&&ue&&e.texStorage2D(i.TEXTURE_2D,At,St,qt[0].width,qt[0].height);for(let $=0,it=qt.length;$<it;$++)yt=qt[$],S.format!==yi?pt!==null?zt?W&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,yt.width,yt.height,pt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,St,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):zt?W&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,yt.width,yt.height,pt,at,yt.data):e.texImage2D(i.TEXTURE_2D,$,St,yt.width,yt.height,0,pt,at,yt.data)}else if(S.isDataArrayTexture)if(zt){if(ue&&e.texStorage3D(i.TEXTURE_2D_ARRAY,At,St,Et.width,Et.height,Et.depth),W)if(S.layerUpdates.size>0){const $=zp(Et.width,Et.height,S.format,S.type);for(const it of S.layerUpdates){const gt=Et.data.subarray(it*$/Et.data.BYTES_PER_ELEMENT,(it+1)*$/Et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,Et.width,Et.height,1,pt,at,gt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Et.width,Et.height,Et.depth,pt,at,Et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,Et.width,Et.height,Et.depth,0,pt,at,Et.data);else if(S.isData3DTexture)zt?(ue&&e.texStorage3D(i.TEXTURE_3D,At,St,Et.width,Et.height,Et.depth),W&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Et.width,Et.height,Et.depth,pt,at,Et.data)):e.texImage3D(i.TEXTURE_3D,0,St,Et.width,Et.height,Et.depth,0,pt,at,Et.data);else if(S.isFramebufferTexture){if(ue)if(zt)e.texStorage2D(i.TEXTURE_2D,At,St,Et.width,Et.height);else{let $=Et.width,it=Et.height;for(let gt=0;gt<At;gt++)e.texImage2D(i.TEXTURE_2D,gt,St,$,it,0,pt,at,null),$>>=1,it>>=1}}else if(qt.length>0){if(zt&&ue){const $=Pt(qt[0]);e.texStorage2D(i.TEXTURE_2D,At,St,$.width,$.height)}for(let $=0,it=qt.length;$<it;$++)yt=qt[$],zt?W&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,pt,at,yt):e.texImage2D(i.TEXTURE_2D,$,St,pt,at,yt);S.generateMipmaps=!1}else if(zt){if(ue){const $=Pt(Et);e.texStorage2D(i.TEXTURE_2D,At,St,$.width,$.height)}W&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,at,Et)}else e.texImage2D(i.TEXTURE_2D,0,St,pt,at,Et);p(S)&&m(ct),Ht.__version=dt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function st(C,S,O){if(S.image.length!==6)return;const ct=ee(C,S),wt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+O);const dt=n.get(wt);if(wt.version!==dt.__version||ct===!0){e.activeTexture(i.TEXTURE0+O);const Ht=ke.getPrimaries(ke.workingColorSpace),Dt=S.colorSpace===Cs?null:ke.getPrimaries(S.colorSpace),lt=S.colorSpace===Cs||Ht===Dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);const pe=S.isCompressedTexture||S.image[0].isCompressedTexture,Et=S.image[0]&&S.image[0].isDataTexture,pt=[];for(let it=0;it<6;it++)!pe&&!Et?pt[it]=w(S.image[it],!0,s.maxCubemapSize):pt[it]=Et?S.image[it].image:S.image[it],pt[it]=bt(S,pt[it]);const at=pt[0],St=o.convert(S.format,S.colorSpace),yt=o.convert(S.type),qt=y(S.internalFormat,St,yt,S.colorSpace),zt=S.isVideoTexture!==!0,ue=dt.__version===void 0||ct===!0,W=wt.dataReady;let At=T(S,at);It(i.TEXTURE_CUBE_MAP,S);let $;if(pe){zt&&ue&&e.texStorage2D(i.TEXTURE_CUBE_MAP,At,qt,at.width,at.height);for(let it=0;it<6;it++){$=pt[it].mipmaps;for(let gt=0;gt<$.length;gt++){const Q=$[gt];S.format!==yi?St!==null?zt?W&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt,0,0,Q.width,Q.height,St,Q.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt,qt,Q.width,Q.height,0,Q.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):zt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt,0,0,Q.width,Q.height,St,yt,Q.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt,qt,Q.width,Q.height,0,St,yt,Q.data)}}}else{if($=S.mipmaps,zt&&ue){$.length>0&&At++;const it=Pt(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,At,qt,it.width,it.height)}for(let it=0;it<6;it++)if(Et){zt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,pt[it].width,pt[it].height,St,yt,pt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,qt,pt[it].width,pt[it].height,0,St,yt,pt[it].data);for(let gt=0;gt<$.length;gt++){const Mt=$[gt].image[it].image;zt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt+1,0,0,Mt.width,Mt.height,St,yt,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt+1,qt,Mt.width,Mt.height,0,St,yt,Mt.data)}}else{zt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,St,yt,pt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,qt,St,yt,pt[it]);for(let gt=0;gt<$.length;gt++){const Q=$[gt];zt?W&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt+1,0,0,St,yt,Q.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,gt+1,qt,St,yt,Q.image[it])}}}p(S)&&m(i.TEXTURE_CUBE_MAP),dt.__version=wt.version,S.onUpdate&&S.onUpdate(S)}C.__version=S.version}function xt(C,S,O,ct,wt,dt){const Ht=o.convert(O.format,O.colorSpace),Dt=o.convert(O.type),lt=y(O.internalFormat,Ht,Dt,O.colorSpace);if(!n.get(S).__hasExternalTextures){const Et=Math.max(1,S.width>>dt),pt=Math.max(1,S.height>>dt);wt===i.TEXTURE_3D||wt===i.TEXTURE_2D_ARRAY?e.texImage3D(wt,dt,lt,Et,pt,S.depth,0,Ht,Dt,null):e.texImage2D(wt,dt,lt,Et,pt,0,Ht,Dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),ot(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,wt,n.get(O).__webglTexture,0,et(S)):(wt===i.TEXTURE_2D||wt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&wt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,wt,n.get(O).__webglTexture,dt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(C,S,O){if(i.bindRenderbuffer(i.RENDERBUFFER,C),S.depthBuffer){const ct=S.depthTexture,wt=ct&&ct.isDepthTexture?ct.type:null,dt=M(S.stencilBuffer,wt),Ht=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=et(S);ot(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Dt,dt,S.width,S.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,dt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,dt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ht,i.RENDERBUFFER,C)}else{const ct=S.textures;for(let wt=0;wt<ct.length;wt++){const dt=ct[wt],Ht=o.convert(dt.format,dt.colorSpace),Dt=o.convert(dt.type),lt=y(dt.internalFormat,Ht,Dt,dt.colorSpace),pe=et(S);O&&ot(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,lt,S.width,S.height):ot(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,lt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,lt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(C,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);const ct=n.get(S.depthTexture).__webglTexture,wt=et(S);if(S.depthTexture.format===Wo)ot(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0,wt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ct,0);else if(S.depthTexture.format===Qo)ot(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0,wt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function ne(C){const S=n.get(C),O=C.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==C.depthTexture){const ct=C.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),ct){const wt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,ct.removeEventListener("dispose",wt)};ct.addEventListener("dispose",wt),S.__depthDisposeCallback=wt}S.__boundDepthTexture=ct}if(C.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ut(S.__webglFramebuffer,C)}else if(O){S.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[ct]),S.__webglDepthbuffer[ct]===void 0)S.__webglDepthbuffer[ct]=i.createRenderbuffer(),Ct(S.__webglDepthbuffer[ct],C,!1);else{const wt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=S.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,dt)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Ct(S.__webglDepthbuffer,C,!1);else{const ct=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(C,S,O){const ct=n.get(C);S!==void 0&&xt(ct.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&ne(C)}function Tt(C){const S=C.texture,O=n.get(C),ct=n.get(S);C.addEventListener("dispose",D);const wt=C.textures,dt=C.isWebGLCubeRenderTarget===!0,Ht=wt.length>1;if(Ht||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=S.version,r.memory.textures++),dt){O.__webglFramebuffer=[];for(let Dt=0;Dt<6;Dt++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[Dt]=[];for(let lt=0;lt<S.mipmaps.length;lt++)O.__webglFramebuffer[Dt][lt]=i.createFramebuffer()}else O.__webglFramebuffer[Dt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let Dt=0;Dt<S.mipmaps.length;Dt++)O.__webglFramebuffer[Dt]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Ht)for(let Dt=0,lt=wt.length;Dt<lt;Dt++){const pe=n.get(wt[Dt]);pe.__webglTexture===void 0&&(pe.__webglTexture=i.createTexture(),r.memory.textures++)}if(C.samples>0&&ot(C)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let Dt=0;Dt<wt.length;Dt++){const lt=wt[Dt];O.__webglColorRenderbuffer[Dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[Dt]);const pe=o.convert(lt.format,lt.colorSpace),Et=o.convert(lt.type),pt=y(lt.internalFormat,pe,Et,lt.colorSpace,C.isXRRenderTarget===!0),at=et(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,pt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,O.__webglColorRenderbuffer[Dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(O.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(dt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),It(i.TEXTURE_CUBE_MAP,S);for(let Dt=0;Dt<6;Dt++)if(S.mipmaps&&S.mipmaps.length>0)for(let lt=0;lt<S.mipmaps.length;lt++)xt(O.__webglFramebuffer[Dt][lt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,lt);else xt(O.__webglFramebuffer[Dt],C,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Dt,0);p(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let Dt=0,lt=wt.length;Dt<lt;Dt++){const pe=wt[Dt],Et=n.get(pe);e.bindTexture(i.TEXTURE_2D,Et.__webglTexture),It(i.TEXTURE_2D,pe),xt(O.__webglFramebuffer,C,pe,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,0),p(pe)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Dt=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(Dt=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Dt,ct.__webglTexture),It(Dt,S),S.mipmaps&&S.mipmaps.length>0)for(let lt=0;lt<S.mipmaps.length;lt++)xt(O.__webglFramebuffer[lt],C,S,i.COLOR_ATTACHMENT0,Dt,lt);else xt(O.__webglFramebuffer,C,S,i.COLOR_ATTACHMENT0,Dt,0);p(S)&&m(Dt),e.unbindTexture()}C.depthBuffer&&ne(C)}function Lt(C){const S=C.textures;for(let O=0,ct=S.length;O<ct;O++){const wt=S[O];if(p(wt)){const dt=C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Ht=n.get(wt).__webglTexture;e.bindTexture(dt,Ht),m(dt),e.unbindTexture()}}}const Bt=[],R=[];function ut(C){if(C.samples>0){if(ot(C)===!1){const S=C.textures,O=C.width,ct=C.height;let wt=i.COLOR_BUFFER_BIT;const dt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ht=n.get(C),Dt=S.length>1;if(Dt)for(let lt=0;lt<S.length;lt++)e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglFramebuffer);for(let lt=0;lt<S.length;lt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(wt|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(wt|=i.STENCIL_BUFFER_BIT)),Dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[lt]);const pe=n.get(S[lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,pe,0)}i.blitFramebuffer(0,0,O,ct,0,0,O,ct,wt,i.NEAREST),c===!0&&(Bt.length=0,R.length=0,Bt.push(i.COLOR_ATTACHMENT0+lt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Bt.push(dt),R.push(dt),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Dt)for(let lt=0;lt<S.length;lt++){e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,Ht.__webglColorRenderbuffer[lt]);const pe=n.get(S[lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ht.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,pe,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ht.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const S=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function et(C){return Math.min(s.maxSamples,C.samples)}function ot(C){const S=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ht(C){const S=r.render.frame;d.get(C)!==S&&(d.set(C,S),C.update())}function bt(C,S){const O=C.colorSpace,ct=C.format,wt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||O!==Bs&&O!==Cs&&(ke.getTransfer(O)===nn?(ct!==yi||wt!==ss)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}function Pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=E,this.setTexture2D=V,this.setTexture2DArray=q,this.setTexture3D=G,this.setTextureCube=nt,this.rebindTextures=Zt,this.setupRenderTarget=Tt,this.updateRenderTargetMipmap=Lt,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=ne,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=ot}function jw(i,t){function e(n,s=Cs){let o;const r=ke.getTransfer(s);if(n===ss)return i.UNSIGNED_BYTE;if(n===ah)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ch)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Cm)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Am)return i.BYTE;if(n===Rm)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===rh)return i.INT;if(n===ao)return i.UNSIGNED_INT;if(n===ji)return i.FLOAT;if(n===ir)return i.HALF_FLOAT;if(n===Pm)return i.ALPHA;if(n===Im)return i.RGB;if(n===yi)return i.RGBA;if(n===Lm)return i.LUMINANCE;if(n===Dm)return i.LUMINANCE_ALPHA;if(n===Wo)return i.DEPTH_COMPONENT;if(n===Qo)return i.DEPTH_STENCIL;if(n===Um)return i.RED;if(n===lh)return i.RED_INTEGER;if(n===Nm)return i.RG;if(n===dh)return i.RG_INTEGER;if(n===hh)return i.RGBA_INTEGER;if(n===Ja||n===ja||n===Qa||n===tc)if(r===nn)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===Ja)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ja)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Qa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===Ja)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ja)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Qa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Td||n===Ad||n===Rd||n===Cd)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===Td)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ad)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rd)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cd)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pd||n===Id||n===Ld)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===Pd||n===Id)return r===nn?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Ld)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Dd||n===Ud||n===Nd||n===Fd||n===Od||n===Bd||n===zd||n===kd||n===Hd||n===Vd||n===Gd||n===Wd||n===Xd||n===qd)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Dd)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ud)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nd)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fd)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Od)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Bd)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zd)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===kd)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hd)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vd)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gd)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wd)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xd)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qd)return r===nn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ec||n===Yd||n===$d)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===ec)return r===nn?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yd)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===$d)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fm||n===Zd||n===Kd||n===Jd)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===ec)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Zd)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kd)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jd)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===jo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Qw extends qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class jt extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ty={type:"move"};class Ql{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const w of t.hand.values()){const p=e.getJointPose(w,n),m=this._getHandJoint(l,w);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ty)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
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

}`;class iy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Fn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Ni({vertexShader:ey,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new _(new Ee(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sy extends lo{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,g=null;const w=new iy,p=e.getContextAttributes();let m=null,y=null;const M=[],T=[],U=new Vt;let D=null;const I=new qn;I.layers.enable(1),I.viewport=new He;const B=new qn;B.layers.enable(2),B.viewport=new He;const tt=[I,B],x=new Qw;x.layers.enable(1),x.layers.enable(2);let E=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let xt=M[st];return xt===void 0&&(xt=new Ql,M[st]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(st){let xt=M[st];return xt===void 0&&(xt=new Ql,M[st]=xt),xt.getGripSpace()},this.getHand=function(st){let xt=M[st];return xt===void 0&&(xt=new Ql,M[st]=xt),xt.getHandSpace()};function z(st){const xt=T.indexOf(st.inputSource);if(xt===-1)return;const Ct=M[xt];Ct!==void 0&&(Ct.update(st.inputSource,st.frame,l||r),Ct.dispatchEvent({type:st.type,data:st.inputSource}))}function V(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",q);for(let st=0;st<M.length;st++){const xt=T[st];xt!==null&&(T[st]=null,M[st].disconnect(xt))}E=null,F=null,w.reset(),t.setRenderTarget(m),f=null,u=null,h=null,s=null,y=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){o=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(st){l=st},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",V),s.addEventListener("inputsourceschange",q),p.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){const xt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ns(f.framebufferWidth,f.framebufferHeight,{format:yi,type:ss,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let xt=null,Ct=null,Ut=null;p.depth&&(Ut=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=p.stencil?Qo:Wo,Ct=p.stencil?jo:ao);const ne={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:o};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(ne),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new Ns(u.textureWidth,u.textureHeight,{format:yi,type:ss,depthTexture:new jm(u.textureWidth,u.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),ie.setContext(s),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function q(st){for(let xt=0;xt<st.removed.length;xt++){const Ct=st.removed[xt],Ut=T.indexOf(Ct);Ut>=0&&(T[Ut]=null,M[Ut].disconnect(Ct))}for(let xt=0;xt<st.added.length;xt++){const Ct=st.added[xt];let Ut=T.indexOf(Ct);if(Ut===-1){for(let Zt=0;Zt<M.length;Zt++)if(Zt>=T.length){T.push(Ct),Ut=Zt;break}else if(T[Zt]===null){T[Zt]=Ct,Ut=Zt;break}if(Ut===-1)break}const ne=M[Ut];ne&&ne.connect(Ct)}}const G=new N,nt=new N;function K(st,xt,Ct){G.setFromMatrixPosition(xt.matrixWorld),nt.setFromMatrixPosition(Ct.matrixWorld);const Ut=G.distanceTo(nt),ne=xt.projectionMatrix.elements,Zt=Ct.projectionMatrix.elements,Tt=ne[14]/(ne[10]-1),Lt=ne[14]/(ne[10]+1),Bt=(ne[9]+1)/ne[5],R=(ne[9]-1)/ne[5],ut=(ne[8]-1)/ne[0],et=(Zt[8]+1)/Zt[0],ot=Tt*ut,ht=Tt*et,bt=Ut/(-ut+et),Pt=bt*-ut;if(xt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(Pt),st.translateZ(bt),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),ne[10]===-1)st.projectionMatrix.copy(xt.projectionMatrix),st.projectionMatrixInverse.copy(xt.projectionMatrixInverse);else{const C=Tt+bt,S=Lt+bt,O=ot-Pt,ct=ht+(Ut-Pt),wt=Bt*Lt/S*C,dt=R*Lt/S*C;st.projectionMatrix.makePerspective(O,ct,wt,dt,C,S),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function _t(st,xt){xt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(xt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let xt=st.near,Ct=st.far;w.texture!==null&&(w.depthNear>0&&(xt=w.depthNear),w.depthFar>0&&(Ct=w.depthFar)),x.near=B.near=I.near=xt,x.far=B.far=I.far=Ct,(E!==x.near||F!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),E=x.near,F=x.far);const Ut=st.parent,ne=x.cameras;_t(x,Ut);for(let Zt=0;Zt<ne.length;Zt++)_t(ne[Zt],Ut);ne.length===2?K(x,I,B):x.projectionMatrix.copy(I.projectionMatrix),Rt(st,x,Ut)};function Rt(st,xt,Ct){Ct===null?st.matrix.copy(xt.matrixWorld):(st.matrix.copy(Ct.matrixWorld),st.matrix.invert(),st.matrix.multiply(xt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(xt.projectionMatrix),st.projectionMatrixInverse.copy(xt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=tr*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(st){c=st,u!==null&&(u.fixedFoveation=st),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=st)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(x)};let It=null;function ee(st,xt){if(d=xt.getViewerPose(l||r),g=xt,d!==null){const Ct=d.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let Ut=!1;Ct.length!==x.cameras.length&&(x.cameras.length=0,Ut=!0);for(let Zt=0;Zt<Ct.length;Zt++){const Tt=Ct[Zt];let Lt=null;if(f!==null)Lt=f.getViewport(Tt);else{const R=h.getViewSubImage(u,Tt);Lt=R.viewport,Zt===0&&(t.setRenderTargetTextures(y,R.colorTexture,u.ignoreDepthValues?void 0:R.depthStencilTexture),t.setRenderTarget(y))}let Bt=tt[Zt];Bt===void 0&&(Bt=new qn,Bt.layers.enable(Zt),Bt.viewport=new He,tt[Zt]=Bt),Bt.matrix.fromArray(Tt.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(Tt.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),Zt===0&&(x.matrix.copy(Bt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),Ut===!0&&x.cameras.push(Bt)}const ne=s.enabledFeatures;if(ne&&ne.includes("depth-sensing")){const Zt=h.getDepthInformation(Ct[0]);Zt&&Zt.isValid&&Zt.texture&&w.init(t,Zt,s.renderState)}}for(let Ct=0;Ct<M.length;Ct++){const Ut=T[Ct],ne=M[Ct];Ut!==null&&ne!==void 0&&ne.update(Ut,xt,l||r)}It&&It(st,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),g=null}const ie=new Km;ie.setAnimationLoop(ee),this.setAnimationLoop=function(st){It=st},this.dispose=function(){}}}const Js=new Ui,oy=new We;function ry(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,qm(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,M,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),h(p,m)):m.isMeshPhongMaterial?(o(p,m),d(p,m)):m.isMeshStandardMaterial?(o(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,T)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),w(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,y,M):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Zn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Zn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const y=t.get(m),M=y.envMap,T=y.envMapRotation;M&&(p.envMap.value=M,Js.copy(T),Js.x*=-1,Js.y*=-1,Js.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),p.envMapRotation.value.setFromMatrix4(oy.makeRotationFromEuler(Js)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,y,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Zn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function w(p,m){const y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ay(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,M){const T=M.program;n.uniformBlockBinding(y,T)}function l(y,M){let T=s[y.id];T===void 0&&(g(y),T=d(y),s[y.id]=T,y.addEventListener("dispose",p));const U=M.program;n.updateUBOMapping(y,U);const D=t.render.frame;o[y.id]!==D&&(u(y),o[y.id]=D)}function d(y){const M=h();y.__bindingPointIndex=M;const T=i.createBuffer(),U=y.__size,D=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,U,D),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,T),T}function h(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const M=s[y.id],T=y.uniforms,U=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let D=0,I=T.length;D<I;D++){const B=Array.isArray(T[D])?T[D]:[T[D]];for(let tt=0,x=B.length;tt<x;tt++){const E=B[tt];if(f(E,D,tt,U)===!0){const F=E.__offset,z=Array.isArray(E.value)?E.value:[E.value];let V=0;for(let q=0;q<z.length;q++){const G=z[q],nt=w(G);typeof G=="number"||typeof G=="boolean"?(E.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,F+V,E.__data)):G.isMatrix3?(E.__data[0]=G.elements[0],E.__data[1]=G.elements[1],E.__data[2]=G.elements[2],E.__data[3]=0,E.__data[4]=G.elements[3],E.__data[5]=G.elements[4],E.__data[6]=G.elements[5],E.__data[7]=0,E.__data[8]=G.elements[6],E.__data[9]=G.elements[7],E.__data[10]=G.elements[8],E.__data[11]=0):(G.toArray(E.__data,V),V+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,F,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(y,M,T,U){const D=y.value,I=M+"_"+T;if(U[I]===void 0)return typeof D=="number"||typeof D=="boolean"?U[I]=D:U[I]=D.clone(),!0;{const B=U[I];if(typeof D=="number"||typeof D=="boolean"){if(B!==D)return U[I]=D,!0}else if(B.equals(D)===!1)return B.copy(D),!0}return!1}function g(y){const M=y.uniforms;let T=0;const U=16;for(let I=0,B=M.length;I<B;I++){const tt=Array.isArray(M[I])?M[I]:[M[I]];for(let x=0,E=tt.length;x<E;x++){const F=tt[x],z=Array.isArray(F.value)?F.value:[F.value];for(let V=0,q=z.length;V<q;V++){const G=z[V],nt=w(G),K=T%U,_t=K%nt.boundary,Rt=K+_t;T+=_t,Rt!==0&&U-Rt<nt.storage&&(T+=U-Rt),F.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=T,T+=nt.storage}}}const D=T%U;return D>0&&(T+=U-D),y.__size=T,y.__cache={},this}function w(y){const M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=48,M.storage=48):y.isMatrix4?(M.boundary=64,M.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),M}function p(y){const M=y.target;M.removeEventListener("dispose",p);const T=r.indexOf(M.__bindingPointIndex);r.splice(T,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete o[M.id]}function m(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class cy{constructor(t={}){const{canvas:e=Zg(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;const f=new Uint32Array(4),g=new Int32Array(4);let w=null,p=null;const m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ve,this.toneMapping=Is,this.toneMappingExposure=1;const M=this;let T=!1,U=0,D=0,I=null,B=-1,tt=null;const x=new He,E=new He;let F=null;const z=new de(0);let V=0,q=e.width,G=e.height,nt=1,K=null,_t=null;const Rt=new He(0,0,q,G),It=new He(0,0,q,G);let ee=!1;const ie=new gh;let st=!1,xt=!1;const Ct=new We,Ut=new We,ne=new N,Zt=new He,Tt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Lt=!1;function Bt(){return I===null?nt:1}let R=n;function ut(A,L){return e.getContext(A,L)}try{const A={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${oh}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",Q,!1),R===null){const L="webgl2";if(R=ut(L,A),R===null)throw ut(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let et,ot,ht,bt,Pt,C,S,O,ct,wt,dt,Ht,Dt,lt,pe,Et,pt,at,St,yt,qt,zt,ue,W;function At(){et=new fx(R),et.init(),zt=new jw(R,et),ot=new ax(R,et,t,zt),ht=new Zw(R),ot.reverseDepthBuffer&&ht.buffers.depth.setReversed(!0),bt=new gx(R),Pt=new Uw,C=new Jw(R,et,ht,Pt,ot,zt,bt),S=new lx(M),O=new ux(M),ct=new S_(R),ue=new ox(R,ct),wt=new px(R,ct,bt,ue),dt=new vx(R,wt,ct,bt),St=new _x(R,ot,C),Et=new cx(Pt),Ht=new Dw(M,S,O,et,ot,ue,Et),Dt=new ry(M,Pt),lt=new Fw,pe=new Vw(et),at=new sx(M,S,O,ht,dt,u,c),pt=new Yw(M,dt,ot),W=new ay(R,bt,ot,ht),yt=new rx(R,et,bt),qt=new mx(R,et,bt),bt.programs=Ht.programs,M.capabilities=ot,M.extensions=et,M.properties=Pt,M.renderLists=lt,M.shadowMap=pt,M.state=ht,M.info=bt}At();const $=new sy(M,R);this.xr=$,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const A=et.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=et.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(A){A!==void 0&&(nt=A,this.setSize(q,G,!1))},this.getSize=function(A){return A.set(q,G)},this.setSize=function(A,L,X=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=A,G=L,e.width=Math.floor(A*nt),e.height=Math.floor(L*nt),X===!0&&(e.style.width=A+"px",e.style.height=L+"px"),this.setViewport(0,0,A,L)},this.getDrawingBufferSize=function(A){return A.set(q*nt,G*nt).floor()},this.setDrawingBufferSize=function(A,L,X){q=A,G=L,nt=X,e.width=Math.floor(A*X),e.height=Math.floor(L*X),this.setViewport(0,0,A,L)},this.getCurrentViewport=function(A){return A.copy(x)},this.getViewport=function(A){return A.copy(Rt)},this.setViewport=function(A,L,X,J){A.isVector4?Rt.set(A.x,A.y,A.z,A.w):Rt.set(A,L,X,J),ht.viewport(x.copy(Rt).multiplyScalar(nt).round())},this.getScissor=function(A){return A.copy(It)},this.setScissor=function(A,L,X,J){A.isVector4?It.set(A.x,A.y,A.z,A.w):It.set(A,L,X,J),ht.scissor(E.copy(It).multiplyScalar(nt).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(A){ht.setScissorTest(ee=A)},this.setOpaqueSort=function(A){K=A},this.setTransparentSort=function(A){_t=A},this.getClearColor=function(A){return A.copy(at.getClearColor())},this.setClearColor=function(){at.setClearColor.apply(at,arguments)},this.getClearAlpha=function(){return at.getClearAlpha()},this.setClearAlpha=function(){at.setClearAlpha.apply(at,arguments)},this.clear=function(A=!0,L=!0,X=!0){let J=0;if(A){let H=!1;if(I!==null){const mt=I.texture.format;H=mt===hh||mt===dh||mt===lh}if(H){const mt=I.texture.type,Ft=mt===ss||mt===ao||mt===jr||mt===jo||mt===ah||mt===ch,Wt=at.getClearColor(),Yt=at.getClearAlpha(),se=Wt.r,he=Wt.g,te=Wt.b;Ft?(f[0]=se,f[1]=he,f[2]=te,f[3]=Yt,R.clearBufferuiv(R.COLOR,0,f)):(g[0]=se,g[1]=he,g[2]=te,g[3]=Yt,R.clearBufferiv(R.COLOR,0,g))}else J|=R.COLOR_BUFFER_BIT}L&&(J|=R.DEPTH_BUFFER_BIT,R.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),X&&(J|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",Q,!1),lt.dispose(),pe.dispose(),Pt.dispose(),S.dispose(),O.dispose(),dt.dispose(),ue.dispose(),W.dispose(),Ht.dispose(),$.dispose(),$.removeEventListener("sessionstart",Ze),$.removeEventListener("sessionend",Cn),ze.stop()};function it(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const A=bt.autoReset,L=pt.enabled,X=pt.autoUpdate,J=pt.needsUpdate,H=pt.type;At(),bt.autoReset=A,pt.enabled=L,pt.autoUpdate=X,pt.needsUpdate=J,pt.type=H}function Q(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Mt(A){const L=A.target;L.removeEventListener("dispose",Mt),Gt(L)}function Gt(A){re(A),Pt.remove(A)}function re(A){const L=Pt.get(A).programs;L!==void 0&&(L.forEach(function(X){Ht.releaseProgram(X)}),A.isShaderMaterial&&Ht.releaseShaderCache(A))}this.renderBufferDirect=function(A,L,X,J,H,mt){L===null&&(L=Tt);const Ft=H.isMesh&&H.matrixWorld.determinant()<0,Wt=Ae(A,L,X,J,H);ht.setMaterial(J,Ft);let Yt=X.index,se=1;if(J.wireframe===!0){if(Yt=wt.getWireframeAttribute(X),Yt===void 0)return;se=2}const he=X.drawRange,te=X.attributes.position;let ye=he.start*se,be=(he.start+he.count)*se;mt!==null&&(ye=Math.max(ye,mt.start*se),be=Math.min(be,(mt.start+mt.count)*se)),Yt!==null?(ye=Math.max(ye,0),be=Math.min(be,Yt.count)):te!=null&&(ye=Math.max(ye,0),be=Math.min(be,te.count));const Oe=be-ye;if(Oe<0||Oe===1/0)return;ue.setup(H,J,Wt,X,Yt);let Pn,Ce=yt;if(Yt!==null&&(Pn=ct.get(Yt),Ce=qt,Ce.setIndex(Pn)),H.isMesh)J.wireframe===!0?(ht.setLineWidth(J.wireframeLinewidth*Bt()),Ce.setMode(R.LINES)):Ce.setMode(R.TRIANGLES);else if(H.isLine){let Qt=J.linewidth;Qt===void 0&&(Qt=1),ht.setLineWidth(Qt*Bt()),H.isLineSegments?Ce.setMode(R.LINES):H.isLineLoop?Ce.setMode(R.LINE_LOOP):Ce.setMode(R.LINE_STRIP)}else H.isPoints?Ce.setMode(R.POINTS):H.isSprite&&Ce.setMode(R.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)Ce.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(et.get("WEBGL_multi_draw"))Ce.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Qt=H._multiDrawStarts,sn=H._multiDrawCounts,_e=H._multiDrawCount,un=Yt?ct.get(Yt).bytesPerElement:1,Bn=Pt.get(J).currentProgram.getUniforms();for(let cn=0;cn<_e;cn++)Bn.setValue(R,"_gl_DrawID",cn),Ce.render(Qt[cn]/un,sn[cn])}else if(H.isInstancedMesh)Ce.renderInstances(ye,Oe,H.count);else if(X.isInstancedBufferGeometry){const Qt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,sn=Math.min(X.instanceCount,Qt);Ce.renderInstances(ye,Oe,sn)}else Ce.render(ye,Oe)};function $t(A,L,X){A.transparent===!0&&A.side===Ye&&A.forceSinglePass===!1?(A.side=Zn,A.needsUpdate=!0,Ie(A,L,X),A.side=Us,A.needsUpdate=!0,Ie(A,L,X),A.side=Ye):Ie(A,L,X)}this.compile=function(A,L,X=null){X===null&&(X=A),p=pe.get(X),p.init(L),y.push(p),X.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),A!==X&&A.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(p.pushLight(H),H.castShadow&&p.pushShadow(H))}),p.setupLights();const J=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const mt=H.material;if(mt)if(Array.isArray(mt))for(let Ft=0;Ft<mt.length;Ft++){const Wt=mt[Ft];$t(Wt,X,H),J.add(Wt)}else $t(mt,X,H),J.add(mt)}),y.pop(),p=null,J},this.compileAsync=function(A,L,X=null){const J=this.compile(A,L,X);return new Promise(H=>{function mt(){if(J.forEach(function(Ft){Pt.get(Ft).currentProgram.isReady()&&J.delete(Ft)}),J.size===0){H(A);return}setTimeout(mt,10)}et.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let ae=null;function tn(A){ae&&ae(A)}function Ze(){ze.stop()}function Cn(){ze.start()}const ze=new Km;ze.setAnimationLoop(tn),typeof self<"u"&&ze.setContext(self),this.setAnimationLoop=function(A){ae=A,$.setAnimationLoop(A),A===null?ze.stop():ze.start()},$.addEventListener("sessionstart",Ze),$.addEventListener("sessionend",Cn),this.render=function(A,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(L),L=$.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,L,I),p=pe.get(A,y.length),p.init(L),y.push(p),Ut.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),ie.setFromProjectionMatrix(Ut),xt=this.localClippingEnabled,st=Et.init(this.clippingPlanes,xt),w=lt.get(A,m.length),w.init(),m.push(w),$.enabled===!0&&$.isPresenting===!0){const mt=M.xr.getDepthSensingMesh();mt!==null&&en(mt,L,-1/0,M.sortObjects)}en(A,L,0,M.sortObjects),w.finish(),M.sortObjects===!0&&w.sort(K,_t),Lt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Lt&&at.addToRenderList(w,A),this.info.render.frame++,st===!0&&Et.beginShadows();const X=p.state.shadowsArray;pt.render(X,A,L),st===!0&&Et.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=w.opaque,H=w.transmissive;if(p.setupLights(),L.isArrayCamera){const mt=L.cameras;if(H.length>0)for(let Ft=0,Wt=mt.length;Ft<Wt;Ft++){const Yt=mt[Ft];ii(J,H,A,Yt)}Lt&&at.render(A);for(let Ft=0,Wt=mt.length;Ft<Wt;Ft++){const Yt=mt[Ft];yn(w,A,Yt,Yt.viewport)}}else H.length>0&&ii(J,H,A,L),Lt&&at.render(A),yn(w,A,L);I!==null&&(C.updateMultisampleRenderTarget(I),C.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(M,A,L),ue.resetDefaultState(),B=-1,tt=null,y.pop(),y.length>0?(p=y[y.length-1],st===!0&&Et.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?w=m[m.length-1]:w=null};function en(A,L,X,J){if(A.visible===!1)return;if(A.layers.test(L.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(L);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ie.intersectsSprite(A)){J&&Zt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ut);const Ft=dt.update(A),Wt=A.material;Wt.visible&&w.push(A,Ft,Wt,X,Zt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ie.intersectsObject(A))){const Ft=dt.update(A),Wt=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Zt.copy(A.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),Zt.copy(Ft.boundingSphere.center)),Zt.applyMatrix4(A.matrixWorld).applyMatrix4(Ut)),Array.isArray(Wt)){const Yt=Ft.groups;for(let se=0,he=Yt.length;se<he;se++){const te=Yt[se],ye=Wt[te.materialIndex];ye&&ye.visible&&w.push(A,Ft,ye,X,Zt.z,te)}}else Wt.visible&&w.push(A,Ft,Wt,X,Zt.z,null)}}const mt=A.children;for(let Ft=0,Wt=mt.length;Ft<Wt;Ft++)en(mt[Ft],L,X,J)}function yn(A,L,X,J){const H=A.opaque,mt=A.transmissive,Ft=A.transparent;p.setupLightsView(X),st===!0&&Et.setGlobalState(M.clippingPlanes,X),J&&ht.viewport(x.copy(J)),H.length>0&&Fe(H,L,X),mt.length>0&&Fe(mt,L,X),Ft.length>0&&Fe(Ft,L,X),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function ii(A,L,X,J){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new Ns(1,1,{generateMipmaps:!0,type:et.has("EXT_color_buffer_half_float")||et.has("EXT_color_buffer_float")?ir:ss,minFilter:oo,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ke.workingColorSpace}));const mt=p.state.transmissionRenderTarget[J.id],Ft=J.viewport||x;mt.setSize(Ft.z,Ft.w);const Wt=M.getRenderTarget();M.setRenderTarget(mt),M.getClearColor(z),V=M.getClearAlpha(),V<1&&M.setClearColor(16777215,.5),M.clear(),Lt&&at.render(X);const Yt=M.toneMapping;M.toneMapping=Is;const se=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),st===!0&&Et.setGlobalState(M.clippingPlanes,J),Fe(A,X,J),C.updateMultisampleRenderTarget(mt),C.updateRenderTargetMipmap(mt),et.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let te=0,ye=L.length;te<ye;te++){const be=L[te],Oe=be.object,Pn=be.geometry,Ce=be.material,Qt=be.group;if(Ce.side===Ye&&Oe.layers.test(J.layers)){const sn=Ce.side;Ce.side=Zn,Ce.needsUpdate=!0,_n(Oe,X,J,Pn,Ce,Qt),Ce.side=sn,Ce.needsUpdate=!0,he=!0}}he===!0&&(C.updateMultisampleRenderTarget(mt),C.updateRenderTargetMipmap(mt))}M.setRenderTarget(Wt),M.setClearColor(z,V),se!==void 0&&(J.viewport=se),M.toneMapping=Yt}function Fe(A,L,X){const J=L.isScene===!0?L.overrideMaterial:null;for(let H=0,mt=A.length;H<mt;H++){const Ft=A[H],Wt=Ft.object,Yt=Ft.geometry,se=J===null?Ft.material:J,he=Ft.group;Wt.layers.test(X.layers)&&_n(Wt,L,X,Yt,se,he)}}function _n(A,L,X,J,H,mt){A.onBeforeRender(M,L,X,J,H,mt),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(M,L,X,J,A,mt),H.transparent===!0&&H.side===Ye&&H.forceSinglePass===!1?(H.side=Zn,H.needsUpdate=!0,M.renderBufferDirect(X,L,J,H,A,mt),H.side=Us,H.needsUpdate=!0,M.renderBufferDirect(X,L,J,H,A,mt),H.side=Ye):M.renderBufferDirect(X,L,J,H,A,mt),A.onAfterRender(M,L,X,J,H,mt)}function Ie(A,L,X){L.isScene!==!0&&(L=Tt);const J=Pt.get(A),H=p.state.lights,mt=p.state.shadowsArray,Ft=H.state.version,Wt=Ht.getParameters(A,H.state,mt,L,X),Yt=Ht.getProgramCacheKey(Wt);let se=J.programs;J.environment=A.isMeshStandardMaterial?L.environment:null,J.fog=L.fog,J.envMap=(A.isMeshStandardMaterial?O:S).get(A.envMap||J.environment),J.envMapRotation=J.environment!==null&&A.envMap===null?L.environmentRotation:A.envMapRotation,se===void 0&&(A.addEventListener("dispose",Mt),se=new Map,J.programs=se);let he=se.get(Yt);if(he!==void 0){if(J.currentProgram===he&&J.lightsStateVersion===Ft)return Te(A,Wt),he}else Wt.uniforms=Ht.getUniforms(A),A.onBeforeCompile(Wt,M),he=Ht.acquireProgram(Wt,Yt),se.set(Yt,he),J.uniforms=Wt.uniforms;const te=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(te.clippingPlanes=Et.uniform),Te(A,Wt),J.needsLights=Re(A),J.lightsStateVersion=Ft,J.needsLights&&(te.ambientLightColor.value=H.state.ambient,te.lightProbe.value=H.state.probe,te.directionalLights.value=H.state.directional,te.directionalLightShadows.value=H.state.directionalShadow,te.spotLights.value=H.state.spot,te.spotLightShadows.value=H.state.spotShadow,te.rectAreaLights.value=H.state.rectArea,te.ltc_1.value=H.state.rectAreaLTC1,te.ltc_2.value=H.state.rectAreaLTC2,te.pointLights.value=H.state.point,te.pointLightShadows.value=H.state.pointShadow,te.hemisphereLights.value=H.state.hemi,te.directionalShadowMap.value=H.state.directionalShadowMap,te.directionalShadowMatrix.value=H.state.directionalShadowMatrix,te.spotShadowMap.value=H.state.spotShadowMap,te.spotLightMatrix.value=H.state.spotLightMatrix,te.spotLightMap.value=H.state.spotLightMap,te.pointShadowMap.value=H.state.pointShadowMap,te.pointShadowMatrix.value=H.state.pointShadowMatrix),J.currentProgram=he,J.uniformsList=null,he}function Ln(A){if(A.uniformsList===null){const L=A.currentProgram.getUniforms();A.uniformsList=ic.seqWithValue(L.seq,A.uniforms)}return A.uniformsList}function Te(A,L){const X=Pt.get(A);X.outputColorSpace=L.outputColorSpace,X.batching=L.batching,X.batchingColor=L.batchingColor,X.instancing=L.instancing,X.instancingColor=L.instancingColor,X.instancingMorph=L.instancingMorph,X.skinning=L.skinning,X.morphTargets=L.morphTargets,X.morphNormals=L.morphNormals,X.morphColors=L.morphColors,X.morphTargetsCount=L.morphTargetsCount,X.numClippingPlanes=L.numClippingPlanes,X.numIntersection=L.numClipIntersection,X.vertexAlphas=L.vertexAlphas,X.vertexTangents=L.vertexTangents,X.toneMapping=L.toneMapping}function Ae(A,L,X,J,H){L.isScene!==!0&&(L=Tt),C.resetTextureUnits();const mt=L.fog,Ft=J.isMeshStandardMaterial?L.environment:null,Wt=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Bs,Yt=(J.isMeshStandardMaterial?O:S).get(J.envMap||Ft),se=J.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,he=!!X.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),te=!!X.morphAttributes.position,ye=!!X.morphAttributes.normal,be=!!X.morphAttributes.color;let Oe=Is;J.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Oe=M.toneMapping);const Pn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ce=Pn!==void 0?Pn.length:0,Qt=Pt.get(J),sn=p.state.lights;if(st===!0&&(xt===!0||A!==tt)){const zn=A===tt&&J.id===B;Et.setState(J,A,zn)}let _e=!1;J.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==sn.state.version||Qt.outputColorSpace!==Wt||H.isBatchedMesh&&Qt.batching===!1||!H.isBatchedMesh&&Qt.batching===!0||H.isBatchedMesh&&Qt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Qt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Qt.instancing===!1||!H.isInstancedMesh&&Qt.instancing===!0||H.isSkinnedMesh&&Qt.skinning===!1||!H.isSkinnedMesh&&Qt.skinning===!0||H.isInstancedMesh&&Qt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Qt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Qt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Qt.instancingMorph===!1&&H.morphTexture!==null||Qt.envMap!==Yt||J.fog===!0&&Qt.fog!==mt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==Et.numPlanes||Qt.numIntersection!==Et.numIntersection)||Qt.vertexAlphas!==se||Qt.vertexTangents!==he||Qt.morphTargets!==te||Qt.morphNormals!==ye||Qt.morphColors!==be||Qt.toneMapping!==Oe||Qt.morphTargetsCount!==Ce)&&(_e=!0):(_e=!0,Qt.__version=J.version);let un=Qt.currentProgram;_e===!0&&(un=Ie(J,L,H));let Bn=!1,cn=!1,lr=!1;const an=un.getUniforms(),si=Qt.uniforms;if(ht.useProgram(un.program)&&(Bn=!0,cn=!0,lr=!0),J.id!==B&&(B=J.id,cn=!0),Bn||tt!==A){ot.reverseDepthBuffer?(Ct.copy(A.projectionMatrix),Jg(Ct),jg(Ct),an.setValue(R,"projectionMatrix",Ct)):an.setValue(R,"projectionMatrix",A.projectionMatrix),an.setValue(R,"viewMatrix",A.matrixWorldInverse);const zn=an.map.cameraPosition;zn!==void 0&&zn.setValue(R,ne.setFromMatrixPosition(A.matrixWorld)),ot.logarithmicDepthBuffer&&an.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&an.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),tt!==A&&(tt=A,cn=!0,lr=!0)}if(H.isSkinnedMesh){an.setOptional(R,H,"bindMatrix"),an.setOptional(R,H,"bindMatrixInverse");const zn=H.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),an.setValue(R,"boneTexture",zn.boneTexture,C))}H.isBatchedMesh&&(an.setOptional(R,H,"batchingTexture"),an.setValue(R,"batchingTexture",H._matricesTexture,C),an.setOptional(R,H,"batchingIdTexture"),an.setValue(R,"batchingIdTexture",H._indirectTexture,C),an.setOptional(R,H,"batchingColorTexture"),H._colorsTexture!==null&&an.setValue(R,"batchingColorTexture",H._colorsTexture,C));const uo=X.morphAttributes;if((uo.position!==void 0||uo.normal!==void 0||uo.color!==void 0)&&St.update(H,X,un),(cn||Qt.receiveShadow!==H.receiveShadow)&&(Qt.receiveShadow=H.receiveShadow,an.setValue(R,"receiveShadow",H.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(si.envMap.value=Yt,si.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&L.environment!==null&&(si.envMapIntensity.value=L.environmentIntensity),cn&&(an.setValue(R,"toneMappingExposure",M.toneMappingExposure),Qt.needsLights&&Le(si,lr),mt&&J.fog===!0&&Dt.refreshFogUniforms(si,mt),Dt.refreshMaterialUniforms(si,J,nt,G,p.state.transmissionRenderTarget[A.id]),ic.upload(R,Ln(Qt),si,C)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ic.upload(R,Ln(Qt),si,C),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&an.setValue(R,"center",H.center),an.setValue(R,"modelViewMatrix",H.modelViewMatrix),an.setValue(R,"normalMatrix",H.normalMatrix),an.setValue(R,"modelMatrix",H.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const zn=J.uniformsGroups;for(let fo=0,aa=zn.length;fo<aa;fo++){const dr=zn[fo];W.update(dr,un),W.bind(dr,un)}}return un}function Le(A,L){A.ambientLightColor.needsUpdate=L,A.lightProbe.needsUpdate=L,A.directionalLights.needsUpdate=L,A.directionalLightShadows.needsUpdate=L,A.pointLights.needsUpdate=L,A.pointLightShadows.needsUpdate=L,A.spotLights.needsUpdate=L,A.spotLightShadows.needsUpdate=L,A.rectAreaLights.needsUpdate=L,A.hemisphereLights.needsUpdate=L}function Re(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,L,X){Pt.get(A.texture).__webglTexture=L,Pt.get(A.depthTexture).__webglTexture=X;const J=Pt.get(A);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=X===void 0,J.__autoAllocateDepthBuffer||et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,L){const X=Pt.get(A);X.__webglFramebuffer=L,X.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(A,L=0,X=0){I=A,U=L,D=X;let J=!0,H=null,mt=!1,Ft=!1;if(A){const Yt=Pt.get(A);if(Yt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(R.FRAMEBUFFER,null),J=!1;else if(Yt.__webglFramebuffer===void 0)C.setupRenderTarget(A);else if(Yt.__hasExternalTextures)C.rebindTextures(A,Pt.get(A.texture).__webglTexture,Pt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const te=A.depthTexture;if(Yt.__boundDepthTexture!==te){if(te!==null&&Pt.has(te)&&(A.width!==te.image.width||A.height!==te.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(A)}}const se=A.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Ft=!0);const he=Pt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(he[L])?H=he[L][X]:H=he[L],mt=!0):A.samples>0&&C.useMultisampledRTT(A)===!1?H=Pt.get(A).__webglMultisampledFramebuffer:Array.isArray(he)?H=he[X]:H=he,x.copy(A.viewport),E.copy(A.scissor),F=A.scissorTest}else x.copy(Rt).multiplyScalar(nt).floor(),E.copy(It).multiplyScalar(nt).floor(),F=ee;if(ht.bindFramebuffer(R.FRAMEBUFFER,H)&&J&&ht.drawBuffers(A,H),ht.viewport(x),ht.scissor(E),ht.setScissorTest(F),mt){const Yt=Pt.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+L,Yt.__webglTexture,X)}else if(Ft){const Yt=Pt.get(A.texture),se=L||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Yt.__webglTexture,X||0,se)}B=-1},this.readRenderTargetPixels=function(A,L,X,J,H,mt,Ft){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Wt=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(Wt=Wt[Ft]),Wt){ht.bindFramebuffer(R.FRAMEBUFFER,Wt);try{const Yt=A.texture,se=Yt.format,he=Yt.type;if(!ot.textureFormatReadable(se)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(he)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=A.width-J&&X>=0&&X<=A.height-H&&R.readPixels(L,X,J,H,zt.convert(se),zt.convert(he),mt)}finally{const Yt=I!==null?Pt.get(I).__webglFramebuffer:null;ht.bindFramebuffer(R.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(A,L,X,J,H,mt,Ft){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Wt=Pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(Wt=Wt[Ft]),Wt){const Yt=A.texture,se=Yt.format,he=Yt.type;if(!ot.textureFormatReadable(se))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(he))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=A.width-J&&X>=0&&X<=A.height-H){ht.bindFramebuffer(R.FRAMEBUFFER,Wt);const te=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,te),R.bufferData(R.PIXEL_PACK_BUFFER,mt.byteLength,R.STREAM_READ),R.readPixels(L,X,J,H,zt.convert(se),zt.convert(he),0);const ye=I!==null?Pt.get(I).__webglFramebuffer:null;ht.bindFramebuffer(R.FRAMEBUFFER,ye);const be=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Kg(R,be,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,te),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,mt),R.deleteBuffer(te),R.deleteSync(be),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,L=null,X=0){A.isTexture!==!0&&(nc("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,A=arguments[1]);const J=Math.pow(2,-X),H=Math.floor(A.image.width*J),mt=Math.floor(A.image.height*J),Ft=L!==null?L.x:0,Wt=L!==null?L.y:0;C.setTexture2D(A,0),R.copyTexSubImage2D(R.TEXTURE_2D,X,0,0,Ft,Wt,H,mt),ht.unbindTexture()},this.copyTextureToTexture=function(A,L,X=null,J=null,H=0){A.isTexture!==!0&&(nc("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,A=arguments[1],L=arguments[2],H=arguments[3]||0,X=null);let mt,Ft,Wt,Yt,se,he;X!==null?(mt=X.max.x-X.min.x,Ft=X.max.y-X.min.y,Wt=X.min.x,Yt=X.min.y):(mt=A.image.width,Ft=A.image.height,Wt=0,Yt=0),J!==null?(se=J.x,he=J.y):(se=0,he=0);const te=zt.convert(L.format),ye=zt.convert(L.type);C.setTexture2D(L,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,L.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,L.unpackAlignment);const be=R.getParameter(R.UNPACK_ROW_LENGTH),Oe=R.getParameter(R.UNPACK_IMAGE_HEIGHT),Pn=R.getParameter(R.UNPACK_SKIP_PIXELS),Ce=R.getParameter(R.UNPACK_SKIP_ROWS),Qt=R.getParameter(R.UNPACK_SKIP_IMAGES),sn=A.isCompressedTexture?A.mipmaps[H]:A.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,sn.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,sn.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Wt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Yt),A.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,H,se,he,mt,Ft,te,ye,sn.data):A.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,H,se,he,sn.width,sn.height,te,sn.data):R.texSubImage2D(R.TEXTURE_2D,H,se,he,mt,Ft,te,ye,sn),R.pixelStorei(R.UNPACK_ROW_LENGTH,be),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Oe),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Pn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ce),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Qt),H===0&&L.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),ht.unbindTexture()},this.copyTextureToTexture3D=function(A,L,X=null,J=null,H=0){A.isTexture!==!0&&(nc("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,J=arguments[1]||null,A=arguments[2],L=arguments[3],H=arguments[4]||0);let mt,Ft,Wt,Yt,se,he,te,ye,be;const Oe=A.isCompressedTexture?A.mipmaps[H]:A.image;X!==null?(mt=X.max.x-X.min.x,Ft=X.max.y-X.min.y,Wt=X.max.z-X.min.z,Yt=X.min.x,se=X.min.y,he=X.min.z):(mt=Oe.width,Ft=Oe.height,Wt=Oe.depth,Yt=0,se=0,he=0),J!==null?(te=J.x,ye=J.y,be=J.z):(te=0,ye=0,be=0);const Pn=zt.convert(L.format),Ce=zt.convert(L.type);let Qt;if(L.isData3DTexture)C.setTexture3D(L,0),Qt=R.TEXTURE_3D;else if(L.isDataArrayTexture||L.isCompressedArrayTexture)C.setTexture2DArray(L,0),Qt=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,L.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,L.unpackAlignment);const sn=R.getParameter(R.UNPACK_ROW_LENGTH),_e=R.getParameter(R.UNPACK_IMAGE_HEIGHT),un=R.getParameter(R.UNPACK_SKIP_PIXELS),Bn=R.getParameter(R.UNPACK_SKIP_ROWS),cn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,Oe.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Oe.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Yt),R.pixelStorei(R.UNPACK_SKIP_ROWS,se),R.pixelStorei(R.UNPACK_SKIP_IMAGES,he),A.isDataTexture||A.isData3DTexture?R.texSubImage3D(Qt,H,te,ye,be,mt,Ft,Wt,Pn,Ce,Oe.data):L.isCompressedArrayTexture?R.compressedTexSubImage3D(Qt,H,te,ye,be,mt,Ft,Wt,Pn,Oe.data):R.texSubImage3D(Qt,H,te,ye,be,mt,Ft,Wt,Pn,Ce,Oe),R.pixelStorei(R.UNPACK_ROW_LENGTH,sn),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,_e),R.pixelStorei(R.UNPACK_SKIP_PIXELS,un),R.pixelStorei(R.UNPACK_SKIP_ROWS,Bn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,cn),H===0&&L.generateMipmaps&&R.generateMipmap(Qt),ht.unbindTexture()},this.initRenderTarget=function(A){Pt.get(A).__webglFramebuffer===void 0&&C.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?C.setTextureCube(A,0):A.isData3DTexture?C.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?C.setTexture2DArray(A,0):C.setTexture2D(A,0),ht.unbindTexture()},this.resetState=function(){U=0,D=0,I=null,ht.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Qi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===fh?"display-p3":"srgb",e.unpackColorSpace=ke.workingColorSpace===Sc?"display-p3":"srgb"}}class rr{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new de(t),this.near=e,this.far=n}clone(){return new rr(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ec extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class ly{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qd,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Vn=new N;class mc{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyMatrix4(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.applyNormalMatrix(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Vn.fromBufferAttribute(this,e),Vn.transformDirection(t),this.setXYZ(e,Vn.x,Vn.y,Vn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=wi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ve(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=wi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=wi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=wi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=wi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ve(e,this.array),n=Ve(n,this.array),s=Ve(s,this.array),o=Ve(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new di(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new mc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class eh extends sr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new de(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Fo;const Fr=new N,Oo=new N,Bo=new N,zo=new Vt,Or=new Vt,i1=new We,za=new N,Br=new N,ka=new N,kp=new Vt,td=new Vt,Hp=new Vt;class Vp extends gn{constructor(t=new eh){if(super(),this.isSprite=!0,this.type="Sprite",Fo===void 0){Fo=new Rn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ly(e,5);Fo.setIndex([0,1,2,0,2,3]),Fo.setAttribute("position",new mc(n,3,0,!1)),Fo.setAttribute("uv",new mc(n,2,3,!1))}this.geometry=Fo,this.material=t,this.center=new Vt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Oo.setFromMatrixScale(this.matrixWorld),i1.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Bo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Oo.multiplyScalar(-Bo.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Ha(za.set(-.5,-.5,0),Bo,r,Oo,s,o),Ha(Br.set(.5,-.5,0),Bo,r,Oo,s,o),Ha(ka.set(.5,.5,0),Bo,r,Oo,s,o),kp.set(0,0),td.set(1,0),Hp.set(1,1);let a=t.ray.intersectTriangle(za,Br,ka,!1,Fr);if(a===null&&(Ha(Br.set(-.5,.5,0),Bo,r,Oo,s,o),td.set(0,1),a=t.ray.intersectTriangle(za,ka,Br,!1,Fr),a===null))return;const c=t.ray.origin.distanceTo(Fr);c<t.near||c>t.far||e.push({distance:c,point:Fr.clone(),uv:ci.getInterpolation(Fr,za,Br,ka,kp,td,Hp,new Vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ha(i,t,e,n,s,o){zo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Or.x=o*zo.x-s*zo.y,Or.y=s*zo.x+o*zo.y):Or.copy(zo),i.copy(t),i.x+=Or.x,i.y+=Or.y,i.applyMatrix4(i1)}class rn extends Fn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Oi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const d=n[s],u=n[s+1]-d,f=(r-d)/u;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new Vt:new N);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new N,s=[],o=[],r=[],a=new N,c=new We;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new N)}o[0]=new N,r[0]=new N;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(En(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(En(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class vh extends Oi{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Vt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*d-f*h+this.aX,l=u*h+f*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class dy extends vh{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function xh(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,d,h){let u=(r-o)/l-(a-o)/(l+d)+(a-r)/d,f=(a-r)/d-(c-r)/(d+h)+(c-a)/h;u*=d,f*=d,s(r,a,u,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Va=new N,ed=new xh,nd=new xh,id=new xh;class s1 extends Oi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%o]:(Va.subVectors(s[0],s[1]).add(s[0]),l=Va);const h=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(Va.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=Va),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(h),f),w=Math.pow(h.distanceToSquared(u),f),p=Math.pow(u.distanceToSquared(d),f);w<1e-4&&(w=1),g<1e-4&&(g=w),p<1e-4&&(p=w),ed.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,g,w,p),nd.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,g,w,p),id.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,g,w,p)}else this.curveType==="catmullrom"&&(ed.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),nd.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),id.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return n.set(ed.calc(c),nd.calc(c),id.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Gp(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function hy(i,t){const e=1-i;return e*e*t}function uy(i,t){return 2*(1-i)*i*t}function fy(i,t){return i*i*t}function Yr(i,t,e,n){return hy(i,t)+uy(i,e)+fy(i,n)}function py(i,t){const e=1-i;return e*e*e*t}function my(i,t){const e=1-i;return 3*e*e*i*t}function gy(i,t){return 3*(1-i)*i*i*t}function _y(i,t){return i*i*i*t}function $r(i,t,e,n,s){return py(i,t)+my(i,e)+gy(i,n)+_y(i,s)}class o1 extends Oi{constructor(t=new Vt,e=new Vt,n=new Vt,s=new Vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Vt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set($r(t,s.x,o.x,r.x,a.x),$r(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vy extends Oi{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set($r(t,s.x,o.x,r.x,a.x),$r(t,s.y,o.y,r.y,a.y),$r(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class r1 extends Oi{constructor(t=new Vt,e=new Vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Vt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class xy extends Oi{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class a1 extends Oi{constructor(t=new Vt,e=new Vt,n=new Vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Vt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Yr(t,s.x,o.x,r.x),Yr(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wy extends Oi{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Yr(t,s.x,o.x,r.x),Yr(t,s.y,o.y,r.y),Yr(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class c1 extends Oi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Vt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],d=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(Gp(a,c.x,l.x,d.x,h.x),Gp(a,c.y,l.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Vt().fromArray(s))}return this}}var Wp=Object.freeze({__proto__:null,ArcCurve:dy,CatmullRomCurve3:s1,CubicBezierCurve:o1,CubicBezierCurve3:vy,EllipseCurve:vh,LineCurve:r1,LineCurve3:xy,QuadraticBezierCurve:a1,QuadraticBezierCurve3:wy,SplineCurve:c1});class yy extends Oi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wp[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Wp[s.type]().fromJSON(s))}return this}}class My extends yy{constructor(t){super(),this.type="Path",this.currentPoint=new Vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new r1(this.currentPoint.clone(),new Vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new a1(this.currentPoint.clone(),new Vt(t,e),new Vt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new o1(this.currentPoint.clone(),new Vt(t,e),new Vt(n,s),new Vt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new c1(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new vh(t,e,n,s,o,r,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class wh extends Rn{constructor(t=[new Vt(0,-.5),new Vt(.5,0),new Vt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=En(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],d=1/e,h=new N,u=new Vt,f=new N,g=new N,w=new N;let p=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,w.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(w.x,w.y,w.z);break;default:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=w.x,f.y+=w.y,f.z+=w.z,f.normalize(),c.push(f.x,f.y,f.z),w.copy(g)}for(let y=0;y<=e;y++){const M=n+y*d*s,T=Math.sin(M),U=Math.cos(M);for(let D=0;D<=t.length-1;D++){h.x=t[D].x*T,h.y=t[D].y,h.z=t[D].x*U,r.push(h.x,h.y,h.z),u.x=y/e,u.y=D/(t.length-1),a.push(u.x,u.y);const I=c[3*D+0]*T,B=c[3*D+1],tt=c[3*D+0]*U;l.push(I,B,tt)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){const T=M+y*t.length,U=T,D=T+t.length,I=T+t.length+1,B=T+1;o.push(U,D,B),o.push(I,B,D)}this.setIndex(o),this.setAttribute("position",new Xe(r,3)),this.setAttribute("uv",new Xe(a,2)),this.setAttribute("normal",new Xe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wh(t.points,t.segments,t.phiStart,t.phiLength)}}class ei extends wh{constructor(t=1,e=1,n=4,s=8){const o=new My;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new ei(t.radius,t.length,t.capSegments,t.radialSegments)}}class Fi extends Rn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new N,d=new Vt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const f=n+h/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(r[u]/t+1)/2,d.y=(r[u+1]/t+1)/2,c.push(d.x,d.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Xe(r,3)),this.setAttribute("normal",new Xe(a,3)),this.setAttribute("uv",new Xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class rt extends Rn{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const d=[],h=[],u=[],f=[];let g=0;const w=[],p=n/2;let m=0;y(),r===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new Xe(h,3)),this.setAttribute("normal",new Xe(u,3)),this.setAttribute("uv",new Xe(f,2));function y(){const T=new N,U=new N;let D=0;const I=(e-t)/n;for(let B=0;B<=o;B++){const tt=[],x=B/o,E=x*(e-t)+t;for(let F=0;F<=s;F++){const z=F/s,V=z*c+a,q=Math.sin(V),G=Math.cos(V);U.x=E*q,U.y=-x*n+p,U.z=E*G,h.push(U.x,U.y,U.z),T.set(q,I,G).normalize(),u.push(T.x,T.y,T.z),f.push(z,1-x),tt.push(g++)}w.push(tt)}for(let B=0;B<s;B++)for(let tt=0;tt<o;tt++){const x=w[tt][B],E=w[tt+1][B],F=w[tt+1][B+1],z=w[tt][B+1];t>0&&(d.push(x,E,z),D+=3),e>0&&(d.push(E,F,z),D+=3)}l.addGroup(m,D,0),m+=D}function M(T){const U=g,D=new Vt,I=new N;let B=0;const tt=T===!0?t:e,x=T===!0?1:-1;for(let F=1;F<=s;F++)h.push(0,p*x,0),u.push(0,x,0),f.push(.5,.5),g++;const E=g;for(let F=0;F<=s;F++){const V=F/s*c+a,q=Math.cos(V),G=Math.sin(V);I.x=tt*G,I.y=p*x,I.z=tt*q,h.push(I.x,I.y,I.z),u.push(0,x,0),D.x=q*.5+.5,D.y=G*.5*x+.5,f.push(D.x,D.y),g++}for(let F=0;F<s;F++){const z=U+F,V=E+F;T===!0?d.push(V,V+1,z):d.push(V+1,V,z),B+=3}l.addGroup(m,B,T===!0?1:2),m+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class $n extends rt{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new $n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class yh extends Rn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),d(),this.setAttribute("position",new Xe(o,3)),this.setAttribute("normal",new Xe(o.slice(),3)),this.setAttribute("uv",new Xe(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const M=new N,T=new N,U=new N;for(let D=0;D<e.length;D+=3)f(e[D+0],M),f(e[D+1],T),f(e[D+2],U),c(M,T,U,y)}function c(y,M,T,U){const D=U+1,I=[];for(let B=0;B<=D;B++){I[B]=[];const tt=y.clone().lerp(T,B/D),x=M.clone().lerp(T,B/D),E=D-B;for(let F=0;F<=E;F++)F===0&&B===D?I[B][F]=tt:I[B][F]=tt.clone().lerp(x,F/E)}for(let B=0;B<D;B++)for(let tt=0;tt<2*(D-B)-1;tt++){const x=Math.floor(tt/2);tt%2===0?(u(I[B][x+1]),u(I[B+1][x]),u(I[B][x])):(u(I[B][x+1]),u(I[B+1][x+1]),u(I[B+1][x]))}}function l(y){const M=new N;for(let T=0;T<o.length;T+=3)M.x=o[T+0],M.y=o[T+1],M.z=o[T+2],M.normalize().multiplyScalar(y),o[T+0]=M.x,o[T+1]=M.y,o[T+2]=M.z}function d(){const y=new N;for(let M=0;M<o.length;M+=3){y.x=o[M+0],y.y=o[M+1],y.z=o[M+2];const T=p(y)/2/Math.PI+.5,U=m(y)/Math.PI+.5;r.push(T,1-U)}g(),h()}function h(){for(let y=0;y<r.length;y+=6){const M=r[y+0],T=r[y+2],U=r[y+4],D=Math.max(M,T,U),I=Math.min(M,T,U);D>.9&&I<.1&&(M<.2&&(r[y+0]+=1),T<.2&&(r[y+2]+=1),U<.2&&(r[y+4]+=1))}}function u(y){o.push(y.x,y.y,y.z)}function f(y,M){const T=y*3;M.x=t[T+0],M.y=t[T+1],M.z=t[T+2]}function g(){const y=new N,M=new N,T=new N,U=new N,D=new Vt,I=new Vt,B=new Vt;for(let tt=0,x=0;tt<o.length;tt+=9,x+=6){y.set(o[tt+0],o[tt+1],o[tt+2]),M.set(o[tt+3],o[tt+4],o[tt+5]),T.set(o[tt+6],o[tt+7],o[tt+8]),D.set(r[x+0],r[x+1]),I.set(r[x+2],r[x+3]),B.set(r[x+4],r[x+5]),U.copy(y).add(M).add(T).divideScalar(3);const E=p(U);w(D,x+0,y,E),w(I,x+2,M,E),w(B,x+4,T,E)}}function w(y,M,T,U){U<0&&y.x===1&&(r[M]=y.x-1),T.x===0&&T.z===0&&(r[M]=U/2/Math.PI+.5)}function p(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new yh(t.vertices,t.indices,t.radius,t.details)}}class Tc extends yh{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Tc(t.radius,t.detail)}}class Mh extends Rn{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],d=[];let h=t;const u=(e-t)/s,f=new N,g=new Vt;for(let w=0;w<=s;w++){for(let p=0;p<=n;p++){const m=o+p/n*r;f.x=h*Math.cos(m),f.y=h*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,d.push(g.x,g.y)}h+=u}for(let w=0;w<s;w++){const p=w*(n+1);for(let m=0;m<n;m++){const y=m+p,M=y,T=y+n+1,U=y+n+2,D=y+1;a.push(M,T,D),a.push(T,U,D)}}this.setIndex(a),this.setAttribute("position",new Xe(c,3)),this.setAttribute("normal",new Xe(l,3)),this.setAttribute("uv",new Xe(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mh(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Xt extends Rn{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const d=[],h=new N,u=new N,f=[],g=[],w=[],p=[];for(let m=0;m<=n;m++){const y=[],M=m/n;let T=0;m===0&&r===0?T=.5/e:m===n&&c===Math.PI&&(T=-.5/e);for(let U=0;U<=e;U++){const D=U/e;h.x=-t*Math.cos(s+D*o)*Math.sin(r+M*a),h.y=t*Math.cos(r+M*a),h.z=t*Math.sin(s+D*o)*Math.sin(r+M*a),g.push(h.x,h.y,h.z),u.copy(h).normalize(),w.push(u.x,u.y,u.z),p.push(D+T,1-M),y.push(l++)}d.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const M=d[m][y+1],T=d[m][y],U=d[m+1][y],D=d[m+1][y+1];(m!==0||r>0)&&f.push(M,T,D),(m!==n-1||c<Math.PI)&&f.push(T,U,D)}this.setIndex(f),this.setAttribute("position",new Xe(g,3)),this.setAttribute("normal",new Xe(w,3)),this.setAttribute("uv",new Xe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class An extends Rn{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],d=new N,h=new N,u=new N;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const w=g/s*o,p=f/n*Math.PI*2;h.x=(t+e*Math.cos(p))*Math.cos(w),h.y=(t+e*Math.cos(p))*Math.sin(w),h.z=e*Math.sin(p),a.push(h.x,h.y,h.z),d.x=t*Math.cos(w),d.y=t*Math.sin(w),u.subVectors(h,d).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const w=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,y=(s+1)*f+g;r.push(w,p,y),r.push(p,m,y)}this.setIndex(r),this.setAttribute("position",new Xe(a,3)),this.setAttribute("normal",new Xe(c,3)),this.setAttribute("uv",new Xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new An(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class le extends sr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Om,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function Ga(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Sy(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function by(i){function t(s,o){return i[s]-i[o]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Xp(i,t,e){const n=i.length,s=new i.constructor(n);for(let o=0,r=0;r!==n;++o){const a=e[o]*t;for(let c=0;c!==t;++c)s[r++]=i[a+c]}return s}function l1(i,t,e,n){let s=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[s++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(t.push(o.time),e.push.apply(e,r)),o=i[s++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(t.push(o.time),r.toArray(e,e.length)),o=i[s++];while(o!==void 0);else do r=o[n],r!==void 0&&(t.push(o.time),e.push(r)),o=i[s++];while(o!==void 0)}class Ac{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],o=e[n-1];t:{e:{let r;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=e[++n],t<s)break e}r=e.length;break n}if(!(t>=o)){const a=e[1];t<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=e[--n-1],t>=o)break e}r=n,n=0;break n}break t}for(;n<r;){const a=n+r>>>1;t<e[a]?r=a:n=a+1}if(s=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s;for(let r=0;r!==s;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Ey extends Ac{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ko,endingEnd:ko}}intervalChanged_(t,e,n){const s=this.parameterPositions;let o=t-2,r=t+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case Ho:o=t,a=2*e-n;break;case dc:o=s.length-2,a=e+s[o]-s[o+1];break;default:o=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ho:r=t,c=2*n-e;break;case dc:r=1,c=n+s[1]-s[0];break;default:r=t-1,c=e}const l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=o*d,this._offsetNext=r*d}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),w=g*g,p=w*g,m=-u*p+2*u*w-u*g,y=(1+u)*p+(-1.5-2*u)*w+(-.5+u)*g+1,M=(-1-f)*p+(1.5+f)*w+.5*g,T=f*p-f*w;for(let U=0;U!==a;++U)o[U]=m*r[d+U]+y*r[l+U]+M*r[c+U]+T*r[h+U];return o}}class d1 extends Ac{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),h=1-d;for(let u=0;u!==a;++u)o[u]=r[l+u]*h+r[c+u]*d;return o}}class Ty extends Ac{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class Bi{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ga(e,this.TimeBufferType),this.values=Ga(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ga(t.times,Array),values:Ga(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ty(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new d1(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ey(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case lc:e=this.InterpolantFactoryMethodDiscrete;break;case jd:e=this.InterpolantFactoryMethodLinear;break;case El:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lc;case this.InterpolantFactoryMethodLinear:return jd;case this.InterpolantFactoryMethodSmooth:return El}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let o=0,r=s-1;for(;o!==s&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),t=!1;break}r=c}if(s!==void 0&&Sy(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===El,o=t.length-1;let r=1;for(let a=1;a<o;++a){let c=!1;const l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{const h=a*n,u=h-n,f=h+n;for(let g=0;g!==n;++g){const w=e[h+g];if(w!==e[u+g]||w!==e[f+g]){c=!0;break}}}if(c){if(a!==r){t[r]=t[a];const h=a*n,u=r*n;for(let f=0;f!==n;++f)e[u+f]=e[h+f]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)e[c+l]=e[a+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}Bi.prototype.TimeBufferType=Float32Array;Bi.prototype.ValueBufferType=Float32Array;Bi.prototype.DefaultInterpolation=jd;class ar extends Bi{constructor(t,e,n){super(t,e,n)}}ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=lc;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;class h1 extends Bi{}h1.prototype.ValueTypeName="color";class ta extends Bi{}ta.prototype.ValueTypeName="number";class Ay extends Ac{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e);let l=t*a;for(let d=l+a;l!==d;l+=4)ns.slerpFlat(o,0,r,l-a,r,l,c);return o}}class Rc extends Bi{InterpolantFactoryMethodLinear(t){return new Ay(this.times,this.values,this.getValueSize(),t)}}Rc.prototype.ValueTypeName="quaternion";Rc.prototype.InterpolantFactoryMethodSmooth=void 0;class cr extends Bi{constructor(t,e,n){super(t,e,n)}}cr.prototype.ValueTypeName="string";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=lc;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;class gc extends Bi{}gc.prototype.ValueTypeName="vector";class Zr{constructor(t="",e=-1,n=[],s=uh){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Di(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let r=0,a=n.length;r!==a;++r)e.push(Cy(n[r]).scale(s));const o=new this(t.name,t.duration,e,t.blendMode);return o.uuid=t.uuid,o}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let o=0,r=n.length;o!==r;++o)e.push(Bi.toJSON(n[o]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const o=e.length,r=[];for(let a=0;a<o;a++){let c=[],l=[];c.push((a+o-1)%o,a,(a+1)%o),l.push(0,1,0);const d=by(c);c=Xp(c,1,d),l=Xp(l,1,d),!s&&c[0]===0&&(c.push(o),l.push(l[0])),r.push(new ta(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],d=l.name.match(o);if(d&&d.length>1){const h=d[1];let u=s[h];u||(s[h]=u=[]),u.push(l)}}const r=[];for(const a in s)r.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return r}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,f,g,w){if(f.length!==0){const p=[],m=[];l1(f,p,m,g),p.length!==0&&w.push(new h(u,p,m))}},s=[],o=t.name||"default",r=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let h=0;h<l.length;h++){const u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const f={};let g;for(g=0;g<u.length;g++)if(u[g].morphTargets)for(let w=0;w<u[g].morphTargets.length;w++)f[u[g].morphTargets[w]]=-1;for(const w in f){const p=[],m=[];for(let y=0;y!==u[g].morphTargets.length;++y){const M=u[g];p.push(M.time),m.push(M.morphTarget===w?1:0)}s.push(new ta(".morphTargetInfluence["+w+"]",p,m))}c=f.length*r}else{const f=".bones["+e[h].name+"]";n(gc,f+".position",u,"pos",s),n(Rc,f+".quaternion",u,"rot",s),n(gc,f+".scale",u,"scl",s)}}return s.length===0?null:new this(o,c,s,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const o=this.tracks[n];e=Math.max(e,o.times[o.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Ry(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ta;case"vector":case"vector2":case"vector3":case"vector4":return gc;case"color":return h1;case"quaternion":return Rc;case"bool":case"boolean":return ar;case"string":return cr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Cy(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Ry(i.type);if(i.times===void 0){const e=[],n=[];l1(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const qp={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Py{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,o===!1&&s.onStart!==void 0&&s.onStart(d,r,a),o=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}}const Iy=new Py;class Sh{constructor(t){this.manager=t!==void 0?t:Iy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Sh.DEFAULT_MATERIAL_NAME="__DEFAULT";class Ly extends Sh{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=qp.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=Qr("img");function c(){d(),qp.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(h){d(),s&&s(h),o.manager.itemError(t),o.manager.itemEnd(t)}function d(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class Fs extends Sh{constructor(t){super(t)}load(t,e,n,s){const o=new Fn,r=new Ly(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class oa extends gn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new de(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Cc extends oa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const sd=new We,Yp=new N,$p=new N;class bh{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gh,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new He(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Yp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Yp),$p.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($p),e.updateMatrixWorld(),sd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sd),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(sd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class Dy extends bh{constructor(){super(new qn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=tr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Zp extends oa{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new Dy}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Kp=new We,zr=new N,od=new N;class Uy extends bh{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Vt(4,2),this._viewportCount=6,this._viewports=[new He(2,1,1,1),new He(0,1,1,1),new He(3,1,1,1),new He(1,1,1,1),new He(3,0,1,1),new He(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),zr.setFromMatrixPosition(t.matrixWorld),n.position.copy(zr),od.copy(n.position),od.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(od),n.updateMatrixWorld(),s.makeTranslation(-zr.x,-zr.y,-zr.z),Kp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kp)}}class dn extends oa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Uy}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Ny extends bh{constructor(){super(new Jm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pc extends oa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new Ny}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Fy extends oa{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Oy{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Jp(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Jp();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Jp(){return performance.now()}class By{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,o,r;switch(e){case"quaternion":s=this._slerp,o=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,o=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,o=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=o,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,s=this.valueSize,o=t*s+s;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==s;++a)n[o+a]=n[a];r=e}else{r+=e;const a=e/r;this._mixBufferRegion(n,o,0,a,s)}this.cumulativeWeight=r}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,s=t*e+e,o=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,o<1){const c=e*this._origIndex;this._mixBufferRegion(n,s,c,1-o,e)}r>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let o=n,r=s;o!==r;++o)e[o]=e[s+o%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,o){if(s>=.5)for(let r=0;r!==o;++r)t[e+r]=t[n+r]}_slerp(t,e,n,s){ns.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,o){const r=this._workIndex*o;ns.multiplyQuaternionsFlat(t,r,t,e,t,n),ns.slerpFlat(t,e,t,e,t,r,s)}_lerp(t,e,n,s,o){const r=1-s;for(let a=0;a!==o;++a){const c=e+a;t[c]=t[c]*r+t[n+a]*s}}_lerpAdditive(t,e,n,s,o){for(let r=0;r!==o;++r){const a=e+r;t[a]=t[a]+t[n+r]*s}}}const Eh="\\[\\]\\.:\\/",zy=new RegExp("["+Eh+"]","g"),Th="[^"+Eh+"]",ky="[^"+Eh.replace("\\.","")+"]",Hy=/((?:WC+[\/:])*)/.source.replace("WC",Th),Vy=/(WCOD+)?/.source.replace("WCOD",ky),Gy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Th),Wy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Th),Xy=new RegExp("^"+Hy+Vy+Gy+Wy+"$"),qy=["material","materials","bones","map"];class Yy{constructor(t,e,n){const s=n||Ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ge{constructor(t,e,n){this.path=e,this.parsedPath=n||Ge.parseTrackName(e),this.node=Ge.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Ge.Composite(t,e,n):new Ge(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zy,"")}static parseTrackName(t){const e=Xy.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const o=n.nodeName.substring(s+1);qy.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let o=e.propertyIndex;if(t||(t=Ge.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const r=t[s];if(r===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ge.Composite=Yy;Ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ge.prototype.GetterByBindingType=[Ge.prototype._getValue_direct,Ge.prototype._getValue_array,Ge.prototype._getValue_arrayElement,Ge.prototype._getValue_toArray];Ge.prototype.SetterByBindingTypeAndVersioning=[[Ge.prototype._setValue_direct,Ge.prototype._setValue_direct_setNeedsUpdate,Ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_array,Ge.prototype._setValue_array_setNeedsUpdate,Ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_arrayElement,Ge.prototype._setValue_arrayElement_setNeedsUpdate,Ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ge.prototype._setValue_fromArray,Ge.prototype._setValue_fromArray_setNeedsUpdate,Ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class $y{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;const o=e.tracks,r=o.length,a=new Array(r),c={endingStart:ko,endingEnd:ko};for(let l=0;l!==r;++l){const d=o[l].createInterpolant(null);a[l]=d,d.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=wg,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const s=this._clip.duration,o=t._clip.duration,r=o/s,a=s/o;t.warp(1,r,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const s=this._mixer,o=s.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=o,c[1]=o+n,l[0]=t/r,l[1]=e/r,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}const o=this._startTime;if(o!==null){const c=(t-o)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const r=this._updateTime(e),a=this._updateWeight(t);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Mg:for(let d=0,h=c.length;d!==h;++d)c[d].evaluate(r),l[d].accumulateAdditive(a);break;case uh:default:for(let d=0,h=c.length;d!==h;++d)c[d].evaluate(r),l[d].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let s=this.time+t,o=this._loopCount;const r=n===yg;if(t===0)return o===-1?s:r&&(o&1)===1?e-s:s;if(n===xg){o===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(o===-1&&(t>=0?(o=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),s>=e||s<0){const a=Math.floor(s/e);s-=e*a,o+=Math.abs(a);const c=this.repetitions-o;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,r)}else this._setEndings(!1,!1,r);this._loopCount=o,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(r&&(o&1)===1)return e-s}return s}_setEndings(t,e,n){const s=this._interpolantSettings;n?(s.endingStart=Ho,s.endingEnd=Ho):(t?s.endingStart=this.zeroSlopeAtStart?Ho:ko:s.endingStart=dc,e?s.endingEnd=this.zeroSlopeAtEnd?Ho:ko:s.endingEnd=dc)}_scheduleFading(t,e,n){const s=this._mixer,o=s.time;let r=this._weightInterpolant;r===null&&(r=s._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,c=r.sampleValues;return a[0]=o,c[0]=e,a[1]=o+t,c[1]=n,this}}const Zy=new Float32Array(1);class Ky extends lo{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,s=t._clip.tracks,o=s.length,r=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let d=l[c];d===void 0&&(d={},l[c]=d);for(let h=0;h!==o;++h){const u=s[h],f=u.name;let g=d[f];if(g!==void 0)++g.referenceCount,r[h]=g;else{if(g=r[h],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}const w=e&&e._propertyBindings[h].binding.parsedPath;g=new By(Ge.create(n,f,w),u.ValueTypeName,u.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),r[h]=g}a[h].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,s=t._clip.uuid,o=this._actionsByClip[s];this._bindAction(t,o&&o.knownActions[0]),this._addInactiveAction(t,s,n)}const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];o.useCount++===0&&(this._lendBinding(o),o.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.useCount===0&&(o.restoreOriginalState(),this._takeBackBinding(o))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const s=this._actions,o=this._actionsByClip;let r=o[e];if(r===void 0)r={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,o[e]=r;else{const a=r.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),r.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;const o=t._clip.uuid,r=this._actionsByClip,a=r[o],c=a.knownActions,l=c[c.length-1],d=t._byClipCacheIndex;l._byClipCacheIndex=d,c[d]=l,c.pop(),t._byClipCacheIndex=null;const h=a.actionByRoot,u=(t._localRoot||this._root).uuid;delete h[u],c.length===0&&delete r[o],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.referenceCount===0&&this._removeInactiveBinding(o)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_addInactiveBinding(t,e,n){const s=this._bindingsByRootAndName,o=this._bindings;let r=s[e];r===void 0&&(r={},s[e]=r),r[n]=t,t._cacheIndex=o.length,o.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,s=n.rootNode.uuid,o=n.path,r=this._bindingsByRootAndName,a=r[s],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[o],Object.keys(a).length===0&&delete r[s]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new d1(new Float32Array(2),new Float32Array(2),1,Zy),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,o=e[s];t.__cacheIndex=s,e[s]=t,o.__cacheIndex=n,e[n]=o}clipAction(t,e,n){const s=e||this._root,o=s.uuid;let r=typeof t=="string"?Zr.findByName(s,t):t;const a=r!==null?r.uuid:t,c=this._actionsByClip[a];let l=null;if(n===void 0&&(r!==null?n=r.blendMode:n=uh),c!==void 0){const h=c.actionByRoot[o];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],r===null&&(r=l._clip)}if(r===null)return null;const d=new $y(this,r,e,n);return this._bindAction(d,l),this._addInactiveAction(d,a,o),d}existingAction(t,e){const n=e||this._root,s=n.uuid,o=typeof t=="string"?Zr.findByName(n,t):t,r=o?o.uuid:t,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,s=this.time+=t,o=Math.sign(t),r=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(s,t,o,r);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(r);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,s=this._actionsByClip,o=s[n];if(o!==void 0){const r=o.knownActions;for(let a=0,c=r.length;a!==c;++a){const l=r[a];this._deactivateAction(l);const d=l._cacheIndex,h=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=d,e[d]=h,e.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const r in n){const a=n[r].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,o=s[e];if(o!==void 0)for(const r in o){const a=o[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oh);const Ls=[{id:"cinema",facade:"art/facade_cinema.webp",interior:"art/int_cinema.webp",name:"سينما ليدو",blurb:"قلب البلد. سينما ليدو على الطريق، والفيلم اللي معروض اسمه «حدوتة».",x:0,z:-16,radius:14,enterLabel:"ادخل القاعة",hotspotLabel:"اتفرج على «حدوتة»",tour:1},{id:"gem",facade:"art/facade_gem.webp",interior:"art/int_museum.webp",name:"المتحف المصري الكبير",blurb:"المتحف بواجهته العالية، والأهرامات وراه على طول.",x:86,z:-64,radius:18,enterLabel:"ادخل القاعات",hotspotLabel:"شوف القناع الذهبي",tour:2},{id:"pyramids",facade:"art/facade_pyramids.webp",interior:"art/int_pyramid.webp",name:"الأهرامات",blurb:"تلات أهرام في الرملة، والقعدة هناك هادية والهوا حلو.",x:90,z:-150,radius:30,enterLabel:"ادخل الهرم",hotspotLabel:"افتح حجرة الملك",tour:3},{id:"mosque",facade:"art/facade_mosque.webp",interior:"art/int_mosque.webp",name:"مسجد نوري خطاب",blurb:"مسجد نوري خطاب بقبته ومنارتين، وساحته واسعة.",x:-56,z:-26,radius:14,enterLabel:"ادخل الجامع",hotspotLabel:"اقرا الفاتحة",tour:4},{id:"uni",facade:"art/facade_uni.webp",name:"جامعة الأزهر",blurb:"جامعة الأزهر بأقواسها وأروقتها، والمدينة الجامعية جنبها.",x:45,z:56,radius:16,enterLabel:"ادخل الجامعة",hotspotLabel:"اقعد في الحوش",tour:5},{id:"dorm",facade:"art/facade_dorm.webp",interior:"art/int_dorm.webp",name:"المدينة الجامعية",blurb:"المدينة الجامعية: عمارة طويلة بنور وبلكونات وشبابيك كتير.",x:95,z:42,radius:14,enterLabel:"ادخل الأوضة",hotspotLabel:"ذاكر شوية",tour:6},{id:"ashrafco",facade:"art/facade_ashrafco.webp",name:"أشرفكو للدهانات",blurb:"أشرفكو للدهانات: مخزن وعلب ألوان ورشّة، وريحة بوية حلوة.",x:24,z:74,radius:12,enterLabel:"ادخل المخزن",hotspotLabel:"اختار لون",tour:7},{id:"villa",facade:"art/facade_villa.webp",name:"فيلا إيمان",blurb:"البيت. فيلا واسعة بحوش وشجر وحمام سباحة، وإيمان قاعدة مستنياك.",x:-58,z:70,radius:16,enterLabel:"ادخل البيت",hotspotLabel:"قعدة في الحوش",tour:8},{id:"cafe",facade:"art/facade_cafe.webp",interior:"art/int_cafe.webp",name:"كافيه إيمي",blurb:"كافيه إيمي على الناصية: طربيزات برة وقعدة هادية مع إيمي.",x:-74,z:20,radius:12,enterLabel:"اقعد في الكافيه",hotspotLabel:"اطلب حاجة ساقعة",tour:9},{id:"park",facade:"art/facade_park.webp",interior:"art/int_park.webp",name:"مدينة الملاهي",blurb:"مدينة الملاهي: عجلة كبيرة بتلف، كاروسيل، وقطار صغير بيلف حوالين الحديقة.",x:-104,z:-58,radius:20,enterLabel:"ادخل المدينة",hotspotLabel:"اركب العجلة",tour:10},{id:"mall",facade:"art/facade_mall.webp",interior:"art/int_mall.webp",name:"مول إيمي",blurb:"مول إيمي: هدوم وإكسسوارات تلبّسها لإيمي وتغيّر شكلها.",x:26,z:130,radius:15,enterLabel:"ادخل المول",hotspotLabel:"غيّر هدوم إيمي",tour:11},{id:"nile",facade:"art/facade_nile.webp",interior:"art/int_nile.webp",name:"مرسى النيل",blurb:"مرسى النيل: فلوكة بشراع تلف بيها وتشوف المعالم من المية.",x:122,z:44,radius:14,enterLabel:"اركب الفلوكة",hotspotLabel:"لفة في النيل",tour:12},{id:"party",facade:"art/facade_party.webp",interior:"art/int_party.webp",name:"حفلة وسط البلد",blurb:"حفلة وسط البلد: مسرح وكشافات وحاجات ملوّنة، والدنيا بتبقى ليل.",x:9,z:16,radius:13,enterLabel:"ادخل الحفلة",hotspotLabel:"اطلع على المسرح",tour:13},{id:"rest",facade:"art/facade_rest.webp",interior:"art/int_rest.webp",name:"مطعم إيمي",blurb:"مطعم إيمي: افتح المطعم، استقبل الزباين، وخلّيه من مطعم صغير لمشهور.",x:-40,z:128,radius:14,enterLabel:"ادخل المطعم",hotspotLabel:"حضّر طلب",tour:null},{id:"zoo",facade:"art/facade_zoo.webp",interior:"art/int_zoo.webp",name:"حديقة الحيوانات",blurb:"حديقة الحيوانات: أسد وفيل وزرافة، تدخل وتتفرج وتطعمهم بإيدك.",x:80,z:124,radius:18,enterLabel:"ادخل الحديقة",hotspotLabel:"اطعم الزرافة",tour:null},{id:"station",facade:"art/facade_station.webp",interior:"art/int_station.webp",name:"محطة بنزين",blurb:"محطة بنزين: عبّي العربية واغسلها، والبنزين بيخلص من السواقة.",x:-20,z:112,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"عبّي بنزين",tour:null},{id:"bday",facade:"art/facade_bday.webp",interior:"art/int_bday.webp",name:"عيد ميلاد إيمي",blurb:"حفلة عيد ميلاد إيمي: كعكة وشموع وهدايا وبالونات.",x:52,z:98,radius:14,enterLabel:"ادخل الحفلة",hotspotLabel:"اطفي الشمع",tour:null},{id:"tower",facade:"art/facade_tower.webp",interior:"art/int_tower.webp",name:"برج القاهرة",blurb:"برج القاهرة: اطلع فوقه وشوف المدينة كلها من فوق.",x:-118,z:24,radius:16,enterLabel:"اطلع البرج",hotspotLabel:"شوف المدينة من فوق",tour:null},{id:"wed",facade:"art/facade_wed.webp",interior:"art/int_wed.webp",name:"جنينة الفرح",blurb:"جنينة الفرح: كوشة وكراسي وورد، ومكان تقول فيه لإيمي اللي في قلبك.",x:-104,z:150,radius:16,enterLabel:"ادخل الجنينة",hotspotLabel:"قول اللي في قلبك",tour:null},{id:"flat",facade:"art/facade_flat.webp",interior:"art/int_flat.webp",name:"شقة أحمد",blurb:"شقتك انت. بتفرشها باللي بتجمعه من اللعبة.",x:60,z:-40,radius:12,enterLabel:"ادخل الشقة",hotspotLabel:"رتّب الشقة",tour:null},{id:"train",facade:"art/facade_train.webp",interior:"art/int_train.webp",name:"محطة مصر",blurb:"محطة مصر: من هنا تركب القطر لإسكندرية، وتلف البحر والكورنيش وترجع.",x:100,z:80,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"اركب القطر",tour:null},{id:"airport",facade:"art/facade_airport.webp",interior:"art/int_airport.webp",name:"مطار القاهرة",blurb:"مطار القاهرة: من هنا تسافر إسكندرية وتشوف القلعة والمكتبة والكورنيش.",x:150,z:118,radius:20,enterLabel:"ادخل المطار",hotspotLabel:"اسافر إسكندرية",tour:null}],Jy=Ls.filter(i=>i.tour).sort((i,t)=>i.tour-t.tour),Ah=i=>Ls.find(t=>t.id===i),Ii={title:"عالم إيمي",intro:["إنت أحمد، وإيمي معاك. امشي بالچويستيك اللي تحت شمال، واجري لو مستعجل.","الجولة ١٣ محطة. امشي على السهم، وكل محطة توصّلها بتاخد ٥ عملات.","تقدمك بيتحفظ لوحده، وتقدر تكمل من نفس المكان."],start:"ابدأ الجولة",resume:"كمّل من حيث ما وقفت؟",resumeYes:"كمّل",resumeNo:"من الأول",emyLines:["هوا الجو هنا حلو أوي، خدني نتمشى؟","بص على الأهرامات، كل مرة بشوفها بحس إني في حدوتة.","إحنا رايحين فين بعد كده؟","بحب المشي معاك في البلد.","لسه فاضل مشوار؟ خد وقتك، أنا مبسوطة."],loveTiers:["أصحاب","قريبين من بعض","إيمي بتحبك","قلب واحد"],exit:"اخرج"};function _c(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Rn;let l=0;for(let d=0;d<i.length;++d){const h=i[d];let u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in h.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(h.attributes[f]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in h.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(h.morphAttributes[f])}if(t){let f;if(e)f=h.index.count;else if(h.attributes.position!==void 0)f=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,d),l+=f}}if(e){let d=0;const h=[];for(let u=0;u<i.length;++u){const f=i[u].index;for(let g=0;g<f.count;++g)h.push(f.getX(g)+d);d+=i[u].attributes.position.count}c.setIndex(h)}for(const d in o){const h=jp(o[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,h)}for(const d in r){const h=r[d][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let u=0;u<h;++u){const f=[];for(let w=0;w<r[d].length;++w)f.push(r[d][w][u]);const g=jp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(g)}}return c}function jp(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const d=i[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=d.count*e}const r=new t(o),a=new di(r,e,n);let c=0;for(let l=0;l<i.length;++l){const d=i[l];if(d.isInterleavedBufferAttribute){const h=c/e;for(let u=0,f=d.count;u<f;u++)for(let g=0;g<e;g++){const w=d.getComponent(u,g);a.setComponent(u+h,g,w)}}else r.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}const js=14995624,rd=12757118,jy=12428156,Qy=2832194,ad=7030054,Wa=3813414,Qp=[4156248,3104122,7162671,9062970,4873579];let kr=null;function tM(){if(kr)return kr;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,62);return e.addColorStop(0,"rgba(255,226,180,0.95)"),e.addColorStop(.35,"rgba(255,186,120,0.45)"),e.addColorStop(.7,"rgba(255,160,90,0.14)"),e.addColorStop(1,"rgba(255,150,80,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),kr=new rn(i),kr.colorSpace=ve,kr}function eM(i){let t=i*2654435761%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647)/2147483647}function nM(i,t){const{w:e,h:n,d:s,kind:o="generic",seed:r=1,mat:a}=t,c=s/2,l=eM(r),d=new Map,h=(E,F)=>{d.has(F)||d.set(F,[]),d.get(F).push(E)},u=(E,F,z,V,q,G,nt)=>{const K=new Y(E,F,z);K.translate(q,G,nt),h(K,V)},f=Qp[Math.floor(l()*Qp.length)],g=["cafe","mall","warehouse","gas","hall"].includes(o),w=n>=10;u(e+.24,1,s+.24,jy,0,.5,0);const p=Math.min(2.2,Math.max(1.5,e*.15)),m=2.75,y=(l()<.5?-1:1)*Math.min(e*.24,2.6);u(p,m,.16,4862756,y,m/2+.12,c-.12),u(p*.46,m-.12,.09,ad,y-p*.24,m/2+.12,c-.05),u(p*.46,m-.12,.09,ad,y+p*.24,m/2+.12,c-.05),u(.22,m+.32,.36,js,y-p/2-.11,(m+.32)/2+.1,c-.06),u(.22,m+.32,.36,js,y+p/2+.11,(m+.32)/2+.1,c-.06),u(p+.7,.36,.4,js,y,m+.3,c-.04),u(p+.9,.16,.55,rd,y,.25,c+.2),u(p+1.3,.15,.95,js,y,.13,c+.5);function M(E,F,z,V,q){u(z,V,.14,Qy,E,F,c-.11),u(z+.34,.15,.34,js,E,F-V/2-.075,c-.02),u(z+.26,.18,.28,js,E,F+V/2+.09,c-.02),q&&(u(z*.48,V*.98,.07,f,E-z*.73,F,c+.07),u(z*.48,V*.98,.07,f,E+z*.73,F,c+.07))}const T=Math.max(1,Math.floor((n-3.6)/3)),U=1,D=1.45;for(let E=0;E<T;E++){const F=1.75+E*3;if(F+D/2>n-1)break;const z=e-1.4,V=Math.max(2,Math.round(z/2.9));for(let q=0;q<V;q++){const G=-z/2+z/(V-1||1)*q;E===0&&Math.abs(G-y)<p*.5+U*.9||g&&E===0||M(G,F,U,D,l()>.35)}}if(g){const E=Math.min(e*.72,9);u(E,2,.12,2042419,0,1.35,c-.08),u(E+.4,.24,.34,ad,0,2.5,c+.04);const F=Math.min(e*.84,11);u(F,.12,1.7,10115658,0,2.95,c+.85);for(let z=0;z<5;z++){const V=F/5;u(V*.5,.13,1.72,15260092,-F/2+V*(z+.5),2.95,c+.85)}}if(w){const F=Math.min(e*.52,5.2);u(F,.18,1.25,js,0,4.6,c+.62),u(F,.1,.12,Wa,0,4.6+1.02,c+1.2);for(let z=-2;z<=2;z++)u(.07,.9,.07,Wa,z*F/5,4.6+.56,c+1.2);u(.2,.5,1.2,rd,-F/2+.3,4.6-.3,c+.5),u(.2,.5,1.2,rd,F/2-.3,4.6-.3,c+.5)}const I=y+(y>0?-1:1)*(p/2+.95);u(.1,.1,.34,Wa,I,3.02,c+.16),u(.26,.06,.26,Wa,I,3.24,c+.34);const B=new _(new Y(.19,.3,.19),a(16767392,{emissive:16757596,emissiveIntensity:.85,roughness:.4}));B.position.set(I,3.08,c+.34),i.add(B);const tt=tM(),x=new _(new Ee(2.9,3.4),new Ne({map:tt,color:16758903,transparent:!0,opacity:.55,blending:$o,depthWrite:!1,toneMapped:!1}));x.position.set(I-.35,2.3,c+.05),i.add(x);for(const[E,F]of d){const z=_c(F,!1);if(!z)continue;const V=new _(z,a(E));V.castShadow=!0,V.receiveShadow=!0,i.add(V)}}class Ic extends _{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new qn;const n=this,s=e.color!==void 0?new de(e.color):new de(8355711),o=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,c=e.shader||Ic.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,d=new As,h=new N,u=new N,f=new N,g=new We,w=new N(0,0,-1),p=new He,m=new N,y=new N,M=new He,T=new We,U=this.camera,D=new Ns(o,r,{samples:l,type:ir}),I=new Ni({name:c.name!==void 0?c.name:"unspecified",uniforms:Ym.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});I.uniforms.tDiffuse.value=D.texture,I.uniforms.color.value=s,I.uniforms.textureMatrix.value=T,this.material=I,this.onBeforeRender=function(B,tt,x){if(u.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(x.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),m.subVectors(u,f),m.dot(h)>0)return;m.reflect(h).negate(),m.add(u),g.extractRotation(x.matrixWorld),w.set(0,0,-1),w.applyMatrix4(g),w.add(f),y.subVectors(u,w),y.reflect(h).negate(),y.add(u),U.position.copy(m),U.up.set(0,1,0),U.up.applyMatrix4(g),U.up.reflect(h),U.lookAt(y),U.far=x.far,U.updateMatrixWorld(),U.projectionMatrix.copy(x.projectionMatrix),T.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),T.multiply(U.projectionMatrix),T.multiply(U.matrixWorldInverse),T.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(h,u),d.applyMatrix4(U.matrixWorldInverse),p.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const E=U.projectionMatrix;M.x=(Math.sign(p.x)+E.elements[8])/E.elements[0],M.y=(Math.sign(p.y)+E.elements[9])/E.elements[5],M.z=-1,M.w=(1+E.elements[10])/E.elements[14],p.multiplyScalar(2/p.dot(M)),E.elements[2]=p.x,E.elements[6]=p.y,E.elements[10]=p.z+1-a,E.elements[14]=p.w,n.visible=!1;const F=B.getRenderTarget(),z=B.xr.enabled,V=B.shadowMap.autoUpdate;B.xr.enabled=!1,B.shadowMap.autoUpdate=!1,B.setRenderTarget(D),B.state.buffers.depth.setMask(!0),B.autoClear===!1&&B.clear(),B.render(tt,U),B.xr.enabled=z,B.shadowMap.autoUpdate=V,B.setRenderTarget(F);const q=x.viewport;q!==void 0&&B.state.viewport(q),n.visible=!0},this.getRenderTarget=function(){return D},this.dispose=function(){D.dispose(),n.material.dispose()}}}Ic.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const cd={width:18,streetZ:20,houseFrontZ:8,plateCropBottom:.2285,gateHole:{u0:.4167,u1:.6185,vTop:.453}};function ft(i,t={}){return new le({color:i,roughness:.9,metalness:.02,...t})}function j(i,t,e,n,s){const o=new _(new Y(i,t,e),ft(n,s));return o.castShadow=!0,o.receiveShadow=!0,o}function tm(i,t,e,n,s=10){const o=document.createElement("canvas");o.width=o.height=512;const r=o.getContext("2d");r.fillStyle=n,r.fillRect(0,0,512,512);const a=512/i,c=512/t;for(let d=0;d<i;d++)for(let h=0;h<t;h++){const u=1-s/200+Math.random()*(s/100),f=e.match(/\d+/g).map(g=>Math.min(255,Math.round(+g*u)));r.fillStyle=`rgb(${f[0]},${f[1]},${f[2]})`,r.fillRect(d*a+1.5,h*c+1.5,a-3,c-3)}const l=new rn(o);return l.colorSpace=ve,l.wrapS=l.wrapT=$e,l}let Qs=null;function em(){if(Qs)return Qs;const i=512,t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d");e.fillStyle="#cbb08a",e.fillRect(0,0,i,i);for(let n=0;n<90;n++){const s=Math.random()*i,o=Math.random()*i,r=40+Math.random()*90,a=.012+Math.random()*.022,c=Math.random()>.45,l=e.createRadialGradient(s,o,0,s,o,r);l.addColorStop(0,c?`rgba(126,102,72,${a})`:`rgba(230,214,186,${a})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,o,r,0,Math.PI*2),e.fill()}for(let n=0;n<900;n++)e.fillStyle=`rgba(96,78,56,${.015+Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*i,1.4,1.4);return Qs=new rn(t),Qs.colorSpace=ve,Qs.wrapS=Qs.wrapT=$e,Qs}let _s=null;function iM(){if(_s)return _s;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#a8916f",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*32,o=n*64+s-32,r=e*64,a=158+(e*7+n*5)%4*9;t.fillStyle=`rgb(${a},${a-18},${a-52})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(104,86,62,0.55)",t.fillRect(o,r,64,2),t.fillRect(o,r,2,64)}return _s=new rn(i),_s.colorSpace=ve,_s.wrapS=_s.wrapT=$e,_s.repeat.set(9,7),_s}let vs=null;function sM(){if(vs)return vs;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#d8c7a4",t.fillRect(0,0,128,128);const e=["#4a6f7a","#7d5560","#cdbb98","#41665c","#6f8f96","#a8825f"];let n=7;const s=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<128;o+=8)for(let r=0;r<128;r+=8){const a=e[Math.floor(s()*e.length)];t.fillStyle=s()<.08?"#b9a684":a,t.fillRect(o+1,r+1,6,6),t.fillStyle=`rgba(20,16,12,${.05+s()*.16})`,t.fillRect(o+1,r+1,6,6)}return vs=new rn(i),vs.colorSpace=ve,vs.wrapS=vs.wrapT=$e,vs.repeat.set(16,3),vs}function oM(i=2.5,t=.62){const n=new Ee(t,i,1,5),s=n.attributes.position;for(let o=0;o<s.count;o++){const a=(s.getY(o)+i/2)/i;s.setX(o,s.getX(o)*(1-a*.72)),s.setZ(o,-a*a*i*.42)}return n.computeVertexNormals(),n.translate(0,i/2,0),n}function nm(i,t,e=6){const n=new jt;n.position.set(i,0,t);const s=new _(new rt(.17,.3,e,8),ft(9071172));s.position.y=e/2,s.castShadow=!0,n.add(s);const o=ft(4156218,{side:Ye}),r=new _(new Xt(.34,8,6),ft(4878138));r.position.y=e+.1,r.castShadow=!0,n.add(r);const a=11;for(let c=0;c<a;c++){const l=c/a*Math.PI*2+(c%2?.12:0),d=c%3===0,h=d?3:2.4,u=new jt;u.position.set(0,e+.12,0),u.rotation.y=l;const f=new _(oM(h,d?.7:.56),o);f.rotation.x=d?1.25:.85,f.castShadow=!0,u.add(f),n.add(u)}return n}let xs=null;function rM(){if(xs)return xs;const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#3f9fbe",t.fillRect(0,0,256,256);for(let e=0;e<90;e++){const n=e*37%256,s=40+e*53%150,o=e*71%256;t.strokeStyle=e%3===0?"rgba(226,248,252,0.30)":"rgba(28,104,128,0.22)",t.lineWidth=1+e%3,t.beginPath(),t.moveTo(o,n),t.bezierCurveTo(o+s*.3,n-5,o+s*.6,n+5,o+s,n),t.stroke()}return xs=new rn(i),xs.colorSpace=ve,xs.wrapS=xs.wrapT=$e,xs.repeat.set(2.5,3.5),xs}function aM({group:i,addCollider:t,toWorld:e,addInterior:n}){const{width:s,streetZ:o,houseFrontZ:r}=cd,a=s/2,c=s/1.5,l=cd.plateCropBottom,d=c*(1-l),h=cd.gateHole,u=-.01760000000000006*s,f=(h.u0-.5)*s+u,g=(h.u1-.5)*s+u,w=(h.vTop-l)*c,p=-a+u,m=a+u,y=.6,M=new Fs().load("/emy-world-3d/art/villa_front_wide.webp");M.colorSpace=ve,M.wrapS=M.wrapT=Tn;const T=ft(10980454),U=(b,v,P,k,Z,vt,Jt,Kt,Nt,ce)=>{const je=new Ee(v-b,k-P);let Ke;if(ce)Ke=new _(je,T),Ke.rotation.y=Math.PI;else{const fn=M.clone();fn.needsUpdate=!0,fn.wrapS=fn.wrapT=Tn,fn.repeat.set(vt-Z,Kt-Jt),fn.offset.set(Z,Jt),Ke=new _(je,new Ne({map:fn,toneMapped:!1}))}Ke.position.set((b+v)/2,(P+k)/2,Nt),Ke.receiveShadow=!ce,i.add(Ke)};U(p,f,0,d,0,h.u0,l,1,o),U(g,m,0,d,h.u1,1,l,1,o),U(f,g,w,d,h.u0,h.u1,h.vTop,1,o),U(p,f,0,d,0,1,0,1,o-y,!0),U(g,m,0,d,0,1,0,1,o-y,!0),U(f,g,w,d,0,1,0,1,o-y,!0);const D=(b,v,P,k,Z)=>{const vt=new _(new Ee(b,v),T);vt.rotation.y=Z,vt.position.set(P,k,o-y/2),i.add(vt)};D(y,w,f,w/2,Math.PI/2),D(y,w,g,w/2,-Math.PI/2);const I=new _(new Ee(g-f,y),T);I.rotation.x=Math.PI/2,I.position.set((f+g)/2,w,o-y/2),i.add(I),[[p,f],[g,m]].forEach(([b,v])=>{const P=e((b+v)/2,o-y/2);t(P.x,P.z,v-b,y+.2)});const B=ft(2369068,{metalness:.5,roughness:.5}),tt=w-.1,x=(g-f)/2;[-1,1].forEach(b=>{const v=new jt;v.position.set(b<0?f+.05:g-.05,0,o-.16),v.rotation.y=-b*1.18;for(let P=0;P<7;P++){const k=new _(new Y(.05,tt,.05),B);k.position.set(-b*(.14+P*(x-.28)/6),tt/2+.04,0),k.castShadow=!0,v.add(k)}[.3,tt*.55,tt-.16].forEach(P=>{const k=new _(new Y(x-.14,.06,.05),B);k.position.set(-b*x/2,P,0),v.add(k)}),i.add(v)});const E=o-r,F=new _(new Y(s-1.2,.16,E),new le({map:iM(),roughness:1}));F.position.set(0,.08,(o+r)/2),F.receiveShadow=!0,i.add(F);const z=-4.35,V=ft(14074266,{roughness:.9}),q=ft(5128233,{roughness:.97}),G=o-y,nt=new _(new Ee(1.7,2),q);nt.position.set(z,1.05,G+.02),i.add(nt),[-1,1].forEach(b=>{const v=j(.22,2.15,.14,12560256);v.position.set(z+b*.96,1.075,G-.05),i.add(v);const P=j(.3,.22,.2,11573874);P.position.set(z+b*.96,.11,G-.08),i.add(P)});const K=new _(new rt(1.07,1.07,.14,22,1,!1,0,Math.PI),V);K.rotation.x=Math.PI/2,K.position.set(z,2.15,G-.05),i.add(K);const _t=new _(new rt(.86,.86,.1,20,1,!1,0,Math.PI),q);_t.rotation.x=Math.PI/2,_t.position.set(z,2.15,G+.02),i.add(_t);const Rt=ft(3498031,{roughness:.9}),It=ft(4485178,{roughness:.9}),ee=ft(5340485,{roughness:.9});for(let b=0;b<76;b++){const v=b/75,P=.4+v*2.7,k=1.25*(1-v*.72),Z=Math.sin(b*2.3)*k+Math.sin(b*.7)*.25,vt=.062+b*7%6*.015,Jt=new _(new Xt(vt,6,4),[Rt,It,ee][b%3]);Jt.position.set(-5.9+Z,P,G-.14-b*3%5*.055),Jt.scale.set(1,.72,.5),Jt.rotation.set(.3*Math.sin(b),b*.7,.4*Math.cos(b*1.3)),i.add(Jt)}const ie=j(1.7,.09,.46,13087114);ie.position.set(z,.45,G-.62),i.add(ie),[-.62,.62].forEach(b=>{const v=j(.16,.42,.4,11771256);v.position.set(z+b,.21,G-.62),i.add(v)});const st=z+1.12,xt=G-.34,Ct=3092276,Ut=j(.05,.44,.3,Ct);Ut.position.set(st,2.36,G-.14),i.add(Ut);const ne=j(.05,.05,.32,Ct);ne.position.set(st,2.6,G-.26),i.add(ne);const Zt=new _(new $n(.2,.14,4),ft(Ct,{metalness:.5,roughness:.6}));Zt.rotation.y=Math.PI/4,Zt.position.set(st,2.53,xt),i.add(Zt);const Tt=j(.26,.04,.26,Ct);Tt.position.set(st,2.17,xt),i.add(Tt),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([b,v])=>{const P=j(.024,.34,.024,Ct);P.position.set(st+b*.1,2.35,xt+v*.1),i.add(P)});const Lt=new _(new Y(.16,.3,.16),new le({color:16768174,emissive:16755023,emissiveIntensity:.26,roughness:.55,transparent:!0,opacity:.8}));Lt.position.set(st,2.35,xt),i.add(Lt);const Bt=new _(new Xt(.028,8,6),ft(Ct));Bt.position.set(st,2.62,xt),i.add(Bt);const R=new dn(16761478,2.6,6,2);R.position.set(st,2.3,xt-.18),i.add(R);const ut=em();ut.repeat.set(1.35,.62);const et=new le({map:ut,roughness:.95}),ot={"-1":3.5,1:1.45};[-1,1].forEach(b=>{const v=ot[String(b)],P=new _(new Y(.5,v,E),et);P.position.set(b*(a-.9),v/2,(o+r)/2),P.castShadow=!0,P.receiveShadow=!0,i.add(P);const k=j(.6,.26,E,10125401);k.position.set(b*(a-.9),.13,(o+r)/2),i.add(k);const Z=j(.66,.12,E,12757892);Z.position.set(b*(a-.9),v+.06,(o+r)/2),i.add(Z);const vt=e(b*(a-.9),(o+r)/2);t(vt.x,vt.z,.6,E)});const ht=new jt;ht.position.set(0,0,14.4);const bt=3.6,Pt=5,C=.45,S=new Ic(new Ee(bt,Pt),{clipBias:.004,textureWidth:384,textureHeight:384,color:4025206});S.rotation.x=-Math.PI/2,S.position.y=.26,ht.add(S);const O=new _(new Ee(bt,Pt),new Ne({map:rM(),transparent:!0,opacity:.34,depthWrite:!1}));O.rotation.x=-Math.PI/2,O.position.y=.272,ht.add(O);const ct=O.material.map,wt=()=>{const b=performance.now();ct.offset.x=b*45e-6%1,ct.offset.y=b*28e-6%1,O.material.opacity=.3+Math.sin(b*7e-4)*.08,requestAnimationFrame(wt)};requestAnimationFrame(wt);const dt=new le({map:sM(),roughness:.85}),Ht=.34;[[C,Ht,Pt+C*2,-2.025,0],[C,Ht,Pt+C*2,bt/2+C/2,0],[bt,Ht,C,0,Pt/2+C/2],[bt,Ht,C,0,-2.725]].forEach(([b,v,P,k,Z])=>{const vt=new _(new Y(b,v,P),dt);vt.position.set(k,v/2,Z),vt.castShadow=!0,vt.receiveShadow=!0,ht.add(vt)});const lt=new Ne({color:3099216});[[bt+.1,.06,0,-2.53],[bt+.1,.06,0,Pt/2+.03],[.06,Pt,-1.83,0],[.06,Pt,bt/2+.03,0]].forEach(([b,v,P,k])=>{const Z=new _(new Y(b,.04,v),lt);Z.position.set(P,Ht-.01,k),ht.add(Z)}),i.add(ht);const pe=e(0,14.4);t(pe.x,pe.z,bt+C*2,Pt+C*2),[-1,1].forEach(b=>{const v=j(1.9,.06,E-.6,13218959);v.position.set(b*3.35,.19,(o+r)/2),i.add(v)}),[[-7.7,16.2],[-7.9,18.9],[7.6,17]].forEach(([b,v])=>{const P=nm(b,v,6.5);i.add(P);const k=e(b,v);t(k.x,k.z,.8,.8)}),[[-4.4,18.6],[4.4,18.6]].forEach(([b,v])=>{const P=new _(new rt(.5,.36,.8,10),ft(11036490));P.position.set(b,.4,v),P.castShadow=!0,i.add(P);const k=[4156216,4880962,3498031,5340485];for(let Z=0;Z<9;Z++){const vt=Z/9*Math.PI*2+Z%3*.3,Jt=.28+Z*5%4*.045,Kt=new _(new Xt(Jt,8,6),ft(k[Z%4]));Kt.position.set(b+Math.cos(vt)*.22,1.05+Z*3%5*.055,v+Math.sin(vt)*.22),Kt.scale.set(1,.72,1),Kt.rotation.set(.4*Math.sin(vt),vt,.3*Math.cos(vt)),Kt.castShadow=!0,i.add(Kt)}});const Et=ft(11036490),pt=ft(5208644);ft(11023710);const at=(b,v,P=1)=>{const k=new jt;k.position.set(b,0,v);const Z=new _(new rt(.42*P,.3*P,.72*P,12),Et);Z.position.y=.36*P,Z.castShadow=!0,k.add(Z);const vt=[4156216,4880962,3498031];for(let Kt=0;Kt<11;Kt++){const Nt=new _(new Xt(.22*P,8,6),ft(vt[Kt%3])),ce=Kt/11*Math.PI*2+Kt%4*.2,je=(.78+Kt*7%6/10*.5)*P;Nt.position.set(Math.cos(ce)*(.16+Kt*3%5/40)*P,je,Math.sin(ce)*(.16+Kt*5%5/40)*P),Nt.scale.set(1,.55,.8),Nt.rotation.set(.5*Math.sin(ce),-ce,.4*Math.cos(ce)),Nt.castShadow=!0,k.add(Nt)}for(let Kt=0;Kt<3;Kt++){const Nt=new _(new Xt(.2*P,8,6),pt),ce=Kt/3*Math.PI*2+.6;Nt.position.set(Math.cos(ce)*.13*P,(1.05+Kt%2*.14)*P,Math.sin(ce)*.13*P),Nt.scale.set(1,.75,1),k.add(Nt)}i.add(k);const Jt=e(b,v);t(Jt.x,Jt.z,.9*P,.9*P)};[[-6.4,18.3,1],[-6.7,15.6,.85],[-6.4,12.9,1.1],[6.2,18.2,.9],[6.5,12.4,1]].forEach(([b,v,P])=>at(b,v,P));const St=13877408,yt=9071172;[[3.4,15.2],[3.4,13.3]].forEach(([b,v])=>{const P=new jt;P.position.set(b,0,v),P.rotation.y=-.06;const k=j(.76,.09,2,yt);k.position.y=.34,P.add(k);const Z=j(.66,.1,1.3,St,{roughness:.95});Z.position.set(0,.44,.32),P.add(Z);const vt=j(.66,.1,.82,St,{roughness:.95});vt.position.set(0,.66,-.66),vt.rotation.x=.62,P.add(vt),[-1,1].forEach(Jt=>{const Kt=j(.06,.06,2,yt);Kt.position.set(Jt*.36,.44,0),P.add(Kt)}),[[-.3,.86],[.3,.86],[-.3,-.86],[.3,-.86]].forEach(([Jt,Kt])=>{const Nt=j(.07,.34,.07,yt);Nt.position.set(Jt,.17,Kt),P.add(Nt)}),i.add(P)});const qt=8,ue=r-15,W={uA:.4362,uB:1,vA:.5166,vB:1},it=qt*2*(W.vB-W.vA)*1024/((W.uB-W.uA)*1536),gt={x0:-5.23,x1:-3.47,top:2.9},Q=new Fs().load("/emy-world-3d/art/villa_courtyard.webp");Q.colorSpace=ve,Q.wrapS=Q.wrapT=Tn,((b,v,P,k,Z,vt,Jt,Kt,Nt,ce,je,Ke,fn)=>{const hi=Dn=>Jt+(Dn-v)/(P-v)*(Kt-Jt),Ml=Dn=>Nt+Dn/k*(ce-Nt),Rr=(Dn,ui,Xs,ga,_a,Cr,X0,H1,V1,G1)=>{const q0=new Ee(ui-Dn,ga-Xs);let Pr;if(G1)Pr=new _(q0,T),Pr.rotation.y=Math.PI;else{const yo=b.clone();yo.needsUpdate=!0,yo.wrapS=yo.wrapT=Tn,yo.repeat.set(Cr-_a,H1-X0),yo.offset.set(_a,X0),Pr=new _(q0,new Ne({map:yo,toneMapped:!1}))}Pr.position.set((Dn+ui)/2,(Xs+ga)/2,V1),i.add(Pr)};[!1,!0].forEach(Dn=>{const ui=Dn?Z-vt:Z;Rr(v,je,0,k,Jt,hi(je),Nt,ce,ui,Dn),Rr(Ke,P,0,k,hi(Ke),Kt,Nt,ce,ui,Dn),Rr(je,Ke,fn,k,hi(je),hi(Ke),Ml(fn),ce,ui,Dn)});const W0=(Dn,ui,Xs,ga,_a)=>{const Cr=new _(new Ee(Dn,ui),T);Cr.rotation.y=_a,Cr.position.set(Xs,ga,Z-vt/2),i.add(Cr)};W0(vt,fn,je,fn/2,Math.PI/2),W0(vt,fn,Ke,fn/2,-Math.PI/2);const Sl=new _(new Ee(Ke-je,vt),T);Sl.rotation.x=Math.PI/2,Sl.position.set((je+Ke)/2,fn,Z-vt/2),i.add(Sl),[[v,je],[Ke,P]].forEach(([Dn,ui])=>{const Xs=e((Dn+ui)/2,Z-vt/2);t(Xs.x,Xs.z,ui-Dn,vt+.2)})})(Q,-qt,qt,it,r,.4,W.uA,W.uB,W.vA,W.vB,gt.x0,gt.x1,gt.top);const Gt=-qt,re=.6,$t=-14,ae=-7,tn=(b,v,P,k)=>{const Z=j(qt*2+P,v,r+.35-ae+P/2,k);Z.position.set(0,b,(r+.35+ae)/2+P/4),i.add(Z);const vt=j(qt-re+P/2,v,ae-$t+.35+P/2,k);vt.position.set((re+qt)/2+P/4,b,(ae+$t-.35)/2),i.add(vt)};tn(it+.15,.35,0,10125148),tn(it-.25,.4,.1,15259828);const Ze=j(qt*2-.4,.2,1.8,14205856);Ze.position.set(0,.1,r+.9),Ze.receiveShadow=!0,i.add(Ze),[-1,1].forEach(b=>{const v=j(.14,gt.top,.56,12559484);v.position.set(b<0?gt.x0+.07:gt.x1-.07,gt.top/2,r-.2),i.add(v)});const Cn=j(gt.x1-gt.x0,.16,.56,12559484);Cn.position.set((gt.x0+gt.x1)/2,gt.top-.08,r-.2),i.add(Cn);const ze=gt.x1-gt.x0-.14,en=gt.top-.26,yn=.07,ii=6965803,Fe=9069112,_n={roughness:.32,metalness:.72},Ie=new jt;Ie.position.set(gt.x0+.07,.02,r-.12),Ie.rotation.y=-1.02;const Ln=j(ze,en,yn,ii,{roughness:.74});Ln.position.set(-ze/2,en/2,0),Ie.add(Ln),[[ze*.6,en*.3,-ze/2,en*.3],[ze*.6,en*.4,-ze/2,en*.72]].forEach(([b,v,P,k])=>{[-1,1].forEach(Z=>{const vt=j(b,v,.022,Fe,{roughness:.8});vt.position.set(P,k,Z*(yn/2+.004)),Ie.add(vt)})}),[-1,1].forEach(b=>{const v=b*(yn/2+.008),P=10516549;[-1,1].forEach(k=>{const Z=j(.075,en,.016,P);Z.position.set(k<0?-.037:-1.5830000000000002,en/2,v),Ie.add(Z)}),[.06,en*.52,en-.05].forEach(k=>{const Z=j(ze,.07,.016,P);Z.position.set(-ze/2,k,v),Ie.add(Z)})});const Te=j(.014,en-.06,yn+.02,11569746);Te.position.set(-ze,en/2,0),Ie.add(Te),[-1,1].forEach(b=>{const v=j(.1,.24,.014,11569982,_n);v.position.set(-1.4700000000000002,1.04,b*(yn/2+.018)),Ie.add(v);const P=j(.13,.032,.032,11569982,_n);P.position.set(-1.4100000000000001,1.04,b*(yn/2+.048)),Ie.add(P)}),i.add(Ie);const Ae=(gt.x0+gt.x1)/2,Le=new dn(16770236,42,24,2);Le.position.set(Ae,4.2,r+6),i.add(Le);const Re=new dn(16767398,12,18,2);Re.position.set(Ae,1.9,r+3.2),i.add(Re);const A=new dn(16765602,3,9,2);A.position.set(Ae,2.6,r-2.2),i.add(A);const L=qt,X=ue,J=r,H=3.9,mt=.35;if(n){const b=e(-L,X),v=e(L,J);n(Math.min(b.x,v.x),Math.max(b.x,v.x),Math.min(b.z,v.z),Math.max(b.z,v.z),3.9)}const Ft=(()=>{const b=document.createElement("canvas");b.width=b.height=512;const v=b.getContext("2d"),P=7,k=512/P;for(let vt=0;vt<P;vt++){const Jt=.88+Math.random()*.24;v.fillStyle=`rgb(${Math.round(150*Jt)},${Math.round(104*Jt)},${Math.round(66*Jt)})`,v.fillRect(0,vt*k,512,k);for(let Kt=0;Kt<26;Kt++){v.strokeStyle=`rgba(88,58,34,${.04+Math.random()*.07})`,v.lineWidth=1;const Nt=vt*k+Math.random()*k;v.beginPath(),v.moveTo(0,Nt);for(let ce=0;ce<=512;ce+=32)v.lineTo(ce,Nt+Math.sin(ce*.014+vt*2)*1.6);v.stroke()}v.fillStyle="rgba(58,36,20,0.5)",v.fillRect(vt*.29%1*512,vt*k,2,k),v.fillStyle="rgba(52,32,18,0.45)",v.fillRect(0,vt*k,512,2)}const Z=new rn(b);return Z.colorSpace=ve,Z.wrapS=Z.wrapT=$e,Z.repeat.set(L*2/1.4,(J-X)/3),Z})(),Wt=new _(new Y(L*2,.2,J-X),new le({map:Ft,roughness:.72}));Wt.position.set(0,.1,(J+X)/2-.3),Wt.receiveShadow=!0,i.add(Wt);const Yt=(()=>{const b=document.createElement("canvas");b.width=b.height=256;const v=b.getContext("2d"),P=v.createRadialGradient(128,128,10,128,128,176);P.addColorStop(0,"#efe0c2"),P.addColorStop(.55,"#d9c6a4"),P.addColorStop(1,"#b39a78"),v.fillStyle=P,v.fillRect(0,0,256,256);const k=new rn(b);return k.colorSpace=ve,k})(),se=new le({map:Yt,roughness:.95,emissive:14272164,emissiveIntensity:.34}),he=(J+X)/2-.45+(J-X-.9)/2,te=(J+X)/2-.45-(J-X-.9)/2,ye=6.5,be=-1.9,Oe=-6.6,Pn=(b,v,P,k)=>{const Z=new _(new Y(v-b,.24,P-k),se);Z.position.set((b+v)/2,H,(P+k)/2),i.add(Z)};Pn(-L-.2,ye,he,te),Pn(ye,L+.2,he,be),Pn(ye,L+.2,Oe,te);const Ce=J-X,Qt=(J+X)/2,sn=em().clone();sn.needsUpdate=!0,sn.wrapS=sn.wrapT=$e,sn.repeat.set(1.1,.9);const _e=new le({map:sn,bumpMap:sn,bumpScale:.045,color:16777215,roughness:.95});[-1,1].forEach(b=>{const v=new _(new Y(mt,it,Ce),_e);v.position.set(b*L,it/2,Qt),v.receiveShadow=!0,i.add(v);const P=e(b*L,Qt);t(P.x,P.z,mt+.1,Ce)});const un=5.7,Bn=1.4,cn=2.3,lr=un-Bn/2,an=un+Bn/2;for(const[b,v]of[[-L,lr],[an,L]]){const P=v-b,k=new _(new Y(P,it,mt),_e);k.position.set((b+v)/2,it/2,X),k.receiveShadow=!0,i.add(k);const Z=e((b+v)/2,X);t(Z.x,Z.z,P,mt+.1)}const si=new _(new Y(Bn,it-cn,mt),_e);si.position.set(un,(it+cn)/2,X),si.receiveShadow=!0,i.add(si);const uo=ft(13349261,{roughness:.95});[-1,1].forEach(b=>{const v=new _(new Y(.05,cn,mt+.04),uo);v.position.set(un+b*(Bn/2-.025),cn/2,X),i.add(v)});const zn=new _(new Y(Bn,.05,mt+.04),uo);zn.position.set(un,cn-.025,X),i.add(zn);const fo=ft(7031342,{roughness:.7});[-1,1].forEach(b=>{const v=new _(new Y(.09,cn+.09,.06),fo);v.position.set(un+b*(Bn/2+.045),(cn+.09)/2,X+mt/2+.03),i.add(v)});const aa=new _(new Y(Bn+.18,.09,.06),fo);aa.position.set(un,cn+.045,X+mt/2+.03),i.add(aa);const dr=new _(new Y(Bn+.1,.03,mt+.16),ft(9069112,{roughness:.6}));dr.position.set(un,.215,X),i.add(dr);const Si=2.6,rs=1.7,as=1.9,hr=new le({color:13624554,transparent:!0,opacity:.35,roughness:.1,metalness:.2}),Dh=new _(new Y(.06,rs,Si),hr);Dh.position.set(-L+.235,as,1.2),i.add(Dh),[-1,1].forEach(b=>{const v=j(.1,rs,.1,12559484);v.position.set(-L+.26,as,1.2+b*Si/2),i.add(v)});const Uh=j(.28,.09,Si+.3,15919314);Uh.position.set(-L+.16,as-rs/2-.05,1.2),i.add(Uh);const Uc=(()=>{const b=document.createElement("canvas");b.width=512,b.height=336;const v=b.getContext("2d"),P=v.createLinearGradient(0,0,0,150);P.addColorStop(0,"#efb768"),P.addColorStop(.55,"#f6cf95"),P.addColorStop(1,"#f3d6a6"),v.fillStyle=P,v.fillRect(0,0,512,150),v.fillStyle="#c8a678",v.fillRect(0,132,512,34),v.fillStyle="#a98a60",v.fillRect(0,162,512,6);for(let Nt=0;Nt<30;Nt++){const ce=Nt*43%540-14,je=120+Nt*31%18;v.fillStyle="rgba(112,142,92,0.75)",v.beginPath(),v.ellipse(ce,je,30+Nt%3*10,14+Nt%4*4,0,0,Math.PI*2),v.fill()}for(let Nt=0;Nt<22;Nt++){const ce=Nt*61%560-24,je=150+Nt*47%22;v.fillStyle=Nt%2?"rgba(64,104,58,0.9)":"rgba(78,118,66,0.9)",v.beginPath(),v.ellipse(ce,je,34+Nt%4*9,17+Nt%3*5,0,0,Math.PI*2),v.fill()}v.strokeStyle="rgba(226,214,150,0.45)",v.lineWidth=3,v.beginPath(),v.moveTo(0,152);for(let Nt=0;Nt<=512;Nt+=32)v.lineTo(Nt,150+Math.sin(Nt*.05)*5);v.stroke(),v.fillStyle="#d9c9a6",v.fillRect(0,176,512,10);const k=v.createLinearGradient(0,186,0,336);k.addColorStop(0,"#7fb0a8"),k.addColorStop(.5,"#5e9490"),k.addColorStop(1,"#3d6f74"),v.fillStyle=k,v.fillRect(0,186,512,150);const Z=v.createLinearGradient(0,186,0,280);Z.addColorStop(0,"rgba(247,214,164,0.45)"),Z.addColorStop(1,"rgba(247,214,164,0)"),v.fillStyle=Z,v.fillRect(0,186,512,94);for(let Nt=0;Nt<9;Nt++){const ce=196+Nt*15,je=.3-Nt*.022;for(let Ke=0;Ke<7;Ke++){const fn=26+Nt*6,hi=(Ke*79+Nt*37)%512-20;v.fillStyle=`rgba(250,240,220,${je})`,v.fillRect(hi,ce+Ke*13%7,fn,2+Nt*.4)}}const vt=v.createLinearGradient(0,0,512,0);vt.addColorStop(0,"rgba(40,26,14,0.34)"),vt.addColorStop(.14,"rgba(40,26,14,0)"),vt.addColorStop(.86,"rgba(40,26,14,0)"),vt.addColorStop(1,"rgba(40,26,14,0.34)"),v.fillStyle=vt,v.fillRect(0,0,512,336);const Jt=v.createLinearGradient(0,0,0,336);Jt.addColorStop(0,"rgba(40,26,14,0.30)"),Jt.addColorStop(.18,"rgba(40,26,14,0)"),Jt.addColorStop(.84,"rgba(40,26,14,0)"),Jt.addColorStop(1,"rgba(40,26,14,0.28)"),v.fillStyle=Jt,v.fillRect(0,0,512,336);const Kt=new rn(b);return Kt.colorSpace=ve,Kt})(),Nc=new _(new Ee(Si,rs),new Ne({map:Uc}));Nc.rotation.y=Math.PI/2,Nc.position.set(-L+.215,as,1.2),i.add(Nc),[[0,rs/2+.05,Si+.3,.1],[0,-rs/2-.05,Si+.3,.1]].forEach(([b,v,P,k])=>{const Z=j(.12,k,P,12559484);Z.position.set(-L+.25,as+b,1.2+v),i.add(Z)}),[-1,1].forEach(b=>{const v=j(.12,rs+.2,.1,12559484);v.position.set(-L+.25,as,1.2+b*(Si/2+.05)),i.add(v)});const Nh=j(.08,.07,Si,12559484);Nh.position.set(-L+.265,as+rs/2-.22,1.2),i.add(Nh);const Fh=new _(new Y(.05,.04,.12),ft(12163672,{metalness:.25,roughness:.55}));Fh.position.set(-L+.25,as-.1,1.2),i.add(Fh);const Oh=(b,v,P,k,Z)=>{const vt=new _(new Ee(P,k),new Ne({map:Uc}));vt.rotation.y=b>0?Math.PI/2:-Math.PI/2,vt.position.set(b*(-L+.215),Z,v),i.add(vt);const Jt=new _(new Y(.05,k,P),hr);Jt.position.set(b*(-L+.235),Z,v),i.add(Jt),[-1,1].forEach(Nt=>{const ce=j(.12,k+.2,.1,12559484);ce.position.set(b*(-L+.25),Z,v+Nt*(P/2+.05)),i.add(ce)}),[-1,1].forEach(Nt=>{const ce=j(.12,.1,P+.3,12559484);ce.position.set(b*(-L+.25),Z+Nt*(k/2+.05),v),i.add(ce)});const Kt=j(.3,.09,P+.3,15919314);Kt.position.set(b*(-L+.16),Z-k/2-.05,v),i.add(Kt)},T1=(()=>{const P=document.createElement("canvas");P.width=768,P.height=512;const k=P.getContext("2d"),Z=k.createLinearGradient(0,0,0,512*.72);Z.addColorStop(0,"#8c5f74"),Z.addColorStop(.42,"#e08a4e"),Z.addColorStop(.72,"#f6c884"),Z.addColorStop(1,"#f3d9a8"),k.fillStyle=Z,k.fillRect(0,0,768,512*.72);const vt=k.createRadialGradient(768*.68,512*.6,4,768*.68,512*.6,512*.4);vt.addColorStop(0,"rgba(255,244,208,0.95)"),vt.addColorStop(.25,"rgba(255,206,130,0.55)"),vt.addColorStop(1,"rgba(255,190,120,0)"),k.fillStyle=vt,k.fillRect(0,0,768,512),k.fillStyle="rgba(126,86,84,0.55)",k.beginPath(),k.moveTo(0,512*.7);for(let Nt=0;Nt<=768;Nt+=24)k.lineTo(Nt,512*.7-Math.sin(Nt*.006)*26-Math.sin(Nt*.017)*12);k.lineTo(768,512),k.lineTo(0,512),k.closePath(),k.fill(),k.fillStyle="#6f5a44",k.fillRect(0,512*.78,768,512*.22);const Jt=k.createLinearGradient(0,512*.78,0,512);Jt.addColorStop(0,"rgba(240,196,132,0.85)"),Jt.addColorStop(1,"rgba(150,120,96,0.6)"),k.fillStyle=Jt,k.fillRect(0,512*.79,768,512*.1),[[.24,1],[.34,.78]].forEach(([Nt,ce])=>{const je=768*Nt,Ke=512*.79;k.strokeStyle="#4a3524",k.lineWidth=5*ce,k.beginPath(),k.moveTo(je,Ke),k.quadraticCurveTo(je+8*ce,Ke-90*ce,je+2*ce,Ke-170*ce),k.stroke();for(let fn=0;fn<7;fn++){const hi=-Math.PI*.9+fn/6*Math.PI*1.8,Ml=je+2*ce+Math.cos(hi)*70*ce,Rr=Ke-170*ce+Math.sin(hi)*46*ce+26*ce;k.strokeStyle="#3f5b3a",k.lineWidth=3*ce,k.beginPath(),k.moveTo(je+2*ce,Ke-170*ce),k.quadraticCurveTo(je+Math.cos(hi)*40*ce,Ke-180*ce+Math.sin(hi)*24*ce,Ml,Rr),k.stroke()}});const Kt=new rn(P);return Kt.colorSpace=ve,Kt})(),po=2.9,ur=po*512/768,Bh=new _(new Ee(po,ur),new le({map:T1,roughness:.9,metalness:0}));Bh.position.set(0,2.15,X+.2),i.add(Bh);const A1=ft(7031342);[[0,ur/2+.07,po+.3,.14],[0,-ur/2-.07,po+.3,.14],[po/2+.07,0,.14,ur+.28],[-po/2-.07,0,.14,ur+.28]].forEach(([b,v,P,k])=>{const Z=new _(new Y(P,k,.1),A1);Z.position.set(b,2.15+v,X+.22),i.add(Z)});const zs=new jt;zs.position.set(0,0,X+.55);const zh=j(2.6,.82,.62,7031342);zh.position.y=.55,zs.add(zh);const kh=j(2.72,.07,.68,8215096);kh.position.y=.99,zs.add(kh),[-1,1].forEach(b=>{const v=new _(new Xt(.045,8,6),ft(12163672,{metalness:.25,roughness:.55}));v.position.set(b*.32,.6,.33),zs.add(v)}),[[-.9,9071178,.34],[-.5,3103338,.3],[.7,9058890,.28]].forEach(([b,v,P])=>{const k=j(.1,P,.22,v);k.position.set(b,1.06+P/2,0),zs.add(k)});const Hh=new _(new rt(.13,.09,.34,10),ft(10465448,{roughness:.5}));Hh.position.set(.25,1.2,0),zs.add(Hh),i.add(zs);const Vh=e(0,X+.55);t(Vh.x,Vh.z,2.7,.7);const Jn=new jt;Jn.position.set(.4,0,-4.6);const Fc=13208212,Gh=j(3.4,.5,1.1,Fc);Gh.position.y=.45,Jn.add(Gh);const Wh=j(3.4,1.05,.3,Fc);Wh.position.set(0,1.02,-.4),Jn.add(Wh),[-.82,.82].forEach(b=>{const v=j(1.5,.72,.2,14262438);v.position.set(b,1.02,-.24),v.rotation.x=-.06,Jn.add(v)}),[[-1.05,3103338],[1.05,14203e3]].forEach(([b,v])=>{const P=j(.44,.44,.16,v);P.position.set(b,.86,-.1),P.rotation.z=.12*Math.sign(b),Jn.add(P)}),ft(12090243),[-.82,.82].forEach(b=>{const v=j(1.52,.16,1,14262438);v.position.set(b,.76,.02),Jn.add(v),[[0,.505],[0,-.505]].forEach(([,P])=>{const k=j(1.52,.018,.018,12090243);k.position.set(b,.845,.02+P),Jn.add(k)}),[-.76,.76].forEach(P=>{const k=j(.018,.018,1,12090243);k.position.set(b+P,.845,.02),Jn.add(k)})}),[-1,1].forEach(b=>{const v=j(.32,.74,1.1,Fc);v.position.set(b*1.65,.7,0);const P=j(.38,.1,1.16,14262438);P.position.set(b*1.65,1.06,0),Jn.add(P),Jn.add(v);const k=j(.7,.18,.8,15255236);k.position.set(b*.75,.78,.05),Jn.add(k)}),[[-1.5,-.42],[1.5,-.42],[-1.5,.42],[1.5,.42]].forEach(([b,v])=>{const P=j(.12,.2,.12,5914406);P.position.set(b,.1,v),Jn.add(P)}),i.add(Jn);const R1=(()=>{const b=document.createElement("canvas");b.width=384,b.height=256;const v=b.getContext("2d");v.fillStyle="#8a3a3a",v.fillRect(0,0,384,256),v.fillStyle="#2f5a6a",v.fillRect(0,0,384,26),v.fillRect(0,230,384,26),v.fillStyle="#d8b878",v.fillRect(0,26,384,5),v.fillRect(0,225,384,5);for(let k=0;k<5;k++){const Z=44+k*74;v.beginPath(),v.moveTo(Z,128),v.lineTo(Z+26,92),v.lineTo(Z+52,128),v.lineTo(Z+26,164),v.closePath(),v.fill(),v.fillStyle="#8a3a3a",v.beginPath(),v.moveTo(Z+13,128),v.lineTo(Z+26,110),v.lineTo(Z+39,128),v.lineTo(Z+26,146),v.closePath(),v.fill(),v.fillStyle="#d8b878"}for(let k=0;k<2600;k++)v.fillStyle=`rgba(40,20,16,${.03+Math.random()*.05})`,v.fillRect(Math.random()*384,Math.random()*256,2,1);const P=new rn(b);return P.colorSpace=ve,P})(),Xh=new _(new Y(5.4,.05,3.6),new le({map:R1,roughness:.95}));Xh.position.set(0,.245,-2.4),i.add(Xh);const qh=new _(new Y(5.52,.03,3.72),ft(7286575));qh.position.set(0,.225,-2.4),i.add(qh);const ca=ft(15524038);[[0,L-.19,L*2,.06],[0,-L+.19,L*2,.06]].forEach(([b,v,P,k])=>{const Z=new _(new Y(P,.14,k),ca);Z.position.set(b,.24,v),i.add(Z)}),[-1,1].forEach(b=>{const v=new _(new Y(.06,.14,J-X-.4),ca);v.position.set(b*(L-.19),.24,Qt),i.add(v)});const C1=ft(14272932);[-1,1].forEach(b=>{const v=new _(new Y(.14,2.5,.6),C1);v.position.set(-L+.32,1.55,1.2+b*(Si/2+.28)),i.add(v)});const Oc=new _(new rt(.035,.035,Si+1.5,8),ft(7031342));Oc.rotation.x=Math.PI/2,Oc.position.set(-L+.32,2.88,1.2),i.add(Oc);const mo=new jt;mo.position.set(0,0,-2.2);const Yh=j(1.8,.08,.95,8017462);Yh.position.y=.44,mo.add(Yh),[[-.78,.36],[.78,.36],[-.78,-.36],[.78,-.36]].forEach(([b,v])=>{const P=j(.08,.42,.08,5914406);P.position.set(b,.21,v),mo.add(P)});const Bc=j(.42,.05,.3,3829642);Bc.position.set(-.35,.5,.05),Bc.rotation.y=.2,mo.add(Bc);const $h=new _(new rt(.17,.1,.09,12),ft(13214812,{metalness:.6,roughness:.4}));$h.position.set(.4,.51,-.05),mo.add($h),i.add(mo);const zc=X+.9,Zh=nm(-L+.9,zc,2.1);Zh.position.set(-L+.95,.2,zc),i.add(Zh);const Kh=new _(new rt(.42,.32,.62,12),ft(11036490));Kh.position.set(-L+.95,.51,zc),i.add(Kh);const fr=new jt;fr.position.set(L-.55,0,-3.2),[-1.4,0,1.4].forEach(b=>{const v=j(.35,2,.08,7031342);v.position.set(0,1,b),fr.add(v)}),[.6,1.2,1.8].forEach(b=>{const v=j(.42,.07,3,8018488);v.position.set(0,b,0),fr.add(v)}),[3829642,9058890,14203e3,4880962].forEach((b,v)=>{const P=j(.26,.3,.2,b);P.position.set(0,.78+v%2*.6,-1.2+v*.6),fr.add(P)}),i.add(fr);const Jh=e(L-.55,-3.2);t(Jh.x,Jh.z,.5,3);const P1=8017203,pr=6045478,I1=(()=>{const b=document.createElement("canvas");b.width=256,b.height=256;const v=b.getContext("2d");v.fillStyle="#8a6238",v.fillRect(0,0,256,256);for(let k=0;k<90;k++){const Z=Math.random()*256;v.strokeStyle=`rgba(70,44,22,${.05+Math.random()*.12})`,v.lineWidth=.6+Math.random()*1.6,v.beginPath(),v.moveTo(0,Z);for(let vt=0;vt<=256;vt+=24)v.lineTo(vt,Z+Math.sin(vt*.03+k)*2.4);v.stroke()}for(let k=0;k<5;k++){const Z=Math.random()*256;v.strokeStyle="rgba(60,36,18,0.18)",v.lineWidth=2,v.beginPath(),v.moveTo(Z,0);for(let vt=0;vt<=256;vt+=24)v.lineTo(Z+Math.sin(vt*.04+k)*3,vt);v.stroke()}const P=new rn(b);return P.colorSpace=ve,P.wrapS=P.wrapT=$e,P})(),L1=new le({color:16777215,map:I1,roughness:.62}),kn=new jt;kn.position.set(-L+1.1,0,1.2);const la=new _(new Y(1.18,.055,1.9),L1);la.position.y=.76,la.castShadow=!0,la.receiveShadow=!0,kn.add(la);const jh=new _(new Y(1.24,.03,1.96),ft(pr,{roughness:.7}));jh.position.y=.727,kn.add(jh);const Qh=j(.05,.11,1.86,pr);Qh.position.set(.575,.665,0),kn.add(Qh),[-1,1].forEach(b=>{const v=j(1.14,.11,.05,pr);v.position.set(0,.665,b*.905),kn.add(v)});const tu=j(.04,.15,.62,P1);tu.position.set(.6,.66,.34),kn.add(tu);const eu=new _(new Xt(.016,12,10),ft(11569982,{metalness:.72,roughness:.3}));eu.position.set(.635,.66,.34),kn.add(eu),[[-.5,.84],[.5,.84],[-.5,-.84],[.5,-.84]].forEach(([b,v])=>{const P=j(.065,.7,.065,pr);P.position.set(b,.35,v),kn.add(P);const k=j(.085,.05,.085,pr);k.position.set(b,.025,v),kn.add(k)});const kc=j(.24,.035,.32,9383724);kc.position.set(-.05,.805,-.52),kc.rotation.y=.18,kn.add(kc);const Hc=j(.22,.03,.3,3099243);Hc.position.set(-.03,.838,-.5),Hc.rotation.y=-.12,kn.add(Hc);const nu=new _(new rt(.075,.09,.03,16),ft(11569982,{metalness:.7,roughness:.35}));nu.position.set(-.28,.8,.55),kn.add(nu);const iu=new _(new rt(.012,.014,.34,10),ft(11569982,{metalness:.7,roughness:.35}));iu.position.set(-.28,.98,.55),kn.add(iu);const Vc=new _(new $n(.15,.16,18,1,!0),ft(3104082,{roughness:.8,side:Ye}));Vc.position.set(-.28,1.2,.55),Vc.rotation.x=Math.PI,kn.add(Vc),i.add(kn);const su=e(-L+1.1,1.2);t(su.x,su.z,1.3,2.1);const ks=new jt;ks.position.set(-L+2.15,0,1.2),ks.rotation.y=-Math.PI/2;const ou=j(.44,.05,.42,7031342);ou.position.y=.45,ks.add(ou),[[-.18,.17],[.18,.17],[-.18,-.17],[.18,-.17]].forEach(([b,v])=>{const P=j(.045,.45,.045,6045478);P.position.set(b,.225,v),ks.add(P)}),[-1,1].forEach(b=>{const v=j(.045,.55,.045,6045478);v.position.set(b*.19,.72,-.185),ks.add(v)}),[.86,1.02].forEach((b,v)=>{const P=j(.34,v===0?.09:.07,.03,7031342);P.position.set(0,b,-.185),ks.add(P)}),i.add(ks);const ru=e(-L+2.15,1.2);t(ru.x,ru.z,.6,.6);const Hs=new jt;Hs.position.set(L-.66,0,1.9);const au=11043663,cu=j(.08,2.2,1.7,7032624);cu.position.set(.21,1.1,0),Hs.add(cu),[-1,1].forEach(b=>{const v=j(.5,2.2,.06,au);v.position.set(0,1.1,b*.82),Hs.add(v)}),[.04,2.16].forEach(b=>{const v=j(.5,.08,1.7,au);v.position.set(0,b,0),Hs.add(v)});const lu=[9058890,3103338,14203e3,4880962,8017462,3829642];for(let b=0;b<4;b++){const v=.42+b*.52,P=j(.46,.05,1.6,9399362);P.position.set(0,v,0),Hs.add(P);let k=-.66,Z=0;for(;k<.6;){const vt=.26+(b*7+Z*3)%5*.03,Jt=.06+(b+Z)%3*.02,Kt=j(.26,vt,Jt,lu[(b*3+Z)%lu.length]);Kt.position.set(-.07,v+.03+vt/2,k+Jt/2),Hs.add(Kt),k+=Jt+.02,Z+=1}}i.add(Hs);const du=e(L-.66,1.9);t(du.x,du.z,.6,1.8);const Vs=new jt;Vs.position.set(L-.95,.2,3.6);const hu=new _(new rt(.26,.19,.42,14),ft(11565650));hu.position.y=.21,Vs.add(hu);const uu=new _(new rt(.28,.27,.06,14),ft(10250821));uu.position.y=.42,Vs.add(uu);const fu=new _(new rt(.24,.24,.04,12),ft(4863526));fu.position.y=.43,Vs.add(fu);const D1=[4156218,4880962,3498031],U1=new Xt(1,8,6);for(let b=0;b<16;b++){const v=b/16*Math.PI*2+b%3*.2,P=.55+b*7%10/10*.75,k=new _(U1,ft(D1[b%3]));k.scale.set(.1,.03,.19),k.position.set(Math.cos(v)*(.1+b*3%7/20),P,Math.sin(v)*(.1+b*5%7/20)),k.rotation.set(.5*Math.sin(v),-v,.35),k.castShadow=!0,Vs.add(k)}const pu=new _(new rt(.035,.05,.9,6),ft(5925690));pu.position.y=.85,Vs.add(pu),i.add(Vs);const cs=new jt;cs.position.set(3.5,0,-1.4),cs.rotation.y=-1.9;const mu=j(.95,.42,.9,3103338);mu.position.y=.46,cs.add(mu);const Gc=j(.95,.85,.22,3103338);Gc.position.set(0,.92,-.36),Gc.rotation.x=-.1,cs.add(Gc),[-1,1].forEach(b=>{const v=j(.18,.3,.9,3103338);v.position.set(b*.47,.66,0),cs.add(v)}),[[-.38,-.32],[.38,-.32],[-.38,.32],[.38,.32]].forEach(([b,v])=>{const P=j(.09,.26,.09,5914406);P.position.set(b,.13,v),cs.add(P)});const Wc=j(.4,.4,.14,14203e3);Wc.position.set(.1,.78,-.18),Wc.rotation.z=.16,cs.add(Wc),i.add(cs);const gu=e(3.5,-1.4);t(gu.x,gu.z,1,1);const go=new jt;go.position.set(3.6,0,-2.6);const _u=new _(new rt(.38,.38,.06,16),ft(8215096));_u.position.y=.56,go.add(_u);const vu=new _(new rt(.06,.08,.56,10),ft(5914406));vu.position.y=.28,go.add(vu);const xu=new _(new rt(.26,.3,.05,12),ft(5914406));xu.position.y=.03,go.add(xu);const wu=new _(new rt(.07,.06,.11,10),ft(15261128));wu.position.set(.12,.65,.05),go.add(wu),i.add(go);const yu=new _(new rt(.22,.28,.06,12),ft(12163672,{metalness:.25,roughness:.55}));yu.position.set(2.9,.24,-4.9),i.add(yu);const Mu=new _(new rt(.04,.04,1.5,8),ft(12163672,{metalness:.25,roughness:.55}));Mu.position.set(2.9,1,-4.9),i.add(Mu);const N1=ft(16179900,{side:Ye,emissive:16757575,emissiveIntensity:.28,roughness:.95}),Su=new _(new rt(.27,.42,.36,24,1,!0),N1);Su.position.set(2.9,1.85,-4.9),i.add(Su);const Xc=new _(new An(.27,.012,6,24),ft(12163672,{metalness:.25,roughness:.55}));Xc.rotation.x=Math.PI/2,Xc.position.set(2.9,2.03,-4.9),i.add(Xc);const qc=new _(new An(.42,.012,6,28),ft(12163672,{metalness:.25,roughness:.55}));qc.rotation.x=Math.PI/2,qc.position.set(2.9,1.67,-4.9),i.add(qc);const bu=new _(new Xt(.07,10,8),new le({color:16774096,emissive:16764810,emissiveIntensity:.85}));bu.position.set(2.9,1.78,-4.9),i.add(bu);const Eu=new dn(16763274,9,9,2);Eu.position.set(2.9,1.8,-4.9),i.add(Eu);const bi=new jt,Yc=H-.62;bi.position.set(0,Yc,-1.6);const da=3813416,Tu=new _(new rt(.11,.14,.07,12),ft(da));Tu.position.y=H-.16-Yc,bi.add(Tu);const Au=new _(new rt(.028,.028,.42,8),ft(da));Au.position.y=H-.36-Yc,bi.add(Au);const Ru=new _(new rt(.135,.115,.2,16),ft(da));Ru.position.y=0,bi.add(Ru);const Cu=new _(new rt(.06,.1,.06,14),ft(da));Cu.position.y=-.13,bi.add(Cu);for(let b=0;b<4;b++){const v=b/4*Math.PI*2,P=j(.24,.022,.05,4864556);P.position.set(Math.cos(v)*.2,-.04,Math.sin(v)*.2),P.rotation.y=-v,bi.add(P);const k=j(.86,.024,.2,8017462);k.position.set(Math.cos(v)*.66,-.04,Math.sin(v)*.66),k.rotation.y=-v,k.rotation.z=.08,bi.add(k)}const $c=new _(new Xt(.11,14,10),new le({color:16773842,emissive:16763526,emissiveIntensity:.55,roughness:.5}));$c.position.y=-.2,$c.scale.set(1,.8,1),bi.add($c),i.add(bi);const Zc=new dn(16768176,19,13,2);Zc.position.set(0,H-.5,.5),i.add(Zc);const Pu=new _(new rt(.3,.22,.14,12),ft(3813416));Pu.position.set(0,H-.55,.5),i.add(Pu);const mr=ft(15260866,{roughness:.92});[-1,1].forEach(b=>{const v=new _(new Y(.14,.16,J-X-.1),mr);v.position.set(b*(L-.07),H-.22,Qt),i.add(v)}),[X+.07,J-.07].forEach(b=>{const v=new _(new Y(L*2-.1,.16,.14),mr);v.position.set(0,H-.22,b),i.add(v)});const Iu=new _(new rt(.42,.46,.06,20),mr);Iu.position.set(0,H-.145,.5),i.add(Iu);const Lu=(b,v,P)=>{const k=document.createElement("canvas");k.width=160,k.height=210;const Z=k.getContext("2d"),vt=Z.createLinearGradient(0,0,0,150);vt.addColorStop(0,b),vt.addColorStop(1,v),Z.fillStyle=vt,Z.fillRect(0,0,160,150),Z.fillStyle="rgba(255,238,200,0.85)",Z.beginPath(),Z.arc(104,96,15,0,Math.PI*2),Z.fill(),Z.fillStyle=P,Z.beginPath(),Z.moveTo(0,150),Z.bezierCurveTo(40,132,92,156,160,138),Z.lineTo(160,210),Z.lineTo(0,210),Z.closePath(),Z.fill(),Z.fillStyle="rgba(60,40,24,0.55)",Z.beginPath(),Z.moveTo(0,168),Z.bezierCurveTo(50,158,100,178,160,164),Z.lineTo(160,210),Z.lineTo(0,210),Z.closePath(),Z.fill(),Z.strokeStyle="rgba(48,32,20,0.8)",Z.lineWidth=3,Z.beginPath(),Z.moveTo(44,168),Z.quadraticCurveTo(40,140,46,122),Z.stroke(),Z.lineWidth=2;for(let Kt=0;Kt<6;Kt++){const Nt=-.35-Kt*.42;Z.beginPath(),Z.moveTo(46,122),Z.quadraticCurveTo(46+Math.cos(Nt)*16,122+Math.sin(Nt)*16,46+Math.cos(Nt)*26,122+Math.sin(Nt)*26+7),Z.stroke()}const Jt=new rn(k);return Jt.colorSpace=ve,Jt};[[-1.5,1.05,"#e8c489","#f0d6a6","#b98d5c"],[.9,.85,"#d9b98a","#e6cfa4","#a97f52"]].forEach(([b,v,P,k,Z])=>{const vt=.9*v,Jt=1.18*v,Kt=new _(new Y(vt,Jt,.06),ft(11569982,{metalness:.45,roughness:.45}));Kt.position.set(b,2.12,X+.21),i.add(Kt);const Nt=new _(new Ee(vt-.14,Jt-.14),new le({map:Lu(P,k,Z),roughness:.9}));Nt.position.set(b,2.12,X+.245),i.add(Nt)});const ki=7,Ei=X-ki,Mn=(X+Ei)/2,Kc=new _(new Y(L*2,.2,ki),new le({map:Ft,roughness:.72}));Kc.position.set(0,.1,Mn),Kc.receiveShadow=!0,i.add(Kc);const Du=new _(new Y(L*2+.4,.24,ki),new le({map:Yt,roughness:.95,emissive:14272164,emissiveIntensity:.34}));Du.position.set(0,H,Mn),i.add(Du);const gr=H+.15,ls=1.05;[-1,1].forEach(b=>{if(b<0){const P=new _(new Y(mt,gr,ki),_e);P.position.set(b*L,gr/2,Mn),P.receiveShadow=!0,i.add(P);const k=new _(new Y(mt,ls,ki),_e);k.position.set(b*L,gr+ls/2,Mn),k.receiveShadow=!0,i.add(k)}else{const P=new _(new Y(mt,it,ki),_e);P.position.set(b*L,it/2,Mn),P.receiveShadow=!0,i.add(P)}const v=e(b*L,Mn);t(v.x,v.z,mt+.1,ki)});const Jc=new _(new Y(L-.6,it,mt),_e);Jc.position.set((.6+L)/2,it/2,Ei),Jc.receiveShadow=!0,i.add(Jc);const jc=new _(new Y(L+.6,gr+ls,mt),_e);jc.position.set((-L+.6)/2,(gr+ls)/2,Ei),jc.receiveShadow=!0,i.add(jc);const Uu=e(0,Ei);if(t(Uu.x,Uu.z,L*2,mt+.1),[[0,X-.19,L*2,.06],[0,Ei+.19,L*2,.06]].forEach(([b,v,P,k])=>{const Z=new _(new Y(P,.14,k),ca);Z.position.set(b,.07,v),i.add(Z)}),[-1,1].forEach(b=>{const v=new _(new Y(.06,.14,ki),ca);v.position.set(b*(L-.19),.07,Mn),i.add(v)}),n){const b=e(-L,Ei),v=e(L,X);n(Math.min(b.x,v.x),Math.max(b.x,v.x),Math.min(b.z,v.z),Math.max(b.z,v.z),3.9)}const Nu=7031342,oi=new jt;oi.position.set(-4.4,0,Mn-.6);const Fu=j(2,.34,2.3,Nu);Fu.position.y=.2,oi.add(Fu);const Ou=j(2.14,1.05,.12,Nu);Ou.position.set(0,.75,-1.16),oi.add(Ou);const Bu=j(1.9,.24,2.16,15919832);Bu.position.y=.48,oi.add(Bu);const zu=j(2.02,.2,1.62,13208163);zu.position.set(0,.62,.34),oi.add(zu);const ku=j(2.02,.3,.06,12089941);ku.position.set(0,.52,1.16),oi.add(ku);const Hu=j(1.98,.1,.34,16249316);Hu.position.set(0,.73,-.5),oi.add(Hu);const Vu=j(2.04,.08,.5,3104090);Vu.position.set(0,.73,.86),oi.add(Vu),[-.46,.46].forEach(b=>{const v=j(.8,.22,.44,16249316);v.position.set(b,.74,-.92),v.rotation.x=-.3,oi.add(v)});const Qc=j(.52,.3,.14,11891279);Qc.position.set(.02,.79,-.62),Qc.rotation.x=-.22,oi.add(Qc),[[-.92,-1.05],[.92,-1.05],[-.92,1.05],[.92,1.05]].forEach(([b,v])=>{const P=j(.12,.2,.12,4862496);P.position.set(b,.1,v),oi.add(P)}),i.add(oi);const Gu=e(-4.4,Mn-.6);t(Gu.x,Gu.z,2.1,2.4);const F1=8017203;[[-6.05,-11.35],[-2.75,-11.35]].forEach(([b,v])=>{const P=j(.48,.52,.42,F1);P.position.set(b,.26,v),i.add(P);const k=new _(new Xt(.025,8,6),ft(12163672,{metalness:.3,roughness:.5}));k.position.set(b,.34,v+.22),i.add(k);const Z=new _(new rt(.09,.11,.04,12),ft(12163672,{metalness:.3,roughness:.5}));Z.position.set(b,.54,v),i.add(Z);const vt=new _(new rt(.018,.018,.26,8),ft(12163672,{metalness:.3,roughness:.5}));vt.position.set(b,.68,v),i.add(vt);const Jt=new _(new rt(.13,.17,.18,16,1,!0),ft(16179900,{side:Ye,emissive:16757575,emissiveIntensity:.25,roughness:.95}));Jt.position.set(b,.86,v),i.add(Jt);const Kt=e(b,v);t(Kt.x,Kt.z,.5,.45)});const _o=new jt;_o.position.set(-L+.42,0,Mn-1.6);const Wu=j(.72,2.3,2.2,9069112);Wu.position.y=1.15,_o.add(Wu),[-.54,.54].forEach(b=>{const v=j(.06,2.14,1,10252352);v.position.set(.38,1.15,b),_o.add(v);const P=new _(new rt(.016,.016,.16,8),ft(12163672,{metalness:.5,roughness:.4}));P.position.set(.44,1.15,b+(b<0?.42:-.42)),_o.add(P)});const Xu=j(.8,.06,2.26,8017203);Xu.position.y=2.33,_o.add(Xu),i.add(_o);const qu=e(-L+.42,Mn-1.6);t(qu.x,qu.z,.8,2.3);const Yu=new _(new Y(3.4,.03,3),new le({color:9067082,roughness:.95}));Yu.position.set(-4.4,.225,Mn-.4),i.add(Yu);const $u=j(1.5,.36,.46,7031342);$u.position.set(-4.4,.34,Mn+1.15),i.add($u);const Zu=new dn(16768176,13,11,2);Zu.position.set(-4.4,H-.6,Mn-.4),i.add(Zu);const Ku=new _(new rt(.02,.02,.5,6),ft(3813416));Ku.position.set(-4.4,H-.3,Mn-.4),i.add(Ku);const Ju=new _(new rt(.24,.3,.26,18,1,!0),ft(16179900,{side:Ye,emissive:16757575,emissiveIntensity:.3,roughness:.95}));Ju.position.set(-4.4,H-.62,Mn-.4),i.add(Ju),[-1,1].forEach(b=>{const v=new _(new Y(.14,.16,ki-.1),mr);v.position.set(b*(L-.07),H-.22,Mn),i.add(v)}),[Ei+.07,X-.07].forEach(b=>{const v=new _(new Y(L*2-.1,.16,.14),mr);v.position.set(0,H-.22,b),i.add(v)}),[[-6.3,.95,"#e6cfa4","#f2dcb6","#b98d5c"],[-2.5,.8,"#dfc39a","#efd9b0","#a97f52"]].forEach(([b,v,P,k,Z])=>{const vt=.9*v,Jt=1.18*v,Kt=new _(new Y(vt,Jt,.06),ft(11569982,{metalness:.45,roughness:.45}));Kt.position.set(b,2.05,Ei+.21),i.add(Kt);const Nt=new _(new Ee(vt-.14,Jt-.14),new le({map:Lu(P,k,Z),roughness:.9}));Nt.position.set(b,2.05,Ei+.245),i.add(Nt)});const vo=.6,xo=L,ju=Ei,Qu=X,Ti=(vo+xo)/2,qe=(ju+Qu)/2,_r=qe-.2,vr=1.15;{const b=_r-vr/2,v=_r+vr/2;for(const[vt,Jt]of[[ju,b],[v,Qu]]){const Kt=Jt-vt,Nt=new _(new Y(mt,it,Kt),_e);Nt.position.set(vo,it/2,(vt+Jt)/2),Nt.receiveShadow=!0,i.add(Nt);const ce=e(vo,(vt+Jt)/2);t(ce.x,ce.z,mt+.1,Kt)}const P=new _(new Y(mt,it-2.3,vr),_e);P.position.set(vo,(it+2.3)/2,_r),P.receiveShadow=!0,i.add(P);const k=ft(13349261,{roughness:.95});[-1,1].forEach(vt=>{const Jt=new _(new Y(mt+.04,2.3,.05),k);Jt.position.set(vo,1.15,_r+vt*(vr/2-.025)),i.add(Jt)});const Z=new _(new Y(mt+.04,.05,vr),k);Z.position.set(vo,2.275,_r),i.add(Z)}const tf=ft(8215100,{roughness:.7}),O1=ft(14275268,{roughness:.5}),B1=ft(15393750,{roughness:.45}),jn=xo-.35,tl=new _(new Y(.6,.82,4.4),tf);tl.position.set(jn,.41,qe-.3),tl.castShadow=!0,i.add(tl);const el=new _(new Y(.66,.06,4.5),O1);el.position.set(jn,.85,qe-.3),el.receiveShadow=!0,i.add(el);const ef=new _(new Y(.04,.55,4.4),B1);ef.position.set(xo-.08,1.16,qe-.3),i.add(ef);{const b=e(jn,qe-.3);t(b.x,b.z,.7,4.5)}for(let b=0;b<5;b++){const v=qe-2.4+b*.9,P=new _(new Y(.03,.72,.8),ft(9069892,{roughness:.6}));P.position.set(jn-.31,.43,v),i.add(P);const k=new _(new Y(.03,.03,.12),ft(4011568,{metalness:.5,roughness:.4}));k.position.set(jn-.34,.62,v+.3),i.add(k)}const nf=new _(new Y(.42,.04,.5),ft(12172994,{metalness:.6,roughness:.35}));nf.position.set(jn,.83,qe-1.5),i.add(nf);const sf=new _(new rt(.018,.018,.26,8),ft(13225682,{metalness:.7,roughness:.3}));sf.position.set(xo-.2,.98,qe-1.5),i.add(sf);const of=new _(new Y(.55,.04,.55),ft(3025962,{roughness:.4}));of.position.set(jn,.88,qe+.7),i.add(of);for(const[b,v]of[[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]]){const P=new _(new rt(.075,.075,.015,12),ft(1776153,{roughness:.5}));P.position.set(jn+b,.905,qe+.7+v),i.add(P)}const rf=new _(new Y(.5,.16,.62),ft(13159632,{metalness:.5,roughness:.4}));rf.position.set(jn,1.9,qe+.7),i.add(rf);const af=new _(new Y(.24,.55,.24),ft(13159632,{metalness:.5,roughness:.4}));af.position.set(jn,2.25,qe+.7),i.add(af);const nl=new _(new Y(.34,.72,1.9),tf);nl.position.set(xo-.2,1.85,qe-1.9),nl.castShadow=!0,i.add(nl);for(let b=0;b<2;b++){const v=new _(new Y(.03,.62,.9),ft(9069892,{roughness:.6}));v.position.set(xo-.38,1.85,qe-2.35+b*.92),i.add(v)}const il=new _(new Y(.72,1.75,.72),ft(14673126,{roughness:.35,metalness:.25}));il.position.set(jn,.88,qe+1.35),il.castShadow=!0,i.add(il);const cf=new _(new Y(.74,.02,.74),ft(11120820,{metalness:.4,roughness:.4}));cf.position.set(jn,1.12,qe+1.35),i.add(cf);{const b=e(jn,qe+1.35);t(b.x,b.z,.8,.8)}const sl=new _(new Y(1.05,.06,.85),ft(9135168,{roughness:.55}));sl.position.set(Ti-.5,.74,qe-.2),sl.castShadow=!0,i.add(sl);for(const[b,v]of[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]]){const P=new _(new Y(.06,.72,.06),ft(7294771,{roughness:.6}));P.position.set(Ti-.5+b,.36,qe-.2+v),i.add(P)}{const b=e(Ti-.5,qe-.2);t(b.x,b.z,1.1,.9)}[-1,1].forEach(b=>{const v=new _(new Y(.42,.05,.42),ft(10122576,{roughness:.6}));v.position.set(Ti-.5,.45,qe-.2+b*.72),i.add(v);const P=new _(new Y(.42,.45,.05),ft(10122576,{roughness:.6}));P.position.set(Ti-.5,.68,qe-.2+b*.93),i.add(P),[-1,1].forEach(k=>{const Z=new _(new Y(.04,.44,.04),ft(7294771,{roughness:.6}));Z.position.set(Ti-.5+k*.18,.22,qe-.2+b*.72),i.add(Z)})}),[-.55,.35].forEach(b=>{const v=new _(new rt(.008,.008,.5,6),ft(2827808));v.position.set(Ti-.5+b,H-.35,qe-.2),i.add(v);const P=new _(new $n(.14,.16,12,1,!0),ft(12083514,{roughness:.6,side:Ye}));P.position.set(Ti-.5+b,H-.62,qe-.2),i.add(P);const k=new _(new Xt(.045,10,8),new le({color:16774102,emissive:16767392,emissiveIntensity:1.6}));k.position.set(Ti-.5+b,H-.68,qe-.2),i.add(k)});const lf=new dn(16768176,10,8,2);lf.position.set(Ti-.3,H-.75,qe-.2),i.add(lf);const Gs=-2.6,xr=.6,Ai=-9.8,wo=-7,ol=(Gs+xr)/2,wr=(Ai+wo)/2,rl=15002087,df=tm(6,6,"rgb(226,232,230)","#b9c2c0",8);df.repeat.set((xr-Gs)/1.2,(wo-Ai)/1.2);const al=new _(new Y(xr-Gs,.02,wo-Ai),new le({map:df,roughness:.55}));al.position.set(ol,.215,wr),al.receiveShadow=!0,i.add(al);const hf=j(.1,H,wo-Ai,rl);hf.position.set(Gs-.05,H/2,wr),i.add(hf);const ha=.9,ua=-.6;[[Gs,ua-ha/2],[ua+ha/2,xr]].forEach(([b,v])=>{const P=j(v-b,H,.1,rl);P.position.set((b+v)/2,H/2,Ai-.05),i.add(P);const k=e((b+v)/2,Ai-.05);t(k.x,k.z,v-b,.2)});const uf=j(ha,H-2.1,.1,rl);uf.position.set(ua,2.1+(H-2.1)/2,Ai-.05),i.add(uf),[-1,1].forEach(b=>{const v=j(.07,2.1,.15,15262422);v.position.set(ua+b*(ha/2),1.05,Ai-.05),i.add(v)});const ff=e(Gs-.05,wr);t(ff.x,ff.z,.2,wo-Ai),n(Gs,xr,Ai,wo,H);const cl=16250867,pf=j(.26,.36,.4,cl);pf.position.set(.36,.3,-8.9),i.add(pf);const mf=j(.36,.14,.44,cl);mf.position.set(.34,.47,-8.9),i.add(mf);const gf=j(.4,.05,.46,16777215);gf.position.set(.34,.56,-8.9),i.add(gf);const _f=j(.16,.52,.42,cl);_f.position.set(.52,.62,-8.9),i.add(_f);const vf=j(.2,.04,.44,15526628);vf.position.set(.52,.9,-8.9),i.add(vf);const xf=j(.62,.48,.42,9069112);xf.position.set(-1.9,.52,-9.55),i.add(xf);const wf=j(.68,.06,.46,15921386);wf.position.set(-1.9,.79,-9.55),i.add(wf);const yf=j(.44,.1,.3,16777215);yf.position.set(-1.9,.87,-9.55),i.add(yf);const Mf=new _(new rt(.022,.022,.22,10),ft(13159630,{metalness:.8,roughness:.25}));Mf.position.set(-1.9,1,-9.72),i.add(Mf);const Sf=j(.05,.04,.16,13159630,{metalness:.8,roughness:.25});Sf.position.set(-1.9,1.11,-9.64),i.add(Sf);const bf=j(.62,.82,.04,14149354,{metalness:.9,roughness:.08});bf.position.set(-1.9,1.78,-9.76),i.add(bf);const Ef=j(.7,.9,.03,12559484);Ef.position.set(-1.9,1.78,-9.79),i.add(Ef);const Tf=j(1.1,.08,1,15659762);Tf.position.set(-2.05,.18,-7.5),i.add(Tf);const Af=j(.03,1.9,1,13360352);Af.position.set(-2.56,1.35,-7.5),i.add(Af);const Rf=new _(new Y(.04,1.9,1),hr);Rf.position.set(-1.5,1.15,-7.5),i.add(Rf);const Cf=new _(new Y(1.1,1.9,.04),hr);Cf.position.set(-2.05,1.15,-8),i.add(Cf);const Pf=j(.3,.04,.04,13159630,{metalness:.8,roughness:.25});Pf.position.set(-2.42,2.1,-7.5),i.add(Pf);const If=new _(new rt(.09,.07,.06,14),ft(13159630,{metalness:.8,roughness:.25}));If.position.set(-2.28,2.06,-7.5),i.add(If);const ll=new _(new rt(.018,.018,.6,8),ft(13159630,{metalness:.8,roughness:.25}));ll.rotation.x=Math.PI/2,ll.position.set(-2.5,1.35,-8.9),i.add(ll),[10467504,14205864].forEach((b,v)=>{const P=j(.08,.5,.22,b);P.position.set(-2.5,1.1,-8.72-v*.26),i.add(P)});const Lf=new _(new rt(.22,.22,.05,16),ft(16643810,{emissive:16773840,emissiveIntensity:.5}));Lf.position.set(ol,H-.04,wr),i.add(Lf);const Df=new dn(15397631,7,6,2);Df.position.set(ol,H-.35,wr),i.add(Df),Oh(1,Mn+2,2.2,1.5,1.95),Oh(-1,qe+2.65,1.4,1.4,1.95);const Be=H+.15,Hi=9.05,Uf=7031342,dl=14,hl=(Be-.2)/dl,ul=(be-Oe)/dl;for(let b=0;b<dl;b++){const v=be-ul*(b+.5),P=.2+hl*(b+1),k=j(1.5,.06,ul+.04,Uf);k.position.set(ye+.75,P,v),i.add(k);const Z=j(1.5,hl,.04,5913894);Z.position.set(ye+.75,P-hl/2,v+ul/2),i.add(Z)}const fl=j(.08,.22,be-Oe,5913894);fl.position.set(ye+.04,Be/2+.1,(be+Oe)/2),fl.rotation.x=0,i.add(fl);for(let b=0;b<=4;b++){const v=b/4,P=be-(be-Oe)*v,k=.2+(Be-.2)*v,Z=j(.05,.95,.05,Uf);Z.position.set(ye+1.46,k+.5,P),i.add(Z)}const pl=j(.05,.05,Math.hypot(be-Oe,Be-.2),9069112);pl.position.set(ye+1.46,Be/2+.95,(be+Oe)/2),pl.rotation.x=Math.atan2(Be-.2,be-Oe),i.add(pl);const ml=j(L*2,.3,7,13216124);ml.position.set(0,Be-.15,-10.5),ml.receiveShadow=!0,i.add(ml);const Nf=j(2,.3,.9,13216124);Nf.position.set(ye+.75,Be-.15,-6.75),i.add(Nf),n(-L,L,-14,-7,Hi);const Hn=.6,Vi=L,yr=-14,gl=-7,fa=15260868,Ff=j(Vi-7.5,Hi-Be,.12,fa);Ff.position.set((7.5+Vi)/2,(Be+Hi)/2,gl),i.add(Ff);const Of=j(6.5-Hn,Hi-Be,.12,fa);Of.position.set((Hn+6.5)/2,(Be+Hi)/2,gl),i.add(Of);const Bf=j(1,Hi-7,.12,fa);Bf.position.set(7,7+(Hi-7)/2,gl),i.add(Bf);const zf=j(.12,Hi-Be,7,fa);zf.position.set(Hn,(Be+Hi)/2,-10.5),i.add(zf);const kf=new _(new Y(Vi-Hn,.06,7),new le({map:Ft,roughness:.75}));kf.position.set((Hn+Vi)/2,Be+.03,-10.5),i.add(kf);const Mr=1.9,Sr=1.5,br=6,Hf=new _(new Ee(Mr,Sr),new Ne({map:Uc}));Hf.position.set((Hn+Vi)/2+.6,br,yr+.22),i.add(Hf);const Vf=new _(new Y(Mr,Sr,.05),hr);Vf.position.set((Hn+Vi)/2+.6,br,yr+.26),i.add(Vf),[[-1,0],[1,0]].forEach(([b])=>{const v=j(.1,Sr+.2,.12,12559484);v.position.set((Hn+Vi)/2+.6+b*(Mr/2+.05),br,yr+.3),i.add(v)}),[[0,-1],[0,1]].forEach(([,b])=>{const v=j(Mr+.3,.1,.12,12559484);v.position.set((Hn+Vi)/2+.6,br+b*(Sr/2+.05),yr+.3),i.add(v)});const Gf=j(Mr+.3,.08,.26,15919314);Gf.position.set((Hn+Vi)/2+.6,br-Sr/2-.05,yr+.32),i.add(Gf);const Pe=new jt;Pe.position.y=Be+.06,i.add(Pe);const Ws=new jt;Ws.position.set(6.4,0,-12.6);const Wf=j(1.25,.3,2.1,9069112);Wf.position.y=.18,Ws.add(Wf);const Xf=j(1.15,.22,1.98,16249316);Xf.position.y=.44,Ws.add(Xf);const qf=j(1.2,.14,1.5,14196904);qf.position.set(0,.55,.2),Ws.add(qf);const _l=j(.7,.16,.36,16644334);_l.position.set(0,.6,-.78),_l.rotation.x=-.25,Ws.add(_l);const Yf=j(1.35,.9,.1,9069112);Yf.position.set(0,.6,-1.05),Ws.add(Yf),Pe.add(Ws);const $f=j(1.5,.06,.6,8017203);$f.position.set(2,.75,-13.55),Pe.add($f),[[-.65,-.22],[.65,-.22],[-.65,.22],[.65,.22]].forEach(([b,v])=>{const P=j(.07,.72,.07,5913894);P.position.set(2+b,.38,-13.55+v),Pe.add(P)});const Zf=j(.46,.06,.46,10252352);Zf.position.set(2,.46,-12.9),Pe.add(Zf);const Kf=j(.46,.5,.06,10252352);Kf.position.set(2,.72,-12.68),Pe.add(Kf);const Jf=j(1.1,2,.6,10252352);Jf.position.set(1.3,1,-7.6),Pe.add(Jf);const jf=j(2.4,.03,1.8,12160378);jf.position.set(4.4,.03,-10.6),Pe.add(jf);const vl=j(.6,.14,.32,15984342);vl.position.set(.1,.58,-.72),vl.rotation.x=-.22,Pe.add(vl);const Qf=j(1.24,.1,.42,3104090);Qf.position.set(6.4,.62,-11.75),Pe.add(Qf);const t0=j(1.28,.12,2.12,8017203);t0.position.set(6.4,.09,-12.6),Pe.add(t0);const e0=j(.44,.5,.44,9069112);e0.position.set(7.6,.25,-11.9),Pe.add(e0);const n0=new _(new rt(.06,.08,.2,10),ft(12559484,{metalness:.3,roughness:.5}));n0.position.set(7.6,.6,-11.9),Pe.add(n0);const i0=new _(new rt(.13,.16,.18,14,1,!0),ft(16179900,{side:Ye,emissive:16764820,emissiveIntensity:.55}));i0.position.set(7.6,.8,-11.9),Pe.add(i0),[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]].forEach(([b,v])=>{const P=j(.045,.44,.045,5913894);P.position.set(2+b,.22,-12.9+v),Pe.add(P)});const s0=new _(new rt(.07,.09,.05,12),ft(3104090));s0.position.set(1.45,.8,-13.6),Pe.add(s0);const o0=new _(new rt(.018,.018,.42,8),ft(3104090));o0.position.set(1.45,1,-13.6),Pe.add(o0);const xl=new _(new $n(.12,.16,12,1,!0),ft(3104090,{side:Ye}));xl.position.set(1.45,1.2,-13.55),xl.rotation.x=.5,Pe.add(xl),[[9259580,.06],[3104090,.05],[13216124,.04]].forEach(([b,v],P)=>{const k=j(.24,.045,.17,b);k.position.set(2.35,.79+v+P*.045,-13.62),Pe.add(k)});const r0=new _(new rt(.045,.04,.11,10),ft(12601404));r0.position.set(2.62,.83,-13.45),Pe.add(r0);const wl=j(.22,.02,.28,15919314);wl.position.set(1.95,.79,-13.35),wl.rotation.y=.2,Pe.add(wl),[-1,1].forEach(b=>{const v=j(.52,1.9,.03,9069112);v.position.set(1.3+b*.28,1,-7.6+.31),Pe.add(v);const P=new _(new Xt(.035,8,6),ft(12163672,{metalness:.3,roughness:.5}));P.position.set(1.3+b*.06,1,-7.6+.35),Pe.add(P)});const a0=j(.22,.04,1.3,9069112);a0.position.set(.74,1.5,-10.4),Pe.add(a0);const c0=j(.22,.04,1.3,9069112);c0.position.set(.74,2.05,-10.4),Pe.add(c0),[9259580,3104090,13216124,5208646,7031342,11891279,4020843].forEach((b,v)=>{const P=.2+v%3*.05,k=j(.16,P,.055,b);k.position.set(.74,1.52+P/2,-10.95+v*.16),Pe.add(k)}),[4020843,9259580,13216124].forEach((b,v)=>{const P=j(.15,.18,.05,b);P.position.set(.74,2.07+.09,-10.2+v*.15),Pe.add(P)});const l0=j(.03,.82,.62,15919314);l0.position.set(.68,2.5,-8.9),Pe.add(l0);const d0=j(.02,.62,.44,12601404);d0.position.set(.7,2.5,-8.9),Pe.add(d0),[-1,1].forEach(b=>{const v=j(.34,1.9,.06,15919314);v.position.set(5.4+b*1.02,5.9,-13.72),Pe.add(v)});const h0=j(2.7,.05,.05,5913894);h0.position.set(5.4,6.88,-13.72),Pe.add(h0);const u0=new _(new rt(.2,.17,.26,12),ft(11896666,{roughness:.98}));u0.position.set(2.4,.13,-7.9),Pe.add(u0);const f0=new dn(16770752,9,8,2);f0.position.set(4.4,7.9,-10.5),i.add(f0);const p0=new _(new rt(.22,.28,.24,16,1,!0),ft(16179900,{side:Ye,emissive:16757575,emissiveIntensity:.3,roughness:.95}));p0.position.set(4.4,8.05,-10.5),i.add(p0);const m0=new _(new rt(.015,.015,.9,6),ft(3813416));m0.position.set(4.4,8.6,-10.5),i.add(m0);const g0=tm(7,7,"rgb(206,168,124)","#9c7a52",12);g0.repeat.set((Hn-Gt)/2.1,(ae-$t)/2.1);const yl=new _(new Y(Hn-Gt-.1,.04,ae-$t-.1),new le({map:g0,roughness:.8}));yl.position.set((Gt+Hn)/2,Be+.02,($t+ae)/2),yl.receiveShadow=!0,i.add(yl);const _0=(b,v,P,k)=>{const Z=j(b,.08,v,15259828);Z.position.set(P,Be+ls+.04,k),i.add(Z)};_0(.5,ae-$t,Gt+.08,($t+ae)/2),_0(Hn-Gt,.5,(Gt+Hn)/2,$t+.08),[[-5.6,-9],[-4.4,-9]].forEach(([b,v])=>{const P=j(.6,.08,.6,10252352);P.position.set(b,Be+.46,v),i.add(P);const k=j(.52,.06,.52,9259580);k.position.set(b,Be+.52,v),i.add(k);const Z=j(.6,.5,.07,10252352);Z.position.set(b,Be+.72,v-.3),i.add(Z),[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]].forEach(([vt,Jt])=>{const Kt=j(.05,.46,.05,5913894);Kt.position.set(b+vt,Be+.23,v+Jt),i.add(Kt)})});const v0=new _(new rt(.34,.34,.05,18),ft(10252352));v0.position.set(-5,Be+.56,-9.9),i.add(v0);const x0=new _(new rt(.05,.09,.55,10),ft(5913894));x0.position.set(-5,Be+.28,-9.9),i.add(x0);const w0=new _(new rt(.05,.04,.09,12),ft(15919314));w0.position.set(-4.9,Be+.63,-9.85),i.add(w0);const y0=new _(new rt(.3,.23,.44,14),ft(11891279));y0.position.set(-7,Be+.22,-13.2),i.add(y0);const M0=new _(new rt(.045,.06,.7,8),ft(7031342));M0.position.set(-7,Be+.78,-13.2),i.add(M0);for(let b=0;b<7;b++){const v=b*.9,P=j(.46,.05,.16,5208646);P.position.set(-7+Math.cos(v)*.2,Be+1.06+b%3*.12,-13.2+Math.sin(v)*.2),P.rotation.y=v,P.rotation.z=.35,i.add(P)}[[-7.55,-8.4],[-7.55,-11.2]].forEach(([b,v])=>{const P=new _(new rt(.15,.11,.24,12),ft(11891279));P.position.set(b,Be+ls+.12,v),i.add(P);const k=new _(new Xt(.18,10,8),ft(5208646));k.position.set(b,Be+ls+.34,v),i.add(k);for(let Z=0;Z<4;Z++){const vt=new _(new Xt(.045,6,5),ft(12601404));vt.position.set(b+Math.cos(Z*1.6)*.12,Be+ls+.4+Z%2*.06,v+Math.sin(Z*1.6)*.12),i.add(vt)}});const pa=(gt.x0+gt.x1)/2,Ri=J-.1,z1=(()=>{const b=document.createElement("canvas");b.width=128,b.height=256;const v=b.getContext("2d");v.fillStyle="#8d4a3c",v.fillRect(0,0,128,256);for(let k=0;k<256;k+=32)v.fillStyle="rgba(232,214,180,0.85)",v.fillRect(10,k+6,108,5),v.fillStyle="rgba(46,74,72,0.8)",v.fillRect(10,k+17,108,4);v.strokeStyle="rgba(240,226,196,0.9)",v.lineWidth=5,v.strokeRect(6,6,116,244);const P=new rn(b);return P.colorSpace=ve,P})(),S0=new _(new Y(1.6,.05,3.4),new le({map:z1,roughness:.96}));S0.position.set(pa,.245,Ri-1.9),i.add(S0);const ds=-L+.42,Ci=Ri-3.3,b0=j(.4,.07,1.7,8215096);b0.position.set(ds,.86,Ci),i.add(b0),[[-1,-.75],[-1,.75],[1,-.75],[1,.75]].forEach(([b,v])=>{const P=j(.07,.83,.07,5913894);P.position.set(ds+b*.14,.415,Ci+v),i.add(P)});const E0=j(.34,.05,1.5,8215096);E0.position.set(ds,.3,Ci),i.add(E0);const T0=new _(new rt(.19,.16,.24,12),ft(11896666,{roughness:.98}));T0.position.set(ds,.45,Ci-.45),i.add(T0);const A0=new _(new Xt(.17,14,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),ft(10465448,{roughness:.4}));A0.position.set(ds,.97,Ci+.5),i.add(A0);const R0=new _(new rt(.08,.11,.3,12),ft(12559484,{metalness:.3,roughness:.5}));R0.position.set(ds,1.05,Ci-.3),i.add(R0);const C0=new _(new rt(.17,.21,.24,14,1,!0),ft(15918278,{side:Ye,emissive:16767392,emissiveIntensity:.25}));C0.position.set(ds,1.32,Ci-.3),i.add(C0);const P0=e(ds,Ci);t(P0.x,P0.z,.5,1.8);const I0=j(.04,1.1,.72,14149354,{metalness:.88,roughness:.1});I0.position.set(-L+.2,1.85,Ci),i.add(I0);const L0=j(.05,1.22,.84,11569982,{metalness:.4,roughness:.5});L0.position.set(-L+.18,1.85,Ci),i.add(L0);const ma=gt.x1+1,D0=j(1.2,.09,.4,10252352);D0.position.set(ma,.44,Ri-.28),i.add(D0),[[-.5,-1],[.5,-1],[-.5,1],[.5,1]].forEach(([b,v])=>{const P=j(.07,.42,.07,5913894);P.position.set(ma+b,.21,Ri-.28+v*.13),i.add(P)}),[[-.22,7031342],[.16,7031342]].forEach(([b,v])=>{const P=j(.12,.03,.3,v);P.position.set(ma+b,.24,Ri-.3),i.add(P)});const U0=e(ma,Ri-.28);t(U0.x,U0.z,1.3,.5);const Er=-L+.6,Tr=Ri-.7,N0=new _(new rt(.055,.065,1.78,10),ft(4862240));N0.position.set(Er,.89,Tr),i.add(N0);const F0=new _(new rt(.22,.24,.05,14),ft(4862240));F0.position.set(Er,.03,Tr),i.add(F0);for(let b=0;b<4;b++){const v=b/4*Math.PI*2,P=j(.07,.07,.3,4862240);P.position.set(Er+Math.cos(v)*.13,1.62,Tr+Math.sin(v)*.13),P.rotation.y=-v,i.add(P)}const O0=j(.16,.72,.05,9259580);O0.position.set(Er+.24,1.28,Tr+.04),i.add(O0);const B0=e(Er,Tr);t(B0.x,B0.z,.5,.5);const z0=new dn(16766882,16,9,2);z0.position.set(pa,H-.7,Ri-1.7),i.add(z0);const k0=new _(new rt(.014,.014,.55,6),ft(3813416));k0.position.set(pa,H-.28,Ri-1.7),i.add(k0);const H0=new _(new rt(.13,.2,.2,14,1,!0),ft(15918278,{side:Ye,emissive:16767392,emissiveIntensity:.5}));H0.position.set(pa,H-.62,Ri-1.7),i.add(H0),i.updateMatrixWorld(!0);const k1=new We().copy(i.matrixWorld).invert(),Ar=new Map,V0=[];i.traverse(b=>{if(!b.isMesh||!b.geometry||b.userData.keepMesh)return;const v=b.material;if(!v||Array.isArray(v)||v.map||v.transparent||v.uniforms||!b.geometry.getAttribute("uv")||!b.geometry.getAttribute("normal"))return;Ar.has(v.uuid)||Ar.set(v.uuid,{mat:v,geos:[],meshes:[]});const P=b.geometry.clone();P.applyMatrix4(new We().multiplyMatrices(k1,b.matrixWorld)),Ar.get(v.uuid).geos.push(P),Ar.get(v.uuid).meshes.push(b)});let G0=0;return Ar.forEach(({mat:b,geos:v,meshes:P})=>{if(v.length<2){v.forEach(vt=>vt.dispose());return}const k=_c(v,!1);if(v.forEach(vt=>vt.dispose()),!k)return;const Z=new _(k,b);Z.castShadow=!0,Z.receiveShadow=!0,i.add(Z),G0+=P.length,P.forEach(vt=>V0.push(vt))}),V0.forEach(b=>{b.parent&&b.parent.remove(b)}),i.userData.mergedFrom=G0,{fan:bi,roomLight:Zc}}const Kn=new Map,im='Tajawal, "Noto Kufi Arabic", "Geeza Pro", "Segoe UI", system-ui, sans-serif';function ra(i,t){const e=new rn(i);return e.colorSpace=ve,e.anisotropy=4,t&&(e.wrapS=e.wrapT=$e,e.repeat.set(t[0],t[1])),e}function u1(i,t={}){const{w:e=512,h:n=160,bg:s="#FFF6E2",fg:o="#2B1B3A",border:r="#E2B25F"}=t,a=`s|${i}|${e}|${n}|${s}|${o}|${r}`;if(Kn.has(a))return Kn.get(a);const c=document.createElement("canvas");c.width=e,c.height=n;const l=c.getContext("2d");l.fillStyle=s,l.fillRect(0,0,e,n);const d=Math.max(6,n*.055);l.strokeStyle=r,l.lineWidth=d,l.strokeRect(d/2,d/2,e-d,n-d),l.fillStyle=o,l.textAlign="center",l.textBaseline="middle",l.direction="rtl";let h=Math.floor(n*.52);for(l.font=`700 ${h}px ${im}`;l.measureText(i).width>e*.86&&h>14;)h-=2,l.font=`700 ${h}px ${im}`;l.fillText(i,e/2,n/2+n*.04);const u=ra(c);return Kn.set(a,u),u}function cM(){const i="sand";if(Kn.has(i))return Kn.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#E7D2A8",e.fillRect(0,0,128,128);for(let s=0;s<900;s++){const o=Math.random()*128,r=Math.random()*128;e.fillStyle=Math.random()>.5?"rgba(196,166,116,0.35)":"rgba(255,246,226,0.35)",e.fillRect(o,r,2,2)}const n=ra(t,[40,40]);return Kn.set(i,n),n}function sm(){const i="stone";if(Kn.has(i))return Kn.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#D8C6A4",e.fillRect(0,0,128,128),e.strokeStyle="rgba(150,126,94,0.5)",e.lineWidth=2;for(let s=0;s<=128;s+=32){e.beginPath(),e.moveTo(0,s),e.lineTo(128,s),e.stroke();const o=s/32%2?32:0;for(let r=o;r<=128;r+=64)e.beginPath(),e.moveTo(r,s),e.lineTo(r,s+32),e.stroke()}const n=ra(t,[1,1]);return n.wrapS=n.wrapT=$e,Kn.set(i,n),n}function om(i="plain"){const t=`sidewin-${i}`;if(Kn.has(t))return Kn.get(t);const e=128,n=192,s=document.createElement("canvas");s.width=e,s.height=n;const o=s.getContext("2d");o.fillStyle="#E3CFAC",o.fillRect(0,0,e,n);const r=26,a=18,c=76,l=132;o.fillStyle="#8d7654",o.fillRect(r-5,a-5,c+10,l+10);const d=o.createLinearGradient(0,a,0,a+l);if(d.addColorStop(0,"#6f6194"),d.addColorStop(.45,"#8a7a9c"),d.addColorStop(1,"#b9906f"),o.fillStyle=d,o.fillRect(r,a,c,l),o.save(),o.globalAlpha=.18,o.fillStyle="#ffffff",o.beginPath(),o.moveTo(r,a+l*.55),o.lineTo(r+c,a+l*.12),o.lineTo(r+c,a+l*.3),o.lineTo(r,a+l*.78),o.closePath(),o.fill(),o.restore(),o.strokeStyle="#8a6b4a",o.lineWidth=6,o.strokeRect(r,a,c,l),o.lineWidth=4,o.beginPath(),o.moveTo(r+c/2,a),o.lineTo(r+c/2,a+l),o.moveTo(r,a+l*.42),o.lineTo(r+c,a+l*.42),o.stroke(),i==="shutters")for(const u of[4,e-22]){o.fillStyle="#6b4630",o.fillRect(u,a-2,18,l+4),o.fillStyle="#57381f";for(let f=0;f<9;f+=1)o.fillRect(u+3,a+6+f*(l/9),12,4)}else if(i==="mashrabiya"){o.save(),o.beginPath(),o.rect(r,a+l*.42,c,l*.58),o.clip(),o.strokeStyle="#4a2f1f",o.lineWidth=3;for(let u=-6;u<12;u+=1)o.beginPath(),o.moveTo(r+u*12,a+l*.42),o.lineTo(r+u*12+60,a+l),o.stroke(),o.beginPath(),o.moveTo(r+u*12,a+l),o.lineTo(r+u*12+60,a+l*.42),o.stroke();o.restore()}o.save(),o.globalAlpha=.22,o.fillStyle="#6b5540";for(let u=0;u<7;u+=1){const f=r+4+u*11,g=12+u*7%20;o.fillRect(f,a+l+6,3+u%3,g)}o.restore(),o.save(),o.globalAlpha=.35,o.fillStyle="#4a3524",o.fillRect(r-6,a+l+2,c+12,5),o.restore();const h=ra(s);return Kn.set(t,h),h}function ld(){const i="plaster";if(Kn.has(i))return Kn.get(i);const t=512,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#dcc49a"),s.addColorStop(.5,"#d3b98d"),s.addColorStop(1,"#c9ad82"),n.fillStyle=s,n.fillRect(0,0,t,t);for(let r=0;r<90;r+=1){const a=Math.random()*t,c=Math.random()*t,l=24+Math.random()*90,d=Math.random()>.5,h=n.createRadialGradient(a,c,0,a,c,l);h.addColorStop(0,d?"rgba(238,222,190,0.30)":"rgba(160,132,96,0.24)"),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.beginPath(),n.arc(a,c,l,0,Math.PI*2),n.fill()}for(let r=0;r<26;r+=1){const a=Math.random()*t,c=3+Math.random()*14,l=40+Math.random()*200,d=Math.random()*(t-l),h=n.createLinearGradient(0,d,0,d+l);h.addColorStop(0,"rgba(120,95,66,0.20)"),h.addColorStop(1,"rgba(120,95,66,0)"),n.fillStyle=h,n.fillRect(a,d,c,l)}for(let r=0;r<6;r+=1){const a=Math.random()*(t-120),c=Math.random()*(t-90),l=40+Math.random()*90,d=30+Math.random()*70;n.fillStyle=Math.random()>.5?"rgba(226,206,172,0.55)":"rgba(188,160,120,0.45)",n.fillRect(a,c,l,d),n.strokeStyle="rgba(150,124,88,0.35)",n.lineWidth=1.5,n.strokeRect(a,c,l,d)}const o=ra(e,[1,1]);return o.wrapS=o.wrapT=$e,Kn.set(i,o),o}const lM={cinema:12823696,gem:13809039,pyramids:13349007,mosque:13217677,uni:13086094,dorm:13480077,ashrafco:13612440,villa:12560265,cafe:12888459,mall:12099713,rest:12822664,zoo:13020558,station:12953741,bday:14268049,tower:13086349,wed:13218192,flat:12493700,train:13809302,airport:12298643},dM={airport:13693439,ashrafco:16777215,bday:16777215,cafe:16777215,cinema:15204351,dorm:16777215,flat:14285311,gem:16777215,mall:12174002,mosque:16777215,rest:15728639,tower:16121855,train:16777215,uni:15925247,villa:15859711},rm=1,sc=.15,no=.22,Xa=.8/(1-sc-no),to=3.8,am=3.1,cm=3,lm={cinema:"stone3",gem:"stone3",uni:"stone3",train:"stone3",tower:"stone3",ashrafco:"stone3",dorm:"apart70",flat:"apart70",station:"apart70",rest:"apart70",cafe:"plaster3",mosque:"plaster3",villa:"plaster3",bday:"plaster3",mall:"modern3",airport:"modern3",nile:"nileside"},hM={cinema:"roof_cairo",gem:"roof_cairo",mosque:"roof_cairo",uni:"roof_cairo",dorm:"roof_cairo",ashrafco:"roof_cairo",villa:"roof_cairo",cafe:"roof_cairo",rest:"roof_cairo",bday:"roof_cairo",tower:"roof_cairo",wed:"roof_cairo",flat:"roof_cairo",train:"roof_cairo",mall:"roof_modern",airport:"roof_modern",park:"roof_cairo",nile:"roof_cairo",party:"roof_cairo"},dm=.46,uM=.86,fM=new Fs;let oc=0,Rh;const pM=new Promise(i=>{Rh=i});function Hr(i,t){oc+=1;const e=fM.load(i,()=>{oc-=1,t&&t(e),oc===0&&Rh()});return e.colorSpace=ve,e.anisotropy=4,e}const dd=new Map;function Ue(i,t={}){const e=i+JSON.stringify(t);return dd.has(e)||dd.set(e,new le({color:i,roughness:.9,metalness:0,...t})),dd.get(e)}function oe(i,t,e,n,s){return new _(new Y(i,t,e),Ue(n,s))}const ai={sand:15390382,wall:14996402,ink:2825018,gold:14856799,cream:16774882,rose:14048384},hm={cinema:{w:16,d:14,h:9,color:14267266,kind:"cinema"},gem:{w:26,d:20,h:14,color:15128248,kind:"museum"},pyramids:{w:38,d:28,h:0,color:ai.sand,kind:"pyramids",open:!0},mosque:{w:16,d:16,h:9,color:15392708,kind:"mosque"},uni:{w:20,d:14,h:10,color:14732200,kind:"arches"},dorm:{w:14,d:12,h:18,color:14272166,kind:"tower"},ashrafco:{w:14,d:12,h:7,color:13220774,kind:"warehouse"},villa:{w:24,d:15,h:9.5,color:15786696,kind:"villa",slot:24,setback:12.5},cafe:{w:12,d:10,h:6,color:14264698,kind:"cafe"},park:{w:34,d:16,h:6.1,kind:"fair",band:1.6},mall:{w:18,d:14,h:12,color:15128252,kind:"mall"},nile:{w:34,d:16,h:6.1,kind:"nile",band:1.6},party:{w:26,d:16,h:7.5,kind:"party",band:1.6},rest:{w:14,d:12,h:7,color:14465172,kind:"generic"},zoo:{w:24,d:18,h:5,color:14075556,kind:"zoo",open:!0},station:{w:16,d:14,h:6,color:13616820,kind:"gas",open:!0},bday:{w:13,d:11,h:7,color:15257012,kind:"generic"},tower:{w:12,d:12,h:40,color:14734006,kind:"cairoTower"},wed:{w:20,d:16,h:5,color:15128248,kind:"garden",open:!0},flat:{w:13,d:11,h:14,color:14207148,kind:"tower"},train:{w:24,d:16,h:11,color:14865334,kind:"hall"},airport:{w:28,d:18,h:11,color:14602944,kind:"hall"}};function um(i,t=6,e=1.5,n={}){const s=u1(i,n);return new _(new Ee(t,e),new Ne({map:s,toneMapped:!1}))}function mM(i=5){const t=new jt,e=new _(new rt(.16,.26,i,6),Ue(10122576));e.position.y=i/2,t.add(e);const n=Ue(6261317,{side:Ye});for(let s=0;s<6;s++){const o=new _(new $n(.42,2.6,4),n);o.position.y=i-.2,o.rotation.z=Math.PI*.42,o.rotation.y=s/6*Math.PI*2,o.position.x=Math.cos(s/6*Math.PI*2)*.9,o.position.z=Math.sin(s/6*Math.PI*2)*.9,o.rotation.x=0,t.add(o)}return t}function gM(){const i=new jt,t=Ue(3354682),e=new _(new rt(.16,.22,.34,10),t);e.position.y=.17,i.add(e);const n=new _(new rt(.05,.075,2.45,10),t);n.position.y=1.52,i.add(n);const s=new _(new rt(.105,.105,.1,10),t);s.position.y=2.7,i.add(s);const o=new _(new rt(.075,.105,.2,6),new le({color:8011538,emissive:16751932,emissiveIntensity:1.15,roughness:.45,metalness:0})),r=new _(new Fi(1.5,18),new Ne({color:16757854,transparent:!0,opacity:.1,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.02,o.position.y=2.86,i.add(o);const a=new _(new $n(.13,.12,6),t);a.position.y=3.01,i.add(a);const c=new _(new Xt(.035,8,6),t);return c.position.y=3.1,i.add(c),i.add(r),i}function _M(i){const t=[],e=[],n=(R,ut,et,ot,ht)=>e.push({minX:R,maxX:ut,minZ:et,maxZ:ot,ceilY:ht}),s=[],o=new Map,r=[],a=new _(new Ee(900,900),new le({color:ai.sand,map:cM(),roughness:1}));a.rotation.x=-Math.PI/2,a.name="ground",a.receiveShadow=!0,i.add(a);const c=(R,ut,et,ot)=>{t.push({minX:R-et/2,maxX:R+et/2,minZ:ut-ot/2,maxZ:ut+ot/2})},l=5.2,d=3,h=2.4,u={w:14,d:12,h:8,color:ai.wall,kind:"generic"},f=(R,ut)=>ut.slot||(ut.h>0&&R.facade?Math.min(ut.h,to)*Xa:ut.w),g=[],w=[],p=[];Ls.forEach((R,ut)=>{const et=hm[R.id]||u,ot={pl:R,cf:et,w:f(R,et)};et.h>0?(ut%2===0?g:w).push(ot):p.push(ot)});const m=new Map,y=[];let M=0,T=0;function U(R,ut){let ot=-(R.reduce((ht,bt)=>ht+bt.w,0)+h*Math.max(0,R.length-1))/2;M=Math.min(M,ot);for(const ht of R){const bt=ot+ht.w/2,Pt=ut===0?-1:1;m.set(ht.pl.id,{x:bt,z:Pt*(l+d+(ht.cf.setback||0)+ht.cf.d/2),facing:ut}),ot+=ht.w+h,T=Math.max(T,ot)}}U(g,Math.PI),U(w,0),p.forEach((R,ut)=>{const et=ut%2===0?1:-1;m.set(R.pl.id,{x:-70+ut*42,z:et*(l+d+R.cf.d/2+46),facing:et>0?Math.PI:0})});for(const R of Ls){const ut=hm[R.id]||u,et=m.get(R.id)||{x:R.x*rm,z:R.z*rm,facing:0},ot=et.x,ht=et.z,bt=et.facing,Pt=Math.cos(bt),C=Math.sin(bt),S=(Q,Mt)=>({x:ot+Q*Pt+Mt*C,z:ht-Q*C+Mt*Pt}),O=new jt;if(O.position.set(ot,.12,ht),O.rotation.y=bt,i.add(O),R.id==="villa"){aM({group:O,addCollider:c,toWorld:S,addInterior:n}),y.push({x:ot,side:Math.sign(ht)||1,gap:17.5}),y.push({x:ot,side:-(Math.sign(ht)||1),gap:6.5});const Q=S(0,22.5);o.set(R.id,{place:R,center:{x:ot,z:ht},entrance:{x:Q.x,z:Q.z},group:O});continue}const ct=ut.w+6,wt=ut.d+6,dt=sm().clone();dt.needsUpdate=!0,dt.wrapS=dt.wrapT=$e,dt.repeat.set(ct/2,wt/4);const Ht=new _(new Y(ct,.12,wt),new le({color:13349778,map:dt,roughness:1}));Ht.position.set(ot,.06,ht),i.add(Ht),s.push({minX:ot-ct/2,maxX:ot+ct/2,minZ:ht-wt/2,maxZ:ht+wt/2,h:.12});const Dt=new _(new Y(ct+.4,.18,wt+.4),Ue(12889734));Dt.position.set(ot,.09,ht),Dt.renderOrder=-1,i.add(Dt);const lt=ut.d,pe=R.facade?lm[R.id]:null,Et=pe?am*cm:0,pt=pe?Math.max(1,Math.min(3,Math.round((ut.h-to)/Et))):0,at=pe?to+pt*Et+.5:ut.h;at>0&&y.push({x:ot,side:Math.sign(ht)||1});const St=at>0&&R.facade?Hr("/emy-world-3d/"+R.facade):null,yt=pe?Hr("/emy-world-3d/art/storeys/g_"+R.id+".webp"):null,qt=R.facade?hM[R.id]:null,zt=qt?Hr("/emy-world-3d/art/storeys/"+qt+".webp"):null,ue=to*(ut.band||1),W=St?Math.min(at,ue):0,At=W*Xa,$=ut.slot||(St?At:ut.w);if(St&&(St.wrapS=St.wrapT=Tn,St.repeat.set(1,1-sc-no),St.offset.set(0,no)),at>0){if(St){const Q=ld().clone();Q.needsUpdate=!0,Q.wrapS=Q.wrapT=$e,Q.repeat.set(Math.max(1,lt/9),Math.max(1,at/9));const Mt=lM[R.id]||15786178,Gt=[0,.16,.3,.09,.22][R.id.length%5],re=new de(Mt).lerp(new de(8019778),Gt).getHex(),$t=re,ae=new le({color:re,map:Q,roughness:.95}),tn=Ue(10125148),Ze=new _(new Y($,at,lt),[ae,ae,tn,ae,ae,ae]);Ze.position.y=at/2,Ze.castShadow=!0,Ze.receiveShadow=!0,O.add(Ze);const Cn=new _(new Ee(At,W),new Ne({map:St,toneMapped:!1}));Cn.position.set(0,W/2,lt/2+.01),O.add(Cn),[-1,1].forEach(Te=>{for(let Ae=.7;Ae<at-.3;Ae+=1.3){const Le=oe(.28,1.05,.3,14271131);Le.position.set(Te*($/2-.04),Ae,lt/2-.15),O.add(Le)}});const ze=oe($+.2,.8,lt+.2,new de(re).multiplyScalar(.82).getHex());ze.position.y=.4,O.add(ze),[-1,1].forEach(Te=>{const Ae=oe(.32,.3,lt+.34,$t);Ae.position.set(Te*($/2+.05),at-.15,0),O.add(Ae)});const en=at>12?5:4,yn=Math.max(2,Math.round(lt/2.7)),ii=14996142,Fe=[7307116,9068354,6254458,10123854];if([-1,1].forEach(Te=>{for(let Re=0;Re<en;Re++){const A=2.4+Re*((at-3.4)/Math.max(1,en-1));for(let L=0;L<yn;L++){const X=-lt/2+lt/(yn+1)*(L+1),J=(Re*3+L)%5,H=oe(.12,1.66,1.26,ii);H.position.set(Te*($/2+.06),A,X),O.add(H);const mt=new le({map:om(J===0?"shutters":J===1?"mashrabiya":"plain"),color:10132118,roughness:.45,metalness:.1}),Ft=new _(new Y(.08,1.4,1),mt);Ft.position.set(Te*($/2+.035),A,X),O.add(Ft);const Wt=oe(.34,.12,1.42,14206108);if(Wt.position.set(Te*($/2+.1),A-.9,X),O.add(Wt),J===2||J===3){const Yt=Fe[(Re+L)%Fe.length];[-1,1].forEach(se=>{const he=oe(.07,1.4,.44,Yt);he.position.set(Te*($/2+.1),A,X+se*.42),O.add(he)})}if(J===4){const Yt=oe(.4,.42,.66,14078922);Yt.position.set(Te*($/2+.26),A-.58,X),O.add(Yt);const se=oe(.03,.34,.58,9407620);se.position.set(Te*($/2+.47),A-.58,X),O.add(se)}}}const Ae=new _(new rt(.07,.07,at,6),Ue(9274488));Ae.position.set(Te*($/2+.1),at/2,lt/2-.3),O.add(Ae);const Le=oe(.02,2.2+at%1.7,1.5,7034176,{transparent:!0,opacity:.1});Le.position.set(Te*($/2+.02),1.2,-lt/2+1.6),O.add(Le)}),yt){const Te=Et*.8,Ae=Math.min(1,At/Te);for(let Le=0;Le<pt;Le++){const Re=Le===0?yt:yt.clone();Re.needsUpdate=!0,Re.wrapS=Re.wrapT=Tn;const A=Le%2===1;Re.repeat.set(A?-Ae:Ae,1),Re.offset.set(A?(1+Ae)/2:(1-Ae)/2,0);const L=new _(new Ee(At,Et),new Ne({map:Re,toneMapped:!1}));L.position.set(0,W+Et*(Le+.5),lt/2+.012+Le*.002),O.add(L)}}if(!yt&&at>W+1.4){const Te=Math.max(2,Math.round($/2.2));for(let Ae=W+1.5;Ae+1.2<at;Ae+=3)for(let Le=0;Le<Te;Le++){const Re=-$/2+$/(Te+1)*(Le+1),A=(Math.round(Ae)+Le)%3===1?"shutters":"plain",L=om(A),X=new le({map:L,roughness:.55,metalness:.05}),J=new _(new Y(1.15,1.55,.1),X);J.position.set(Re,Ae,lt/2+.05),O.add(J);const H=oe(1.35,.12,.3,15258798);H.position.set(Re,Ae-.84,lt/2+.09),O.add(H)}}if(zt){zt.wrapS=zt.wrapT=Tn;const Te=uM-dm;zt.repeat.set(1,Te),zt.offset.set(0,dm);const Ae=1.5/Te,Le=At/Ae,Re=new _(new Ee(At,Le),new le({map:zt,color:dM[R.id]||16777215,roughness:1,metalness:0}));Re.position.set(0,at-.1+Le/2,lt/2+.02),O.add(Re)}const _n=oe($-.24,.25,lt-.24,9137997);_n.position.y=at+.45,O.add(_n);const Ie=oe(At+1.2,.3,1.6,14469540);Ie.position.set(0,.15,lt/2+.7),O.add(Ie);const Ln=oe(At+1.2,.06,1.65,9270096);Ln.position.set(0,.03,lt/2+.7),O.add(Ln)}else{const Q=ld().clone();Q.needsUpdate=!0,Q.wrapS=Q.wrapT=$e,Q.repeat.set(Math.max(1,$/9),Math.max(1,at/9));const Mt=new le({color:ut.color,map:Q,roughness:.95}),Gt=new _(new Y($,at,lt),Mt);Gt.position.y=at/2,Gt.castShadow=!0,Gt.receiveShadow=!0,O.add(Gt);const re=oe($+.6,.5,lt+.6,15984328);re.position.y=at+.2,O.add(re);const $t=[...R.id].reduce((ae,tn)=>ae+tn.charCodeAt(0),7);nM(O,{w:$,h:at,d:lt,kind:ut.kind,seed:$t,mat:Ue})}c(ot,ht,$,lt)}if(at===0&&R.facade){const Q=to,Mt=5,Gt=to*Xa,re=Hr("/emy-world-3d/"+R.facade);re.wrapS=re.wrapT=Tn,re.repeat.set(.94,1-sc-no),re.offset.set(.03,no);const $t=ht>0?Math.PI:0,ae=new jt;ae.position.set(ot,.12,ht-Math.sign(ht)*(lt/2+3.2)),ae.rotation.y=$t,i.add(ae);const tn=ld().clone();tn.needsUpdate=!0,tn.wrapS=tn.wrapT=$e,tn.repeat.set(Math.max(1,Mt/9),Math.max(1,Q/9));const Ze=new le({color:15786178,map:tn,roughness:.95}),Cn=Ue(10125148),ze=new _(new Y(Gt,Q,Mt),[Ze,Ze,Cn,Ze,Ze,Ze]);ze.position.y=Q/2,ze.castShadow=!0,ze.receiveShadow=!0,ae.add(ze);const en=new _(new Ee(Gt*1.16,Q*1.16),new Ne({map:re,toneMapped:!1}));en.position.set(0,Q/2,Mt/2+.01),ae.add(en),[-1,1].forEach(Le=>{for(let Re=.7;Re<Q-.3;Re+=1.3){const A=oe(.26,1.05,.28,14271131);A.position.set(Le*(Gt/2-.04),Re,Mt/2-.14),ae.add(A)}});const yn=oe(Gt+.1,.16,Mt+.1,14271648);yn.position.y=Q+.08,ae.add(yn);const ii=oe(Gt+.06,.18,Mt+.06,9137997);ii.position.y=Q+.25,ae.add(ii);const Fe=oe(Gt+.5,.16,1,14469540);Fe.position.set(0,.08,Mt/2+.5),ae.add(Fe);const _n=1.15,Ie=2.15,Ln=14205856,Te=oe(_n,Ie,.26,2365970);Te.position.set(0,Ie/2,Mt/2+.02),ae.add(Te),[-1,1].forEach(Le=>{const Re=oe(.14,Ie+.12,.34,Ln);Re.position.set(Le*(_n/2+.07),(Ie+.12)/2,Mt/2+.05),ae.add(Re)});const Ae=oe(_n+.42,.2,.38,Ln);Ae.position.set(0,Ie+.22,Mt/2+.05),ae.add(Ae),c(ae.position.x,ae.position.z,Gt,Mt)}if(!St){const Q=Math.min($*.2,2.6),Mt=um(R.name,Q,Q*.26);Mt.position.set(0,at>0?Math.min(at*.62,at-1.6):2.2,lt/2+.22),O.add(Mt);const Gt=oe(Q+.3,Q*.26+.3,.12,ai.ink);Gt.position.set(0,Mt.position.y,lt/2+.06),O.add(Gt),at===0&&[-1,1].forEach(re=>{const $t=oe(.1,Mt.position.y,.1,9071172);$t.position.set(re*(Q/2-.08),Mt.position.y/2,lt/2+.2),O.add($t)})}if(!St||ut.kind==="villa")switch(ut.kind){case"cinema":{const Q=oe($*.8,2.2,1.2,ai.ink);Q.position.set(0,3.4,lt/2+.7),O.add(Q);const Mt=um(R.name,Math.min($*.34,4.4),1.1,{bg:"#2B1B3A",fg:"#E2B25F",border:"#E2B25F"});Mt.position.set(0,3.4,lt/2+1.32),O.add(Mt);for(let re=0;re<4;re++){const $t=oe($*.16,.12,1.6,re%2?ai.cream:ai.rose);$t.position.set(-$*.28+re*$*.19,2.1,lt/2+1),O.add($t)}const Gt=oe(3.4,2.4,.2,3811908);Gt.position.set(0,1.2,lt/2+.08),O.add(Gt);break}case"museum":{for(let Q=0;Q<4;Q++){const Mt=oe($*.9-Q*1.6,.3,1.4,15786950);Mt.position.set(0,.15+Q*.3,lt/2+1.6-Q*1.2),O.add(Mt)}for(let Q=0;Q<6;Q++){const Mt=new _(new rt(.45,.5,at*.8,10),Ue(15918794));Mt.position.set(-$*.36+Q*($*.72)/5,at*.4,lt/2+.9),O.add(Mt)}break}case"pyramids":{[[15,22],[11,16],[7,11]].forEach(([Mt,Gt],re)=>{const $t=new _(new $n(Mt,Gt,4),Ue(14469020));$t.rotation.y=Math.PI/4,$t.position.set(-12+re*13,Gt/2,-4+re*3),O.add($t)});break}case"mosque":{const Q=new _(new Xt(4.4,16,10,0,Math.PI*2,0,Math.PI/2),Ue(15326400));Q.position.set(0,at,0),O.add(Q);const Mt=new _(new $n(.25,1.6,8),Ue(ai.gold));Mt.position.set(0,at+4.7,0),O.add(Mt),[-1,1].forEach(Gt=>{const re=new _(new rt(.55,.75,16,8),Ue(15524036));re.position.set(Gt*($/2+1.2),8,lt/2-1),O.add(re);const $t=new _(new $n(.8,1.8,8),Ue(ai.gold));$t.position.set(Gt*($/2+1.2),16.8,lt/2-1),O.add($t)});break}case"arches":{for(let Q=0;Q<5;Q++){const Mt=oe(1,at*.7,1,15918794);Mt.position.set(-$*.36+Q*($*.72)/4,at*.35,lt/2+1),O.add(Mt)}break}case"cairoTower":{const Q=new _(new rt(2.2,3.2,40,12),Ue(15129021));Q.position.y=20,O.add(Q);const Mt=new _(new rt(4.4,3.4,3.2,12),Ue(15787208));Mt.position.y=33,O.add(Mt);const Gt=new _(new rt(.6,1.2,8,8),Ue(ai.gold));Gt.position.y=39,O.add(Gt);break}case"warehouse":{for(let Q=0;Q<3;Q++){const Mt=new _(new rt(.55,.55,1.2,10),Ue([14048384,7317718,16767370][Q]));Mt.position.set(-3+Q*2.2,.6,lt/2+2.2),O.add(Mt)}break}case"villa":{const Q=ut.setback||0,Mt=lt/2+Q,Gt=14207400,re=15260864,$t=1.15,ae=oe($-.8,.12,Q-.6,Gt);ae.position.set(0,.06,lt/2+Q/2),O.add(ae);const tn=oe(3.2,.14,Q-.4,re);tn.position.set(0,.08,lt/2+Q/2),O.add(tn);const Ze=2.4,Cn=($-2*Ze)/2;[-1,1].forEach(Fe=>{const _n=oe(Cn,$t,.45,re);_n.position.set(Fe*(Ze+Cn/2),$t/2,Mt-.3),O.add(_n);const Ie=oe(Cn+.16,.14,.62,14470575);Ie.position.set(Fe*(Ze+Cn/2),$t+.07,Mt-.3),O.add(Ie);const Ln=S(Fe*(Ze+Cn/2),Mt-.3);c(Ln.x,Ln.z,Cn,.5);const Te=oe(.9,2.7,.9,re);Te.position.set(Fe*Ze,1.35,Mt-.3),O.add(Te);const Ae=oe(1.1,.16,1.1,14470575);Ae.position.set(Fe*Ze,2.76,Mt-.3),O.add(Ae);const Le=new _(new Xt(.22,10,8),Ue(15128762));Le.position.set(Fe*Ze,3,Mt-.3),O.add(Le);const Re=S(Fe*Ze,Mt-.3);c(Re.x,Re.z,1,1);const A=new jt;A.position.set(Fe*Ze,0,Mt-.35),A.rotation.y=Fe*1.15;for(let H=0;H<5;H++){const mt=oe(.05,2.1,.05,2828848);mt.position.set(Fe*(.25+H*.32),1.1,0),A.add(mt)}[.25,2.05].forEach(H=>{const mt=oe(1.7,.06,.05,2828848);mt.position.set(Fe*1.05,H,0),A.add(mt)}),O.add(A);const L=oe(.45,1.7,Q,re);L.position.set(Fe*($/2-.25),.85,lt/2+Q/2),O.add(L);const X=oe(.6,.14,Q,14470575);X.position.set(Fe*($/2-.25),1.75,lt/2+Q/2),O.add(X);const J=S(Fe*($/2-.25),lt/2+Q/2);c(J.x,J.z,.55,Q)});const ze=new jt;ze.position.set(6.6,0,lt/2+Q*.55);const en=oe(6.2,.1,4,6271186,{roughness:.15,metalness:.15});en.position.y=.05,ze.add(en),[[0,2.2,6.6,.4],[0,-2.2,6.6,.4],[3.3,0,.4,4.4],[-3.3,0,.4,4.4]].forEach(([Fe,_n,Ie,Ln])=>{const Te=oe(Ie,.34,Ln,14997434);Te.position.set(Fe,.17,_n),ze.add(Te)}),O.add(ze);const yn=S(6.6,lt/2+Q*.55);c(yn.x,yn.z,6.8,4.6),[[-6.6,.45],[6.4,.85],[-7.6,.85]].forEach(([Fe,_n])=>{const Ie=S(Fe,lt/2+Q*_n);ee(Ie.x,Ie.z,5)});const ii=new _(new Xt(.18,10,8),Ue(16769968,{emissive:16757575,emissiveIntensity:1.2}));ii.position.set(2.6,2.9,lt/2+.3),O.add(ii);break}case"cafe":{const Q=oe($*.9,.2,2.4,ai.rose);Q.position.set(0,3.2,lt/2+1.1),O.add(Q);for(let Mt=0;Mt<3;Mt++){const Gt=new _(new rt(.55,.55,.1,12),Ue(16182488));Gt.position.set(-3.2+Mt*3.2,.85,lt/2+2.6),O.add(Gt);const re=new _(new rt(.08,.08,.85,6),Ue(7034176));re.position.set(-3.2+Mt*3.2,.42,lt/2+2.6),O.add(re)}break}case"fair":break;case"nile":break;case"stage":break;case"zoo":{const Q=Ue(13482904);[[0,-9,24,.4],[0,9,24,.4],[-12,0,.4,18],[12,0,.4,18]].forEach(([Mt,Gt,re,$t])=>{const ae=new _(new Y(re||.4,1.2,$t||.4),Q);ae.position.set(Mt,.6,Gt),O.add(ae)});break}case"gas":{const Q=oe(12,.5,8,15918794);Q.position.set(0,4.6,0),O.add(Q),[-3,3].forEach(Mt=>{const Gt=oe(.9,1.8,.6,14048384);Gt.position.set(Mt,.9,0),O.add(Gt)});break}case"garden":{const Q=new _(new An(2.6,.25,6,16,Math.PI),Ue(ai.rose));Q.position.set(0,2.6,0),O.add(Q);for(let Mt=0;Mt<4;Mt++){const Gt=oe(.8,.1,.8,16182488);Gt.position.set(-6+Mt*4,.55,5),O.add(Gt)}break}case"hall":{const Q=new _(new rt(6,6,$*.9,16,1,!0,0,Math.PI),Ue(15260864,{side:Ye}));Q.rotation.z=Math.PI/2,Q.position.set(0,at*.8,0),O.add(Q);break}}const it=S(0,lt/2+2.5),gt={x:it.x,z:it.z};o.set(R.id,{place:R,center:{x:ot,z:ht},entrance:gt,group:O})}const I=T-M+26+54*2,B=(M+T)/2,tt=sm().clone();tt.needsUpdate=!0,tt.wrapS=tt.wrapT=$e,tt.repeat.set(I/4,l*2/4);const x=new _(new Y(I,.12,l*2),new le({color:10129539,map:tt,roughness:1}));x.position.set(B,0,0),x.receiveShadow=!0,i.add(x),s.push({minX:B-I/2,maxX:B+I/2,minZ:-l,maxZ:l,h:.06});const E=1.15;[-1,1].forEach(R=>{const ut=[];for(let ht=B-I/2;ht<B+I/2;ht+=E+.06){const bt=new Y(E,.2,.36);bt.translate(ht+E/2,.1,R*(l+.18)),ut.push(bt)}const et=_c(ut,!1),ot=new _(et,Ue(13616038));ot.receiveShadow=!0,ot.castShadow=!0,i.add(ot)});const F=new Map;function z(R,ut,et,ot){const ht=R.uuid+"|"+ut+"|"+et+"|"+ot;let bt=F.get(ht);return bt||(bt=R.clone(),bt.needsUpdate=!0,bt.wrapS=$e,bt.wrapT=Tn,bt.repeat.set(ut,et),bt.offset.set(0,ot),F.set(ht,bt)),bt}const V=new Map;function q(R,ut){let et=V.get(R);et||(et={done:!1,subs:[],tex:null},V.set(R,et),Hr(R,ot=>{et.tex=ot,et.done=!0,et.subs.forEach(ht=>ht(ot)),et.subs.length=0})),et.done?ut(et.tex):et.subs.push(ut)}const G=Ls.filter(R=>R.facade&&lm[R.id]);[1,-1].forEach(R=>{let ut=R>0?T+h:M-h;for(let et=0;et<15;et++){const ot=8+et*7%6,ht=8+et*5%9+et%4*2,bt=10+et*3%5;[-1,1].forEach(Pt=>{const C=ut+R*ot/2,S=Pt*(l+d+bt/2+et%3*1.4),O=new jt;O.position.set(C,.12,S),O.rotation.y=Pt>0?Math.PI:0,i.add(O);const ct=G[(et*5+(Pt>0?3:0)+(R>0?7:0))%G.length],wt="/emy-world-3d/"+ct.facade,dt="/emy-world-3d/art/storeys/g_"+ct.id+".webp",Ht=[16777215,16182492,15391942,16643302,15720909,15918290],Dt=Ht[(et+(Pt>0?2:0)+(R>0?4:0))%Ht.length],lt=Math.min(to,Math.max(2.6,ht-2.2)),pe=am*cm,Et=Math.max(1,Math.min(3,Math.round((ht-lt)/pe))),pt=Et*pe,at=lt+pt,St=lt*Xa,yt=Ue(10125148),qt=[{i:0,w:bt},{i:1,w:bt},{i:4,w:ot},{i:5,w:ot}],zt=[yt,yt,yt,yt,yt,yt],ue=[yt,yt,yt,yt,yt,yt];qt.forEach($=>{zt[$.i]=new Ne({color:Dt,toneMapped:!1}),ue[$.i]=new Ne({color:Dt,toneMapped:!1})});const W=new _(new Y(ot,lt,bt),zt);if(W.position.y=lt/2,O.add(W),pt>.4){const $=new _(new Y(ot,pt,bt),ue);$.position.y=lt+pt/2,O.add($)}q(wt,$=>{qt.forEach(it=>{const gt=zt[it.i];gt.map=z($,Math.max(1,Math.round(it.w/St)),1-sc-no,no),gt.needsUpdate=!0})}),q(dt,$=>{qt.forEach(it=>{const gt=ue[it.i];gt.map=z($,Math.max(1,Math.round(it.w/(pe*.8))),Et,0),gt.needsUpdate=!0})});const At=oe(ot+.4,.42,bt+.4,11047290);At.position.set(C,at+.21,S),i.add(At),c(C,S,ot,bt)}),ut+=R*(ot+h)}});const nt=9071172,K=7032625;function _t(R,ut,et=.62,ot=0){const ht=new jt,bt=oe(et,et,et,nt);bt.position.y=et/2,ht.add(bt),[-1,1].forEach(C=>{const S=oe(et*.08,et*.9,et*1.02,K);S.position.set(C*et*.32,et/2,0),ht.add(S)});const Pt=oe(et*1.02,et*.08,et*1.02,K);return Pt.position.y=et*.96,ht.add(Pt),ht.position.set(R,.12,ut),ht.rotation.y=ot,i.add(ht),c(R,ut,et,et),ht}function Rt(R,ut,et){const ot=new jt,ht=oe(1.7,.09,.46,nt);ht.position.y=.45,ot.add(ht);const bt=oe(1.7,.42,.08,nt);return bt.position.set(0,.72,-.19),ot.add(bt),[-.72,.72].forEach(Pt=>{const C=oe(.1,.45,.42,K);C.position.set(Pt,.22,0),ot.add(C)}),ot.position.set(R,.12,ut),ot.rotation.y=et,i.add(ot),c(R,ut,1.7,.6),ot}function It(R,ut,et){const ot=new jt,ht=oe(2,.16,1.1,nt);ht.position.y=.78,ot.add(ht),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([Pt,C])=>{const S=oe(.08,.34,.08,K);S.position.set(Pt*.92,.98,C*.48),ot.add(S)}),[-.72,.72].forEach(Pt=>{const C=new _(new rt(.42,.42,.1,14),Ue(4863268));C.rotation.z=Math.PI/2,C.position.set(Pt,.42,.6),ot.add(C)});const bt=oe(.08,.08,1.5,K);return bt.position.set(0,.62,-1.2),bt.rotation.x=-.16,ot.add(bt),[[-.4,0],[.15,.1],[.6,-.05]].forEach(([Pt,C],S)=>{const O=new _(new Xt(.24,10,8),Ue(S%2?13215864:14205850));O.scale.set(1,.8,.9),O.position.set(Pt,.98,C),ot.add(O)}),ot.position.set(R,.12,ut),ot.rotation.y=et,i.add(ot),c(R,ut,2,1.2),ot}function ee(R,ut,et=4.4){const ot=new jt,ht=new _(new rt(.13,.2,et*.55,8),Ue(8018490));ht.position.y=et*.28,ot.add(ht);const bt=Ue(6061890,{roughness:1});return[[0,.8,0,.78],[-.45,.72,.2,.58],[.45,.74,-.15,.62],[.1,.92,.1,.5]].forEach(([Pt,C,S,O])=>{const ct=new _(new Xt(1*O,10,8),bt);ct.position.set(Pt,et*C,S),ct.scale.set(1.1,.9,1.1),ot.add(ct)}),ot.position.set(R,.12,ut),i.add(ot),c(R,ut,.5,.5),ot}const ie=(R,ut,et=2.4)=>{let ot=R;for(let ht=0;ht<12;ht++){const bt=y.find(Pt=>Pt.side===ut&&Math.abs(Pt.x-ot)<(Pt.gap||et));if(!bt)break;ot=bt.x+(bt.gap||et)}return ot},st=14,xt=Math.ceil((B-I/2+6)/st)*st;for(let R=xt;R<B+I/2-6;R+=st)[-1,1].forEach(ut=>{const et=gM(),ot=ut*(l+.75);et.position.set(ie(R+(ut>0?0:st/2),ut),.12,ot),i.add(et),c(et.position.x,ot,.5,.5)});for(let R=xt-5;R<B+I/2-8;R+=27)[-1,1].forEach(ut=>{const et=mM(5.2),ot=ut*(l+.9);et.position.set(ie(R+(ut>0?9:0),ut),.12,ot),i.add(et),c(et.position.x,ot,.6,.6)});const Ct=l+1,Ut=[["crate",-34,1,.2],["cart",-27,-1,0],["bench",-21,-1,0],["tree",-19.6,1,4.6],["crate",-9,1,.6],["tree",3,-1,4.2],["bench",9,1,0],["crate",15,-1,.1],["cart",22,1,0],["tree",30,-1,4.8],["bench",37,-1,0],["crate",44,1,.4]];for(const[R,ut,et,ot]of Ut){const ht=et*Ct,bt=ie(ut,et);R==="crate"?_t(bt,ht,.6,ot):R==="bench"?Rt(bt,ht,et>0?Math.PI:0):R==="cart"?It(bt,ht,et>0?Math.PI:0):ee(bt,ht,ot)}const ne=(R,ut)=>{let et=0;for(const ot of s)R>ot.minX&&R<ot.maxX&&ut>ot.minZ&&ut<ot.maxZ&&(et=Math.max(et,ot.h));return et};i.updateMatrixWorld(!0);const Zt=new Map;i.traverse(R=>{if(!R.isMesh||!R.geometry||R.userData.dynamic)return;const ut=R.material;if(!ut||Array.isArray(ut)||ut.transparent||ut.uniforms||ut.map||!R.geometry.getAttribute("uv")||!R.geometry.getAttribute("normal"))return;Zt.has(ut.uuid)||Zt.set(ut.uuid,{mat:ut,geos:[],meshes:[]});const et=Zt.get(ut.uuid),ot=R.geometry.clone();ot.applyMatrix4(R.matrixWorld),et.geos.push(ot),et.meshes.push(R)});let Tt=0,Lt=0;Zt.forEach(({mat:R,geos:ut,meshes:et})=>{if(ut.length<2){ut.forEach(bt=>bt.dispose());return}const ot=_c(ut,!1);if(!ot){ut.forEach(bt=>bt.dispose());return}ut.forEach(bt=>bt.dispose());const ht=new _(ot,R);ht.castShadow=!0,ht.receiveShadow=!0,ht.name="merged-static",i.add(ht),et.forEach(bt=>{bt.parent&&bt.parent.remove(bt)}),Tt+=et.length,Lt+=et.length-1}),i.userData.mergeReport={mergedMeshes:Tt,savedCalls:Lt};const Bt=R=>r.forEach(ut=>ut(R));return oc===0&&Rh(),{colliders:t,walkables:s,places:o,interiors:e,heightAt:ne,update:Bt,ready:pM}}const fm={skin:15779488,hair:7161134};function In(i,t={}){return new le({color:i,roughness:.85,metalness:0,...t})}function vM(i=1){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,128);let n=i*9301+49297;const s=()=>(n=(n*9301+49297)%233280)/233280;for(let r=0;r<22;r++){const a=s()*128,c=3+s()*8,l=.74+s()*.18,d=e.createLinearGradient(a-c,0,a+c,0);d.addColorStop(0,"rgba(255,255,255,0)"),d.addColorStop(.5,`rgba(${Math.round(255*l)},${Math.round(252*l)},${Math.round(248*l)},0.6)`),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.fillRect(a-c,0,c*2,128)}for(let r=0;r<2200;r++){const a=.04+s()*.07;e.fillStyle=s()>.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a*.85})`,e.fillRect(s()*128,s()*128,1,1)}const o=new rn(t);return o.wrapS=o.wrapT=$e,o.repeat.set(2.2,2.2),o.anisotropy=4,o}function $i(i,t,e,n,s){const o=new jt;return o.name=t,o.position.set(e,n,s),i.add(o),o}function bn(i,t,e,n=0,s=0,o=0){const r=new _(t,e);return r.position.set(s,n,o),i.add(r),r}function f1(i={}){const{height:t=1,skin:e=fm.skin,hair:n=fm.hair,top:s=15312814,lower:o=15312814,shoe:r=8014386,bag:a=null,girl:c=!0,hairLength:l=.13}=i,d=new jt,h=new jt;h.name="body",d.add(h);const u=In(e,{roughness:.72}),f=In(n,{roughness:.9}),g=vM(3),w=In(s,{roughness:.92,map:g}),p=In(o,{roughness:.92,map:g}),m=In(r,{roughness:.6}),y=In(new de(s).multiplyScalar(.82).getHex(),{roughness:.9,map:g}),M=In(new de(o).multiplyScalar(.84).getHex(),{roughness:.9,map:g}),T=$i(h,"hips",0,.62,0),U=$i(T,"torso",0,0,0),D=new _(new rt(.08,.076,.12,16),w);D.position.y=.06,U.add(D);const I=new _(new rt(.104,.08,.19,16),w);I.position.y=.195,I.scale.set(1,1,.7),U.add(I);for(const pt of[1,-1]){const at=new _(new Xt(.03,12,10),w);at.position.set(.088*pt,.262,0),at.scale.set(1.1,.75,.85),U.add(at)}const B=new _(new rt(.04,.055,.045,14),w);B.position.y=.286,U.add(B);const tt=new _(new An(.041,.007,6,16),y);tt.position.y=.306,tt.rotation.x=Math.PI/2,U.add(tt);const x=new _(new Y(.012,.1,.008),y);x.position.set(0,.225,.07),U.add(x);const E=In(3090982,{roughness:.4});for(let pt=0;pt<3;pt++){const at=new _(new Xt(.0055,10,8),E);at.position.set(0,.19+pt*.033,.075),at.scale.set(1,1,.55),U.add(at)}const F=new _(new rt(.085,.082,.026,16),y);if(F.position.y=.004,U.add(F),c){const pt=new rt(.084,.168,.27,40,6,!0),at=pt.attributes.position;for(let zt=0;zt<at.count;zt++){const ue=at.getX(zt),W=at.getY(zt),At=at.getZ(zt),$=Math.atan2(At,ue),it=(.135-W)/.27,gt=1+.045*Math.sin($*11)*it+.02*Math.sin($*23)*it;at.setX(zt,ue*gt),at.setZ(zt,At*gt),at.setY(zt,W-.012*it*it)}pt.computeVertexNormals();const St=new _(pt,p);St.position.y=-.115,St.material.side=Ye,T.add(St);const yt=new _(new rt(.099,.096,.04,28),M);yt.position.y=.014,T.add(yt);const qt=new _(new An(.169,.006,6,28),M);qt.rotation.x=Math.PI/2,qt.position.y=-.252,T.add(qt)}else{const pt=new _(new rt(.079,.098,.17,14),p);pt.position.y=-.072,T.add(pt)}const z=$i(U,"neck",0,.3,0);bn(z,new rt(.026,.03,.055,10),u,.018);const V=$i(z,"head",0,.055,0),q=.075,G=q*.9;bn(V,new Xt(q,22,18),u,G).scale.set(.9,1.06,.94);const K=Math.PI/2,_t=1.5,Rt=new _(new Xt(q*1.045,30,20,0,Math.PI*2,0,Math.PI*.3),f);Rt.position.y=G+.001,Rt.scale.set(.94,1.06,.97),V.add(Rt);const It=new _(new Xt(q*1.045,30,20,K+_t/2,Math.PI*2-_t,Math.PI*.26,Math.PI*.2),f);It.position.y=G+.001,It.scale.set(.94,1.06,.97),V.add(It);const ee=new _(new Xt(q*1.045,30,20,K+_t/2,Math.PI*2-_t,Math.PI*.4,Math.PI*.46),f);ee.position.y=G,ee.scale.set(.94,1.06,.97),V.add(ee);const ie=new _(new Xt(q*.86,26,16),f);ie.position.set(0,G+.029,.02),ie.scale.set(1.06,.4,1),ie.rotation.x=-.22,V.add(ie);for(const pt of[1,-1]){const at=new _(new Xt(.016,8,6),u);at.position.set(.07*pt,G-.004,-.004),at.scale.set(.5,1,.8),V.add(at)}if(c){const pt=Math.PI*(.72+l*2.2),at=new _(new Xt(q*.99,30,24,K+_t/2,Math.PI*2-_t,0,pt),f);at.position.set(0,G-.004,-.01),at.scale.set(1,1.42,1.03),at.material.side=Ye,V.add(at)}const st=(pt,at)=>{const St=pt/.0675,yt=(at-G)/.0795;return .0705*Math.sqrt(Math.max(.02,1-St*St-yt*yt))},xt=In(16183783,{roughness:.26}),Ct=In(4861724,{roughness:.22}),Ut=In(1707784,{roughness:.18}),ne=In(16776696,{roughness:.08}),Zt=In(2824720,{roughness:.5}),Tt=In(new de(e).multiplyScalar(.9).getHex(),{roughness:.6}),Lt=In(new de(e).multiplyScalar(.46).getHex(),{roughness:.65}),Bt=In(new de(e).multiplyScalar(.84).getHex(),{roughness:.8}),R=G+.009,ut=.027;for(const pt of[1,-1]){const at=ut*pt,St=st(ut,R)-.0075;bn(V,new Xt(.0185,14,10),Bt,R+.001,at,St-.006).scale.set(1.05,.86,.5),bn(V,new Xt(.0155,16,12),xt,R,at,St).scale.set(1,.86,.56),bn(V,new Xt(.009,14,12),Ct,R-4e-4,at,St+.0145).scale.set(1,1,.35),bn(V,new Xt(.005,12,10),Ut,R-4e-4,at,St+.017).scale.set(1,1,.3),bn(V,new Xt(.0022,8,8),ne,R+.004,at-.003,St+.0182).scale.set(1,1,.6);const At=bn(V,new Xt(.0136,16,12,0,Math.PI*2,0,Math.PI*.46),u,R+.0016,at,St+.0012);At.scale.set(1.08,.92,.74),At.rotation.x=-.44,bn(V,new Xt(.0135,12,10),Bt,R+.0135,at,St+.002).scale.set(1.15,.34,.42);const it=bn(V,new An(.0138,.0019,5,14,Math.PI*.95),Zt,R+.0092,at,St+.0062);it.rotation.z=Math.PI*.04;const gt=bn(V,new An(.0114,.0024,5,12,Math.PI*.62),Zt,R+.0182,at,St+.0015);gt.scale.set(1.25,1,.55),gt.rotation.z=Math.PI*.19}const et=st(0,G+.002);bn(V,new ei(.0055,.02,3,8),u,G-.004,0,et-.001).scale.set(.9,1,.8),bn(V,new Xt(.0066,14,12),u,G-.0155,0,et+.0025).scale.set(1.3,.52,.85),bn(V,new Xt(.0072,10,8),Bt,G-.0225,0,et+.001).scale.set(1.15,.4,.6);const Pt=G-.0335,C=st(0,Pt)-.001;bn(V,new Xt(.0105,14,12),Tt,Pt+.0022,0,C+.001).scale.set(1.36,.21,.28),bn(V,new Xt(.0105,14,12),Tt,Pt-.0026,0,C+.0015).scale.set(1.24,.26,.3),bn(V,new Y(.03,.0034,.005),Lt,Pt,0,C+.0026);for(const pt of[1,-1])bn(V,new Xt(.0037,8,8),Lt,Pt+.0016,.0148*pt,C+.0015).scale.set(1,.7,.6);function ct(pt){const at=pt==="L"?1:-1,St=$i(U,`shoulder${pt}`,.086*at,.252,0);St.rotation.z=.13*at;const yt=new _(new Xt(.032,16,12),w);yt.position.set(0,.004,0),yt.scale.set(1.15,.95,1.05),St.add(yt);const qt=new _(new ei(.028,.085,3,10),w);qt.position.y=-.062,St.add(qt);const zt=new _(new rt(.0315,.0305,.028,14),y);zt.position.y=-.114,St.add(zt);const ue=$i(St,`elbow${pt}`,0,-.126,0);ue.rotation.x=.16;const W=new _(new ei(.0235,.105,3,10),u);W.position.y=-.078,ue.add(W);const At=new jt;At.name=`hand${pt}`,At.position.y=-.152;const $=new _(new ei(.0195,.03,3,10),u);$.position.y=-.014,$.scale.set(1.05,1,.66),At.add($);for(let gt=0;gt<4;gt++){const Q=new _(new ei(.0062,.032,2,6),u);Q.position.set(-.0125+gt*.0086,-.05,.001),Q.rotation.z=(gt-1.5)*.06,Q.rotation.x=.1,At.add(Q)}const it=new _(new ei(.0072,.024,2,6),u);return it.position.set(.02,-.026,.007),it.rotation.z=-.95,At.add(it),ue.add(At),{shoulder:St,elbow:ue}}ct("L"),ct("R");function wt(pt){const at=pt==="L"?1:-1,St=$i(T,`hip${pt}`,.046*at,-.02,0),yt=new _(new ei(.04,.2,3,9),c?u:p);if(yt.position.y=-.12,St.add(yt),!c){const At=new _(new rt(.038,.036,.02,12),M);At.position.y=-.255,St.add(At)}const qt=$i(St,`knee${pt}`,0,-.28,0),zt=new _(new ei(.032,.2,3,9),u);zt.position.y=-.11,qt.add(zt);const ue=$i(qt,`ankle${pt}`,0,-.28,0),W=new _(new Y(.07,.045,.125),m);return W.position.set(0,-.014,.028),ue.add(W),{hip:St,knee:qt,ankle:ue}}if(wt("L"),wt("R"),a){const pt=In(a,{roughness:.7}),at=new Y(.036,.36,.018),St=new _(at,pt);St.position.set(.046,.148,.061),St.rotation.z=-.6,St.rotation.x=.04,U.add(St);const yt=new _(at,pt);yt.position.set(.046,.148,-.061),yt.rotation.z=.6,yt.rotation.x=-.04,U.add(yt);const qt=new _(new Y(.036,.022,.15),pt);qt.position.set(-.057,.297,0),qt.rotation.z=.06,U.add(qt);const zt=new _(new Y(.15,.13,.07),pt);zt.position.set(.155,-.055,-.015),zt.rotation.z=-.08,T.add(zt);const ue=new _(new Y(.155,.045,.075),pt);ue.position.set(.155,.008,-.015),ue.rotation.z=-.08,T.add(ue)}const dt=new _(new Fi(.34,18),new Ne({color:2825018,transparent:!0,opacity:.22,depthWrite:!1}));dt.rotation.x=-Math.PI/2,dt.position.y=.015,d.add(dt),d.scale.setScalar(t);const Ht=new Ky(h),Dt=xM(),lt={idle:Ht.clipAction(Dt.idle),walk:Ht.clipAction(Dt.walk),run:Ht.clipAction(Dt.run)};lt.idle.play();let pe="idle";function Et(pt,at=.18){if(pe===pt)return;const St=lt[pt];if(!St)return;const yt=lt[pe];St.reset(),St.setEffectiveWeight(1),St.play(),yt&&yt.crossFadeTo(St,at,!1),pe=pt}return{root:d,mixer:Ht,actions:lt,play:Et,get current(){return pe},shadow:dt}}function De(i,t,e,n){const s=[];return n.forEach(o=>s.push(o)),new ta(`${i}.${t}`,e,s)}function xM(){const i=[0,.25,.5,.75,1],t=[0,.125,.25,.375,.5,.625,.75,.875,1],e=y=>y.slice(4,8).concat(y.slice(0,5)),n=[.6,.44,.18,-.16,-.44,-.2,.08,.42,.6],s=e(n),o=[.1,.16,.12,.26,.52,.95,.72,.22,.1],r=e(o),a=[-.16,.02,.06,.2,.38,-.1,-.22,-.16,-.16],c=e(a),l=[-.34,-.2,-.02,.18,.34,.2,.02,-.18,-.34],d=e(l),h=[-.3,-.24,-.2,-.26,-.34,-.4,-.42,-.36,-.3],u=e(h),f=[.598,.614,.606,.594,.598,.614,.606,.594,.598],g=[.03,.012,0,-.012,-.03,-.012,0,.012,.03],w=new Zr("walk",.95,[De("hipL","rotation[x]",t,n),De("hipR","rotation[x]",t,s),De("kneeL","rotation[x]",t,o),De("kneeR","rotation[x]",t,r),De("ankleL","rotation[x]",t,a),De("ankleR","rotation[x]",t,c),De("shoulderL","rotation[x]",t,l),De("shoulderR","rotation[x]",t,d),De("elbowL","rotation[x]",t,h),De("elbowR","rotation[x]",t,u),De("hips","position[y]",t,f),De("hips","rotation[z]",t,g),De("torso","rotation[y]",t,[.07,.035,0,-.035,-.07,-.035,0,.035,.07]),De("torso","rotation[x]",t,[.03,.03,.03,.03,.03,.03,.03,.03,.03]),De("head","rotation[y]",t,[-.04,-.02,0,.02,.04,.02,0,-.02,-.04])]),p=new Zr("run",.62,[De("hipL","rotation[x]",i,[.85,0,-.85,0,.85]),De("hipR","rotation[x]",i,[-.85,0,.85,0,-.85]),De("kneeL","rotation[x]",i,[.2,.15,.7,1.5,.2]),De("kneeR","rotation[x]",i,[.7,1.5,.2,.15,.7]),De("shoulderL","rotation[x]",i,[-.8,0,.8,0,-.8]),De("shoulderR","rotation[x]",i,[.8,0,-.8,0,.8]),De("elbowL","rotation[x]",i,[-1.2,-1,-1.2,-1.4,-1.2]),De("elbowR","rotation[x]",i,[-1.2,-1.4,-1.2,-1,-1.2]),De("hips","position[y]",i,[.6,.65,.6,.65,.6]),De("torso","rotation[x]",i,[.16,.16,.16,.16,.16]),De("torso","rotation[z]",i,[.07,0,-.07,0,.07]),De("head","rotation[x]",i,[-.1,-.1,-.1,-.1,-.1])]),m=new Zr("idle",3.6,[De("torso","rotation[x]",[0,1.8,3.6],[.02,.05,.02]),De("head","rotation[y]",[0,1.2,2.4,3.6],[.05,-.08,.06,.05]),De("shoulderL","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),De("shoulderR","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),De("hips","position[y]",[0,1.8,3.6],[.6,.606,.6])]);return{walk:w,run:p,idle:m}}const Gn=18,mn=17,vn=6;function Me(i,t={}){return new le({color:i,roughness:.9,metalness:.02,...t})}let ws=null;function wM(){if(ws)return ws;const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#9c8a70",t.fillRect(0,0,512,512);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*64,o=n*128+s-64,r=e*128,a=168+(e*5+n*11)%4*10;t.fillStyle=`rgb(${a},${a-16},${a-46})`,t.fillRect(o+3,r+3,122,122),t.fillStyle="rgba(120,100,74,0.35)",t.fillRect(o,r,128,3),t.fillRect(o,r,3,128)}return ws=new rn(i),ws.colorSpace=ve,ws.wrapS=ws.wrapT=$e,ws.repeat.set(3,3),ws}function qa(i,t,e){const n=new jt;n.position.set(i,0,t);const s=new _(new Y(1.1,1,1.1),Me(14998472));s.position.y=.5,n.add(s);const o=new _(new Y(1.2,.06,1.2),Me(13352870));o.position.y=1.03,n.add(o);const r=new _(new Y(1.04,1,1.04),new le({color:14675698,transparent:!0,opacity:.16,roughness:.1,metalness:.1,depthWrite:!1}));r.position.y=1.56,n.add(r);const a=new _(new Y(1.08,.05,1.08),Me(9075298));if(a.position.y=2.07,n.add(a),e){const c=new _(new Y(.62,.02,.62),Me(3880236));c.position.y=1.07,n.add(c),e.position.y=1.09,e.scale.setScalar(1.9),n.add(e)}return n}function yM(){const i=new jt,t=new _(new rt(.14,.1,.34,12),Me(11822394));t.position.y=.17,i.add(t);const e=new _(new rt(.07,.12,.12,12),Me(11033138));return e.position.y=.38,i.add(e),i}function MM(){const i=new jt,t=new _(new rt(.11,.15,.36,8),Me(3095108));t.position.y=.18,i.add(t);const e=new _(new Xt(.1,10,8),Me(3819088));return e.position.y=.42,i.add(e),i}function SM(){const i=new jt,t=new _(new Xt(.16,12,10),Me(3112298));return t.scale.set(1,.6,1.3),t.position.y=.12,i.add(t),i}function bM(){const i=new jt,t=new _(new rt(.2,.12,.14,14),Me(9071162));return t.position.y=.08,i.add(t),i}function pm(i,t,e,n){const s=new jt;s.position.set(i,0,t),s.rotation.y=n||0;const o=new _(new Y(.9,1.1,.9),Me(14208438));o.position.y=.55,s.add(o);const r=new _(new rt(.22,.3,1.1,10),Me(e));r.position.y=1.65,s.add(r);const a=new _(new Xt(.2,12,10),Me(e));return a.position.y=2.32,s.add(a),s}function EM(i){const t=new Ec;t.background=new de(2760984),t.fog=new rr(2760984,34,70);const e={minX:-Gn/2+.6,maxX:Gn/2-.6,minZ:-mn/2+.6,maxZ:mn/2-.6},n=new _(new Y(Gn,.2,mn),new le({map:wM(),roughness:.95}));n.position.y=-.1,t.add(n);const s=new _(new Y(Gn,.24,mn),Me(7035464));s.position.y=vn,t.add(s);for(let Tt=-2;Tt<=2;Tt++){const Lt=new _(new Y(Gn,.34,.4),Me(6048828));Lt.position.set(0,vn-.2,Tt*3.4),t.add(Lt)}for(let Tt=-2;Tt<=2;Tt++){const Lt=new _(new Y(.4,.3,mn),Me(6048828));Lt.position.set(Tt*3.6,vn-.22,0),t.add(Lt)}const o=Me(12364428),r=Me(9402974),a=(Tt,Lt,Bt,R,ut,et)=>{const ot=new _(new Y(Tt,Lt,Bt),o);return ot.position.set(R,ut,et),t.add(ot),ot};a(Gn,vn,.3,0,vn/2,-mn/2),a(.3,vn,mn,-Gn/2,vn/2,0),a(.3,vn,mn,Gn/2,vn/2,0);const c=3;[[-10.5/2,0],[(Gn/2+c/2)/2,0]].forEach(([Tt])=>{a(Gn/2-c/2,vn,.3,Tt,vn/2,mn/2)});const l=new _(new Y(c,vn-2.9,.3),o);l.position.set(0,vn-(vn-2.9)/2,mn/2),t.add(l),[[-Gn/2+.2,0],[Gn/2-.2,0]].forEach(([Tt])=>{const Lt=new _(new Y(.12,.5,mn),r);Lt.position.set(Tt,.25,0),t.add(Lt)});const d=new _(new Y(Gn,.5,.12),r);d.position.set(0,.25,-mn/2+.2),t.add(d);const h=new _(new Y(Gn/2-c/2,.5,.12),r);h.position.set(-10.5/2,.25,mn/2-.2),t.add(h);const u=h.clone();if(u.position.x=(Gn/2+c/2)/2,t.add(u),i.facade){const Tt=new Fs().load("/emy-world-3d/"+i.facade);Tt.colorSpace=ve,Tt.wrapS=Tt.wrapT=Tn;const Lt=5.8,Bt=Lt/.8,R=new _(new Ee(Lt,Bt),new Ne({map:Tt,toneMapped:!1}));R.position.set(0,Bt/2-.35,mn/2+.2),R.rotation.y=Math.PI,t.add(R)}const f=3.4,g=f*(1200/960),w=.85+g/2;if(i.interior){const Tt=new Fs().load("/emy-world-3d/"+i.interior);Tt.colorSpace=ve;const Lt=new _(new Ee(f,g),new Ne({map:Tt,toneMapped:!1}));Lt.position.set(0,w,-mn/2+.19),t.add(Lt);const Bt=Me(3811868,{roughness:.6});[[0,g/2+.09,f+.36,.18],[0,-g/2-.09,f+.36,.18]].forEach(([ut,et,ot,ht])=>{const bt=new _(new Y(ot,ht,.14),Bt);bt.position.set(ut,w+et,-mn/2+.22),t.add(bt)}),[[-f/2-.09,0],[f/2+.09,0]].forEach(([ut])=>{const et=new _(new Y(.18,g+.36,.14),Bt);et.position.set(ut,w,-mn/2+.22),t.add(et)});const R=new _(new Y(.7,.34,.05),Me(2761504));R.position.set(f/2+.9,1.9,-mn/2+.18),t.add(R)}t.add(qa(-6.4,-4.6,yM())),t.add(qa(-6.4,-1.2,MM())),t.add(qa(6.4,-4.6,SM())),t.add(qa(6.4,-1.2,bM())),t.add(pm(-5.2,3.4,4871520,.5)),t.add(pm(5.2,3.4,5917244,-.5));const p=new jt;p.position.set(0,0,1.6);const m=Me(7166526),y=Me(9270344),M=Me(13214812,{metalness:.45,roughness:.45}),T=new _(new Y(1.4,.35,3),m);T.position.y=.18,p.add(T);const U=new _(new Y(1.15,.85,2.7),y);U.position.y=.78,p.add(U);const D=new _(new Y(1.24,.12,2.8),m);D.position.y=1.27,p.add(D);const I=new _(new Y(1.06,.14,2.5),y);I.position.y=1.39,p.add(I),[[-.52,-1.3],[.52,-1.3],[-.52,1.3],[.52,1.3]].forEach(([Tt,Lt])=>{const Bt=new _(new Y(.1,.9,.1),M);Bt.position.set(Tt,.8,Lt),p.add(Bt)}),[.42,1.08].forEach(Tt=>{const Lt=new _(new Y(1.19,.05,2.74),M);Lt.position.set(0,Tt,0),p.add(Lt)});const B=new _(new Y(.86,.62,.06),M);B.position.set(0,1.1,-1.36),p.add(B),[-1,1].forEach(Tt=>{const Lt=new _(new Y(.07,.03,.03),Me(1776152));Lt.position.set(Tt*.08,1.16,-1.41),p.add(Lt);const Bt=new _(new Y(.09,.02,.03),Me(2375790));Bt.position.set(Tt*.08,1.2,-1.41),p.add(Bt)});const tt=new _(new Y(.045,.1,.04),m);tt.position.set(0,1.1,-1.41),p.add(tt),t.add(p);const x=new jt;x.position.set(0,0,-5.8);const E=new _(new rt(.55,.65,1.1,12),Me(14208438));E.position.y=.55,x.add(E),x.scale.setScalar(1.4);const F=Me(14263610,{metalness:.75,roughness:.3,emissive:4862472,emissiveIntensity:.4}),z=Me(11041826,{metalness:.7,roughness:.4}),V=Me(2375790,{metalness:.25,roughness:.65}),q=new _(new rt(.06,.08,.34,8),z);q.position.set(0,1.24,0),x.add(q);const G=new _(new Y(.46,.54,.1),F);G.position.set(0,1.62,0),x.add(G);const nt=new _(new Y(.54,.26,.16),V);nt.position.set(0,1.94,-.02),x.add(nt);for(let Tt=0;Tt<4;Tt++){const Lt=new _(new Y(.055,.26,.02),z);Lt.position.set(-.19+Tt*.125,1.94,.07),x.add(Lt)}[-1,1].forEach(Tt=>{const Lt=new _(new Y(.11,.06,.04),Me(1776152));Lt.position.set(Tt*.1,1.69,.06),x.add(Lt);const Bt=new _(new Y(.13,.03,.04),V);Bt.position.set(Tt*.1,1.75,.06),x.add(Bt)});const K=new _(new Y(.07,.14,.07),z);K.position.set(0,1.6,.07),x.add(K);const _t=new _(new Y(.13,.03,.04),Me(7031326));_t.position.set(0,1.49,.06),x.add(_t);const Rt=new _(new Y(.1,.16,.07),V);Rt.position.set(0,1.38,.05),x.add(Rt),t.add(x);const It=Me(3813416,{metalness:.5,roughness:.5}),ee=Me(8003368);for(let Tt=0;Tt<5;Tt++){const Lt=new _(new rt(.05,.06,.95,8),It);Lt.position.set(-3.2+Tt*1.6,.47,-4.3),t.add(Lt);const Bt=new _(new Xt(.08,8,6),Me(13214812,{metalness:.6,roughness:.4}));if(Bt.position.set(-3.2+Tt*1.6,.98,-4.3),t.add(Bt),Tt<4){const R=new _(new rt(.03,.03,1.6,6),ee);R.rotation.z=Math.PI/2,R.position.set(-3.2+Tt*1.6+.8,.86,-4.3),t.add(R)}}[-1,1].forEach(Tt=>{const Lt=new jt;Lt.position.set(Tt*7.4,0,5.6);const Bt=new _(new Y(.6,.14,2.4),Me(7031344));Bt.position.y=.46,Lt.add(Bt),[-.9,.9].forEach(R=>{const ut=new _(new Y(.5,.44,.16),Me(4862752));ut.position.set(0,.22,R),Lt.add(ut)}),t.add(Lt)});const ie=new Cc(16771532,6969930,1.15);t.add(ie),[-5.2,0,5.2].forEach(Tt=>{const Lt=new dn(16769720,26,20,2);Lt.position.set(0,vn-.9,Tt),t.add(Lt);const Bt=new _(new rt(.42,.3,.16,12),Me(3813416));Bt.position.set(0,vn-.62,Tt),t.add(Bt);const R=new _(new Xt(.16,10,8),Me(16773328,{emissive:16767392,emissiveIntensity:1.8}));R.position.set(0,vn-.78,Tt),t.add(R)});const st=new Zp(16770752,40,12,.62,.7,1.6);st.position.set(0,vn-.7,-4.6),st.target.position.set(0,w,-mn/2),t.add(st),t.add(st.target);const xt=new Zp(16768160,34,10,.5,.75,1.6);xt.position.set(0,vn-.8,-3.6),xt.target.position.set(0,1.5,-5.8),t.add(xt),t.add(xt.target);const Ct=new jt;Ct.position.set(0,0,-4);const Ut=new _(new An(1,.07,8,26),Me(16767370,{emissive:16767370,emissiveIntensity:.5}));Ut.rotation.x=-Math.PI/2,Ut.position.y=.05,Ct.add(Ut),t.add(Ct);let ne=0;const Zt=Tt=>{ne+=Tt,Ut.scale.setScalar(1+Math.sin(ne*3)*.04),x.rotation.y=Math.sin(ne*.6)*.18};return{scene:t,bounds:e,camDist:8.5,hotspot:{x:0,z:-4,r:2.4},door:{x:0,z:mn/2-1.2,r:1.6},update:Zt}}const gi=18,ln=22,Wn=8.4;function Zi(i,t={}){return new le({color:i,roughness:.92,metalness:.02,...t})}let ys=null;function TM(){if(ys)return ys;const i=document.createElement("canvas");i.width=256,i.height=384;const t=i.getContext("2d");t.fillStyle="#5e1b24",t.fillRect(0,0,256,384),t.strokeStyle="#c9a45c",t.lineWidth=4,t.strokeRect(8,8,240,368);for(let e=0;e<5;e++)for(let n=0;n<2;n++){const s=22+n*110,o=20+e*72;t.strokeStyle="rgba(226,206,158,0.85)",t.lineWidth=3,t.beginPath(),t.moveTo(s,o+60),t.lineTo(s,o+18),t.quadraticCurveTo(s+44,o-14,s+88,o+18),t.lineTo(s+88,o+60),t.stroke(),t.fillStyle="rgba(160,44,58,0.55)",t.fillRect(s+4,o+20,80,38)}return ys=new rn(i),ys.colorSpace=ve,ys.wrapS=ys.wrapT=$e,ys.repeat.set(2,3),ys}function AM(i){const t=new Ec;t.background=new de(2759958),t.fog=new rr(2759958,30,60),t.add(new Fy(16773336,.85));const e=new Cc(16771528,6965812,.7);t.add(e);const n=new Pc(16769712,.55);n.position.set(4,9,6),t.add(n);const s=Zi(13351060),o=Zi(10259050),r=Zi(5913126),a=Zi(13214812,{metalness:.5,roughness:.45}),c=new _(new Y(gi,.2,ln),o);c.position.y=-.1,t.add(c);const l=new _(new Ee(gi-4.6,ln-4),new le({map:TM(),roughness:1}));l.rotation.x=-Math.PI/2,l.position.y=.02,t.add(l);const d=(q,G,nt,K,_t,Rt)=>{const It=new _(new Y(K,_t,Rt),s);return It.position.set(q,G,nt),t.add(It),It};d(0,Wn/2,-ln/2,gi,Wn,.4),d(-gi/2,Wn/2,0,.4,Wn,ln),d(gi/2,Wn/2,0,.4,Wn,ln);const h=3.4;if([-1,1].forEach(q=>{d(q*(gi/2+h/2)/2,Wn/2,ln/2,gi/2-h/2,Wn,.4)}),d(0,Wn-.5,ln/2,h,1,.4),i.facade){const q=new Fs().load("/emy-world-3d/"+i.facade);q.colorSpace=ve;const G=new _(new Ee(6.2,7.75),new Ne({map:q}));G.position.set(0,3.2,ln/2+.9),G.rotation.y=Math.PI,t.add(G)}const u=new _(new Y(gi,.3,ln),Zi(9271900));u.position.y=Wn,t.add(u);for(let q=-4;q<=4;q++){const G=new _(new Y(gi-.6,.34,.5),r);G.position.set(0,Wn-.3,q*2.4),t.add(G)}const f=[-7.6,-3.2,1.2,5.6],g=4.6;[-1,1].forEach(q=>{const G=q*6.4;f.forEach(nt=>{const K=new _(new Y(.8,g,.8),s);K.position.set(G,g/2,nt),t.add(K);const _t=new _(new Y(1.05,.22,1.05),o);_t.position.set(G,g+.11,nt),t.add(_t)});for(let nt=0;nt<f.length-1;nt++){const K=(f[nt+1]-f[nt])/2-.4,_t=new _(new An(K,.22,8,14,Math.PI),s);_t.position.set(G,g+.22,(f[nt]+f[nt+1])/2),_t.rotation.y=Math.PI/2,t.add(_t);const Rt=new _(new Y(.36,.5,K*2+.8),s);Rt.position.set(G,g+K+.4,(f[nt]+f[nt+1])/2),t.add(Rt)}});const w=new _(new Y(2.6,4.4,.5),Zi(3877408));w.position.set(0,2.2,-ln/2+.3),t.add(w);const p=new _(new Fi(1.3,22,0,Math.PI),Zi(3877408));p.position.set(0,4.4,-ln/2+.52),t.add(p);const m=new _(new Y(2.4,.18,.7),o);m.position.set(0,.09,-ln/2+.85),t.add(m);const y=new _(new Y(.24,4.4,.3),a);y.position.set(-1.4,2.2,-ln/2+.5),t.add(y);const M=y.clone();M.position.x=1.4,t.add(M);const T=new _(new An(1.42,.13,8,16,Math.PI),a);T.position.set(0,4.4,-ln/2+.5),t.add(T);for(let q=0;q<3;q++){const G=new _(new Y(1.9,.26,.7),r);G.position.set(3.1,.13+q*.26,-ln/2+1.2+q*.7),t.add(G)}const U=new _(new Y(1.9,1.5,1.4),r);U.position.set(3.1,.78+.75,-ln/2+3.4),t.add(U);const D=new le({color:16767392,emissive:16759134,emissiveIntensity:1.1,roughness:.6}),I=[];[-6,0,6].forEach(q=>{const G=new _(new rt(.03,.03,2.2,6),Zi(3025444));G.position.set(0,Wn-1.1,q),t.add(G);const nt=new _(new Xt(.3,12,10),D);nt.position.set(0,Wn-2.5,q),nt.scale.set(1,1.25,1),t.add(nt);const K=new _(new rt(.16,.22,.18,8),Zi(9071162,{metalness:.6,roughness:.4}));K.position.set(0,Wn-2.18,q),t.add(K),I.push(nt)});const B=new dn(16761466,1.6,30,1.5);B.position.set(0,Wn-2.6,0),t.add(B);const tt=new dn(16766880,1.1,22,1.6);tt.position.set(0,3.2,-ln/2+2.2),t.add(tt);const x=new jt;x.position.set(0,0,-ln/2+4.2);const E=new _(new Mh(1.5,1.85,28),new Ne({color:16767370,transparent:!0,opacity:.55,side:Ye}));E.rotation.x=-Math.PI/2,E.position.y=.06,x.add(E),t.add(x);const F={minX:-gi/2+.7,maxX:gi/2-.7,minZ:-ln/2+.7,maxZ:ln/2-.7};let z=0;const V=q=>{z+=q,E.scale.setScalar(1+Math.sin(z*2.4)*.05),I.forEach((G,nt)=>{G.material.emissiveIntensity=1+Math.sin(z*1.7+nt)*.12})};return{scene:t,bounds:F,camDist:10,hotspot:{x:0,z:-ln/2+4.2,r:2.4},door:{x:0,z:ln/2-1.4,r:1.8},update:V}}const RM={cinema:"auditorium",gem:"gallery",pyramids:"gallery",mosque:"room",uni:"room",dorm:"room",ashrafco:"room",villa:"room",cafe:"room",park:"midway",mall:"room",nile:"terrace",party:"hall"};function ge(i,t={}){return new le({color:i,roughness:.9,metalness:0,...t})}let Ms=null;function CM(){if(Ms)return Ms;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#8a7256",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*16,o=n*64+s-32,r=e*64,a=150+(e*7+n*13)%5*9;t.fillStyle=`rgb(${a+22},${a},${a-34})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(255,240,210,0.10)",t.fillRect(o+2,r+2,60,6)}return Ms=new rn(i),Ms.colorSpace=ve,Ms.wrapS=Ms.wrapT=$e,Ms.repeat.set(5,12),Ms}let Ss=null;function PM(){if(Ss)return Ss;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#6b4a30",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=118+e*11%4*10;t.fillStyle=`rgb(${n+26},${n-6},${n-40})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(40,24,14,0.45)",t.fillRect(0,e*32,256,2),t.fillStyle="rgba(255,226,180,0.07)",t.fillRect(0,e*32+3,256,3)}return Ss=new rn(i),Ss.colorSpace=ve,Ss.wrapS=Ss.wrapT=$e,Ss.repeat.set(4,14),Ss}let bs=null;function IM(){if(bs)return bs;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#3d241c",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=70+e*13%4*7;t.fillStyle=`rgb(${n+18},${n-8},${n-20})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(24,10,8,0.5)",t.fillRect(0,e*32,256,2)}return bs=new rn(i),bs.colorSpace=ve,bs.wrapS=bs.wrapT=$e,bs.repeat.set(4,14),bs}let Es=null;function LM(){if(Es)return Es;const i=document.createElement("canvas");i.width=128,i.height=512;const t=i.getContext("2d");t.fillStyle="#7d1a22",t.fillRect(0,0,128,512),t.fillStyle="#b98a3a",t.fillRect(0,0,8,512),t.fillRect(120,0,8,512),t.fillStyle="#c9a45c",t.fillRect(14,0,3,512),t.fillRect(111,0,3,512);for(let e=0;e<512;e+=64)t.fillStyle="rgba(190,140,70,0.55)",t.beginPath(),t.moveTo(64,e+14),t.lineTo(94,e+32),t.lineTo(64,e+50),t.lineTo(34,e+32),t.closePath(),t.fill(),t.fillStyle="rgba(120,20,28,0.9)",t.beginPath(),t.moveTo(64,e+24),t.lineTo(80,e+32),t.lineTo(64,e+40),t.lineTo(48,e+32),t.closePath(),t.fill();return Es=new rn(i),Es.colorSpace=ve,Es.wrapS=Es.wrapT=$e,Es.repeat.set(1,6),Es}function DM(i){if(i.id==="gem")return EM(i);if(i.id==="mosque")return AM(i);const t=new Ec;t.background=new de(2365478),t.fog=new rr(2365478,26,48);const e=RM[i.id]||"room",n=e==="midway",s=e==="terrace",o=e==="hall",r=n||s||o,a=11,c=r?26:13,l=r?7:6.5,d={minX:-a/2+.5,maxX:a/2-.5,minZ:-c/2+.5,maxZ:c/2-.5},h=new _(new Y(a,.2,c),ge(5521978)),u=new _(new Y(2.4,.04,c-1),ge(6235185));u.position.y=.02,h.position.y=-.1,t.add(h),(!r||o)&&(o&&(u.material=new le({map:LM(),roughness:1})),t.add(u));const f=ge(r?o?6965828:s?7297604:7033152:7033152);r||[[0,l/2,-c/2,a,l,.3],[-a/2,l/2,0,.3,l,c],[a/2,l/2,0,.3,l,c]].forEach(([z,V,q,G,nt,K])=>{const _t=new _(new Y(G,nt,K),f);_t.position.set(z,V,q),t.add(_t)});const g=3;[[-7/2,c/2],[(a/2+g/2)/2,c/2]].forEach(([F,z])=>{const V=new _(new Y(a/2-g/2,l,.3),f);V.position.set(F,l/2,z),t.add(V)});const w=new _(new Y(g,.8,.3),f);if(w.position.set(0,l-.4,c/2),t.add(w),i.facade){const F=new Fs().load("/emy-world-3d/"+i.facade);F.colorSpace=ve,F.wrapS=F.wrapT=Tn;const z=5.8,V=z/.8,q=new _(new Ee(z,V),new Ne({map:F,toneMapped:!1}));q.position.set(0,V/2-.35,c/2+.2),q.rotation.y=Math.PI,t.add(q)}const p=new _(new Y(a,.2,c),ge(r?4140842:2365984));if(p.position.y=l,t.add(p),r){for(let F=0;F<5;F++){const z=new _(new Y(a,.22,.3),ge(2760218));z.position.set(0,l-.16,-c/2+2.6+F*5.2),t.add(z)}[6,-2,-9].forEach(F=>{const z=new dn(16763274,7,14,2);z.position.set(0,l-.8,F),t.add(z)}),[-1,1].forEach(F=>{for(let z=0;z<9;z++){const V=new _(new Xt(.07,6,5),ge(16767392,{emissive:16757575,emissiveIntensity:1.6}));V.position.set(F*(a/2-1.9),l-.7,-c/2+2+z*2.8),t.add(V)}})}if(i.interior){const F=new Fs().load("/emy-world-3d/"+i.interior);F.colorSpace=ve;const z=960/1200,V=a/l;o?(F.repeat.set(1,l/a*z),F.offset.set(0,.22)):s?(F.repeat.set(1,l/a*z),F.offset.set(0,.3)):n?(F.repeat.set(1,l/a*z),F.offset.set(0,.47)):V>z?(F.repeat.set(z/V,1),F.offset.set((1-z/V)/2,0)):(F.repeat.set(1,V/z),F.offset.set(0,(1-V/z)/2));const q=new _(new Ee(a-.3,l-.2),new Ne({map:F,toneMapped:!1}));q.position.set(0,(l-.2)/2,-c/2+.19),t.add(q)}const m=new _(new Ee(6,1.7),new Ne({map:u1(i.name),toneMapped:!1}));if(m.position.set(0,l-.9,c/2-.16),m.rotation.y=Math.PI,e==="auditorium"){if(!i.interior){const Rt=new _(new Ee(11,5.4),new Ne({color:16773839}));Rt.position.set(0,2.6,-c/2+.3),t.add(Rt);const It=new _(new Y(11.8,6.2,.3),ge(1774112));It.position.set(0,2.6,-c/2+.05),t.add(It)}const F=ge(6039090),z=ge(6958138),V=ge(2756632),q=5,G=4,nt=new Set(["1-1-0","2-1-2","2-0-1","3-0-3","3-1-1"]),K=ge(2831696),_t=ge(9068357);for(let Rt=0;Rt<q;Rt++)for(const It of[-1,1])for(let ee=0;ee<G;ee++){const ie=It*(1.7+ee*.92),st=-4.9+Rt*1.5,xt=.06+Rt*.13,Ct=new jt;Ct.position.set(ie,xt,st),t.add(Ct);const Ut=new _(new Y(.66,xt+.06,.7),V);Ut.position.y=-(xt+.06)/2+.02,Ct.add(Ut);const ne=new _(new Y(.64,.16,.6),F);ne.position.set(0,.3,.02),Ct.add(ne);const Zt=new _(new Y(.64,.62,.13),z);Zt.position.set(0,.6,-.24),Zt.rotation.x=-.14,Ct.add(Zt);const Tt=new _(new Y(.5,.16,.14),F);Tt.position.set(0,.92,-.28),Tt.rotation.x=-.14,Ct.add(Tt);for(const Lt of[-1,1]){const Bt=new _(new Y(.09,.12,.58),V);Bt.position.set(Lt*.365,.44,0),Ct.add(Bt)}if(nt.has(`${Rt}-${It>0?1:0}-${ee}`)){const Lt=new _(new ei(.16,.22,3,10),K);Lt.position.set(0,.62,-.06),Lt.scale.set(1,1,.7),Ct.add(Lt);const Bt=new _(new Xt(.095,12,10),_t);Bt.position.set(0,.94,-.08),Ct.add(Bt);const R=new _(new Xt(.098,12,10,0,Math.PI*2,0,Math.PI*.6),ge(2759700));R.position.set(0,.95,-.09),Ct.add(R);for(const ut of[-1,1]){const et=new _(new ei(.075,.22,3,8),K);et.position.set(ut*.1,.4,.2),et.rotation.x=Math.PI*.42,Ct.add(et)}}}}else if(r){h.material=new le({map:o?IM():s?PM():CM(),roughness:1});const F=ge(8217159);[{z0:c/2,z1:6,x:a/2},{z0:6,z1:-4,x:a/2-1.2},{z0:-4,z1:-c/2,x:a/2-2.2}].forEach(q=>{[-1,1].forEach(G=>{const nt=q.z0-q.z1,K=new _(new Y(.4,l,nt),F);if(K.position.set(G*q.x,l/2,(q.z0+q.z1)/2),t.add(K),q.x>a/2-2.5){const _t=new _(new Y(.1,.5,nt-.4),ge(o?9187130:s?3108730:12077119));_t.position.set(G*(q.x-.24),2.9,(q.z0+q.z1)/2),t.add(_t)}})});const V=new _(new Y(a,l,.4),F);if(V.position.set(0,l/2,-c/2-.1),t.add(V),n){const q=new jt;q.position.set(-3.1,0,7.5);const G=new _(new Y(2.6,2.5,2.2),ge(15786696));G.position.y=1.25,q.add(G);for(let ee=0;ee<5;ee++){const ie=new _(new Y(.5,2.5,2.22),ge(ee%2?12077119:15786696));ie.position.set(-1.04+ee*.52,1.25,0),q.add(ie)}const nt=new _(new Y(2.8,.14,2.4),ge(15258798));nt.position.y=1.05,q.add(nt);const K=new _(new Y(2.9,.12,1.1),ge(12077119));K.position.set(0,2.7,1.5),K.rotation.x=-.22,q.add(K),t.add(q);const _t=new jt;_t.position.set(3.2,0,5.5);const Rt=new _(new Y(1.8,.1,.5),ge(9071172));Rt.position.y=.45,_t.add(Rt);const It=new _(new Y(1.8,.45,.1),ge(9071172));It.position.set(0,.75,-.2),_t.add(It),[-.7,.7].forEach(ee=>{const ie=new _(new Y(.12,.45,.42),ge(7032625));ie.position.set(ee,.22,0),_t.add(ie)}),t.add(_t)}(s||o)&&([-2.6,2.6].forEach((q,G)=>{const nt=new jt;nt.position.set(q,0,o?G?.4:3.8:G?4.6:8.4);const K=new _(new rt(.72,.72,.08,20),ge(15127472));K.position.y=.74,nt.add(K);const _t=new _(new rt(.07,.09,.74,8),ge(4864556));_t.position.y=.37,nt.add(_t);const Rt=new _(new rt(.34,.34,.06,12),ge(3812900));Rt.position.y=.03,nt.add(Rt),[-1,1].forEach(It=>{const ee=new _(new Y(.5,.06,.5),ge(9071172));ee.position.set(It*.95,.46,0),nt.add(ee);const ie=new _(new Y(.06,.5,.5),ge(9071172));ie.position.set(It*1.18,.72,0),nt.add(ie);const st=new _(new Y(.44,.44,.06),ge(7032625));st.position.set(It*.95,.22,0),nt.add(st)}),t.add(nt)}),[-1,1].forEach(q=>{const G=new _(new rt(.42,.32,.7,10),ge(11037002));G.position.set(q*(a/2-1.6),.35,2.2),t.add(G);const nt=new _(new Xt(.55,10,8),ge(4156218));nt.position.set(q*(a/2-1.6),1.05,2.2),t.add(nt)})),[8,1,-6].forEach(q=>{[-1,1].forEach(G=>{const nt=new _(new rt(.07,.09,3.2,8),ge(3813414));nt.position.set(G*(a/2-.9),1.6,q),t.add(nt);const K=new _(new Xt(.16,10,8),ge(16767392,{emissive:16757575,emissiveIntensity:1.4}));K.position.set(G*(a/2-.9),3.3,q),t.add(K);const _t=new dn(16760954,5,11,2);_t.position.set(G*(a/2-.9),3.2,q),t.add(_t)})})}else if(e==="gallery"){for(let F=0;F<4;F++){const z=new _(new Y(1.6,1.1,1.6),ge(15128248));z.position.set(-3.9+F*2.6,.55,-4.6),t.add(z);const V=new _(new Y(1.2,1.2,1.2),ge(10475240,{transparent:!0,opacity:.35,roughness:.1}));V.position.set(-3.9+F*2.6,1.8,-4.6),t.add(V);const q=new _(new Tc(.32,0),ge(16767370,{emissive:6967840}));q.position.set(-3.9+F*2.6,1.8,-4.6),t.add(q)}[-1,1].forEach(F=>{const z=new _(new rt(.5,.55,l,10),ge(15128248));z.position.set(F*(a/2-.8),l/2,2),t.add(z)})}else{const F=new _(new rt(1.4,1.4,.15,16),ge(15128248));F.position.set(0,.9,-4.5),t.add(F);const z=new _(new rt(.16,.16,.9,8),ge(7034176));z.position.set(0,.45,-4.5),t.add(z);const V=new _(new Y(5,2.4,.5),ge(9136970));V.position.set(-5,1.2,-c/2+.5),t.add(V);const q=new _(new Fi(2.4,20),ge(14048384));q.rotation.x=-Math.PI/2,q.position.set(0,.02,-2.5),t.add(q)}const y=new jt;y.position.set(r?-2.7:0,0,r?-c/2+3.4:-c/2+1.7);const M=new _(new An(r?.9:1.2,r?.07:.09,8,24),ge(16767370,{emissive:16767370,emissiveIntensity:r?.5:1.2}));M.rotation.x=-Math.PI/2,M.position.y=.06,y.add(M);const T=new _(new Fi(r?.55:.75,20),ge(16767370,{emissive:16757575,emissiveIntensity:r?.35:.9}));T.rotation.x=-Math.PI/2,T.position.y=.03,y.add(T);const U=new dn(16763274,n?2.5:5,6,2);if(U.position.set(0,1.2,0),y.add(U),r){const F=new _(new rt(.02,.02,2.2,6),ge(2761504));F.position.y=l-1.1,y.add(F);const z=new _(new $n(.5,.42,12,1,!0),ge(9071162,{side:Ye}));z.position.y=l-2.3,y.add(z);const V=new _(new Xt(.15,10,8),ge(16769968,{emissive:16760944,emissiveIntensity:1.6}));V.position.y=l-2.45,y.add(V)}t.add(y);const D=new Cc(16770756,4864564,1.25);t.add(D);const I=new dn(16763274,15,r?22:20,2);if(I.position.set(0,l-.6,r?6:1),t.add(I),!r){const F=new dn(16765600,12,16,2);F.position.set(0,l-1.4,c/2-3.2),t.add(F)}const B=new dn(11059455,40,20,2);B.position.set(0,3,-c/2+1.4),t.add(B);const tt=new dn(16752320,24,18,2);tt.position.set(-5,2.6,-4),t.add(tt);let x=0;const E=F=>{x+=F,T.scale.setScalar(1+Math.sin(x*2.2)*.08),M.scale.setScalar(1+Math.sin(x*3)*.04),U.intensity=11+Math.sin(x*2.2)*2.5};return{scene:t,bounds:d,hotspot:{x:y.position.x,z:y.position.z,r:2.6},door:{x:0,z:c/2-1.2,r:1.6},update:E}}const rc=[{id:"lantern",name:"فانوس رمضان",color:4160511,kind:"lantern",street:{near:"mosque",side:1}},{id:"tea",name:"كوباية شاي",color:16726866,kind:"tea",street:{near:"cafe",side:-1}},{id:"fez",name:"طربوش",color:14229562,kind:"fez",street:{near:"cinema",side:1}},{id:"rug",name:"سجادة ملفوفة",color:9060336,kind:"rug",street:{near:"mall",side:-1}},{id:"ball",name:"كورة قدم",color:16053492,kind:"ball",street:{near:"uni",side:1}},{id:"cat",name:"تمثال قط",color:2279608,kind:"cat",place:"gem",depth:.55,side:1},{id:"scroll",name:"بردية",color:2080618,kind:"scroll",place:"pyramids",depth:.5,side:-1},{id:"clock",name:"ساعة منبّه",color:10149935,kind:"clock",place:"dorm",depth:.6,side:1},{id:"fan",name:"مروحة ورقية",color:16732058,kind:"fan",place:"park",depth:.55,side:-1},{id:"float",name:"كرة زجاج عائمة",color:3135208,kind:"float",place:"nile",depth:.5,side:1},{id:"drum",name:"طبل",color:13709270,kind:"drum",place:"party",depth:.45,side:-1},{id:"reel",name:"بكرة فيلم",color:14213098,kind:"reel",place:"cinema",depth:.62,side:1}],ea=rc.length;let Ya=null;function mm(){if(Ya)return Ya;const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.32,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Ya=new rn(i),Ya}function Ki(i,t={}){return new le({color:i,emissive:i,emissiveIntensity:.42,roughness:.42,metalness:.08,flatShading:!0,...t})}function UM(i,t){const e=new jt,n=Ki(t),s=Ki(new de(t).multiplyScalar(.62).getHex());if(i==="lantern"){const o=Ki(1781611),r=Ki(t,{transparent:!0,opacity:.62,depthWrite:!1}),a=new _(new rt(.12,.14,.3,8),r);a.position.y=.2,e.add(a);const c=new _(new Xt(.055,8,6),Ki(16771496));c.position.y=.2,c.material.emissiveIntensity=1.6,e.add(c);for(let f=0;f<8;f++){const g=f/8*Math.PI*2,w=new _(new Y(.014,.3,.014),o);w.position.set(Math.sin(g)*.128,.2,Math.cos(g)*.128),e.add(w)}const l=new _(new $n(.15,.1,8),o);l.position.y=.4,e.add(l);const d=new _(new Xt(.03,8,6),o);d.position.y=.47,e.add(d);const h=new _(new rt(.16,.17,.04,8),o);h.position.y=.03,e.add(h);const u=new _(new An(.05,.012,6,12),o);u.position.y=.53,e.add(u)}else if(i==="tea"){const o=new _(new rt(.085,.058,.16,14),n);o.position.y=.1,e.add(o);const r=new _(new rt(.078,.078,.06,14),Ki(8004624));r.position.y=.12,e.add(r);const a=new _(new rt(.15,.15,.014,16),s);a.position.y=.007,e.add(a)}else if(i==="fez"){const o=new _(new rt(.125,.15,.17,14),n);o.position.y=.085,e.add(o);const r=new _(new rt(.125,.125,.012,14),s);r.position.y=.175,e.add(r);const a=new _(new rt(.006,.006,.07,5),s);a.position.set(.02,.215,0),e.add(a);const c=new _(new Xt(.03,8,6),s);c.position.set(.02,.255,0),e.add(c)}else if(i==="rug"){const o=new _(new rt(.11,.11,.5,14),n);o.rotation.z=Math.PI/2,o.position.y=.11,e.add(o),[-.25,.25].forEach(r=>{const a=new _(new rt(.115,.115,.02,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.11,0),e.add(a)})}else if(i==="ball"){const o=new _(new Xt(.19,18,14),n);o.position.y=.19,e.add(o);const r=Ki(2367272);[[0,1,0],[.9,.35,.3],[-.8,.3,-.5],[.2,-.9,.35],[-.3,.2,.95]].forEach(([c,l,d])=>{const h=new _(new Tc(.072,0),r),u=new N(c,l,d).normalize().multiplyScalar(.175);h.position.set(u.x,.19+u.y,u.z),e.add(h)})}else if(i==="cat"){const o=new _(new ei(.085,.14,4,10),n);o.position.y=.2,e.add(o);const r=new _(new Xt(.078,12,10),n);r.position.y=.36,e.add(r),[-1,1].forEach(l=>{const d=new _(new $n(.032,.07,4),s);d.position.set(l*.045,.425,0),e.add(d)});const a=new _(new An(.07,.014,5,10,Math.PI*1.1),s);a.position.set(0,.13,-.07),a.rotation.set(Math.PI/2,0,.6),e.add(a);const c=new _(new Y(.2,.05,.14),s);c.position.y=.025,e.add(c)}else if(i==="scroll"){const o=new _(new rt(.05,.05,.4,14),n);o.rotation.z=Math.PI/2,o.position.y=.16,e.add(o),[-.2,.2].forEach(r=>{const a=new _(new rt(.062,.062,.03,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.16,0),e.add(a)})}else if(i==="clock"){const o=new _(new rt(.13,.13,.09,18),n);o.rotation.x=Math.PI/2,o.position.y=.18,e.add(o);const r=new _(new Fi(.105,20),Ki(16250086));r.position.set(0,.18,.048),e.add(r),[-1,1].forEach(a=>{const c=new _(new Xt(.042,10,8),s);c.position.set(a*.06,.3,0),e.add(c);const l=new _(new rt(.012,.012,.05,6),s);l.position.set(a*.06,.03,.02),e.add(l)})}else if(i==="fan"){const o=new _(new rt(.28,.28,.012,16,1,!1,-.5,1),n);o.rotation.x=Math.PI/2,o.position.y=.24,e.add(o);for(let r=0;r<5;r++){const a=new _(new Y(.008,.27,.008),s),c=-.5+r/4*1;a.position.set(Math.sin(c)*.13,.11+Math.cos(c)*.13,0),a.rotation.z=-c,e.add(a)}}else if(i==="float"){const o=new _(new Xt(.17,18,14),n);o.position.y=.19,e.add(o);const r=new _(new An(.17,.013,6,18),s);r.position.y=.19,r.rotation.x=Math.PI/2,e.add(r)}else if(i==="drum"){const o=new _(new rt(.16,.16,.2,16),n);o.position.y=.16,e.add(o);const r=new _(new rt(.155,.155,.012,16),Ki(16250086));r.position.y=.265,e.add(r);const a=new _(new An(.16,.014,6,20),s);a.position.y=.26,a.rotation.x=Math.PI/2,e.add(a)}else if(i==="reel"){[-.03,.03].forEach(r=>{const a=new _(new rt(.19,.19,.016,20),n);a.rotation.x=Math.PI/2,a.position.set(0,.22,r),e.add(a)});const o=new _(new rt(.05,.05,.08,12),s);o.rotation.x=Math.PI/2,o.position.y=.22,e.add(o);for(let r=0;r<3;r++){const a=new _(new Y(.3,.03,.012),s);a.position.y=.22,a.rotation.z=r/3*Math.PI,e.add(a)}}return e}let Ts=null;function NM(i){try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;Ts=Ts||new t,Ts.state==="suspended"&&Ts.resume();const e=Ts.currentTime;[880,1320].forEach((n,s)=>{const o=Ts.createOscillator(),r=Ts.createGain();o.type="sine",o.frequency.value=n*(1+i%12*.015);const a=e+s*.07;r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.16,a+.02),r.gain.exponentialRampToValueAtTime(1e-4,a+.34),o.connect(r),r.connect(Ts.destination),o.start(a),o.stop(a+.36)})}catch{}}function FM({onPick:i,onAllFound:t}={}){const e=new Set,n=[],s=[];let o=0,r=!1;function a(w,p,m,y,M){const T=new jt;T.position.set(p,m,y);const U=UM(w.kind,w.color);U.scale.setScalar(.75),T.add(U);const D=[];U.traverse(tt=>{tt.isMesh&&tt.material&&tt.material.emissiveIntensity!==void 0&&D.push(tt.material)});const I=new Vp(new eh({map:mm(),color:w.color,transparent:!0,blending:$o,depthWrite:!1,opacity:.32}));I.scale.setScalar(.8),I.position.y=.18,T.add(I),M.add(T);const B={def:w,group:T,glow:I,mats:D,baseY:m,phase:Math.random()*6.28,scene:M};return n.push(B),B}function c(w){w.scene.remove(w.group),w.group.traverse(m=>{m.isMesh&&m.geometry.dispose()});const p=n.indexOf(w);p>=0&&n.splice(p,1)}function l(w,p,m){const y=[];for(let M=0;M<14;M++){const T=new Vp(new eh({map:mm(),color:m,transparent:!0,blending:$o,depthWrite:!1,opacity:1})),U=Math.random()*Math.PI*2,D=.6+Math.random()*1.4;T.position.copy(p),T.scale.setScalar(.14+Math.random()*.1),T.userData.v=new N(Math.cos(U)*(.6+Math.random()),D,Math.sin(U)*(.6+Math.random())),w.add(T),y.push(T)}s.push({sprites:y,life:0})}function d(w){const p=w.group.position.clone();p.y+=.25;const m=w.scene,y=w.def.color;c(w),l(m,p,y),NM(e.size),e.has(w.def.id)||e.add(w.def.id),i&&i(w.def,e.size),e.size>=ea&&!r&&(r=!0,t&&t())}function h(w,p){rc.filter(m=>m.street).forEach(m=>{if(e.has(m.id))return;const y=p.places.get(m.street.near);if(!y)return;const M=y.entrance.x-y.center.x,T=y.entrance.z-y.center.z,U=Math.hypot(M,T)||1,D=M/U,I=T/U,B=y.entrance.x+D*2.6-I*m.street.side*3.4,tt=y.entrance.z+I*2.6+D*m.street.side*3.4,x=(p.heightAt(B,tt)||0)+.78;a(m,B,x,tt,w)})}function u(w,p){rc.filter(m=>m.place===w).forEach(m=>{if(e.has(m.id)||n.some(U=>U.def.id===m.id))return;const y=p.bounds,M=m.side*Math.max(1.2,y.maxX-1.9),T=y.minZ+m.depth*(y.maxZ-y.minZ);a(m,M,.78,T,p.scene)})}function f(w,p,m){o+=w;for(let y=n.length-1;y>=0;y--){const M=n[y];if(!(M.scene===m))continue;M.group.position.y=M.baseY+Math.sin(o*1.7+M.phase)*.07,M.group.rotation.y+=w*.9;const U=.55+.45*Math.sin(o*2.4+M.phase);M.glow.scale.setScalar(.72+U*.3),M.glow.material.opacity=.22+U*.22;for(const B of M.mats)B.emissiveIntensity=.34+U*.42;const D=M.group.position.x-p.x,I=M.group.position.z-p.z;D*D+I*I<1.15*1.15&&d(M)}for(let y=s.length-1;y>=0;y--){const M=s[y];M.life+=w;const T=M.life/.85;for(const U of M.sprites)U.position.addScaledVector(U.userData.v,w),U.userData.v.y-=w*2.2,U.material.opacity=Math.max(0,1-T);if(T>=1){for(const U of M.sprites)U.parent&&U.parent.remove(U),U.material.dispose();s.splice(y,1)}}}function g(w){e.clear(),(w||[]).forEach(p=>e.add(p));for(let p=n.length-1;p>=0;p--)e.has(n[p].def.id)&&c(n[p]);r=e.size>=ea}return{addStreet:h,addInterior:u,update:f,setFound:g,get found(){return e},get count(){return e.size},get items(){return rc},live:n}}function OM(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#2c5a72"),e.addColorStop(.5,"#356c85"),e.addColorStop(1,"#2a5468"),t.fillStyle=e,t.fillRect(0,0,256,256);for(let s=0;s<90;s++){const o=Math.random()*256,r=20+Math.random()*90,a=Math.random()*256;t.fillStyle=`rgba(255, 214, 160, ${.03+Math.random()*.09})`,t.fillRect(a,o,r,1.5+Math.random()*1.5)}const n=new rn(i);return n.colorSpace=ve,n.wrapS=n.wrapT=$e,n.repeat.set(18,18),n}function BM(){const i=new jt,t=new le({color:7031342,roughness:.85}),e=new le({color:14272676,roughness:.8}),n=new le({color:15918797,roughness:.95,side:Ye,emissive:16767392,emissiveIntensity:.12}),s=new _(new Y(2.2,.62,5.4),t);s.position.y=.2,i.add(s),[-1,1].forEach(f=>{const g=new _(new $n(1.05,1.6,8,1,!1,0,Math.PI),t);g.rotation.x=-Math.PI/2,g.rotation.y=Math.PI/2,g.position.set(0,.2,f*3.4),i.add(g)});const o=new _(new Y(1.9,.08,5),e);o.position.y=.52,i.add(o),[-1,1].forEach(f=>{const g=new _(new Y(.1,.16,5.2),e);g.position.set(f*1.1,.6,0),i.add(g)});const r=new _(new rt(.06,.08,6.4,8),t);r.position.set(0,3.6,-.6),i.add(r);const a=new _(new rt(.045,.045,4.6,6),t);a.position.set(0,5.2,-.9),a.rotation.z=.42,a.rotation.x=-.12,i.add(a);const c=new _(new Rn,n),l=new Rn;l.setAttribute("position",new Xe([0,6,-1.1,0,1.3,-1.6,-2,2.4,-1],3)),l.setIndex([0,1,2]),l.computeVertexNormals(),c.geometry=l,i.add(c);const d=new _(new Xt(.14,10,8),new le({color:16769968,emissive:16757575,emissiveIntensity:1.4}));d.position.set(0,1.5,-3),i.add(d);const h=new _(new rt(.04,.04,.9,6),t);h.position.set(0,1,-3),i.add(h);const u=new dn(16763274,8,9,2);return u.position.set(0,1.6,-3),i.add(u),i}function zM({scene:i,dockX:t,groundHeight:e=0}){const n=new _(new Ee(300,340),new le({map:OM(),roughness:.35,metalness:.25,color:10405592}));n.rotation.x=-Math.PI/2,n.position.set(t+140,e-.35,0),i.add(n);const s=new le({color:12428926,roughness:1}),o=new _(new Y(4,1.1,60),s);o.position.set(t-2,e-.2,0),i.add(o);const r=new le({color:8018490,roughness:.95}),a=new _(new Y(14,.25,3.2),r);a.position.set(t+5,e+.35,0),i.add(a);for(let w=0;w<4;w++)[-1,1].forEach(p=>{const m=new _(new rt(.13,.13,1.6,7),r);m.position.set(t+1.5+w*4,e+.1,p*1.5),i.add(m)});const c=BM();c.visible=!1,i.add(c);const l=new s1([new N(t+8,0,0),new N(t+26,0,6),new N(t+48,0,-18),new N(t+40,0,-52),new N(t+10,0,-46),new N(t+2,0,-8),new N(t+8,0,0)]);let d=0,h=!1;const u=42,f=new N,g=new N;return{get active(){return h},get dock(){return{x:t+5,z:0}},start(){h=!0,d=0,c.visible=!0,c.position.copy(l.getPoint(0)),c.position.y=e-.18},stop(){h=!1,c.visible=!1},update(w,p,m){if(!h)return null;d=Math.min(1,d+w/u),l.getPoint(d,f),l.getPoint(Math.min(1,d+.002),g),c.position.set(f.x,e-.18+Math.sin(performance.now()/900)*.04,f.z);const y=Math.atan2(g.x-f.x,g.z-f.z);c.rotation.y=y,c.rotation.z=Math.sin(performance.now()/1400)*.012;const M=new N(Math.sin(y),0,Math.cos(y)),T=c.position.y+.56;return p.position.set(f.x+M.x*.6,T,f.z+M.z*.6),p.rotation.y=y,m&&(m.position.set(f.x-M.x*1.1+M.z*.5,T,f.z-M.z*1.1-M.x*.5),m.rotation.y=y),d>=1?(h=!1,c.visible=!1,{done:!0}):{done:!1,progress:d}}}}await document.fonts.load("700 64px Tajawal").catch(()=>{});const Qe=i=>document.getElementById(i),p1="emyworld3d.save.v1",es=i=>Number(i).toLocaleString("ar-EG",{useGrouping:!1}),fe={coins:0,love:0,stopsDone:0,visited:[],found:[],inside:null,introSeen:!1};let Wr=!1;const nr=Qe("game"),zi=new cy({canvas:nr,antialias:!0,powerPreference:"high-performance"});zi.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));zi.setSize(window.innerWidth,window.innerHeight);zi.outputColorSpace=ve;zi.toneMapping=Em;zi.toneMappingExposure=1.12;zi.shadowMap.enabled=!0;zi.shadowMap.type=Sm;const Yn=new qn(58,window.innerWidth/window.innerHeight,.1,500),Je=new Ec;Je.background=new de(16238224);Je.fog=new rr(16238224,110,420);const Kr=new N(-.62,.3,-.72).normalize(),m1=new _(new Xt(320,32,20),new Ni({side:Zn,depthWrite:!1,uniforms:{top:{value:new de(3878758)},mid:{value:new de(13197662)},low:{value:new de(16758906)},bot:{value:new de(16769200)},sunDir:{value:Kr}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      }`}));Je.add(m1);const vc=new _(new Fi(7,32),new Ne({color:16774351,transparent:!0,opacity:.95,fog:!1,depthWrite:!1})),xc=new _(new Fi(15,32),new Ne({color:16756838,transparent:!0,opacity:.16,fog:!1,depthWrite:!1,blending:$o}));vc.renderOrder=-2;xc.renderOrder=-3;Je.add(xc);Je.add(vc);const kM=new Cc(16769725,11044703,1.75);Je.add(kM);const On=new Pc(16761466,2.4);On.position.copy(Kr).multiplyScalar(90);On.castShadow=!0;On.shadow.mapSize.set(1024,1024);On.shadow.camera.left=-42;On.shadow.camera.right=42;On.shadow.camera.top=42;On.shadow.camera.bottom=-42;On.shadow.camera.near=1;On.shadow.camera.far=220;On.shadow.bias=-8e-4;On.shadow.normalBias=.04;Je.add(On);Je.add(On.target);const g1=new Pc(10467040,.5);g1.position.set(30,18,40);Je.add(g1);const _1=new Pc(16760970,.95);_1.position.set(34,26,88);Je.add(_1);const nh=new jt,HM=new Ne({color:8215122,fog:!0}),gm=new Ne({color:6702399,fog:!0});for(let i=0;i<120;i++){const t=i/120*Math.PI*2+.11;if(Math.abs(Math.sin(t))<.2)continue;const e=260+i*29%9*18,n=8+i*37%22,s=9+i*13%16,o=new _(new Y(s,n,s),i%3===0?gm:HM);if(o.position.set(Math.cos(t)*e,n/2-1.5,Math.sin(t)*e),o.rotation.y=-t,nh.add(o),i%7===0){const r=new _(new rt(.9,1.5,n+14,8),gm);r.position.set(Math.cos(t)*e+6,(n+14)/2-1.5,Math.sin(t)*e),nh.add(r)}}Je.add(nh);const on=_M(Je),ho=FM({onPick:(i,t)=>{fe.found.push(i.id),Os(),ni(),os(`وجدت ${i.name} — ${es(t)} من ${es(ea)}`,3e3)},onAllFound:()=>{fe.unlockedRide=!0,ni(),os("لقيت التلاتة عشر كلهم! الفلوكة بقت مستنياك عند المرسى",5200)}});function Ch(i,{cast:t=!0}={}){i.traverse(e=>{if(!e.isMesh||e.name==="ground")return;(Array.isArray(e.material)?e.material:[e.material]).some(s=>s&&s.isMeshStandardMaterial)&&(e.castShadow=t,e.receiveShadow=!0)})}Ch(Je);await Promise.race([on.ready,new Promise(i=>setTimeout(i,5e3))]);ho.addStreet(Je,on);let ih=-1/0;on.places.forEach(i=>{ih=Math.max(ih,i.center.x)});const na=zM({scene:Je,dockX:ih+18}),kt=f1({height:1.49,girl:!1,skin:15318679,hair:4861984,top:8366296,lower:4082795,shoe:6243376}),me=f1({height:1.42,girl:!0,skin:15977124,hair:5978662,top:15312814,lower:15312814,shoe:8014386,bag:9133628,hairLength:.15});Je.add(kt.root);Je.add(me.root);Ch(kt.root);Ch(me.root);const wc=Math.PI/2,Li=new N(-20,.06,0);kt.root.position.copy(Li);kt.root.rotation.y=wc;me.root.position.set(Li.x+1.2,.12,Li.z+1.6);const ro=new jt,Lc=new _(new An(1.6,.1,8,30),new Ne({color:16767370,transparent:!0,opacity:.95}));Lc.rotation.x=-Math.PI/2;Lc.position.y=.16;const Ph=new _(new rt(.8,.8,8,14,1,!0),new Ne({color:16767370,transparent:!0,opacity:.14,side:Ye,depthWrite:!1}));Ph.position.y=4;ro.add(Lc,Ph);Je.add(ro);const Se={yaw:wc+Math.PI,pitch:.33,dist:10.5},hn=new N(Li.x,1.2,Li.z);let v1=-10,qo="third";const _i=new URLSearchParams(location.search);if(_i.has("px")){const i=parseFloat(_i.get("px")),t=parseFloat(_i.get("pz")),e=on.heightAt(i,t);kt.root.position.set(i,e,t),me.root.position.set(i+1.3,e,t+1.7),Se.yaw=parseFloat(_i.get("yaw")||"0"),Se.pitch=parseFloat(_i.get("pitch")||"0.33"),Se.dist=parseFloat(_i.get("dist")||"10.5"),hn.set(i,1.2,t),_i.has("pyaw")&&(kt.root.rotation.y=parseFloat(_i.get("pyaw")))}const _m=_i.has("pyaw")?parseFloat(_i.get("pyaw")):null;function hd(i){for(const t of on.colliders)if(i.x>t.minX-.4&&i.x<t.maxX+.4&&i.z>t.minZ-.4&&i.z<t.maxZ+.4)return!0;return!1}const $a={x:-14.45,z:-28.2},VM={living:{pos:[.2,1.55,1.9],target:[0,1.05,-6.2]},living_back:{pos:[5,1.55,-2.4],target:[-2,1.1,-6.6]},bedroom:{pos:[1.6,1.5,-10.7],target:[-5.2,1,-11.3]},bedroom_back:{pos:[-6.6,1.6,-12.6],target:[1.2,1.1,-9.8]},kitchen:{pos:[1.9,1.55,-7.9],target:[7.4,.95,-10.9]},kitchen_back:{pos:[6.2,1.55,-13.3],target:[2.2,1,-8.2]},bathroom:{pos:[-.9,1.6,-7.2],target:[-1.4,1.05,-9.6]},bathroom_in:{pos:[.3,1.6,-9.4],target:[-2.3,1.05,-7.4]},hall:{pos:[-3.6,1.6,6.5],target:[-7.4,1.35,4.7]},hall_back:{pos:[-5,1.6,4.2],target:[-3.3,1.5,7.9]},stairs:{pos:[1.2,1.7,-1],target:[6.8,3,-6]},emy_room:{pos:[6.9,5.5,-7.7],target:[6.2,5,-13.3]},emy_room_back:{pos:[4.5,5.5,-9],target:[1.4,5,-13.6]},emy_room_ward:{pos:[7.4,5.5,-11.2],target:[1.2,5,-7.4]},terrace:{pos:[0,5.4,-7.6],target:[-6,5,-11]},terrace_back:{pos:[-7.4,6.4,-7.7],target:[-2.8,5.1,-13.2]}};window.__views=Object.fromEntries(Object.entries(VM).map(([i,t])=>[i,{pos:[t.pos[0]+$a.x,t.pos[1],t.pos[2]+$a.z],target:[t.target[0]+$a.x,t.target[1],t.target[2]+$a.z]}]));window.__setView=i=>{const t=window.__views[i];return t?(window.__freeCam=t,i):"no view named "+i+"; have "+Object.keys(window.__views).join(",")};window.__clearView=()=>(window.__freeCam=null,"follow");function GM(i){if(window.__freeCam){const r=window.__freeCam;Yn.position.set(r.pos[0],r.pos[1],r.pos[2]),Yn.lookAt(r.target[0],r.target[1],r.target[2]),kt.root.visible=!1,me.root.visible=!1;return}if(qo==="first"){const r=kt.root.position.clone();r.y+=1.62;const a=new N(Math.sin(kt.root.rotation.y),0,Math.cos(kt.root.rotation.y));r.addScaledVector(a,.14),Yn.position.copy(r);const c=new N(-Math.sin(Se.yaw)*Math.cos(Se.pitch),-Math.sin(Se.pitch),-Math.cos(Se.yaw)*Math.cos(Se.pitch));Yn.lookAt(r.clone().add(c)),kt.root.visible=!1;return}kt.root.visible=!0;const t=(on.interiors||[]).find(r=>hn.x>r.minX&&hn.x<r.maxX&&hn.z>r.minZ&&hn.z<r.maxZ),e=t?Math.min(Se.dist,4.4):Se.dist,n=new N(Math.sin(Se.yaw)*Math.cos(Se.pitch),Math.sin(Se.pitch),Math.cos(Se.yaw)*Math.cos(Se.pitch)).multiplyScalar(e);let s=hn.clone().add(n);if(co==="street"){const r=n.clone().normalize();let a=null;for(let c=.22;c<=1.0001;c+=.04){const l=hn.clone().add(r.clone().multiplyScalar(e*c));if(hd(l))break;a=l}a?s=a:(s=hn.clone().add(r.clone().multiplyScalar(e*.22)),s.y=hn.y+.9)}if(s.y=Math.max(s.y,1),t&&(s.x=ts.clamp(s.x,t.minX+.45,t.maxX-.45),s.z=ts.clamp(s.z,t.minZ+.45,t.maxZ-.45),s.y=Math.min(s.y,t.ceilY-.3)),co==="interior"&&Mi){const r=Mi.bounds,a=ts.clamp(s.x,r.minX+.4,r.maxX-.4),c=ts.clamp(s.z,r.minZ+.4,r.maxZ-.4),l=Math.hypot(s.x-a,s.z-c);s.x=a,s.z=c,s.y=Math.min(s.y+l*.45,3.9)}if(hd(s)){const r=s.clone().sub(hn),a=r.length();if(a>.001){r.divideScalar(a);for(let c=a;c>.5;c-=.15){const l=hn.clone().add(r.clone().multiplyScalar(c));if(!hd(l)){s=l;break}}}}const o=1-Math.pow(.0015,i);Yn.position.lerp(s,o),Yn.lookAt(hn)}const is={x:0,y:0,active:!1},vi=new Set,Yo=Qe("joyBase"),WM=Qe("joyKnob");let yc=null,sh={x:0,y:0};const Vr=46;function x1(i,t){WM.style.transform=`translate(${i}px, ${t}px)`}Yo.addEventListener("pointerdown",i=>{yc=i.pointerId;const t=Yo.getBoundingClientRect();sh={x:t.left+t.width/2,y:t.top+t.height/2},Yo.setPointerCapture(i.pointerId),y1(i),i.preventDefault()});Yo.addEventListener("pointermove",i=>{i.pointerId===yc&&y1(i)});function w1(i){i.pointerId===yc&&(yc=null,is.x=0,is.y=0,is.active=!1,x1(0,0))}Yo.addEventListener("pointerup",w1);Yo.addEventListener("pointercancel",w1);function y1(i){let t=i.clientX-sh.x,e=i.clientY-sh.y;const n=Math.hypot(t,e);n>Vr&&(t=t/n*Vr,e=e/n*Vr),x1(t,e),is.x=t/Vr,is.y=-e/Vr,is.active=!0}let ia=null,ac={x:0,y:0};nr.addEventListener("pointerdown",i=>{ia=i.pointerId,ac={x:i.clientX,y:i.clientY},nr.setPointerCapture(i.pointerId)});nr.addEventListener("pointermove",i=>{if(i.pointerId!==ia)return;const t=i.clientX-ac.x,e=i.clientY-ac.y;ac={x:i.clientX,y:i.clientY},Se.yaw-=t*.006,Se.pitch=ts.clamp(Se.pitch+e*.004,.08,1),v1=performance.now()/1e3});nr.addEventListener("pointerup",i=>{i.pointerId===ia&&(ia=null)});nr.addEventListener("pointercancel",()=>{ia=null});window.addEventListener("keydown",i=>vi.add(i.key.toLowerCase()));window.addEventListener("keyup",i=>vi.delete(i.key.toLowerCase()));function XM(i,t,e){for(const n of e){const s=n.minX-t,o=n.maxX+t,r=n.minZ-t,a=n.maxZ+t;if(i.x>s&&i.x<o&&i.z>r&&i.z<a){const c=i.x-s,l=o-i.x,d=i.z-r,h=a-i.z,u=Math.min(c,l,d,h);u===c?i.x=s:u===l?i.x=o:u===d?i.z=r:i.z=a}}}let vm=null;function os(i,t=3600){const e=Qe("toast");e.textContent=i,e.classList.remove("hidden"),clearTimeout(vm),vm=setTimeout(()=>e.classList.add("hidden"),t)}function Os(){Qe("coins").textContent=es(fe.coins),Qe("stops").textContent=`محطة ${es(fe.stopsDone)} / ١٣`;const i=fe.love>=15?3:fe.love>=10?2:fe.love>=5?1:0;Qe("love").textContent=`القرب: ${Ii.loveTiers[i]}`,Qe("found").textContent=`${es(fe.found.length)} / ${es(ea)}`}function Ds(i,t){const e=Qe("actionBtn");if(!i){e.classList.add("hidden"),e.onclick=null;return}e.textContent=i,e.classList.remove("hidden"),e.onclick=t}function ni(){if(Wr)try{localStorage.setItem(p1,JSON.stringify({v:1,coins:fe.coins,love:fe.love,stopsDone:fe.stopsDone,visited:fe.visited,found:fe.found,x:kt.root.position.x,z:kt.root.position.z,inside:fe.inside,cam:qo,introSeen:fe.introSeen,savedAt:Date.now()}))}catch{}}function qM(){try{const i=localStorage.getItem(p1);if(!i)return null;const t=JSON.parse(i);return!t||t.v!==1?null:t}catch{return null}}function YM(i){fe.coins=i.coins||0,fe.love=i.love||0,fe.stopsDone=i.stopsDone||0,fe.visited=Array.isArray(i.visited)?i.visited.slice():[],fe.found=Array.isArray(i.found)?i.found.slice():[],ho.setFound(fe.found),fe.introSeen=!!i.introSeen,i.cam&&S1(i.cam,!0),typeof i.x=="number"&&typeof i.z=="number"&&(kt.root.position.set(i.x,on.heightAt(i.x,i.z),i.z),me.root.position.set(i.x+1.2,on.heightAt(i.x+1.2,i.z+1.4),i.z+1.4),hn.set(i.x,1.2,i.z)),Os(),i.inside&&Ah(i.inside)&&Lh(i.inside,!0)}function $M(){fe.coins=0,fe.love=0,fe.stopsDone=0,fe.visited=[],fe.found=[],ho.setFound([]),kt.root.position.copy(Li),me.root.position.set(Li.x+1.2,.12,Li.z+1.6),hn.set(Li.x,1.2,Li.z),kt.root.rotation.y=wc,Se.yaw=wc+Math.PI,Os()}function xm({title:i,lines:t=[],buttons:e=[]}){Qe("ovTitle").textContent=i;const n=Qe("ovLines");n.innerHTML="",t.forEach(o=>{const r=document.createElement("p");r.className="line",r.textContent=o,n.appendChild(r)});const s=Qe("ovButtons");s.innerHTML="",e.forEach(o=>{const r=document.createElement("button");r.className=o.cls||"primary",r.textContent=o.label,r.onclick=o.onClick,s.appendChild(r)}),Qe("overlay").classList.remove("hidden")}function Za(){Qe("overlay").classList.add("hidden")}function ZM(){const i=Qe("placesList");i.innerHTML="";let t=null,e=null;if(fe.inside)t=fe.inside,e="in";else{let s=1/0;Ls.forEach(o=>{const r=on.places.get(o.id);if(!r)return;const a=Math.hypot(r.entrance.x-kt.root.position.x,r.entrance.z-kt.root.position.z);a<s&&(s=a,t=o.id)}),e=s<3?"in":"near"}let n=null;if(Ls.forEach(s=>{const o=s.id===t,r=document.createElement("button");r.className="place-item"+(fe.visited.includes(s.id)?" done":"")+(o?e==="in"?" here":" near":""),o&&(n=r);const a=document.createElement("span");if(a.textContent=s.name,o){const l=document.createElement("span");l.className="hereTag",l.textContent=e==="in"?"إنت هنا":"أقرب مكان ليك",a.appendChild(l)}const c=document.createElement("span");c.className="num",c.textContent=s.tour?es(s.tour):"•",r.appendChild(a),r.appendChild(c),r.onclick=()=>{Qe("placesPanel").classList.add("hidden"),fe.inside&&Dc(!0);const l=on.places.get(s.id);kt.root.position.set(l.entrance.x,on.heightAt(l.entrance.x,l.entrance.z),l.entrance.z),me.root.position.set(l.entrance.x+1.5,.12,l.entrance.z+1.6),hn.set(l.entrance.x,1.2,l.entrance.z),Ih(l,l.entrance.x,l.entrance.z),os(s.blurb,5200),ni()},i.appendChild(r)}),n){const s=i.getBoundingClientRect(),o=n.getBoundingClientRect();(o.top<s.top||o.bottom>s.bottom)&&(i.scrollTop+=o.top-s.top-i.clientHeight/2+o.height/2)}}Qe("placesBtn").onclick=()=>{Qe("placesPanel").classList.remove("hidden"),ZM()};Qe("closePlaces").onclick=()=>Qe("placesPanel").classList.add("hidden");const ud=new Map;let Mi=null,co="street";function Ih(i,t,e){const n=i.center.x-t,s=i.center.z-e;!n&&!s||(kt.root.rotation.y=Math.atan2(n,s),Se.yaw=Math.atan2(-n,-s))}function Lh(i,t=!1){const e=Ah(i);if(!e)return;if(!ud.has(i)){const s=DM(e);ho.addInterior(i,s),ud.set(i,s)}const n=ud.get(i);Mi=n,co="interior",fe.inside=i,Je.remove(kt.root),Je.remove(me.root),Je.remove(ro),n.scene.add(kt.root),n.scene.add(me.root),kt.root.position.set(0,0,1.6),kt.root.rotation.y=Math.PI,me.root.position.set(1.7,0,2.7),hn.set(0,1.6,1.6),Se.dist=n.camDist||11,Se.yaw=0,Se.pitch=.33,Qe("exitBtn").classList.remove("hidden"),Ds(null),t||os(e.blurb,4200),ni()}function Dc(i=!1){const t=fe.inside;if(!t)return;const e=on.places.get(t);Mi.scene.remove(kt.root),Mi.scene.remove(me.root),Je.add(kt.root),Je.add(me.root),Je.add(ro),kt.root.position.set(e.entrance.x,on.heightAt(e.entrance.x,e.entrance.z),e.entrance.z+2.2),me.root.position.set(e.entrance.x+1.5,.12,e.entrance.z+2.4),hn.set(e.entrance.x,1.2,e.entrance.z),Ih(e,e.entrance.x,e.entrance.z+2.2),Se.dist=11,co="street",fe.inside=null,Mi=null,Qe("exitBtn").classList.add("hidden"),Ds(null),i||ni()}Qe("exitBtn").onclick=()=>Dc(!1);function M1(){na.active||(co==="interior"&&Dc(!0),na.start(),Se.yaw=-Math.PI/2,Se.pitch=.26,Se.dist=9.5,os("الفلوكة بقت ليك — اتفرج على البلد من المية",4600))}function KM(){const i=on.places.get("nile");i&&(kt.root.position.set(i.entrance.x,on.heightAt(i.entrance.x,i.entrance.z),i.entrance.z+2.2),me.root.position.set(i.entrance.x+1.5,.12,i.entrance.z+2.4),hn.set(i.entrance.x,1.2,i.entrance.z),Ih(i,i.entrance.x,i.entrance.z+2.2),Se.dist=11,os("وصلنا المرسى تاني",3600),ni())}function S1(i,t){qo=i==="first"?"first":"third",kt.root.visible=qo==="third",Qe("camBtn").textContent=qo==="third"?"أول شخص":"خلف الشخص",t||ni()}Qe("camBtn").onclick=()=>S1(qo==="third"?"first":"third",!1);function JM(){return Jy.find(i=>!fe.visited.includes(i.id))||null}function jM(i){if(fe.visited.includes(i.id))return;fe.visited.push(i.id),fe.stopsDone=fe.visited.length,fe.coins+=5,Os();const t=13-fe.stopsDone;os(`محطة ${es(i.tour)}: ${i.name} — ٥ عملات${t>0?` · فاضل ${es(t)}`:" · خلصت الجولة!"}`,4200),ni()}const Rs=new N;let wm=0,Ka=0,fd=0;function b1(){let i=is.x,t=is.y,e=Math.hypot(i,t);return e<.12&&(i=(vi.has("d")||vi.has("arrowright")?1:0)-(vi.has("a")||vi.has("arrowleft")?1:0),t=(vi.has("w")||vi.has("arrowup")?1:0)-(vi.has("s")||vi.has("arrowdown")?1:0),e=Math.hypot(i,t)),{ix:i,iy:t,mag:e}}function Jr(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}function cc(i,t,e,n,s,o){i.root.position.x+=t.x*e*n,i.root.position.z+=t.z*e*n,XM(i.root.position,.34,s),i.root.position.y=o(i.root.position.x,i.root.position.z);const r=Math.atan2(t.x,t.z);i.root.rotation.y=Jr(i.root.rotation.y,r,Math.min(1,n*12))}function QM(i){const{ix:t,iy:e,mag:n}=b1(),s=n>.12;let o=!1;if(s){const l=t/n,d=e/n,h=new N(-Math.sin(Se.yaw),0,-Math.cos(Se.yaw)),u=new N(Math.cos(Se.yaw),0,-Math.sin(Se.yaw));Rs.copy(h).multiplyScalar(d).add(u.clone().multiplyScalar(l)).normalize(),o=n>.86||vi.has("shift");const f=o?5.2:2.3;cc(kt,Rs,f,i,on.colliders,on.heightAt),kt.play(o?"run":"walk"),kt.mixer.timeScale=ts.clamp(f/(o?3.23:1.6),.7,1.9),fd+=f*i,performance.now()/1e3-v1>1.1&&(Se.yaw=Jr(Se.yaw,kt.root.rotation.y+Math.PI,Math.min(1,i*1.4)));const g=new N(-Rs.x,0,-Rs.z).multiplyScalar(.35),w=new N(Rs.z,0,-Rs.x).multiplyScalar(.5),p=kt.root.position.clone().add(g).add(w),m=p.clone().sub(me.root.position);m.y=0;const y=m.length();if(y>14)me.root.position.set(p.x,kt.root.position.y,p.z),me.play("idle");else if(y>.35){const M=m.normalize(),T=Math.min(f*1.15,6.2);cc(me,M,T,i,on.colliders,on.heightAt),me.play(o?"run":"walk"),me.mixer.timeScale=me.current==="run"?1.05:.95+Math.min(n,1)*.35}else me.play("idle"),me.root.rotation.y=Jr(me.root.rotation.y,kt.root.rotation.y,Math.min(1,i*4));Ka+=i,Ka>17&&(Ka=0,os(Ii.emyLines[wm%Ii.emyLines.length],4200),wm+=1)}else{kt.play("idle");const l=new N(Math.sin(kt.root.rotation.y),0,Math.cos(kt.root.rotation.y)),d=kt.root.position.clone().add(l.clone().multiplyScalar(-.35)).add(new N(l.z,0,-l.x).multiplyScalar(.5)),h=d.clone().sub(me.root.position);h.y=0;const u=h.length();if(u>8)me.root.position.set(d.x,kt.root.position.y,d.z),me.root.rotation.y=kt.root.rotation.y,me.play("idle");else if(u>.26){const f=h.normalize();cc(me,f,1.9,i,on.colliders,on.heightAt),me.play("walk"),me.mixer.timeScale=1.15}else me.play("idle"),me.root.rotation.y=Jr(me.root.rotation.y,kt.root.rotation.y,Math.min(1,i*4));Ka=0}hn.lerp(new N(kt.root.position.x,kt.root.position.y+1.25,kt.root.position.z),Math.min(1,i*8));const r=JM();if(r){const l=on.places.get(r.id);ro.position.set(l.entrance.x,.12,l.entrance.z);const d=1+Math.sin(fd*1.6)*.06;Lc.scale.setScalar(d),Ph.material.opacity=.1+Math.sin(fd*1.6)*.03,ro.visible=!0}else ro.visible=!1;let a=null,c=1e9;for(const l of Ls){const d=on.places.get(l.id),h=Math.hypot(d.entrance.x-kt.root.position.x,d.entrance.z-kt.root.position.z);h<12&&h<c&&(c=h,a={place:l,spot:d})}a?(c<9&&jM(a.place),a.place.id==="villa"?Ds(null):Ds(a.place.enterLabel,()=>Lh(a.place.id))):Ds(null),ho.update(i,kt.root.position,Je),on.update(i)}function tS(i){const{ix:t,iy:e,mag:n}=b1();if(n>.12){const c=t/n,l=e/n,d=new N(-Math.sin(Se.yaw),0,-Math.cos(Se.yaw)),h=new N(Math.cos(Se.yaw),0,-Math.sin(Se.yaw));Rs.copy(d).multiplyScalar(l).add(h.clone().multiplyScalar(c)).normalize();const u=2.4,f=kt.root.position.clone();cc(kt,Rs,u,i,[],()=>0);const g=Mi.bounds;kt.root.position.x=ts.clamp(kt.root.position.x,g.minX,g.maxX),kt.root.position.z=ts.clamp(kt.root.position.z,g.minZ,g.maxZ-1.6),kt.play("walk"),kt.mixer.timeScale=ts.clamp(u/1.6,.7,1.9);const w=f.clone().sub(me.root.position);if(w.y=0,w.length()>.5){const p=w.normalize();me.root.position.addScaledVector(p,Math.min(u*1.1,4)*i),me.root.rotation.y=Jr(me.root.rotation.y,Math.atan2(p.x,p.z),Math.min(1,i*10)),me.play("walk")}else me.play("idle")}else kt.play("idle"),me.play("idle");hn.lerp(new N(kt.root.position.x,kt.root.position.y+1.15,kt.root.position.z),Math.min(1,i*8));const o=Mi.hotspot,r=Math.hypot(kt.root.position.x-o.x,kt.root.position.z-o.z),a=Ah(fe.inside);r<o.r+.8?fe.inside==="nile"&&fe.found.length>=ea?Ds("اركب الفلوكة",()=>M1()):Ds(a.hotspotLabel,()=>{fe.coins+=2,fe.love+=1,Os(),os(`${a.hotspotLabel} — +٢ عملة`,3200),ni()}):Ds(Ii.exit,()=>Dc(!1)),ho.update(i,kt.root.position,Mi.scene),Mi.update(i)}const eS=new Oy;let ym=!1;function E1(){const i=Math.min(eS.getDelta(),.05);if(na.active){const e=na.update(i,kt.root,me.root);hn.lerp(new N(kt.root.position.x,kt.root.position.y+1.15,kt.root.position.z),Math.min(1,i*8)),kt.play("idle"),me.play("idle"),e&&e.done&&KM()}else co==="street"?QM(i):tS(i);_m!==null&&(kt.root.rotation.y=_m),GM(i),kt.mixer.update(i),me.mixer.update(i);const t=kt.root.position;On.position.copy(t).addScaledVector(Kr,90),On.target.position.copy(t),On.target.updateMatrixWorld(),m1.position.copy(Yn.position),xc.position.copy(Yn.position).addScaledVector(Kr,300),vc.position.copy(Yn.position).addScaledVector(Kr,300),xc.lookAt(Yn.position),vc.lookAt(Yn.position),zi.render(co==="street"?Je:Mi.scene,Yn),ym||(ym=!0,Qe("loading").classList.add("hidden"),nS()),requestAnimationFrame(E1)}function nS(){if(_i.has("px")){Za(),fe.introSeen=!0,Wr=!0,Os();return}const i=qM();i&&i.introSeen?xm({title:Ii.resume,lines:[],buttons:[{label:Ii.resumeYes,cls:"primary",onClick:()=>{Za(),Wr=!0,YM(i)}},{label:Ii.resumeNo,cls:"ghost",onClick:()=>{Za(),$M(),fe.introSeen=!0,Wr=!0,ni()}}]}):xm({title:Ii.title,lines:Ii.intro,buttons:[{label:Ii.start,cls:"primary",onClick:()=>{Za(),fe.introSeen=!0,Wr=!0,ni()}}]}),Os()}window.__dbg={player:kt,emy:me,cam:Se,camera:Yn,scene:Je,renderer:zi,input:is,enterPlace:Lh,collectibles:ho,ride:na,startRide:M1,state:fe,exitPlace:typeof exitPlace=="function"?exitPlace:null};window.addEventListener("resize",()=>{Yn.aspect=window.innerWidth/window.innerHeight,Yn.updateProjectionMatrix(),zi.setSize(window.innerWidth,window.innerHeight)});document.addEventListener("visibilitychange",()=>{document.hidden&&ni()});window.addEventListener("pagehide",ni);Os();E1();
