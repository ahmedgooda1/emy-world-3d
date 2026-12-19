(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qh="169",I2=0,Dp=1,L2=2,d1=1,h1=2,Ps=3,mo=0,ci=1,Ce=2,ho=0,Rr=1,Dr=2,Up=3,Np=4,D2=5,zo=100,U2=101,N2=102,F2=103,O2=104,B2=200,z2=201,k2=202,H2=203,th=204,eh=205,V2=206,G2=207,W2=208,X2=209,q2=210,Y2=211,$2=212,Z2=213,K2=214,nh=0,ih=1,sh=2,Ur=3,oh=4,rh=5,ah=6,ch=7,u1=0,J2=1,j2=2,uo=0,Q2=1,tg=2,eg=3,f1=4,ng=5,ig=6,sg=7,p1=300,Nr=301,Fr=302,lh=303,dh=304,dl=306,Xe=1e3,Jn=1001,hh=1002,mi=1003,og=1004,oc=1005,qi=1006,ld=1007,Ho=1008,Fs=1009,m1=1010,g1=1011,Ba=1012,Yh=1013,Go=1014,ls=1015,Vr=1016,$h=1017,Zh=1018,Or=1020,_1=35902,x1=1021,v1=1022,$i=1023,w1=1024,y1=1025,Cr=1026,Br=1027,Kh=1028,Jh=1029,M1=1030,jh=1031,Qh=1033,zc=33776,kc=33777,Hc=33778,Vc=33779,uh=35840,fh=35841,ph=35842,mh=35843,gh=36196,_h=37492,xh=37496,vh=37808,wh=37809,yh=37810,Mh=37811,Sh=37812,bh=37813,Eh=37814,Th=37815,Ah=37816,Rh=37817,Ch=37818,Ph=37819,Ih=37820,Lh=37821,Gc=36492,Dh=36494,Uh=36495,S1=36283,Nh=36284,Fh=36285,Oh=36286,rg=2200,ag=2201,cg=2202,Jc=2300,Bh=2301,dd=2302,Er=2400,Tr=2401,jc=2402,tu=2500,lg=2501,dg=3200,hg=3201,b1=0,ug=1,lo="",ve="srgb",xo="srgb-linear",eu="display-p3",hl="display-p3-linear",Qc="linear",rn="srgb",tl="rec709",el="p3",or=7680,Fp=519,fg=512,pg=513,mg=514,E1=515,gg=516,_g=517,xg=518,vg=519,zh=35044,Op="300 es",Is=2e3,nl=2001;class Xo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bp=1234567;const Ia=Math.PI/180,zr=180/Math.PI;function ds(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Yn[i&255]+Yn[i>>8&255]+Yn[i>>16&255]+Yn[i>>24&255]+"-"+Yn[t&255]+Yn[t>>8&255]+"-"+Yn[t>>16&15|64]+Yn[t>>24&255]+"-"+Yn[e&63|128]+Yn[e>>8&255]+"-"+Yn[e>>16&255]+Yn[e>>24&255]+Yn[n&255]+Yn[n>>8&255]+Yn[n>>16&255]+Yn[n>>24&255]).toLowerCase()}function Nn(i,t,e){return Math.max(t,Math.min(e,i))}function nu(i,t){return(i%t+t)%t}function wg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function yg(i,t,e){return i!==t?(e-i)/(t-i):0}function La(i,t,e){return(1-e)*i+e*t}function Mg(i,t,e,n){return La(i,t,1-Math.exp(-e*n))}function Sg(i,t=1){return t-Math.abs(nu(i,t*2)-t)}function bg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Eg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Tg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ag(i,t){return i+Math.random()*(t-i)}function Rg(i){return i*(.5-Math.random())}function Cg(i){i!==void 0&&(Bp=i);let t=Bp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Pg(i){return i*Ia}function Ig(i){return i*zr}function Lg(i){return(i&i-1)===0&&i!==0}function Dg(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Ug(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ng(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),d=r((t+n)/2),h=o((t-n)/2),u=r((t-n)/2),p=o((n-t)/2),x=r((n-t)/2);switch(s){case"XYX":i.set(a*d,c*h,c*u,a*l);break;case"YZY":i.set(c*u,a*d,c*h,a*l);break;case"ZXZ":i.set(c*h,c*u,a*d,a*l);break;case"XZX":i.set(a*d,c*x,c*p,a*l);break;case"YXY":i.set(c*p,a*d,c*x,a*l);break;case"ZYZ":i.set(c*x,c*p,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Yi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ls={DEG2RAD:Ia,RAD2DEG:zr,generateUUID:ds,clamp:Nn,euclideanModulo:nu,mapLinear:wg,inverseLerp:yg,lerp:La,damp:Mg,pingpong:Sg,smoothstep:bg,smootherstep:Eg,randInt:Tg,randFloat:Ag,randFloatSpread:Rg,seededRandom:Cg,degToRad:Pg,radToDeg:Ig,isPowerOfTwo:Lg,ceilPowerOfTwo:Dg,floorPowerOfTwo:Ug,setQuaternionFromProperEuler:Ng,normalize:Ye,denormalize:Yi};class Vt{constructor(t=0,e=0){Vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ye{constructor(t,e,n,s,o,r,a,c,l){ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],d=n[4],h=n[7],u=n[2],p=n[5],x=n[8],w=s[0],f=s[3],m=s[6],y=s[1],v=s[4],b=s[7],C=s[2],I=s[5],P=s[8];return o[0]=r*w+a*y+c*C,o[3]=r*f+a*v+c*I,o[6]=r*m+a*b+c*P,o[1]=l*w+d*y+h*C,o[4]=l*f+d*v+h*I,o[7]=l*m+d*b+h*P,o[2]=u*w+p*y+x*C,o[5]=u*f+p*v+x*I,o[8]=u*m+p*b+x*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*r*d-e*a*l-n*o*d+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=d*r-a*l,u=a*c-d*o,p=l*o-r*c,x=e*h+n*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/x;return t[0]=h*w,t[1]=(s*l-d*n)*w,t[2]=(a*n-s*r)*w,t[3]=u*w,t[4]=(d*e-s*c)*w,t[5]=(s*o-a*e)*w,t[6]=p*w,t[7]=(n*c-l*e)*w,t[8]=(r*e-n*o)*w,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(hd.makeScale(t,e)),this}rotate(t){return this.premultiply(hd.makeRotation(-t)),this}translate(t,e){return this.premultiply(hd.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const hd=new ye;function T1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function za(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Fg(){const i=za("canvas");return i.style.display="block",i}const zp={};function Wc(i){i in zp||(zp[i]=!0,console.warn(i))}function Og(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function Bg(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zg(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const kp=new ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Hp=new ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ma={[xo]:{transfer:Qc,primaries:tl,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[ve]:{transfer:rn,primaries:tl,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[hl]:{transfer:Qc,primaries:el,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Hp),fromReference:i=>i.applyMatrix3(kp)},[eu]:{transfer:rn,primaries:el,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Hp),fromReference:i=>i.applyMatrix3(kp).convertLinearToSRGB()}},kg=new Set([xo,hl]),We={enabled:!0,_workingColorSpace:xo,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!kg.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=ma[t].toReference,s=ma[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return ma[i].primaries},getTransfer:function(i){return i===lo?Qc:ma[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(ma[t].luminanceCoefficients)}};function Pr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ud(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let rr;class Hg{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rr===void 0&&(rr=za("canvas")),rr.width=t.width,rr.height=t.height;const n=rr.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=rr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=za("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Pr(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pr(e[n]/255)*255):e[n]=Pr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Vg=0;class A1{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(fd(s[r].image)):o.push(fd(s[r]))}else o=fd(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function fd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Hg.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Gg=0;class Wn extends Xo{constructor(t=Wn.DEFAULT_IMAGE,e=Wn.DEFAULT_MAPPING,n=Jn,s=Jn,o=qi,r=Ho,a=$i,c=Fs,l=Wn.DEFAULT_ANISOTROPY,d=lo){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=ds(),this.name="",this.source=new A1(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==p1)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xe:t.x=t.x-Math.floor(t.x);break;case Jn:t.x=t.x<0?0:1;break;case hh:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xe:t.y=t.y-Math.floor(t.y);break;case Jn:t.y=t.y<0?0:1;break;case hh:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Wn.DEFAULT_IMAGE=null;Wn.DEFAULT_MAPPING=p1;Wn.DEFAULT_ANISOTROPY=1;class qe{constructor(t=0,e=0,n=0,s=1){qe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],d=c[4],h=c[8],u=c[1],p=c[5],x=c[9],w=c[2],f=c[6],m=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-w)<.01&&Math.abs(x-f)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+w)<.1&&Math.abs(x+f)<.1&&Math.abs(l+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,b=(p+1)/2,C=(m+1)/2,I=(d+u)/4,P=(h+w)/4,B=(x+f)/4;return v>b&&v>C?v<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(v),s=I/n,o=P/n):b>C?b<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(b),n=I/s,o=B/s):C<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(C),n=P/o,s=B/o),this.set(n,s,o,e),this}let y=Math.sqrt((f-x)*(f-x)+(h-w)*(h-w)+(u-d)*(u-d));return Math.abs(y)<.001&&(y=1),this.x=(f-x)/y,this.y=(h-w)/y,this.z=(u-d)/y,this.w=Math.acos((l+p+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Wg extends Xo{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new qe(0,0,t,e),this.scissorTest=!1,this.viewport=new qe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Wn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new A1(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class go extends Wg{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class R1 extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mi,this.minFilter=mi,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Xg extends Wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mi,this.minFilter=mi,this.wrapR=Jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Us{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],d=n[s+2],h=n[s+3];const u=o[r+0],p=o[r+1],x=o[r+2],w=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h;return}if(a===1){t[e+0]=u,t[e+1]=p,t[e+2]=x,t[e+3]=w;return}if(h!==w||c!==u||l!==p||d!==x){let f=1-a;const m=c*u+l*p+d*x+h*w,y=m>=0?1:-1,v=1-m*m;if(v>Number.EPSILON){const C=Math.sqrt(v),I=Math.atan2(C,m*y);f=Math.sin(f*I)/C,a=Math.sin(a*I)/C}const b=a*y;if(c=c*f+u*b,l=l*f+p*b,d=d*f+x*b,h=h*f+w*b,f===1-a){const C=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=C,l*=C,d*=C,h*=C}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],h=o[r],u=o[r+1],p=o[r+2],x=o[r+3];return t[e]=a*x+d*h+c*p-l*u,t[e+1]=c*x+d*u+l*h-a*p,t[e+2]=l*x+d*p+a*u-c*h,t[e+3]=d*x-a*h-c*u-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),h=a(o/2),u=c(n/2),p=c(s/2),x=c(o/2);switch(r){case"XYZ":this._x=u*d*h+l*p*x,this._y=l*p*h-u*d*x,this._z=l*d*x+u*p*h,this._w=l*d*h-u*p*x;break;case"YXZ":this._x=u*d*h+l*p*x,this._y=l*p*h-u*d*x,this._z=l*d*x-u*p*h,this._w=l*d*h+u*p*x;break;case"ZXY":this._x=u*d*h-l*p*x,this._y=l*p*h+u*d*x,this._z=l*d*x+u*p*h,this._w=l*d*h-u*p*x;break;case"ZYX":this._x=u*d*h-l*p*x,this._y=l*p*h+u*d*x,this._z=l*d*x-u*p*h,this._w=l*d*h+u*p*x;break;case"YZX":this._x=u*d*h+l*p*x,this._y=l*p*h+u*d*x,this._z=l*d*x-u*p*h,this._w=l*d*h-u*p*x;break;case"XZY":this._x=u*d*h-l*p*x,this._y=l*p*h-u*d*x,this._z=l*d*x+u*p*h,this._w=l*d*h+u*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],d=e[6],h=e[10],u=n+a+h;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-c)*p,this._y=(o-l)*p,this._z=(r-s)*p}else if(n>a&&n>h){const p=2*Math.sqrt(1+n-a-h);this._w=(d-c)/p,this._x=.25*p,this._y=(s+r)/p,this._z=(o+l)/p}else if(a>h){const p=2*Math.sqrt(1+a-n-h);this._w=(o-l)/p,this._x=(s+r)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+h-n-a);this._w=(r-s)/p,this._x=(o+l)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Nn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+r*a+s*l-o*c,this._y=s*d+r*c+o*a-n*l,this._z=o*d+r*l+n*c-s*a,this._w=r*d-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-e;return this._w=p*r+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),h=Math.sin((1-e)*d)/l,u=Math.sin(e*d)/l;return this._w=r*h+this._w*u,this._x=n*h+this._x*u,this._y=s*h+this._y*u,this._z=o*h+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class H{constructor(t=0,e=0,n=0){H.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Vp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Vp.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),d=2*(a*e-o*s),h=2*(o*n-r*e);return this.x=e+c*l+r*h-a*d,this.y=n+c*d+a*l-o*h,this.z=s+c*h+o*d-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return pd.copy(this).projectOnVector(t),this.sub(pd)}reflect(t){return this.sub(pd.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pd=new H,Vp=new Us;class qo{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,Bi):Bi.fromBufferAttribute(o,r),Bi.applyMatrix4(t.matrixWorld),this.expandByPoint(Bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rc.copy(n.boundingBox)),rc.applyMatrix4(t.matrixWorld),this.union(rc)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bi),Bi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ga),ac.subVectors(this.max,ga),ar.subVectors(t.a,ga),cr.subVectors(t.b,ga),lr.subVectors(t.c,ga),Gs.subVectors(cr,ar),Ws.subVectors(lr,cr),Ao.subVectors(ar,lr);let e=[0,-Gs.z,Gs.y,0,-Ws.z,Ws.y,0,-Ao.z,Ao.y,Gs.z,0,-Gs.x,Ws.z,0,-Ws.x,Ao.z,0,-Ao.x,-Gs.y,Gs.x,0,-Ws.y,Ws.x,0,-Ao.y,Ao.x,0];return!md(e,ar,cr,lr,ac)||(e=[1,0,0,0,1,0,0,0,1],!md(e,ar,cr,lr,ac))?!1:(cc.crossVectors(Gs,Ws),e=[cc.x,cc.y,cc.z],md(e,ar,cr,lr,ac))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ys[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ys[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ys[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ys[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ys[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ys[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ys[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ys[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ys),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ys=[new H,new H,new H,new H,new H,new H,new H,new H],Bi=new H,rc=new qo,ar=new H,cr=new H,lr=new H,Gs=new H,Ws=new H,Ao=new H,ga=new H,ac=new H,cc=new H,Ro=new H;function md(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){Ro.fromArray(i,o);const a=s.x*Math.abs(Ro.x)+s.y*Math.abs(Ro.y)+s.z*Math.abs(Ro.z),c=t.dot(Ro),l=e.dot(Ro),d=n.dot(Ro);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const qg=new qo,_a=new H,gd=new H;class Xa{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):qg.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_a.subVectors(t,this.center);const e=_a.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_a,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(gd.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_a.copy(t.center).add(gd)),this.expandByPoint(_a.copy(t.center).sub(gd))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ms=new H,_d=new H,lc=new H,Xs=new H,xd=new H,dc=new H,vd=new H;class Yg{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ms)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ms.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ms.copy(this.origin).addScaledVector(this.direction,e),Ms.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_d.copy(t).add(e).multiplyScalar(.5),lc.copy(e).sub(t).normalize(),Xs.copy(this.origin).sub(_d);const o=t.distanceTo(e)*.5,r=-this.direction.dot(lc),a=Xs.dot(this.direction),c=-Xs.dot(lc),l=Xs.lengthSq(),d=Math.abs(1-r*r);let h,u,p,x;if(d>0)if(h=r*c-a,u=r*a-c,x=o*d,h>=0)if(u>=-x)if(u<=x){const w=1/d;h*=w,u*=w,p=h*(h+r*u+2*a)+u*(r*h+u+2*c)+l}else u=o,h=Math.max(0,-(r*u+a)),p=-h*h+u*(u+2*c)+l;else u=-o,h=Math.max(0,-(r*u+a)),p=-h*h+u*(u+2*c)+l;else u<=-x?(h=Math.max(0,-(-r*o+a)),u=h>0?-o:Math.min(Math.max(-o,-c),o),p=-h*h+u*(u+2*c)+l):u<=x?(h=0,u=Math.min(Math.max(-o,-c),o),p=u*(u+2*c)+l):(h=Math.max(0,-(r*o+a)),u=h>0?o:Math.min(Math.max(-o,-c),o),p=-h*h+u*(u+2*c)+l);else u=r>0?-o:o,h=Math.max(0,-(r*u+a)),p=-h*h+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(_d).addScaledVector(lc,u),p}intersectSphere(t,e){Ms.subVectors(t.center,this.origin);const n=Ms.dot(this.direction),s=Ms.dot(Ms)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),d>=0?(o=(t.min.y-u.y)*d,r=(t.max.y-u.y)*d):(o=(t.max.y-u.y)*d,r=(t.min.y-u.y)*d),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),h>=0?(a=(t.min.z-u.z)*h,c=(t.max.z-u.z)*h):(a=(t.max.z-u.z)*h,c=(t.min.z-u.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ms)!==null}intersectTriangle(t,e,n,s,o){xd.subVectors(e,t),dc.subVectors(n,t),vd.crossVectors(xd,dc);let r=this.direction.dot(vd),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Xs.subVectors(this.origin,t);const c=a*this.direction.dot(dc.crossVectors(Xs,dc));if(c<0)return null;const l=a*this.direction.dot(xd.cross(Xs));if(l<0||c+l>r)return null;const d=-a*Xs.dot(vd);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ue{constructor(t,e,n,s,o,r,a,c,l,d,h,u,p,x,w,f){Ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,d,h,u,p,x,w,f)}set(t,e,n,s,o,r,a,c,l,d,h,u,p,x,w,f){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=d,m[10]=h,m[14]=u,m[3]=p,m[7]=x,m[11]=w,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ue().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/dr.setFromMatrixColumn(t,0).length(),o=1/dr.setFromMatrixColumn(t,1).length(),r=1/dr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(o),h=Math.sin(o);if(t.order==="XYZ"){const u=r*d,p=r*h,x=a*d,w=a*h;e[0]=c*d,e[4]=-c*h,e[8]=l,e[1]=p+x*l,e[5]=u-w*l,e[9]=-a*c,e[2]=w-u*l,e[6]=x+p*l,e[10]=r*c}else if(t.order==="YXZ"){const u=c*d,p=c*h,x=l*d,w=l*h;e[0]=u+w*a,e[4]=x*a-p,e[8]=r*l,e[1]=r*h,e[5]=r*d,e[9]=-a,e[2]=p*a-x,e[6]=w+u*a,e[10]=r*c}else if(t.order==="ZXY"){const u=c*d,p=c*h,x=l*d,w=l*h;e[0]=u-w*a,e[4]=-r*h,e[8]=x+p*a,e[1]=p+x*a,e[5]=r*d,e[9]=w-u*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const u=r*d,p=r*h,x=a*d,w=a*h;e[0]=c*d,e[4]=x*l-p,e[8]=u*l+w,e[1]=c*h,e[5]=w*l+u,e[9]=p*l-x,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const u=r*c,p=r*l,x=a*c,w=a*l;e[0]=c*d,e[4]=w-u*h,e[8]=x*h+p,e[1]=h,e[5]=r*d,e[9]=-a*d,e[2]=-l*d,e[6]=p*h+x,e[10]=u-w*h}else if(t.order==="XZY"){const u=r*c,p=r*l,x=a*c,w=a*l;e[0]=c*d,e[4]=-h,e[8]=l*d,e[1]=u*h+w,e[5]=r*d,e[9]=p*h-x,e[2]=x*h-p,e[6]=a*d,e[10]=w*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose($g,t,Zg)}lookAt(t,e,n){const s=this.elements;return xi.subVectors(t,e),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),qs.crossVectors(n,xi),qs.lengthSq()===0&&(Math.abs(n.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),qs.crossVectors(n,xi)),qs.normalize(),hc.crossVectors(xi,qs),s[0]=qs.x,s[4]=hc.x,s[8]=xi.x,s[1]=qs.y,s[5]=hc.y,s[9]=xi.y,s[2]=qs.z,s[6]=hc.z,s[10]=xi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],d=n[1],h=n[5],u=n[9],p=n[13],x=n[2],w=n[6],f=n[10],m=n[14],y=n[3],v=n[7],b=n[11],C=n[15],I=s[0],P=s[4],B=s[8],k=s[12],_=s[1],M=s[5],U=s[9],D=s[13],z=s[2],q=s[6],G=s[10],nt=s[14],$=s[3],rt=s[7],mt=s[11],xt=s[15];return o[0]=r*I+a*_+c*z+l*$,o[4]=r*P+a*M+c*q+l*rt,o[8]=r*B+a*U+c*G+l*mt,o[12]=r*k+a*D+c*nt+l*xt,o[1]=d*I+h*_+u*z+p*$,o[5]=d*P+h*M+u*q+p*rt,o[9]=d*B+h*U+u*G+p*mt,o[13]=d*k+h*D+u*nt+p*xt,o[2]=x*I+w*_+f*z+m*$,o[6]=x*P+w*M+f*q+m*rt,o[10]=x*B+w*U+f*G+m*mt,o[14]=x*k+w*D+f*nt+m*xt,o[3]=y*I+v*_+b*z+C*$,o[7]=y*P+v*M+b*q+C*rt,o[11]=y*B+v*U+b*G+C*mt,o[15]=y*k+v*D+b*nt+C*xt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],d=t[2],h=t[6],u=t[10],p=t[14],x=t[3],w=t[7],f=t[11],m=t[15];return x*(+o*c*h-s*l*h-o*a*u+n*l*u+s*a*p-n*c*p)+w*(+e*c*p-e*l*u+o*r*u-s*r*p+s*l*d-o*c*d)+f*(+e*l*h-e*a*p-o*r*h+n*r*p+o*a*d-n*l*d)+m*(-s*a*d-e*c*h+e*a*u+s*r*h-n*r*u+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],h=t[9],u=t[10],p=t[11],x=t[12],w=t[13],f=t[14],m=t[15],y=h*f*l-w*u*l+w*c*p-a*f*p-h*c*m+a*u*m,v=x*u*l-d*f*l-x*c*p+r*f*p+d*c*m-r*u*m,b=d*w*l-x*h*l+x*a*p-r*w*p-d*a*m+r*h*m,C=x*h*c-d*w*c-x*a*u+r*w*u+d*a*f-r*h*f,I=e*y+n*v+s*b+o*C;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/I;return t[0]=y*P,t[1]=(w*u*o-h*f*o-w*s*p+n*f*p+h*s*m-n*u*m)*P,t[2]=(a*f*o-w*c*o+w*s*l-n*f*l-a*s*m+n*c*m)*P,t[3]=(h*c*o-a*u*o-h*s*l+n*u*l+a*s*p-n*c*p)*P,t[4]=v*P,t[5]=(d*f*o-x*u*o+x*s*p-e*f*p-d*s*m+e*u*m)*P,t[6]=(x*c*o-r*f*o-x*s*l+e*f*l+r*s*m-e*c*m)*P,t[7]=(r*u*o-d*c*o+d*s*l-e*u*l-r*s*p+e*c*p)*P,t[8]=b*P,t[9]=(x*h*o-d*w*o-x*n*p+e*w*p+d*n*m-e*h*m)*P,t[10]=(r*w*o-x*a*o+x*n*l-e*w*l-r*n*m+e*a*m)*P,t[11]=(d*a*o-r*h*o-d*n*l+e*h*l+r*n*p-e*a*p)*P,t[12]=C*P,t[13]=(d*w*s-x*h*s+x*n*u-e*w*u-d*n*f+e*h*f)*P,t[14]=(x*a*s-r*w*s-x*n*c+e*w*c+r*n*f-e*a*f)*P,t[15]=(r*h*s-d*a*s+d*n*c-e*h*c-r*n*u+e*a*u)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,d=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*r,0,l*c-s*a,d*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,d=r+r,h=a+a,u=o*l,p=o*d,x=o*h,w=r*d,f=r*h,m=a*h,y=c*l,v=c*d,b=c*h,C=n.x,I=n.y,P=n.z;return s[0]=(1-(w+m))*C,s[1]=(p+b)*C,s[2]=(x-v)*C,s[3]=0,s[4]=(p-b)*I,s[5]=(1-(u+m))*I,s[6]=(f+y)*I,s[7]=0,s[8]=(x+v)*P,s[9]=(f-y)*P,s[10]=(1-(u+w))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=dr.set(s[0],s[1],s[2]).length();const r=dr.set(s[4],s[5],s[6]).length(),a=dr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],zi.copy(this);const l=1/o,d=1/r,h=1/a;return zi.elements[0]*=l,zi.elements[1]*=l,zi.elements[2]*=l,zi.elements[4]*=d,zi.elements[5]*=d,zi.elements[6]*=d,zi.elements[8]*=h,zi.elements[9]*=h,zi.elements[10]*=h,e.setFromRotationMatrix(zi),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=Is){const c=this.elements,l=2*o/(e-t),d=2*o/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s);let p,x;if(a===Is)p=-(r+o)/(r-o),x=-2*r*o/(r-o);else if(a===nl)p=-r/(r-o),x=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=Is){const c=this.elements,l=1/(e-t),d=1/(n-s),h=1/(r-o),u=(e+t)*l,p=(n+s)*d;let x,w;if(a===Is)x=(r+o)*h,w=-2*h;else if(a===nl)x=o*h,w=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=w,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const dr=new H,zi=new Ue,$g=new H(0,0,0),Zg=new H(1,1,1),qs=new H,hc=new H,xi=new H,Gp=new Ue,Wp=new Us;class hs{constructor(t=0,e=0,n=0,s=hs.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],d=s[9],h=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Nn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,o),this._z=0);break;case"ZXY":this._x=Math.asin(Nn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-Nn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(Nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Nn(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wp.setFromEuler(this),this.setFromQuaternion(Wp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hs.DEFAULT_ORDER="XYZ";class C1{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Kg=0;const Xp=new H,hr=new Us,Ss=new Ue,uc=new H,xa=new H,Jg=new H,jg=new Us,qp=new H(1,0,0),Yp=new H(0,1,0),$p=new H(0,0,1),Zp={type:"added"},Qg={type:"removed"},ur={type:"childadded",child:null},wd={type:"childremoved",child:null};class Sn extends Xo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Sn.DEFAULT_UP.clone();const t=new H,e=new hs,n=new Us,s=new H(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new ye}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=Sn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new C1,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(qp,t)}rotateY(t){return this.rotateOnAxis(Yp,t)}rotateZ(t){return this.rotateOnAxis($p,t)}translateOnAxis(t,e){return Xp.copy(t).applyQuaternion(this.quaternion),this.position.add(Xp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qp,t)}translateY(t){return this.translateOnAxis(Yp,t)}translateZ(t){return this.translateOnAxis($p,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ss.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?uc.copy(t):uc.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ss.lookAt(xa,uc,this.up):Ss.lookAt(uc,xa,this.up),this.quaternion.setFromRotationMatrix(Ss),s&&(Ss.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Ss),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zp),ur.child=t,this.dispatchEvent(ur),ur.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Qg),wd.child=t,this.dispatchEvent(wd),wd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ss.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ss.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ss),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zp),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,t,Jg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xa,jg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];o(t.shapes,h)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),d=r(t.images),h=r(t.shapes),u=r(t.skeletons),p=r(t.animations),x=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),h.length>0&&(n.shapes=h),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function r(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Sn.DEFAULT_UP=new H(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ki=new H,bs=new H,yd=new H,Es=new H,fr=new H,pr=new H,Kp=new H,Md=new H,Sd=new H,bd=new H,Ed=new qe,Td=new qe,Ad=new qe;class Ni{constructor(t=new H,e=new H,n=new H){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ki.subVectors(t,e),s.cross(ki);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){ki.subVectors(s,e),bs.subVectors(n,e),yd.subVectors(t,e);const r=ki.dot(ki),a=ki.dot(bs),c=ki.dot(yd),l=bs.dot(bs),d=bs.dot(yd),h=r*l-a*a;if(h===0)return o.set(0,0,0),null;const u=1/h,p=(l*c-a*d)*u,x=(r*d-a*c)*u;return o.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Es)===null?!1:Es.x>=0&&Es.y>=0&&Es.x+Es.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,Es)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Es.x),c.addScaledVector(r,Es.y),c.addScaledVector(a,Es.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Ed.setScalar(0),Td.setScalar(0),Ad.setScalar(0),Ed.fromBufferAttribute(t,e),Td.fromBufferAttribute(t,n),Ad.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Ed,o.x),r.addScaledVector(Td,o.y),r.addScaledVector(Ad,o.z),r}static isFrontFacing(t,e,n,s){return ki.subVectors(n,e),bs.subVectors(t,e),ki.cross(bs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),bs.subVectors(this.a,this.b),ki.cross(bs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Ni.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Ni.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return Ni.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return Ni.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Ni.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;fr.subVectors(s,n),pr.subVectors(o,n),Md.subVectors(t,n);const c=fr.dot(Md),l=pr.dot(Md);if(c<=0&&l<=0)return e.copy(n);Sd.subVectors(t,s);const d=fr.dot(Sd),h=pr.dot(Sd);if(d>=0&&h<=d)return e.copy(s);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return r=c/(c-d),e.copy(n).addScaledVector(fr,r);bd.subVectors(t,o);const p=fr.dot(bd),x=pr.dot(bd);if(x>=0&&p<=x)return e.copy(o);const w=p*l-c*x;if(w<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(pr,a);const f=d*x-p*h;if(f<=0&&h-d>=0&&p-x>=0)return Kp.subVectors(o,s),a=(h-d)/(h-d+(p-x)),e.copy(s).addScaledVector(Kp,a);const m=1/(f+w+u);return r=w*m,a=u*m,e.copy(n).addScaledVector(fr,r).addScaledVector(pr,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const P1={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ys={h:0,s:0,l:0},fc={h:0,s:0,l:0};function Rd(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ie{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,We.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=We.workingColorSpace){return this.r=t,this.g=e,this.b=n,We.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=We.workingColorSpace){if(t=nu(t,1),e=Nn(e,0,1),n=Nn(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Rd(r,o,t+1/3),this.g=Rd(r,o,t),this.b=Rd(r,o,t-1/3)}return We.toWorkingColorSpace(this,s),this}setStyle(t,e=ve){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){const n=P1[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pr(t.r),this.g=Pr(t.g),this.b=Pr(t.b),this}copyLinearToSRGB(t){return this.r=ud(t.r),this.g=ud(t.g),this.b=ud(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return We.fromWorkingColorSpace($n.copy(this),t),Math.round(Nn($n.r*255,0,255))*65536+Math.round(Nn($n.g*255,0,255))*256+Math.round(Nn($n.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=We.workingColorSpace){We.fromWorkingColorSpace($n.copy(this),e);const n=$n.r,s=$n.g,o=$n.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const d=(a+r)/2;if(a===r)c=0,l=0;else{const h=r-a;switch(l=d<=.5?h/(r+a):h/(2-r-a),r){case n:c=(s-o)/h+(s<o?6:0);break;case s:c=(o-n)/h+2;break;case o:c=(n-s)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=We.workingColorSpace){return We.fromWorkingColorSpace($n.copy(this),e),t.r=$n.r,t.g=$n.g,t.b=$n.b,t}getStyle(t=ve){We.fromWorkingColorSpace($n.copy(this),t);const e=$n.r,n=$n.g,s=$n.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ys),this.setHSL(Ys.h+t,Ys.s+e,Ys.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ys),t.getHSL(fc);const n=La(Ys.h,fc.h,e),s=La(Ys.s,fc.s,e),o=La(Ys.l,fc.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const $n=new ie;ie.NAMES=P1;let t_=0;class Gr extends Xo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:t_++}),this.uuid=ds(),this.name="",this.type="Material",this.blending=Rr,this.side=mo,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=th,this.blendDst=eh,this.blendEquation=zo,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ie(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=or,this.stencilZFail=or,this.stencilZPass=or,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rr&&(n.blending=this.blending),this.side!==mo&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==th&&(n.blendSrc=this.blendSrc),this.blendDst!==eh&&(n.blendDst=this.blendDst),this.blendEquation!==zo&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ur&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fp&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==or&&(n.stencilFail=this.stencilFail),this.stencilZFail!==or&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==or&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Qt extends Gr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.combine=u1,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const _n=new H,pc=new Vt;class bi{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=zh,this.updateRanges=[],this.gpuType=ls,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pc.fromBufferAttribute(this,e),pc.applyMatrix3(t),this.setXY(e,pc.x,pc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix3(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyMatrix4(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.applyNormalMatrix(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_n.fromBufferAttribute(this,e),_n.transformDirection(t),this.setXYZ(e,_n.x,_n.y,_n.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Yi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array),o=Ye(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==zh&&(t.usage=this.usage),t}}class I1 extends bi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class L1 extends bi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ze extends bi{constructor(t,e,n){super(new Float32Array(t),e,n)}}let e_=0;const Ii=new Ue,Cd=new Sn,mr=new H,vi=new qo,va=new qo,Ln=new H;class On extends Xo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e_++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(T1(t)?L1:I1)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ye().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ii.makeRotationFromQuaternion(t),this.applyMatrix4(Ii),this}rotateX(t){return Ii.makeRotationX(t),this.applyMatrix4(Ii),this}rotateY(t){return Ii.makeRotationY(t),this.applyMatrix4(Ii),this}rotateZ(t){return Ii.makeRotationZ(t),this.applyMatrix4(Ii),this}translate(t,e,n){return Ii.makeTranslation(t,e,n),this.applyMatrix4(Ii),this}scale(t,e,n){return Ii.makeScale(t,e,n),this.applyMatrix4(Ii),this}lookAt(t){return Cd.lookAt(t),Cd.updateMatrix(),this.applyMatrix4(Cd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mr).negate(),this.translate(mr.x,mr.y,mr.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];e.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new Ze(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qo);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];vi.setFromBufferAttribute(o),this.morphTargetsRelative?(Ln.addVectors(this.boundingBox.min,vi.min),this.boundingBox.expandByPoint(Ln),Ln.addVectors(this.boundingBox.max,vi.max),this.boundingBox.expandByPoint(Ln)):(this.boundingBox.expandByPoint(vi.min),this.boundingBox.expandByPoint(vi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xa);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){const n=this.boundingSphere.center;if(vi.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];va.setFromBufferAttribute(a),this.morphTargetsRelative?(Ln.addVectors(vi.min,va.min),vi.expandByPoint(Ln),Ln.addVectors(vi.max,va.max),vi.expandByPoint(Ln)):(vi.expandByPoint(va.min),vi.expandByPoint(va.max))}vi.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)Ln.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(Ln));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)Ln.fromBufferAttribute(a,l),c&&(mr.fromBufferAttribute(t,l),Ln.add(mr)),s=Math.max(s,n.distanceToSquared(Ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bi(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let B=0;B<n.count;B++)a[B]=new H,c[B]=new H;const l=new H,d=new H,h=new H,u=new Vt,p=new Vt,x=new Vt,w=new H,f=new H;function m(B,k,_){l.fromBufferAttribute(n,B),d.fromBufferAttribute(n,k),h.fromBufferAttribute(n,_),u.fromBufferAttribute(o,B),p.fromBufferAttribute(o,k),x.fromBufferAttribute(o,_),d.sub(l),h.sub(l),p.sub(u),x.sub(u);const M=1/(p.x*x.y-x.x*p.y);isFinite(M)&&(w.copy(d).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(M),f.copy(h).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(M),a[B].add(w),a[k].add(w),a[_].add(w),c[B].add(f),c[k].add(f),c[_].add(f))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let B=0,k=y.length;B<k;++B){const _=y[B],M=_.start,U=_.count;for(let D=M,z=M+U;D<z;D+=3)m(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const v=new H,b=new H,C=new H,I=new H;function P(B){C.fromBufferAttribute(s,B),I.copy(C);const k=a[B];v.copy(k),v.sub(C.multiplyScalar(C.dot(k))).normalize(),b.crossVectors(I,k);const M=b.dot(c[B])<0?-1:1;r.setXYZW(B,v.x,v.y,v.z,M)}for(let B=0,k=y.length;B<k;++B){const _=y[B],M=_.start,U=_.count;for(let D=M,z=M+U;D<z;D+=3)P(t.getX(D+0)),P(t.getX(D+1)),P(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new bi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const s=new H,o=new H,r=new H,a=new H,c=new H,l=new H,d=new H,h=new H;if(t)for(let u=0,p=t.count;u<p;u+=3){const x=t.getX(u+0),w=t.getX(u+1),f=t.getX(u+2);s.fromBufferAttribute(e,x),o.fromBufferAttribute(e,w),r.fromBufferAttribute(e,f),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,w),l.fromBufferAttribute(n,f),a.add(d),c.add(d),l.add(d),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(w,c.x,c.y,c.z),n.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),o.fromBufferAttribute(e,u+1),r.fromBufferAttribute(e,u+2),d.subVectors(r,o),h.subVectors(s,o),d.cross(h),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ln.fromBufferAttribute(t,e),Ln.normalize(),t.setXYZ(e,Ln.x,Ln.y,Ln.z)}toNonIndexed(){function t(a,c){const l=a.array,d=a.itemSize,h=a.normalized,u=new l.constructor(c.length*d);let p=0,x=0;for(let w=0,f=c.length;w<f;w++){a.isInterleavedBufferAttribute?p=c[w]*a.data.stride+a.offset:p=c[w]*d;for(let m=0;m<d;m++)u[x++]=l[p++]}return new bi(u,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new On,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let d=0,h=l.length;d<h;d++){const u=l[d],p=t(u,n);c.push(p)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const p=l[h];d.push(p.toJSON(t.data))}d.length>0&&(s[c]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(e))}const o=t.morphAttributes;for(const l in o){const d=[],h=o[l];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,d=r.length;l<d;l++){const h=r[l];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jp=new Ue,Co=new Yg,mc=new Xa,jp=new H,gc=new H,_c=new H,xc=new H,Pd=new H,vc=new H,Qp=new H,wc=new H;class g extends Sn{constructor(t=new On,e=new Qt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){vc.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const d=a[c],h=o[c];d!==0&&(Pd.fromBufferAttribute(h,t),r?vc.addScaledVector(Pd,d):vc.addScaledVector(Pd.sub(e),d))}e.add(vc)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),mc.copy(n.boundingSphere),mc.applyMatrix4(o),Co.copy(t.ray).recast(t.near),!(mc.containsPoint(Co.origin)===!1&&(Co.intersectSphere(mc,jp)===null||Co.origin.distanceToSquared(jp)>(t.far-t.near)**2))&&(Jp.copy(o).invert(),Co.copy(t.ray).applyMatrix4(Jp),!(n.boundingBox!==null&&Co.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Co)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,d=o.attributes.uv1,h=o.attributes.normal,u=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(r))for(let x=0,w=u.length;x<w;x++){const f=u[x],m=r[f.materialIndex],y=Math.max(f.start,p.start),v=Math.min(a.count,Math.min(f.start+f.count,p.start+p.count));for(let b=y,C=v;b<C;b+=3){const I=a.getX(b),P=a.getX(b+1),B=a.getX(b+2);s=yc(this,m,t,n,l,d,h,I,P,B),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const x=Math.max(0,p.start),w=Math.min(a.count,p.start+p.count);for(let f=x,m=w;f<m;f+=3){const y=a.getX(f),v=a.getX(f+1),b=a.getX(f+2);s=yc(this,r,t,n,l,d,h,y,v,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let x=0,w=u.length;x<w;x++){const f=u[x],m=r[f.materialIndex],y=Math.max(f.start,p.start),v=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));for(let b=y,C=v;b<C;b+=3){const I=b,P=b+1,B=b+2;s=yc(this,m,t,n,l,d,h,I,P,B),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=f.materialIndex,e.push(s))}}else{const x=Math.max(0,p.start),w=Math.min(c.count,p.start+p.count);for(let f=x,m=w;f<m;f+=3){const y=f,v=f+1,b=f+2;s=yc(this,r,t,n,l,d,h,y,v,b),s&&(s.faceIndex=Math.floor(f/3),e.push(s))}}}}function n_(i,t,e,n,s,o,r,a){let c;if(t.side===ci?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===mo,a),c===null)return null;wc.copy(a),wc.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(wc);return l<e.near||l>e.far?null:{distance:l,point:wc.clone(),object:i}}function yc(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,gc),i.getVertexPosition(c,_c),i.getVertexPosition(l,xc);const d=n_(i,t,e,n,gc,_c,xc,Qp);if(d){const h=new H;Ni.getBarycoord(Qp,gc,_c,xc,h),s&&(d.uv=Ni.getInterpolatedAttribute(s,a,c,l,h,new Vt)),o&&(d.uv1=Ni.getInterpolatedAttribute(o,a,c,l,h,new Vt)),r&&(d.normal=Ni.getInterpolatedAttribute(r,a,c,l,h,new H),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new H,materialIndex:0};Ni.getNormal(gc,_c,xc,u.normal),d.face=u,d.barycoord=h}return d}class F extends On{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],d=[],h=[];let u=0,p=0;x("z","y","x",-1,-1,n,e,t,r,o,0),x("z","y","x",1,-1,n,e,-t,r,o,1),x("x","z","y",1,1,t,n,e,s,r,2),x("x","z","y",1,-1,t,n,-e,s,r,3),x("x","y","z",1,-1,t,e,n,s,o,4),x("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(h,2));function x(w,f,m,y,v,b,C,I,P,B,k){const _=b/P,M=C/B,U=b/2,D=C/2,z=I/2,q=P+1,G=B+1;let nt=0,$=0;const rt=new H;for(let mt=0;mt<G;mt++){const xt=mt*M-D;for(let Ht=0;Ht<q;Ht++){const se=Ht*_-U;rt[w]=se*y,rt[f]=xt*v,rt[m]=z,l.push(rt.x,rt.y,rt.z),rt[w]=0,rt[f]=0,rt[m]=I>0?1:-1,d.push(rt.x,rt.y,rt.z),h.push(Ht/P),h.push(1-mt/B),nt+=1}}for(let mt=0;mt<B;mt++)for(let xt=0;xt<P;xt++){const Ht=u+xt+q*mt,se=u+xt+q*(mt+1),st=u+(xt+1)+q*(mt+1),vt=u+(xt+1)+q*mt;c.push(Ht,se,vt),c.push(se,st,vt),$+=6}a.addGroup(p,$,k),p+=$,u+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new F(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function kr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function oi(i){const t={};for(let e=0;e<i.length;e++){const n=kr(i[e]);for(const s in n)t[s]=n[s]}return t}function i_(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function D1(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:We.workingColorSpace}const U1={clone:kr,merge:oi};var s_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class us extends Gr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=s_,this.fragmentShader=o_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=kr(t.uniforms),this.uniformsGroups=i_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class N1 extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Is}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $s=new H,tm=new Vt,em=new Vt;class ri extends N1{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ia*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zr*2*Math.atan(Math.tan(Ia*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){$s.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set($s.x,$s.y).multiplyScalar(-t/$s.z),$s.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($s.x,$s.y).multiplyScalar(-t/$s.z)}getViewSize(t,e){return this.getViewBounds(t,tm,em),e.subVectors(em,tm)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ia*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const gr=-90,_r=1;class r_ extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ri(gr,_r,t,e);s.layers=this.layers,this.add(s);const o=new ri(gr,_r,t,e);o.layers=this.layers,this.add(o);const r=new ri(gr,_r,t,e);r.layers=this.layers,this.add(r);const a=new ri(gr,_r,t,e);a.layers=this.layers,this.add(a);const c=new ri(gr,_r,t,e);c.layers=this.layers,this.add(c);const l=new ri(gr,_r,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===Is)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===nl)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,d]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;const w=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=w,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(h,u,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}}class F1 extends Wn{constructor(t,e,n,s,o,r,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:Nr,super(t,e,n,s,o,r,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class a_ extends go{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new F1(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:qi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new F(5,5,5),o=new us({name:"CubemapFromEquirect",uniforms:kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ci,blending:ho});o.uniforms.tEquirect.value=e;const r=new g(s,o),a=e.minFilter;return e.minFilter===Ho&&(e.minFilter=qi),new r_(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const Id=new H,c_=new H,l_=new ye;class ao{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Id.subVectors(n,e).cross(c_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Id),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||l_.getNormalMatrix(t),s=this.coplanarPoint(Id).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Po=new Xa,Mc=new H;class iu{constructor(t=new ao,e=new ao,n=new ao,s=new ao,o=new ao,r=new ao){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Is){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],d=s[5],h=s[6],u=s[7],p=s[8],x=s[9],w=s[10],f=s[11],m=s[12],y=s[13],v=s[14],b=s[15];if(n[0].setComponents(c-o,u-l,f-p,b-m).normalize(),n[1].setComponents(c+o,u+l,f+p,b+m).normalize(),n[2].setComponents(c+r,u+d,f+x,b+y).normalize(),n[3].setComponents(c-r,u-d,f-x,b-y).normalize(),n[4].setComponents(c-a,u-h,f-w,b-v).normalize(),e===Is)n[5].setComponents(c+a,u+h,f+w,b+v).normalize();else if(e===nl)n[5].setComponents(a,h,w,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Po.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Po.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Po)}intersectsSprite(t){return Po.center.set(0,0,0),Po.radius=.7071067811865476,Po.applyMatrix4(t.matrixWorld),this.intersectsSphere(Po)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Mc.x=s.normal.x>0?t.max.x:t.min.x,Mc.y=s.normal.y>0?t.max.y:t.min.y,Mc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Mc)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function O1(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function d_(i){const t=new WeakMap;function e(a,c){const l=a.array,d=a.usage,h=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,d),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){const d=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,d);else{h.sort((p,x)=>p.start-x.start);let u=0;for(let p=1;p<h.length;p++){const x=h[u],w=h[p];w.start<=x.start+x.count+1?x.count=Math.max(x.count,w.start+w.count-x.start):(++u,h[u]=w)}h.length=u+1;for(let p=0,x=h.length;p<x;p++){const w=h[p];i.bufferSubData(l,w.start*d.BYTES_PER_ELEMENT,d,w.start,w.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class Ee extends On{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,h=t/a,u=e/c,p=[],x=[],w=[],f=[];for(let m=0;m<d;m++){const y=m*u-r;for(let v=0;v<l;v++){const b=v*h-o;x.push(b,-y,0),w.push(0,0,1),f.push(v/a),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let y=0;y<a;y++){const v=y+l*m,b=y+l*(m+1),C=y+1+l*(m+1),I=y+1+l*m;p.push(v,b,I),p.push(b,C,I)}this.setIndex(p),this.setAttribute("position",new Ze(x,3)),this.setAttribute("normal",new Ze(w,3)),this.setAttribute("uv",new Ze(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ee(t.width,t.height,t.widthSegments,t.heightSegments)}}var h_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u_=`#ifdef USE_ALPHAHASH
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
#endif`,f_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,__=`#ifdef USE_AOMAP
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
#endif`,x_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v_=`#ifdef USE_BATCHING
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
#endif`,w_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,M_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,b_=`#ifdef USE_IRIDESCENCE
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
#endif`,E_=`#ifdef USE_BUMPMAP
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
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,I_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,L_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,D_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,U_=`#define PI 3.141592653589793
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
} // validated`,N_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,F_=`vec3 transformedNormal = objectNormal;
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
#endif`,O_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,z_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,k_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,H_="gl_FragColor = linearToOutputTexel( gl_FragColor );",V_=`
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
}`,G_=`#ifdef USE_ENVMAP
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
#endif`,W_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,X_=`#ifdef USE_ENVMAP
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
#endif`,q_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y_=`#ifdef USE_ENVMAP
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
#endif`,$_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Z_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,K_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,J_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j_=`#ifdef USE_GRADIENTMAP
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
}`,Q_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ex=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nx=`uniform bool receiveShadow;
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
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cx=`PhysicalMaterial material;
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
#endif`,lx=`struct PhysicalMaterial {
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
}`,dx=`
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
#endif`,hx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ux=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,px=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gx=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_x=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wx=`#if defined( USE_POINTS_UV )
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
#endif`,yx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ex=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ax=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Cx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dx=`#ifdef USE_NORMALMAP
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
#endif`,Ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Nx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Hx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Xx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,qx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zx=`float getShadowMask() {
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
}`,Kx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jx=`#ifdef USE_SKINNING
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
#endif`,jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qx=`#ifdef USE_SKINNING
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
#endif`,tv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ev=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sv=`#ifdef USE_TRANSMISSION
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
#endif`,ov=`#ifdef USE_TRANSMISSION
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const dv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hv=`uniform sampler2D t2D;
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
}`,uv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gv=`#include <common>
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
}`,_v=`#if DEPTH_PACKING == 3200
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
}`,xv=`#define DISTANCE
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
}`,vv=`#define DISTANCE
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
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mv=`uniform float scale;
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
}`,Sv=`uniform vec3 diffuse;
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
}`,bv=`#include <common>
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Tv=`#define LAMBERT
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
}`,Av=`#define LAMBERT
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
}`,Rv=`#define MATCAP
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
}`,Cv=`#define MATCAP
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
}`,Pv=`#define NORMAL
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
}`,Iv=`#define NORMAL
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
}`,Lv=`#define PHONG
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
}`,Dv=`#define PHONG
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
}`,Uv=`#define STANDARD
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
}`,Nv=`#define STANDARD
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
}`,Fv=`#define TOON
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
}`,Ov=`#define TOON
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
}`,Bv=`uniform float size;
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
}`,zv=`uniform vec3 diffuse;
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
}`,kv=`#include <common>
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
}`,Hv=`uniform vec3 color;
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
}`,Vv=`uniform float rotation;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:h_,alphahash_pars_fragment:u_,alphamap_fragment:f_,alphamap_pars_fragment:p_,alphatest_fragment:m_,alphatest_pars_fragment:g_,aomap_fragment:__,aomap_pars_fragment:x_,batching_pars_vertex:v_,batching_vertex:w_,begin_vertex:y_,beginnormal_vertex:M_,bsdfs:S_,iridescence_fragment:b_,bumpmap_pars_fragment:E_,clipping_planes_fragment:T_,clipping_planes_pars_fragment:A_,clipping_planes_pars_vertex:R_,clipping_planes_vertex:C_,color_fragment:P_,color_pars_fragment:I_,color_pars_vertex:L_,color_vertex:D_,common:U_,cube_uv_reflection_fragment:N_,defaultnormal_vertex:F_,displacementmap_pars_vertex:O_,displacementmap_vertex:B_,emissivemap_fragment:z_,emissivemap_pars_fragment:k_,colorspace_fragment:H_,colorspace_pars_fragment:V_,envmap_fragment:G_,envmap_common_pars_fragment:W_,envmap_pars_fragment:X_,envmap_pars_vertex:q_,envmap_physical_pars_fragment:ix,envmap_vertex:Y_,fog_vertex:$_,fog_pars_vertex:Z_,fog_fragment:K_,fog_pars_fragment:J_,gradientmap_pars_fragment:j_,lightmap_pars_fragment:Q_,lights_lambert_fragment:tx,lights_lambert_pars_fragment:ex,lights_pars_begin:nx,lights_toon_fragment:sx,lights_toon_pars_fragment:ox,lights_phong_fragment:rx,lights_phong_pars_fragment:ax,lights_physical_fragment:cx,lights_physical_pars_fragment:lx,lights_fragment_begin:dx,lights_fragment_maps:hx,lights_fragment_end:ux,logdepthbuf_fragment:fx,logdepthbuf_pars_fragment:px,logdepthbuf_pars_vertex:mx,logdepthbuf_vertex:gx,map_fragment:_x,map_pars_fragment:xx,map_particle_fragment:vx,map_particle_pars_fragment:wx,metalnessmap_fragment:yx,metalnessmap_pars_fragment:Mx,morphinstance_vertex:Sx,morphcolor_vertex:bx,morphnormal_vertex:Ex,morphtarget_pars_vertex:Tx,morphtarget_vertex:Ax,normal_fragment_begin:Rx,normal_fragment_maps:Cx,normal_pars_fragment:Px,normal_pars_vertex:Ix,normal_vertex:Lx,normalmap_pars_fragment:Dx,clearcoat_normal_fragment_begin:Ux,clearcoat_normal_fragment_maps:Nx,clearcoat_pars_fragment:Fx,iridescence_pars_fragment:Ox,opaque_fragment:Bx,packing:zx,premultiplied_alpha_fragment:kx,project_vertex:Hx,dithering_fragment:Vx,dithering_pars_fragment:Gx,roughnessmap_fragment:Wx,roughnessmap_pars_fragment:Xx,shadowmap_pars_fragment:qx,shadowmap_pars_vertex:Yx,shadowmap_vertex:$x,shadowmask_pars_fragment:Zx,skinbase_vertex:Kx,skinning_pars_vertex:Jx,skinning_vertex:jx,skinnormal_vertex:Qx,specularmap_fragment:tv,specularmap_pars_fragment:ev,tonemapping_fragment:nv,tonemapping_pars_fragment:iv,transmission_fragment:sv,transmission_pars_fragment:ov,uv_pars_fragment:rv,uv_pars_vertex:av,uv_vertex:cv,worldpos_vertex:lv,background_vert:dv,background_frag:hv,backgroundCube_vert:uv,backgroundCube_frag:fv,cube_vert:pv,cube_frag:mv,depth_vert:gv,depth_frag:_v,distanceRGBA_vert:xv,distanceRGBA_frag:vv,equirect_vert:wv,equirect_frag:yv,linedashed_vert:Mv,linedashed_frag:Sv,meshbasic_vert:bv,meshbasic_frag:Ev,meshlambert_vert:Tv,meshlambert_frag:Av,meshmatcap_vert:Rv,meshmatcap_frag:Cv,meshnormal_vert:Pv,meshnormal_frag:Iv,meshphong_vert:Lv,meshphong_frag:Dv,meshphysical_vert:Uv,meshphysical_frag:Nv,meshtoon_vert:Fv,meshtoon_frag:Ov,points_vert:Bv,points_frag:zv,shadow_vert:kv,shadow_frag:Hv,sprite_vert:Vv,sprite_frag:Gv},Ot={common:{diffuse:{value:new ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new ie(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},rs={basic:{uniforms:oi([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:oi([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ie(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:oi([Ot.common,Ot.specularmap,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,Ot.lights,{emissive:{value:new ie(0)},specular:{value:new ie(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:oi([Ot.common,Ot.envmap,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.roughnessmap,Ot.metalnessmap,Ot.fog,Ot.lights,{emissive:{value:new ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:oi([Ot.common,Ot.aomap,Ot.lightmap,Ot.emissivemap,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.gradientmap,Ot.fog,Ot.lights,{emissive:{value:new ie(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:oi([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,Ot.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:oi([Ot.points,Ot.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:oi([Ot.common,Ot.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:oi([Ot.common,Ot.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:oi([Ot.common,Ot.bumpmap,Ot.normalmap,Ot.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:oi([Ot.sprite,Ot.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distanceRGBA:{uniforms:oi([Ot.common,Ot.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distanceRGBA_vert,fragmentShader:we.distanceRGBA_frag},shadow:{uniforms:oi([Ot.lights,Ot.fog,{color:{value:new ie(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};rs.physical={uniforms:oi([rs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new ie(0)},specularColor:{value:new ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};const Sc={r:0,b:0,g:0},Io=new hs,Wv=new Ue;function Xv(i,t,e,n,s,o,r){const a=new ie(0);let c=o===!0?0:1,l,d,h=null,u=0,p=null;function x(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?e:t).get(v)),v}function w(y){let v=!1;const b=x(y);b===null?m(a,c):b&&b.isColor&&(m(b,1),v=!0);const C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,r):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function f(y,v){const b=x(v);b&&(b.isCubeTexture||b.mapping===dl)?(d===void 0&&(d=new g(new F(1,1,1),new us({name:"BackgroundCubeMaterial",uniforms:kr(rs.backgroundCube.uniforms),vertexShader:rs.backgroundCube.vertexShader,fragmentShader:rs.backgroundCube.fragmentShader,side:ci,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(C,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Io.copy(v.backgroundRotation),Io.x*=-1,Io.y*=-1,Io.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Io.y*=-1,Io.z*=-1),d.material.uniforms.envMap.value=b,d.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Wv.makeRotationFromEuler(Io)),d.material.toneMapped=We.getTransfer(b.colorSpace)!==rn,(h!==b||u!==b.version||p!==i.toneMapping)&&(d.material.needsUpdate=!0,h=b,u=b.version,p=i.toneMapping),d.layers.enableAll(),y.unshift(d,d.geometry,d.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new g(new Ee(2,2),new us({name:"BackgroundMaterial",uniforms:kr(rs.background.uniforms),vertexShader:rs.background.vertexShader,fragmentShader:rs.background.fragmentShader,side:mo,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=We.getTransfer(b.colorSpace)!==rn,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||u!==b.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,u=b.version,p=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,v){y.getRGB(Sc,D1(i)),n.buffers.color.setClear(Sc.r,Sc.g,Sc.b,v,r)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,m(a,c)},render:w,addToRenderList:f}}function qv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let o=s,r=!1;function a(_,M,U,D,z){let q=!1;const G=h(D,U,M);o!==G&&(o=G,l(o.object)),q=p(_,D,U,z),q&&x(_,D,U,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(q||r)&&(r=!1,b(_,M,U,D),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function h(_,M,U){const D=U.wireframe===!0;let z=n[_.id];z===void 0&&(z={},n[_.id]=z);let q=z[M.id];q===void 0&&(q={},z[M.id]=q);let G=q[D];return G===void 0&&(G=u(c()),q[D]=G),G}function u(_){const M=[],U=[],D=[];for(let z=0;z<e;z++)M[z]=0,U[z]=0,D[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:M,enabledAttributes:U,attributeDivisors:D,object:_,attributes:{},index:null}}function p(_,M,U,D){const z=o.attributes,q=M.attributes;let G=0;const nt=U.getAttributes();for(const $ in nt)if(nt[$].location>=0){const mt=z[$];let xt=q[$];if(xt===void 0&&($==="instanceMatrix"&&_.instanceMatrix&&(xt=_.instanceMatrix),$==="instanceColor"&&_.instanceColor&&(xt=_.instanceColor)),mt===void 0||mt.attribute!==xt||xt&&mt.data!==xt.data)return!0;G++}return o.attributesNum!==G||o.index!==D}function x(_,M,U,D){const z={},q=M.attributes;let G=0;const nt=U.getAttributes();for(const $ in nt)if(nt[$].location>=0){let mt=q[$];mt===void 0&&($==="instanceMatrix"&&_.instanceMatrix&&(mt=_.instanceMatrix),$==="instanceColor"&&_.instanceColor&&(mt=_.instanceColor));const xt={};xt.attribute=mt,mt&&mt.data&&(xt.data=mt.data),z[$]=xt,G++}o.attributes=z,o.attributesNum=G,o.index=D}function w(){const _=o.newAttributes;for(let M=0,U=_.length;M<U;M++)_[M]=0}function f(_){m(_,0)}function m(_,M){const U=o.newAttributes,D=o.enabledAttributes,z=o.attributeDivisors;U[_]=1,D[_]===0&&(i.enableVertexAttribArray(_),D[_]=1),z[_]!==M&&(i.vertexAttribDivisor(_,M),z[_]=M)}function y(){const _=o.newAttributes,M=o.enabledAttributes;for(let U=0,D=M.length;U<D;U++)M[U]!==_[U]&&(i.disableVertexAttribArray(U),M[U]=0)}function v(_,M,U,D,z,q,G){G===!0?i.vertexAttribIPointer(_,M,U,z,q):i.vertexAttribPointer(_,M,U,D,z,q)}function b(_,M,U,D){w();const z=D.attributes,q=U.getAttributes(),G=M.defaultAttributeValues;for(const nt in q){const $=q[nt];if($.location>=0){let rt=z[nt];if(rt===void 0&&(nt==="instanceMatrix"&&_.instanceMatrix&&(rt=_.instanceMatrix),nt==="instanceColor"&&_.instanceColor&&(rt=_.instanceColor)),rt!==void 0){const mt=rt.normalized,xt=rt.itemSize,Ht=t.get(rt);if(Ht===void 0)continue;const se=Ht.buffer,st=Ht.type,vt=Ht.bytesPerElement,Pt=st===i.INT||st===i.UNSIGNED_INT||rt.gpuType===Yh;if(rt.isInterleavedBufferAttribute){const Ut=rt.data,re=Ut.stride,jt=rt.offset;if(Ut.isInstancedInterleavedBuffer){for(let Ct=0;Ct<$.locationSize;Ct++)m($.location+Ct,Ut.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let Ct=0;Ct<$.locationSize;Ct++)f($.location+Ct);i.bindBuffer(i.ARRAY_BUFFER,se);for(let Ct=0;Ct<$.locationSize;Ct++)v($.location+Ct,xt/$.locationSize,st,mt,re*vt,(jt+xt/$.locationSize*Ct)*vt,Pt)}else{if(rt.isInstancedBufferAttribute){for(let Ut=0;Ut<$.locationSize;Ut++)m($.location+Ut,rt.meshPerAttribute);_.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ut=0;Ut<$.locationSize;Ut++)f($.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,se);for(let Ut=0;Ut<$.locationSize;Ut++)v($.location+Ut,xt/$.locationSize,st,mt,xt*vt,xt/$.locationSize*Ut*vt,Pt)}}else if(G!==void 0){const mt=G[nt];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv($.location,mt);break;case 3:i.vertexAttrib3fv($.location,mt);break;case 4:i.vertexAttrib4fv($.location,mt);break;default:i.vertexAttrib1fv($.location,mt)}}}}y()}function C(){B();for(const _ in n){const M=n[_];for(const U in M){const D=M[U];for(const z in D)d(D[z].object),delete D[z];delete M[U]}delete n[_]}}function I(_){if(n[_.id]===void 0)return;const M=n[_.id];for(const U in M){const D=M[U];for(const z in D)d(D[z].object),delete D[z];delete M[U]}delete n[_.id]}function P(_){for(const M in n){const U=n[M];if(U[_.id]===void 0)continue;const D=U[_.id];for(const z in D)d(D[z].object),delete D[z];delete U[_.id]}}function B(){k(),r=!0,o!==s&&(o=s,l(o.object))}function k(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:k,dispose:C,releaseStatesOfGeometry:I,releaseStatesOfProgram:P,initAttributes:w,enableAttribute:f,disableUnusedAttributes:y}}function Yv(i,t,e){let n;function s(l){n=l}function o(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function r(l,d,h){h!==0&&(i.drawArraysInstanced(n,l,d,h),e.update(d,n,h))}function a(l,d,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,h);let p=0;for(let x=0;x<h;x++)p+=d[x];e.update(p,n,1)}function c(l,d,h,u){if(h===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<l.length;x++)r(l[x],d[x],u[x]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,d,0,u,0,h);let x=0;for(let w=0;w<h;w++)x+=d[w];for(let w=0;w<u.length;w++)e.update(x,n,u[w])}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function $v(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(P){return!(P!==$i&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const B=P===Vr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Fs&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==ls&&!B)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(u===!0){const P=t.get("EXT_clip_control");P.clipControlEXT(P.LOWER_LEFT_EXT,P.ZERO_TO_ONE_EXT)}const p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),f=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=x>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:x,maxTextureSize:w,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:y,maxVaryings:v,maxFragmentUniforms:b,vertexTextures:C,maxSamples:I}}function Zv(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new ao,a=new ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const p=h.length!==0||u||n!==0||s;return s=u,n=h.length,p},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(h,u){e=d(h,u,0)},this.setState=function(h,u,p){const x=h.clippingPlanes,w=h.clipIntersection,f=h.clipShadows,m=i.get(h);if(!s||x===null||x.length===0||o&&!f)o?d(null):l();else{const y=o?0:n,v=y*4;let b=m.clippingState||null;c.value=b,b=d(x,u,v,p);for(let C=0;C!==v;++C)b[C]=e[C];m.clippingState=b,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(h,u,p,x){const w=h!==null?h.length:0;let f=null;if(w!==0){if(f=c.value,x!==!0||f===null){const m=p+w*4,y=u.matrixWorldInverse;a.getNormalMatrix(y),(f===null||f.length<m)&&(f=new Float32Array(m));for(let v=0,b=p;v!==w;++v,b+=4)r.copy(h[v]).applyMatrix4(y,a),r.normal.toArray(f,b),f[b+3]=r.constant}c.value=f,c.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,f}}function Kv(i){let t=new WeakMap;function e(r,a){return a===lh?r.mapping=Nr:a===dh&&(r.mapping=Fr),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===lh||a===dh)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new a_(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class B1 extends N1{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ar=4,nm=[.125,.215,.35,.446,.526,.582],ko=20,Ld=new B1,im=new ie;let Dd=null,Ud=0,Nd=0,Fd=!1;const Oo=(1+Math.sqrt(5))/2,xr=1/Oo,sm=[new H(-Oo,xr,0),new H(Oo,xr,0),new H(-xr,0,Oo),new H(xr,0,Oo),new H(0,Oo,-xr),new H(0,Oo,xr),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)];class om{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Dd=this._renderer.getRenderTarget(),Ud=this._renderer.getActiveCubeFace(),Nd=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=am(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Dd,Ud,Nd),this._renderer.xr.enabled=Fd,t.scissorTest=!1,bc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Nr||t.mapping===Fr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Dd=this._renderer.getRenderTarget(),Ud=this._renderer.getActiveCubeFace(),Nd=this._renderer.getActiveMipmapLevel(),Fd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:qi,minFilter:qi,generateMipmaps:!1,type:Vr,format:$i,colorSpace:xo,depthBuffer:!1},s=rm(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rm(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Jv(o)),this._blurMaterial=jv(o,t,e)}return s}_compileMaterial(t){const e=new g(this._lodPlanes[0],t);this._renderer.compile(e,Ld)}_sceneToCubeUV(t,e,n,s){const a=new ri(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,u=d.toneMapping;d.getClearColor(im),d.toneMapping=uo,d.autoClear=!1;const p=new Qt({name:"PMREM.Background",side:ci,depthWrite:!1,depthTest:!1}),x=new g(new F,p);let w=!1;const f=t.background;f?f.isColor&&(p.color.copy(f),t.background=null,w=!0):(p.color.copy(im),w=!0);for(let m=0;m<6;m++){const y=m%3;y===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):y===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const v=this._cubeSize;bc(s,y*v,m>2?v:0,v,v),d.setRenderTarget(s),w&&d.render(x,a),d.render(t,a)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=u,d.autoClear=h,t.background=f}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Nr||t.mapping===Fr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cm()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=am());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new g(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;bc(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Ld)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=sm[(s-o-1)%sm.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new g(this._lodPlanes[s],l),u=l.uniforms,p=this._sizeLods[n]-1,x=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*ko-1),w=o/x,f=isFinite(o)?1+Math.floor(d*w):ko;f>ko&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${f} samples when the maximum is set to ${ko}`);const m=[];let y=0;for(let P=0;P<ko;++P){const B=P/w,k=Math.exp(-B*B/2);m.push(k),P===0?y+=k:P<f&&(y+=2*k)}for(let P=0;P<m.length;P++)m[P]=m[P]/y;u.envMap.value=t.texture,u.samples.value=f,u.weights.value=m,u.latitudinal.value=r==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:v}=this;u.dTheta.value=x,u.mipInt.value=v-n;const b=this._sizeLods[s],C=3*b*(s>v-Ar?s-v+Ar:0),I=4*(this._cubeSize-b);bc(e,C,I,3*b,2*b),c.setRenderTarget(e),c.render(h,Ld)}}function Jv(i){const t=[],e=[],n=[];let s=i;const o=i-Ar+1+nm.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-Ar?c=nm[r-i+Ar-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),d=-l,h=1+l,u=[d,d,h,d,h,h,d,d,h,h,d,h],p=6,x=6,w=3,f=2,m=1,y=new Float32Array(w*x*p),v=new Float32Array(f*x*p),b=new Float32Array(m*x*p);for(let I=0;I<p;I++){const P=I%3*2/3-1,B=I>2?0:-1,k=[P,B,0,P+2/3,B,0,P+2/3,B+1,0,P,B,0,P+2/3,B+1,0,P,B+1,0];y.set(k,w*x*I),v.set(u,f*x*I);const _=[I,I,I,I,I,I];b.set(_,m*x*I)}const C=new On;C.setAttribute("position",new bi(y,w)),C.setAttribute("uv",new bi(v,f)),C.setAttribute("faceIndex",new bi(b,m)),t.push(C),s>Ar&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function rm(i,t,e){const n=new go(i,t,e);return n.texture.mapping=dl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function bc(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function jv(i,t,e){const n=new Float32Array(ko),s=new H(0,1,0);return new us({name:"SphericalGaussianBlur",defines:{n:ko,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:su(),fragmentShader:`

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
		`,blending:ho,depthTest:!1,depthWrite:!1})}function am(){return new us({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:su(),fragmentShader:`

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
		`,blending:ho,depthTest:!1,depthWrite:!1})}function cm(){return new us({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:su(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ho,depthTest:!1,depthWrite:!1})}function su(){return`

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
	`}function Qv(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===lh||c===dh,d=c===Nr||c===Fr;if(l||d){let h=t.get(a);const u=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new om(i)),h=l?e.fromEquirectangular(a,h):e.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),h.texture;if(h!==void 0)return h.texture;{const p=a.image;return l&&p&&p.height>0||d&&p&&s(p)?(e===null&&(e=new om(i)),h=l?e.fromEquirectangular(a):e.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,t.set(a,h),a.addEventListener("dispose",o),h.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function tw(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Wc("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function ew(i,t,e,n){const s={},o=new WeakMap;function r(h){const u=h.target;u.index!==null&&t.remove(u.index);for(const x in u.attributes)t.remove(u.attributes[x]);for(const x in u.morphAttributes){const w=u.morphAttributes[x];for(let f=0,m=w.length;f<m;f++)t.remove(w[f])}u.removeEventListener("dispose",r),delete s[u.id];const p=o.get(u);p&&(t.remove(p),o.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(h,u){return s[u.id]===!0||(u.addEventListener("dispose",r),s[u.id]=!0,e.memory.geometries++),u}function c(h){const u=h.attributes;for(const x in u)t.update(u[x],i.ARRAY_BUFFER);const p=h.morphAttributes;for(const x in p){const w=p[x];for(let f=0,m=w.length;f<m;f++)t.update(w[f],i.ARRAY_BUFFER)}}function l(h){const u=[],p=h.index,x=h.attributes.position;let w=0;if(p!==null){const y=p.array;w=p.version;for(let v=0,b=y.length;v<b;v+=3){const C=y[v+0],I=y[v+1],P=y[v+2];u.push(C,I,I,P,P,C)}}else if(x!==void 0){const y=x.array;w=x.version;for(let v=0,b=y.length/3-1;v<b;v+=3){const C=v+0,I=v+1,P=v+2;u.push(C,I,I,P,P,C)}}else return;const f=new(T1(u)?L1:I1)(u,1);f.version=w;const m=o.get(h);m&&t.remove(m),o.set(h,f)}function d(h){const u=o.get(h);if(u){const p=h.index;p!==null&&u.version<p.version&&l(h)}else l(h);return o.get(h)}return{get:a,update:c,getWireframeAttribute:d}}function nw(i,t,e){let n;function s(u){n=u}let o,r;function a(u){o=u.type,r=u.bytesPerElement}function c(u,p){i.drawElements(n,p,o,u*r),e.update(p,n,1)}function l(u,p,x){x!==0&&(i.drawElementsInstanced(n,p,o,u*r,x),e.update(p,n,x))}function d(u,p,x){if(x===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,o,u,0,x);let f=0;for(let m=0;m<x;m++)f+=p[m];e.update(f,n,1)}function h(u,p,x,w){if(x===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<u.length;m++)l(u[m]/r,p[m],w[m]);else{f.multiDrawElementsInstancedWEBGL(n,p,0,o,u,0,w,0,x);let m=0;for(let y=0;y<x;y++)m+=p[y];for(let y=0;y<w.length;y++)e.update(m,n,w[y])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function iw(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function sw(i,t,e){const n=new WeakMap,s=new qe;function o(r,a,c){const l=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=d!==void 0?d.length:0;let u=n.get(a);if(u===void 0||u.count!==h){let k=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",k)};u!==void 0&&u.texture.dispose();const p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,w=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let v=0;p===!0&&(v=1),x===!0&&(v=2),w===!0&&(v=3);let b=a.attributes.position.count*v,C=1;b>t.maxTextureSize&&(C=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const I=new Float32Array(b*C*4*h),P=new R1(I,b,C,h);P.type=ls,P.needsUpdate=!0;const B=v*4;for(let _=0;_<h;_++){const M=f[_],U=m[_],D=y[_],z=b*C*4*_;for(let q=0;q<M.count;q++){const G=q*B;p===!0&&(s.fromBufferAttribute(M,q),I[z+G+0]=s.x,I[z+G+1]=s.y,I[z+G+2]=s.z,I[z+G+3]=0),x===!0&&(s.fromBufferAttribute(U,q),I[z+G+4]=s.x,I[z+G+5]=s.y,I[z+G+6]=s.z,I[z+G+7]=0),w===!0&&(s.fromBufferAttribute(D,q),I[z+G+8]=s.x,I[z+G+9]=s.y,I[z+G+10]=s.z,I[z+G+11]=D.itemSize===4?s.w:1)}}u={count:h,texture:P,size:new Vt(b,C)},n.set(a,u),a.addEventListener("dispose",k)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let p=0;for(let w=0;w<l.length;w++)p+=l[w];const x=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:o}}function ow(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,d=c.geometry,h=t.get(c,d);if(s.get(h)!==l&&(t.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return h}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class z1 extends Wn{constructor(t,e,n,s,o,r,a,c,l,d=Cr){if(d!==Cr&&d!==Br)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Cr&&(n=Go),n===void 0&&d===Br&&(n=Or),super(null,s,o,r,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:mi,this.minFilter=c!==void 0?c:mi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const k1=new Wn,lm=new z1(1,1),H1=new R1,V1=new Xg,G1=new F1,dm=[],hm=[],um=new Float32Array(16),fm=new Float32Array(9),pm=new Float32Array(4);function Wr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=dm[s];if(o===void 0&&(o=new Float32Array(s),dm[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function Rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Cn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ul(i,t){let e=hm[t];e===void 0&&(e=new Int32Array(t),hm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function rw(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function aw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2fv(this.addr,t),Cn(e,t)}}function cw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Rn(e,t))return;i.uniform3fv(this.addr,t),Cn(e,t)}}function lw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4fv(this.addr,t),Cn(e,t)}}function dw(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;pm.set(n),i.uniformMatrix2fv(this.addr,!1,pm),Cn(e,n)}}function hw(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;fm.set(n),i.uniformMatrix3fv(this.addr,!1,fm),Cn(e,n)}}function uw(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Cn(e,t)}else{if(Rn(e,n))return;um.set(n),i.uniformMatrix4fv(this.addr,!1,um),Cn(e,n)}}function fw(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function pw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2iv(this.addr,t),Cn(e,t)}}function mw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;i.uniform3iv(this.addr,t),Cn(e,t)}}function gw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4iv(this.addr,t),Cn(e,t)}}function _w(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function xw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Rn(e,t))return;i.uniform2uiv(this.addr,t),Cn(e,t)}}function vw(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Rn(e,t))return;i.uniform3uiv(this.addr,t),Cn(e,t)}}function ww(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Rn(e,t))return;i.uniform4uiv(this.addr,t),Cn(e,t)}}function yw(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(lm.compareFunction=E1,o=lm):o=k1,e.setTexture2D(t||o,s)}function Mw(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||V1,s)}function Sw(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||G1,s)}function bw(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||H1,s)}function Ew(i){switch(i){case 5126:return rw;case 35664:return aw;case 35665:return cw;case 35666:return lw;case 35674:return dw;case 35675:return hw;case 35676:return uw;case 5124:case 35670:return fw;case 35667:case 35671:return pw;case 35668:case 35672:return mw;case 35669:case 35673:return gw;case 5125:return _w;case 36294:return xw;case 36295:return vw;case 36296:return ww;case 35678:case 36198:case 36298:case 36306:case 35682:return yw;case 35679:case 36299:case 36307:return Mw;case 35680:case 36300:case 36308:case 36293:return Sw;case 36289:case 36303:case 36311:case 36292:return bw}}function Tw(i,t){i.uniform1fv(this.addr,t)}function Aw(i,t){const e=Wr(t,this.size,2);i.uniform2fv(this.addr,e)}function Rw(i,t){const e=Wr(t,this.size,3);i.uniform3fv(this.addr,e)}function Cw(i,t){const e=Wr(t,this.size,4);i.uniform4fv(this.addr,e)}function Pw(i,t){const e=Wr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Iw(i,t){const e=Wr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Lw(i,t){const e=Wr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Dw(i,t){i.uniform1iv(this.addr,t)}function Uw(i,t){i.uniform2iv(this.addr,t)}function Nw(i,t){i.uniform3iv(this.addr,t)}function Fw(i,t){i.uniform4iv(this.addr,t)}function Ow(i,t){i.uniform1uiv(this.addr,t)}function Bw(i,t){i.uniform2uiv(this.addr,t)}function zw(i,t){i.uniform3uiv(this.addr,t)}function kw(i,t){i.uniform4uiv(this.addr,t)}function Hw(i,t,e){const n=this.cache,s=t.length,o=ul(e,s);Rn(n,o)||(i.uniform1iv(this.addr,o),Cn(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||k1,o[r])}function Vw(i,t,e){const n=this.cache,s=t.length,o=ul(e,s);Rn(n,o)||(i.uniform1iv(this.addr,o),Cn(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||V1,o[r])}function Gw(i,t,e){const n=this.cache,s=t.length,o=ul(e,s);Rn(n,o)||(i.uniform1iv(this.addr,o),Cn(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||G1,o[r])}function Ww(i,t,e){const n=this.cache,s=t.length,o=ul(e,s);Rn(n,o)||(i.uniform1iv(this.addr,o),Cn(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||H1,o[r])}function Xw(i){switch(i){case 5126:return Tw;case 35664:return Aw;case 35665:return Rw;case 35666:return Cw;case 35674:return Pw;case 35675:return Iw;case 35676:return Lw;case 5124:case 35670:return Dw;case 35667:case 35671:return Uw;case 35668:case 35672:return Nw;case 35669:case 35673:return Fw;case 5125:return Ow;case 36294:return Bw;case 36295:return zw;case 36296:return kw;case 35678:case 36198:case 36298:case 36306:case 35682:return Hw;case 35679:case 36299:case 36307:return Vw;case 35680:case 36300:case 36308:case 36293:return Gw;case 36289:case 36303:case 36311:case 36292:return Ww}}class qw{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ew(e.type)}}class Yw{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Xw(e.type)}}class $w{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const Od=/(\w+)(\])?(\[|\.)?/g;function mm(i,t){i.seq.push(t),i.map[t.id]=t}function Zw(i,t,e){const n=i.name,s=n.length;for(Od.lastIndex=0;;){const o=Od.exec(n),r=Od.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){mm(e,l===void 0?new qw(a,i,t):new Yw(a,i,t));break}else{let h=e.map[a];h===void 0&&(h=new $w(a),mm(e,h)),e=h}}}class Xc{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);Zw(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function gm(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Kw=37297;let Jw=0;function jw(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}function Qw(i){const t=We.getPrimaries(We.workingColorSpace),e=We.getPrimaries(i);let n;switch(t===e?n="":t===el&&e===tl?n="LinearDisplayP3ToLinearSRGB":t===tl&&e===el&&(n="LinearSRGBToLinearDisplayP3"),i){case xo:case hl:return[n,"LinearTransferOETF"];case ve:case eu:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function _m(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+jw(i.getShaderSource(t),r)}else return s}function ty(i,t){const e=Qw(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function ey(i,t){let e;switch(t){case Q2:e="Linear";break;case tg:e="Reinhard";break;case eg:e="Cineon";break;case f1:e="ACESFilmic";break;case ig:e="AgX";break;case sg:e="Neutral";break;case ng:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Ec=new H;function ny(){We.getLuminanceCoefficients(Ec);const i=Ec.x.toFixed(4),t=Ec.y.toFixed(4),e=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function iy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ca).join(`
`)}function sy(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function oy(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function Ca(i){return i!==""}function xm(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const ry=/^[ \t]*#include +<([\w\d./]+)>/gm;function kh(i){return i.replace(ry,cy)}const ay=new Map;function cy(i,t){let e=we[t];if(e===void 0){const n=ay.get(t);if(n!==void 0)e=we[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return kh(e)}const ly=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wm(i){return i.replace(ly,dy)}function dy(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function ym(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function hy(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===d1?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===h1?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ps&&(t="SHADOWMAP_TYPE_VSM"),t}function uy(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Nr:case Fr:t="ENVMAP_TYPE_CUBE";break;case dl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function fy(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Fr:t="ENVMAP_MODE_REFRACTION";break}return t}function py(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case u1:t="ENVMAP_BLENDING_MULTIPLY";break;case J2:t="ENVMAP_BLENDING_MIX";break;case j2:t="ENVMAP_BLENDING_ADD";break}return t}function my(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function gy(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=hy(e),l=uy(e),d=fy(e),h=py(e),u=my(e),p=iy(e),x=sy(o),w=s.createProgram();let f,m,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ca).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(Ca).join(`
`),m.length>0&&(m+=`
`)):(f=[ym(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ca).join(`
`),m=[ym(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==uo?"#define TONE_MAPPING":"",e.toneMapping!==uo?we.tonemapping_pars_fragment:"",e.toneMapping!==uo?ey("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,ty("linearToOutputTexel",e.outputColorSpace),ny(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ca).join(`
`)),r=kh(r),r=xm(r,e),r=vm(r,e),a=kh(a),a=xm(a,e),a=vm(a,e),r=wm(r),a=wm(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",e.glslVersion===Op?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Op?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const v=y+f+r,b=y+m+a,C=gm(s,s.VERTEX_SHADER,v),I=gm(s,s.FRAGMENT_SHADER,b);s.attachShader(w,C),s.attachShader(w,I),e.index0AttributeName!==void 0?s.bindAttribLocation(w,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function P(M){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(w).trim(),D=s.getShaderInfoLog(C).trim(),z=s.getShaderInfoLog(I).trim();let q=!0,G=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,w,C,I);else{const nt=_m(s,C,"vertex"),$=_m(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+M.name+`
Material Type: `+M.type+`

Program Info Log: `+U+`
`+nt+`
`+$)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(D===""||z==="")&&(G=!1);G&&(M.diagnostics={runnable:q,programLog:U,vertexShader:{log:D,prefix:f},fragmentShader:{log:z,prefix:m}})}s.deleteShader(C),s.deleteShader(I),B=new Xc(s,w),k=oy(s,w)}let B;this.getUniforms=function(){return B===void 0&&P(this),B};let k;this.getAttributes=function(){return k===void 0&&P(this),k};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(w,Kw)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jw++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=C,this.fragmentShader=I,this}let _y=0;class xy{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new vy(t),e.set(t,n)),n}}class vy{constructor(t){this.id=_y++,this.code=t,this.usedTimes=0}}function wy(i,t,e,n,s,o,r){const a=new C1,c=new xy,l=new Set,d=[],h=s.logarithmicDepthBuffer,u=s.reverseDepthBuffer,p=s.vertexTextures;let x=s.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,M,U,D,z){const q=D.fog,G=z.geometry,nt=_.isMeshStandardMaterial?D.environment:null,$=(_.isMeshStandardMaterial?e:t).get(_.envMap||nt),rt=$&&$.mapping===dl?$.image.height:null,mt=w[_.type];_.precision!==null&&(x=s.getMaxPrecision(_.precision),x!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",x,"instead."));const xt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ht=xt!==void 0?xt.length:0;let se=0;G.morphAttributes.position!==void 0&&(se=1),G.morphAttributes.normal!==void 0&&(se=2),G.morphAttributes.color!==void 0&&(se=3);let st,vt,Pt,Ut;if(mt){const de=rs[mt];st=de.vertexShader,vt=de.fragmentShader}else st=_.vertexShader,vt=_.fragmentShader,c.update(_),Pt=c.getVertexShaderID(_),Ut=c.getFragmentShaderID(_);const re=i.getRenderTarget(),jt=z.isInstancedMesh===!0,Ct=z.isBatchedMesh===!0,Dt=!!_.map,Gt=!!_.matcap,R=!!$,ft=!!_.aoMap,it=!!_.lightMap,at=!!_.bumpMap,ut=!!_.normalMap,Tt=!!_.displacementMap,It=!!_.emissiveMap,L=!!_.metalnessMap,E=!!_.roughnessMap,V=_.anisotropy>0,lt=_.clearcoat>0,Mt=_.dispersion>0,ht=_.iridescence>0,kt=_.sheen>0,Lt=_.transmission>0,dt=V&&!!_.anisotropyMap,me=lt&&!!_.clearcoatMap,At=lt&&!!_.clearcoatNormalMap,gt=lt&&!!_.clearcoatRoughnessMap,ct=ht&&!!_.iridescenceMap,Et=ht&&!!_.iridescenceThicknessMap,St=kt&&!!_.sheenColorMap,Zt=kt&&!!_.sheenRoughnessMap,Bt=!!_.specularMap,fe=!!_.specularColorMap,Y=!!_.specularIntensityMap,Rt=Lt&&!!_.transmissionMap,K=Lt&&!!_.thicknessMap,ot=!!_.gradientMap,wt=!!_.alphaMap,tt=_.alphaTest>0,bt=!!_.alphaHash,Xt=!!_.extensions;let le=uo;_.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(le=i.toneMapping);const Jt={shaderID:mt,shaderType:_.type,shaderName:_.name,vertexShader:st,fragmentShader:vt,defines:_.defines,customVertexShaderID:Pt,customFragmentShaderID:Ut,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:x,batching:Ct,batchingColor:Ct&&z._colorsTexture!==null,instancing:jt,instancingColor:jt&&z.instanceColor!==null,instancingMorph:jt&&z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:xo,alphaToCoverage:!!_.alphaToCoverage,map:Dt,matcap:Gt,envMap:R,envMapMode:R&&$.mapping,envMapCubeUVHeight:rt,aoMap:ft,lightMap:it,bumpMap:at,normalMap:ut,displacementMap:p&&Tt,emissiveMap:It,normalMapObjectSpace:ut&&_.normalMapType===ug,normalMapTangentSpace:ut&&_.normalMapType===b1,metalnessMap:L,roughnessMap:E,anisotropy:V,anisotropyMap:dt,clearcoat:lt,clearcoatMap:me,clearcoatNormalMap:At,clearcoatRoughnessMap:gt,dispersion:Mt,iridescence:ht,iridescenceMap:ct,iridescenceThicknessMap:Et,sheen:kt,sheenColorMap:St,sheenRoughnessMap:Zt,specularMap:Bt,specularColorMap:fe,specularIntensityMap:Y,transmission:Lt,transmissionMap:Rt,thicknessMap:K,gradientMap:ot,opaque:_.transparent===!1&&_.blending===Rr&&_.alphaToCoverage===!1,alphaMap:wt,alphaTest:tt,alphaHash:bt,combine:_.combine,mapUv:Dt&&f(_.map.channel),aoMapUv:ft&&f(_.aoMap.channel),lightMapUv:it&&f(_.lightMap.channel),bumpMapUv:at&&f(_.bumpMap.channel),normalMapUv:ut&&f(_.normalMap.channel),displacementMapUv:Tt&&f(_.displacementMap.channel),emissiveMapUv:It&&f(_.emissiveMap.channel),metalnessMapUv:L&&f(_.metalnessMap.channel),roughnessMapUv:E&&f(_.roughnessMap.channel),anisotropyMapUv:dt&&f(_.anisotropyMap.channel),clearcoatMapUv:me&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:At&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:gt&&f(_.clearcoatRoughnessMap.channel),iridescenceMapUv:ct&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:St&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&f(_.sheenRoughnessMap.channel),specularMapUv:Bt&&f(_.specularMap.channel),specularColorMapUv:fe&&f(_.specularColorMap.channel),specularIntensityMapUv:Y&&f(_.specularIntensityMap.channel),transmissionMapUv:Rt&&f(_.transmissionMap.channel),thicknessMapUv:K&&f(_.thicknessMap.channel),alphaMapUv:wt&&f(_.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ut||V),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!G.attributes.uv&&(Dt||wt),fog:!!q,useFog:_.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:u,skinning:z.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:se,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:Dt&&_.map.isVideoTexture===!0&&We.getTransfer(_.map.colorSpace)===rn,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ce,flipSided:_.side===ci,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Xt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&_.extensions.multiDraw===!0||Ct)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Jt.vertexUv1s=l.has(1),Jt.vertexUv2s=l.has(2),Jt.vertexUv3s=l.has(3),l.clear(),Jt}function y(_){const M=[];if(_.shaderID?M.push(_.shaderID):(M.push(_.customVertexShaderID),M.push(_.customFragmentShaderID)),_.defines!==void 0)for(const U in _.defines)M.push(U),M.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(v(M,_),b(M,_),M.push(i.outputColorSpace)),M.push(_.customProgramCacheKey),M.join()}function v(_,M){_.push(M.precision),_.push(M.outputColorSpace),_.push(M.envMapMode),_.push(M.envMapCubeUVHeight),_.push(M.mapUv),_.push(M.alphaMapUv),_.push(M.lightMapUv),_.push(M.aoMapUv),_.push(M.bumpMapUv),_.push(M.normalMapUv),_.push(M.displacementMapUv),_.push(M.emissiveMapUv),_.push(M.metalnessMapUv),_.push(M.roughnessMapUv),_.push(M.anisotropyMapUv),_.push(M.clearcoatMapUv),_.push(M.clearcoatNormalMapUv),_.push(M.clearcoatRoughnessMapUv),_.push(M.iridescenceMapUv),_.push(M.iridescenceThicknessMapUv),_.push(M.sheenColorMapUv),_.push(M.sheenRoughnessMapUv),_.push(M.specularMapUv),_.push(M.specularColorMapUv),_.push(M.specularIntensityMapUv),_.push(M.transmissionMapUv),_.push(M.thicknessMapUv),_.push(M.combine),_.push(M.fogExp2),_.push(M.sizeAttenuation),_.push(M.morphTargetsCount),_.push(M.morphAttributeCount),_.push(M.numDirLights),_.push(M.numPointLights),_.push(M.numSpotLights),_.push(M.numSpotLightMaps),_.push(M.numHemiLights),_.push(M.numRectAreaLights),_.push(M.numDirLightShadows),_.push(M.numPointLightShadows),_.push(M.numSpotLightShadows),_.push(M.numSpotLightShadowsWithMaps),_.push(M.numLightProbes),_.push(M.shadowMapType),_.push(M.toneMapping),_.push(M.numClippingPlanes),_.push(M.numClipIntersection),_.push(M.depthPacking)}function b(_,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.alphaToCoverage&&a.enable(20),_.push(a.mask)}function C(_){const M=w[_.type];let U;if(M){const D=rs[M];U=U1.clone(D.uniforms)}else U=_.uniforms;return U}function I(_,M){let U;for(let D=0,z=d.length;D<z;D++){const q=d[D];if(q.cacheKey===M){U=q,++U.usedTimes;break}}return U===void 0&&(U=new gy(i,M,_,o),d.push(U)),U}function P(_){if(--_.usedTimes===0){const M=d.indexOf(_);d[M]=d[d.length-1],d.pop(),_.destroy()}}function B(_){c.remove(_)}function k(){c.dispose()}return{getParameters:m,getProgramCacheKey:y,getUniforms:C,acquireProgram:I,releaseProgram:P,releaseShaderCache:B,programs:d,dispose:k}}function yy(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function My(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Mm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sm(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(h,u,p,x,w,f){let m=i[t];return m===void 0?(m={id:h.id,object:h,geometry:u,material:p,groupOrder:x,renderOrder:h.renderOrder,z:w,group:f},i[t]=m):(m.id=h.id,m.object=h,m.geometry=u,m.material=p,m.groupOrder=x,m.renderOrder=h.renderOrder,m.z=w,m.group=f),t++,m}function a(h,u,p,x,w,f){const m=r(h,u,p,x,w,f);p.transmission>0?n.push(m):p.transparent===!0?s.push(m):e.push(m)}function c(h,u,p,x,w,f){const m=r(h,u,p,x,w,f);p.transmission>0?n.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function l(h,u){e.length>1&&e.sort(h||My),n.length>1&&n.sort(u||Mm),s.length>1&&s.sort(u||Mm)}function d(){for(let h=t,u=i.length;h<u;h++){const p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:d,sort:l}}function Sy(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Sm,i.set(n,[r])):s>=o.length?(r=new Sm,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function by(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new ie};break;case"SpotLight":e={position:new H,direction:new H,color:new ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new ie,groundColor:new ie};break;case"RectAreaLight":e={color:new ie,position:new H,halfWidth:new H,halfHeight:new H};break}return i[t.id]=e,e}}}function Ey(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Ty=0;function Ay(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ry(i){const t=new by,e=Ey(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new H);const s=new H,o=new Ue,r=new Ue;function a(l){let d=0,h=0,u=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let p=0,x=0,w=0,f=0,m=0,y=0,v=0,b=0,C=0,I=0,P=0;l.sort(Ay);for(let k=0,_=l.length;k<_;k++){const M=l[k],U=M.color,D=M.intensity,z=M.distance,q=M.shadow&&M.shadow.map?M.shadow.map.texture:null;if(M.isAmbientLight)d+=U.r*D,h+=U.g*D,u+=U.b*D;else if(M.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(M.sh.coefficients[G],D);P++}else if(M.isDirectionalLight){const G=t.get(M);if(G.color.copy(M.color).multiplyScalar(M.intensity),M.castShadow){const nt=M.shadow,$=e.get(M);$.shadowIntensity=nt.intensity,$.shadowBias=nt.bias,$.shadowNormalBias=nt.normalBias,$.shadowRadius=nt.radius,$.shadowMapSize=nt.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=M.shadow.matrix,y++}n.directional[p]=G,p++}else if(M.isSpotLight){const G=t.get(M);G.position.setFromMatrixPosition(M.matrixWorld),G.color.copy(U).multiplyScalar(D),G.distance=z,G.coneCos=Math.cos(M.angle),G.penumbraCos=Math.cos(M.angle*(1-M.penumbra)),G.decay=M.decay,n.spot[w]=G;const nt=M.shadow;if(M.map&&(n.spotLightMap[C]=M.map,C++,nt.updateMatrices(M),M.castShadow&&I++),n.spotLightMatrix[w]=nt.matrix,M.castShadow){const $=e.get(M);$.shadowIntensity=nt.intensity,$.shadowBias=nt.bias,$.shadowNormalBias=nt.normalBias,$.shadowRadius=nt.radius,$.shadowMapSize=nt.mapSize,n.spotShadow[w]=$,n.spotShadowMap[w]=q,b++}w++}else if(M.isRectAreaLight){const G=t.get(M);G.color.copy(U).multiplyScalar(D),G.halfWidth.set(M.width*.5,0,0),G.halfHeight.set(0,M.height*.5,0),n.rectArea[f]=G,f++}else if(M.isPointLight){const G=t.get(M);if(G.color.copy(M.color).multiplyScalar(M.intensity),G.distance=M.distance,G.decay=M.decay,M.castShadow){const nt=M.shadow,$=e.get(M);$.shadowIntensity=nt.intensity,$.shadowBias=nt.bias,$.shadowNormalBias=nt.normalBias,$.shadowRadius=nt.radius,$.shadowMapSize=nt.mapSize,$.shadowCameraNear=nt.camera.near,$.shadowCameraFar=nt.camera.far,n.pointShadow[x]=$,n.pointShadowMap[x]=q,n.pointShadowMatrix[x]=M.shadow.matrix,v++}n.point[x]=G,x++}else if(M.isHemisphereLight){const G=t.get(M);G.skyColor.copy(M.color).multiplyScalar(D),G.groundColor.copy(M.groundColor).multiplyScalar(D),n.hemi[m]=G,m++}}f>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ot.LTC_FLOAT_1,n.rectAreaLTC2=Ot.LTC_FLOAT_2):(n.rectAreaLTC1=Ot.LTC_HALF_1,n.rectAreaLTC2=Ot.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=h,n.ambient[2]=u;const B=n.hash;(B.directionalLength!==p||B.pointLength!==x||B.spotLength!==w||B.rectAreaLength!==f||B.hemiLength!==m||B.numDirectionalShadows!==y||B.numPointShadows!==v||B.numSpotShadows!==b||B.numSpotMaps!==C||B.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=w,n.rectArea.length=f,n.point.length=x,n.hemi.length=m,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=b+C-I,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=P,B.directionalLength=p,B.pointLength=x,B.spotLength=w,B.rectAreaLength=f,B.hemiLength=m,B.numDirectionalShadows=y,B.numPointShadows=v,B.numSpotShadows=b,B.numSpotMaps=C,B.numLightProbes=P,n.version=Ty++)}function c(l,d){let h=0,u=0,p=0,x=0,w=0;const f=d.matrixWorldInverse;for(let m=0,y=l.length;m<y;m++){const v=l[m];if(v.isDirectionalLight){const b=n.directional[h];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),h++}else if(v.isSpotLight){const b=n.spot[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(f),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(f),p++}else if(v.isRectAreaLight){const b=n.rectArea[x];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(f),r.identity(),o.copy(v.matrixWorld),o.premultiply(f),r.extractRotation(o),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(r),b.halfHeight.applyMatrix4(r),x++}else if(v.isPointLight){const b=n.point[u];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(f),u++}else if(v.isHemisphereLight){const b=n.hemi[w];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(f),w++}}}return{setup:a,setupView:c,state:n}}function bm(i){const t=new Ry(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function o(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function Cy(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new bm(i),t.set(s,[a])):o>=r.length?(a=new bm(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Py extends Gr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=dg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Iy extends Gr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Ly=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Dy=`uniform sampler2D shadow_pass;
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
}`;function Uy(i,t,e){let n=new iu;const s=new Vt,o=new Vt,r=new qe,a=new Py({depthPacking:hg}),c=new Iy,l={},d=e.maxTextureSize,h={[mo]:ci,[ci]:mo,[Ce]:Ce},u=new us({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:Ly,fragmentShader:Dy}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const x=new On;x.setAttribute("position",new bi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new g(x,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=d1;let m=this.type;this.render=function(I,P,B){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||I.length===0)return;const k=i.getRenderTarget(),_=i.getActiveCubeFace(),M=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ho),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const D=m!==Ps&&this.type===Ps,z=m===Ps&&this.type!==Ps;for(let q=0,G=I.length;q<G;q++){const nt=I[q],$=nt.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);const rt=$.getFrameExtents();if(s.multiply(rt),o.copy($.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/rt.x),s.x=o.x*rt.x,$.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/rt.y),s.y=o.y*rt.y,$.mapSize.y=o.y)),$.map===null||D===!0||z===!0){const xt=this.type!==Ps?{minFilter:mi,magFilter:mi}:{};$.map!==null&&$.map.dispose(),$.map=new go(s.x,s.y,xt),$.map.texture.name=nt.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();const mt=$.getViewportCount();for(let xt=0;xt<mt;xt++){const Ht=$.getViewport(xt);r.set(o.x*Ht.x,o.y*Ht.y,o.x*Ht.z,o.y*Ht.w),U.viewport(r),$.updateMatrices(nt,xt),n=$.getFrustum(),b(P,B,$.camera,nt,this.type)}$.isPointLightShadow!==!0&&this.type===Ps&&y($,B),$.needsUpdate=!1}m=this.type,f.needsUpdate=!1,i.setRenderTarget(k,_,M)};function y(I,P){const B=t.update(w);u.defines.VSM_SAMPLES!==I.blurSamples&&(u.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new go(s.x,s.y)),u.uniforms.shadow_pass.value=I.map.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(P,null,B,u,w,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value=I.mapSize,p.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(P,null,B,p,w,null)}function v(I,P,B,k){let _=null;const M=B.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(M!==void 0)_=M;else if(_=B.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const U=_.uuid,D=P.uuid;let z=l[U];z===void 0&&(z={},l[U]=z);let q=z[D];q===void 0&&(q=_.clone(),z[D]=q,P.addEventListener("dispose",C)),_=q}if(_.visible=P.visible,_.wireframe=P.wireframe,k===Ps?_.side=P.shadowSide!==null?P.shadowSide:P.side:_.side=P.shadowSide!==null?P.shadowSide:h[P.side],_.alphaMap=P.alphaMap,_.alphaTest=P.alphaTest,_.map=P.map,_.clipShadows=P.clipShadows,_.clippingPlanes=P.clippingPlanes,_.clipIntersection=P.clipIntersection,_.displacementMap=P.displacementMap,_.displacementScale=P.displacementScale,_.displacementBias=P.displacementBias,_.wireframeLinewidth=P.wireframeLinewidth,_.linewidth=P.linewidth,B.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const U=i.properties.get(_);U.light=B}return _}function b(I,P,B,k,_){if(I.visible===!1)return;if(I.layers.test(P.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&_===Ps)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,I.matrixWorld);const D=t.update(I),z=I.material;if(Array.isArray(z)){const q=D.groups;for(let G=0,nt=q.length;G<nt;G++){const $=q[G],rt=z[$.materialIndex];if(rt&&rt.visible){const mt=v(I,rt,k,_);I.onBeforeShadow(i,I,P,B,D,mt,$),i.renderBufferDirect(B,null,D,mt,I,$),I.onAfterShadow(i,I,P,B,D,mt,$)}}}else if(z.visible){const q=v(I,z,k,_);I.onBeforeShadow(i,I,P,B,D,q,null),i.renderBufferDirect(B,null,D,q,I,null),I.onAfterShadow(i,I,P,B,D,q,null)}}const U=I.children;for(let D=0,z=U.length;D<z;D++)b(U[D],P,B,k,_)}function C(I){I.target.removeEventListener("dispose",C);for(const B in l){const k=l[B],_=I.target.uuid;_ in k&&(k[_].dispose(),delete k[_])}}}const Ny={[nh]:ih,[sh]:ah,[oh]:ch,[Ur]:rh,[ih]:nh,[ah]:sh,[ch]:oh,[rh]:Ur};function Fy(i){function t(){let Y=!1;const Rt=new qe;let K=null;const ot=new qe(0,0,0,0);return{setMask:function(wt){K!==wt&&!Y&&(i.colorMask(wt,wt,wt,wt),K=wt)},setLocked:function(wt){Y=wt},setClear:function(wt,tt,bt,Xt,le){le===!0&&(wt*=Xt,tt*=Xt,bt*=Xt),Rt.set(wt,tt,bt,Xt),ot.equals(Rt)===!1&&(i.clearColor(wt,tt,bt,Xt),ot.copy(Rt))},reset:function(){Y=!1,K=null,ot.set(-1,0,0,0)}}}function e(){let Y=!1,Rt=!1,K=null,ot=null,wt=null;return{setReversed:function(tt){Rt=tt},setTest:function(tt){tt?Pt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(tt){K!==tt&&!Y&&(i.depthMask(tt),K=tt)},setFunc:function(tt){if(Rt&&(tt=Ny[tt]),ot!==tt){switch(tt){case nh:i.depthFunc(i.NEVER);break;case ih:i.depthFunc(i.ALWAYS);break;case sh:i.depthFunc(i.LESS);break;case Ur:i.depthFunc(i.LEQUAL);break;case oh:i.depthFunc(i.EQUAL);break;case rh:i.depthFunc(i.GEQUAL);break;case ah:i.depthFunc(i.GREATER);break;case ch:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=tt}},setLocked:function(tt){Y=tt},setClear:function(tt){wt!==tt&&(i.clearDepth(tt),wt=tt)},reset:function(){Y=!1,K=null,ot=null,wt=null}}}function n(){let Y=!1,Rt=null,K=null,ot=null,wt=null,tt=null,bt=null,Xt=null,le=null;return{setTest:function(Jt){Y||(Jt?Pt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Jt){Rt!==Jt&&!Y&&(i.stencilMask(Jt),Rt=Jt)},setFunc:function(Jt,de,sn){(K!==Jt||ot!==de||wt!==sn)&&(i.stencilFunc(Jt,de,sn),K=Jt,ot=de,wt=sn)},setOp:function(Jt,de,sn){(tt!==Jt||bt!==de||Xt!==sn)&&(i.stencilOp(Jt,de,sn),tt=Jt,bt=de,Xt=sn)},setLocked:function(Jt){Y=Jt},setClear:function(Jt){le!==Jt&&(i.clearStencil(Jt),le=Jt)},reset:function(){Y=!1,Rt=null,K=null,ot=null,wt=null,tt=null,bt=null,Xt=null,le=null}}}const s=new t,o=new e,r=new n,a=new WeakMap,c=new WeakMap;let l={},d={},h=new WeakMap,u=[],p=null,x=!1,w=null,f=null,m=null,y=null,v=null,b=null,C=null,I=new ie(0,0,0),P=0,B=!1,k=null,_=null,M=null,U=null,D=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,G=0;const nt=i.getParameter(i.VERSION);nt.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(nt)[1]),q=G>=1):nt.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),q=G>=2);let $=null,rt={};const mt=i.getParameter(i.SCISSOR_BOX),xt=i.getParameter(i.VIEWPORT),Ht=new qe().fromArray(mt),se=new qe().fromArray(xt);function st(Y,Rt,K,ot){const wt=new Uint8Array(4),tt=i.createTexture();i.bindTexture(Y,tt),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let bt=0;bt<K;bt++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Rt,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(Rt+bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return tt}const vt={};vt[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),Pt(i.DEPTH_TEST),o.setFunc(Ur),it(!1),at(Dp),Pt(i.CULL_FACE),R(ho);function Pt(Y){l[Y]!==!0&&(i.enable(Y),l[Y]=!0)}function Ut(Y){l[Y]!==!1&&(i.disable(Y),l[Y]=!1)}function re(Y,Rt){return d[Y]!==Rt?(i.bindFramebuffer(Y,Rt),d[Y]=Rt,Y===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Rt),Y===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Rt),!0):!1}function jt(Y,Rt){let K=u,ot=!1;if(Y){K=h.get(Rt),K===void 0&&(K=[],h.set(Rt,K));const wt=Y.textures;if(K.length!==wt.length||K[0]!==i.COLOR_ATTACHMENT0){for(let tt=0,bt=wt.length;tt<bt;tt++)K[tt]=i.COLOR_ATTACHMENT0+tt;K.length=wt.length,ot=!0}}else K[0]!==i.BACK&&(K[0]=i.BACK,ot=!0);ot&&i.drawBuffers(K)}function Ct(Y){return p!==Y?(i.useProgram(Y),p=Y,!0):!1}const Dt={[zo]:i.FUNC_ADD,[U2]:i.FUNC_SUBTRACT,[N2]:i.FUNC_REVERSE_SUBTRACT};Dt[F2]=i.MIN,Dt[O2]=i.MAX;const Gt={[B2]:i.ZERO,[z2]:i.ONE,[k2]:i.SRC_COLOR,[th]:i.SRC_ALPHA,[q2]:i.SRC_ALPHA_SATURATE,[W2]:i.DST_COLOR,[V2]:i.DST_ALPHA,[H2]:i.ONE_MINUS_SRC_COLOR,[eh]:i.ONE_MINUS_SRC_ALPHA,[X2]:i.ONE_MINUS_DST_COLOR,[G2]:i.ONE_MINUS_DST_ALPHA,[Y2]:i.CONSTANT_COLOR,[$2]:i.ONE_MINUS_CONSTANT_COLOR,[Z2]:i.CONSTANT_ALPHA,[K2]:i.ONE_MINUS_CONSTANT_ALPHA};function R(Y,Rt,K,ot,wt,tt,bt,Xt,le,Jt){if(Y===ho){x===!0&&(Ut(i.BLEND),x=!1);return}if(x===!1&&(Pt(i.BLEND),x=!0),Y!==D2){if(Y!==w||Jt!==B){if((f!==zo||v!==zo)&&(i.blendEquation(i.FUNC_ADD),f=zo,v=zo),Jt)switch(Y){case Rr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dr:i.blendFunc(i.ONE,i.ONE);break;case Up:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Np:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}else switch(Y){case Rr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Dr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Up:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Np:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Y);break}m=null,y=null,b=null,C=null,I.set(0,0,0),P=0,w=Y,B=Jt}return}wt=wt||Rt,tt=tt||K,bt=bt||ot,(Rt!==f||wt!==v)&&(i.blendEquationSeparate(Dt[Rt],Dt[wt]),f=Rt,v=wt),(K!==m||ot!==y||tt!==b||bt!==C)&&(i.blendFuncSeparate(Gt[K],Gt[ot],Gt[tt],Gt[bt]),m=K,y=ot,b=tt,C=bt),(Xt.equals(I)===!1||le!==P)&&(i.blendColor(Xt.r,Xt.g,Xt.b,le),I.copy(Xt),P=le),w=Y,B=!1}function ft(Y,Rt){Y.side===Ce?Ut(i.CULL_FACE):Pt(i.CULL_FACE);let K=Y.side===ci;Rt&&(K=!K),it(K),Y.blending===Rr&&Y.transparent===!1?R(ho):R(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),s.setMask(Y.colorWrite);const ot=Y.stencilWrite;r.setTest(ot),ot&&(r.setMask(Y.stencilWriteMask),r.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),r.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Tt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Pt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(Y){k!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),k=Y)}function at(Y){Y!==I2?(Pt(i.CULL_FACE),Y!==_&&(Y===Dp?i.cullFace(i.BACK):Y===L2?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),_=Y}function ut(Y){Y!==M&&(q&&i.lineWidth(Y),M=Y)}function Tt(Y,Rt,K){Y?(Pt(i.POLYGON_OFFSET_FILL),(U!==Rt||D!==K)&&(i.polygonOffset(Rt,K),U=Rt,D=K)):Ut(i.POLYGON_OFFSET_FILL)}function It(Y){Y?Pt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function L(Y){Y===void 0&&(Y=i.TEXTURE0+z-1),$!==Y&&(i.activeTexture(Y),$=Y)}function E(Y,Rt,K){K===void 0&&($===null?K=i.TEXTURE0+z-1:K=$);let ot=rt[K];ot===void 0&&(ot={type:void 0,texture:void 0},rt[K]=ot),(ot.type!==Y||ot.texture!==Rt)&&($!==K&&(i.activeTexture(K),$=K),i.bindTexture(Y,Rt||vt[Y]),ot.type=Y,ot.texture=Rt)}function V(){const Y=rt[$];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function lt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Mt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ht(){try{i.texSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function kt(){try{i.texSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Lt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function dt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function me(){try{i.texStorage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function At(){try{i.texStorage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function gt(){try{i.texImage2D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function ct(){try{i.texImage3D.apply(i,arguments)}catch(Y){console.error("THREE.WebGLState:",Y)}}function Et(Y){Ht.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),Ht.copy(Y))}function St(Y){se.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),se.copy(Y))}function Zt(Y,Rt){let K=c.get(Rt);K===void 0&&(K=new WeakMap,c.set(Rt,K));let ot=K.get(Y);ot===void 0&&(ot=i.getUniformBlockIndex(Rt,Y.name),K.set(Y,ot))}function Bt(Y,Rt){const ot=c.get(Rt).get(Y);a.get(Rt)!==ot&&(i.uniformBlockBinding(Rt,ot,Y.__bindingPointIndex),a.set(Rt,ot))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},$=null,rt={},d={},h=new WeakMap,u=[],p=null,x=!1,w=null,f=null,m=null,y=null,v=null,b=null,C=null,I=new ie(0,0,0),P=0,B=!1,k=null,_=null,M=null,U=null,D=null,Ht.set(0,0,i.canvas.width,i.canvas.height),se.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:Pt,disable:Ut,bindFramebuffer:re,drawBuffers:jt,useProgram:Ct,setBlending:R,setMaterial:ft,setFlipSided:it,setCullFace:at,setLineWidth:ut,setPolygonOffset:Tt,setScissorTest:It,activeTexture:L,bindTexture:E,unbindTexture:V,compressedTexImage2D:lt,compressedTexImage3D:Mt,texImage2D:gt,texImage3D:ct,updateUBOMapping:Zt,uniformBlockBinding:Bt,texStorage2D:me,texStorage3D:At,texSubImage2D:ht,texSubImage3D:kt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:dt,scissor:Et,viewport:St,reset:fe}}function Em(i,t,e,n){const s=Oy(n);switch(e){case x1:return i*t;case w1:return i*t;case y1:return i*t*2;case Kh:return i*t/s.components*s.byteLength;case Jh:return i*t/s.components*s.byteLength;case M1:return i*t*2/s.components*s.byteLength;case jh:return i*t*2/s.components*s.byteLength;case v1:return i*t*3/s.components*s.byteLength;case $i:return i*t*4/s.components*s.byteLength;case Qh:return i*t*4/s.components*s.byteLength;case zc:case kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Hc:case Vc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case fh:case mh:return Math.max(i,16)*Math.max(t,8)/4;case uh:case ph:return Math.max(i,8)*Math.max(t,8)/2;case gh:case _h:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Mh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Th:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ah:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Rh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ch:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ph:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ih:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Lh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gc:case Dh:case Uh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case S1:case Nh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fh:case Oh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Oy(i){switch(i){case Fs:case m1:return{byteLength:1,components:1};case Ba:case g1:case Vr:return{byteLength:2,components:1};case $h:case Zh:return{byteLength:2,components:4};case Go:case Yh:case ls:return{byteLength:4,components:1};case _1:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function By(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Vt,d=new WeakMap;let h;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,E){return p?new OffscreenCanvas(L,E):za("canvas")}function w(L,E,V){let lt=1;const Mt=It(L);if((Mt.width>V||Mt.height>V)&&(lt=V/Math.max(Mt.width,Mt.height)),lt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ht=Math.floor(lt*Mt.width),kt=Math.floor(lt*Mt.height);h===void 0&&(h=x(ht,kt));const Lt=E?x(ht,kt):h;return Lt.width=ht,Lt.height=kt,Lt.getContext("2d").drawImage(L,0,0,ht,kt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Mt.width+"x"+Mt.height+") to ("+ht+"x"+kt+")."),Lt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Mt.width+"x"+Mt.height+")."),L;return L}function f(L){return L.generateMipmaps&&L.minFilter!==mi&&L.minFilter!==qi}function m(L){i.generateMipmap(L)}function y(L,E,V,lt,Mt=!1){if(L!==null){if(i[L]!==void 0)return i[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ht=E;if(E===i.RED&&(V===i.FLOAT&&(ht=i.R32F),V===i.HALF_FLOAT&&(ht=i.R16F),V===i.UNSIGNED_BYTE&&(ht=i.R8)),E===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(ht=i.R8UI),V===i.UNSIGNED_SHORT&&(ht=i.R16UI),V===i.UNSIGNED_INT&&(ht=i.R32UI),V===i.BYTE&&(ht=i.R8I),V===i.SHORT&&(ht=i.R16I),V===i.INT&&(ht=i.R32I)),E===i.RG&&(V===i.FLOAT&&(ht=i.RG32F),V===i.HALF_FLOAT&&(ht=i.RG16F),V===i.UNSIGNED_BYTE&&(ht=i.RG8)),E===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(ht=i.RG8UI),V===i.UNSIGNED_SHORT&&(ht=i.RG16UI),V===i.UNSIGNED_INT&&(ht=i.RG32UI),V===i.BYTE&&(ht=i.RG8I),V===i.SHORT&&(ht=i.RG16I),V===i.INT&&(ht=i.RG32I)),E===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),V===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),V===i.UNSIGNED_INT&&(ht=i.RGB32UI),V===i.BYTE&&(ht=i.RGB8I),V===i.SHORT&&(ht=i.RGB16I),V===i.INT&&(ht=i.RGB32I)),E===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),V===i.UNSIGNED_INT&&(ht=i.RGBA32UI),V===i.BYTE&&(ht=i.RGBA8I),V===i.SHORT&&(ht=i.RGBA16I),V===i.INT&&(ht=i.RGBA32I)),E===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),E===i.RGBA){const kt=Mt?Qc:We.getTransfer(lt);V===i.FLOAT&&(ht=i.RGBA32F),V===i.HALF_FLOAT&&(ht=i.RGBA16F),V===i.UNSIGNED_BYTE&&(ht=kt===rn?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function v(L,E){let V;return L?E===null||E===Go||E===Or?V=i.DEPTH24_STENCIL8:E===ls?V=i.DEPTH32F_STENCIL8:E===Ba&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Go||E===Or?V=i.DEPTH_COMPONENT24:E===ls?V=i.DEPTH_COMPONENT32F:E===Ba&&(V=i.DEPTH_COMPONENT16),V}function b(L,E){return f(L)===!0||L.isFramebufferTexture&&L.minFilter!==mi&&L.minFilter!==qi?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function C(L){const E=L.target;E.removeEventListener("dispose",C),P(E),E.isVideoTexture&&d.delete(E)}function I(L){const E=L.target;E.removeEventListener("dispose",I),k(E)}function P(L){const E=n.get(L);if(E.__webglInit===void 0)return;const V=L.source,lt=u.get(V);if(lt){const Mt=lt[E.__cacheKey];Mt.usedTimes--,Mt.usedTimes===0&&B(L),Object.keys(lt).length===0&&u.delete(V)}n.remove(L)}function B(L){const E=n.get(L);i.deleteTexture(E.__webglTexture);const V=L.source,lt=u.get(V);delete lt[E.__cacheKey],r.memory.textures--}function k(L){const E=n.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(E.__webglFramebuffer[lt]))for(let Mt=0;Mt<E.__webglFramebuffer[lt].length;Mt++)i.deleteFramebuffer(E.__webglFramebuffer[lt][Mt]);else i.deleteFramebuffer(E.__webglFramebuffer[lt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[lt])}else{if(Array.isArray(E.__webglFramebuffer))for(let lt=0;lt<E.__webglFramebuffer.length;lt++)i.deleteFramebuffer(E.__webglFramebuffer[lt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let lt=0;lt<E.__webglColorRenderbuffer.length;lt++)E.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[lt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const V=L.textures;for(let lt=0,Mt=V.length;lt<Mt;lt++){const ht=n.get(V[lt]);ht.__webglTexture&&(i.deleteTexture(ht.__webglTexture),r.memory.textures--),n.remove(V[lt])}n.remove(L)}let _=0;function M(){_=0}function U(){const L=_;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),_+=1,L}function D(L){const E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function z(L,E){const V=n.get(L);if(L.isVideoTexture&&ut(L),L.isRenderTargetTexture===!1&&L.version>0&&V.__version!==L.version){const lt=L.image;if(lt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{se(V,L,E);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+E)}function q(L,E){const V=n.get(L);if(L.version>0&&V.__version!==L.version){se(V,L,E);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+E)}function G(L,E){const V=n.get(L);if(L.version>0&&V.__version!==L.version){se(V,L,E);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+E)}function nt(L,E){const V=n.get(L);if(L.version>0&&V.__version!==L.version){st(V,L,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+E)}const $={[Xe]:i.REPEAT,[Jn]:i.CLAMP_TO_EDGE,[hh]:i.MIRRORED_REPEAT},rt={[mi]:i.NEAREST,[og]:i.NEAREST_MIPMAP_NEAREST,[oc]:i.NEAREST_MIPMAP_LINEAR,[qi]:i.LINEAR,[ld]:i.LINEAR_MIPMAP_NEAREST,[Ho]:i.LINEAR_MIPMAP_LINEAR},mt={[fg]:i.NEVER,[vg]:i.ALWAYS,[pg]:i.LESS,[E1]:i.LEQUAL,[mg]:i.EQUAL,[xg]:i.GEQUAL,[gg]:i.GREATER,[_g]:i.NOTEQUAL};function xt(L,E){if(E.type===ls&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===qi||E.magFilter===ld||E.magFilter===oc||E.magFilter===Ho||E.minFilter===qi||E.minFilter===ld||E.minFilter===oc||E.minFilter===Ho)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,$[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,$[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,$[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,rt[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,rt[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,mt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===mi||E.minFilter!==oc&&E.minFilter!==Ho||E.type===ls&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Ht(L,E){let V=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",C));const lt=E.source;let Mt=u.get(lt);Mt===void 0&&(Mt={},u.set(lt,Mt));const ht=D(E);if(ht!==L.__cacheKey){Mt[ht]===void 0&&(Mt[ht]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,V=!0),Mt[ht].usedTimes++;const kt=Mt[L.__cacheKey];kt!==void 0&&(Mt[L.__cacheKey].usedTimes--,kt.usedTimes===0&&B(E)),L.__cacheKey=ht,L.__webglTexture=Mt[ht].texture}return V}function se(L,E,V){let lt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(lt=i.TEXTURE_3D);const Mt=Ht(L,E),ht=E.source;e.bindTexture(lt,L.__webglTexture,i.TEXTURE0+V);const kt=n.get(ht);if(ht.version!==kt.__version||Mt===!0){e.activeTexture(i.TEXTURE0+V);const Lt=We.getPrimaries(We.workingColorSpace),dt=E.colorSpace===lo?null:We.getPrimaries(E.colorSpace),me=E.colorSpace===lo||Lt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);let At=w(E.image,!1,s.maxTextureSize);At=Tt(E,At);const gt=o.convert(E.format,E.colorSpace),ct=o.convert(E.type);let Et=y(E.internalFormat,gt,ct,E.colorSpace,E.isVideoTexture);xt(lt,E);let St;const Zt=E.mipmaps,Bt=E.isVideoTexture!==!0,fe=kt.__version===void 0||Mt===!0,Y=ht.dataReady,Rt=b(E,At);if(E.isDepthTexture)Et=v(E.format===Br,E.type),fe&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Et,At.width,At.height):e.texImage2D(i.TEXTURE_2D,0,Et,At.width,At.height,0,gt,ct,null));else if(E.isDataTexture)if(Zt.length>0){Bt&&fe&&e.texStorage2D(i.TEXTURE_2D,Rt,Et,Zt[0].width,Zt[0].height);for(let K=0,ot=Zt.length;K<ot;K++)St=Zt[K],Bt?Y&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,St.width,St.height,gt,ct,St.data):e.texImage2D(i.TEXTURE_2D,K,Et,St.width,St.height,0,gt,ct,St.data);E.generateMipmaps=!1}else Bt?(fe&&e.texStorage2D(i.TEXTURE_2D,Rt,Et,At.width,At.height),Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,At.width,At.height,gt,ct,At.data)):e.texImage2D(i.TEXTURE_2D,0,Et,At.width,At.height,0,gt,ct,At.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Bt&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Et,Zt[0].width,Zt[0].height,At.depth);for(let K=0,ot=Zt.length;K<ot;K++)if(St=Zt[K],E.format!==$i)if(gt!==null)if(Bt){if(Y)if(E.layerUpdates.size>0){const wt=Em(St.width,St.height,E.format,E.type);for(const tt of E.layerUpdates){const bt=St.data.subarray(tt*wt/St.data.BYTES_PER_ELEMENT,(tt+1)*wt/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,tt,St.width,St.height,1,gt,bt,0,0)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,St.width,St.height,At.depth,gt,St.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,Et,St.width,St.height,At.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?Y&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,St.width,St.height,At.depth,gt,ct,St.data):e.texImage3D(i.TEXTURE_2D_ARRAY,K,Et,St.width,St.height,At.depth,0,gt,ct,St.data)}else{Bt&&fe&&e.texStorage2D(i.TEXTURE_2D,Rt,Et,Zt[0].width,Zt[0].height);for(let K=0,ot=Zt.length;K<ot;K++)St=Zt[K],E.format!==$i?gt!==null?Bt?Y&&e.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,St.width,St.height,gt,St.data):e.compressedTexImage2D(i.TEXTURE_2D,K,Et,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?Y&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,St.width,St.height,gt,ct,St.data):e.texImage2D(i.TEXTURE_2D,K,Et,St.width,St.height,0,gt,ct,St.data)}else if(E.isDataArrayTexture)if(Bt){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Rt,Et,At.width,At.height,At.depth),Y)if(E.layerUpdates.size>0){const K=Em(At.width,At.height,E.format,E.type);for(const ot of E.layerUpdates){const wt=At.data.subarray(ot*K/At.data.BYTES_PER_ELEMENT,(ot+1)*K/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,At.width,At.height,1,gt,ct,wt)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,gt,ct,At.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,At.width,At.height,At.depth,0,gt,ct,At.data);else if(E.isData3DTexture)Bt?(fe&&e.texStorage3D(i.TEXTURE_3D,Rt,Et,At.width,At.height,At.depth),Y&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,gt,ct,At.data)):e.texImage3D(i.TEXTURE_3D,0,Et,At.width,At.height,At.depth,0,gt,ct,At.data);else if(E.isFramebufferTexture){if(fe)if(Bt)e.texStorage2D(i.TEXTURE_2D,Rt,Et,At.width,At.height);else{let K=At.width,ot=At.height;for(let wt=0;wt<Rt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Et,K,ot,0,gt,ct,null),K>>=1,ot>>=1}}else if(Zt.length>0){if(Bt&&fe){const K=It(Zt[0]);e.texStorage2D(i.TEXTURE_2D,Rt,Et,K.width,K.height)}for(let K=0,ot=Zt.length;K<ot;K++)St=Zt[K],Bt?Y&&e.texSubImage2D(i.TEXTURE_2D,K,0,0,gt,ct,St):e.texImage2D(i.TEXTURE_2D,K,Et,gt,ct,St);E.generateMipmaps=!1}else if(Bt){if(fe){const K=It(At);e.texStorage2D(i.TEXTURE_2D,Rt,Et,K.width,K.height)}Y&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,ct,At)}else e.texImage2D(i.TEXTURE_2D,0,Et,gt,ct,At);f(E)&&m(lt),kt.__version=ht.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function st(L,E,V){if(E.image.length!==6)return;const lt=Ht(L,E),Mt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+V);const ht=n.get(Mt);if(Mt.version!==ht.__version||lt===!0){e.activeTexture(i.TEXTURE0+V);const kt=We.getPrimaries(We.workingColorSpace),Lt=E.colorSpace===lo?null:We.getPrimaries(E.colorSpace),dt=E.colorSpace===lo||kt===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const me=E.isCompressedTexture||E.image[0].isCompressedTexture,At=E.image[0]&&E.image[0].isDataTexture,gt=[];for(let ot=0;ot<6;ot++)!me&&!At?gt[ot]=w(E.image[ot],!0,s.maxCubemapSize):gt[ot]=At?E.image[ot].image:E.image[ot],gt[ot]=Tt(E,gt[ot]);const ct=gt[0],Et=o.convert(E.format,E.colorSpace),St=o.convert(E.type),Zt=y(E.internalFormat,Et,St,E.colorSpace),Bt=E.isVideoTexture!==!0,fe=ht.__version===void 0||lt===!0,Y=Mt.dataReady;let Rt=b(E,ct);xt(i.TEXTURE_CUBE_MAP,E);let K;if(me){Bt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Zt,ct.width,ct.height);for(let ot=0;ot<6;ot++){K=gt[ot].mipmaps;for(let wt=0;wt<K.length;wt++){const tt=K[wt];E.format!==$i?Et!==null?Bt?Y&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,0,0,tt.width,tt.height,Et,tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,Zt,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,0,0,tt.width,tt.height,Et,St,tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,Zt,tt.width,tt.height,0,Et,St,tt.data)}}}else{if(K=E.mipmaps,Bt&&fe){K.length>0&&Rt++;const ot=It(gt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Zt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(At){Bt?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,gt[ot].width,gt[ot].height,Et,St,gt[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Zt,gt[ot].width,gt[ot].height,0,Et,St,gt[ot].data);for(let wt=0;wt<K.length;wt++){const bt=K[wt].image[ot].image;Bt?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,0,0,bt.width,bt.height,Et,St,bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,Zt,bt.width,bt.height,0,Et,St,bt.data)}}else{Bt?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Et,St,gt[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Zt,Et,St,gt[ot]);for(let wt=0;wt<K.length;wt++){const tt=K[wt];Bt?Y&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,0,0,Et,St,tt.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,Zt,Et,St,tt.image[ot])}}}f(E)&&m(i.TEXTURE_CUBE_MAP),ht.__version=Mt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function vt(L,E,V,lt,Mt,ht){const kt=o.convert(V.format,V.colorSpace),Lt=o.convert(V.type),dt=y(V.internalFormat,kt,Lt,V.colorSpace);if(!n.get(E).__hasExternalTextures){const At=Math.max(1,E.width>>ht),gt=Math.max(1,E.height>>ht);Mt===i.TEXTURE_3D||Mt===i.TEXTURE_2D_ARRAY?e.texImage3D(Mt,ht,dt,At,gt,E.depth,0,kt,Lt,null):e.texImage2D(Mt,ht,dt,At,gt,0,kt,Lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),at(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,Mt,n.get(V).__webglTexture,0,it(E)):(Mt===i.TEXTURE_2D||Mt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Mt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,Mt,n.get(V).__webglTexture,ht),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(L,E,V){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){const lt=E.depthTexture,Mt=lt&&lt.isDepthTexture?lt.type:null,ht=v(E.stencilBuffer,Mt),kt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=it(E);at(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Lt,ht,E.width,E.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Lt,ht,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ht,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,L)}else{const lt=E.textures;for(let Mt=0;Mt<lt.length;Mt++){const ht=lt[Mt],kt=o.convert(ht.format,ht.colorSpace),Lt=o.convert(ht.type),dt=y(ht.internalFormat,kt,Lt,ht.colorSpace),me=it(E);V&&at(E)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,me,dt,E.width,E.height):at(E)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,me,dt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,dt,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(L,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(E.depthTexture).__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),z(E.depthTexture,0);const lt=n.get(E.depthTexture).__webglTexture,Mt=it(E);if(E.depthTexture.format===Cr)at(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,lt,0);else if(E.depthTexture.format===Br)at(E)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0,Mt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,lt,0);else throw new Error("Unknown depthTexture format")}function re(L){const E=n.get(L),V=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){const lt=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),lt){const Mt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,lt.removeEventListener("dispose",Mt)};lt.addEventListener("dispose",Mt),E.__depthDisposeCallback=Mt}E.__boundDepthTexture=lt}if(L.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ut(E.__webglFramebuffer,L)}else if(V){E.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[lt]),E.__webglDepthbuffer[lt]===void 0)E.__webglDepthbuffer[lt]=i.createRenderbuffer(),Pt(E.__webglDepthbuffer[lt],L,!1);else{const Mt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,ht),i.framebufferRenderbuffer(i.FRAMEBUFFER,Mt,i.RENDERBUFFER,ht)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),Pt(E.__webglDepthbuffer,L,!1);else{const lt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Mt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Mt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,Mt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(L,E,V){const lt=n.get(L);E!==void 0&&vt(lt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&re(L)}function Ct(L){const E=L.texture,V=n.get(L),lt=n.get(E);L.addEventListener("dispose",I);const Mt=L.textures,ht=L.isWebGLCubeRenderTarget===!0,kt=Mt.length>1;if(kt||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=E.version,r.memory.textures++),ht){V.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[Lt]=[];for(let dt=0;dt<E.mipmaps.length;dt++)V.__webglFramebuffer[Lt][dt]=i.createFramebuffer()}else V.__webglFramebuffer[Lt]=i.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let Lt=0;Lt<E.mipmaps.length;Lt++)V.__webglFramebuffer[Lt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(kt)for(let Lt=0,dt=Mt.length;Lt<dt;Lt++){const me=n.get(Mt[Lt]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),r.memory.textures++)}if(L.samples>0&&at(L)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let Lt=0;Lt<Mt.length;Lt++){const dt=Mt[Lt];V.__webglColorRenderbuffer[Lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[Lt]);const me=o.convert(dt.format,dt.colorSpace),At=o.convert(dt.type),gt=y(dt.internalFormat,me,At,dt.colorSpace,L.isXRRenderTarget===!0),ct=it(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,gt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,V.__webglColorRenderbuffer[Lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(V.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ht){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),xt(i.TEXTURE_CUBE_MAP,E);for(let Lt=0;Lt<6;Lt++)if(E.mipmaps&&E.mipmaps.length>0)for(let dt=0;dt<E.mipmaps.length;dt++)vt(V.__webglFramebuffer[Lt][dt],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,dt);else vt(V.__webglFramebuffer[Lt],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);f(E)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(kt){for(let Lt=0,dt=Mt.length;Lt<dt;Lt++){const me=Mt[Lt],At=n.get(me);e.bindTexture(i.TEXTURE_2D,At.__webglTexture),xt(i.TEXTURE_2D,me),vt(V.__webglFramebuffer,L,me,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,0),f(me)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let Lt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Lt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Lt,lt.__webglTexture),xt(Lt,E),E.mipmaps&&E.mipmaps.length>0)for(let dt=0;dt<E.mipmaps.length;dt++)vt(V.__webglFramebuffer[dt],L,E,i.COLOR_ATTACHMENT0,Lt,dt);else vt(V.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,Lt,0);f(E)&&m(Lt),e.unbindTexture()}L.depthBuffer&&re(L)}function Dt(L){const E=L.textures;for(let V=0,lt=E.length;V<lt;V++){const Mt=E[V];if(f(Mt)){const ht=L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,kt=n.get(Mt).__webglTexture;e.bindTexture(ht,kt),m(ht),e.unbindTexture()}}}const Gt=[],R=[];function ft(L){if(L.samples>0){if(at(L)===!1){const E=L.textures,V=L.width,lt=L.height;let Mt=i.COLOR_BUFFER_BIT;const ht=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(L),Lt=E.length>1;if(Lt)for(let dt=0;dt<E.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let dt=0;dt<E.length;dt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(Mt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(Mt|=i.STENCIL_BUFFER_BIT)),Lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[dt]);const me=n.get(E[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,V,lt,0,0,V,lt,Mt,i.NEAREST),c===!0&&(Gt.length=0,R.length=0,Gt.push(i.COLOR_ATTACHMENT0+dt),L.depthBuffer&&L.resolveDepthBuffer===!1&&(Gt.push(ht),R.push(ht),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,R)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Lt)for(let dt=0;dt<E.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,kt.__webglColorRenderbuffer[dt]);const me=n.get(E[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,me,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){const E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function it(L){return Math.min(s.maxSamples,L.samples)}function at(L){const E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function ut(L){const E=r.render.frame;d.get(L)!==E&&(d.set(L,E),L.update())}function Tt(L,E){const V=L.colorSpace,lt=L.format,Mt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||V!==xo&&V!==lo&&(We.getTransfer(V)===rn?(lt!==$i||Mt!==Fs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function It(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=M,this.setTexture2D=z,this.setTexture2DArray=q,this.setTexture3D=G,this.setTextureCube=nt,this.rebindTextures=jt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=Dt,this.updateMultisampleRenderTarget=ft,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=at}function zy(i,t){function e(n,s=lo){let o;const r=We.getTransfer(s);if(n===Fs)return i.UNSIGNED_BYTE;if(n===$h)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Zh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_1)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===m1)return i.BYTE;if(n===g1)return i.SHORT;if(n===Ba)return i.UNSIGNED_SHORT;if(n===Yh)return i.INT;if(n===Go)return i.UNSIGNED_INT;if(n===ls)return i.FLOAT;if(n===Vr)return i.HALF_FLOAT;if(n===x1)return i.ALPHA;if(n===v1)return i.RGB;if(n===$i)return i.RGBA;if(n===w1)return i.LUMINANCE;if(n===y1)return i.LUMINANCE_ALPHA;if(n===Cr)return i.DEPTH_COMPONENT;if(n===Br)return i.DEPTH_STENCIL;if(n===Kh)return i.RED;if(n===Jh)return i.RED_INTEGER;if(n===M1)return i.RG;if(n===jh)return i.RG_INTEGER;if(n===Qh)return i.RGBA_INTEGER;if(n===zc||n===kc||n===Hc||n===Vc)if(r===rn)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===zc)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Hc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Vc)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===zc)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kc)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Hc)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Vc)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===uh||n===fh||n===ph||n===mh)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===uh)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===fh)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ph)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mh)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gh||n===_h||n===xh)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===gh||n===_h)return r===rn?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===xh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===vh||n===wh||n===yh||n===Mh||n===Sh||n===bh||n===Eh||n===Th||n===Ah||n===Rh||n===Ch||n===Ph||n===Ih||n===Lh)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===vh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Eh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Th)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ah)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ch)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ph)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ih)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Lh)return r===rn?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gc||n===Dh||n===Uh)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===Gc)return r===rn?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dh)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Uh)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===S1||n===Nh||n===Fh||n===Oh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===Gc)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Nh)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fh)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class ky extends ri{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class qt extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Hy={type:"move"};class Bd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const w of t.hand.values()){const f=e.getJointPose(w,n),m=this._getHandJoint(l,w);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,x=.005;l.inputState.pinching&&u>p+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=p-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Hy)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Vy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gy=`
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

}`;class Wy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Wn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new us({vertexShader:Vy,fragmentShader:Gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new g(new Ee(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Xy extends Xo{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,d=null,h=null,u=null,p=null,x=null;const w=new Wy,f=e.getContextAttributes();let m=null,y=null;const v=[],b=[],C=new Vt;let I=null;const P=new ri;P.layers.enable(1),P.viewport=new qe;const B=new ri;B.layers.enable(2),B.viewport=new qe;const k=[P,B],_=new ky;_.layers.enable(1),_.layers.enable(2);let M=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let vt=v[st];return vt===void 0&&(vt=new Bd,v[st]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(st){let vt=v[st];return vt===void 0&&(vt=new Bd,v[st]=vt),vt.getGripSpace()},this.getHand=function(st){let vt=v[st];return vt===void 0&&(vt=new Bd,v[st]=vt),vt.getHandSpace()};function D(st){const vt=b.indexOf(st.inputSource);if(vt===-1)return;const Pt=v[vt];Pt!==void 0&&(Pt.update(st.inputSource,st.frame,l||r),Pt.dispatchEvent({type:st.type,data:st.inputSource}))}function z(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",q);for(let st=0;st<v.length;st++){const vt=b[st];vt!==null&&(b[st]=null,v[st].disconnect(vt))}M=null,U=null,w.reset(),t.setRenderTarget(m),p=null,u=null,h=null,s=null,y=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){o=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){a=st,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(st){l=st},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",z),s.addEventListener("inputsourceschange",q),f.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){const vt={antialias:f.antialias,alpha:!0,depth:f.depth,stencil:f.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new go(p.framebufferWidth,p.framebufferHeight,{format:$i,type:Fs,colorSpace:t.outputColorSpace,stencilBuffer:f.stencil})}else{let vt=null,Pt=null,Ut=null;f.depth&&(Ut=f.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=f.stencil?Br:Cr,Pt=f.stencil?Or:Go);const re={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:o};h=new XRWebGLBinding(s,e),u=h.createProjectionLayer(re),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new go(u.textureWidth,u.textureHeight,{format:$i,type:Fs,depthTexture:new z1(u.textureWidth,u.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:f.stencil,colorSpace:t.outputColorSpace,samples:f.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function q(st){for(let vt=0;vt<st.removed.length;vt++){const Pt=st.removed[vt],Ut=b.indexOf(Pt);Ut>=0&&(b[Ut]=null,v[Ut].disconnect(Pt))}for(let vt=0;vt<st.added.length;vt++){const Pt=st.added[vt];let Ut=b.indexOf(Pt);if(Ut===-1){for(let jt=0;jt<v.length;jt++)if(jt>=b.length){b.push(Pt),Ut=jt;break}else if(b[jt]===null){b[jt]=Pt,Ut=jt;break}if(Ut===-1)break}const re=v[Ut];re&&re.connect(Pt)}}const G=new H,nt=new H;function $(st,vt,Pt){G.setFromMatrixPosition(vt.matrixWorld),nt.setFromMatrixPosition(Pt.matrixWorld);const Ut=G.distanceTo(nt),re=vt.projectionMatrix.elements,jt=Pt.projectionMatrix.elements,Ct=re[14]/(re[10]-1),Dt=re[14]/(re[10]+1),Gt=(re[9]+1)/re[5],R=(re[9]-1)/re[5],ft=(re[8]-1)/re[0],it=(jt[8]+1)/jt[0],at=Ct*ft,ut=Ct*it,Tt=Ut/(-ft+it),It=Tt*-ft;if(vt.matrixWorld.decompose(st.position,st.quaternion,st.scale),st.translateX(It),st.translateZ(Tt),st.matrixWorld.compose(st.position,st.quaternion,st.scale),st.matrixWorldInverse.copy(st.matrixWorld).invert(),re[10]===-1)st.projectionMatrix.copy(vt.projectionMatrix),st.projectionMatrixInverse.copy(vt.projectionMatrixInverse);else{const L=Ct+Tt,E=Dt+Tt,V=at-It,lt=ut+(Ut-It),Mt=Gt*Dt/E*L,ht=R*Dt/E*L;st.projectionMatrix.makePerspective(V,lt,Mt,ht,L,E),st.projectionMatrixInverse.copy(st.projectionMatrix).invert()}}function rt(st,vt){vt===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(vt.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let vt=st.near,Pt=st.far;w.texture!==null&&(w.depthNear>0&&(vt=w.depthNear),w.depthFar>0&&(Pt=w.depthFar)),_.near=B.near=P.near=vt,_.far=B.far=P.far=Pt,(M!==_.near||U!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),M=_.near,U=_.far);const Ut=st.parent,re=_.cameras;rt(_,Ut);for(let jt=0;jt<re.length;jt++)rt(re[jt],Ut);re.length===2?$(_,P,B):_.projectionMatrix.copy(P.projectionMatrix),mt(st,_,Ut)};function mt(st,vt,Pt){Pt===null?st.matrix.copy(vt.matrixWorld):(st.matrix.copy(Pt.matrixWorld),st.matrix.invert(),st.matrix.multiply(vt.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(vt.projectionMatrix),st.projectionMatrixInverse.copy(vt.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=zr*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(st){c=st,u!==null&&(u.fixedFoveation=st),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=st)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(_)};let xt=null;function Ht(st,vt){if(d=vt.getViewerPose(l||r),x=vt,d!==null){const Pt=d.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let Ut=!1;Pt.length!==_.cameras.length&&(_.cameras.length=0,Ut=!0);for(let jt=0;jt<Pt.length;jt++){const Ct=Pt[jt];let Dt=null;if(p!==null)Dt=p.getViewport(Ct);else{const R=h.getViewSubImage(u,Ct);Dt=R.viewport,jt===0&&(t.setRenderTargetTextures(y,R.colorTexture,u.ignoreDepthValues?void 0:R.depthStencilTexture),t.setRenderTarget(y))}let Gt=k[jt];Gt===void 0&&(Gt=new ri,Gt.layers.enable(jt),Gt.viewport=new qe,k[jt]=Gt),Gt.matrix.fromArray(Ct.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Ct.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),jt===0&&(_.matrix.copy(Gt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Ut===!0&&_.cameras.push(Gt)}const re=s.enabledFeatures;if(re&&re.includes("depth-sensing")){const jt=h.getDepthInformation(Pt[0]);jt&&jt.isValid&&jt.texture&&w.init(t,jt,s.renderState)}}for(let Pt=0;Pt<v.length;Pt++){const Ut=b[Pt],re=v[Pt];Ut!==null&&re!==void 0&&re.update(Ut,vt,l||r)}xt&&xt(st,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),x=null}const se=new O1;se.setAnimationLoop(Ht),this.setAnimationLoop=function(st){xt=st},this.dispose=function(){}}}const Lo=new hs,qy=new Ue;function Yy(i,t){function e(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function n(f,m){m.color.getRGB(f.fogColor.value,D1(i)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function s(f,m,y,v,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(f,m):m.isMeshToonMaterial?(o(f,m),h(f,m)):m.isMeshPhongMaterial?(o(f,m),d(f,m)):m.isMeshStandardMaterial?(o(f,m),u(f,m),m.isMeshPhysicalMaterial&&p(f,m,b)):m.isMeshMatcapMaterial?(o(f,m),x(f,m)):m.isMeshDepthMaterial?o(f,m):m.isMeshDistanceMaterial?(o(f,m),w(f,m)):m.isMeshNormalMaterial?o(f,m):m.isLineBasicMaterial?(r(f,m),m.isLineDashedMaterial&&a(f,m)):m.isPointsMaterial?c(f,m,y,v):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,e(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===ci&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,e(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===ci&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,e(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,e(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const y=t.get(m),v=y.envMap,b=y.envMapRotation;v&&(f.envMap.value=v,Lo.copy(b),Lo.x*=-1,Lo.y*=-1,Lo.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Lo.y*=-1,Lo.z*=-1),f.envMapRotation.value.setFromMatrix4(qy.makeRotationFromEuler(Lo)),f.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,f.aoMapTransform))}function r(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform))}function a(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,y,v){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*y,f.scale.value=v*.5,m.map&&(f.map.value=m.map,e(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,e(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,e(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function d(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function h(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,y){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ci&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=y.texture,f.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,f.specularIntensityMapTransform))}function x(f,m){m.matcap&&(f.matcap.value=m.matcap)}function w(f,m){const y=t.get(m).light;f.referencePosition.value.setFromMatrixPosition(y.matrixWorld),f.nearDistance.value=y.shadow.camera.near,f.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $y(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,v){const b=v.program;n.uniformBlockBinding(y,b)}function l(y,v){let b=s[y.id];b===void 0&&(x(y),b=d(y),s[y.id]=b,y.addEventListener("dispose",f));const C=v.program;n.updateUBOMapping(y,C);const I=t.render.frame;o[y.id]!==I&&(u(y),o[y.id]=I)}function d(y){const v=h();y.__bindingPointIndex=v;const b=i.createBuffer(),C=y.__size,I=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,C,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,b),b}function h(){for(let y=0;y<a;y++)if(r.indexOf(y)===-1)return r.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){const v=s[y.id],b=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let I=0,P=b.length;I<P;I++){const B=Array.isArray(b[I])?b[I]:[b[I]];for(let k=0,_=B.length;k<_;k++){const M=B[k];if(p(M,I,k,C)===!0){const U=M.__offset,D=Array.isArray(M.value)?M.value:[M.value];let z=0;for(let q=0;q<D.length;q++){const G=D[q],nt=w(G);typeof G=="number"||typeof G=="boolean"?(M.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,U+z,M.__data)):G.isMatrix3?(M.__data[0]=G.elements[0],M.__data[1]=G.elements[1],M.__data[2]=G.elements[2],M.__data[3]=0,M.__data[4]=G.elements[3],M.__data[5]=G.elements[4],M.__data[6]=G.elements[5],M.__data[7]=0,M.__data[8]=G.elements[6],M.__data[9]=G.elements[7],M.__data[10]=G.elements[8],M.__data[11]=0):(G.toArray(M.__data,z),z+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,M.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,v,b,C){const I=y.value,P=v+"_"+b;if(C[P]===void 0)return typeof I=="number"||typeof I=="boolean"?C[P]=I:C[P]=I.clone(),!0;{const B=C[P];if(typeof I=="number"||typeof I=="boolean"){if(B!==I)return C[P]=I,!0}else if(B.equals(I)===!1)return B.copy(I),!0}return!1}function x(y){const v=y.uniforms;let b=0;const C=16;for(let P=0,B=v.length;P<B;P++){const k=Array.isArray(v[P])?v[P]:[v[P]];for(let _=0,M=k.length;_<M;_++){const U=k[_],D=Array.isArray(U.value)?U.value:[U.value];for(let z=0,q=D.length;z<q;z++){const G=D[z],nt=w(G),$=b%C,rt=$%nt.boundary,mt=$+rt;b+=rt,mt!==0&&C-mt<nt.storage&&(b+=C-mt),U.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=b,b+=nt.storage}}}const I=b%C;return I>0&&(b+=C-I),y.__size=b,y.__cache={},this}function w(y){const v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function f(y){const v=y.target;v.removeEventListener("dispose",f);const b=r.indexOf(v.__bindingPointIndex);r.splice(b,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete o[v.id]}function m(){for(const y in s)i.deleteBuffer(s[y]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class Zy{constructor(t={}){const{canvas:e=Fg(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=r;const p=new Uint32Array(4),x=new Int32Array(4);let w=null,f=null;const m=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ve,this.toneMapping=uo,this.toneMappingExposure=1;const v=this;let b=!1,C=0,I=0,P=null,B=-1,k=null;const _=new qe,M=new qe;let U=null;const D=new ie(0);let z=0,q=e.width,G=e.height,nt=1,$=null,rt=null;const mt=new qe(0,0,q,G),xt=new qe(0,0,q,G);let Ht=!1;const se=new iu;let st=!1,vt=!1;const Pt=new Ue,Ut=new Ue,re=new H,jt=new qe,Ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Dt=!1;function Gt(){return P===null?nt:1}let R=n;function ft(A,O){return e.getContext(A,O)}try{const A={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${qh}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",tt,!1),R===null){const O="webgl2";if(R=ft(O,A),R===null)throw ft(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let it,at,ut,Tt,It,L,E,V,lt,Mt,ht,kt,Lt,dt,me,At,gt,ct,Et,St,Zt,Bt,fe,Y;function Rt(){it=new tw(R),it.init(),Bt=new zy(R,it),at=new $v(R,it,t,Bt),ut=new Fy(R),at.reverseDepthBuffer&&ut.buffers.depth.setReversed(!0),Tt=new iw(R),It=new yy,L=new By(R,it,ut,It,at,Bt,Tt),E=new Kv(v),V=new Qv(v),lt=new d_(R),fe=new qv(R,lt),Mt=new ew(R,lt,Tt,fe),ht=new ow(R,Mt,lt,Tt),Et=new sw(R,at,L),At=new Zv(It),kt=new wy(v,E,V,it,at,fe,At),Lt=new Yy(v,It),dt=new Sy,me=new Cy(it),ct=new Xv(v,E,V,ut,ht,u,c),gt=new Uy(v,ht,at),Y=new $y(R,Tt,at,ut),St=new Yv(R,it,Tt),Zt=new nw(R,it,Tt),Tt.programs=kt.programs,v.capabilities=at,v.extensions=it,v.properties=It,v.renderLists=dt,v.shadowMap=gt,v.state=ut,v.info=Tt}Rt();const K=new Xy(v,R);this.xr=K,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const A=it.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=it.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(A){A!==void 0&&(nt=A,this.setSize(q,G,!1))},this.getSize=function(A){return A.set(q,G)},this.setSize=function(A,O,Z=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=A,G=O,e.width=Math.floor(A*nt),e.height=Math.floor(O*nt),Z===!0&&(e.style.width=A+"px",e.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(q*nt,G*nt).floor()},this.setDrawingBufferSize=function(A,O,Z){q=A,G=O,nt=Z,e.width=Math.floor(A*Z),e.height=Math.floor(O*Z),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(_)},this.getViewport=function(A){return A.copy(mt)},this.setViewport=function(A,O,Z,j){A.isVector4?mt.set(A.x,A.y,A.z,A.w):mt.set(A,O,Z,j),ut.viewport(_.copy(mt).multiplyScalar(nt).round())},this.getScissor=function(A){return A.copy(xt)},this.setScissor=function(A,O,Z,j){A.isVector4?xt.set(A.x,A.y,A.z,A.w):xt.set(A,O,Z,j),ut.scissor(M.copy(xt).multiplyScalar(nt).round())},this.getScissorTest=function(){return Ht},this.setScissorTest=function(A){ut.setScissorTest(Ht=A)},this.setOpaqueSort=function(A){$=A},this.setTransparentSort=function(A){rt=A},this.getClearColor=function(A){return A.copy(ct.getClearColor())},this.setClearColor=function(){ct.setClearColor.apply(ct,arguments)},this.getClearAlpha=function(){return ct.getClearAlpha()},this.setClearAlpha=function(){ct.setClearAlpha.apply(ct,arguments)},this.clear=function(A=!0,O=!0,Z=!0){let j=0;if(A){let X=!1;if(P!==null){const _t=P.texture.format;X=_t===Qh||_t===jh||_t===Jh}if(X){const _t=P.texture.type,Ft=_t===Fs||_t===Go||_t===Ba||_t===Or||_t===$h||_t===Zh,Yt=ct.getClearColor(),Kt=ct.getClearAlpha(),ae=Yt.r,ue=Yt.g,oe=Yt.b;Ft?(p[0]=ae,p[1]=ue,p[2]=oe,p[3]=Kt,R.clearBufferuiv(R.COLOR,0,p)):(x[0]=ae,x[1]=ue,x[2]=oe,x[3]=Kt,R.clearBufferiv(R.COLOR,0,x))}else j|=R.COLOR_BUFFER_BIT}O&&(j|=R.DEPTH_BUFFER_BIT,R.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),Z&&(j|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",tt,!1),dt.dispose(),me.dispose(),It.dispose(),E.dispose(),V.dispose(),ht.dispose(),fe.dispose(),Y.dispose(),kt.dispose(),K.dispose(),K.removeEventListener("sessionstart",Je),K.removeEventListener("sessionend",Bn),Ge.stop()};function ot(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const A=Tt.autoReset,O=gt.enabled,Z=gt.autoUpdate,j=gt.needsUpdate,X=gt.type;Rt(),Tt.autoReset=A,gt.enabled=O,gt.autoUpdate=Z,gt.needsUpdate=j,gt.type=X}function tt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function bt(A){const O=A.target;O.removeEventListener("dispose",bt),Xt(O)}function Xt(A){le(A),It.remove(A)}function le(A){const O=It.get(A).programs;O!==void 0&&(O.forEach(function(Z){kt.releaseProgram(Z)}),A.isShaderMaterial&&kt.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,Z,j,X,_t){O===null&&(O=Ct);const Ft=X.isMesh&&X.matrixWorld.determinant()<0,Yt=Pe(A,O,Z,j,X);ut.setMaterial(j,Ft);let Kt=Z.index,ae=1;if(j.wireframe===!0){if(Kt=Mt.getWireframeAttribute(Z),Kt===void 0)return;ae=2}const ue=Z.drawRange,oe=Z.attributes.position;let Me=ue.start*ae,Ae=(ue.start+ue.count)*ae;_t!==null&&(Me=Math.max(Me,_t.start*ae),Ae=Math.min(Ae,(_t.start+_t.count)*ae)),Kt!==null?(Me=Math.max(Me,0),Ae=Math.min(Ae,Kt.count)):oe!=null&&(Me=Math.max(Me,0),Ae=Math.min(Ae,oe.count));const He=Ae-Me;if(He<0||He===1/0)return;fe.setup(X,j,Yt,Z,Kt);let zn,Le=St;if(Kt!==null&&(zn=lt.get(Kt),Le=Zt,Le.setIndex(zn)),X.isMesh)j.wireframe===!0?(ut.setLineWidth(j.wireframeLinewidth*Gt()),Le.setMode(R.LINES)):Le.setMode(R.TRIANGLES);else if(X.isLine){let ne=j.linewidth;ne===void 0&&(ne=1),ut.setLineWidth(ne*Gt()),X.isLineSegments?Le.setMode(R.LINES):X.isLineLoop?Le.setMode(R.LINE_LOOP):Le.setMode(R.LINE_STRIP)}else X.isPoints?Le.setMode(R.POINTS):X.isSprite&&Le.setMode(R.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Le.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))Le.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{const ne=X._multiDrawStarts,an=X._multiDrawCounts,xe=X._multiDrawCount,mn=Kt?lt.get(Kt).bytesPerElement:1,Qn=It.get(j).currentProgram.getUniforms();for(let hn=0;hn<xe;hn++)Qn.setValue(R,"_gl_DrawID",hn),Le.render(ne[hn]/mn,an[hn])}else if(X.isInstancedMesh)Le.renderInstances(Me,He,X.count);else if(Z.isInstancedBufferGeometry){const ne=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,an=Math.min(Z.instanceCount,ne);Le.renderInstances(Me,He,an)}else Le.render(Me,He)};function Jt(A,O,Z){A.transparent===!0&&A.side===Ce&&A.forceSinglePass===!1?(A.side=ci,A.needsUpdate=!0,Ne(A,O,Z),A.side=mo,A.needsUpdate=!0,Ne(A,O,Z),A.side=Ce):Ne(A,O,Z)}this.compile=function(A,O,Z=null){Z===null&&(Z=A),f=me.get(Z),f.init(O),y.push(f),Z.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(f.pushLight(X),X.castShadow&&f.pushShadow(X))}),A!==Z&&A.traverseVisible(function(X){X.isLight&&X.layers.test(O.layers)&&(f.pushLight(X),X.castShadow&&f.pushShadow(X))}),f.setupLights();const j=new Set;return A.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;const _t=X.material;if(_t)if(Array.isArray(_t))for(let Ft=0;Ft<_t.length;Ft++){const Yt=_t[Ft];Jt(Yt,Z,X),j.add(Yt)}else Jt(_t,Z,X),j.add(_t)}),y.pop(),f=null,j},this.compileAsync=function(A,O,Z=null){const j=this.compile(A,O,Z);return new Promise(X=>{function _t(){if(j.forEach(function(Ft){It.get(Ft).currentProgram.isReady()&&j.delete(Ft)}),j.size===0){X(A);return}setTimeout(_t,10)}it.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let de=null;function sn(A){de&&de(A)}function Je(){Ge.stop()}function Bn(){Ge.start()}const Ge=new O1;Ge.setAnimationLoop(sn),typeof self<"u"&&Ge.setContext(self),this.setAnimationLoop=function(A){de=A,K.setAnimationLoop(A),A===null?Ge.stop():Ge.start()},K.addEventListener("sessionstart",Je),K.addEventListener("sessionend",Bn),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(O),O=K.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,O,P),f=me.get(A,y.length),f.init(O),y.push(f),Ut.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),se.setFromProjectionMatrix(Ut),vt=this.localClippingEnabled,st=At.init(this.clippingPlanes,vt),w=dt.get(A,m.length),w.init(),m.push(w),K.enabled===!0&&K.isPresenting===!0){const _t=v.xr.getDepthSensingMesh();_t!==null&&on(_t,O,-1/0,v.sortObjects)}on(A,O,0,v.sortObjects),w.finish(),v.sortObjects===!0&&w.sort($,rt),Dt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Dt&&ct.addToRenderList(w,A),this.info.render.frame++,st===!0&&At.beginShadows();const Z=f.state.shadowsArray;gt.render(Z,A,O),st===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const j=w.opaque,X=w.transmissive;if(f.setupLights(),O.isArrayCamera){const _t=O.cameras;if(X.length>0)for(let Ft=0,Yt=_t.length;Ft<Yt;Ft++){const Kt=_t[Ft];Ri(j,X,A,Kt)}Dt&&ct.render(A);for(let Ft=0,Yt=_t.length;Ft<Yt;Ft++){const Kt=_t[Ft];Pn(w,A,Kt,Kt.viewport)}}else X.length>0&&Ri(j,X,A,O),Dt&&ct.render(A),Pn(w,A,O);P!==null&&(L.updateMultisampleRenderTarget(P),L.updateRenderTargetMipmap(P)),A.isScene===!0&&A.onAfterRender(v,A,O),fe.resetDefaultState(),B=-1,k=null,y.pop(),y.length>0?(f=y[y.length-1],st===!0&&At.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,m.pop(),m.length>0?w=m[m.length-1]:w=null};function on(A,O,Z,j){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)f.pushLight(A),A.castShadow&&f.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||se.intersectsSprite(A)){j&&jt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Ut);const Ft=ht.update(A),Yt=A.material;Yt.visible&&w.push(A,Ft,Yt,Z,jt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||se.intersectsObject(A))){const Ft=ht.update(A),Yt=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),jt.copy(A.boundingSphere.center)):(Ft.boundingSphere===null&&Ft.computeBoundingSphere(),jt.copy(Ft.boundingSphere.center)),jt.applyMatrix4(A.matrixWorld).applyMatrix4(Ut)),Array.isArray(Yt)){const Kt=Ft.groups;for(let ae=0,ue=Kt.length;ae<ue;ae++){const oe=Kt[ae],Me=Yt[oe.materialIndex];Me&&Me.visible&&w.push(A,Ft,Me,Z,jt.z,oe)}}else Yt.visible&&w.push(A,Ft,Yt,Z,jt.z,null)}}const _t=A.children;for(let Ft=0,Yt=_t.length;Ft<Yt;Ft++)on(_t[Ft],O,Z,j)}function Pn(A,O,Z,j){const X=A.opaque,_t=A.transmissive,Ft=A.transparent;f.setupLightsView(Z),st===!0&&At.setGlobalState(v.clippingPlanes,Z),j&&ut.viewport(_.copy(j)),X.length>0&&ke(X,O,Z),_t.length>0&&ke(_t,O,Z),Ft.length>0&&ke(Ft,O,Z),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Ri(A,O,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[j.id]===void 0&&(f.state.transmissionRenderTarget[j.id]=new go(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Vr:Fs,minFilter:Ho,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:We.workingColorSpace}));const _t=f.state.transmissionRenderTarget[j.id],Ft=j.viewport||_;_t.setSize(Ft.z,Ft.w);const Yt=v.getRenderTarget();v.setRenderTarget(_t),v.getClearColor(D),z=v.getClearAlpha(),z<1&&v.setClearColor(16777215,.5),v.clear(),Dt&&ct.render(Z);const Kt=v.toneMapping;v.toneMapping=uo;const ae=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),f.setupLightsView(j),st===!0&&At.setGlobalState(v.clippingPlanes,j),ke(A,Z,j),L.updateMultisampleRenderTarget(_t),L.updateRenderTargetMipmap(_t),it.has("WEBGL_multisampled_render_to_texture")===!1){let ue=!1;for(let oe=0,Me=O.length;oe<Me;oe++){const Ae=O[oe],He=Ae.object,zn=Ae.geometry,Le=Ae.material,ne=Ae.group;if(Le.side===Ce&&He.layers.test(j.layers)){const an=Le.side;Le.side=ci,Le.needsUpdate=!0,bn(He,Z,j,zn,Le,ne),Le.side=an,Le.needsUpdate=!0,ue=!0}}ue===!0&&(L.updateMultisampleRenderTarget(_t),L.updateRenderTargetMipmap(_t))}v.setRenderTarget(Yt),v.setClearColor(D,z),ae!==void 0&&(j.viewport=ae),v.toneMapping=Kt}function ke(A,O,Z){const j=O.isScene===!0?O.overrideMaterial:null;for(let X=0,_t=A.length;X<_t;X++){const Ft=A[X],Yt=Ft.object,Kt=Ft.geometry,ae=j===null?Ft.material:j,ue=Ft.group;Yt.layers.test(Z.layers)&&bn(Yt,O,Z,Kt,ae,ue)}}function bn(A,O,Z,j,X,_t){A.onBeforeRender(v,O,Z,j,X,_t),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),X.onBeforeRender(v,O,Z,j,A,_t),X.transparent===!0&&X.side===Ce&&X.forceSinglePass===!1?(X.side=ci,X.needsUpdate=!0,v.renderBufferDirect(Z,O,j,X,A,_t),X.side=mo,X.needsUpdate=!0,v.renderBufferDirect(Z,O,j,X,A,_t),X.side=Ce):v.renderBufferDirect(Z,O,j,X,A,_t),A.onAfterRender(v,O,Z,j,X,_t)}function Ne(A,O,Z){O.isScene!==!0&&(O=Ct);const j=It.get(A),X=f.state.lights,_t=f.state.shadowsArray,Ft=X.state.version,Yt=kt.getParameters(A,X.state,_t,O,Z),Kt=kt.getProgramCacheKey(Yt);let ae=j.programs;j.environment=A.isMeshStandardMaterial?O.environment:null,j.fog=O.fog,j.envMap=(A.isMeshStandardMaterial?V:E).get(A.envMap||j.environment),j.envMapRotation=j.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,ae===void 0&&(A.addEventListener("dispose",bt),ae=new Map,j.programs=ae);let ue=ae.get(Kt);if(ue!==void 0){if(j.currentProgram===ue&&j.lightsStateVersion===Ft)return Re(A,Yt),ue}else Yt.uniforms=kt.getUniforms(A),A.onBeforeCompile(Yt,v),ue=kt.acquireProgram(Yt,Kt),ae.set(Kt,ue),j.uniforms=Yt.uniforms;const oe=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(oe.clippingPlanes=At.uniform),Re(A,Yt),j.needsLights=Ie(A),j.lightsStateVersion=Ft,j.needsLights&&(oe.ambientLightColor.value=X.state.ambient,oe.lightProbe.value=X.state.probe,oe.directionalLights.value=X.state.directional,oe.directionalLightShadows.value=X.state.directionalShadow,oe.spotLights.value=X.state.spot,oe.spotLightShadows.value=X.state.spotShadow,oe.rectAreaLights.value=X.state.rectArea,oe.ltc_1.value=X.state.rectAreaLTC1,oe.ltc_2.value=X.state.rectAreaLTC2,oe.pointLights.value=X.state.point,oe.pointLightShadows.value=X.state.pointShadow,oe.hemisphereLights.value=X.state.hemi,oe.directionalShadowMap.value=X.state.directionalShadowMap,oe.directionalShadowMatrix.value=X.state.directionalShadowMatrix,oe.spotShadowMap.value=X.state.spotShadowMap,oe.spotLightMatrix.value=X.state.spotLightMatrix,oe.spotLightMap.value=X.state.spotLightMap,oe.pointShadowMap.value=X.state.pointShadowMap,oe.pointShadowMatrix.value=X.state.pointShadowMatrix),j.currentProgram=ue,j.uniformsList=null,ue}function Xn(A){if(A.uniformsList===null){const O=A.currentProgram.getUniforms();A.uniformsList=Xc.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Re(A,O){const Z=It.get(A);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function Pe(A,O,Z,j,X){O.isScene!==!0&&(O=Ct),L.resetTextureUnits();const _t=O.fog,Ft=j.isMeshStandardMaterial?O.environment:null,Yt=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:xo,Kt=(j.isMeshStandardMaterial?V:E).get(j.envMap||Ft),ae=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,ue=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),oe=!!Z.morphAttributes.position,Me=!!Z.morphAttributes.normal,Ae=!!Z.morphAttributes.color;let He=uo;j.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(He=v.toneMapping);const zn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Le=zn!==void 0?zn.length:0,ne=It.get(j),an=f.state.lights;if(st===!0&&(vt===!0||A!==k)){const ti=A===k&&j.id===B;At.setState(j,A,ti)}let xe=!1;j.version===ne.__version?(ne.needsLights&&ne.lightsStateVersion!==an.state.version||ne.outputColorSpace!==Yt||X.isBatchedMesh&&ne.batching===!1||!X.isBatchedMesh&&ne.batching===!0||X.isBatchedMesh&&ne.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&ne.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&ne.instancing===!1||!X.isInstancedMesh&&ne.instancing===!0||X.isSkinnedMesh&&ne.skinning===!1||!X.isSkinnedMesh&&ne.skinning===!0||X.isInstancedMesh&&ne.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&ne.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&ne.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&ne.instancingMorph===!1&&X.morphTexture!==null||ne.envMap!==Kt||j.fog===!0&&ne.fog!==_t||ne.numClippingPlanes!==void 0&&(ne.numClippingPlanes!==At.numPlanes||ne.numIntersection!==At.numIntersection)||ne.vertexAlphas!==ae||ne.vertexTangents!==ue||ne.morphTargets!==oe||ne.morphNormals!==Me||ne.morphColors!==Ae||ne.toneMapping!==He||ne.morphTargetsCount!==Le)&&(xe=!0):(xe=!0,ne.__version=j.version);let mn=ne.currentProgram;xe===!0&&(mn=Ne(j,O,X));let Qn=!1,hn=!1,Yr=!1;const ln=mn.getUniforms(),Ci=ne.uniforms;if(ut.useProgram(mn.program)&&(Qn=!0,hn=!0,Yr=!0),j.id!==B&&(B=j.id,hn=!0),Qn||k!==A){at.reverseDepthBuffer?(Pt.copy(A.projectionMatrix),Bg(Pt),zg(Pt),ln.setValue(R,"projectionMatrix",Pt)):ln.setValue(R,"projectionMatrix",A.projectionMatrix),ln.setValue(R,"viewMatrix",A.matrixWorldInverse);const ti=ln.map.cameraPosition;ti!==void 0&&ti.setValue(R,re.setFromMatrixPosition(A.matrixWorld)),at.logarithmicDepthBuffer&&ln.setValue(R,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&ln.setValue(R,"isOrthographic",A.isOrthographicCamera===!0),k!==A&&(k=A,hn=!0,Yr=!0)}if(X.isSkinnedMesh){ln.setOptional(R,X,"bindMatrix"),ln.setOptional(R,X,"bindMatrixInverse");const ti=X.skeleton;ti&&(ti.boneTexture===null&&ti.computeBoneTexture(),ln.setValue(R,"boneTexture",ti.boneTexture,L))}X.isBatchedMesh&&(ln.setOptional(R,X,"batchingTexture"),ln.setValue(R,"batchingTexture",X._matricesTexture,L),ln.setOptional(R,X,"batchingIdTexture"),ln.setValue(R,"batchingIdTexture",X._indirectTexture,L),ln.setOptional(R,X,"batchingColorTexture"),X._colorsTexture!==null&&ln.setValue(R,"batchingColorTexture",X._colorsTexture,L));const Zo=Z.morphAttributes;if((Zo.position!==void 0||Zo.normal!==void 0||Zo.color!==void 0)&&Et.update(X,Z,mn),(hn||ne.receiveShadow!==X.receiveShadow)&&(ne.receiveShadow=X.receiveShadow,ln.setValue(R,"receiveShadow",X.receiveShadow)),j.isMeshGouraudMaterial&&j.envMap!==null&&(Ci.envMap.value=Kt,Ci.flipEnvMap.value=Kt.isCubeTexture&&Kt.isRenderTargetTexture===!1?-1:1),j.isMeshStandardMaterial&&j.envMap===null&&O.environment!==null&&(Ci.envMapIntensity.value=O.environmentIntensity),hn&&(ln.setValue(R,"toneMappingExposure",v.toneMappingExposure),ne.needsLights&&Fe(Ci,Yr),_t&&j.fog===!0&&Lt.refreshFogUniforms(Ci,_t),Lt.refreshMaterialUniforms(Ci,j,nt,G,f.state.transmissionRenderTarget[A.id]),Xc.upload(R,Xn(ne),Ci,L)),j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Xc.upload(R,Xn(ne),Ci,L),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&ln.setValue(R,"center",X.center),ln.setValue(R,"modelViewMatrix",X.modelViewMatrix),ln.setValue(R,"normalMatrix",X.normalMatrix),ln.setValue(R,"modelMatrix",X.matrixWorld),j.isShaderMaterial||j.isRawShaderMaterial){const ti=j.uniformsGroups;for(let Ko=0,$a=ti.length;Ko<$a;Ko++){const $r=ti[Ko];Y.update($r,mn),Y.bind($r,mn)}}return mn}function Fe(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function Ie(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(A,O,Z){It.get(A.texture).__webglTexture=O,It.get(A.depthTexture).__webglTexture=Z;const j=It.get(A);j.__hasExternalTextures=!0,j.__autoAllocateDepthBuffer=Z===void 0,j.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),j.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,O){const Z=It.get(A);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,Z=0){P=A,C=O,I=Z;let j=!0,X=null,_t=!1,Ft=!1;if(A){const Kt=It.get(A);if(Kt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(R.FRAMEBUFFER,null),j=!1;else if(Kt.__webglFramebuffer===void 0)L.setupRenderTarget(A);else if(Kt.__hasExternalTextures)L.rebindTextures(A,It.get(A.texture).__webglTexture,It.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const oe=A.depthTexture;if(Kt.__boundDepthTexture!==oe){if(oe!==null&&It.has(oe)&&(A.width!==oe.image.width||A.height!==oe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(A)}}const ae=A.texture;(ae.isData3DTexture||ae.isDataArrayTexture||ae.isCompressedArrayTexture)&&(Ft=!0);const ue=It.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ue[O])?X=ue[O][Z]:X=ue[O],_t=!0):A.samples>0&&L.useMultisampledRTT(A)===!1?X=It.get(A).__webglMultisampledFramebuffer:Array.isArray(ue)?X=ue[Z]:X=ue,_.copy(A.viewport),M.copy(A.scissor),U=A.scissorTest}else _.copy(mt).multiplyScalar(nt).floor(),M.copy(xt).multiplyScalar(nt).floor(),U=Ht;if(ut.bindFramebuffer(R.FRAMEBUFFER,X)&&j&&ut.drawBuffers(A,X),ut.viewport(_),ut.scissor(M),ut.setScissorTest(U),_t){const Kt=It.get(A.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+O,Kt.__webglTexture,Z)}else if(Ft){const Kt=It.get(A.texture),ae=O||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,Kt.__webglTexture,Z||0,ae)}B=-1},this.readRenderTargetPixels=function(A,O,Z,j,X,_t,Ft){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Yt=It.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(Yt=Yt[Ft]),Yt){ut.bindFramebuffer(R.FRAMEBUFFER,Yt);try{const Kt=A.texture,ae=Kt.format,ue=Kt.type;if(!at.textureFormatReadable(ae)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!at.textureTypeReadable(ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-j&&Z>=0&&Z<=A.height-X&&R.readPixels(O,Z,j,X,Bt.convert(ae),Bt.convert(ue),_t)}finally{const Kt=P!==null?It.get(P).__webglFramebuffer:null;ut.bindFramebuffer(R.FRAMEBUFFER,Kt)}}},this.readRenderTargetPixelsAsync=async function(A,O,Z,j,X,_t,Ft){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Yt=It.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(Yt=Yt[Ft]),Yt){const Kt=A.texture,ae=Kt.format,ue=Kt.type;if(!at.textureFormatReadable(ae))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!at.textureTypeReadable(ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=A.width-j&&Z>=0&&Z<=A.height-X){ut.bindFramebuffer(R.FRAMEBUFFER,Yt);const oe=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,oe),R.bufferData(R.PIXEL_PACK_BUFFER,_t.byteLength,R.STREAM_READ),R.readPixels(O,Z,j,X,Bt.convert(ae),Bt.convert(ue),0);const Me=P!==null?It.get(P).__webglFramebuffer:null;ut.bindFramebuffer(R.FRAMEBUFFER,Me);const Ae=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await Og(R,Ae,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,oe),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,_t),R.deleteBuffer(oe),R.deleteSync(Ae),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,O=null,Z=0){A.isTexture!==!0&&(Wc("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,A=arguments[1]);const j=Math.pow(2,-Z),X=Math.floor(A.image.width*j),_t=Math.floor(A.image.height*j),Ft=O!==null?O.x:0,Yt=O!==null?O.y:0;L.setTexture2D(A,0),R.copyTexSubImage2D(R.TEXTURE_2D,Z,0,0,Ft,Yt,X,_t),ut.unbindTexture()},this.copyTextureToTexture=function(A,O,Z=null,j=null,X=0){A.isTexture!==!0&&(Wc("WebGLRenderer: copyTextureToTexture function signature has changed."),j=arguments[0]||null,A=arguments[1],O=arguments[2],X=arguments[3]||0,Z=null);let _t,Ft,Yt,Kt,ae,ue;Z!==null?(_t=Z.max.x-Z.min.x,Ft=Z.max.y-Z.min.y,Yt=Z.min.x,Kt=Z.min.y):(_t=A.image.width,Ft=A.image.height,Yt=0,Kt=0),j!==null?(ae=j.x,ue=j.y):(ae=0,ue=0);const oe=Bt.convert(O.format),Me=Bt.convert(O.type);L.setTexture2D(O,0),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,O.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,O.unpackAlignment);const Ae=R.getParameter(R.UNPACK_ROW_LENGTH),He=R.getParameter(R.UNPACK_IMAGE_HEIGHT),zn=R.getParameter(R.UNPACK_SKIP_PIXELS),Le=R.getParameter(R.UNPACK_SKIP_ROWS),ne=R.getParameter(R.UNPACK_SKIP_IMAGES),an=A.isCompressedTexture?A.mipmaps[X]:A.image;R.pixelStorei(R.UNPACK_ROW_LENGTH,an.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,an.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Yt),R.pixelStorei(R.UNPACK_SKIP_ROWS,Kt),A.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,X,ae,ue,_t,Ft,oe,Me,an.data):A.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,X,ae,ue,an.width,an.height,oe,an.data):R.texSubImage2D(R.TEXTURE_2D,X,ae,ue,_t,Ft,oe,Me,an),R.pixelStorei(R.UNPACK_ROW_LENGTH,Ae),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,He),R.pixelStorei(R.UNPACK_SKIP_PIXELS,zn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Le),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ne),X===0&&O.generateMipmaps&&R.generateMipmap(R.TEXTURE_2D),ut.unbindTexture()},this.copyTextureToTexture3D=function(A,O,Z=null,j=null,X=0){A.isTexture!==!0&&(Wc("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Z=arguments[0]||null,j=arguments[1]||null,A=arguments[2],O=arguments[3],X=arguments[4]||0);let _t,Ft,Yt,Kt,ae,ue,oe,Me,Ae;const He=A.isCompressedTexture?A.mipmaps[X]:A.image;Z!==null?(_t=Z.max.x-Z.min.x,Ft=Z.max.y-Z.min.y,Yt=Z.max.z-Z.min.z,Kt=Z.min.x,ae=Z.min.y,ue=Z.min.z):(_t=He.width,Ft=He.height,Yt=He.depth,Kt=0,ae=0,ue=0),j!==null?(oe=j.x,Me=j.y,Ae=j.z):(oe=0,Me=0,Ae=0);const zn=Bt.convert(O.format),Le=Bt.convert(O.type);let ne;if(O.isData3DTexture)L.setTexture3D(O,0),ne=R.TEXTURE_3D;else if(O.isDataArrayTexture||O.isCompressedArrayTexture)L.setTexture2DArray(O,0),ne=R.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,O.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,O.unpackAlignment);const an=R.getParameter(R.UNPACK_ROW_LENGTH),xe=R.getParameter(R.UNPACK_IMAGE_HEIGHT),mn=R.getParameter(R.UNPACK_SKIP_PIXELS),Qn=R.getParameter(R.UNPACK_SKIP_ROWS),hn=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,He.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,He.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,Kt),R.pixelStorei(R.UNPACK_SKIP_ROWS,ae),R.pixelStorei(R.UNPACK_SKIP_IMAGES,ue),A.isDataTexture||A.isData3DTexture?R.texSubImage3D(ne,X,oe,Me,Ae,_t,Ft,Yt,zn,Le,He.data):O.isCompressedArrayTexture?R.compressedTexSubImage3D(ne,X,oe,Me,Ae,_t,Ft,Yt,zn,He.data):R.texSubImage3D(ne,X,oe,Me,Ae,_t,Ft,Yt,zn,Le,He),R.pixelStorei(R.UNPACK_ROW_LENGTH,an),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,xe),R.pixelStorei(R.UNPACK_SKIP_PIXELS,mn),R.pixelStorei(R.UNPACK_SKIP_ROWS,Qn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,hn),X===0&&O.generateMipmaps&&R.generateMipmap(ne),ut.unbindTexture()},this.initRenderTarget=function(A){It.get(A).__webglFramebuffer===void 0&&L.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?L.setTextureCube(A,0):A.isData3DTexture?L.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?L.setTexture2DArray(A,0):L.setTexture2D(A,0),ut.unbindTexture()},this.resetState=function(){C=0,I=0,P=null,ut.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Is}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===eu?"display-p3":"srgb",e.unpackColorSpace=We.workingColorSpace===hl?"display-p3":"srgb"}}class Ai{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ie(t),this.near=e,this.far=n}clone(){return new Ai(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ki extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hs,this.environmentIntensity=1,this.environmentRotation=new hs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Ky{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=zh,this.updateRanges=[],this.version=0,this.uuid=ds()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ds()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ds()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const ii=new H;class il{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix4(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyNormalMatrix(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.transformDirection(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Yi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Yi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Yi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Yi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Yi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),s=Ye(s,this.array),o=Ye(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new bi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new il(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Hh extends Gr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let vr;const wa=new H,wr=new H,yr=new H,Mr=new Vt,ya=new Vt,W1=new Ue,Tc=new H,Ma=new H,Ac=new H,Tm=new Vt,zd=new Vt,Am=new Vt;class Rm extends Sn{constructor(t=new Hh){if(super(),this.isSprite=!0,this.type="Sprite",vr===void 0){vr=new On;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ky(e,5);vr.setIndex([0,1,2,0,2,3]),vr.setAttribute("position",new il(n,3,0,!1)),vr.setAttribute("uv",new il(n,2,3,!1))}this.geometry=vr,this.material=t,this.center=new Vt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),wr.setFromMatrixScale(this.matrixWorld),W1.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),yr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&wr.multiplyScalar(-yr.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;Rc(Tc.set(-.5,-.5,0),yr,r,wr,s,o),Rc(Ma.set(.5,-.5,0),yr,r,wr,s,o),Rc(Ac.set(.5,.5,0),yr,r,wr,s,o),Tm.set(0,0),zd.set(1,0),Am.set(1,1);let a=t.ray.intersectTriangle(Tc,Ma,Ac,!1,wa);if(a===null&&(Rc(Ma.set(-.5,.5,0),yr,r,wr,s,o),zd.set(0,1),a=t.ray.intersectTriangle(Tc,Ac,Ma,!1,wa),a===null))return;const c=t.ray.origin.distanceTo(wa);c<t.near||c>t.far||e.push({distance:c,point:wa.clone(),uv:Ni.getInterpolation(wa,Tc,Ma,Ac,Tm,zd,Am,new Vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Rc(i,t,e,n,s,o){Mr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ya.x=o*Mr.x-s*Mr.y,ya.y=s*Mr.x+o*Mr.y):ya.copy(Mr),i.copy(t),i.x+=ya.x,i.y+=ya.y,i.applyMatrix4(W1)}class Jy extends Wn{constructor(t=null,e=1,n=1,s,o,r,a,c,l=mi,d=mi,h,u){super(null,r,a,c,l,d,s,o,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cm extends bi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Sr=new Ue,Pm=new Ue,Cc=[],Im=new qo,jy=new Ue,Sa=new g,ba=new Xa;class kd extends g{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Cm(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,jy)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qo),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),Im.copy(t.boundingBox).applyMatrix4(Sr),this.boundingBox.union(Im)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xa),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),ba.copy(t.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(ba)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,o=n.length+1,r=t*o+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(n),t.ray.intersectsSphere(ba)!==!1))for(let o=0;o<s;o++){this.getMatrixAt(o,Sr),Pm.multiplyMatrices(n,Sr),Sa.matrixWorld=Pm,Sa.raycast(t,Cc);for(let r=0,a=Cc.length;r<a;r++){const c=Cc[r];c.instanceId=o,c.object=this,e.push(c)}Cc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Cm(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Jy(new Float32Array(s*this.count),s,this.count,Kh,ls));const o=this.morphTexture.source.data.data;let r=0;for(let l=0;l<n.length;l++)r+=n[l];const a=this.geometry.morphTargetsRelative?1:1-r,c=s*t;o[c]=a,o.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Qe extends Wn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fs{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const d=n[s],u=n[s+1]-d,p=(r-d)/u;return(s+p)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new Vt:new H);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new H,s=[],o=[],r=[],a=new H,c=new Ue;for(let p=0;p<=t;p++){const x=p/t;s[p]=this.getTangentAt(x,new H)}o[0]=new H,r[0]=new H;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let p=1;p<=t;p++){if(o[p]=o[p-1].clone(),r[p]=r[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const x=Math.acos(Nn(s[p-1].dot(s[p]),-1,1));o[p].applyMatrix4(c.makeRotationAxis(a,x))}r[p].crossVectors(s[p],o[p])}if(e===!0){let p=Math.acos(Nn(o[0].dot(o[t]),-1,1));p/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(p=-p);for(let x=1;x<=t;x++)o[x].applyMatrix4(c.makeRotationAxis(s[x],p*x)),r[x].crossVectors(s[x],o[x])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ou extends fs{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Vt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),u=c-this.aX,p=l-this.aY;c=u*d-p*h+this.aX,l=u*h+p*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Qy extends ou{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function ru(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,d,h){let u=(r-o)/l-(a-o)/(l+d)+(a-r)/d,p=(a-r)/d-(c-r)/(d+h)+(c-a)/h;u*=d,p*=d,s(r,a,u,p)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const Pc=new H,Hd=new ru,Vd=new ru,Gd=new ru;class X1 extends fs{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new H){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%o]:(Pc.subVectors(s[0],s[1]).add(s[0]),l=Pc);const h=s[a%o],u=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(Pc.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=Pc),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let x=Math.pow(l.distanceToSquared(h),p),w=Math.pow(h.distanceToSquared(u),p),f=Math.pow(u.distanceToSquared(d),p);w<1e-4&&(w=1),x<1e-4&&(x=w),f<1e-4&&(f=w),Hd.initNonuniformCatmullRom(l.x,h.x,u.x,d.x,x,w,f),Vd.initNonuniformCatmullRom(l.y,h.y,u.y,d.y,x,w,f),Gd.initNonuniformCatmullRom(l.z,h.z,u.z,d.z,x,w,f)}else this.curveType==="catmullrom"&&(Hd.initCatmullRom(l.x,h.x,u.x,d.x,this.tension),Vd.initCatmullRom(l.y,h.y,u.y,d.y,this.tension),Gd.initCatmullRom(l.z,h.z,u.z,d.z,this.tension));return n.set(Hd.calc(c),Vd.calc(c),Gd.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new H().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Lm(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function tM(i,t){const e=1-i;return e*e*t}function eM(i,t){return 2*(1-i)*i*t}function nM(i,t){return i*i*t}function Da(i,t,e,n){return tM(i,t)+eM(i,e)+nM(i,n)}function iM(i,t){const e=1-i;return e*e*e*t}function sM(i,t){const e=1-i;return 3*e*e*i*t}function oM(i,t){return 3*(1-i)*i*i*t}function rM(i,t){return i*i*i*t}function Ua(i,t,e,n,s){return iM(i,t)+sM(i,e)+oM(i,n)+rM(i,s)}class q1 extends fs{constructor(t=new Vt,e=new Vt,n=new Vt,s=new Vt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Vt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ua(t,s.x,o.x,r.x,a.x),Ua(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class aM extends fs{constructor(t=new H,e=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new H){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(Ua(t,s.x,o.x,r.x,a.x),Ua(t,s.y,o.y,r.y,a.y),Ua(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Y1 extends fs{constructor(t=new Vt,e=new Vt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Vt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Vt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class cM extends fs{constructor(t=new H,e=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new H){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new H){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $1 extends fs{constructor(t=new Vt,e=new Vt,n=new Vt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Vt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Da(t,s.x,o.x,r.x),Da(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class lM extends fs{constructor(t=new H,e=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new H){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(Da(t,s.x,o.x,r.x),Da(t,s.y,o.y,r.y),Da(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Z1 extends fs{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Vt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],d=s[r>s.length-2?s.length-1:r+1],h=s[r>s.length-3?s.length-1:r+2];return n.set(Lm(a,c.x,l.x,d.x,h.x),Lm(a,c.y,l.y,d.y,h.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Vt().fromArray(s))}return this}}var Dm=Object.freeze({__proto__:null,ArcCurve:Qy,CatmullRomCurve3:X1,CubicBezierCurve:q1,CubicBezierCurve3:aM,EllipseCurve:ou,LineCurve:Y1,LineCurve3:cM,QuadraticBezierCurve:$1,QuadraticBezierCurve3:lM,SplineCurve:Z1});class dM extends fs{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dm[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Dm[s.type]().fromJSON(s))}return this}}class hM extends dM{constructor(t){super(),this.type="Path",this.currentPoint=new Vt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Y1(this.currentPoint.clone(),new Vt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new $1(this.currentPoint.clone(),new Vt(t,e),new Vt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new q1(this.currentPoint.clone(),new Vt(t,e),new Vt(n,s),new Vt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Z1(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new ou(t,e,n,s,o,r,a,c);if(this.curves.length>0){const h=l.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class au extends On{constructor(t=[new Vt(0,-.5),new Vt(.5,0),new Vt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Nn(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],d=1/e,h=new H,u=new Vt,p=new H,x=new H,w=new H;let f=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:f=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,p.x=m*1,p.y=-f,p.z=m*0,w.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(w.x,w.y,w.z);break;default:f=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,p.x=m*1,p.y=-f,p.z=m*0,x.copy(p),p.x+=w.x,p.y+=w.y,p.z+=w.z,p.normalize(),c.push(p.x,p.y,p.z),w.copy(x)}for(let y=0;y<=e;y++){const v=n+y*d*s,b=Math.sin(v),C=Math.cos(v);for(let I=0;I<=t.length-1;I++){h.x=t[I].x*b,h.y=t[I].y,h.z=t[I].x*C,r.push(h.x,h.y,h.z),u.x=y/e,u.y=I/(t.length-1),a.push(u.x,u.y);const P=c[3*I+0]*b,B=c[3*I+1],k=c[3*I+0]*C;l.push(P,B,k)}}for(let y=0;y<e;y++)for(let v=0;v<t.length-1;v++){const b=v+y*t.length,C=b,I=b+t.length,P=b+t.length+1,B=b+1;o.push(C,I,B),o.push(P,B,I)}this.setIndex(o),this.setAttribute("position",new Ze(r,3)),this.setAttribute("uv",new Ze(a,2)),this.setAttribute("normal",new Ze(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new au(t.points,t.segments,t.phiStart,t.phiLength)}}class Si extends au{constructor(t=1,e=1,n=4,s=8){const o=new hM;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Si(t.radius,t.length,t.capSegments,t.radialSegments)}}class Ei extends On{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new H,d=new Vt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){const p=n+h/e*s;l.x=t*Math.cos(p),l.y=t*Math.sin(p),r.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(r[u]/t+1)/2,d.y=(r[u+1]/t+1)/2,c.push(d.x,d.y)}for(let h=1;h<=e;h++)o.push(h,h+1,0);this.setIndex(o),this.setAttribute("position",new Ze(r,3)),this.setAttribute("normal",new Ze(a,3)),this.setAttribute("uv",new Ze(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ei(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class et extends On{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const d=[],h=[],u=[],p=[];let x=0;const w=[],f=n/2;let m=0;y(),r===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new Ze(h,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(p,2));function y(){const b=new H,C=new H;let I=0;const P=(e-t)/n;for(let B=0;B<=o;B++){const k=[],_=B/o,M=_*(e-t)+t;for(let U=0;U<=s;U++){const D=U/s,z=D*c+a,q=Math.sin(z),G=Math.cos(z);C.x=M*q,C.y=-_*n+f,C.z=M*G,h.push(C.x,C.y,C.z),b.set(q,P,G).normalize(),u.push(b.x,b.y,b.z),p.push(D,1-_),k.push(x++)}w.push(k)}for(let B=0;B<s;B++)for(let k=0;k<o;k++){const _=w[k][B],M=w[k+1][B],U=w[k+1][B+1],D=w[k][B+1];t>0&&(d.push(_,M,D),I+=3),e>0&&(d.push(M,U,D),I+=3)}l.addGroup(m,I,0),m+=I}function v(b){const C=x,I=new Vt,P=new H;let B=0;const k=b===!0?t:e,_=b===!0?1:-1;for(let U=1;U<=s;U++)h.push(0,f*_,0),u.push(0,_,0),p.push(.5,.5),x++;const M=x;for(let U=0;U<=s;U++){const z=U/s*c+a,q=Math.cos(z),G=Math.sin(z);P.x=k*G,P.y=f*_,P.z=k*q,h.push(P.x,P.y,P.z),u.push(0,_,0),I.x=q*.5+.5,I.y=G*.5*_+.5,p.push(I.x,I.y),x++}for(let U=0;U<s;U++){const D=C+U,z=M+U;b===!0?d.push(z,z+1,D):d.push(z+1,z,D),B+=3}l.addGroup(m,B,b===!0?1:2),m+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new et(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gn extends et{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Gn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cu extends On{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),d(),this.setAttribute("position",new Ze(o,3)),this.setAttribute("normal",new Ze(o.slice(),3)),this.setAttribute("uv",new Ze(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(y){const v=new H,b=new H,C=new H;for(let I=0;I<e.length;I+=3)p(e[I+0],v),p(e[I+1],b),p(e[I+2],C),c(v,b,C,y)}function c(y,v,b,C){const I=C+1,P=[];for(let B=0;B<=I;B++){P[B]=[];const k=y.clone().lerp(b,B/I),_=v.clone().lerp(b,B/I),M=I-B;for(let U=0;U<=M;U++)U===0&&B===I?P[B][U]=k:P[B][U]=k.clone().lerp(_,U/M)}for(let B=0;B<I;B++)for(let k=0;k<2*(I-B)-1;k++){const _=Math.floor(k/2);k%2===0?(u(P[B][_+1]),u(P[B+1][_]),u(P[B][_])):(u(P[B][_+1]),u(P[B+1][_+1]),u(P[B+1][_]))}}function l(y){const v=new H;for(let b=0;b<o.length;b+=3)v.x=o[b+0],v.y=o[b+1],v.z=o[b+2],v.normalize().multiplyScalar(y),o[b+0]=v.x,o[b+1]=v.y,o[b+2]=v.z}function d(){const y=new H;for(let v=0;v<o.length;v+=3){y.x=o[v+0],y.y=o[v+1],y.z=o[v+2];const b=f(y)/2/Math.PI+.5,C=m(y)/Math.PI+.5;r.push(b,1-C)}x(),h()}function h(){for(let y=0;y<r.length;y+=6){const v=r[y+0],b=r[y+2],C=r[y+4],I=Math.max(v,b,C),P=Math.min(v,b,C);I>.9&&P<.1&&(v<.2&&(r[y+0]+=1),b<.2&&(r[y+2]+=1),C<.2&&(r[y+4]+=1))}}function u(y){o.push(y.x,y.y,y.z)}function p(y,v){const b=y*3;v.x=t[b+0],v.y=t[b+1],v.z=t[b+2]}function x(){const y=new H,v=new H,b=new H,C=new H,I=new Vt,P=new Vt,B=new Vt;for(let k=0,_=0;k<o.length;k+=9,_+=6){y.set(o[k+0],o[k+1],o[k+2]),v.set(o[k+3],o[k+4],o[k+5]),b.set(o[k+6],o[k+7],o[k+8]),I.set(r[_+0],r[_+1]),P.set(r[_+2],r[_+3]),B.set(r[_+4],r[_+5]),C.copy(y).add(v).add(b).divideScalar(3);const M=f(C);w(I,_+0,y,M),w(P,_+2,v,M),w(B,_+4,b,M)}}function w(y,v,b,C){C<0&&y.x===1&&(r[v]=y.x-1),b.x===0&&b.z===0&&(r[v]=C/2/Math.PI+.5)}function f(y){return Math.atan2(y.z,-y.x)}function m(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cu(t.vertices,t.indices,t.radius,t.details)}}class fl extends cu{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fl(t.radius,t.detail)}}class ps extends On{constructor(t=.5,e=1,n=32,s=1,o=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:o,thetaLength:r},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],d=[];let h=t;const u=(e-t)/s,p=new H,x=new Vt;for(let w=0;w<=s;w++){for(let f=0;f<=n;f++){const m=o+f/n*r;p.x=h*Math.cos(m),p.y=h*Math.sin(m),c.push(p.x,p.y,p.z),l.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,d.push(x.x,x.y)}h+=u}for(let w=0;w<s;w++){const f=w*(n+1);for(let m=0;m<n;m++){const y=m+f,v=y,b=y+n+1,C=y+n+2,I=y+1;a.push(v,b,I),a.push(b,C,I)}}this.setIndex(a),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ps(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class Wt extends On{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const d=[],h=new H,u=new H,p=[],x=[],w=[],f=[];for(let m=0;m<=n;m++){const y=[],v=m/n;let b=0;m===0&&r===0?b=.5/e:m===n&&c===Math.PI&&(b=-.5/e);for(let C=0;C<=e;C++){const I=C/e;h.x=-t*Math.cos(s+I*o)*Math.sin(r+v*a),h.y=t*Math.cos(r+v*a),h.z=t*Math.sin(s+I*o)*Math.sin(r+v*a),x.push(h.x,h.y,h.z),u.copy(h).normalize(),w.push(u.x,u.y,u.z),f.push(I+b,1-v),y.push(l++)}d.push(y)}for(let m=0;m<n;m++)for(let y=0;y<e;y++){const v=d[m][y+1],b=d[m][y],C=d[m+1][y],I=d[m+1][y+1];(m!==0||r>0)&&p.push(v,b,I),(m!==n-1||c<Math.PI)&&p.push(b,C,I)}this.setIndex(p),this.setAttribute("position",new Ze(x,3)),this.setAttribute("normal",new Ze(w,3)),this.setAttribute("uv",new Ze(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Fn extends On{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],d=new H,h=new H,u=new H;for(let p=0;p<=n;p++)for(let x=0;x<=s;x++){const w=x/s*o,f=p/n*Math.PI*2;h.x=(t+e*Math.cos(f))*Math.cos(w),h.y=(t+e*Math.cos(f))*Math.sin(w),h.z=e*Math.sin(f),a.push(h.x,h.y,h.z),d.x=t*Math.cos(w),d.y=t*Math.sin(w),u.subVectors(h,d).normalize(),c.push(u.x,u.y,u.z),l.push(x/s),l.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=s;x++){const w=(s+1)*p+x-1,f=(s+1)*(p-1)+x-1,m=(s+1)*(p-1)+x,y=(s+1)*p+x;r.push(w,f,y),r.push(f,m,y)}this.setIndex(r),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class $t extends Gr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=b1,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function Ic(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function uM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function fM(i){function t(s,o){return i[s]-i[o]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Um(i,t,e){const n=i.length,s=new i.constructor(n);for(let o=0,r=0;r!==n;++o){const a=e[o]*t;for(let c=0;c!==t;++c)s[r++]=i[a+c]}return s}function K1(i,t,e,n){let s=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[s++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(t.push(o.time),e.push.apply(e,r)),o=i[s++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(t.push(o.time),r.toArray(e,e.length)),o=i[s++];while(o!==void 0);else do r=o[n],r!==void 0&&(t.push(o.time),e.push(r)),o=i[s++];while(o!==void 0)}class pl{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],o=e[n-1];t:{e:{let r;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=e[++n],t<s)break e}r=e.length;break n}if(!(t>=o)){const a=e[1];t<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=e[--n-1],t>=o)break e}r=n,n=0;break n}break t}for(;n<r;){const a=n+r>>>1;t<e[a]?r=a:n=a+1}if(s=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s;for(let r=0;r!==s;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class pM extends pl{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Er,endingEnd:Er}}intervalChanged_(t,e,n){const s=this.parameterPositions;let o=t-2,r=t+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case Tr:o=t,a=2*e-n;break;case jc:o=s.length-2,a=e+s[o]-s[o+1];break;default:o=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Tr:r=t,c=2*n-e;break;case jc:r=1,c=n+s[1]-s[0];break;default:r=t-1,c=e}const l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=o*d,this._offsetNext=r*d}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),w=x*x,f=w*x,m=-u*f+2*u*w-u*x,y=(1+u)*f+(-1.5-2*u)*w+(-.5+u)*x+1,v=(-1-p)*f+(1.5+p)*w+.5*x,b=p*f-p*w;for(let C=0;C!==a;++C)o[C]=m*r[d+C]+y*r[l+C]+v*r[c+C]+b*r[h+C];return o}}class J1 extends pl{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),h=1-d;for(let u=0;u!==a;++u)o[u]=r[l+u]*h+r[c+u]*d;return o}}class mM extends pl{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class ms{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ic(e,this.TimeBufferType),this.values=Ic(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ic(t.times,Array),values:Ic(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new mM(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new J1(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pM(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Jc:e=this.InterpolantFactoryMethodDiscrete;break;case Bh:e=this.InterpolantFactoryMethodLinear;break;case dd:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Jc;case this.InterpolantFactoryMethodLinear:return Bh;case this.InterpolantFactoryMethodSmooth:return dd}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let o=0,r=s-1;for(;o!==s&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),t=!1;break}r=c}if(s!==void 0&&uM(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===dd,o=t.length-1;let r=1;for(let a=1;a<o;++a){let c=!1;const l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{const h=a*n,u=h-n,p=h+n;for(let x=0;x!==n;++x){const w=e[h+x];if(w!==e[u+x]||w!==e[p+x]){c=!0;break}}}if(c){if(a!==r){t[r]=t[a];const h=a*n,u=r*n;for(let p=0;p!==n;++p)e[u+p]=e[h+p]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)e[c+l]=e[a+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}ms.prototype.TimeBufferType=Float32Array;ms.prototype.ValueBufferType=Float32Array;ms.prototype.DefaultInterpolation=Bh;class Xr extends ms{constructor(t,e,n){super(t,e,n)}}Xr.prototype.ValueTypeName="bool";Xr.prototype.ValueBufferType=Array;Xr.prototype.DefaultInterpolation=Jc;Xr.prototype.InterpolantFactoryMethodLinear=void 0;Xr.prototype.InterpolantFactoryMethodSmooth=void 0;class j1 extends ms{}j1.prototype.ValueTypeName="color";class ka extends ms{}ka.prototype.ValueTypeName="number";class gM extends pl{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e);let l=t*a;for(let d=l+a;l!==d;l+=4)Us.slerpFlat(o,0,r,l-a,r,l,c);return o}}class ml extends ms{InterpolantFactoryMethodLinear(t){return new gM(this.times,this.values,this.getValueSize(),t)}}ml.prototype.ValueTypeName="quaternion";ml.prototype.InterpolantFactoryMethodSmooth=void 0;class qr extends ms{constructor(t,e,n){super(t,e,n)}}qr.prototype.ValueTypeName="string";qr.prototype.ValueBufferType=Array;qr.prototype.DefaultInterpolation=Jc;qr.prototype.InterpolantFactoryMethodLinear=void 0;qr.prototype.InterpolantFactoryMethodSmooth=void 0;class sl extends ms{}sl.prototype.ValueTypeName="vector";class Na{constructor(t="",e=-1,n=[],s=tu){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=ds(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let r=0,a=n.length;r!==a;++r)e.push(xM(n[r]).scale(s));const o=new this(t.name,t.duration,e,t.blendMode);return o.uuid=t.uuid,o}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let o=0,r=n.length;o!==r;++o)e.push(ms.toJSON(n[o]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const o=e.length,r=[];for(let a=0;a<o;a++){let c=[],l=[];c.push((a+o-1)%o,a,(a+1)%o),l.push(0,1,0);const d=fM(c);c=Um(c,1,d),l=Um(l,1,d),!s&&c[0]===0&&(c.push(o),l.push(l[0])),r.push(new ka(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],d=l.name.match(o);if(d&&d.length>1){const h=d[1];let u=s[h];u||(s[h]=u=[]),u.push(l)}}const r=[];for(const a in s)r.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return r}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,u,p,x,w){if(p.length!==0){const f=[],m=[];K1(p,f,m,x),f.length!==0&&w.push(new h(u,f,m))}},s=[],o=t.name||"default",r=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let h=0;h<l.length;h++){const u=l[h].keys;if(!(!u||u.length===0))if(u[0].morphTargets){const p={};let x;for(x=0;x<u.length;x++)if(u[x].morphTargets)for(let w=0;w<u[x].morphTargets.length;w++)p[u[x].morphTargets[w]]=-1;for(const w in p){const f=[],m=[];for(let y=0;y!==u[x].morphTargets.length;++y){const v=u[x];f.push(v.time),m.push(v.morphTarget===w?1:0)}s.push(new ka(".morphTargetInfluence["+w+"]",f,m))}c=p.length*r}else{const p=".bones["+e[h].name+"]";n(sl,p+".position",u,"pos",s),n(ml,p+".quaternion",u,"rot",s),n(sl,p+".scale",u,"scl",s)}}return s.length===0?null:new this(o,c,s,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const o=this.tracks[n];e=Math.max(e,o.times[o.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function _M(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ka;case"vector":case"vector2":case"vector3":case"vector4":return sl;case"color":return j1;case"quaternion":return ml;case"bool":case"boolean":return Xr;case"string":return qr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function xM(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=_M(i.type);if(i.times===void 0){const e=[],n=[];K1(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const Nm={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class vM{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,o===!1&&s.onStart!==void 0&&s.onStart(d,r,a),o=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){const p=l[h],x=l[h+1];if(p.global&&(p.lastIndex=0),p.test(d))return x}return null}}}const wM=new vM;class lu{constructor(t){this.manager=t!==void 0?t:wM,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}lu.DEFAULT_MATERIAL_NAME="__DEFAULT";class yM extends lu{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=Nm.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=za("img");function c(){d(),Nm.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(h){d(),s&&s(h),o.manager.itemError(t),o.manager.itemEnd(t)}function d(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class Ha extends lu{constructor(t){super(t)}load(t,e,n,s){const o=new Wn,r=new yM(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class qa extends Sn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ie(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Ji extends qa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Wd=new Ue,Fm=new H,Om=new H;class du{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new iu,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Fm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fm),Om.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Om),e.updateMatrixWorld(),Wd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wd),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Wd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class MM extends du{constructor(){super(new ri(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=zr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Vh extends qa{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new MM}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Bm=new Ue,Ea=new H,Xd=new H;class SM extends du{constructor(){super(new ri(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Vt(4,2),this._viewportCount=6,this._viewports=[new qe(2,1,1,1),new qe(0,1,1,1),new qe(3,1,1,1),new qe(1,1,1,1),new qe(3,0,1,1),new qe(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),Ea.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ea),Xd.copy(n.position),Xd.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Xd),n.updateMatrixWorld(),s.makeTranslation(-Ea.x,-Ea.y,-Ea.z),Bm.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Bm)}}class Te extends qa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new SM}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class bM extends du{constructor(){super(new B1(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Yo extends qa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Sn.DEFAULT_UP),this.updateMatrix(),this.target=new Sn,this.shadow=new bM}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class vo extends qa{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class EM{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=zm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=zm();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function zm(){return performance.now()}class TM{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,o,r;switch(e){case"quaternion":s=this._slerp,o=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,o=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,o=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=o,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,s=this.valueSize,o=t*s+s;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==s;++a)n[o+a]=n[a];r=e}else{r+=e;const a=e/r;this._mixBufferRegion(n,o,0,a,s)}this.cumulativeWeight=r}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,s=t*e+e,o=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,o<1){const c=e*this._origIndex;this._mixBufferRegion(n,s,c,1-o,e)}r>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let o=n,r=s;o!==r;++o)e[o]=e[s+o%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,o){if(s>=.5)for(let r=0;r!==o;++r)t[e+r]=t[n+r]}_slerp(t,e,n,s){Us.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,o){const r=this._workIndex*o;Us.multiplyQuaternionsFlat(t,r,t,e,t,n),Us.slerpFlat(t,e,t,e,t,r,s)}_lerp(t,e,n,s,o){const r=1-s;for(let a=0;a!==o;++a){const c=e+a;t[c]=t[c]*r+t[n+a]*s}}_lerpAdditive(t,e,n,s,o){for(let r=0;r!==o;++r){const a=e+r;t[a]=t[a]+t[n+r]*s}}}const hu="\\[\\]\\.:\\/",AM=new RegExp("["+hu+"]","g"),uu="[^"+hu+"]",RM="[^"+hu.replace("\\.","")+"]",CM=/((?:WC+[\/:])*)/.source.replace("WC",uu),PM=/(WCOD+)?/.source.replace("WCOD",RM),IM=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),LM=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),DM=new RegExp("^"+CM+PM+IM+LM+"$"),UM=["material","materials","bones","map"];class NM{constructor(t,e,n){const s=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class $e{constructor(t,e,n){this.path=e,this.parsedPath=n||$e.parseTrackName(e),this.node=$e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new $e.Composite(t,e,n):new $e(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(AM,"")}static parseTrackName(t){const e=DM.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const o=n.nodeName.substring(s+1);UM.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let o=e.propertyIndex;if(t||(t=$e.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const r=t[s];if(r===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}$e.Composite=NM;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class FM{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;const o=e.tracks,r=o.length,a=new Array(r),c={endingStart:Er,endingEnd:Er};for(let l=0;l!==r;++l){const d=o[l].createInterpolant(null);a[l]=d,d.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=ag,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const s=this._clip.duration,o=t._clip.duration,r=o/s,a=s/o;t.warp(1,r,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const s=this._mixer,o=s.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=o,c[1]=o+n,l[0]=t/r,l[1]=e/r,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}const o=this._startTime;if(o!==null){const c=(t-o)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const r=this._updateTime(e),a=this._updateWeight(t);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case lg:for(let d=0,h=c.length;d!==h;++d)c[d].evaluate(r),l[d].accumulateAdditive(a);break;case tu:default:for(let d=0,h=c.length;d!==h;++d)c[d].evaluate(r),l[d].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let s=this.time+t,o=this._loopCount;const r=n===cg;if(t===0)return o===-1?s:r&&(o&1)===1?e-s:s;if(n===rg){o===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(o===-1&&(t>=0?(o=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),s>=e||s<0){const a=Math.floor(s/e);s-=e*a,o+=Math.abs(a);const c=this.repetitions-o;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,r)}else this._setEndings(!1,!1,r);this._loopCount=o,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(r&&(o&1)===1)return e-s}return s}_setEndings(t,e,n){const s=this._interpolantSettings;n?(s.endingStart=Tr,s.endingEnd=Tr):(t?s.endingStart=this.zeroSlopeAtStart?Tr:Er:s.endingStart=jc,e?s.endingEnd=this.zeroSlopeAtEnd?Tr:Er:s.endingEnd=jc)}_scheduleFading(t,e,n){const s=this._mixer,o=s.time;let r=this._weightInterpolant;r===null&&(r=s._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,c=r.sampleValues;return a[0]=o,c[0]=e,a[1]=o+t,c[1]=n,this}}const OM=new Float32Array(1);class BM extends Xo{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,s=t._clip.tracks,o=s.length,r=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let d=l[c];d===void 0&&(d={},l[c]=d);for(let h=0;h!==o;++h){const u=s[h],p=u.name;let x=d[p];if(x!==void 0)++x.referenceCount,r[h]=x;else{if(x=r[h],x!==void 0){x._cacheIndex===null&&(++x.referenceCount,this._addInactiveBinding(x,c,p));continue}const w=e&&e._propertyBindings[h].binding.parsedPath;x=new TM($e.create(n,p,w),u.ValueTypeName,u.getValueSize()),++x.referenceCount,this._addInactiveBinding(x,c,p),r[h]=x}a[h].resultBuffer=x.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,s=t._clip.uuid,o=this._actionsByClip[s];this._bindAction(t,o&&o.knownActions[0]),this._addInactiveAction(t,s,n)}const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];o.useCount++===0&&(this._lendBinding(o),o.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.useCount===0&&(o.restoreOriginalState(),this._takeBackBinding(o))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const s=this._actions,o=this._actionsByClip;let r=o[e];if(r===void 0)r={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,o[e]=r;else{const a=r.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),r.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;const o=t._clip.uuid,r=this._actionsByClip,a=r[o],c=a.knownActions,l=c[c.length-1],d=t._byClipCacheIndex;l._byClipCacheIndex=d,c[d]=l,c.pop(),t._byClipCacheIndex=null;const h=a.actionByRoot,u=(t._localRoot||this._root).uuid;delete h[u],c.length===0&&delete r[o],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.referenceCount===0&&this._removeInactiveBinding(o)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_addInactiveBinding(t,e,n){const s=this._bindingsByRootAndName,o=this._bindings;let r=s[e];r===void 0&&(r={},s[e]=r),r[n]=t,t._cacheIndex=o.length,o.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,s=n.rootNode.uuid,o=n.path,r=this._bindingsByRootAndName,a=r[s],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[o],Object.keys(a).length===0&&delete r[s]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new J1(new Float32Array(2),new Float32Array(2),1,OM),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,o=e[s];t.__cacheIndex=s,e[s]=t,o.__cacheIndex=n,e[n]=o}clipAction(t,e,n){const s=e||this._root,o=s.uuid;let r=typeof t=="string"?Na.findByName(s,t):t;const a=r!==null?r.uuid:t,c=this._actionsByClip[a];let l=null;if(n===void 0&&(r!==null?n=r.blendMode:n=tu),c!==void 0){const h=c.actionByRoot[o];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],r===null&&(r=l._clip)}if(r===null)return null;const d=new FM(this,r,e,n);return this._bindAction(d,l),this._addInactiveAction(d,a,o),d}existingAction(t,e){const n=e||this._root,s=n.uuid,o=typeof t=="string"?Na.findByName(n,t):t,r=o?o.uuid:t,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,s=this.time+=t,o=Math.sign(t),r=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(s,t,o,r);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(r);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,s=this._actionsByClip,o=s[n];if(o!==void 0){const r=o.knownActions;for(let a=0,c=r.length;a!==c;++a){const l=r[a];this._deactivateAction(l);const d=l._cacheIndex,h=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=d,e[d]=h,e.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const r in n){const a=n[r].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,o=s[e];if(o!==void 0)for(const r in o){const a=o[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qh);const fo=[{id:"cinema",facade:"art/facade_cinema.webp",interior:"art/int_cinema.webp",name:"سينما ليدو",blurb:"قلب البلد. سينما ليدو على الطريق، والفيلم اللي معروض اسمه «حدوتة».",x:0,z:-16,radius:14,enterLabel:"ادخل القاعة",hotspotLabel:"اتفرج على «حدوتة»",tour:1},{id:"gem",facade:"art/facade_gem.webp",interior:"art/int_museum.webp",name:"المتحف المصري الكبير",blurb:"المتحف بواجهته العالية، والأهرامات وراه على طول.",x:86,z:-64,radius:18,enterLabel:"ادخل القاعات",hotspotLabel:"شوف القناع الذهبي",tour:2},{id:"pyramids",facade:"art/facade_pyramids.webp",interior:"art/int_pyramid.webp",name:"الأهرامات",blurb:"تلات أهرام في الرملة، والقعدة هناك هادية والهوا حلو.",x:90,z:-150,radius:30,enterLabel:"ادخل الهرم",hotspotLabel:"افتح حجرة الملك",tour:3},{id:"mosque",facade:"art/facade_mosque.webp",interior:"art/int_mosque.webp",name:"مسجد نوري خطاب",blurb:"مسجد نوري خطاب بقبته ومنارتين، وساحته واسعة.",x:-56,z:-26,radius:14,enterLabel:"ادخل الجامع",hotspotLabel:"اقرا الفاتحة",tour:4},{id:"uni",facade:"art/facade_uni.webp",name:"جامعة الأزهر",blurb:"جامعة الأزهر بأقواسها وأروقتها، والمدينة الجامعية جنبها.",x:45,z:56,radius:16,enterLabel:"ادخل الجامعة",hotspotLabel:"اقعد في الحوش",tour:5},{id:"dorm",facade:"art/facade_dorm.webp",interior:"art/int_dorm.webp",name:"المدينة الجامعية",blurb:"المدينة الجامعية: عمارة طويلة بنور وبلكونات وشبابيك كتير.",x:95,z:42,radius:14,enterLabel:"ادخل الأوضة",hotspotLabel:"ذاكر شوية",tour:6},{id:"ashrafco",facade:"art/facade_ashrafco.webp",name:"أشرفكو للدهانات",blurb:"أشرفكو للدهانات: مخزن وعلب ألوان ورشّة، وريحة بوية حلوة.",x:24,z:74,radius:12,enterLabel:"ادخل المخزن",hotspotLabel:"اختار لون",tour:7},{id:"villa",facade:"art/facade_villa.webp",name:"فيلا إيمان",blurb:"البيت. فيلا واسعة بحوش وشجر وحمام سباحة، وإيمان قاعدة مستنياك.",x:-58,z:70,radius:16,enterLabel:"ادخل البيت",hotspotLabel:"قعدة في الحوش",tour:8},{id:"cafe",facade:"art/facade_cafe.webp",interior:"art/int_cafe.webp",name:"كافيه إيمي",blurb:"كافيه إيمي على الناصية: طربيزات برة وقعدة هادية مع إيمي.",x:-74,z:20,radius:12,enterLabel:"اقعد في الكافيه",hotspotLabel:"اطلب حاجة ساقعة",tour:9},{id:"park",facade:"art/facade_park.webp",interior:"art/int_park.webp",name:"مدينة الملاهي",blurb:"مدينة الملاهي: عجلة كبيرة بتلف، كاروسيل، وقطار صغير بيلف حوالين الحديقة.",x:-104,z:-58,radius:20,enterLabel:"ادخل المدينة",hotspotLabel:"اركب العجلة",tour:10},{id:"mall",facade:"art/facade_mall.webp",interior:"art/int_mall.webp",name:"مول إيمي",blurb:"مول إيمي: هدوم وإكسسوارات تلبّسها لإيمي وتغيّر شكلها.",x:26,z:130,radius:15,enterLabel:"ادخل المول",hotspotLabel:"غيّر هدوم إيمي",tour:11},{id:"nile",facade:"art/facade_nile.webp",interior:"art/int_nile.webp",name:"مرسى النيل",blurb:"مرسى النيل: فلوكة بشراع تلف بيها وتشوف المعالم من المية.",x:122,z:44,radius:14,enterLabel:"اركب الفلوكة",hotspotLabel:"لفة في النيل",tour:12},{id:"party",facade:"art/facade_party.webp",interior:"art/int_party.webp",name:"حفلة وسط البلد",blurb:"حفلة وسط البلد: مسرح وكشافات وحاجات ملوّنة، والدنيا بتبقى ليل.",x:9,z:16,radius:13,enterLabel:"ادخل الحفلة",hotspotLabel:"اطلع على المسرح",tour:13},{id:"rest",facade:"art/facade_rest.webp",interior:"art/int_rest.webp",name:"مطعم إيمي",blurb:"مطعم إيمي: افتح المطعم، استقبل الزباين، وخلّيه من مطعم صغير لمشهور.",x:-40,z:128,radius:14,enterLabel:"ادخل المطعم",hotspotLabel:"حضّر طلب",tour:null},{id:"zoo",facade:"art/facade_zoo.webp",interior:"art/int_zoo.webp",name:"حديقة الحيوانات",blurb:"حديقة الحيوانات: أسد وفيل وزرافة، تدخل وتتفرج وتطعمهم بإيدك.",x:80,z:124,radius:18,enterLabel:"ادخل الحديقة",hotspotLabel:"اطعم الزرافة",tour:null},{id:"station",facade:"art/facade_station.webp",interior:"art/int_station.webp",name:"محطة بنزين",blurb:"محطة بنزين: عبّي العربية واغسلها، والبنزين بيخلص من السواقة.",x:-20,z:112,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"عبّي بنزين",tour:null},{id:"bday",facade:"art/facade_bday.webp",interior:"art/int_bday.webp",name:"عيد ميلاد إيمي",blurb:"حفلة عيد ميلاد إيمي: كعكة وشموع وهدايا وبالونات.",x:52,z:98,radius:14,enterLabel:"ادخل الحفلة",hotspotLabel:"اطفي الشمع",tour:null},{id:"tower",facade:"art/facade_tower.webp",interior:"art/int_tower.webp",name:"برج القاهرة",blurb:"برج القاهرة: اطلع فوقه وشوف المدينة كلها من فوق.",x:-118,z:24,radius:16,enterLabel:"اطلع البرج",hotspotLabel:"شوف المدينة من فوق",tour:null},{id:"wed",facade:"art/facade_wed.webp",interior:"art/int_wed.webp",name:"جنينة الفرح",blurb:"جنينة الفرح: كوشة وكراسي وورد، ومكان تقول فيه لإيمي اللي في قلبك.",x:-104,z:150,radius:16,enterLabel:"ادخل الجنينة",hotspotLabel:"قول اللي في قلبك",tour:null},{id:"flat",facade:"art/facade_flat.webp",interior:"art/int_flat.webp",name:"شقة أحمد",blurb:"شقتك انت. بتفرشها باللي بتجمعه من اللعبة.",x:60,z:-40,radius:12,enterLabel:"ادخل الشقة",hotspotLabel:"رتّب الشقة",tour:null},{id:"train",facade:"art/facade_train.webp",interior:"art/int_train.webp",name:"محطة مصر",blurb:"محطة مصر: من هنا تركب القطر لإسكندرية، وتلف البحر والكورنيش وترجع.",x:100,z:80,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"اركب القطر",tour:null},{id:"airport",facade:"art/facade_airport.webp",interior:"art/int_airport.webp",name:"مطار القاهرة",blurb:"مطار القاهرة: من هنا تسافر إسكندرية وتشوف القلعة والمكتبة والكورنيش.",x:150,z:118,radius:20,enterLabel:"ادخل المطار",hotspotLabel:"اسافر إسكندرية",tour:null}],zM=fo.filter(i=>i.tour).sort((i,t)=>i.tour-t.tour),fu=i=>fo.find(t=>t.id===i),as={title:"عالم إيمي",intro:["إنت أحمد، وإيمي معاك. امشي بالچويستيك اللي تحت شمال، واجري لو مستعجل.","الجولة ١٣ محطة. امشي على السهم، وكل محطة توصّلها بتاخد ٥ عملات.","تقدمك بيتحفظ لوحده، وتقدر تكمل من نفس المكان."],start:"ابدأ الجولة",resume:"كمّل من حيث ما وقفت؟",resumeYes:"كمّل",resumeNo:"من الأول",emyLines:["هوا الجو هنا حلو أوي، خدني نتمشى؟","بص على الأهرامات، كل مرة بشوفها بحس إني في حدوتة.","إحنا رايحين فين بعد كده؟","بحب المشي معاك في البلد.","لسه فاضل مشوار؟ خد وقتك، أنا مبسوطة."],loveTiers:["أصحاب","قريبين من بعض","إيمي بتحبك","قلب واحد"],exit:"اخرج"};function ol(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new On;let l=0;for(let d=0;d<i.length;++d){const h=i[d];let u=0;if(e!==(h.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in h.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;o[p]===void 0&&(o[p]=[]),o[p].push(h.attributes[p]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==h.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in h.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[p]===void 0&&(r[p]=[]),r[p].push(h.morphAttributes[p])}if(t){let p;if(e)p=h.index.count;else if(h.attributes.position!==void 0)p=h.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,d),l+=p}}if(e){let d=0;const h=[];for(let u=0;u<i.length;++u){const p=i[u].index;for(let x=0;x<p.count;++x)h.push(p.getX(x)+d);d+=i[u].attributes.position.count}c.setIndex(h)}for(const d in o){const h=km(o[d]);if(!h)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,h)}for(const d in r){const h=r[d][0].length;if(h===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let u=0;u<h;++u){const p=[];for(let w=0;w<r[d].length;++w)p.push(r[d][w][u]);const x=km(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(x)}}return c}function km(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const d=i[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=d.count*e}const r=new t(o),a=new bi(r,e,n);let c=0;for(let l=0;l<i.length;++l){const d=i[l];if(d.isInterleavedBufferAttribute){const h=c/e;for(let u=0,p=d.count;u<p;u++)for(let x=0;x<e;x++){const w=d.getComponent(u,x);a.setComponent(u+h,x,w)}}else r.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}const Do=14995624,qd=12757118,kM=12428156,HM=2832194,Yd=7030054,Lc=3813414,Hm=[4156248,3104122,7162671,9062970,4873579];let Ta=null;function VM(){if(Ta)return Ta;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,62);return e.addColorStop(0,"rgba(255,226,180,0.95)"),e.addColorStop(.35,"rgba(255,186,120,0.45)"),e.addColorStop(.7,"rgba(255,160,90,0.14)"),e.addColorStop(1,"rgba(255,150,80,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Ta=new Qe(i),Ta.colorSpace=ve,Ta}function GM(i){let t=i*2654435761%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647)/2147483647}function WM(i,t){const{w:e,h:n,d:s,kind:o="generic",seed:r=1,mat:a}=t,c=s/2,l=GM(r),d=new Map,h=(M,U)=>{d.has(U)||d.set(U,[]),d.get(U).push(M)},u=(M,U,D,z,q,G,nt)=>{const $=new F(M,U,D);$.translate(q,G,nt),h($,z)},p=Hm[Math.floor(l()*Hm.length)],x=["cafe","mall","warehouse","gas","hall"].includes(o),w=n>=10;u(e+.24,1,s+.24,kM,0,.5,0);const f=Math.min(2.2,Math.max(1.5,e*.15)),m=2.75,y=(l()<.5?-1:1)*Math.min(e*.24,2.6);u(f,m,.16,4862756,y,m/2+.12,c-.12),u(f*.46,m-.12,.09,Yd,y-f*.24,m/2+.12,c-.05),u(f*.46,m-.12,.09,Yd,y+f*.24,m/2+.12,c-.05),u(.22,m+.32,.36,Do,y-f/2-.11,(m+.32)/2+.1,c-.06),u(.22,m+.32,.36,Do,y+f/2+.11,(m+.32)/2+.1,c-.06),u(f+.7,.36,.4,Do,y,m+.3,c-.04),u(f+.9,.16,.55,qd,y,.25,c+.2),u(f+1.3,.15,.95,Do,y,.13,c+.5);function v(M,U,D,z,q){u(D,z,.14,HM,M,U,c-.11),u(D+.34,.15,.34,Do,M,U-z/2-.075,c-.02),u(D+.26,.18,.28,Do,M,U+z/2+.09,c-.02),q&&(u(D*.48,z*.98,.07,p,M-D*.73,U,c+.07),u(D*.48,z*.98,.07,p,M+D*.73,U,c+.07))}const b=Math.max(1,Math.floor((n-3.6)/3)),C=1,I=1.45;for(let M=0;M<b;M++){const U=1.75+M*3;if(U+I/2>n-1)break;const D=e-1.4,z=Math.max(2,Math.round(D/2.9));for(let q=0;q<z;q++){const G=-D/2+D/(z-1||1)*q;M===0&&Math.abs(G-y)<f*.5+C*.9||x&&M===0||v(G,U,C,I,l()>.35)}}if(x){const M=Math.min(e*.72,9);u(M,2,.12,2042419,0,1.35,c-.08),u(M+.4,.24,.34,Yd,0,2.5,c+.04);const U=Math.min(e*.84,11);u(U,.12,1.7,10115658,0,2.95,c+.85);for(let D=0;D<5;D++){const z=U/5;u(z*.5,.13,1.72,15260092,-U/2+z*(D+.5),2.95,c+.85)}}if(w){const U=Math.min(e*.52,5.2);u(U,.18,1.25,Do,0,4.6,c+.62),u(U,.1,.12,Lc,0,4.6+1.02,c+1.2);for(let D=-2;D<=2;D++)u(.07,.9,.07,Lc,D*U/5,4.6+.56,c+1.2);u(.2,.5,1.2,qd,-U/2+.3,4.6-.3,c+.5),u(.2,.5,1.2,qd,U/2-.3,4.6-.3,c+.5)}const P=y+(y>0?-1:1)*(f/2+.95);u(.1,.1,.34,Lc,P,3.02,c+.16),u(.26,.06,.26,Lc,P,3.24,c+.34);const B=new g(new F(.19,.3,.19),a(16767392,{emissive:16757596,emissiveIntensity:.85,roughness:.4}));B.position.set(P,3.08,c+.34),i.add(B);const k=VM(),_=new g(new Ee(2.9,3.4),new Qt({map:k,color:16758903,transparent:!0,opacity:.55,blending:Dr,depthWrite:!1,toneMapped:!1}));_.position.set(P-.35,2.3,c+.05),i.add(_);for(const[M,U]of d){const D=ol(U,!1);if(!D)continue;const z=new g(D,a(M));z.castShadow=!0,z.receiveShadow=!0,i.add(z)}}class gl extends g{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new ri;const n=this,s=e.color!==void 0?new ie(e.color):new ie(8355711),o=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,c=e.shader||gl.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,d=new ao,h=new H,u=new H,p=new H,x=new Ue,w=new H(0,0,-1),f=new qe,m=new H,y=new H,v=new qe,b=new Ue,C=this.camera,I=new go(o,r,{samples:l,type:Vr}),P=new us({name:c.name!==void 0?c.name:"unspecified",uniforms:U1.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});P.uniforms.tDiffuse.value=I.texture,P.uniforms.color.value=s,P.uniforms.textureMatrix.value=b,this.material=P,this.onBeforeRender=function(B,k,_){if(u.setFromMatrixPosition(n.matrixWorld),p.setFromMatrixPosition(_.matrixWorld),x.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(x),m.subVectors(u,p),m.dot(h)>0)return;m.reflect(h).negate(),m.add(u),x.extractRotation(_.matrixWorld),w.set(0,0,-1),w.applyMatrix4(x),w.add(p),y.subVectors(u,w),y.reflect(h).negate(),y.add(u),C.position.copy(m),C.up.set(0,1,0),C.up.applyMatrix4(x),C.up.reflect(h),C.lookAt(y),C.far=_.far,C.updateMatrixWorld(),C.projectionMatrix.copy(_.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(C.projectionMatrix),b.multiply(C.matrixWorldInverse),b.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(h,u),d.applyMatrix4(C.matrixWorldInverse),f.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const M=C.projectionMatrix;v.x=(Math.sign(f.x)+M.elements[8])/M.elements[0],v.y=(Math.sign(f.y)+M.elements[9])/M.elements[5],v.z=-1,v.w=(1+M.elements[10])/M.elements[14],f.multiplyScalar(2/f.dot(v)),M.elements[2]=f.x,M.elements[6]=f.y,M.elements[10]=f.z+1-a,M.elements[14]=f.w,n.visible=!1;const U=B.getRenderTarget(),D=B.xr.enabled,z=B.shadowMap.autoUpdate;B.xr.enabled=!1,B.shadowMap.autoUpdate=!1,B.setRenderTarget(I),B.state.buffers.depth.setMask(!0),B.autoClear===!1&&B.clear(),B.render(k,C),B.xr.enabled=D,B.shadowMap.autoUpdate=z,B.setRenderTarget(U);const q=_.viewport;q!==void 0&&B.state.viewport(q),n.visible=!0},this.getRenderTarget=function(){return I},this.dispose=function(){I.dispose(),n.material.dispose()}}}gl.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const $d={width:18,streetZ:20,houseFrontZ:8,plateCropBottom:.2285,gateHole:{u0:.4167,u1:.6185,vTop:.453}};function pt(i,t={}){return new $t({color:i,roughness:.9,metalness:.02,...t})}function Q(i,t,e,n,s){const o=new g(new F(i,t,e),pt(n,s));return o.castShadow=!0,o.receiveShadow=!0,o}function Vm(i,t,e,n,s=10){const o=document.createElement("canvas");o.width=o.height=512;const r=o.getContext("2d");r.fillStyle=n,r.fillRect(0,0,512,512);const a=512/i,c=512/t;for(let d=0;d<i;d++)for(let h=0;h<t;h++){const u=1-s/200+Math.random()*(s/100),p=e.match(/\d+/g).map(x=>Math.min(255,Math.round(+x*u)));r.fillStyle=`rgb(${p[0]},${p[1]},${p[2]})`,r.fillRect(d*a+1.5,h*c+1.5,a-3,c-3)}const l=new Qe(o);return l.colorSpace=ve,l.wrapS=l.wrapT=Xe,l}let Uo=null;function Gm(){if(Uo)return Uo;const i=512,t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d");e.fillStyle="#cbb08a",e.fillRect(0,0,i,i);for(let n=0;n<90;n++){const s=Math.random()*i,o=Math.random()*i,r=40+Math.random()*90,a=.012+Math.random()*.022,c=Math.random()>.45,l=e.createRadialGradient(s,o,0,s,o,r);l.addColorStop(0,c?`rgba(126,102,72,${a})`:`rgba(230,214,186,${a})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,o,r,0,Math.PI*2),e.fill()}for(let n=0;n<900;n++)e.fillStyle=`rgba(96,78,56,${.015+Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*i,1.4,1.4);return Uo=new Qe(t),Uo.colorSpace=ve,Uo.wrapS=Uo.wrapT=Xe,Uo}let Zs=null;function XM(){if(Zs)return Zs;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#a8916f",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*32,o=n*64+s-32,r=e*64,a=158+(e*7+n*5)%4*9;t.fillStyle=`rgb(${a},${a-18},${a-52})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(104,86,62,0.55)",t.fillRect(o,r,64,2),t.fillRect(o,r,2,64)}return Zs=new Qe(i),Zs.colorSpace=ve,Zs.wrapS=Zs.wrapT=Xe,Zs.repeat.set(9,7),Zs}let Ks=null;function qM(){if(Ks)return Ks;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#d8c7a4",t.fillRect(0,0,128,128);const e=["#4a6f7a","#7d5560","#cdbb98","#41665c","#6f8f96","#a8825f"];let n=7;const s=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<128;o+=8)for(let r=0;r<128;r+=8){const a=e[Math.floor(s()*e.length)];t.fillStyle=s()<.08?"#b9a684":a,t.fillRect(o+1,r+1,6,6),t.fillStyle=`rgba(20,16,12,${.05+s()*.16})`,t.fillRect(o+1,r+1,6,6)}return Ks=new Qe(i),Ks.colorSpace=ve,Ks.wrapS=Ks.wrapT=Xe,Ks.repeat.set(16,3),Ks}function YM(i=2.5,t=.62){const n=new Ee(t,i,1,5),s=n.attributes.position;for(let o=0;o<s.count;o++){const a=(s.getY(o)+i/2)/i;s.setX(o,s.getX(o)*(1-a*.72)),s.setZ(o,-a*a*i*.42)}return n.computeVertexNormals(),n.translate(0,i/2,0),n}function Wm(i,t,e=6){const n=new qt;n.position.set(i,0,t);const s=new g(new et(.17,.3,e,8),pt(9071172));s.position.y=e/2,s.castShadow=!0,n.add(s);const o=pt(4156218,{side:Ce}),r=new g(new Wt(.34,8,6),pt(4878138));r.position.y=e+.1,r.castShadow=!0,n.add(r);const a=11;for(let c=0;c<a;c++){const l=c/a*Math.PI*2+(c%2?.12:0),d=c%3===0,h=d?3:2.4,u=new qt;u.position.set(0,e+.12,0),u.rotation.y=l;const p=new g(YM(h,d?.7:.56),o);p.rotation.x=d?1.25:.85,p.castShadow=!0,u.add(p),n.add(u)}return n}let Js=null;function $M(){if(Js)return Js;const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#3f9fbe",t.fillRect(0,0,256,256);for(let e=0;e<90;e++){const n=e*37%256,s=40+e*53%150,o=e*71%256;t.strokeStyle=e%3===0?"rgba(226,248,252,0.30)":"rgba(28,104,128,0.22)",t.lineWidth=1+e%3,t.beginPath(),t.moveTo(o,n),t.bezierCurveTo(o+s*.3,n-5,o+s*.6,n+5,o+s,n),t.stroke()}return Js=new Qe(i),Js.colorSpace=ve,Js.wrapS=Js.wrapT=Xe,Js.repeat.set(2.5,3.5),Js}function ZM({group:i,addCollider:t,toWorld:e,addInterior:n}){const{width:s,streetZ:o,houseFrontZ:r}=$d,a=s/2,c=s/1.5,l=$d.plateCropBottom,d=c*(1-l),h=$d.gateHole,u=-.01760000000000006*s,p=(h.u0-.5)*s+u,x=(h.u1-.5)*s+u,w=(h.vTop-l)*c,f=-a+u,m=a+u,y=.6,v=new Ha().load("/emy-world-3d/art/villa_front_wide.webp");v.colorSpace=ve,v.wrapS=v.wrapT=Jn;const b=pt(10980454),C=(T,S,N,W,J,yt,ee,te,Nt,he)=>{const en=new Ee(S-T,W-N);let je;if(he)je=new g(en,b),je.rotation.y=Math.PI;else{const gn=v.clone();gn.needsUpdate=!0,gn.wrapS=gn.wrapT=Jn,gn.repeat.set(yt-J,te-ee),gn.offset.set(J,ee),je=new g(en,new Qt({map:gn,toneMapped:!1}))}je.position.set((T+S)/2,(N+W)/2,Nt),je.receiveShadow=!he,i.add(je)};C(f,p,0,d,0,h.u0,l,1,o),C(x,m,0,d,h.u1,1,l,1,o),C(p,x,w,d,h.u0,h.u1,h.vTop,1,o),C(f,p,0,d,0,1,0,1,o-y,!0),C(x,m,0,d,0,1,0,1,o-y,!0),C(p,x,w,d,0,1,0,1,o-y,!0);const I=(T,S,N,W,J)=>{const yt=new g(new Ee(T,S),b);yt.rotation.y=J,yt.position.set(N,W,o-y/2),i.add(yt)};I(y,w,p,w/2,Math.PI/2),I(y,w,x,w/2,-Math.PI/2);const P=new g(new Ee(x-p,y),b);P.rotation.x=Math.PI/2,P.position.set((p+x)/2,w,o-y/2),i.add(P),[[f,p],[x,m]].forEach(([T,S])=>{const N=e((T+S)/2,o-y/2);t(N.x,N.z,S-T,y+.2)});const B=pt(2369068,{metalness:.5,roughness:.5}),k=w-.1,_=(x-p)/2;[-1,1].forEach(T=>{const S=new qt;S.position.set(T<0?p+.05:x-.05,0,o-.16),S.rotation.y=-T*1.18;for(let N=0;N<7;N++){const W=new g(new F(.05,k,.05),B);W.position.set(-T*(.14+N*(_-.28)/6),k/2+.04,0),W.castShadow=!0,S.add(W)}[.3,k*.55,k-.16].forEach(N=>{const W=new g(new F(_-.14,.06,.05),B);W.position.set(-T*_/2,N,0),S.add(W)}),i.add(S)});const M=o-r,U=new g(new F(s-1.2,.16,M),new $t({map:XM(),roughness:1}));U.position.set(0,.08,(o+r)/2),U.receiveShadow=!0,i.add(U);const D=-4.35,z=pt(14074266,{roughness:.9}),q=pt(5128233,{roughness:.97}),G=o-y,nt=new g(new Ee(1.7,2),q);nt.position.set(D,1.05,G+.02),i.add(nt),[-1,1].forEach(T=>{const S=Q(.22,2.15,.14,12560256);S.position.set(D+T*.96,1.075,G-.05),i.add(S);const N=Q(.3,.22,.2,11573874);N.position.set(D+T*.96,.11,G-.08),i.add(N)});const $=new g(new et(1.07,1.07,.14,22,1,!1,0,Math.PI),z);$.rotation.x=Math.PI/2,$.position.set(D,2.15,G-.05),i.add($);const rt=new g(new et(.86,.86,.1,20,1,!1,0,Math.PI),q);rt.rotation.x=Math.PI/2,rt.position.set(D,2.15,G+.02),i.add(rt);const mt=pt(3498031,{roughness:.9}),xt=pt(4485178,{roughness:.9}),Ht=pt(5340485,{roughness:.9});for(let T=0;T<76;T++){const S=T/75,N=.4+S*2.7,W=1.25*(1-S*.72),J=Math.sin(T*2.3)*W+Math.sin(T*.7)*.25,yt=.062+T*7%6*.015,ee=new g(new Wt(yt,6,4),[mt,xt,Ht][T%3]);ee.position.set(-5.9+J,N,G-.14-T*3%5*.055),ee.scale.set(1,.72,.5),ee.rotation.set(.3*Math.sin(T),T*.7,.4*Math.cos(T*1.3)),i.add(ee)}const se=Q(1.7,.09,.46,13087114);se.position.set(D,.45,G-.62),i.add(se),[-.62,.62].forEach(T=>{const S=Q(.16,.42,.4,11771256);S.position.set(D+T,.21,G-.62),i.add(S)});const st=D+1.12,vt=G-.34,Pt=3092276,Ut=Q(.05,.44,.3,Pt);Ut.position.set(st,2.36,G-.14),i.add(Ut);const re=Q(.05,.05,.32,Pt);re.position.set(st,2.6,G-.26),i.add(re);const jt=new g(new Gn(.2,.14,4),pt(Pt,{metalness:.5,roughness:.6}));jt.rotation.y=Math.PI/4,jt.position.set(st,2.53,vt),i.add(jt);const Ct=Q(.26,.04,.26,Pt);Ct.position.set(st,2.17,vt),i.add(Ct),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([T,S])=>{const N=Q(.024,.34,.024,Pt);N.position.set(st+T*.1,2.35,vt+S*.1),i.add(N)});const Dt=new g(new F(.16,.3,.16),new $t({color:16768174,emissive:16755023,emissiveIntensity:.26,roughness:.55,transparent:!0,opacity:.8}));Dt.position.set(st,2.35,vt),i.add(Dt);const Gt=new g(new Wt(.028,8,6),pt(Pt));Gt.position.set(st,2.62,vt),i.add(Gt);const R=new Te(16761478,2.6,6,2);R.position.set(st,2.3,vt-.18),i.add(R);const ft=Gm();ft.repeat.set(1.35,.62);const it=new $t({map:ft,roughness:.95}),at={"-1":3.5,1:1.45};[-1,1].forEach(T=>{const S=at[String(T)],N=new g(new F(.5,S,M),it);N.position.set(T*(a-.9),S/2,(o+r)/2),N.castShadow=!0,N.receiveShadow=!0,i.add(N);const W=Q(.6,.26,M,10125401);W.position.set(T*(a-.9),.13,(o+r)/2),i.add(W);const J=Q(.66,.12,M,12757892);J.position.set(T*(a-.9),S+.06,(o+r)/2),i.add(J);const yt=e(T*(a-.9),(o+r)/2);t(yt.x,yt.z,.6,M)});const ut=new qt;ut.position.set(0,0,14.4);const Tt=3.6,It=5,L=.45,E=new gl(new Ee(Tt,It),{clipBias:.004,textureWidth:384,textureHeight:384,color:4025206});E.rotation.x=-Math.PI/2,E.position.y=.26,ut.add(E);const V=new g(new Ee(Tt,It),new Qt({map:$M(),transparent:!0,opacity:.34,depthWrite:!1}));V.rotation.x=-Math.PI/2,V.position.y=.272,ut.add(V);const lt=V.material.map,Mt=()=>{const T=performance.now();lt.offset.x=T*45e-6%1,lt.offset.y=T*28e-6%1,V.material.opacity=.3+Math.sin(T*7e-4)*.08,requestAnimationFrame(Mt)};requestAnimationFrame(Mt);const ht=new $t({map:qM(),roughness:.85}),kt=.34;[[L,kt,It+L*2,-2.025,0],[L,kt,It+L*2,Tt/2+L/2,0],[Tt,kt,L,0,It/2+L/2],[Tt,kt,L,0,-2.725]].forEach(([T,S,N,W,J])=>{const yt=new g(new F(T,S,N),ht);yt.position.set(W,S/2,J),yt.castShadow=!0,yt.receiveShadow=!0,ut.add(yt)});const dt=new Qt({color:3099216});[[Tt+.1,.06,0,-2.53],[Tt+.1,.06,0,It/2+.03],[.06,It,-1.83,0],[.06,It,Tt/2+.03,0]].forEach(([T,S,N,W])=>{const J=new g(new F(T,.04,S),dt);J.position.set(N,kt-.01,W),ut.add(J)}),i.add(ut);const me=e(0,14.4);t(me.x,me.z,Tt+L*2,It+L*2),[-1,1].forEach(T=>{const S=Q(1.9,.06,M-.6,13218959);S.position.set(T*3.35,.19,(o+r)/2),i.add(S)}),[[-7.7,16.2],[-7.9,18.9],[7.6,17]].forEach(([T,S])=>{const N=Wm(T,S,6.5);i.add(N);const W=e(T,S);t(W.x,W.z,.8,.8)}),[[-4.4,18.6],[4.4,18.6]].forEach(([T,S])=>{const N=new g(new et(.5,.36,.8,10),pt(11036490));N.position.set(T,.4,S),N.castShadow=!0,i.add(N);const W=[4156216,4880962,3498031,5340485];for(let J=0;J<9;J++){const yt=J/9*Math.PI*2+J%3*.3,ee=.28+J*5%4*.045,te=new g(new Wt(ee,8,6),pt(W[J%4]));te.position.set(T+Math.cos(yt)*.22,1.05+J*3%5*.055,S+Math.sin(yt)*.22),te.scale.set(1,.72,1),te.rotation.set(.4*Math.sin(yt),yt,.3*Math.cos(yt)),te.castShadow=!0,i.add(te)}});const At=pt(11036490),gt=pt(5208644);pt(11023710);const ct=(T,S,N=1)=>{const W=new qt;W.position.set(T,0,S);const J=new g(new et(.42*N,.3*N,.72*N,12),At);J.position.y=.36*N,J.castShadow=!0,W.add(J);const yt=[4156216,4880962,3498031];for(let te=0;te<11;te++){const Nt=new g(new Wt(.22*N,8,6),pt(yt[te%3])),he=te/11*Math.PI*2+te%4*.2,en=(.78+te*7%6/10*.5)*N;Nt.position.set(Math.cos(he)*(.16+te*3%5/40)*N,en,Math.sin(he)*(.16+te*5%5/40)*N),Nt.scale.set(1,.55,.8),Nt.rotation.set(.5*Math.sin(he),-he,.4*Math.cos(he)),Nt.castShadow=!0,W.add(Nt)}for(let te=0;te<3;te++){const Nt=new g(new Wt(.2*N,8,6),gt),he=te/3*Math.PI*2+.6;Nt.position.set(Math.cos(he)*.13*N,(1.05+te%2*.14)*N,Math.sin(he)*.13*N),Nt.scale.set(1,.75,1),W.add(Nt)}i.add(W);const ee=e(T,S);t(ee.x,ee.z,.9*N,.9*N)};[[-6.4,18.3,1],[-6.7,15.6,.85],[-6.4,12.9,1.1],[6.2,18.2,.9],[6.5,12.4,1]].forEach(([T,S,N])=>ct(T,S,N));const Et=13877408,St=9071172;[[3.4,15.2],[3.4,13.3]].forEach(([T,S])=>{const N=new qt;N.position.set(T,0,S),N.rotation.y=-.06;const W=Q(.76,.09,2,St);W.position.y=.34,N.add(W);const J=Q(.66,.1,1.3,Et,{roughness:.95});J.position.set(0,.44,.32),N.add(J);const yt=Q(.66,.1,.82,Et,{roughness:.95});yt.position.set(0,.66,-.66),yt.rotation.x=.62,N.add(yt),[-1,1].forEach(ee=>{const te=Q(.06,.06,2,St);te.position.set(ee*.36,.44,0),N.add(te)}),[[-.3,.86],[.3,.86],[-.3,-.86],[.3,-.86]].forEach(([ee,te])=>{const Nt=Q(.07,.34,.07,St);Nt.position.set(ee,.17,te),N.add(Nt)}),i.add(N)});const Zt=8,fe=r-15,Y={uA:.4362,uB:1,vA:.5166,vB:1},ot=Zt*2*(Y.vB-Y.vA)*1024/((Y.uB-Y.uA)*1536),wt={x0:-5.23,x1:-3.47,top:2.9},tt=new Ha().load("/emy-world-3d/art/villa_courtyard.webp");tt.colorSpace=ve,tt.wrapS=tt.wrapT=Jn,((T,S,N,W,J,yt,ee,te,Nt,he,en,je,gn)=>{const Fi=qn=>ee+(qn-S)/(N-S)*(te-ee),ad=qn=>Nt+qn/W*(he-Nt),ua=(qn,Oi,To,ic,sc,fa,Ip,R2,C2,P2)=>{const Lp=new Ee(Oi-qn,ic-To);let pa;if(P2)pa=new g(Lp,b),pa.rotation.y=Math.PI;else{const sr=T.clone();sr.needsUpdate=!0,sr.wrapS=sr.wrapT=Jn,sr.repeat.set(fa-sc,R2-Ip),sr.offset.set(sc,Ip),pa=new g(Lp,new Qt({map:sr,toneMapped:!1}))}pa.position.set((qn+Oi)/2,(To+ic)/2,C2),i.add(pa)};[!1,!0].forEach(qn=>{const Oi=qn?J-yt:J;ua(S,en,0,W,ee,Fi(en),Nt,he,Oi,qn),ua(je,N,0,W,Fi(je),te,Nt,he,Oi,qn),ua(en,je,gn,W,Fi(en),Fi(je),ad(gn),he,Oi,qn)});const Pp=(qn,Oi,To,ic,sc)=>{const fa=new g(new Ee(qn,Oi),b);fa.rotation.y=sc,fa.position.set(To,ic,J-yt/2),i.add(fa)};Pp(yt,gn,en,gn/2,Math.PI/2),Pp(yt,gn,je,gn/2,-Math.PI/2);const cd=new g(new Ee(je-en,yt),b);cd.rotation.x=Math.PI/2,cd.position.set((en+je)/2,gn,J-yt/2),i.add(cd),[[S,en],[je,N]].forEach(([qn,Oi])=>{const To=e((qn+Oi)/2,J-yt/2);t(To.x,To.z,Oi-qn,yt+.2)})})(tt,-Zt,Zt,ot,r,.4,Y.uA,Y.uB,Y.vA,Y.vB,wt.x0,wt.x1,wt.top);const Xt=-Zt,le=.6,Jt=-14,de=-7,sn=(T,S,N,W)=>{const J=Q(Zt*2+N,S,r+.35-de+N/2,W);J.position.set(0,T,(r+.35+de)/2+N/4),i.add(J);const yt=Q(Zt-le+N/2,S,de-Jt+.35+N/2,W);yt.position.set((le+Zt)/2+N/4,T,(de+Jt-.35)/2),i.add(yt)};sn(ot+.15,.35,0,10125148),sn(ot-.25,.4,.1,15259828);const Je=Q(Zt*2-.4,.2,1.8,14205856);Je.position.set(0,.1,r+.9),Je.receiveShadow=!0,i.add(Je),[-1,1].forEach(T=>{const S=Q(.14,wt.top,.56,12559484);S.position.set(T<0?wt.x0+.07:wt.x1-.07,wt.top/2,r-.2),i.add(S)});const Bn=Q(wt.x1-wt.x0,.16,.56,12559484);Bn.position.set((wt.x0+wt.x1)/2,wt.top-.08,r-.2),i.add(Bn);const Ge=wt.x1-wt.x0-.14,on=wt.top-.26,Pn=.07,Ri=6965803,ke=9069112,bn={roughness:.32,metalness:.72},Ne=new qt;Ne.position.set(wt.x0+.07,.02,r-.12),Ne.rotation.y=-1.02;const Xn=Q(Ge,on,Pn,Ri,{roughness:.74});Xn.position.set(-Ge/2,on/2,0),Ne.add(Xn),[[Ge*.6,on*.3,-Ge/2,on*.3],[Ge*.6,on*.4,-Ge/2,on*.72]].forEach(([T,S,N,W])=>{[-1,1].forEach(J=>{const yt=Q(T,S,.022,ke,{roughness:.8});yt.position.set(N,W,J*(Pn/2+.004)),Ne.add(yt)})}),[-1,1].forEach(T=>{const S=T*(Pn/2+.008),N=10516549;[-1,1].forEach(W=>{const J=Q(.075,on,.016,N);J.position.set(W<0?-.037:-1.5830000000000002,on/2,S),Ne.add(J)}),[.06,on*.52,on-.05].forEach(W=>{const J=Q(Ge,.07,.016,N);J.position.set(-Ge/2,W,S),Ne.add(J)})});const Re=Q(.014,on-.06,Pn+.02,11569746);Re.position.set(-Ge,on/2,0),Ne.add(Re),[-1,1].forEach(T=>{const S=Q(.1,.24,.014,11569982,bn);S.position.set(-1.4700000000000002,1.04,T*(Pn/2+.018)),Ne.add(S);const N=Q(.13,.032,.032,11569982,bn);N.position.set(-1.4100000000000001,1.04,T*(Pn/2+.048)),Ne.add(N)}),i.add(Ne);const Pe=(wt.x0+wt.x1)/2,Fe=new Te(16770236,42,24,2);Fe.position.set(Pe,4.2,r+6),i.add(Fe);const Ie=new Te(16767398,12,18,2);Ie.position.set(Pe,1.9,r+3.2),i.add(Ie);const A=new Te(16765602,3,9,2);A.position.set(Pe,2.6,r-2.2),i.add(A);const O=Zt,Z=fe,j=r,X=3.9,_t=.35;if(n){const T=e(-O,Z),S=e(O,j);n(Math.min(T.x,S.x),Math.max(T.x,S.x),Math.min(T.z,S.z),Math.max(T.z,S.z),3.9)}const Ft=(()=>{const T=document.createElement("canvas");T.width=T.height=512;const S=T.getContext("2d"),N=7,W=512/N;for(let yt=0;yt<N;yt++){const ee=.88+Math.random()*.24;S.fillStyle=`rgb(${Math.round(150*ee)},${Math.round(104*ee)},${Math.round(66*ee)})`,S.fillRect(0,yt*W,512,W);for(let te=0;te<26;te++){S.strokeStyle=`rgba(88,58,34,${.04+Math.random()*.07})`,S.lineWidth=1;const Nt=yt*W+Math.random()*W;S.beginPath(),S.moveTo(0,Nt);for(let he=0;he<=512;he+=32)S.lineTo(he,Nt+Math.sin(he*.014+yt*2)*1.6);S.stroke()}S.fillStyle="rgba(58,36,20,0.5)",S.fillRect(yt*.29%1*512,yt*W,2,W),S.fillStyle="rgba(52,32,18,0.45)",S.fillRect(0,yt*W,512,2)}const J=new Qe(T);return J.colorSpace=ve,J.wrapS=J.wrapT=Xe,J.repeat.set(O*2/1.4,(j-Z)/3),J})(),Yt=new g(new F(O*2,.2,j-Z),new $t({map:Ft,roughness:.72}));Yt.position.set(0,.1,(j+Z)/2-.3),Yt.receiveShadow=!0,i.add(Yt);const Kt=(()=>{const T=document.createElement("canvas");T.width=T.height=256;const S=T.getContext("2d"),N=S.createRadialGradient(128,128,10,128,128,176);N.addColorStop(0,"#efe0c2"),N.addColorStop(.55,"#d9c6a4"),N.addColorStop(1,"#b39a78"),S.fillStyle=N,S.fillRect(0,0,256,256);const W=new Qe(T);return W.colorSpace=ve,W})(),ae=new $t({map:Kt,roughness:.95,emissive:14272164,emissiveIntensity:.34}),ue=(j+Z)/2-.45+(j-Z-.9)/2,oe=(j+Z)/2-.45-(j-Z-.9)/2,Me=6.5,Ae=-1.9,He=-6.6,zn=(T,S,N,W)=>{const J=new g(new F(S-T,.24,N-W),ae);J.position.set((T+S)/2,X,(N+W)/2),i.add(J)};zn(-O-.2,Me,ue,oe),zn(Me,O+.2,ue,Ae),zn(Me,O+.2,He,oe);const Le=j-Z,ne=(j+Z)/2,an=Gm().clone();an.needsUpdate=!0,an.wrapS=an.wrapT=Xe,an.repeat.set(1.1,.9);const xe=new $t({map:an,bumpMap:an,bumpScale:.045,color:16777215,roughness:.95});[-1,1].forEach(T=>{const S=new g(new F(_t,ot,Le),xe);S.position.set(T*O,ot/2,ne),S.receiveShadow=!0,i.add(S);const N=e(T*O,ne);t(N.x,N.z,_t+.1,Le)});const mn=5.7,Qn=1.4,hn=2.3,Yr=mn-Qn/2,ln=mn+Qn/2;for(const[T,S]of[[-O,Yr],[ln,O]]){const N=S-T,W=new g(new F(N,ot,_t),xe);W.position.set((T+S)/2,ot/2,Z),W.receiveShadow=!0,i.add(W);const J=e((T+S)/2,Z);t(J.x,J.z,N,_t+.1)}const Ci=new g(new F(Qn,ot-hn,_t),xe);Ci.position.set(mn,(ot+hn)/2,Z),Ci.receiveShadow=!0,i.add(Ci);const Zo=pt(13349261,{roughness:.95});[-1,1].forEach(T=>{const S=new g(new F(.05,hn,_t+.04),Zo);S.position.set(mn+T*(Qn/2-.025),hn/2,Z),i.add(S)});const ti=new g(new F(Qn,.05,_t+.04),Zo);ti.position.set(mn,hn-.025,Z),i.add(ti);const Ko=pt(7031342,{roughness:.7});[-1,1].forEach(T=>{const S=new g(new F(.09,hn+.09,.06),Ko);S.position.set(mn+T*(Qn/2+.045),(hn+.09)/2,Z+_t/2+.03),i.add(S)});const $a=new g(new F(Qn+.18,.09,.06),Ko);$a.position.set(mn,hn+.045,Z+_t/2+.03),i.add($a);const $r=new g(new F(Qn+.1,.03,_t+.16),pt(9069112,{roughness:.6}));$r.position.set(mn,.215,Z),i.add($r);const ji=2.6,Bs=1.7,zs=1.9,Zr=new $t({color:13624554,transparent:!0,opacity:.35,roughness:.1,metalness:.2}),vu=new g(new F(.06,Bs,ji),Zr);vu.position.set(-O+.235,zs,1.2),i.add(vu),[-1,1].forEach(T=>{const S=Q(.1,Bs,.1,12559484);S.position.set(-O+.26,zs,1.2+T*ji/2),i.add(S)});const wu=Q(.28,.09,ji+.3,15919314);wu.position.set(-O+.16,zs-Bs/2-.05,1.2),i.add(wu);const vl=(()=>{const T=document.createElement("canvas");T.width=512,T.height=336;const S=T.getContext("2d"),N=S.createLinearGradient(0,0,0,150);N.addColorStop(0,"#efb768"),N.addColorStop(.55,"#f6cf95"),N.addColorStop(1,"#f3d6a6"),S.fillStyle=N,S.fillRect(0,0,512,150),S.fillStyle="#c8a678",S.fillRect(0,132,512,34),S.fillStyle="#a98a60",S.fillRect(0,162,512,6);for(let Nt=0;Nt<30;Nt++){const he=Nt*43%540-14,en=120+Nt*31%18;S.fillStyle="rgba(112,142,92,0.75)",S.beginPath(),S.ellipse(he,en,30+Nt%3*10,14+Nt%4*4,0,0,Math.PI*2),S.fill()}for(let Nt=0;Nt<22;Nt++){const he=Nt*61%560-24,en=150+Nt*47%22;S.fillStyle=Nt%2?"rgba(64,104,58,0.9)":"rgba(78,118,66,0.9)",S.beginPath(),S.ellipse(he,en,34+Nt%4*9,17+Nt%3*5,0,0,Math.PI*2),S.fill()}S.strokeStyle="rgba(226,214,150,0.45)",S.lineWidth=3,S.beginPath(),S.moveTo(0,152);for(let Nt=0;Nt<=512;Nt+=32)S.lineTo(Nt,150+Math.sin(Nt*.05)*5);S.stroke(),S.fillStyle="#d9c9a6",S.fillRect(0,176,512,10);const W=S.createLinearGradient(0,186,0,336);W.addColorStop(0,"#7fb0a8"),W.addColorStop(.5,"#5e9490"),W.addColorStop(1,"#3d6f74"),S.fillStyle=W,S.fillRect(0,186,512,150);const J=S.createLinearGradient(0,186,0,280);J.addColorStop(0,"rgba(247,214,164,0.45)"),J.addColorStop(1,"rgba(247,214,164,0)"),S.fillStyle=J,S.fillRect(0,186,512,94);for(let Nt=0;Nt<9;Nt++){const he=196+Nt*15,en=.3-Nt*.022;for(let je=0;je<7;je++){const gn=26+Nt*6,Fi=(je*79+Nt*37)%512-20;S.fillStyle=`rgba(250,240,220,${en})`,S.fillRect(Fi,he+je*13%7,gn,2+Nt*.4)}}const yt=S.createLinearGradient(0,0,512,0);yt.addColorStop(0,"rgba(40,26,14,0.34)"),yt.addColorStop(.14,"rgba(40,26,14,0)"),yt.addColorStop(.86,"rgba(40,26,14,0)"),yt.addColorStop(1,"rgba(40,26,14,0.34)"),S.fillStyle=yt,S.fillRect(0,0,512,336);const ee=S.createLinearGradient(0,0,0,336);ee.addColorStop(0,"rgba(40,26,14,0.30)"),ee.addColorStop(.18,"rgba(40,26,14,0)"),ee.addColorStop(.84,"rgba(40,26,14,0)"),ee.addColorStop(1,"rgba(40,26,14,0.28)"),S.fillStyle=ee,S.fillRect(0,0,512,336);const te=new Qe(T);return te.colorSpace=ve,te})(),wl=new g(new Ee(ji,Bs),new Qt({map:vl}));wl.rotation.y=Math.PI/2,wl.position.set(-O+.215,zs,1.2),i.add(wl),[[0,Bs/2+.05,ji+.3,.1],[0,-Bs/2-.05,ji+.3,.1]].forEach(([T,S,N,W])=>{const J=Q(.12,W,N,12559484);J.position.set(-O+.25,zs+T,1.2+S),i.add(J)}),[-1,1].forEach(T=>{const S=Q(.12,Bs+.2,.1,12559484);S.position.set(-O+.25,zs,1.2+T*(ji/2+.05)),i.add(S)});const yu=Q(.08,.07,ji,12559484);yu.position.set(-O+.265,zs+Bs/2-.22,1.2),i.add(yu);const Mu=new g(new F(.05,.04,.12),pt(12163672,{metalness:.25,roughness:.55}));Mu.position.set(-O+.25,zs-.1,1.2),i.add(Mu);const Su=(T,S,N,W,J)=>{const yt=new g(new Ee(N,W),new Qt({map:vl}));yt.rotation.y=T>0?Math.PI/2:-Math.PI/2,yt.position.set(T*(-O+.215),J,S),i.add(yt);const ee=new g(new F(.05,W,N),Zr);ee.position.set(T*(-O+.235),J,S),i.add(ee),[-1,1].forEach(Nt=>{const he=Q(.12,W+.2,.1,12559484);he.position.set(T*(-O+.25),J,S+Nt*(N/2+.05)),i.add(he)}),[-1,1].forEach(Nt=>{const he=Q(.12,.1,N+.3,12559484);he.position.set(T*(-O+.25),J+Nt*(W/2+.05),S),i.add(he)});const te=Q(.3,.09,N+.3,15919314);te.position.set(T*(-O+.16),J-W/2-.05,S),i.add(te)},f2=(()=>{const N=document.createElement("canvas");N.width=768,N.height=512;const W=N.getContext("2d"),J=W.createLinearGradient(0,0,0,512*.72);J.addColorStop(0,"#8c5f74"),J.addColorStop(.42,"#e08a4e"),J.addColorStop(.72,"#f6c884"),J.addColorStop(1,"#f3d9a8"),W.fillStyle=J,W.fillRect(0,0,768,512*.72);const yt=W.createRadialGradient(768*.68,512*.6,4,768*.68,512*.6,512*.4);yt.addColorStop(0,"rgba(255,244,208,0.95)"),yt.addColorStop(.25,"rgba(255,206,130,0.55)"),yt.addColorStop(1,"rgba(255,190,120,0)"),W.fillStyle=yt,W.fillRect(0,0,768,512),W.fillStyle="rgba(126,86,84,0.55)",W.beginPath(),W.moveTo(0,512*.7);for(let Nt=0;Nt<=768;Nt+=24)W.lineTo(Nt,512*.7-Math.sin(Nt*.006)*26-Math.sin(Nt*.017)*12);W.lineTo(768,512),W.lineTo(0,512),W.closePath(),W.fill(),W.fillStyle="#6f5a44",W.fillRect(0,512*.78,768,512*.22);const ee=W.createLinearGradient(0,512*.78,0,512);ee.addColorStop(0,"rgba(240,196,132,0.85)"),ee.addColorStop(1,"rgba(150,120,96,0.6)"),W.fillStyle=ee,W.fillRect(0,512*.79,768,512*.1),[[.24,1],[.34,.78]].forEach(([Nt,he])=>{const en=768*Nt,je=512*.79;W.strokeStyle="#4a3524",W.lineWidth=5*he,W.beginPath(),W.moveTo(en,je),W.quadraticCurveTo(en+8*he,je-90*he,en+2*he,je-170*he),W.stroke();for(let gn=0;gn<7;gn++){const Fi=-Math.PI*.9+gn/6*Math.PI*1.8,ad=en+2*he+Math.cos(Fi)*70*he,ua=je-170*he+Math.sin(Fi)*46*he+26*he;W.strokeStyle="#3f5b3a",W.lineWidth=3*he,W.beginPath(),W.moveTo(en+2*he,je-170*he),W.quadraticCurveTo(en+Math.cos(Fi)*40*he,je-180*he+Math.sin(Fi)*24*he,ad,ua),W.stroke()}});const te=new Qe(N);return te.colorSpace=ve,te})(),Jo=2.9,Kr=Jo*512/768,bu=new g(new Ee(Jo,Kr),new $t({map:f2,roughness:.9,metalness:0}));bu.position.set(0,2.15,Z+.2),i.add(bu);const p2=pt(7031342);[[0,Kr/2+.07,Jo+.3,.14],[0,-Kr/2-.07,Jo+.3,.14],[Jo/2+.07,0,.14,Kr+.28],[-Jo/2-.07,0,.14,Kr+.28]].forEach(([T,S,N,W])=>{const J=new g(new F(N,W,.1),p2);J.position.set(T,2.15+S,Z+.22),i.add(J)});const wo=new qt;wo.position.set(0,0,Z+.55);const Eu=Q(2.6,.82,.62,7031342);Eu.position.y=.55,wo.add(Eu);const Tu=Q(2.72,.07,.68,8215096);Tu.position.y=.99,wo.add(Tu),[-1,1].forEach(T=>{const S=new g(new Wt(.045,8,6),pt(12163672,{metalness:.25,roughness:.55}));S.position.set(T*.32,.6,.33),wo.add(S)}),[[-.9,9071178,.34],[-.5,3103338,.3],[.7,9058890,.28]].forEach(([T,S,N])=>{const W=Q(.1,N,.22,S);W.position.set(T,1.06+N/2,0),wo.add(W)});const Au=new g(new et(.13,.09,.34,10),pt(10465448,{roughness:.5}));Au.position.set(.25,1.2,0),wo.add(Au),i.add(wo);const Ru=e(0,Z+.55);t(Ru.x,Ru.z,2.7,.7);const gi=new qt;gi.position.set(.4,0,-4.6);const yl=13208212,Cu=Q(3.4,.5,1.1,yl);Cu.position.y=.45,gi.add(Cu);const Pu=Q(3.4,1.05,.3,yl);Pu.position.set(0,1.02,-.4),gi.add(Pu),[-.82,.82].forEach(T=>{const S=Q(1.5,.72,.2,14262438);S.position.set(T,1.02,-.24),S.rotation.x=-.06,gi.add(S)}),[[-1.05,3103338],[1.05,14203e3]].forEach(([T,S])=>{const N=Q(.44,.44,.16,S);N.position.set(T,.86,-.1),N.rotation.z=.12*Math.sign(T),gi.add(N)}),pt(12090243),[-.82,.82].forEach(T=>{const S=Q(1.52,.16,1,14262438);S.position.set(T,.76,.02),gi.add(S),[[0,.505],[0,-.505]].forEach(([,N])=>{const W=Q(1.52,.018,.018,12090243);W.position.set(T,.845,.02+N),gi.add(W)}),[-.76,.76].forEach(N=>{const W=Q(.018,.018,1,12090243);W.position.set(T+N,.845,.02),gi.add(W)})}),[-1,1].forEach(T=>{const S=Q(.32,.74,1.1,yl);S.position.set(T*1.65,.7,0);const N=Q(.38,.1,1.16,14262438);N.position.set(T*1.65,1.06,0),gi.add(N),gi.add(S);const W=Q(.7,.18,.8,15255236);W.position.set(T*.75,.78,.05),gi.add(W)}),[[-1.5,-.42],[1.5,-.42],[-1.5,.42],[1.5,.42]].forEach(([T,S])=>{const N=Q(.12,.2,.12,5914406);N.position.set(T,.1,S),gi.add(N)}),i.add(gi);const m2=(()=>{const T=document.createElement("canvas");T.width=384,T.height=256;const S=T.getContext("2d");S.fillStyle="#8a3a3a",S.fillRect(0,0,384,256),S.fillStyle="#2f5a6a",S.fillRect(0,0,384,26),S.fillRect(0,230,384,26),S.fillStyle="#d8b878",S.fillRect(0,26,384,5),S.fillRect(0,225,384,5);for(let W=0;W<5;W++){const J=44+W*74;S.beginPath(),S.moveTo(J,128),S.lineTo(J+26,92),S.lineTo(J+52,128),S.lineTo(J+26,164),S.closePath(),S.fill(),S.fillStyle="#8a3a3a",S.beginPath(),S.moveTo(J+13,128),S.lineTo(J+26,110),S.lineTo(J+39,128),S.lineTo(J+26,146),S.closePath(),S.fill(),S.fillStyle="#d8b878"}for(let W=0;W<2600;W++)S.fillStyle=`rgba(40,20,16,${.03+Math.random()*.05})`,S.fillRect(Math.random()*384,Math.random()*256,2,1);const N=new Qe(T);return N.colorSpace=ve,N})(),Iu=new g(new F(5.4,.05,3.6),new $t({map:m2,roughness:.95}));Iu.position.set(0,.245,-2.4),i.add(Iu);const Lu=new g(new F(5.52,.03,3.72),pt(7286575));Lu.position.set(0,.225,-2.4),i.add(Lu);const Za=pt(15524038);[[0,O-.19,O*2,.06],[0,-O+.19,O*2,.06]].forEach(([T,S,N,W])=>{const J=new g(new F(N,.14,W),Za);J.position.set(T,.24,S),i.add(J)}),[-1,1].forEach(T=>{const S=new g(new F(.06,.14,j-Z-.4),Za);S.position.set(T*(O-.19),.24,ne),i.add(S)});const g2=pt(14272932);[-1,1].forEach(T=>{const S=new g(new F(.14,2.5,.6),g2);S.position.set(-O+.32,1.55,1.2+T*(ji/2+.28)),i.add(S)});const Ml=new g(new et(.035,.035,ji+1.5,8),pt(7031342));Ml.rotation.x=Math.PI/2,Ml.position.set(-O+.32,2.88,1.2),i.add(Ml);const jo=new qt;jo.position.set(0,0,-2.2);const Du=Q(1.8,.08,.95,8017462);Du.position.y=.44,jo.add(Du),[[-.78,.36],[.78,.36],[-.78,-.36],[.78,-.36]].forEach(([T,S])=>{const N=Q(.08,.42,.08,5914406);N.position.set(T,.21,S),jo.add(N)});const Sl=Q(.42,.05,.3,3829642);Sl.position.set(-.35,.5,.05),Sl.rotation.y=.2,jo.add(Sl);const Uu=new g(new et(.17,.1,.09,12),pt(13214812,{metalness:.6,roughness:.4}));Uu.position.set(.4,.51,-.05),jo.add(Uu),i.add(jo);const bl=Z+.9,Nu=Wm(-O+.9,bl,2.1);Nu.position.set(-O+.95,.2,bl),i.add(Nu);const Fu=new g(new et(.42,.32,.62,12),pt(11036490));Fu.position.set(-O+.95,.51,bl),i.add(Fu);const Jr=new qt;Jr.position.set(O-.55,0,-3.2),[-1.4,0,1.4].forEach(T=>{const S=Q(.35,2,.08,7031342);S.position.set(0,1,T),Jr.add(S)}),[.6,1.2,1.8].forEach(T=>{const S=Q(.42,.07,3,8018488);S.position.set(0,T,0),Jr.add(S)}),[3829642,9058890,14203e3,4880962].forEach((T,S)=>{const N=Q(.26,.3,.2,T);N.position.set(0,.78+S%2*.6,-1.2+S*.6),Jr.add(N)}),i.add(Jr);const Ou=e(O-.55,-3.2);t(Ou.x,Ou.z,.5,3);const _2=8017203,jr=6045478,x2=(()=>{const T=document.createElement("canvas");T.width=256,T.height=256;const S=T.getContext("2d");S.fillStyle="#8a6238",S.fillRect(0,0,256,256);for(let W=0;W<90;W++){const J=Math.random()*256;S.strokeStyle=`rgba(70,44,22,${.05+Math.random()*.12})`,S.lineWidth=.6+Math.random()*1.6,S.beginPath(),S.moveTo(0,J);for(let yt=0;yt<=256;yt+=24)S.lineTo(yt,J+Math.sin(yt*.03+W)*2.4);S.stroke()}for(let W=0;W<5;W++){const J=Math.random()*256;S.strokeStyle="rgba(60,36,18,0.18)",S.lineWidth=2,S.beginPath(),S.moveTo(J,0);for(let yt=0;yt<=256;yt+=24)S.lineTo(J+Math.sin(yt*.04+W)*3,yt);S.stroke()}const N=new Qe(T);return N.colorSpace=ve,N.wrapS=N.wrapT=Xe,N})(),v2=new $t({color:16777215,map:x2,roughness:.62}),ei=new qt;ei.position.set(-O+1.1,0,1.2);const Ka=new g(new F(1.18,.055,1.9),v2);Ka.position.y=.76,Ka.castShadow=!0,Ka.receiveShadow=!0,ei.add(Ka);const Bu=new g(new F(1.24,.03,1.96),pt(jr,{roughness:.7}));Bu.position.y=.727,ei.add(Bu);const zu=Q(.05,.11,1.86,jr);zu.position.set(.575,.665,0),ei.add(zu),[-1,1].forEach(T=>{const S=Q(1.14,.11,.05,jr);S.position.set(0,.665,T*.905),ei.add(S)});const ku=Q(.04,.15,.62,_2);ku.position.set(.6,.66,.34),ei.add(ku);const Hu=new g(new Wt(.016,12,10),pt(11569982,{metalness:.72,roughness:.3}));Hu.position.set(.635,.66,.34),ei.add(Hu),[[-.5,.84],[.5,.84],[-.5,-.84],[.5,-.84]].forEach(([T,S])=>{const N=Q(.065,.7,.065,jr);N.position.set(T,.35,S),ei.add(N);const W=Q(.085,.05,.085,jr);W.position.set(T,.025,S),ei.add(W)});const El=Q(.24,.035,.32,9383724);El.position.set(-.05,.805,-.52),El.rotation.y=.18,ei.add(El);const Tl=Q(.22,.03,.3,3099243);Tl.position.set(-.03,.838,-.5),Tl.rotation.y=-.12,ei.add(Tl);const Vu=new g(new et(.075,.09,.03,16),pt(11569982,{metalness:.7,roughness:.35}));Vu.position.set(-.28,.8,.55),ei.add(Vu);const Gu=new g(new et(.012,.014,.34,10),pt(11569982,{metalness:.7,roughness:.35}));Gu.position.set(-.28,.98,.55),ei.add(Gu);const Al=new g(new Gn(.15,.16,18,1,!0),pt(3104082,{roughness:.8,side:Ce}));Al.position.set(-.28,1.2,.55),Al.rotation.x=Math.PI,ei.add(Al),i.add(ei);const Wu=e(-O+1.1,1.2);t(Wu.x,Wu.z,1.3,2.1);const yo=new qt;yo.position.set(-O+2.15,0,1.2),yo.rotation.y=-Math.PI/2;const Xu=Q(.44,.05,.42,7031342);Xu.position.y=.45,yo.add(Xu),[[-.18,.17],[.18,.17],[-.18,-.17],[.18,-.17]].forEach(([T,S])=>{const N=Q(.045,.45,.045,6045478);N.position.set(T,.225,S),yo.add(N)}),[-1,1].forEach(T=>{const S=Q(.045,.55,.045,6045478);S.position.set(T*.19,.72,-.185),yo.add(S)}),[.86,1.02].forEach((T,S)=>{const N=Q(.34,S===0?.09:.07,.03,7031342);N.position.set(0,T,-.185),yo.add(N)}),i.add(yo);const qu=e(-O+2.15,1.2);t(qu.x,qu.z,.6,.6);const Mo=new qt;Mo.position.set(O-.66,0,1.9);const Yu=11043663,$u=Q(.08,2.2,1.7,7032624);$u.position.set(.21,1.1,0),Mo.add($u),[-1,1].forEach(T=>{const S=Q(.5,2.2,.06,Yu);S.position.set(0,1.1,T*.82),Mo.add(S)}),[.04,2.16].forEach(T=>{const S=Q(.5,.08,1.7,Yu);S.position.set(0,T,0),Mo.add(S)});const Zu=[9058890,3103338,14203e3,4880962,8017462,3829642];for(let T=0;T<4;T++){const S=.42+T*.52,N=Q(.46,.05,1.6,9399362);N.position.set(0,S,0),Mo.add(N);let W=-.66,J=0;for(;W<.6;){const yt=.26+(T*7+J*3)%5*.03,ee=.06+(T+J)%3*.02,te=Q(.26,yt,ee,Zu[(T*3+J)%Zu.length]);te.position.set(-.07,S+.03+yt/2,W+ee/2),Mo.add(te),W+=ee+.02,J+=1}}i.add(Mo);const Ku=e(O-.66,1.9);t(Ku.x,Ku.z,.6,1.8);const So=new qt;So.position.set(O-.95,.2,3.6);const Ju=new g(new et(.26,.19,.42,14),pt(11565650));Ju.position.y=.21,So.add(Ju);const ju=new g(new et(.28,.27,.06,14),pt(10250821));ju.position.y=.42,So.add(ju);const Qu=new g(new et(.24,.24,.04,12),pt(4863526));Qu.position.y=.43,So.add(Qu);const w2=[4156218,4880962,3498031],y2=new Wt(1,8,6);for(let T=0;T<16;T++){const S=T/16*Math.PI*2+T%3*.2,N=.55+T*7%10/10*.75,W=new g(y2,pt(w2[T%3]));W.scale.set(.1,.03,.19),W.position.set(Math.cos(S)*(.1+T*3%7/20),N,Math.sin(S)*(.1+T*5%7/20)),W.rotation.set(.5*Math.sin(S),-S,.35),W.castShadow=!0,So.add(W)}const t0=new g(new et(.035,.05,.9,6),pt(5925690));t0.position.y=.85,So.add(t0),i.add(So);const ks=new qt;ks.position.set(3.5,0,-1.4),ks.rotation.y=-1.9;const e0=Q(.95,.42,.9,3103338);e0.position.y=.46,ks.add(e0);const Rl=Q(.95,.85,.22,3103338);Rl.position.set(0,.92,-.36),Rl.rotation.x=-.1,ks.add(Rl),[-1,1].forEach(T=>{const S=Q(.18,.3,.9,3103338);S.position.set(T*.47,.66,0),ks.add(S)}),[[-.38,-.32],[.38,-.32],[-.38,.32],[.38,.32]].forEach(([T,S])=>{const N=Q(.09,.26,.09,5914406);N.position.set(T,.13,S),ks.add(N)});const Cl=Q(.4,.4,.14,14203e3);Cl.position.set(.1,.78,-.18),Cl.rotation.z=.16,ks.add(Cl),i.add(ks);const n0=e(3.5,-1.4);t(n0.x,n0.z,1,1);const Qo=new qt;Qo.position.set(3.6,0,-2.6);const i0=new g(new et(.38,.38,.06,16),pt(8215096));i0.position.y=.56,Qo.add(i0);const s0=new g(new et(.06,.08,.56,10),pt(5914406));s0.position.y=.28,Qo.add(s0);const o0=new g(new et(.26,.3,.05,12),pt(5914406));o0.position.y=.03,Qo.add(o0);const r0=new g(new et(.07,.06,.11,10),pt(15261128));r0.position.set(.12,.65,.05),Qo.add(r0),i.add(Qo);const a0=new g(new et(.22,.28,.06,12),pt(12163672,{metalness:.25,roughness:.55}));a0.position.set(2.9,.24,-4.9),i.add(a0);const c0=new g(new et(.04,.04,1.5,8),pt(12163672,{metalness:.25,roughness:.55}));c0.position.set(2.9,1,-4.9),i.add(c0);const M2=pt(16179900,{side:Ce,emissive:16757575,emissiveIntensity:.28,roughness:.95}),l0=new g(new et(.27,.42,.36,24,1,!0),M2);l0.position.set(2.9,1.85,-4.9),i.add(l0);const Pl=new g(new Fn(.27,.012,6,24),pt(12163672,{metalness:.25,roughness:.55}));Pl.rotation.x=Math.PI/2,Pl.position.set(2.9,2.03,-4.9),i.add(Pl);const Il=new g(new Fn(.42,.012,6,28),pt(12163672,{metalness:.25,roughness:.55}));Il.rotation.x=Math.PI/2,Il.position.set(2.9,1.67,-4.9),i.add(Il);const d0=new g(new Wt(.07,10,8),new $t({color:16774096,emissive:16764810,emissiveIntensity:.85}));d0.position.set(2.9,1.78,-4.9),i.add(d0);const h0=new Te(16763274,9,9,2);h0.position.set(2.9,1.8,-4.9),i.add(h0);const Qi=new qt,Ll=X-.62;Qi.position.set(0,Ll,-1.6);const Ja=3813416,u0=new g(new et(.11,.14,.07,12),pt(Ja));u0.position.y=X-.16-Ll,Qi.add(u0);const f0=new g(new et(.028,.028,.42,8),pt(Ja));f0.position.y=X-.36-Ll,Qi.add(f0);const p0=new g(new et(.135,.115,.2,16),pt(Ja));p0.position.y=0,Qi.add(p0);const m0=new g(new et(.06,.1,.06,14),pt(Ja));m0.position.y=-.13,Qi.add(m0);for(let T=0;T<4;T++){const S=T/4*Math.PI*2,N=Q(.24,.022,.05,4864556);N.position.set(Math.cos(S)*.2,-.04,Math.sin(S)*.2),N.rotation.y=-S,Qi.add(N);const W=Q(.86,.024,.2,8017462);W.position.set(Math.cos(S)*.66,-.04,Math.sin(S)*.66),W.rotation.y=-S,W.rotation.z=.08,Qi.add(W)}const Dl=new g(new Wt(.11,14,10),new $t({color:16773842,emissive:16763526,emissiveIntensity:.55,roughness:.5}));Dl.position.y=-.2,Dl.scale.set(1,.8,1),Qi.add(Dl),i.add(Qi);const Ul=new Te(16768176,19,13,2);Ul.position.set(0,X-.5,.5),i.add(Ul);const g0=new g(new et(.3,.22,.14,12),pt(3813416));g0.position.set(0,X-.55,.5),i.add(g0);const Qr=pt(15260866,{roughness:.92});[-1,1].forEach(T=>{const S=new g(new F(.14,.16,j-Z-.1),Qr);S.position.set(T*(O-.07),X-.22,ne),i.add(S)}),[Z+.07,j-.07].forEach(T=>{const S=new g(new F(O*2-.1,.16,.14),Qr);S.position.set(0,X-.22,T),i.add(S)});const _0=new g(new et(.42,.46,.06,20),Qr);_0.position.set(0,X-.145,.5),i.add(_0);const x0=(T,S,N)=>{const W=document.createElement("canvas");W.width=160,W.height=210;const J=W.getContext("2d"),yt=J.createLinearGradient(0,0,0,150);yt.addColorStop(0,T),yt.addColorStop(1,S),J.fillStyle=yt,J.fillRect(0,0,160,150),J.fillStyle="rgba(255,238,200,0.85)",J.beginPath(),J.arc(104,96,15,0,Math.PI*2),J.fill(),J.fillStyle=N,J.beginPath(),J.moveTo(0,150),J.bezierCurveTo(40,132,92,156,160,138),J.lineTo(160,210),J.lineTo(0,210),J.closePath(),J.fill(),J.fillStyle="rgba(60,40,24,0.55)",J.beginPath(),J.moveTo(0,168),J.bezierCurveTo(50,158,100,178,160,164),J.lineTo(160,210),J.lineTo(0,210),J.closePath(),J.fill(),J.strokeStyle="rgba(48,32,20,0.8)",J.lineWidth=3,J.beginPath(),J.moveTo(44,168),J.quadraticCurveTo(40,140,46,122),J.stroke(),J.lineWidth=2;for(let te=0;te<6;te++){const Nt=-.35-te*.42;J.beginPath(),J.moveTo(46,122),J.quadraticCurveTo(46+Math.cos(Nt)*16,122+Math.sin(Nt)*16,46+Math.cos(Nt)*26,122+Math.sin(Nt)*26+7),J.stroke()}const ee=new Qe(W);return ee.colorSpace=ve,ee};[[-1.5,1.05,"#e8c489","#f0d6a6","#b98d5c"],[.9,.85,"#d9b98a","#e6cfa4","#a97f52"]].forEach(([T,S,N,W,J])=>{const yt=.9*S,ee=1.18*S,te=new g(new F(yt,ee,.06),pt(11569982,{metalness:.45,roughness:.45}));te.position.set(T,2.12,Z+.21),i.add(te);const Nt=new g(new Ee(yt-.14,ee-.14),new $t({map:x0(N,W,J),roughness:.9}));Nt.position.set(T,2.12,Z+.245),i.add(Nt)});const xs=7,ts=Z-xs,In=(Z+ts)/2,Nl=new g(new F(O*2,.2,xs),new $t({map:Ft,roughness:.72}));Nl.position.set(0,.1,In),Nl.receiveShadow=!0,i.add(Nl);const v0=new g(new F(O*2+.4,.24,xs),new $t({map:Kt,roughness:.95,emissive:14272164,emissiveIntensity:.34}));v0.position.set(0,X,In),i.add(v0);const ta=X+.15,Hs=1.05;[-1,1].forEach(T=>{if(T<0){const N=new g(new F(_t,ta,xs),xe);N.position.set(T*O,ta/2,In),N.receiveShadow=!0,i.add(N);const W=new g(new F(_t,Hs,xs),xe);W.position.set(T*O,ta+Hs/2,In),W.receiveShadow=!0,i.add(W)}else{const N=new g(new F(_t,ot,xs),xe);N.position.set(T*O,ot/2,In),N.receiveShadow=!0,i.add(N)}const S=e(T*O,In);t(S.x,S.z,_t+.1,xs)});const Fl=new g(new F(O-.6,ot,_t),xe);Fl.position.set((.6+O)/2,ot/2,ts),Fl.receiveShadow=!0,i.add(Fl);const Ol=new g(new F(O+.6,ta+Hs,_t),xe);Ol.position.set((-O+.6)/2,(ta+Hs)/2,ts),Ol.receiveShadow=!0,i.add(Ol);const w0=e(0,ts);if(t(w0.x,w0.z,O*2,_t+.1),[[0,Z-.19,O*2,.06],[0,ts+.19,O*2,.06]].forEach(([T,S,N,W])=>{const J=new g(new F(N,.14,W),Za);J.position.set(T,.07,S),i.add(J)}),[-1,1].forEach(T=>{const S=new g(new F(.06,.14,xs),Za);S.position.set(T*(O-.19),.07,In),i.add(S)}),n){const T=e(-O,ts),S=e(O,Z);n(Math.min(T.x,S.x),Math.max(T.x,S.x),Math.min(T.z,S.z),Math.max(T.z,S.z),3.9)}const y0=7031342,Pi=new qt;Pi.position.set(-4.4,0,In-.6);const M0=Q(2,.34,2.3,y0);M0.position.y=.2,Pi.add(M0);const S0=Q(2.14,1.05,.12,y0);S0.position.set(0,.75,-1.16),Pi.add(S0);const b0=Q(1.9,.24,2.16,15919832);b0.position.y=.48,Pi.add(b0);const E0=Q(2.02,.2,1.62,13208163);E0.position.set(0,.62,.34),Pi.add(E0);const T0=Q(2.02,.3,.06,12089941);T0.position.set(0,.52,1.16),Pi.add(T0);const A0=Q(1.98,.1,.34,16249316);A0.position.set(0,.73,-.5),Pi.add(A0);const R0=Q(2.04,.08,.5,3104090);R0.position.set(0,.73,.86),Pi.add(R0),[-.46,.46].forEach(T=>{const S=Q(.8,.22,.44,16249316);S.position.set(T,.74,-.92),S.rotation.x=-.3,Pi.add(S)});const Bl=Q(.52,.3,.14,11891279);Bl.position.set(.02,.79,-.62),Bl.rotation.x=-.22,Pi.add(Bl),[[-.92,-1.05],[.92,-1.05],[-.92,1.05],[.92,1.05]].forEach(([T,S])=>{const N=Q(.12,.2,.12,4862496);N.position.set(T,.1,S),Pi.add(N)}),i.add(Pi);const C0=e(-4.4,In-.6);t(C0.x,C0.z,2.1,2.4);const S2=8017203;[[-6.05,-11.35],[-2.75,-11.35]].forEach(([T,S])=>{const N=Q(.48,.52,.42,S2);N.position.set(T,.26,S),i.add(N);const W=new g(new Wt(.025,8,6),pt(12163672,{metalness:.3,roughness:.5}));W.position.set(T,.34,S+.22),i.add(W);const J=new g(new et(.09,.11,.04,12),pt(12163672,{metalness:.3,roughness:.5}));J.position.set(T,.54,S),i.add(J);const yt=new g(new et(.018,.018,.26,8),pt(12163672,{metalness:.3,roughness:.5}));yt.position.set(T,.68,S),i.add(yt);const ee=new g(new et(.13,.17,.18,16,1,!0),pt(16179900,{side:Ce,emissive:16757575,emissiveIntensity:.25,roughness:.95}));ee.position.set(T,.86,S),i.add(ee);const te=e(T,S);t(te.x,te.z,.5,.45)});const tr=new qt;tr.position.set(-O+.42,0,In-1.6);const P0=Q(.72,2.3,2.2,9069112);P0.position.y=1.15,tr.add(P0),[-.54,.54].forEach(T=>{const S=Q(.06,2.14,1,10252352);S.position.set(.38,1.15,T),tr.add(S);const N=new g(new et(.016,.016,.16,8),pt(12163672,{metalness:.5,roughness:.4}));N.position.set(.44,1.15,T+(T<0?.42:-.42)),tr.add(N)});const I0=Q(.8,.06,2.26,8017203);I0.position.y=2.33,tr.add(I0),i.add(tr);const L0=e(-O+.42,In-1.6);t(L0.x,L0.z,.8,2.3);const D0=new g(new F(3.4,.03,3),new $t({color:9067082,roughness:.95}));D0.position.set(-4.4,.225,In-.4),i.add(D0);const U0=Q(1.5,.36,.46,7031342);U0.position.set(-4.4,.34,In+1.15),i.add(U0);const N0=new Te(16768176,13,11,2);N0.position.set(-4.4,X-.6,In-.4),i.add(N0);const F0=new g(new et(.02,.02,.5,6),pt(3813416));F0.position.set(-4.4,X-.3,In-.4),i.add(F0);const O0=new g(new et(.24,.3,.26,18,1,!0),pt(16179900,{side:Ce,emissive:16757575,emissiveIntensity:.3,roughness:.95}));O0.position.set(-4.4,X-.62,In-.4),i.add(O0),[-1,1].forEach(T=>{const S=new g(new F(.14,.16,xs-.1),Qr);S.position.set(T*(O-.07),X-.22,In),i.add(S)}),[ts+.07,Z-.07].forEach(T=>{const S=new g(new F(O*2-.1,.16,.14),Qr);S.position.set(0,X-.22,T),i.add(S)}),[[-6.3,.95,"#e6cfa4","#f2dcb6","#b98d5c"],[-2.5,.8,"#dfc39a","#efd9b0","#a97f52"]].forEach(([T,S,N,W,J])=>{const yt=.9*S,ee=1.18*S,te=new g(new F(yt,ee,.06),pt(11569982,{metalness:.45,roughness:.45}));te.position.set(T,2.05,ts+.21),i.add(te);const Nt=new g(new Ee(yt-.14,ee-.14),new $t({map:x0(N,W,J),roughness:.9}));Nt.position.set(T,2.05,ts+.245),i.add(Nt)});const er=.6,nr=O,B0=ts,z0=Z,es=(er+nr)/2,Ke=(B0+z0)/2,ea=Ke-.2,na=1.15;{const T=ea-na/2,S=ea+na/2;for(const[yt,ee]of[[B0,T],[S,z0]]){const te=ee-yt,Nt=new g(new F(_t,ot,te),xe);Nt.position.set(er,ot/2,(yt+ee)/2),Nt.receiveShadow=!0,i.add(Nt);const he=e(er,(yt+ee)/2);t(he.x,he.z,_t+.1,te)}const N=new g(new F(_t,ot-2.3,na),xe);N.position.set(er,(ot+2.3)/2,ea),N.receiveShadow=!0,i.add(N);const W=pt(13349261,{roughness:.95});[-1,1].forEach(yt=>{const ee=new g(new F(_t+.04,2.3,.05),W);ee.position.set(er,1.15,ea+yt*(na/2-.025)),i.add(ee)});const J=new g(new F(_t+.04,.05,na),W);J.position.set(er,2.275,ea),i.add(J)}const k0=pt(8215100,{roughness:.7}),b2=pt(14275268,{roughness:.5}),E2=pt(15393750,{roughness:.45}),_i=nr-.35,zl=new g(new F(.6,.82,4.4),k0);zl.position.set(_i,.41,Ke-.3),zl.castShadow=!0,i.add(zl);const kl=new g(new F(.66,.06,4.5),b2);kl.position.set(_i,.85,Ke-.3),kl.receiveShadow=!0,i.add(kl);const H0=new g(new F(.04,.55,4.4),E2);H0.position.set(nr-.08,1.16,Ke-.3),i.add(H0);{const T=e(_i,Ke-.3);t(T.x,T.z,.7,4.5)}for(let T=0;T<5;T++){const S=Ke-2.4+T*.9,N=new g(new F(.03,.72,.8),pt(9069892,{roughness:.6}));N.position.set(_i-.31,.43,S),i.add(N);const W=new g(new F(.03,.03,.12),pt(4011568,{metalness:.5,roughness:.4}));W.position.set(_i-.34,.62,S+.3),i.add(W)}const V0=new g(new F(.42,.04,.5),pt(12172994,{metalness:.6,roughness:.35}));V0.position.set(_i,.83,Ke-1.5),i.add(V0);const G0=new g(new et(.018,.018,.26,8),pt(13225682,{metalness:.7,roughness:.3}));G0.position.set(nr-.2,.98,Ke-1.5),i.add(G0);const W0=new g(new F(.55,.04,.55),pt(3025962,{roughness:.4}));W0.position.set(_i,.88,Ke+.7),i.add(W0);for(const[T,S]of[[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]]){const N=new g(new et(.075,.075,.015,12),pt(1776153,{roughness:.5}));N.position.set(_i+T,.905,Ke+.7+S),i.add(N)}const X0=new g(new F(.5,.16,.62),pt(13159632,{metalness:.5,roughness:.4}));X0.position.set(_i,1.9,Ke+.7),i.add(X0);const q0=new g(new F(.24,.55,.24),pt(13159632,{metalness:.5,roughness:.4}));q0.position.set(_i,2.25,Ke+.7),i.add(q0);const Hl=new g(new F(.34,.72,1.9),k0);Hl.position.set(nr-.2,1.85,Ke-1.9),Hl.castShadow=!0,i.add(Hl);for(let T=0;T<2;T++){const S=new g(new F(.03,.62,.9),pt(9069892,{roughness:.6}));S.position.set(nr-.38,1.85,Ke-2.35+T*.92),i.add(S)}const Vl=new g(new F(.72,1.75,.72),pt(14673126,{roughness:.35,metalness:.25}));Vl.position.set(_i,.88,Ke+1.35),Vl.castShadow=!0,i.add(Vl);const Y0=new g(new F(.74,.02,.74),pt(11120820,{metalness:.4,roughness:.4}));Y0.position.set(_i,1.12,Ke+1.35),i.add(Y0);{const T=e(_i,Ke+1.35);t(T.x,T.z,.8,.8)}const Gl=new g(new F(1.05,.06,.85),pt(9135168,{roughness:.55}));Gl.position.set(es-.5,.74,Ke-.2),Gl.castShadow=!0,i.add(Gl);for(const[T,S]of[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]]){const N=new g(new F(.06,.72,.06),pt(7294771,{roughness:.6}));N.position.set(es-.5+T,.36,Ke-.2+S),i.add(N)}{const T=e(es-.5,Ke-.2);t(T.x,T.z,1.1,.9)}[-1,1].forEach(T=>{const S=new g(new F(.42,.05,.42),pt(10122576,{roughness:.6}));S.position.set(es-.5,.45,Ke-.2+T*.72),i.add(S);const N=new g(new F(.42,.45,.05),pt(10122576,{roughness:.6}));N.position.set(es-.5,.68,Ke-.2+T*.93),i.add(N),[-1,1].forEach(W=>{const J=new g(new F(.04,.44,.04),pt(7294771,{roughness:.6}));J.position.set(es-.5+W*.18,.22,Ke-.2+T*.72),i.add(J)})}),[-.55,.35].forEach(T=>{const S=new g(new et(.008,.008,.5,6),pt(2827808));S.position.set(es-.5+T,X-.35,Ke-.2),i.add(S);const N=new g(new Gn(.14,.16,12,1,!0),pt(12083514,{roughness:.6,side:Ce}));N.position.set(es-.5+T,X-.62,Ke-.2),i.add(N);const W=new g(new Wt(.045,10,8),new $t({color:16774102,emissive:16767392,emissiveIntensity:1.6}));W.position.set(es-.5+T,X-.68,Ke-.2),i.add(W)});const $0=new Te(16768176,10,8,2);$0.position.set(es-.3,X-.75,Ke-.2),i.add($0);const bo=-2.6,ia=.6,ns=-9.8,ir=-7,Wl=(bo+ia)/2,sa=(ns+ir)/2,Xl=15002087,Z0=Vm(6,6,"rgb(226,232,230)","#b9c2c0",8);Z0.repeat.set((ia-bo)/1.2,(ir-ns)/1.2);const ql=new g(new F(ia-bo,.02,ir-ns),new $t({map:Z0,roughness:.55}));ql.position.set(Wl,.215,sa),ql.receiveShadow=!0,i.add(ql);const K0=Q(.1,X,ir-ns,Xl);K0.position.set(bo-.05,X/2,sa),i.add(K0);const ja=.9,Qa=-.6;[[bo,Qa-ja/2],[Qa+ja/2,ia]].forEach(([T,S])=>{const N=Q(S-T,X,.1,Xl);N.position.set((T+S)/2,X/2,ns-.05),i.add(N);const W=e((T+S)/2,ns-.05);t(W.x,W.z,S-T,.2)});const J0=Q(ja,X-2.1,.1,Xl);J0.position.set(Qa,2.1+(X-2.1)/2,ns-.05),i.add(J0),[-1,1].forEach(T=>{const S=Q(.07,2.1,.15,15262422);S.position.set(Qa+T*(ja/2),1.05,ns-.05),i.add(S)});const j0=e(bo-.05,sa);t(j0.x,j0.z,.2,ir-ns),n(bo,ia,ns,ir,X);const Yl=16250867,Q0=Q(.26,.36,.4,Yl);Q0.position.set(.36,.3,-8.9),i.add(Q0);const tf=Q(.36,.14,.44,Yl);tf.position.set(.34,.47,-8.9),i.add(tf);const ef=Q(.4,.05,.46,16777215);ef.position.set(.34,.56,-8.9),i.add(ef);const nf=Q(.16,.52,.42,Yl);nf.position.set(.52,.62,-8.9),i.add(nf);const sf=Q(.2,.04,.44,15526628);sf.position.set(.52,.9,-8.9),i.add(sf);const of=Q(.62,.48,.42,9069112);of.position.set(-1.9,.52,-9.55),i.add(of);const rf=Q(.68,.06,.46,15921386);rf.position.set(-1.9,.79,-9.55),i.add(rf);const af=Q(.44,.1,.3,16777215);af.position.set(-1.9,.87,-9.55),i.add(af);const cf=new g(new et(.022,.022,.22,10),pt(13159630,{metalness:.8,roughness:.25}));cf.position.set(-1.9,1,-9.72),i.add(cf);const lf=Q(.05,.04,.16,13159630,{metalness:.8,roughness:.25});lf.position.set(-1.9,1.11,-9.64),i.add(lf);const df=Q(.62,.82,.04,14149354,{metalness:.9,roughness:.08});df.position.set(-1.9,1.78,-9.76),i.add(df);const hf=Q(.7,.9,.03,12559484);hf.position.set(-1.9,1.78,-9.79),i.add(hf);const uf=Q(1.1,.08,1,15659762);uf.position.set(-2.05,.18,-7.5),i.add(uf);const ff=Q(.03,1.9,1,13360352);ff.position.set(-2.56,1.35,-7.5),i.add(ff);const pf=new g(new F(.04,1.9,1),Zr);pf.position.set(-1.5,1.15,-7.5),i.add(pf);const mf=new g(new F(1.1,1.9,.04),Zr);mf.position.set(-2.05,1.15,-8),i.add(mf);const gf=Q(.3,.04,.04,13159630,{metalness:.8,roughness:.25});gf.position.set(-2.42,2.1,-7.5),i.add(gf);const _f=new g(new et(.09,.07,.06,14),pt(13159630,{metalness:.8,roughness:.25}));_f.position.set(-2.28,2.06,-7.5),i.add(_f);const $l=new g(new et(.018,.018,.6,8),pt(13159630,{metalness:.8,roughness:.25}));$l.rotation.x=Math.PI/2,$l.position.set(-2.5,1.35,-8.9),i.add($l),[10467504,14205864].forEach((T,S)=>{const N=Q(.08,.5,.22,T);N.position.set(-2.5,1.1,-8.72-S*.26),i.add(N)});const xf=new g(new et(.22,.22,.05,16),pt(16643810,{emissive:16773840,emissiveIntensity:.5}));xf.position.set(Wl,X-.04,sa),i.add(xf);const vf=new Te(15397631,7,6,2);vf.position.set(Wl,X-.35,sa),i.add(vf),Su(1,In+2,2.2,1.5,1.95),Su(-1,Ke+2.65,1.4,1.4,1.95);const Ve=X+.15,vs=9.05,wf=7031342,Zl=14,Kl=(Ve-.2)/Zl,Jl=(Ae-He)/Zl;for(let T=0;T<Zl;T++){const S=Ae-Jl*(T+.5),N=.2+Kl*(T+1),W=Q(1.5,.06,Jl+.04,wf);W.position.set(Me+.75,N,S),i.add(W);const J=Q(1.5,Kl,.04,5913894);J.position.set(Me+.75,N-Kl/2,S+Jl/2),i.add(J)}const jl=Q(.08,.22,Ae-He,5913894);jl.position.set(Me+.04,Ve/2+.1,(Ae+He)/2),jl.rotation.x=0,i.add(jl);for(let T=0;T<=4;T++){const S=T/4,N=Ae-(Ae-He)*S,W=.2+(Ve-.2)*S,J=Q(.05,.95,.05,wf);J.position.set(Me+1.46,W+.5,N),i.add(J)}const Ql=Q(.05,.05,Math.hypot(Ae-He,Ve-.2),9069112);Ql.position.set(Me+1.46,Ve/2+.95,(Ae+He)/2),Ql.rotation.x=Math.atan2(Ve-.2,Ae-He),i.add(Ql);const td=Q(O*2,.3,7,13216124);td.position.set(0,Ve-.15,-10.5),td.receiveShadow=!0,i.add(td);const yf=Q(2,.3,.9,13216124);yf.position.set(Me+.75,Ve-.15,-6.75),i.add(yf),n(-O,O,-14,-7,vs);const ni=.6,ws=O,oa=-14,ed=-7,tc=15260868,Mf=Q(ws-7.5,vs-Ve,.12,tc);Mf.position.set((7.5+ws)/2,(Ve+vs)/2,ed),i.add(Mf);const Sf=Q(6.5-ni,vs-Ve,.12,tc);Sf.position.set((ni+6.5)/2,(Ve+vs)/2,ed),i.add(Sf);const bf=Q(1,vs-7,.12,tc);bf.position.set(7,7+(vs-7)/2,ed),i.add(bf);const Ef=Q(.12,vs-Ve,7,tc);Ef.position.set(ni,(Ve+vs)/2,-10.5),i.add(Ef);const Tf=new g(new F(ws-ni,.06,7),new $t({map:Ft,roughness:.75}));Tf.position.set((ni+ws)/2,Ve+.03,-10.5),i.add(Tf);const ra=1.9,aa=1.5,ca=6,Af=new g(new Ee(ra,aa),new Qt({map:vl}));Af.position.set((ni+ws)/2+.6,ca,oa+.22),i.add(Af);const Rf=new g(new F(ra,aa,.05),Zr);Rf.position.set((ni+ws)/2+.6,ca,oa+.26),i.add(Rf),[[-1,0],[1,0]].forEach(([T])=>{const S=Q(.1,aa+.2,.12,12559484);S.position.set((ni+ws)/2+.6+T*(ra/2+.05),ca,oa+.3),i.add(S)}),[[0,-1],[0,1]].forEach(([,T])=>{const S=Q(ra+.3,.1,.12,12559484);S.position.set((ni+ws)/2+.6,ca+T*(aa/2+.05),oa+.3),i.add(S)});const Cf=Q(ra+.3,.08,.26,15919314);Cf.position.set((ni+ws)/2+.6,ca-aa/2-.05,oa+.32),i.add(Cf);const De=new qt;De.position.y=Ve+.06,i.add(De);const Eo=new qt;Eo.position.set(6.4,0,-12.6);const Pf=Q(1.25,.3,2.1,9069112);Pf.position.y=.18,Eo.add(Pf);const If=Q(1.15,.22,1.98,16249316);If.position.y=.44,Eo.add(If);const Lf=Q(1.2,.14,1.5,14196904);Lf.position.set(0,.55,.2),Eo.add(Lf);const nd=Q(.7,.16,.36,16644334);nd.position.set(0,.6,-.78),nd.rotation.x=-.25,Eo.add(nd);const Df=Q(1.35,.9,.1,9069112);Df.position.set(0,.6,-1.05),Eo.add(Df),De.add(Eo);const Uf=Q(1.5,.06,.6,8017203);Uf.position.set(2,.75,-13.55),De.add(Uf),[[-.65,-.22],[.65,-.22],[-.65,.22],[.65,.22]].forEach(([T,S])=>{const N=Q(.07,.72,.07,5913894);N.position.set(2+T,.38,-13.55+S),De.add(N)});const Nf=Q(.46,.06,.46,10252352);Nf.position.set(2,.46,-12.9),De.add(Nf);const Ff=Q(.46,.5,.06,10252352);Ff.position.set(2,.72,-12.68),De.add(Ff);const Of=Q(1.1,2,.6,10252352);Of.position.set(1.3,1,-7.6),De.add(Of);const Bf=Q(2.4,.03,1.8,12160378);Bf.position.set(4.4,.03,-10.6),De.add(Bf);const id=Q(.6,.14,.32,15984342);id.position.set(.1,.58,-.72),id.rotation.x=-.22,De.add(id);const zf=Q(1.24,.1,.42,3104090);zf.position.set(6.4,.62,-11.75),De.add(zf);const kf=Q(1.28,.12,2.12,8017203);kf.position.set(6.4,.09,-12.6),De.add(kf);const Hf=Q(.44,.5,.44,9069112);Hf.position.set(7.6,.25,-11.9),De.add(Hf);const Vf=new g(new et(.06,.08,.2,10),pt(12559484,{metalness:.3,roughness:.5}));Vf.position.set(7.6,.6,-11.9),De.add(Vf);const Gf=new g(new et(.13,.16,.18,14,1,!0),pt(16179900,{side:Ce,emissive:16764820,emissiveIntensity:.55}));Gf.position.set(7.6,.8,-11.9),De.add(Gf),[[-.19,-.19],[.19,-.19],[-.19,.19],[.19,.19]].forEach(([T,S])=>{const N=Q(.045,.44,.045,5913894);N.position.set(2+T,.22,-12.9+S),De.add(N)});const Wf=new g(new et(.07,.09,.05,12),pt(3104090));Wf.position.set(1.45,.8,-13.6),De.add(Wf);const Xf=new g(new et(.018,.018,.42,8),pt(3104090));Xf.position.set(1.45,1,-13.6),De.add(Xf);const sd=new g(new Gn(.12,.16,12,1,!0),pt(3104090,{side:Ce}));sd.position.set(1.45,1.2,-13.55),sd.rotation.x=.5,De.add(sd),[[9259580,.06],[3104090,.05],[13216124,.04]].forEach(([T,S],N)=>{const W=Q(.24,.045,.17,T);W.position.set(2.35,.79+S+N*.045,-13.62),De.add(W)});const qf=new g(new et(.045,.04,.11,10),pt(12601404));qf.position.set(2.62,.83,-13.45),De.add(qf);const od=Q(.22,.02,.28,15919314);od.position.set(1.95,.79,-13.35),od.rotation.y=.2,De.add(od),[-1,1].forEach(T=>{const S=Q(.52,1.9,.03,9069112);S.position.set(1.3+T*.28,1,-7.6+.31),De.add(S);const N=new g(new Wt(.035,8,6),pt(12163672,{metalness:.3,roughness:.5}));N.position.set(1.3+T*.06,1,-7.6+.35),De.add(N)});const Yf=Q(.22,.04,1.3,9069112);Yf.position.set(.74,1.5,-10.4),De.add(Yf);const $f=Q(.22,.04,1.3,9069112);$f.position.set(.74,2.05,-10.4),De.add($f),[9259580,3104090,13216124,5208646,7031342,11891279,4020843].forEach((T,S)=>{const N=.2+S%3*.05,W=Q(.16,N,.055,T);W.position.set(.74,1.52+N/2,-10.95+S*.16),De.add(W)}),[4020843,9259580,13216124].forEach((T,S)=>{const N=Q(.15,.18,.05,T);N.position.set(.74,2.07+.09,-10.2+S*.15),De.add(N)});const Zf=Q(.03,.82,.62,15919314);Zf.position.set(.68,2.5,-8.9),De.add(Zf);const Kf=Q(.02,.62,.44,12601404);Kf.position.set(.7,2.5,-8.9),De.add(Kf),[-1,1].forEach(T=>{const S=Q(.34,1.9,.06,15919314);S.position.set(5.4+T*1.02,5.9,-13.72),De.add(S)});const Jf=Q(2.7,.05,.05,5913894);Jf.position.set(5.4,6.88,-13.72),De.add(Jf);const jf=new g(new et(.2,.17,.26,12),pt(11896666,{roughness:.98}));jf.position.set(2.4,.13,-7.9),De.add(jf);const Qf=new Te(16770752,9,8,2);Qf.position.set(4.4,7.9,-10.5),i.add(Qf);const tp=new g(new et(.22,.28,.24,16,1,!0),pt(16179900,{side:Ce,emissive:16757575,emissiveIntensity:.3,roughness:.95}));tp.position.set(4.4,8.05,-10.5),i.add(tp);const ep=new g(new et(.015,.015,.9,6),pt(3813416));ep.position.set(4.4,8.6,-10.5),i.add(ep);const np=Vm(7,7,"rgb(206,168,124)","#9c7a52",12);np.repeat.set((ni-Xt)/2.1,(de-Jt)/2.1);const rd=new g(new F(ni-Xt-.1,.04,de-Jt-.1),new $t({map:np,roughness:.8}));rd.position.set((Xt+ni)/2,Ve+.02,(Jt+de)/2),rd.receiveShadow=!0,i.add(rd);const ip=(T,S,N,W)=>{const J=Q(T,.08,S,15259828);J.position.set(N,Ve+Hs+.04,W),i.add(J)};ip(.5,de-Jt,Xt+.08,(Jt+de)/2),ip(ni-Xt,.5,(Xt+ni)/2,Jt+.08),[[-5.6,-9],[-4.4,-9]].forEach(([T,S])=>{const N=Q(.6,.08,.6,10252352);N.position.set(T,Ve+.46,S),i.add(N);const W=Q(.52,.06,.52,9259580);W.position.set(T,Ve+.52,S),i.add(W);const J=Q(.6,.5,.07,10252352);J.position.set(T,Ve+.72,S-.3),i.add(J),[[-.24,-.24],[.24,-.24],[-.24,.24],[.24,.24]].forEach(([yt,ee])=>{const te=Q(.05,.46,.05,5913894);te.position.set(T+yt,Ve+.23,S+ee),i.add(te)})});const sp=new g(new et(.34,.34,.05,18),pt(10252352));sp.position.set(-5,Ve+.56,-9.9),i.add(sp);const op=new g(new et(.05,.09,.55,10),pt(5913894));op.position.set(-5,Ve+.28,-9.9),i.add(op);const rp=new g(new et(.05,.04,.09,12),pt(15919314));rp.position.set(-4.9,Ve+.63,-9.85),i.add(rp);const ap=new g(new et(.3,.23,.44,14),pt(11891279));ap.position.set(-7,Ve+.22,-13.2),i.add(ap);const cp=new g(new et(.045,.06,.7,8),pt(7031342));cp.position.set(-7,Ve+.78,-13.2),i.add(cp);for(let T=0;T<7;T++){const S=T*.9,N=Q(.46,.05,.16,5208646);N.position.set(-7+Math.cos(S)*.2,Ve+1.06+T%3*.12,-13.2+Math.sin(S)*.2),N.rotation.y=S,N.rotation.z=.35,i.add(N)}[[-7.55,-8.4],[-7.55,-11.2]].forEach(([T,S])=>{const N=new g(new et(.15,.11,.24,12),pt(11891279));N.position.set(T,Ve+Hs+.12,S),i.add(N);const W=new g(new Wt(.18,10,8),pt(5208646));W.position.set(T,Ve+Hs+.34,S),i.add(W);for(let J=0;J<4;J++){const yt=new g(new Wt(.045,6,5),pt(12601404));yt.position.set(T+Math.cos(J*1.6)*.12,Ve+Hs+.4+J%2*.06,S+Math.sin(J*1.6)*.12),i.add(yt)}});const ec=(wt.x0+wt.x1)/2,is=j-.1,T2=(()=>{const T=document.createElement("canvas");T.width=128,T.height=256;const S=T.getContext("2d");S.fillStyle="#8d4a3c",S.fillRect(0,0,128,256);for(let W=0;W<256;W+=32)S.fillStyle="rgba(232,214,180,0.85)",S.fillRect(10,W+6,108,5),S.fillStyle="rgba(46,74,72,0.8)",S.fillRect(10,W+17,108,4);S.strokeStyle="rgba(240,226,196,0.9)",S.lineWidth=5,S.strokeRect(6,6,116,244);const N=new Qe(T);return N.colorSpace=ve,N})(),lp=new g(new F(1.6,.05,3.4),new $t({map:T2,roughness:.96}));lp.position.set(ec,.245,is-1.9),i.add(lp);const Vs=-O+.42,ss=is-3.3,dp=Q(.4,.07,1.7,8215096);dp.position.set(Vs,.86,ss),i.add(dp),[[-1,-.75],[-1,.75],[1,-.75],[1,.75]].forEach(([T,S])=>{const N=Q(.07,.83,.07,5913894);N.position.set(Vs+T*.14,.415,ss+S),i.add(N)});const hp=Q(.34,.05,1.5,8215096);hp.position.set(Vs,.3,ss),i.add(hp);const up=new g(new et(.19,.16,.24,12),pt(11896666,{roughness:.98}));up.position.set(Vs,.45,ss-.45),i.add(up);const fp=new g(new Wt(.17,14,10,0,Math.PI*2,Math.PI*.5,Math.PI*.5),pt(10465448,{roughness:.4}));fp.position.set(Vs,.97,ss+.5),i.add(fp);const pp=new g(new et(.08,.11,.3,12),pt(12559484,{metalness:.3,roughness:.5}));pp.position.set(Vs,1.05,ss-.3),i.add(pp);const mp=new g(new et(.17,.21,.24,14,1,!0),pt(15918278,{side:Ce,emissive:16767392,emissiveIntensity:.25}));mp.position.set(Vs,1.32,ss-.3),i.add(mp);const gp=e(Vs,ss);t(gp.x,gp.z,.5,1.8);const _p=Q(.04,1.1,.72,14149354,{metalness:.88,roughness:.1});_p.position.set(-O+.2,1.85,ss),i.add(_p);const xp=Q(.05,1.22,.84,11569982,{metalness:.4,roughness:.5});xp.position.set(-O+.18,1.85,ss),i.add(xp);const nc=wt.x1+1,vp=Q(1.2,.09,.4,10252352);vp.position.set(nc,.44,is-.28),i.add(vp),[[-.5,-1],[.5,-1],[-.5,1],[.5,1]].forEach(([T,S])=>{const N=Q(.07,.42,.07,5913894);N.position.set(nc+T,.21,is-.28+S*.13),i.add(N)}),[[-.22,7031342],[.16,7031342]].forEach(([T,S])=>{const N=Q(.12,.03,.3,S);N.position.set(nc+T,.24,is-.3),i.add(N)});const wp=e(nc,is-.28);t(wp.x,wp.z,1.3,.5);const la=-O+.6,da=is-.7,yp=new g(new et(.055,.065,1.78,10),pt(4862240));yp.position.set(la,.89,da),i.add(yp);const Mp=new g(new et(.22,.24,.05,14),pt(4862240));Mp.position.set(la,.03,da),i.add(Mp);for(let T=0;T<4;T++){const S=T/4*Math.PI*2,N=Q(.07,.07,.3,4862240);N.position.set(la+Math.cos(S)*.13,1.62,da+Math.sin(S)*.13),N.rotation.y=-S,i.add(N)}const Sp=Q(.16,.72,.05,9259580);Sp.position.set(la+.24,1.28,da+.04),i.add(Sp);const bp=e(la,da);t(bp.x,bp.z,.5,.5);const Ep=new Te(16766882,16,9,2);Ep.position.set(ec,X-.7,is-1.7),i.add(Ep);const Tp=new g(new et(.014,.014,.55,6),pt(3813416));Tp.position.set(ec,X-.28,is-1.7),i.add(Tp);const Ap=new g(new et(.13,.2,.2,14,1,!0),pt(15918278,{side:Ce,emissive:16767392,emissiveIntensity:.5}));Ap.position.set(ec,X-.62,is-1.7),i.add(Ap),i.updateMatrixWorld(!0);const A2=new Ue().copy(i.matrixWorld).invert(),ha=new Map,Rp=[];i.traverse(T=>{if(!T.isMesh||!T.geometry||T.userData.keepMesh)return;const S=T.material;if(!S||Array.isArray(S)||S.map||S.transparent||S.uniforms||!T.geometry.getAttribute("uv")||!T.geometry.getAttribute("normal"))return;ha.has(S.uuid)||ha.set(S.uuid,{mat:S,geos:[],meshes:[]});const N=T.geometry.clone();N.applyMatrix4(new Ue().multiplyMatrices(A2,T.matrixWorld)),ha.get(S.uuid).geos.push(N),ha.get(S.uuid).meshes.push(T)});let Cp=0;return ha.forEach(({mat:T,geos:S,meshes:N})=>{if(S.length<2){S.forEach(yt=>yt.dispose());return}const W=ol(S,!1);if(S.forEach(yt=>yt.dispose()),!W)return;const J=new g(W,T);J.castShadow=!0,J.receiveShadow=!0,i.add(J),Cp+=N.length,N.forEach(yt=>Rp.push(yt))}),Rp.forEach(T=>{T.parent&&T.parent.remove(T)}),i.userData.mergedFrom=Cp,{fan:Qi,roomLight:Ul}}const li=new Map,Xm='Tajawal, "Noto Kufi Arabic", "Geeza Pro", "Segoe UI", system-ui, sans-serif';function Ya(i,t){const e=new Qe(i);return e.colorSpace=ve,e.anisotropy=4,t&&(e.wrapS=e.wrapT=Xe,e.repeat.set(t[0],t[1])),e}function Q1(i,t={}){const{w:e=512,h:n=160,bg:s="#FFF6E2",fg:o="#2B1B3A",border:r="#E2B25F"}=t,a=`s|${i}|${e}|${n}|${s}|${o}|${r}`;if(li.has(a))return li.get(a);const c=document.createElement("canvas");c.width=e,c.height=n;const l=c.getContext("2d");l.fillStyle=s,l.fillRect(0,0,e,n);const d=Math.max(6,n*.055);l.strokeStyle=r,l.lineWidth=d,l.strokeRect(d/2,d/2,e-d,n-d),l.fillStyle=o,l.textAlign="center",l.textBaseline="middle",l.direction="rtl";let h=Math.floor(n*.52);for(l.font=`700 ${h}px ${Xm}`;l.measureText(i).width>e*.86&&h>14;)h-=2,l.font=`700 ${h}px ${Xm}`;l.fillText(i,e/2,n/2+n*.04);const u=Ya(c);return li.set(a,u),u}function KM(){const i="sand";if(li.has(i))return li.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#E7D2A8",e.fillRect(0,0,128,128);for(let s=0;s<900;s++){const o=Math.random()*128,r=Math.random()*128;e.fillStyle=Math.random()>.5?"rgba(196,166,116,0.35)":"rgba(255,246,226,0.35)",e.fillRect(o,r,2,2)}const n=Ya(t,[40,40]);return li.set(i,n),n}function qm(){const i="stone";if(li.has(i))return li.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#D8C6A4",e.fillRect(0,0,128,128),e.strokeStyle="rgba(150,126,94,0.5)",e.lineWidth=2;for(let s=0;s<=128;s+=32){e.beginPath(),e.moveTo(0,s),e.lineTo(128,s),e.stroke();const o=s/32%2?32:0;for(let r=o;r<=128;r+=64)e.beginPath(),e.moveTo(r,s),e.lineTo(r,s+32),e.stroke()}const n=Ya(t,[1,1]);return n.wrapS=n.wrapT=Xe,li.set(i,n),n}function Ym(i="plain"){const t=`sidewin-${i}`;if(li.has(t))return li.get(t);const e=128,n=192,s=document.createElement("canvas");s.width=e,s.height=n;const o=s.getContext("2d");o.fillStyle="#E3CFAC",o.fillRect(0,0,e,n);const r=26,a=18,c=76,l=132;o.fillStyle="#8d7654",o.fillRect(r-5,a-5,c+10,l+10);const d=o.createLinearGradient(0,a,0,a+l);if(d.addColorStop(0,"#6f6194"),d.addColorStop(.45,"#8a7a9c"),d.addColorStop(1,"#b9906f"),o.fillStyle=d,o.fillRect(r,a,c,l),o.save(),o.globalAlpha=.18,o.fillStyle="#ffffff",o.beginPath(),o.moveTo(r,a+l*.55),o.lineTo(r+c,a+l*.12),o.lineTo(r+c,a+l*.3),o.lineTo(r,a+l*.78),o.closePath(),o.fill(),o.restore(),o.strokeStyle="#8a6b4a",o.lineWidth=6,o.strokeRect(r,a,c,l),o.lineWidth=4,o.beginPath(),o.moveTo(r+c/2,a),o.lineTo(r+c/2,a+l),o.moveTo(r,a+l*.42),o.lineTo(r+c,a+l*.42),o.stroke(),i==="shutters")for(const u of[4,e-22]){o.fillStyle="#6b4630",o.fillRect(u,a-2,18,l+4),o.fillStyle="#57381f";for(let p=0;p<9;p+=1)o.fillRect(u+3,a+6+p*(l/9),12,4)}else if(i==="mashrabiya"){o.save(),o.beginPath(),o.rect(r,a+l*.42,c,l*.58),o.clip(),o.strokeStyle="#4a2f1f",o.lineWidth=3;for(let u=-6;u<12;u+=1)o.beginPath(),o.moveTo(r+u*12,a+l*.42),o.lineTo(r+u*12+60,a+l),o.stroke(),o.beginPath(),o.moveTo(r+u*12,a+l),o.lineTo(r+u*12+60,a+l*.42),o.stroke();o.restore()}o.save(),o.globalAlpha=.22,o.fillStyle="#6b5540";for(let u=0;u<7;u+=1){const p=r+4+u*11,x=12+u*7%20;o.fillRect(p,a+l+6,3+u%3,x)}o.restore(),o.save(),o.globalAlpha=.35,o.fillStyle="#4a3524",o.fillRect(r-6,a+l+2,c+12,5),o.restore();const h=Ya(s);return li.set(t,h),h}function Zd(){const i="plaster";if(li.has(i))return li.get(i);const t=512,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#dcc49a"),s.addColorStop(.5,"#d3b98d"),s.addColorStop(1,"#c9ad82"),n.fillStyle=s,n.fillRect(0,0,t,t);for(let r=0;r<90;r+=1){const a=Math.random()*t,c=Math.random()*t,l=24+Math.random()*90,d=Math.random()>.5,h=n.createRadialGradient(a,c,0,a,c,l);h.addColorStop(0,d?"rgba(238,222,190,0.30)":"rgba(160,132,96,0.24)"),h.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=h,n.beginPath(),n.arc(a,c,l,0,Math.PI*2),n.fill()}for(let r=0;r<26;r+=1){const a=Math.random()*t,c=3+Math.random()*14,l=40+Math.random()*200,d=Math.random()*(t-l),h=n.createLinearGradient(0,d,0,d+l);h.addColorStop(0,"rgba(120,95,66,0.20)"),h.addColorStop(1,"rgba(120,95,66,0)"),n.fillStyle=h,n.fillRect(a,d,c,l)}for(let r=0;r<6;r+=1){const a=Math.random()*(t-120),c=Math.random()*(t-90),l=40+Math.random()*90,d=30+Math.random()*70;n.fillStyle=Math.random()>.5?"rgba(226,206,172,0.55)":"rgba(188,160,120,0.45)",n.fillRect(a,c,l,d),n.strokeStyle="rgba(150,124,88,0.35)",n.lineWidth=1.5,n.strokeRect(a,c,l,d)}const o=Ya(e,[1,1]);return o.wrapS=o.wrapT=Xe,li.set(i,o),o}const JM={cinema:12823696,gem:13809039,pyramids:13349007,mosque:13217677,uni:13086094,dorm:13480077,ashrafco:13612440,villa:12560265,cafe:12888459,mall:12099713,rest:12822664,zoo:13020558,station:12953741,bday:14268049,tower:13086349,wed:13218192,flat:12493700,train:13809302,airport:12298643},jM={airport:13693439,ashrafco:16777215,bday:16777215,cafe:16777215,cinema:15204351,dorm:16777215,flat:14285311,gem:16777215,mall:12174002,mosque:16777215,rest:15728639,tower:16121855,train:16777215,uni:15925247,villa:15859711},$m=1,qc=.15,Bo=.22,Dc=.8/(1-qc-Bo),No=3.8,Zm=3.1,Km=3,Jm={cinema:"stone3",gem:"stone3",uni:"stone3",train:"stone3",tower:"stone3",ashrafco:"stone3",dorm:"apart70",flat:"apart70",station:"apart70",rest:"apart70",cafe:"plaster3",mosque:"plaster3",villa:"plaster3",bday:"plaster3",mall:"modern3",airport:"modern3",nile:"nileside"},QM={cinema:"roof_cairo",gem:"roof_cairo",mosque:"roof_cairo",uni:"roof_cairo",dorm:"roof_cairo",ashrafco:"roof_cairo",villa:"roof_cairo",cafe:"roof_cairo",rest:"roof_cairo",bday:"roof_cairo",tower:"roof_cairo",wed:"roof_cairo",flat:"roof_cairo",train:"roof_cairo",mall:"roof_modern",airport:"roof_modern",park:"roof_cairo",nile:"roof_cairo",party:"roof_cairo"},jm=.46,tS=.86,eS=new Ha;let Yc=0,pu;const nS=new Promise(i=>{pu=i});function Aa(i,t){Yc+=1;const e=eS.load(i,()=>{Yc-=1,t&&t(e),Yc===0&&pu()});return e.colorSpace=ve,e.anisotropy=4,e}const Kd=new Map;function ze(i,t={}){const e=i+JSON.stringify(t);return Kd.has(e)||Kd.set(e,new $t({color:i,roughness:.9,metalness:0,...t})),Kd.get(e)}function ce(i,t,e,n,s){return new g(new F(i,t,e),ze(n,s))}const Ui={sand:15390382,wall:14996402,ink:2825018,gold:14856799,cream:16774882,rose:14048384},Qm={cinema:{w:16,d:14,h:9,color:14267266,kind:"cinema"},gem:{w:26,d:20,h:14,color:15128248,kind:"museum"},pyramids:{w:38,d:28,h:0,color:Ui.sand,kind:"pyramids",open:!0},mosque:{w:16,d:16,h:9,color:15392708,kind:"mosque"},uni:{w:20,d:14,h:10,color:14732200,kind:"arches"},dorm:{w:14,d:12,h:18,color:14272166,kind:"tower"},ashrafco:{w:14,d:12,h:7,color:13220774,kind:"warehouse"},villa:{w:24,d:15,h:9.5,color:15786696,kind:"villa",slot:24,setback:12.5},cafe:{w:12,d:10,h:6,color:14264698,kind:"cafe"},park:{w:34,d:16,h:6.1,kind:"fair",band:1.6},mall:{w:18,d:14,h:12,color:15128252,kind:"mall"},nile:{w:34,d:16,h:6.1,kind:"nile",band:1.6},party:{w:26,d:16,h:7.5,kind:"party",band:1.6},rest:{w:14,d:12,h:7,color:14465172,kind:"generic"},zoo:{w:24,d:18,h:5,color:14075556,kind:"zoo",open:!0},station:{w:16,d:14,h:6,color:13616820,kind:"gas",open:!0},bday:{w:13,d:11,h:7,color:15257012,kind:"generic"},tower:{w:12,d:12,h:40,color:14734006,kind:"cairoTower"},wed:{w:20,d:16,h:5,color:15128248,kind:"garden",open:!0},flat:{w:13,d:11,h:14,color:14207148,kind:"tower"},train:{w:24,d:16,h:11,color:14865334,kind:"hall"},airport:{w:28,d:18,h:11,color:14602944,kind:"hall"}};function t1(i,t=6,e=1.5,n={}){const s=Q1(i,n);return new g(new Ee(t,e),new Qt({map:s,toneMapped:!1}))}function iS(i=5){const t=new qt,e=new g(new et(.16,.26,i,6),ze(10122576));e.position.y=i/2,t.add(e);const n=ze(6261317,{side:Ce});for(let s=0;s<6;s++){const o=new g(new Gn(.42,2.6,4),n);o.position.y=i-.2,o.rotation.z=Math.PI*.42,o.rotation.y=s/6*Math.PI*2,o.position.x=Math.cos(s/6*Math.PI*2)*.9,o.position.z=Math.sin(s/6*Math.PI*2)*.9,o.rotation.x=0,t.add(o)}return t}function sS(){const i=new qt,t=ze(3354682),e=new g(new et(.16,.22,.34,10),t);e.position.y=.17,i.add(e);const n=new g(new et(.05,.075,2.45,10),t);n.position.y=1.52,i.add(n);const s=new g(new et(.105,.105,.1,10),t);s.position.y=2.7,i.add(s);const o=new g(new et(.075,.105,.2,6),new $t({color:8011538,emissive:16751932,emissiveIntensity:1.15,roughness:.45,metalness:0})),r=new g(new Ei(1.5,18),new Qt({color:16757854,transparent:!0,opacity:.1,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.02,o.position.y=2.86,i.add(o);const a=new g(new Gn(.13,.12,6),t);a.position.y=3.01,i.add(a);const c=new g(new Wt(.035,8,6),t);return c.position.y=3.1,i.add(c),i.add(r),i}function oS(i){const t=[],e=[],n=(R,ft,it,at,ut)=>e.push({minX:R,maxX:ft,minZ:it,maxZ:at,ceilY:ut}),s=[],o=new Map,r=[],a=new g(new Ee(900,900),new $t({color:Ui.sand,map:KM(),roughness:1}));a.rotation.x=-Math.PI/2,a.name="ground",a.receiveShadow=!0,i.add(a);const c=(R,ft,it,at)=>{t.push({minX:R-it/2,maxX:R+it/2,minZ:ft-at/2,maxZ:ft+at/2})},l=5.2,d=3,h=2.4,u={w:14,d:12,h:8,color:Ui.wall,kind:"generic"},p=(R,ft)=>ft.slot||(ft.h>0&&R.facade?Math.min(ft.h,No)*Dc:ft.w),x=[],w=[],f=[];fo.forEach((R,ft)=>{const it=Qm[R.id]||u,at={pl:R,cf:it,w:p(R,it)};it.h>0?(ft%2===0?x:w).push(at):f.push(at)});const m=new Map,y=[];let v=0,b=0;function C(R,ft){let at=-(R.reduce((ut,Tt)=>ut+Tt.w,0)+h*Math.max(0,R.length-1))/2;v=Math.min(v,at);for(const ut of R){const Tt=at+ut.w/2,It=ft===0?-1:1;m.set(ut.pl.id,{x:Tt,z:It*(l+d+(ut.cf.setback||0)+ut.cf.d/2),facing:ft}),at+=ut.w+h,b=Math.max(b,at)}}C(x,Math.PI),C(w,0),f.forEach((R,ft)=>{const it=ft%2===0?1:-1;m.set(R.pl.id,{x:-70+ft*42,z:it*(l+d+R.cf.d/2+46),facing:it>0?Math.PI:0})});for(const R of fo){const ft=Qm[R.id]||u,it=m.get(R.id)||{x:R.x*$m,z:R.z*$m,facing:0},at=it.x,ut=it.z,Tt=it.facing,It=Math.cos(Tt),L=Math.sin(Tt),E=(tt,bt)=>({x:at+tt*It+bt*L,z:ut-tt*L+bt*It}),V=new qt;if(V.position.set(at,.12,ut),V.rotation.y=Tt,i.add(V),R.id==="villa"){ZM({group:V,addCollider:c,toWorld:E,addInterior:n}),y.push({x:at,side:Math.sign(ut)||1,gap:17.5}),y.push({x:at,side:-(Math.sign(ut)||1),gap:6.5});const tt=E(0,22.5);o.set(R.id,{place:R,center:{x:at,z:ut},entrance:{x:tt.x,z:tt.z},group:V});continue}const lt=ft.w+6,Mt=ft.d+6,ht=qm().clone();ht.needsUpdate=!0,ht.wrapS=ht.wrapT=Xe,ht.repeat.set(lt/2,Mt/4);const kt=new g(new F(lt,.12,Mt),new $t({color:13349778,map:ht,roughness:1}));kt.position.set(at,.06,ut),i.add(kt),s.push({minX:at-lt/2,maxX:at+lt/2,minZ:ut-Mt/2,maxZ:ut+Mt/2,h:.12});const Lt=new g(new F(lt+.4,.18,Mt+.4),ze(12889734));Lt.position.set(at,.09,ut),Lt.renderOrder=-1,i.add(Lt);const dt=ft.d,me=R.facade?Jm[R.id]:null,At=me?Zm*Km:0,gt=me?Math.max(1,Math.min(3,Math.round((ft.h-No)/At))):0,ct=me?No+gt*At+.5:ft.h;ct>0&&y.push({x:at,side:Math.sign(ut)||1});const Et=ct>0&&R.facade?Aa("/emy-world-3d/"+R.facade):null,St=me?Aa("/emy-world-3d/art/storeys/g_"+R.id+".webp"):null,Zt=R.facade?QM[R.id]:null,Bt=Zt?Aa("/emy-world-3d/art/storeys/"+Zt+".webp"):null,fe=No*(ft.band||1),Y=Et?Math.min(ct,fe):0,Rt=Y*Dc,K=ft.slot||(Et?Rt:ft.w);if(Et&&(Et.wrapS=Et.wrapT=Jn,Et.repeat.set(1,1-qc-Bo),Et.offset.set(0,Bo)),ct>0){if(Et){const tt=Zd().clone();tt.needsUpdate=!0,tt.wrapS=tt.wrapT=Xe,tt.repeat.set(Math.max(1,dt/9),Math.max(1,ct/9));const bt=JM[R.id]||15786178,Xt=[0,.16,.3,.09,.22][R.id.length%5],le=new ie(bt).lerp(new ie(8019778),Xt).getHex(),Jt=le,de=new $t({color:le,map:tt,roughness:.95}),sn=ze(10125148),Je=new g(new F(K,ct,dt),[de,de,sn,de,de,de]);Je.position.y=ct/2,Je.castShadow=!0,Je.receiveShadow=!0,V.add(Je);const Bn=new g(new Ee(Rt,Y),new Qt({map:Et,toneMapped:!1}));Bn.position.set(0,Y/2,dt/2+.01),V.add(Bn),[-1,1].forEach(Re=>{for(let Pe=.7;Pe<ct-.3;Pe+=1.3){const Fe=ce(.28,1.05,.3,14271131);Fe.position.set(Re*(K/2-.04),Pe,dt/2-.15),V.add(Fe)}});const Ge=ce(K+.2,.8,dt+.2,new ie(le).multiplyScalar(.82).getHex());Ge.position.y=.4,V.add(Ge),[-1,1].forEach(Re=>{const Pe=ce(.32,.3,dt+.34,Jt);Pe.position.set(Re*(K/2+.05),ct-.15,0),V.add(Pe)});const on=ct>12?5:4,Pn=Math.max(2,Math.round(dt/2.7)),Ri=14996142,ke=[7307116,9068354,6254458,10123854];if([-1,1].forEach(Re=>{for(let Ie=0;Ie<on;Ie++){const A=2.4+Ie*((ct-3.4)/Math.max(1,on-1));for(let O=0;O<Pn;O++){const Z=-dt/2+dt/(Pn+1)*(O+1),j=(Ie*3+O)%5,X=ce(.12,1.66,1.26,Ri);X.position.set(Re*(K/2+.06),A,Z),V.add(X);const _t=new $t({map:Ym(j===0?"shutters":j===1?"mashrabiya":"plain"),color:10132118,roughness:.45,metalness:.1}),Ft=new g(new F(.08,1.4,1),_t);Ft.position.set(Re*(K/2+.035),A,Z),V.add(Ft);const Yt=ce(.34,.12,1.42,14206108);if(Yt.position.set(Re*(K/2+.1),A-.9,Z),V.add(Yt),j===2||j===3){const Kt=ke[(Ie+O)%ke.length];[-1,1].forEach(ae=>{const ue=ce(.07,1.4,.44,Kt);ue.position.set(Re*(K/2+.1),A,Z+ae*.42),V.add(ue)})}if(j===4){const Kt=ce(.4,.42,.66,14078922);Kt.position.set(Re*(K/2+.26),A-.58,Z),V.add(Kt);const ae=ce(.03,.34,.58,9407620);ae.position.set(Re*(K/2+.47),A-.58,Z),V.add(ae)}}}const Pe=new g(new et(.07,.07,ct,6),ze(9274488));Pe.position.set(Re*(K/2+.1),ct/2,dt/2-.3),V.add(Pe);const Fe=ce(.02,2.2+ct%1.7,1.5,7034176,{transparent:!0,opacity:.1});Fe.position.set(Re*(K/2+.02),1.2,-dt/2+1.6),V.add(Fe)}),St){const Re=At*.8,Pe=Math.min(1,Rt/Re);for(let Fe=0;Fe<gt;Fe++){const Ie=Fe===0?St:St.clone();Ie.needsUpdate=!0,Ie.wrapS=Ie.wrapT=Jn;const A=Fe%2===1;Ie.repeat.set(A?-Pe:Pe,1),Ie.offset.set(A?(1+Pe)/2:(1-Pe)/2,0);const O=new g(new Ee(Rt,At),new Qt({map:Ie,toneMapped:!1}));O.position.set(0,Y+At*(Fe+.5),dt/2+.012+Fe*.002),V.add(O)}}if(!St&&ct>Y+1.4){const Re=Math.max(2,Math.round(K/2.2));for(let Pe=Y+1.5;Pe+1.2<ct;Pe+=3)for(let Fe=0;Fe<Re;Fe++){const Ie=-K/2+K/(Re+1)*(Fe+1),A=(Math.round(Pe)+Fe)%3===1?"shutters":"plain",O=Ym(A),Z=new $t({map:O,roughness:.55,metalness:.05}),j=new g(new F(1.15,1.55,.1),Z);j.position.set(Ie,Pe,dt/2+.05),V.add(j);const X=ce(1.35,.12,.3,15258798);X.position.set(Ie,Pe-.84,dt/2+.09),V.add(X)}}if(Bt){Bt.wrapS=Bt.wrapT=Jn;const Re=tS-jm;Bt.repeat.set(1,Re),Bt.offset.set(0,jm);const Pe=1.5/Re,Fe=Rt/Pe,Ie=new g(new Ee(Rt,Fe),new $t({map:Bt,color:jM[R.id]||16777215,roughness:1,metalness:0}));Ie.position.set(0,ct-.1+Fe/2,dt/2+.02),V.add(Ie)}const bn=ce(K-.24,.25,dt-.24,9137997);bn.position.y=ct+.45,V.add(bn);const Ne=ce(Rt+1.2,.3,1.6,14469540);Ne.position.set(0,.15,dt/2+.7),V.add(Ne);const Xn=ce(Rt+1.2,.06,1.65,9270096);Xn.position.set(0,.03,dt/2+.7),V.add(Xn)}else{const tt=Zd().clone();tt.needsUpdate=!0,tt.wrapS=tt.wrapT=Xe,tt.repeat.set(Math.max(1,K/9),Math.max(1,ct/9));const bt=new $t({color:ft.color,map:tt,roughness:.95}),Xt=new g(new F(K,ct,dt),bt);Xt.position.y=ct/2,Xt.castShadow=!0,Xt.receiveShadow=!0,V.add(Xt);const le=ce(K+.6,.5,dt+.6,15984328);le.position.y=ct+.2,V.add(le);const Jt=[...R.id].reduce((de,sn)=>de+sn.charCodeAt(0),7);WM(V,{w:K,h:ct,d:dt,kind:ft.kind,seed:Jt,mat:ze})}c(at,ut,K,dt)}if(ct===0&&R.facade){const tt=No,bt=5,Xt=No*Dc,le=Aa("/emy-world-3d/"+R.facade);le.wrapS=le.wrapT=Jn,le.repeat.set(.94,1-qc-Bo),le.offset.set(.03,Bo);const Jt=ut>0?Math.PI:0,de=new qt;de.position.set(at,.12,ut-Math.sign(ut)*(dt/2+3.2)),de.rotation.y=Jt,i.add(de);const sn=Zd().clone();sn.needsUpdate=!0,sn.wrapS=sn.wrapT=Xe,sn.repeat.set(Math.max(1,bt/9),Math.max(1,tt/9));const Je=new $t({color:15786178,map:sn,roughness:.95}),Bn=ze(10125148),Ge=new g(new F(Xt,tt,bt),[Je,Je,Bn,Je,Je,Je]);Ge.position.y=tt/2,Ge.castShadow=!0,Ge.receiveShadow=!0,de.add(Ge);const on=new g(new Ee(Xt*1.16,tt*1.16),new Qt({map:le,toneMapped:!1}));on.position.set(0,tt/2,bt/2+.01),de.add(on),[-1,1].forEach(Fe=>{for(let Ie=.7;Ie<tt-.3;Ie+=1.3){const A=ce(.26,1.05,.28,14271131);A.position.set(Fe*(Xt/2-.04),Ie,bt/2-.14),de.add(A)}});const Pn=ce(Xt+.1,.16,bt+.1,14271648);Pn.position.y=tt+.08,de.add(Pn);const Ri=ce(Xt+.06,.18,bt+.06,9137997);Ri.position.y=tt+.25,de.add(Ri);const ke=ce(Xt+.5,.16,1,14469540);ke.position.set(0,.08,bt/2+.5),de.add(ke);const bn=1.15,Ne=2.15,Xn=14205856,Re=ce(bn,Ne,.26,2365970);Re.position.set(0,Ne/2,bt/2+.02),de.add(Re),[-1,1].forEach(Fe=>{const Ie=ce(.14,Ne+.12,.34,Xn);Ie.position.set(Fe*(bn/2+.07),(Ne+.12)/2,bt/2+.05),de.add(Ie)});const Pe=ce(bn+.42,.2,.38,Xn);Pe.position.set(0,Ne+.22,bt/2+.05),de.add(Pe),c(de.position.x,de.position.z,Xt,bt)}if(!Et){const tt=Math.min(K*.2,2.6),bt=t1(R.name,tt,tt*.26);bt.position.set(0,ct>0?Math.min(ct*.62,ct-1.6):2.2,dt/2+.22),V.add(bt);const Xt=ce(tt+.3,tt*.26+.3,.12,Ui.ink);Xt.position.set(0,bt.position.y,dt/2+.06),V.add(Xt),ct===0&&[-1,1].forEach(le=>{const Jt=ce(.1,bt.position.y,.1,9071172);Jt.position.set(le*(tt/2-.08),bt.position.y/2,dt/2+.2),V.add(Jt)})}if(!Et||ft.kind==="villa")switch(ft.kind){case"cinema":{const tt=ce(K*.8,2.2,1.2,Ui.ink);tt.position.set(0,3.4,dt/2+.7),V.add(tt);const bt=t1(R.name,Math.min(K*.34,4.4),1.1,{bg:"#2B1B3A",fg:"#E2B25F",border:"#E2B25F"});bt.position.set(0,3.4,dt/2+1.32),V.add(bt);for(let le=0;le<4;le++){const Jt=ce(K*.16,.12,1.6,le%2?Ui.cream:Ui.rose);Jt.position.set(-K*.28+le*K*.19,2.1,dt/2+1),V.add(Jt)}const Xt=ce(3.4,2.4,.2,3811908);Xt.position.set(0,1.2,dt/2+.08),V.add(Xt);break}case"museum":{for(let tt=0;tt<4;tt++){const bt=ce(K*.9-tt*1.6,.3,1.4,15786950);bt.position.set(0,.15+tt*.3,dt/2+1.6-tt*1.2),V.add(bt)}for(let tt=0;tt<6;tt++){const bt=new g(new et(.45,.5,ct*.8,10),ze(15918794));bt.position.set(-K*.36+tt*(K*.72)/5,ct*.4,dt/2+.9),V.add(bt)}break}case"pyramids":{[[15,22],[11,16],[7,11]].forEach(([bt,Xt],le)=>{const Jt=new g(new Gn(bt,Xt,4),ze(14469020));Jt.rotation.y=Math.PI/4,Jt.position.set(-12+le*13,Xt/2,-4+le*3),V.add(Jt)});break}case"mosque":{const tt=new g(new Wt(4.4,16,10,0,Math.PI*2,0,Math.PI/2),ze(15326400));tt.position.set(0,ct,0),V.add(tt);const bt=new g(new Gn(.25,1.6,8),ze(Ui.gold));bt.position.set(0,ct+4.7,0),V.add(bt),[-1,1].forEach(Xt=>{const le=new g(new et(.55,.75,16,8),ze(15524036));le.position.set(Xt*(K/2+1.2),8,dt/2-1),V.add(le);const Jt=new g(new Gn(.8,1.8,8),ze(Ui.gold));Jt.position.set(Xt*(K/2+1.2),16.8,dt/2-1),V.add(Jt)});break}case"arches":{for(let tt=0;tt<5;tt++){const bt=ce(1,ct*.7,1,15918794);bt.position.set(-K*.36+tt*(K*.72)/4,ct*.35,dt/2+1),V.add(bt)}break}case"cairoTower":{const tt=new g(new et(2.2,3.2,40,12),ze(15129021));tt.position.y=20,V.add(tt);const bt=new g(new et(4.4,3.4,3.2,12),ze(15787208));bt.position.y=33,V.add(bt);const Xt=new g(new et(.6,1.2,8,8),ze(Ui.gold));Xt.position.y=39,V.add(Xt);break}case"warehouse":{for(let tt=0;tt<3;tt++){const bt=new g(new et(.55,.55,1.2,10),ze([14048384,7317718,16767370][tt]));bt.position.set(-3+tt*2.2,.6,dt/2+2.2),V.add(bt)}break}case"villa":{const tt=ft.setback||0,bt=dt/2+tt,Xt=14207400,le=15260864,Jt=1.15,de=ce(K-.8,.12,tt-.6,Xt);de.position.set(0,.06,dt/2+tt/2),V.add(de);const sn=ce(3.2,.14,tt-.4,le);sn.position.set(0,.08,dt/2+tt/2),V.add(sn);const Je=2.4,Bn=(K-2*Je)/2;[-1,1].forEach(ke=>{const bn=ce(Bn,Jt,.45,le);bn.position.set(ke*(Je+Bn/2),Jt/2,bt-.3),V.add(bn);const Ne=ce(Bn+.16,.14,.62,14470575);Ne.position.set(ke*(Je+Bn/2),Jt+.07,bt-.3),V.add(Ne);const Xn=E(ke*(Je+Bn/2),bt-.3);c(Xn.x,Xn.z,Bn,.5);const Re=ce(.9,2.7,.9,le);Re.position.set(ke*Je,1.35,bt-.3),V.add(Re);const Pe=ce(1.1,.16,1.1,14470575);Pe.position.set(ke*Je,2.76,bt-.3),V.add(Pe);const Fe=new g(new Wt(.22,10,8),ze(15128762));Fe.position.set(ke*Je,3,bt-.3),V.add(Fe);const Ie=E(ke*Je,bt-.3);c(Ie.x,Ie.z,1,1);const A=new qt;A.position.set(ke*Je,0,bt-.35),A.rotation.y=ke*1.15;for(let X=0;X<5;X++){const _t=ce(.05,2.1,.05,2828848);_t.position.set(ke*(.25+X*.32),1.1,0),A.add(_t)}[.25,2.05].forEach(X=>{const _t=ce(1.7,.06,.05,2828848);_t.position.set(ke*1.05,X,0),A.add(_t)}),V.add(A);const O=ce(.45,1.7,tt,le);O.position.set(ke*(K/2-.25),.85,dt/2+tt/2),V.add(O);const Z=ce(.6,.14,tt,14470575);Z.position.set(ke*(K/2-.25),1.75,dt/2+tt/2),V.add(Z);const j=E(ke*(K/2-.25),dt/2+tt/2);c(j.x,j.z,.55,tt)});const Ge=new qt;Ge.position.set(6.6,0,dt/2+tt*.55);const on=ce(6.2,.1,4,6271186,{roughness:.15,metalness:.15});on.position.y=.05,Ge.add(on),[[0,2.2,6.6,.4],[0,-2.2,6.6,.4],[3.3,0,.4,4.4],[-3.3,0,.4,4.4]].forEach(([ke,bn,Ne,Xn])=>{const Re=ce(Ne,.34,Xn,14997434);Re.position.set(ke,.17,bn),Ge.add(Re)}),V.add(Ge);const Pn=E(6.6,dt/2+tt*.55);c(Pn.x,Pn.z,6.8,4.6),[[-6.6,.45],[6.4,.85],[-7.6,.85]].forEach(([ke,bn])=>{const Ne=E(ke,dt/2+tt*bn);Ht(Ne.x,Ne.z,5)});const Ri=new g(new Wt(.18,10,8),ze(16769968,{emissive:16757575,emissiveIntensity:1.2}));Ri.position.set(2.6,2.9,dt/2+.3),V.add(Ri);break}case"cafe":{const tt=ce(K*.9,.2,2.4,Ui.rose);tt.position.set(0,3.2,dt/2+1.1),V.add(tt);for(let bt=0;bt<3;bt++){const Xt=new g(new et(.55,.55,.1,12),ze(16182488));Xt.position.set(-3.2+bt*3.2,.85,dt/2+2.6),V.add(Xt);const le=new g(new et(.08,.08,.85,6),ze(7034176));le.position.set(-3.2+bt*3.2,.42,dt/2+2.6),V.add(le)}break}case"fair":break;case"nile":break;case"stage":break;case"zoo":{const tt=ze(13482904);[[0,-9,24,.4],[0,9,24,.4],[-12,0,.4,18],[12,0,.4,18]].forEach(([bt,Xt,le,Jt])=>{const de=new g(new F(le||.4,1.2,Jt||.4),tt);de.position.set(bt,.6,Xt),V.add(de)});break}case"gas":{const tt=ce(12,.5,8,15918794);tt.position.set(0,4.6,0),V.add(tt),[-3,3].forEach(bt=>{const Xt=ce(.9,1.8,.6,14048384);Xt.position.set(bt,.9,0),V.add(Xt)});break}case"garden":{const tt=new g(new Fn(2.6,.25,6,16,Math.PI),ze(Ui.rose));tt.position.set(0,2.6,0),V.add(tt);for(let bt=0;bt<4;bt++){const Xt=ce(.8,.1,.8,16182488);Xt.position.set(-6+bt*4,.55,5),V.add(Xt)}break}case"hall":{const tt=new g(new et(6,6,K*.9,16,1,!0,0,Math.PI),ze(15260864,{side:Ce}));tt.rotation.z=Math.PI/2,tt.position.set(0,ct*.8,0),V.add(tt);break}}const ot=E(0,dt/2+2.5),wt={x:ot.x,z:ot.z};o.set(R.id,{place:R,center:{x:at,z:ut},entrance:wt,group:V})}const P=b-v+26+54*2,B=(v+b)/2,k=qm().clone();k.needsUpdate=!0,k.wrapS=k.wrapT=Xe,k.repeat.set(P/4,l*2/4);const _=new g(new F(P,.12,l*2),new $t({color:10129539,map:k,roughness:1}));_.position.set(B,0,0),_.receiveShadow=!0,i.add(_),s.push({minX:B-P/2,maxX:B+P/2,minZ:-l,maxZ:l,h:.06});const M=1.15;[-1,1].forEach(R=>{const ft=[];for(let ut=B-P/2;ut<B+P/2;ut+=M+.06){const Tt=new F(M,.2,.36);Tt.translate(ut+M/2,.1,R*(l+.18)),ft.push(Tt)}const it=ol(ft,!1),at=new g(it,ze(13616038));at.receiveShadow=!0,at.castShadow=!0,i.add(at)});const U=new Map;function D(R,ft,it,at){const ut=R.uuid+"|"+ft+"|"+it+"|"+at;let Tt=U.get(ut);return Tt||(Tt=R.clone(),Tt.needsUpdate=!0,Tt.wrapS=Xe,Tt.wrapT=Jn,Tt.repeat.set(ft,it),Tt.offset.set(0,at),U.set(ut,Tt)),Tt}const z=new Map;function q(R,ft){let it=z.get(R);it||(it={done:!1,subs:[],tex:null},z.set(R,it),Aa(R,at=>{it.tex=at,it.done=!0,it.subs.forEach(ut=>ut(at)),it.subs.length=0})),it.done?ft(it.tex):it.subs.push(ft)}const G=fo.filter(R=>R.facade&&Jm[R.id]);[1,-1].forEach(R=>{let ft=R>0?b+h:v-h;for(let it=0;it<15;it++){const at=8+it*7%6,ut=8+it*5%9+it%4*2,Tt=10+it*3%5;[-1,1].forEach(It=>{const L=ft+R*at/2,E=It*(l+d+Tt/2+it%3*1.4),V=new qt;V.position.set(L,.12,E),V.rotation.y=It>0?Math.PI:0,i.add(V);const lt=G[(it*5+(It>0?3:0)+(R>0?7:0))%G.length],Mt="/emy-world-3d/"+lt.facade,ht="/emy-world-3d/art/storeys/g_"+lt.id+".webp",kt=[16777215,16182492,15391942,16643302,15720909,15918290],Lt=kt[(it+(It>0?2:0)+(R>0?4:0))%kt.length],dt=Math.min(No,Math.max(2.6,ut-2.2)),me=Zm*Km,At=Math.max(1,Math.min(3,Math.round((ut-dt)/me))),gt=At*me,ct=dt+gt,Et=dt*Dc,St=ze(10125148),Zt=[{i:0,w:Tt},{i:1,w:Tt},{i:4,w:at},{i:5,w:at}],Bt=[St,St,St,St,St,St],fe=[St,St,St,St,St,St];Zt.forEach(K=>{Bt[K.i]=new Qt({color:Lt,toneMapped:!1}),fe[K.i]=new Qt({color:Lt,toneMapped:!1})});const Y=new g(new F(at,dt,Tt),Bt);if(Y.position.y=dt/2,V.add(Y),gt>.4){const K=new g(new F(at,gt,Tt),fe);K.position.y=dt+gt/2,V.add(K)}q(Mt,K=>{Zt.forEach(ot=>{const wt=Bt[ot.i];wt.map=D(K,Math.max(1,Math.round(ot.w/Et)),1-qc-Bo,Bo),wt.needsUpdate=!0})}),q(ht,K=>{Zt.forEach(ot=>{const wt=fe[ot.i];wt.map=D(K,Math.max(1,Math.round(ot.w/(me*.8))),At,0),wt.needsUpdate=!0})});const Rt=ce(at+.4,.42,Tt+.4,11047290);Rt.position.set(L,ct+.21,E),i.add(Rt),c(L,E,at,Tt)}),ft+=R*(at+h)}});const nt=9071172,$=7032625;function rt(R,ft,it=.62,at=0){const ut=new qt,Tt=ce(it,it,it,nt);Tt.position.y=it/2,ut.add(Tt),[-1,1].forEach(L=>{const E=ce(it*.08,it*.9,it*1.02,$);E.position.set(L*it*.32,it/2,0),ut.add(E)});const It=ce(it*1.02,it*.08,it*1.02,$);return It.position.y=it*.96,ut.add(It),ut.position.set(R,.12,ft),ut.rotation.y=at,i.add(ut),c(R,ft,it,it),ut}function mt(R,ft,it){const at=new qt,ut=ce(1.7,.09,.46,nt);ut.position.y=.45,at.add(ut);const Tt=ce(1.7,.42,.08,nt);return Tt.position.set(0,.72,-.19),at.add(Tt),[-.72,.72].forEach(It=>{const L=ce(.1,.45,.42,$);L.position.set(It,.22,0),at.add(L)}),at.position.set(R,.12,ft),at.rotation.y=it,i.add(at),c(R,ft,1.7,.6),at}function xt(R,ft,it){const at=new qt,ut=ce(2,.16,1.1,nt);ut.position.y=.78,at.add(ut),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([It,L])=>{const E=ce(.08,.34,.08,$);E.position.set(It*.92,.98,L*.48),at.add(E)}),[-.72,.72].forEach(It=>{const L=new g(new et(.42,.42,.1,14),ze(4863268));L.rotation.z=Math.PI/2,L.position.set(It,.42,.6),at.add(L)});const Tt=ce(.08,.08,1.5,$);return Tt.position.set(0,.62,-1.2),Tt.rotation.x=-.16,at.add(Tt),[[-.4,0],[.15,.1],[.6,-.05]].forEach(([It,L],E)=>{const V=new g(new Wt(.24,10,8),ze(E%2?13215864:14205850));V.scale.set(1,.8,.9),V.position.set(It,.98,L),at.add(V)}),at.position.set(R,.12,ft),at.rotation.y=it,i.add(at),c(R,ft,2,1.2),at}function Ht(R,ft,it=4.4){const at=new qt,ut=new g(new et(.13,.2,it*.55,8),ze(8018490));ut.position.y=it*.28,at.add(ut);const Tt=ze(6061890,{roughness:1});return[[0,.8,0,.78],[-.45,.72,.2,.58],[.45,.74,-.15,.62],[.1,.92,.1,.5]].forEach(([It,L,E,V])=>{const lt=new g(new Wt(1*V,10,8),Tt);lt.position.set(It,it*L,E),lt.scale.set(1.1,.9,1.1),at.add(lt)}),at.position.set(R,.12,ft),i.add(at),c(R,ft,.5,.5),at}const se=(R,ft,it=2.4)=>{let at=R;for(let ut=0;ut<12;ut++){const Tt=y.find(It=>It.side===ft&&Math.abs(It.x-at)<(It.gap||it));if(!Tt)break;at=Tt.x+(Tt.gap||it)}return at},st=14,vt=Math.ceil((B-P/2+6)/st)*st;for(let R=vt;R<B+P/2-6;R+=st)[-1,1].forEach(ft=>{const it=sS(),at=ft*(l+.75);it.position.set(se(R+(ft>0?0:st/2),ft),.12,at),i.add(it),c(it.position.x,at,.5,.5)});for(let R=vt-5;R<B+P/2-8;R+=27)[-1,1].forEach(ft=>{const it=iS(5.2),at=ft*(l+.9);it.position.set(se(R+(ft>0?9:0),ft),.12,at),i.add(it),c(it.position.x,at,.6,.6)});const Pt=l+1,Ut=[["crate",-34,1,.2],["cart",-27,-1,0],["bench",-21,-1,0],["tree",-19.6,1,4.6],["crate",-9,1,.6],["tree",3,-1,4.2],["bench",9,1,0],["crate",15,-1,.1],["cart",22,1,0],["tree",30,-1,4.8],["bench",37,-1,0],["crate",44,1,.4]];for(const[R,ft,it,at]of Ut){const ut=it*Pt,Tt=se(ft,it);R==="crate"?rt(Tt,ut,.6,at):R==="bench"?mt(Tt,ut,it>0?Math.PI:0):R==="cart"?xt(Tt,ut,it>0?Math.PI:0):Ht(Tt,ut,at)}const re=(R,ft)=>{let it=0;for(const at of s)R>at.minX&&R<at.maxX&&ft>at.minZ&&ft<at.maxZ&&(it=Math.max(it,at.h));return it};i.updateMatrixWorld(!0);const jt=new Map;i.traverse(R=>{if(!R.isMesh||!R.geometry||R.userData.dynamic)return;const ft=R.material;if(!ft||Array.isArray(ft)||ft.transparent||ft.uniforms||ft.map||!R.geometry.getAttribute("uv")||!R.geometry.getAttribute("normal"))return;jt.has(ft.uuid)||jt.set(ft.uuid,{mat:ft,geos:[],meshes:[]});const it=jt.get(ft.uuid),at=R.geometry.clone();at.applyMatrix4(R.matrixWorld),it.geos.push(at),it.meshes.push(R)});let Ct=0,Dt=0;jt.forEach(({mat:R,geos:ft,meshes:it})=>{if(ft.length<2){ft.forEach(Tt=>Tt.dispose());return}const at=ol(ft,!1);if(!at){ft.forEach(Tt=>Tt.dispose());return}ft.forEach(Tt=>Tt.dispose());const ut=new g(at,R);ut.castShadow=!0,ut.receiveShadow=!0,ut.name="merged-static",i.add(ut),it.forEach(Tt=>{Tt.parent&&Tt.parent.remove(Tt)}),Ct+=it.length,Dt+=it.length-1}),i.userData.mergeReport={mergedMeshes:Ct,savedCalls:Dt};const Gt=R=>r.forEach(ft=>ft(R));return Yc===0&&pu(),{colliders:t,walkables:s,places:o,interiors:e,heightAt:re,update:Gt,ready:nS}}const e1={skin:15779488,hair:7161134};function kn(i,t={}){return new $t({color:i,roughness:.85,metalness:0,...t})}function rS(i=1){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,128);let n=i*9301+49297;const s=()=>(n=(n*9301+49297)%233280)/233280;for(let r=0;r<22;r++){const a=s()*128,c=3+s()*8,l=.74+s()*.18,d=e.createLinearGradient(a-c,0,a+c,0);d.addColorStop(0,"rgba(255,255,255,0)"),d.addColorStop(.5,`rgba(${Math.round(255*l)},${Math.round(252*l)},${Math.round(248*l)},0.6)`),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.fillRect(a-c,0,c*2,128)}for(let r=0;r<2200;r++){const a=.04+s()*.07;e.fillStyle=s()>.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a*.85})`,e.fillRect(s()*128,s()*128,1,1)}const o=new Qe(t);return o.wrapS=o.wrapT=Xe,o.repeat.set(2.2,2.2),o.anisotropy=4,o}function Ts(i,t,e,n,s){const o=new qt;return o.name=t,o.position.set(e,n,s),i.add(o),o}function Dn(i,t,e,n=0,s=0,o=0){const r=new g(t,e);return r.position.set(s,n,o),i.add(r),r}function t2(i={}){const{height:t=1,skin:e=e1.skin,hair:n=e1.hair,top:s=15312814,lower:o=15312814,shoe:r=8014386,bag:a=null,girl:c=!0,hairLength:l=.13}=i,d=new qt,h=new qt;h.name="body",d.add(h);const u=kn(e,{roughness:.72}),p=kn(n,{roughness:.9}),x=rS(3),w=kn(s,{roughness:.92,map:x}),f=kn(o,{roughness:.92,map:x}),m=kn(r,{roughness:.6}),y=kn(new ie(s).multiplyScalar(.82).getHex(),{roughness:.9,map:x}),v=kn(new ie(o).multiplyScalar(.84).getHex(),{roughness:.9,map:x}),b=Ts(h,"hips",0,.62,0),C=Ts(b,"torso",0,0,0),I=new g(new et(.08,.076,.12,16),w);I.position.y=.06,C.add(I);const P=new g(new et(.104,.08,.19,16),w);P.position.y=.195,P.scale.set(1,1,.7),C.add(P);for(const gt of[1,-1]){const ct=new g(new Wt(.03,12,10),w);ct.position.set(.088*gt,.262,0),ct.scale.set(1.1,.75,.85),C.add(ct)}const B=new g(new et(.04,.055,.045,14),w);B.position.y=.286,C.add(B);const k=new g(new Fn(.041,.007,6,16),y);k.position.y=.306,k.rotation.x=Math.PI/2,C.add(k);const _=new g(new F(.012,.1,.008),y);_.position.set(0,.225,.07),C.add(_);const M=kn(3090982,{roughness:.4});for(let gt=0;gt<3;gt++){const ct=new g(new Wt(.0055,10,8),M);ct.position.set(0,.19+gt*.033,.075),ct.scale.set(1,1,.55),C.add(ct)}const U=new g(new et(.085,.082,.026,16),y);if(U.position.y=.004,C.add(U),c){const gt=new et(.084,.168,.27,40,6,!0),ct=gt.attributes.position;for(let Bt=0;Bt<ct.count;Bt++){const fe=ct.getX(Bt),Y=ct.getY(Bt),Rt=ct.getZ(Bt),K=Math.atan2(Rt,fe),ot=(.135-Y)/.27,wt=1+.045*Math.sin(K*11)*ot+.02*Math.sin(K*23)*ot;ct.setX(Bt,fe*wt),ct.setZ(Bt,Rt*wt),ct.setY(Bt,Y-.012*ot*ot)}gt.computeVertexNormals();const Et=new g(gt,f);Et.position.y=-.115,Et.material.side=Ce,b.add(Et);const St=new g(new et(.099,.096,.04,28),v);St.position.y=.014,b.add(St);const Zt=new g(new Fn(.169,.006,6,28),v);Zt.rotation.x=Math.PI/2,Zt.position.y=-.252,b.add(Zt)}else{const gt=new g(new et(.079,.098,.17,14),f);gt.position.y=-.072,b.add(gt)}const D=Ts(C,"neck",0,.3,0);Dn(D,new et(.026,.03,.055,10),u,.018);const z=Ts(D,"head",0,.055,0),q=.075,G=q*.9;Dn(z,new Wt(q,22,18),u,G).scale.set(.9,1.06,.94);const $=Math.PI/2,rt=1.5,mt=new g(new Wt(q*1.045,30,20,0,Math.PI*2,0,Math.PI*.3),p);mt.position.y=G+.001,mt.scale.set(.94,1.06,.97),z.add(mt);const xt=new g(new Wt(q*1.045,30,20,$+rt/2,Math.PI*2-rt,Math.PI*.26,Math.PI*.2),p);xt.position.y=G+.001,xt.scale.set(.94,1.06,.97),z.add(xt);const Ht=new g(new Wt(q*1.045,30,20,$+rt/2,Math.PI*2-rt,Math.PI*.4,Math.PI*.46),p);Ht.position.y=G,Ht.scale.set(.94,1.06,.97),z.add(Ht);const se=new g(new Wt(q*.86,26,16),p);se.position.set(0,G+.029,.02),se.scale.set(1.06,.4,1),se.rotation.x=-.22,z.add(se);for(const gt of[1,-1]){const ct=new g(new Wt(.016,8,6),u);ct.position.set(.07*gt,G-.004,-.004),ct.scale.set(.5,1,.8),z.add(ct)}if(c){const gt=Math.PI*(.72+l*2.2),ct=new g(new Wt(q*.99,30,24,$+rt/2,Math.PI*2-rt,0,gt),p);ct.position.set(0,G-.004,-.01),ct.scale.set(1,1.42,1.03),ct.material.side=Ce,z.add(ct)}const st=(gt,ct)=>{const Et=gt/.0675,St=(ct-G)/.0795;return .0705*Math.sqrt(Math.max(.02,1-Et*Et-St*St))},vt=kn(16183783,{roughness:.26}),Pt=kn(4861724,{roughness:.22}),Ut=kn(1707784,{roughness:.18}),re=kn(16776696,{roughness:.08}),jt=kn(2824720,{roughness:.5}),Ct=kn(new ie(e).multiplyScalar(.9).getHex(),{roughness:.6}),Dt=kn(new ie(e).multiplyScalar(.46).getHex(),{roughness:.65}),Gt=kn(new ie(e).multiplyScalar(.84).getHex(),{roughness:.8}),R=G+.009,ft=.027;for(const gt of[1,-1]){const ct=ft*gt,Et=st(ft,R)-.0075;Dn(z,new Wt(.0185,14,10),Gt,R+.001,ct,Et-.006).scale.set(1.05,.86,.5),Dn(z,new Wt(.0155,16,12),vt,R,ct,Et).scale.set(1,.86,.56),Dn(z,new Wt(.009,14,12),Pt,R-4e-4,ct,Et+.0145).scale.set(1,1,.35),Dn(z,new Wt(.005,12,10),Ut,R-4e-4,ct,Et+.017).scale.set(1,1,.3),Dn(z,new Wt(.0022,8,8),re,R+.004,ct-.003,Et+.0182).scale.set(1,1,.6);const Rt=Dn(z,new Wt(.0136,16,12,0,Math.PI*2,0,Math.PI*.46),u,R+.0016,ct,Et+.0012);Rt.scale.set(1.08,.92,.74),Rt.rotation.x=-.44,Dn(z,new Wt(.0135,12,10),Gt,R+.0135,ct,Et+.002).scale.set(1.15,.34,.42);const ot=Dn(z,new Fn(.0138,.0019,5,14,Math.PI*.95),jt,R+.0092,ct,Et+.0062);ot.rotation.z=Math.PI*.04;const wt=Dn(z,new Fn(.0114,.0024,5,12,Math.PI*.62),jt,R+.0182,ct,Et+.0015);wt.scale.set(1.25,1,.55),wt.rotation.z=Math.PI*.19}const it=st(0,G+.002);Dn(z,new Si(.0055,.02,3,8),u,G-.004,0,it-.001).scale.set(.9,1,.8),Dn(z,new Wt(.0066,14,12),u,G-.0155,0,it+.0025).scale.set(1.3,.52,.85),Dn(z,new Wt(.0072,10,8),Gt,G-.0225,0,it+.001).scale.set(1.15,.4,.6);const It=G-.0335,L=st(0,It)-.001;Dn(z,new Wt(.0105,14,12),Ct,It+.0022,0,L+.001).scale.set(1.36,.21,.28),Dn(z,new Wt(.0105,14,12),Ct,It-.0026,0,L+.0015).scale.set(1.24,.26,.3),Dn(z,new F(.03,.0034,.005),Dt,It,0,L+.0026);for(const gt of[1,-1])Dn(z,new Wt(.0037,8,8),Dt,It+.0016,.0148*gt,L+.0015).scale.set(1,.7,.6);function lt(gt){const ct=gt==="L"?1:-1,Et=Ts(C,`shoulder${gt}`,.086*ct,.252,0);Et.rotation.z=.13*ct;const St=new g(new Wt(.032,16,12),w);St.position.set(0,.004,0),St.scale.set(1.15,.95,1.05),Et.add(St);const Zt=new g(new Si(.028,.085,3,10),w);Zt.position.y=-.062,Et.add(Zt);const Bt=new g(new et(.0315,.0305,.028,14),y);Bt.position.y=-.114,Et.add(Bt);const fe=Ts(Et,`elbow${gt}`,0,-.126,0);fe.rotation.x=.16;const Y=new g(new Si(.0235,.105,3,10),u);Y.position.y=-.078,fe.add(Y);const Rt=new qt;Rt.name=`hand${gt}`,Rt.position.y=-.152;const K=new g(new Si(.0195,.03,3,10),u);K.position.y=-.014,K.scale.set(1.05,1,.66),Rt.add(K);for(let wt=0;wt<4;wt++){const tt=new g(new Si(.0062,.032,2,6),u);tt.position.set(-.0125+wt*.0086,-.05,.001),tt.rotation.z=(wt-1.5)*.06,tt.rotation.x=.1,Rt.add(tt)}const ot=new g(new Si(.0072,.024,2,6),u);return ot.position.set(.02,-.026,.007),ot.rotation.z=-.95,Rt.add(ot),fe.add(Rt),{shoulder:Et,elbow:fe}}lt("L"),lt("R");function Mt(gt){const ct=gt==="L"?1:-1,Et=Ts(b,`hip${gt}`,.046*ct,-.02,0),St=new g(new Si(.04,.2,3,9),c?u:f);if(St.position.y=-.12,Et.add(St),!c){const Rt=new g(new et(.038,.036,.02,12),v);Rt.position.y=-.255,Et.add(Rt)}const Zt=Ts(Et,`knee${gt}`,0,-.28,0),Bt=new g(new Si(.032,.2,3,9),u);Bt.position.y=-.11,Zt.add(Bt);const fe=Ts(Zt,`ankle${gt}`,0,-.28,0),Y=new g(new F(.07,.045,.125),m);return Y.position.set(0,-.014,.028),fe.add(Y),{hip:Et,knee:Zt,ankle:fe}}if(Mt("L"),Mt("R"),a){const gt=kn(a,{roughness:.7}),ct=new F(.036,.36,.018),Et=new g(ct,gt);Et.position.set(.046,.148,.061),Et.rotation.z=-.6,Et.rotation.x=.04,C.add(Et);const St=new g(ct,gt);St.position.set(.046,.148,-.061),St.rotation.z=.6,St.rotation.x=-.04,C.add(St);const Zt=new g(new F(.036,.022,.15),gt);Zt.position.set(-.057,.297,0),Zt.rotation.z=.06,C.add(Zt);const Bt=new g(new F(.15,.13,.07),gt);Bt.position.set(.155,-.055,-.015),Bt.rotation.z=-.08,b.add(Bt);const fe=new g(new F(.155,.045,.075),gt);fe.position.set(.155,.008,-.015),fe.rotation.z=-.08,b.add(fe)}const ht=new g(new Ei(.34,18),new Qt({color:2825018,transparent:!0,opacity:.22,depthWrite:!1}));ht.rotation.x=-Math.PI/2,ht.position.y=.015,d.add(ht),d.scale.setScalar(t);const kt=new BM(h),Lt=aS(),dt={idle:kt.clipAction(Lt.idle),walk:kt.clipAction(Lt.walk),run:kt.clipAction(Lt.run)};dt.idle.play();let me="idle";function At(gt,ct=.18){if(me===gt)return;const Et=dt[gt];if(!Et)return;const St=dt[me];Et.reset(),Et.setEffectiveWeight(1),Et.play(),St&&St.crossFadeTo(Et,ct,!1),me=gt}return{root:d,mixer:kt,actions:dt,play:At,get current(){return me},shadow:ht}}function Oe(i,t,e,n){const s=[];return n.forEach(o=>s.push(o)),new ka(`${i}.${t}`,e,s)}function aS(){const i=[0,.25,.5,.75,1],t=[0,.125,.25,.375,.5,.625,.75,.875,1],e=y=>y.slice(4,8).concat(y.slice(0,5)),n=[.6,.44,.18,-.16,-.44,-.2,.08,.42,.6],s=e(n),o=[.1,.16,.12,.26,.52,.95,.72,.22,.1],r=e(o),a=[-.16,.02,.06,.2,.38,-.1,-.22,-.16,-.16],c=e(a),l=[-.34,-.2,-.02,.18,.34,.2,.02,-.18,-.34],d=e(l),h=[-.3,-.24,-.2,-.26,-.34,-.4,-.42,-.36,-.3],u=e(h),p=[.598,.614,.606,.594,.598,.614,.606,.594,.598],x=[.03,.012,0,-.012,-.03,-.012,0,.012,.03],w=new Na("walk",.95,[Oe("hipL","rotation[x]",t,n),Oe("hipR","rotation[x]",t,s),Oe("kneeL","rotation[x]",t,o),Oe("kneeR","rotation[x]",t,r),Oe("ankleL","rotation[x]",t,a),Oe("ankleR","rotation[x]",t,c),Oe("shoulderL","rotation[x]",t,l),Oe("shoulderR","rotation[x]",t,d),Oe("elbowL","rotation[x]",t,h),Oe("elbowR","rotation[x]",t,u),Oe("hips","position[y]",t,p),Oe("hips","rotation[z]",t,x),Oe("torso","rotation[y]",t,[.07,.035,0,-.035,-.07,-.035,0,.035,.07]),Oe("torso","rotation[x]",t,[.03,.03,.03,.03,.03,.03,.03,.03,.03]),Oe("head","rotation[y]",t,[-.04,-.02,0,.02,.04,.02,0,-.02,-.04])]),f=new Na("run",.62,[Oe("hipL","rotation[x]",i,[.85,0,-.85,0,.85]),Oe("hipR","rotation[x]",i,[-.85,0,.85,0,-.85]),Oe("kneeL","rotation[x]",i,[.2,.15,.7,1.5,.2]),Oe("kneeR","rotation[x]",i,[.7,1.5,.2,.15,.7]),Oe("shoulderL","rotation[x]",i,[-.8,0,.8,0,-.8]),Oe("shoulderR","rotation[x]",i,[.8,0,-.8,0,.8]),Oe("elbowL","rotation[x]",i,[-1.2,-1,-1.2,-1.4,-1.2]),Oe("elbowR","rotation[x]",i,[-1.2,-1.4,-1.2,-1,-1.2]),Oe("hips","position[y]",i,[.6,.65,.6,.65,.6]),Oe("torso","rotation[x]",i,[.16,.16,.16,.16,.16]),Oe("torso","rotation[z]",i,[.07,0,-.07,0,.07]),Oe("head","rotation[x]",i,[-.1,-.1,-.1,-.1,-.1])]),m=new Na("idle",3.6,[Oe("torso","rotation[x]",[0,1.8,3.6],[.02,.05,.02]),Oe("head","rotation[y]",[0,1.2,2.4,3.6],[.05,-.08,.06,.05]),Oe("shoulderL","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),Oe("shoulderR","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),Oe("hips","position[y]",[0,1.8,3.6],[.6,.606,.6])]);return{walk:w,run:f,idle:m}}function gs(i,{D:t,doorW:e,H:n,floorColor:s=10259056}){const o=t/2,r=3.2,a=e+2.2,c=Math.min(n,6),l=new $t({color:11969670,roughness:.95}),d=new $t({color:9075296,roughness:.95});[-1,1].forEach(P=>{const B=new g(new F(.34,c,.42),d);B.position.set(P*(e/2+.17),c/2,o),i.add(B)});const h=new g(new F(e+.68,.34,.42),d);h.position.set(0,c-.17,o),i.add(h);const u=new $t({color:13812644,roughness:.9});[-1,1].forEach(P=>{const B=new g(new F(.26,c+.3,.16),u);B.position.set(P*(e/2+.55),(c+.3)/2,o+.26),i.add(B)});const p=new g(new F(e+1.36,.3,.16),u);p.position.set(0,c+.15,o+.26),i.add(p);const x=new g(new F(a,.2,r+.4),new $t({color:s,roughness:1}));x.position.set(0,-.1,o+r/2),i.add(x);const w=new g(new F(e+.3,.06,.24),d);w.position.set(0,.03,o+.1),i.add(w),[-1,1].forEach(P=>{const B=new g(new F(.3,c,r),l);B.position.set(P*(a/2),c/2,o+r/2),i.add(B)});const f=new g(new F(a,c,.3),l);f.position.set(0,c/2,o+r),i.add(f);const m=new g(new F(a,.25,r),d);m.position.set(0,c,o+r/2),i.add(m);const y=Math.min(a-1.2,3),v=new g(new Ee(y,2.4),new Qt({color:16773327}));v.position.set(0,c*.5,o+r-.13),i.add(v);const b=new g(new F(.07,2.4,.05),d);b.position.set(0,c*.5,o+r-.12),i.add(b);const C=new g(new F(y+.3,.12,.24),d);C.position.set(0,c*.5-1.26,o+r-.2),i.add(C);const I=new Te(16768168,1.2,11,1.6);I.position.set(0,c*.7,o+r*.55),i.add(I)}const si=18,xn=17,vn=6;function Se(i,t={}){return new $t({color:i,roughness:.9,metalness:.02,...t})}let js=null;function cS(){if(js)return js;const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#9c8a70",t.fillRect(0,0,512,512);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*64,o=n*128+s-64,r=e*128,a=168+(e*5+n*11)%4*10;t.fillStyle=`rgb(${a},${a-16},${a-46})`,t.fillRect(o+3,r+3,122,122),t.fillStyle="rgba(120,100,74,0.35)",t.fillRect(o,r,128,3),t.fillRect(o,r,3,128)}return js=new Qe(i),js.colorSpace=ve,js.wrapS=js.wrapT=Xe,js.repeat.set(3,3),js}function Uc(i,t,e){const n=new qt;n.position.set(i,0,t);const s=new g(new F(1.1,1,1.1),Se(14998472));s.position.y=.5,n.add(s);const o=new g(new F(1.2,.06,1.2),Se(13352870));o.position.y=1.03,n.add(o);const r=new g(new F(1.04,1,1.04),new $t({color:14675698,transparent:!0,opacity:.16,roughness:.1,metalness:.1,depthWrite:!1}));r.position.y=1.56,n.add(r);const a=new g(new F(1.08,.05,1.08),Se(9075298));if(a.position.y=2.07,n.add(a),e){const c=new g(new F(.62,.02,.62),Se(3880236));c.position.y=1.07,n.add(c),e.position.y=1.09,e.scale.setScalar(1.9),n.add(e)}return n}function lS(){const i=new qt,t=new g(new et(.14,.1,.34,12),Se(11822394));t.position.y=.17,i.add(t);const e=new g(new et(.07,.12,.12,12),Se(11033138));return e.position.y=.38,i.add(e),i}function dS(){const i=new qt,t=new g(new et(.11,.15,.36,8),Se(3095108));t.position.y=.18,i.add(t);const e=new g(new Wt(.1,10,8),Se(3819088));return e.position.y=.42,i.add(e),i}function hS(){const i=new qt,t=new g(new Wt(.16,12,10),Se(3112298));return t.scale.set(1,.6,1.3),t.position.y=.12,i.add(t),i}function uS(){const i=new qt,t=new g(new et(.2,.12,.14,14),Se(9071162));return t.position.y=.08,i.add(t),i}function n1(i,t,e,n){const s=new qt;s.position.set(i,0,t),s.rotation.y=n||0;const o=new g(new F(.9,1.1,.9),Se(14208438));o.position.y=.55,s.add(o);const r=new g(new et(.22,.3,1.1,10),Se(e));r.position.y=1.65,s.add(r);const a=new g(new Wt(.2,12,10),Se(e));return a.position.y=2.32,s.add(a),s}function fS(i){const t=new Ki;t.background=new ie(2760984),t.fog=new Ai(2760984,34,70);const e={minX:-si/2+.6,maxX:si/2-.6,minZ:-xn/2+.6,maxZ:xn/2-.6},n=new g(new F(si,.2,xn),new $t({map:cS(),roughness:.95}));n.position.y=-.1,t.add(n);const s=new g(new F(si,.24,xn),Se(7035464));s.position.y=vn,t.add(s);for(let Ct=-2;Ct<=2;Ct++){const Dt=new g(new F(si,.34,.4),Se(6048828));Dt.position.set(0,vn-.2,Ct*3.4),t.add(Dt)}for(let Ct=-2;Ct<=2;Ct++){const Dt=new g(new F(.4,.3,xn),Se(6048828));Dt.position.set(Ct*3.6,vn-.22,0),t.add(Dt)}const o=Se(12364428),r=Se(9402974),a=(Ct,Dt,Gt,R,ft,it)=>{const at=new g(new F(Ct,Dt,Gt),o);return at.position.set(R,ft,it),t.add(at),at};a(si,vn,.3,0,vn/2,-xn/2),a(.3,vn,xn,-si/2,vn/2,0),a(.3,vn,xn,si/2,vn/2,0);const c=3;[[-10.5/2,0],[(si/2+c/2)/2,0]].forEach(([Ct])=>{a(si/2-c/2,vn,.3,Ct,vn/2,xn/2)});const l=new g(new F(c,vn-2.9,.3),o);l.position.set(0,vn-(vn-2.9)/2,xn/2),t.add(l),gs(t,{D:xn,doorW:3,H:vn}),[[-si/2+.2,0],[si/2-.2,0]].forEach(([Ct])=>{const Dt=new g(new F(.12,.5,xn),r);Dt.position.set(Ct,.25,0),t.add(Dt)});const d=new g(new F(si,.5,.12),r);d.position.set(0,.25,-xn/2+.2),t.add(d);const h=new g(new F(si/2-c/2,.5,.12),r);h.position.set(-10.5/2,.25,xn/2-.2),t.add(h);const u=h.clone();u.position.x=(si/2+c/2)/2,t.add(u);const p=3.4,x=p*(1200/960),w=.85+x/2;if(i.interior){const Ct=new Ha().load("/emy-world-3d/"+i.interior);Ct.colorSpace=ve;const Dt=new g(new Ee(p,x),new Qt({map:Ct,toneMapped:!1}));Dt.position.set(0,w,-xn/2+.19),t.add(Dt);const Gt=Se(3811868,{roughness:.6});[[0,x/2+.09,p+.36,.18],[0,-x/2-.09,p+.36,.18]].forEach(([ft,it,at,ut])=>{const Tt=new g(new F(at,ut,.14),Gt);Tt.position.set(ft,w+it,-xn/2+.22),t.add(Tt)}),[[-p/2-.09,0],[p/2+.09,0]].forEach(([ft])=>{const it=new g(new F(.18,x+.36,.14),Gt);it.position.set(ft,w,-xn/2+.22),t.add(it)});const R=new g(new F(.7,.34,.05),Se(2761504));R.position.set(p/2+.9,1.9,-xn/2+.18),t.add(R)}t.add(Uc(-6.4,-4.6,lS())),t.add(Uc(-6.4,-1.2,dS())),t.add(Uc(6.4,-4.6,hS())),t.add(Uc(6.4,-1.2,uS())),t.add(n1(-5.2,3.4,4871520,.5)),t.add(n1(5.2,3.4,5917244,-.5));const f=new qt;f.position.set(0,0,1.6);const m=Se(7166526),y=Se(9270344),v=Se(13214812,{metalness:.45,roughness:.45}),b=new g(new F(1.4,.35,3),m);b.position.y=.18,f.add(b);const C=new g(new F(1.15,.85,2.7),y);C.position.y=.78,f.add(C);const I=new g(new F(1.24,.12,2.8),m);I.position.y=1.27,f.add(I);const P=new g(new F(1.06,.14,2.5),y);P.position.y=1.39,f.add(P),[[-.52,-1.3],[.52,-1.3],[-.52,1.3],[.52,1.3]].forEach(([Ct,Dt])=>{const Gt=new g(new F(.1,.9,.1),v);Gt.position.set(Ct,.8,Dt),f.add(Gt)}),[.42,1.08].forEach(Ct=>{const Dt=new g(new F(1.19,.05,2.74),v);Dt.position.set(0,Ct,0),f.add(Dt)});const B=new g(new F(.86,.62,.06),v);B.position.set(0,1.1,-1.36),f.add(B),[-1,1].forEach(Ct=>{const Dt=new g(new F(.07,.03,.03),Se(1776152));Dt.position.set(Ct*.08,1.16,-1.41),f.add(Dt);const Gt=new g(new F(.09,.02,.03),Se(2375790));Gt.position.set(Ct*.08,1.2,-1.41),f.add(Gt)});const k=new g(new F(.045,.1,.04),m);k.position.set(0,1.1,-1.41),f.add(k),t.add(f);const _=new qt;_.position.set(0,0,-5.8);const M=new g(new et(.55,.65,1.1,12),Se(14208438));M.position.y=.55,_.add(M),_.scale.setScalar(1.4);const U=Se(14263610,{metalness:.75,roughness:.3,emissive:4862472,emissiveIntensity:.4}),D=Se(11041826,{metalness:.7,roughness:.4}),z=Se(2375790,{metalness:.25,roughness:.65}),q=new g(new et(.06,.08,.34,8),D);q.position.set(0,1.24,0),_.add(q);const G=new g(new F(.46,.54,.1),U);G.position.set(0,1.62,0),_.add(G);const nt=new g(new F(.54,.26,.16),z);nt.position.set(0,1.94,-.02),_.add(nt);for(let Ct=0;Ct<4;Ct++){const Dt=new g(new F(.055,.26,.02),D);Dt.position.set(-.19+Ct*.125,1.94,.07),_.add(Dt)}[-1,1].forEach(Ct=>{const Dt=new g(new F(.11,.06,.04),Se(1776152));Dt.position.set(Ct*.1,1.69,.06),_.add(Dt);const Gt=new g(new F(.13,.03,.04),z);Gt.position.set(Ct*.1,1.75,.06),_.add(Gt)});const $=new g(new F(.07,.14,.07),D);$.position.set(0,1.6,.07),_.add($);const rt=new g(new F(.13,.03,.04),Se(7031326));rt.position.set(0,1.49,.06),_.add(rt);const mt=new g(new F(.1,.16,.07),z);mt.position.set(0,1.38,.05),_.add(mt),t.add(_);const xt=Se(3813416,{metalness:.5,roughness:.5}),Ht=Se(8003368);for(let Ct=0;Ct<5;Ct++){const Dt=new g(new et(.05,.06,.95,8),xt);Dt.position.set(-3.2+Ct*1.6,.47,-4.3),t.add(Dt);const Gt=new g(new Wt(.08,8,6),Se(13214812,{metalness:.6,roughness:.4}));if(Gt.position.set(-3.2+Ct*1.6,.98,-4.3),t.add(Gt),Ct<4){const R=new g(new et(.03,.03,1.6,6),Ht);R.rotation.z=Math.PI/2,R.position.set(-3.2+Ct*1.6+.8,.86,-4.3),t.add(R)}}[-1,1].forEach(Ct=>{const Dt=new qt;Dt.position.set(Ct*7.4,0,5.6);const Gt=new g(new F(.6,.14,2.4),Se(7031344));Gt.position.y=.46,Dt.add(Gt),[-.9,.9].forEach(R=>{const ft=new g(new F(.5,.44,.16),Se(4862752));ft.position.set(0,.22,R),Dt.add(ft)}),t.add(Dt)});const se=new Ji(16771532,6969930,1.15);t.add(se),[-5.2,0,5.2].forEach(Ct=>{const Dt=new Te(16769720,26,20,2);Dt.position.set(0,vn-.9,Ct),t.add(Dt);const Gt=new g(new et(.42,.3,.16,12),Se(3813416));Gt.position.set(0,vn-.62,Ct),t.add(Gt);const R=new g(new Wt(.16,10,8),Se(16773328,{emissive:16767392,emissiveIntensity:1.8}));R.position.set(0,vn-.78,Ct),t.add(R)});const st=new Vh(16770752,40,12,.62,.7,1.6);st.position.set(0,vn-.7,-4.6),st.target.position.set(0,w,-xn/2),t.add(st),t.add(st.target);const vt=new Vh(16768160,34,10,.5,.75,1.6);vt.position.set(0,vn-.8,-3.6),vt.target.position.set(0,1.5,-5.8),t.add(vt),t.add(vt.target);const Pt=new qt;Pt.position.set(0,0,-4);const Ut=new g(new Fn(1,.07,8,26),Se(16767370,{emissive:16767370,emissiveIntensity:.5}));Ut.rotation.x=-Math.PI/2,Ut.position.y=.05,Pt.add(Ut),t.add(Pt);let re=0;const jt=Ct=>{re+=Ct,Ut.scale.setScalar(1+Math.sin(re*3)*.04),_.rotation.y=Math.sin(re*.6)*.18};return{scene:t,bounds:e,camDist:8.5,hotspot:{x:0,z:-4,r:2.4},door:{x:0,z:xn/2-1.2,r:1.6},update:jt}}const Hi=18,un=22,Zn=8.4;function As(i,t={}){return new $t({color:i,roughness:.92,metalness:.02,...t})}let Qs=null;function pS(){if(Qs)return Qs;const i=document.createElement("canvas");i.width=256,i.height=384;const t=i.getContext("2d");t.fillStyle="#5e1b24",t.fillRect(0,0,256,384),t.strokeStyle="#c9a45c",t.lineWidth=4,t.strokeRect(8,8,240,368);for(let e=0;e<5;e++)for(let n=0;n<2;n++){const s=22+n*110,o=20+e*72;t.strokeStyle="rgba(226,206,158,0.85)",t.lineWidth=3,t.beginPath(),t.moveTo(s,o+60),t.lineTo(s,o+18),t.quadraticCurveTo(s+44,o-14,s+88,o+18),t.lineTo(s+88,o+60),t.stroke(),t.fillStyle="rgba(160,44,58,0.55)",t.fillRect(s+4,o+20,80,38)}return Qs=new Qe(i),Qs.colorSpace=ve,Qs.wrapS=Qs.wrapT=Xe,Qs.repeat.set(2,3),Qs}function mS(i){const t=new Ki;t.background=new ie(2759958),t.fog=new Ai(2759958,30,60),t.add(new vo(16773336,.85));const e=new Ji(16771528,6965812,.7);t.add(e);const n=new Yo(16769712,.55);n.position.set(4,9,6),t.add(n);const s=As(13351060),o=As(10259050),r=As(5913126),a=As(13214812,{metalness:.5,roughness:.45}),c=new g(new F(Hi,.2,un),o);c.position.y=-.1,t.add(c);const l=new g(new Ee(Hi-4.6,un-4),new $t({map:pS(),roughness:1}));l.rotation.x=-Math.PI/2,l.position.y=.02,t.add(l);const d=(q,G,nt,$,rt,mt)=>{const xt=new g(new F($,rt,mt),s);return xt.position.set(q,G,nt),t.add(xt),xt};d(0,Zn/2,-un/2,Hi,Zn,.4),d(-Hi/2,Zn/2,0,.4,Zn,un),d(Hi/2,Zn/2,0,.4,Zn,un);const h=3.4;[-1,1].forEach(q=>{d(q*(Hi/2+h/2)/2,Zn/2,un/2,Hi/2-h/2,Zn,.4)}),d(0,Zn-.5,un/2,h,1,.4),gs(t,{D:un,doorW:h,H:Zn});const u=new g(new F(Hi,.3,un),As(9271900));u.position.y=Zn,t.add(u);for(let q=-4;q<=4;q++){const G=new g(new F(Hi-.6,.34,.5),r);G.position.set(0,Zn-.3,q*2.4),t.add(G)}const p=[-7.6,-3.2,1.2,5.6],x=4.6;[-1,1].forEach(q=>{const G=q*6.4;p.forEach(nt=>{const $=new g(new F(.8,x,.8),s);$.position.set(G,x/2,nt),t.add($);const rt=new g(new F(1.05,.22,1.05),o);rt.position.set(G,x+.11,nt),t.add(rt)});for(let nt=0;nt<p.length-1;nt++){const $=(p[nt+1]-p[nt])/2-.4,rt=new g(new Fn($,.22,8,14,Math.PI),s);rt.position.set(G,x+.22,(p[nt]+p[nt+1])/2),rt.rotation.y=Math.PI/2,t.add(rt);const mt=new g(new F(.36,.5,$*2+.8),s);mt.position.set(G,x+$+.4,(p[nt]+p[nt+1])/2),t.add(mt)}});const w=new g(new F(2.2,3.6,.5),As(3099196));w.position.set(0,1.8,-un/2+.3),t.add(w);const f=new g(new Ei(1.1,22,0,Math.PI),As(3099196));f.position.set(0,3.6,-un/2+.52),t.add(f);const m=new g(new F(2.4,.18,.7),o);m.position.set(0,.09,-un/2+.85),t.add(m);const y=new g(new F(.24,3.6,.3),a);y.position.set(-1.2,1.8,-un/2+.5),t.add(y);const v=y.clone();v.position.x=1.2,t.add(v);const b=new g(new Fn(1.2,.13,8,16,Math.PI),a);b.position.set(0,3.6,-un/2+.5),t.add(b);for(let q=0;q<3;q++){const G=new g(new F(1.9,.26,.7),r);G.position.set(3.1,.13+q*.26,-un/2+1.2+q*.7),t.add(G)}const C=new g(new F(1.9,1.5,1.4),r);C.position.set(3.1,.78+.75,-un/2+3.4),t.add(C);const I=new $t({color:16767392,emissive:16759134,emissiveIntensity:1.1,roughness:.6}),P=[];[-6,0,6].forEach(q=>{const G=new g(new et(.03,.03,2.2,6),As(3025444));G.position.set(0,Zn-1.1,q),t.add(G);const nt=new g(new Wt(.3,12,10),I);nt.position.set(0,Zn-2.5,q),nt.scale.set(1,1.25,1),t.add(nt);const $=new g(new et(.16,.22,.18,8),As(9071162,{metalness:.6,roughness:.4}));$.position.set(0,Zn-2.18,q),t.add($),P.push(nt)});const B=new Te(16761466,1.6,30,1.5);B.position.set(0,Zn-2.6,0),t.add(B);const k=new Te(16766880,1.1,22,1.6);k.position.set(0,3.2,-un/2+2.2),t.add(k);const _=new qt;_.position.set(0,0,-un/2+4.2);const M=new g(new ps(1.5,1.85,28),new Qt({color:16767370,transparent:!0,opacity:.55,side:Ce}));M.rotation.x=-Math.PI/2,M.position.y=.06,_.add(M),t.add(_);const U={minX:-Hi/2+.7,maxX:Hi/2-.7,minZ:-un/2+.7,maxZ:un/2-.7};let D=0;const z=q=>{D+=q,M.scale.setScalar(1+Math.sin(D*2.4)*.05),P.forEach((G,nt)=>{G.material.emissiveIntensity=1+Math.sin(D*1.7+nt)*.12})};return{scene:t,bounds:U,camDist:10,hotspot:{x:0,z:-un/2+4.2,r:2.4},door:{x:0,z:un/2-1.4,r:1.8},update:z}}const di=15,hi=28,ui=10;function Li(i,t={}){return new $t({color:i,roughness:.95,metalness:.02,...t})}let to=null;function gS(){if(to)return to;const i=document.createElement("canvas");i.width=512,i.height=512;const t=i.getContext("2d");t.fillStyle="#c9b48c",t.fillRect(0,0,512,512);const e=8,n=512/e;for(let s=0;s<e;s++){const o=s%2*64;for(let r=-1;r<5;r++){const a=r*128+o,c=196+(s*7+r*13)%4*12;t.fillStyle=`rgb(${c},${c-22},${c-62})`,t.fillRect(a+3,s*n+3,122,n-6),t.fillStyle="rgba(255,246,220,0.10)",t.fillRect(a+3,s*n+3,122,5)}t.fillStyle="rgba(120,98,66,0.35)",t.fillRect(0,s*n,512,3)}return to=new Qe(i),to.colorSpace=ve,to.wrapS=to.wrapT=Xe,to.repeat.set(3,2),to}function _S(i){const t=new Ki;t.background=new ie(1905934),t.fog=new Ai(1905934,34,62),t.add(new vo(16769976,.8));const e=new Ji(16769200,4863520,.45);t.add(e);const n=new $t({map:gS(),roughness:.95}),s=Li(11770478),o=Li(9271376),r=Li(4866104),a=new g(new F(di,.2,hi),s);a.position.y=-.1,t.add(a);for(let _=0;_<7;_++){const M=new g(new F(di,.02,.06),o);M.position.set(0,.01,-hi/2+2+_*4),t.add(M)}const c=(_,M,U,D,z,q)=>{const G=new g(new F(D,z,q),n);G.position.set(_,M,U),t.add(G)};c(0,ui/2,-hi/2,di,ui,.6),c(-di/2,ui/2,0,.6,ui,hi),c(di/2,ui/2,0,.6,ui,hi);const l=3.2;[-1,1].forEach(_=>{c(_*(di/2+l/2)/2,ui/2,hi/2,di/2-l/2,ui,.6)}),c(0,ui-.6,hi/2,l,1.2,.6);for(let _=0;_<4;_++){const M=_*.5;[-1,1].forEach(U=>{const D=new g(new F(.7,.5,hi-.6),s);D.position.set(U*(di/2-.35-M),ui-.25-_*.5,0),t.add(D);const z=new g(new F(.12,.1,hi-.6),o);z.position.set(U*(di/2-.7-M),ui-.5-_*.5,0),t.add(z)})}const d=new g(new F(di-4.4,.4,hi-.6),Li(14271642,{emissive:4864548,emissiveIntensity:.35}));d.position.set(0,ui-2.2,0),t.add(d);const h=new Te(16767400,1.1,28,1.4);h.position.set(0,ui-4.6,2),t.add(h);const u=new g(new Ei(2,26),new Qt({color:16771520,transparent:!0,opacity:.22,depthWrite:!1}));u.rotation.x=-Math.PI/2,u.position.set(0,.02,-2.5),t.add(u);const p=new Vh(16773328,2.2,26,.55,.6,1.2);p.position.set(0,ui-.4,-2.5),p.target.position.set(0,0,-2.5),t.add(p,p.target);const x=new $t({color:16757847,emissive:16747562,emissiveIntensity:1.4,roughness:.6}),w=[];[-8,0,8].forEach(_=>{[-1,1].forEach(M=>{const U=new g(new et(.34,.2,.34,10),Li(7033394,{metalness:.4}));U.position.set(M*5.4,1.1,_),t.add(U);const D=new g(new et(.1,.14,1,8),Li(5915944));D.position.set(M*5.4,.5,_),t.add(D);const z=new g(new Gn(.2,.5,8),x.clone());z.position.set(M*5.4,1.5,_),t.add(z),w.push(z)})}),[-6.5,0,6.5].forEach(_=>{[-1,1].forEach(M=>{const U=new g(new et(.42,.48,5.4,10),s);U.position.set(M*4.4,2.7,_),t.add(U);const D=new g(new F(1.1,.3,1.1),o);D.position.set(M*4.4,.15,_),t.add(D)})}),[-5,5].forEach(_=>{const M=new Te(16764820,.9,20,1.5);M.position.set(0,3.2,_),t.add(M)}),[-1,1].forEach(_=>{[-6,2].forEach(M=>{const U=new g(new F(.12,2.4,4.2),Li(9333564));U.position.set(_*(di/2-.36),3.2,M),t.add(U);for(let D=0;D<3;D++)for(let z=0;z<7;z++){const q=new g(new F(.06,.16+(D+z)%3*.06,.3),Li(5125664));q.position.set(_*(di/2-.42),2.4+D*.62,M-1.6+z*.54),t.add(q)}})});const f=new g(new F(6,.35,7),o);f.position.set(0,.17,-10.2),t.add(f);const m=new g(new F(6.2,.08,7.2),Li(13214812,{metalness:.4,roughness:.5}));m.position.set(0,.36,-10.2),t.add(m);const y=new g(new F(1.9,1.2,3.4),r);y.position.set(0,.9,-10.2),t.add(y);const v=new g(new F(2.02,.18,3.52),Li(3879724));v.position.set(0,1.5,-10.2),t.add(v);const b=new g(new F(1.96,.1,3.46),Li(7167820));b.position.set(0,1.42,-10.2),t.add(b),[-2,2].forEach(_=>{const M=new g(new et(.22,.3,.7,10),Li(14208436));M.position.set(_,.35+.35,-9.4),t.add(M)}),gs(t,{D:hi,doorW:l,H:7});const C=new qt;C.position.set(0,0,-6.6);const I=new g(new ps(1.5,1.85,28),new Qt({color:16767370,transparent:!0,opacity:.5,side:Ce}));I.rotation.x=-Math.PI/2,I.position.y=.06,C.add(I),t.add(C);const P={minX:-di/2+.9,maxX:di/2-.9,minZ:-hi/2+.9,maxZ:hi/2-.9};let B=0;const k=_=>{B+=_,I.scale.setScalar(1+Math.sin(B*2.6)*.05),w.forEach((M,U)=>{M.scale.set(1,1+Math.sin(B*6+U)*.12,1),M.material.emissiveIntensity=1.2+Math.sin(B*7+U*2)*.25})};return{scene:t,bounds:P,camDist:10.5,hotspot:{x:0,z:-6.6,r:2.4},door:{x:0,z:hi/2-1.6,r:1.8},update:k}}const wi=17,fn=21,Vi=8.5;function Gi(i,t={}){return new $t({color:i,roughness:.9,metalness:.02,...t})}function xS(i){const t=new Ki;t.background=new ie(2828838),t.fog=new Ai(2828838,34,60),t.add(new vo(16774109,.85));const e=new Ji(16777215,6971472,.55);t.add(e);const n=new Yo(16772300,.6);n.position.set(-8,10,6),t.add(n);const s=Gi(14274488),o=Gi(8016434),r=Gi(6044706),a=Gi(10126436),c=new g(new F(wi,.2,fn),a);c.position.y=-.1,t.add(c);const l=(k,_,M,U,D,z)=>{const q=new g(new F(U,D,z),s);q.position.set(k,_,M),t.add(q)};l(0,Vi/2,-fn/2,wi,Vi,.4),l(-wi/2,Vi/2,0,.4,Vi,fn),l(wi/2,Vi/2,0,.4,Vi,fn);const d=3.2;[-1,1].forEach(k=>{l(k*(wi/2+d/2)/2,Vi/2,fn/2,wi/2-d/2,Vi,.4)}),l(0,Vi-.5,fn/2,d,1,.4);const h=new g(new F(wi,.3,fn),Gi(14998731));h.position.y=Vi,t.add(h);const u=new Qt({color:16049864});for(let k=0;k<4;k++){const _=new g(new Ee(2.2,3.4),u);_.position.set(-wi/2+.22,4.6,-6+k*4.4),_.rotation.y=Math.PI/2,t.add(_);const M=new g(new F(.06,3.4,.1),s);M.position.set(-wi/2+.24,4.6,-6+k*4.4),t.add(M)}[-4,4].forEach(k=>{const _=new Te(16771524,.75,22,1.5);_.position.set(-2,6.4,k),t.add(_)});const p=new g(new F(wi-2,.4,4.2),o);p.position.set(0,.2,-fn/2+2.6),t.add(p);const x=new g(new F(7.4,2.6,.14),Gi(2240552));x.position.set(0,3,-fn/2+.35),t.add(x);const w=new g(new F(7.9,3,.1),r);w.position.set(0,3,-fn/2+.26),t.add(w);for(let k=0;k<5;k++){const _=new g(new F(1.2+k%3*1.1,.05,.02),Gi(15262934));_.position.set(-2.6+k*1.3,3.7-k*.42,-fn/2+.44),t.add(_)}const f=new g(new F(7.6,.1,.3),r);f.position.set(0,1.66,-fn/2+.42),t.add(f);const m=new g(new F(.8,1.1,.6),r);m.position.set(3.6,.4+.55,-fn/2+2.4),t.add(m);const y=new g(new F(.9,.08,.7),o);y.position.set(3.6,.4+1.14,-fn/2+2.4),y.rotation.x=-.2,t.add(y);const v=6;for(let k=0;k<v;k++){const _=-fn/2+6.6+k*1.85,M=k*.36,U=new g(new F(wi-2.4,M+.36,1.85),Gi(11575944));U.position.set(0,(M+.36)/2-.18,_),t.add(U);for(let D=-2;D<=2;D++){const z=D*3.1,q=new g(new F(1.9,.09,.6),o);q.position.set(z,M+.72,_-.45),t.add(q);const G=new g(new F(1.9,.42,.06),o);G.position.set(z,M+.48,_-.73),t.add(G),[-.8,.8].forEach(mt=>{const xt=new g(new F(.08,.7,.5),r);xt.position.set(z+mt,M+.36,_-.45),t.add(xt)});const nt=new g(new F(.5,.09,.46),Gi(4872810));nt.position.set(z,M+.44,_+.16),t.add(nt);const $=new g(new F(.5,.46,.07),Gi(4872810));$.position.set(z,M+.68,_+.37),t.add($);const rt=new g(new F(.07,.4,.07),Gi(3819088));rt.position.set(z,M+.25,_+.16),t.add(rt)}}gs(t,{D:fn,doorW:d,H:Vi});const b=new qt;b.position.set(0,0,-fn/2+5.4);const C=new g(new ps(1.5,1.85,28),new Qt({color:16767370,transparent:!0,opacity:.5,side:Ce}));C.rotation.x=-Math.PI/2,C.position.y=.06,b.add(C),t.add(b);const I={minX:-wi/2+.8,maxX:wi/2-.8,minZ:-fn/2+.8,maxZ:fn/2-.8};let P=0;const B=k=>{P+=k,C.scale.setScalar(1+Math.sin(P*2.5)*.05)};return{scene:t,bounds:I,camDist:10,hotspot:{x:0,z:-fn/2+5.4,r:2.4},door:{x:0,z:fn/2-1.5,r:1.8},update:B}}const wn=20,dn=26,Rs=11,fi=4.4;function Un(i,t={}){return new $t({color:i,roughness:.85,metalness:.03,...t})}let eo=null;function vS(){if(eo)return eo;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#cfc6b4",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=226+(e*5+n*9)%3*8;t.fillStyle=`rgb(${s},${s-6},${s-18})`,t.fillRect(n*64+2,e*64+2,60,60)}return eo=new Qe(i),eo.colorSpace=ve,eo.wrapS=eo.wrapT=Xe,eo.repeat.set(6,8),eo}function wS(i){const t=new Ki;t.background=new ie(3354668),t.fog=new Ai(3354668,40,70),t.add(new vo(16774370,.95));const e=new Ji(16777215,9077362,.6);t.add(e);const n=new $t({map:vS(),roughness:.7}),s=Un(15130576),o=Un(9080726,{metalness:.6,roughness:.35}),r=new $t({color:12375770,transparent:!0,opacity:.24,roughness:.15,metalness:.2,depthWrite:!1}),a=new g(new F(wn,.2,dn),n);a.position.y=-.1,t.add(a);const c=(k,_,M,U,D,z,q=s)=>{const G=new g(new F(U,D,z),q);G.position.set(k,_,M),t.add(G)};c(0,Rs/2,-dn/2,wn,Rs,.4);const l=3.4;[-1,1].forEach(k=>{c(k*(wn/2+l/2)/2,Rs/2,dn/2,wn/2-l/2,Rs,.4)}),c(0,Rs-.6,dn/2,l,1.2,.4);const d=new g(new F(wn-3.6,.1,dn-6),new Qt({color:16183520}));d.position.set(0,Rs-.6,-1),t.add(d);for(let k=-3;k<=3;k++){const _=new g(new F(wn-3.4,.14,.12),o);_.position.set(0,Rs-.65,k*3.2-1),t.add(_)}for(let k=-1;k<=1;k++){const _=new Te(16773332,.9,26,1.4);_.position.set(0,Rs-2.4,k*7),t.add(_)}[-1,1].forEach(k=>{const _=new g(new F(6.2,.3,dn-2),Un(14208956));_.position.set(k*(wn/2-3.1),fi,0),t.add(_);for(let D=-dn/2+2;D<=dn/2-2;D+=2.2){const z=new g(new F(.08,1,.08),o);z.position.set(k*(wn/2-6.2),fi+.65,D),t.add(z)}const M=new g(new F(.1,.1,dn-2),o);M.position.set(k*(wn/2-6.2),fi+1.15,0),t.add(M);const U=new g(new F(.06,.06,dn-2),o);U.position.set(k*(wn/2-6.2),fi+.65,0),t.add(U)});const h=[9059124,3103338,6969903,4155978,5914474],u=[];for(let k=-dn/2+3.6;k<=dn/2-3.6;k+=4.4)u.push(k);const p=3.6,x=2.2,w=[{y0:.15,y1:3.35,top:fi},{y0:fi+.15,y1:fi+2.95,top:Rs}],f=(k,_,M,U,D,z,q=s)=>{const G=new g(new F(U,D,z),q);G.position.set(k,_,M),t.add(G)};[-1,1].forEach(k=>{const _=k*(wn/2+.2);w.forEach((M,U)=>{let D=-dn/2;u.forEach(z=>{const q=z-p/2;q>D&&f(_,(M.y0+M.top)/2,(D+q)/2,.4,M.top-M.y0,q-D),f(_,(M.y1+M.top)/2,z,.4,M.top-M.y1,p),D=z+p/2}),D<dn/2&&f(_,(M.y0+M.top)/2,(D+dn/2)/2,.4,M.top-M.y0,dn/2-D),U===0&&f(_,.075,0,.4,.15,dn)}),u.forEach((M,U)=>{w.forEach(D=>{const z=k*(wn/2-.2),q=k*(wn/2-x);f(q,D.y0+1.6,M,.12,3.2,p,Un(14208956)),[-1,1].forEach(xt=>{f(k*(wn/2-x/2),D.y0+1.6,M+xt*(p/2),x,3.2,.12,Un(13616562))}),f(k*(wn/2-x/2),D.y0-.06,M,x,.12,p,Un(12168857)),f(k*(wn/2-x/2),D.y0+3.2,M,x,.1,p,Un(14208956));const G=new g(new F(x-.3,.08,.5),new Qt({color:16773324}));G.position.set(k*(wn/2-x/2),D.y0+3.1,M),t.add(G),[1,1.9].forEach(xt=>{f(q-k*.35,D.y0+xt,M,.6,.07,p-.6,Un(9076589))});for(let xt=-1;xt<=1;xt++){const Ht=new g(new F(.35,.38,.45),Un([11687498,4876938,11573850][xt+1]));Ht.position.set(q-k*.35,D.y0+1.26,M+xt*1.1),t.add(Ht);const se=new g(new F(.35,.3,.4),Un([6982234,9067130,10517066][xt+1]));se.position.set(q-k*.35,D.y0+.62,M+xt*1.1),t.add(se)}const nt=new g(new F(.08,3,p-.2),r);nt.position.set(z-k*.04,D.y0+1.55,M),t.add(nt),[-.9,.9].forEach(xt=>{const Ht=new g(new F(.1,3,.09),o);Ht.position.set(z-k*.05,D.y0+1.55,M+xt),t.add(Ht)});const $=new g(new F(.09,2.3,.9),Un(3093560));$.position.set(z-k*.05,D.y0+1.15,M+1),t.add($);const rt=new g(new F(.14,.62,p-.4),Un(h[(U+(D.y0>1?2:0))%h.length]));rt.position.set(z-k*.08,D.y1+.42,M),t.add(rt);const mt=new g(new F(.18,.1,p),o);mt.position.set(z-k*.06,D.y1+.06,M),t.add(mt)})})});const m=new qt;m.position.set(-wn/2+5.6,0,-2);const y=8,v=new g(new F(2.2,.14,y),Un(10133670,{metalness:.4}));v.position.set(0,fi/2,y/2),v.rotation.x=-Math.atan2(fi,y),m.add(v);for(let k=0;k<12;k++){const _=new g(new F(2,.12,.42),o),M=k/11;_.position.set(0,.2+M*fi,.4+M*(y-.8)),m.add(_)}[-1,1].forEach(k=>{const _=new g(new F(.1,.12,y+.6),o);_.position.set(k*1.1,fi/2+1,y/2),_.rotation.x=-Math.atan2(fi,y),m.add(_);const M=new g(new F(.06,.85,y+.6),Un(3815994));M.position.set(k*1.12,fi/2+.55,y/2),M.rotation.x=-Math.atan2(fi,y),m.add(M)}),t.add(m),[[-5.2,-6],[5.2,6],[-5.2,5],[5.2,-5]].forEach(([k,_])=>{const M=new g(new et(.85,.7,.7,12),Un(11577490));M.position.set(k,.35,_),t.add(M);const U=new g(new et(.75,.75,.08,12),Un(4141606));U.position.set(k,.72,_),t.add(U);const D=new g(new Wt(.72,10,8),Un(4155962));D.position.set(k,1.15,_),D.scale.set(1,.85,1),t.add(D)}),[3,-3].forEach(k=>{const _=new g(new F(2.6,.14,.6),Un(9071172));_.position.set(2.4,.45,k),t.add(_),[-1,1].forEach(M=>{const U=new g(new F(.12,.45,.5),o);U.position.set(2.4+M*1.1,.22,k),t.add(U)})}),gs(t,{D:dn,doorW:l,H:7});const b=new qt;b.position.set(0,0,-dn/2+7);const C=new g(new ps(1.5,1.85,28),new Qt({color:16767370,transparent:!0,opacity:.5,side:Ce}));C.rotation.x=-Math.PI/2,C.position.y=.06,b.add(C),t.add(b);const I={minX:-wn/2+.9,maxX:wn/2-.9,minZ:-dn/2+.9,maxZ:dn/2-.9};let P=0;const B=k=>{P+=k,C.scale.setScalar(1+Math.sin(P*2.4)*.05)};return{scene:t,bounds:I,camDist:11,hotspot:{x:0,z:-dn/2+7,r:2.4},door:{x:0,z:dn/2-1.6,r:1.8},update:B}}const yi=16,En=24,Di=9;function Fo(i,t={}){return new $t({color:i,roughness:.9,metalness:.02,...t})}function yS(i){const t=new Ki;t.background=new ie(1841689),t.fog=new Ai(1841689,30,52),t.add(new vo(16773340,1.05)),t.add(new Ji(12373468,3813418,.55));const e=Fo(3814703),n=Fo(4867132),s=Fo(5918788),o=Fo(1710103),r=new g(new F(yi,.2,En),e);r.position.y=-.1,t.add(r);const a=($,rt,mt,xt,Ht,se,st)=>{const vt=new g(new F(xt,Ht,se),st);return vt.position.set($,rt,mt),t.add(vt),vt};a(0,Di/2,-En/2,yi,Di,.4,n),a(-yi/2,Di/2,0,.4,Di,En,n),a(yi/2,Di/2,0,.4,Di,En,n);const c=3;[-1,1].forEach($=>{a($*(yi/2+c/2)/2,Di/2,En/2,yi/2-c/2,Di,.4,n)}),a(0,Di-.5,En/2,c,1,.4,n),a(0,Di,0,yi,.3,En,Fo(2367775));const l=document.createElement("canvas");l.width=128,l.height=72;const d=l.getContext("2d"),h=d.createLinearGradient(0,0,0,72);h.addColorStop(0,"#3d5a72"),h.addColorStop(.55,"#8fa6b4"),h.addColorStop(1,"#d8c9a8"),d.fillStyle=h,d.fillRect(0,0,128,72),d.fillStyle="rgba(30,40,50,0.55)",d.beginPath(),d.moveTo(0,72),d.lineTo(38,30),d.lineTo(74,58),d.lineTo(128,20),d.lineTo(128,72),d.closePath(),d.fill(),d.fillStyle="rgba(255,244,220,0.85)",d.beginPath(),d.arc(96,22,7,0,Math.PI*2),d.fill();const u=new Qe(l);u.colorSpace=ve;const p=new g(new Ee(10.4,5.4),new Qt({map:u}));p.position.set(0,3.5,-En/2+.55),t.add(p),a(0,3.5,-En/2+.42,11.2,6.2,.2,o),a(0,.55,-En/2+.5,11.2,.9,.6,o);const x=new Te(12572906,1.5,30,1.6);x.position.set(0,3.6,-En/2+2.2),t.add(x),[-1,1].forEach($=>{for(let rt=0;rt<4;rt++){const mt=new g(new et(.22,.22,6.4,8),Fo(8006196));mt.position.set($*(5.4+rt*.42),3.4,-En/2+.75),t.add(mt)}});const w=9,f=1.9,m=.3,y=-En/2+6.2;for(let $=0;$<w;$++){const rt=$*m,mt=y+$*f,xt=new g(new F(yi-1.2,rt+.4,f),e);xt.position.set(0,(rt+.4)/2-.2,mt),t.add(xt);const Ht=new g(new F(yi-1.4,.05,.1),new Qt({color:6969924}));Ht.position.set(0,rt+.2,mt-f/2+.06),t.add(Ht)}const v=10,b=Fo(9056058,{roughness:.95}),C=new F(.58,.14,.5),I=new F(.58,.62,.12),P=new F(.5,.18,.1),B=new kd(C,b,w*v),k=new kd(I,b,w*v),_=new kd(P,b,w*v),M=new Ue;let U=0;for(let $=0;$<w;$++){const rt=$*m,mt=y+$*f+.35;for(let xt=0;xt<v;xt++){const Ht=(xt-(v-1)/2)*.86;M.makeTranslation(Ht,rt+.55,mt),B.setMatrixAt(U,M),M.makeTranslation(Ht,rt+.9,mt+.26),k.setMatrixAt(U,M),M.makeTranslation(Ht,rt+1.24,mt+.28),_.setMatrixAt(U,M),U++}}[B,k,_].forEach($=>{$.instanceMatrix.needsUpdate=!0,t.add($)}),[-1,1].forEach($=>{for(let rt=0;rt<7;rt++){const mt=-En/2+2.4+rt*3.1;a($*(yi/2-.35),3.4,mt,.3,4.4,2.2,s)}for(let rt=0;rt<8;rt++){const mt=-En/2+1.6+rt*3;a($*(yi/2-.2),3.4,mt,.18,6.4,.3,o)}}),[-6,0,6].forEach($=>{[-3.4,3.4].forEach(mt=>{const xt=new g(new Ei(.28,12),new Qt({color:16771520}));xt.rotation.x=Math.PI/2,xt.position.set(mt,Di-.18,$),t.add(xt)});const rt=new Te(16768174,.5,18,1.6);rt.position.set(0,Di-.8,$),t.add(rt)}),gs(t,{D:En,doorW:c,H:6.5});const D=new qt;D.position.set(0,0,y-1.7);const z=new g(new ps(1.5,1.85,28),new Qt({color:16767370,transparent:!0,opacity:.45,side:Ce}));z.rotation.x=-Math.PI/2,z.position.y=.06,D.add(z),t.add(D);const q={minX:-yi/2+.9,maxX:yi/2-.9,minZ:-En/2+.9,maxZ:En/2-.9};let G=0;const nt=$=>{G+=$,z.scale.setScalar(1+Math.sin(G*2.2)*.05)};return{scene:t,bounds:q,camDist:12,hotspot:{x:0,z:y-1.7,r:2.4},door:{x:0,z:En/2-1.6,r:1.8},update:nt}}const pi=18,Be=22,os=8;function Hn(i,t={}){return new $t({color:i,roughness:.85,metalness:.05,...t})}function MS(i){const t=new Ki;t.background=new ie(1446681),t.fog=new Ai(1446681,28,48),t.add(new vo(11577032,1)),t.add(new Ji(10127040,2760744,.8));const e=Hn(4274764),n=Hn(1315350),s=Hn(9080726,{metalness:.6,roughness:.35}),o=(f,m,y,v,b,C,I)=>{const P=new g(new F(v,b,C),I);return P.position.set(f,m,y),t.add(P),P};o(0,0,0,pi,.2,Be,n).position.y=-.1,o(0,os/2,-Be/2,pi,os,.4,e),o(-pi/2,os/2,0,.4,os,Be,e),o(pi/2,os/2,0,.4,os,Be,e);const r=3.2;[-1,1].forEach(f=>{o(f*(pi/2+r/2)/2,os/2,Be/2,pi/2-r/2,os,.4,e)}),o(0,os-.5,Be/2,r,1,.4,e),o(0,os,0,pi,.3,Be,Hn(1972770)),o(0,.45,-Be/2+2.8,11.5,.9,5,Hn(5326430)),o(0,.92,-Be/2+5.2,11.5,.08,.3,s),o(0,4,-Be/2+.62,11.6,6.6,.1,Hn(6036522));for(let f=0;f<12;f++){const m=new g(new et(.48,.48,6.6,10),Hn(8004664));m.position.set(-5.2+f*.95,4,-Be/2+.85),m.scale.z=.55,t.add(m)}const a=new Te(16769728,1,18,1.4);a.position.set(0,5,-Be/2+3.2),t.add(a),o(0,6.2,-Be/2+1.4,12.4,.18,.18,s),o(0,6.2,-Be/2+3.4,12.4,.18,.18,s),[16732064,5227775,16765519,9395455,5242800].forEach((f,m)=>{const y=-4.6+m*2.3,v=new g(new et(.24,.3,.5,10),n);v.position.set(y,6,-Be/2+2.4),v.rotation.x=.45,t.add(v);const b=new g(new Ei(.22,10),new Qt({color:f}));b.position.set(y,5.75,-Be/2+2.28),b.rotation.x=-Math.PI/2+.45,t.add(b);const C=new Te(f,.75,16,1.6);C.position.set(y,5.4,-Be/2+3.6),t.add(C)}),o(0,1.45,-Be/2+2.4,3.2,1.1,.9,Hn(3024947)),o(0,2.05,-Be/2+2.4,3.4,.1,1,s),[-.8,.8].forEach(f=>{o(f,2.15,-Be/2+2.4,.9,.12,.7,Hn(3816004));const m=new g(new et(.16,.16,.05,12),s);m.position.set(f,2.24,-Be/2+2.4),t.add(m)}),[-6.4,6.4].forEach(f=>{o(f,1.6,-Be/2+2.6,1.1,3.2,1,Hn(4537424)),[-.7,0,.7].forEach(m=>{const y=new g(new et(.3,.3,.08,12),Hn(4868690));y.rotation.z=Math.PI/2,y.position.set(f-Math.sign(f)*.58,1.6+m,-Be/2+2.6),t.add(y)})});const l=[16732064,5227775,16765519,9395455,5242800];for(let f=0;f<6;f++)for(let m=0;m<6;m++){const y=(f*7+m*3)%4!==0,v=new g(new F(1.05,.06,1.05),new Qt({color:y?l[(f+m)%l.length]:2762032}));v.position.set((f-2.5)*1.1,.04,-Be/2+8.2+m*1.1),t.add(v)}o(-pi/2+1,.55,2,1.4,1.1,9,Hn(3813176)),o(-pi/2+1,1.14,2,1.6,.08,9.2,s);for(let f=0;f<12;f++){const m=new g(new et(.07,.09,.34,8),Hn([6982234,9067066,5925514][f%3]));m.position.set(-pi/2+1,1.35,-2.2+f*.72),t.add(m)}for(let f=0;f<4;f++){const m=new g(new et(.26,.26,.1,10),Hn(9058890));m.position.set(-pi/2+2.4,.75,-1.6+f*1.9),t.add(m);const y=new g(new et(.05,.05,.75,8),s);y.position.set(-pi/2+2.4,.37,-1.6+f*1.9),t.add(y)}const d=[16732064,16765519,5227775,5242800,9395455];for(let f=0;f<16;f++){const m=new g(new Wt(.34,10,8),Hn(d[f%d.length],{roughness:.35}));m.position.set(-6+f%8*1.7,6.6+f%3*.4,-Be/2+1.2+Math.floor(f/8)*.7),m.scale.set(1,1.15,1),t.add(m);const y=new g(new F(.015,1.6,.015),Hn(14209728));y.position.set(m.position.x,m.position.y-1.2,m.position.z),t.add(y)}[[-3,4],[3,4],[0,8]].forEach(([f,m])=>{const y=new g(new Gn(.55,.5,12,1,!0),Hn(2762032));y.position.set(f,5.6,m),t.add(y);const v=new g(new Wt(.18,10,8),new Qt({color:16769192}));v.position.set(f,5.35,m),t.add(v);const b=new Te(16767392,.6,16,1.5);b.position.set(f,5.2,m),t.add(b)}),[[-4.5,16738992,1.1],[4.5,5949695,1.1],[0,16767370,.9]].forEach(([f,m,y])=>{const v=new Te(m,y,26,1.3);v.position.set(f,5,-Be/2+6),t.add(v)}),[[-5,16756848,.8],[5,12619007,.8]].forEach(([f,m,y])=>{const v=new Te(m,y,22,1.3);v.position.set(f,4.4,3.5),t.add(v)}),gs(t,{D:Be,doorW:r,H:6.5});const h=new qt;h.position.set(0,0,-Be/2+7.4);const u=new g(new ps(1.5,1.85,28),new Qt({color:16767370,transparent:!0,opacity:.5,side:Ce}));u.rotation.x=-Math.PI/2,u.position.y=.1,h.add(u),t.add(h);const p={minX:-pi/2+.9,maxX:pi/2-.9,minZ:-Be/2+.9,maxZ:Be/2-.9};let x=0;const w=f=>{x+=f,u.scale.setScalar(1+Math.sin(x*3)*.06)};return{scene:t,bounds:p,camDist:11,hotspot:{x:0,z:-Be/2+7.4,r:2.4},door:{x:0,z:Be/2-1.6,r:1.8},update:w}}const yn=22,Kn=20,br=8;function Tn(i,t={}){return new $t({color:i,roughness:.8,metalness:.05,...t})}function SS(i){const t=new Ki;t.background=new ie(12374754),t.fog=new Ai(12374754,46,74),t.add(new vo(16777215,.95)),t.add(new Ji(14478591,10130564,.85));const e=new Yo(16773848,.75);e.position.set(-9,14,8),t.add(e);const n=Tn(9407361),s=Tn(15262938),o=Tn(11549236),r=Tn(3355962),a=(v,b,C,I,P,B,k)=>{const _=new g(new F(I,P,B),k);return _.position.set(v,b,C),t.add(_),_};a(0,-.1,0,yn,.2,Kn,n),[-3.3,3.3].forEach(v=>{const b=new g(new F(.16,.02,Kn-2),new Qt({color:15262412}));b.position.set(v,.02,0),t.add(b)}),[-6.6,0,6.6].forEach(v=>{const b=new g(new F(4.6,.02,.16),new Qt({color:14202954}));b.position.set(v+2.3,.02,-6.6),t.add(b)}),a(0,br/2,-Kn/2,yn,br,.4,Tn(14209732)),a(-yn/2,1.4,0,.4,2.8,Kn,Tn(14209732)),a(yn/2,1.4,0,.4,2.8,Kn,Tn(14209732));const c=3.4;[-1,1].forEach(v=>{a(v*(yn/2+c/2)/2,br/2,Kn/2,yn/2-c/2,br,.4,Tn(14209732))}),a(0,br-.5,Kn/2,c,1,.4,Tn(14209732));const l=new g(new Ee(yn,Kn),new Qt({color:14215412}));l.rotation.x=Math.PI/2,l.position.y=br-.02,t.add(l);const d=5.4;a(0,d,-2,yn-2.4,.5,12,Tn(13815232)),a(0,d-.1,4,yn-2.4,.7,.25,o),a(0,d-.1,-8,yn-2.4,.7,.25,o),[-1,1].forEach(v=>{a(v*(yn/2-1.6),d-.1,-2,.25,.7,12,o),[-6.5,2.5].forEach(b=>{const C=new g(new et(.28,.28,d,10),s);C.position.set(v*(yn/2-1.6),d/2,b),t.add(C)})});for(let v=0;v<4;v++){const b=new g(new F(yn-4,.1,.34),new Qt({color:16774882}));b.position.set(0,d-.3,-6.6+v*3.2),t.add(b)}[[-5,-3],[5,-3],[0,4]].forEach(([v,b])=>{const C=new Te(16773334,.65,20,1.4);C.position.set(v,d-.8,b),t.add(C)}),[-6.6,0,6.6].forEach((v,b)=>{a(v,.09,-3,1.4,.18,6.4,Tn(13157562)),a(v,1.05,-3.6,.9,1.9,.75,s),a(v,1.55,-3.6+.4,.62,.5,.06,new Qt({color:2767432})),a(v,2.1,-3.6,1,.5,.85,o);const C=new g(new et(.05,.05,.9,8),r);C.position.set(v+.5,1.6,-3.5),t.add(C),a(v+.5,1.1,-3.5,.12,.3,.14,r);const I=new g(new et(.22,.2,.7,10),Tn(4155978));I.position.set(v+.9,.35,-1),t.add(I),b===1&&(a(v+2.3,.75,-3.4,1.9,.7,4.4,Tn(9056052)),a(v+2.3,1.35,-3.9,1.75,.55,2.2,Tn(6956072)),a(v+2.3,1.42,-3.9,1.86,.42,2.3,new Qt({color:10469580})),a(v+2.3,1.4,-3.4+1.15,1.5,.36,.1,new Qt({color:9417924})),a(v+2.3,1.4,-3.4-1.15,1.5,.36,.1,new Qt({color:9417924})),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([P,B])=>{const k=new g(new et(.34,.34,.24,12),r);k.rotation.z=Math.PI/2,k.position.set(v+2.3+P*.95,.34,-3.4+B*1.5),t.add(k)}))});const h=-yn/2+3.4,u=-Kn/2+3.2;a(h,1.4,u,5.2,2.8,4.4,s),a(h,1.6,u+2.15,4.6,1.6,.1,new Qt({color:9417924})),a(h-2.55,1.6,u,.1,1.6,3.8,new Qt({color:9417924})),a(h,.55,u-1.6,4.6,1.1,.5,Tn(9071172)),a(h,1.14,u-1.6,4.8,.08,.6,Tn(10123860));for(let v=0;v<3;v++){a(h,1.5+v*.5,u-2,4.2,.06,.35,Tn(12630180));for(let b=0;b<7;b++){const C=new g(new et(.07,.07,.22,8),Tn([11553338,3828400,4889178,11573818][b%4]));C.position.set(h-1.8+b*.6,1.66+v*.5,u-2),t.add(C)}}const p=new Te(16773848,.6,12,1.4);p.position.set(h,2.6,u),t.add(p),a(yn/2-1.6,2.6,-Kn/2+2,.3,5.2,1.6,s),a(yn/2-1.75,4.4,-Kn/2+2,.12,1.6,1.4,new Qt({color:2771578})),a(yn/2-1.75,3,-Kn/2+2,.12,.9,1.3,new Qt({color:15262938})),a(-yn/2+1.2,.8,2.6,.8,1.6,.7,Tn(4872810)),gs(t,{D:Kn,doorW:c,H:6.5});const x=new qt;x.position.set(2.6,0,-3);const w=new g(new ps(1.5,1.85,28),new Qt({color:16767370,transparent:!0,opacity:.5,side:Ce}));w.rotation.x=-Math.PI/2,w.position.y=.06,x.add(w),t.add(x);const f={minX:-yn/2+.9,maxX:yn/2-.9,minZ:-Kn/2+.9,maxZ:Kn/2-.9};let m=0;const y=v=>{m+=v,w.scale.setScalar(1+Math.sin(m*2.4)*.05)};return{scene:t,bounds:f,camDist:12,hotspot:{x:2.6,z:-3,r:2.4},door:{x:0,z:Kn/2-1.6,r:1.8},update:y}}const Vn=26,Mn=22,Mi=9;function An(i,t={}){return new $t({color:i,roughness:.8,metalness:.05,...t})}function bS(i){const t=new Ki;t.background=new ie(13622760),t.fog=new Ai(13622760,44,78),t.add(new vo(16777215,.95)),t.add(new Ji(15003903,10130568,.8));const e=new Yo(16774368,.6);e.position.set(-10,12,6),t.add(e);const n=An(13617597),s=An(14999250);An(3817286);const o=An(10133670,{metalness:.6,roughness:.35}),r=(C,I,P,B,k,_,M)=>{const U=new g(new F(B,k,_),M);return U.position.set(C,I,P),t.add(U),U};r(0,-.1,0,Vn,.2,Mn,n),r(0,Mi/2,-Mn/2,Vn,Mi,.4,s),r(Vn/2,Mi/2,0,.4,Mi,Mn,s);const a=3.6;[-1,1].forEach(C=>{r(C*(Vn/2+a/2)/2,Mi/2,Mn/2,Vn/2-a/2,Mi,.4,s)}),r(0,Mi-.6,Mn/2,a,1.2,.4,s),r(0,Mi,0,Vn,.3,Mn,An(15525852));const c=new Qt({color:14478068}),l=new g(new Ee(60,26),c);l.rotation.y=Math.PI/2,l.position.set(-Vn/2-26,7,0),t.add(l);const d=new g(new F(24,.2,40),An(10263702));d.position.set(-Vn/2-12,-.1,0),t.add(d);for(let C=0;C<8;C++){const I=new g(new F(.24,Mi-1.4,.18),An(12104358));I.position.set(-Vn/2+.3,Mi/2+.2,-Mn/2+1.6+C*2.6),t.add(I)}r(-Vn/2+.4,.7,0,.5,1.4,Mn-1.6,An(13157044)),r(-Vn/2+.4,Mi-.5,0,.5,.6,Mn-1.6,An(13157044));const h=new g(new F(9,.2,18),An(10132116));h.position.set(-Vn/2-4.6,.4,-2),t.add(h);const u=new g(new F(.5,3.2,2.4),An(15263978));u.position.set(-Vn/2-6.4,2.4,-4),t.add(u);const p=new g(new F(.4,1.6,1.4),An(11549236));p.position.set(-Vn/2-6.4,3.2,-4),t.add(p);const x=new g(new et(1.5,1.5,7,14),An(15263978));x.rotation.x=Math.PI/2,x.position.set(-Vn/2-6.6,1.6,2.5),t.add(x);for(let C=0;C<6;C++){const I=-9.5+C*3.8;r(I,.55,-Mn/2+1.5,3,1.1,.9,An(12104358)),r(I,1.14,-Mn/2+1.5,3.2,.08,1.1,An(14209734)),r(I,1.75,-Mn/2+1.05,.5,.5,.1,new Qt({color:2767432})),r(I,2.35,-Mn/2+.7,3.4,.5,.1,new Qt({color:2050666})),r(I,2.05,-Mn/2+.8,.12,1,.12,o)}const w=6.4;r(0,w,-2,8,2,.25,An(1712688)),[-.6,-.15,.3,.75].forEach(C=>{r(0,w+C,-1.86,7.4,.18,.04,new Qt({color:14214304}))}),r(-2.4,w+1.15,-2,.06,.5,.06,o),r(2.4,w+1.15,-2,.06,.5,.06,o),[-1,1].forEach(C=>{for(let I=0;I<3;I++){const P=2+I*2.2;for(let B=0;B<4;B++){const k=C*(2.2+B*.62);r(k,.45,P,.56,.1,1.7,An(3820122)),r(k,.72,P-.75,.56,.5,.1,An(3820122))}}});for(let C=0;C<4;C++){const I=-8+C*1.8,P=new g(new et(.06,.06,1,8),o);P.position.set(I,.5,4.4),t.add(P);const B=new g(new et(.18,.18,.06,10),o);if(B.position.set(I,.03,4.4),t.add(B),C<3){const k=new g(new F(1.8,.07,.02),An(9058890));k.position.set(I+.9,.9,4.4),t.add(k)}}[[-6,2],[0,2],[6,2],[-6,-6],[6,-6]].forEach(([C,I])=>{const P=new g(new F(3,.08,1),new Qt({color:16775400}));P.position.set(C,Mi-.22,I),t.add(P)}),[[-6,0],[6,0]].forEach(([C,I])=>{const P=new Te(16773848,.6,24,1.4);P.position.set(C,Mi-1,I),t.add(P)}),gs(t,{D:Mn,doorW:a,H:6.5});const f=new qt;f.position.set(0,0,-Mn/2+5);const m=new g(new ps(1.5,1.85,28),new Qt({color:16767370,transparent:!0,opacity:.5,side:Ce}));m.rotation.x=-Math.PI/2,m.position.y=.06,f.add(m),t.add(f);const y={minX:-Vn/2+.9,maxX:Vn/2-.9,minZ:-Mn/2+.9,maxZ:Mn/2-.9};let v=0;const b=C=>{v+=C,m.scale.setScalar(1+Math.sin(v*2.3)*.05)};return{scene:t,bounds:y,camDist:13,hotspot:{x:0,z:-Mn/2+5,r:2.4},door:{x:0,z:Mn/2-1.6,r:1.8},update:b}}const ES={cinema:"auditorium",gem:"gallery",pyramids:"gallery",mosque:"room",uni:"room",dorm:"room",ashrafco:"room",villa:"room",cafe:"room",park:"midway",mall:"room",nile:"terrace",party:"hall"};function _e(i,t={}){return new $t({color:i,roughness:.9,metalness:0,...t})}let no=null;function TS(){if(no)return no;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#8a7256",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*16,o=n*64+s-32,r=e*64,a=150+(e*7+n*13)%5*9;t.fillStyle=`rgb(${a+22},${a},${a-34})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(255,240,210,0.10)",t.fillRect(o+2,r+2,60,6)}return no=new Qe(i),no.colorSpace=ve,no.wrapS=no.wrapT=Xe,no.repeat.set(5,12),no}let io=null;function AS(){if(io)return io;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#6b4a30",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=118+e*11%4*10;t.fillStyle=`rgb(${n+26},${n-6},${n-40})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(40,24,14,0.45)",t.fillRect(0,e*32,256,2),t.fillStyle="rgba(255,226,180,0.07)",t.fillRect(0,e*32+3,256,3)}return io=new Qe(i),io.colorSpace=ve,io.wrapS=io.wrapT=Xe,io.repeat.set(4,14),io}let so=null;function RS(){if(so)return so;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#3d241c",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=70+e*13%4*7;t.fillStyle=`rgb(${n+18},${n-8},${n-20})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(24,10,8,0.5)",t.fillRect(0,e*32,256,2)}return so=new Qe(i),so.colorSpace=ve,so.wrapS=so.wrapT=Xe,so.repeat.set(4,14),so}let oo=null;function CS(){if(oo)return oo;const i=document.createElement("canvas");i.width=128,i.height=512;const t=i.getContext("2d");t.fillStyle="#7d1a22",t.fillRect(0,0,128,512),t.fillStyle="#b98a3a",t.fillRect(0,0,8,512),t.fillRect(120,0,8,512),t.fillStyle="#c9a45c",t.fillRect(14,0,3,512),t.fillRect(111,0,3,512);for(let e=0;e<512;e+=64)t.fillStyle="rgba(190,140,70,0.55)",t.beginPath(),t.moveTo(64,e+14),t.lineTo(94,e+32),t.lineTo(64,e+50),t.lineTo(34,e+32),t.closePath(),t.fill(),t.fillStyle="rgba(120,20,28,0.9)",t.beginPath(),t.moveTo(64,e+24),t.lineTo(80,e+32),t.lineTo(64,e+40),t.lineTo(48,e+32),t.closePath(),t.fill();return oo=new Qe(i),oo.colorSpace=ve,oo.wrapS=oo.wrapT=Xe,oo.repeat.set(1,6),oo}function PS(i){if(i.id==="gem")return fS(i);if(i.id==="mosque")return mS();if(i.id==="pyramids")return _S();if(i.id==="uni")return xS();if(i.id==="mall")return wS();if(i.id==="cinema")return yS();if(i.id==="party")return MS();if(i.id==="station")return SS();if(i.id==="airport")return bS();const t=new Ki;t.background=new ie(2365478),t.fog=new Ai(2365478,26,48);const e=ES[i.id]||"room",n=e==="midway",s=e==="terrace",o=e==="hall",r=n||s||o,a=11,c=r?26:13,l=r?7:6.5,d={minX:-a/2+.5,maxX:a/2-.5,minZ:-c/2+.5,maxZ:c/2-.5},h=new g(new F(a,.2,c),_e(5521978)),u=new g(new F(2.4,.04,c-1),_e(6235185));u.position.y=.02,h.position.y=-.1,t.add(h),(!r||o)&&(o&&(u.material=new $t({map:CS(),roughness:1})),t.add(u));const p=_e(r?o?6965828:s?7297604:7033152:7033152);r||[[0,l/2,-c/2,a,l,.3],[-a/2,l/2,0,.3,l,c],[a/2,l/2,0,.3,l,c]].forEach(([D,z,q,G,nt,$])=>{const rt=new g(new F(G,nt,$),p);rt.position.set(D,z,q),t.add(rt)});const x=3;[[-7/2,c/2],[(a/2+x/2)/2,c/2]].forEach(([U,D])=>{const z=new g(new F(a/2-x/2,l,.3),p);z.position.set(U,l/2,D),t.add(z)});const w=new g(new F(x,.8,.3),p);w.position.set(0,l-.4,c/2),t.add(w),gs(t,{D:c,doorW:x,H:l});const f=new g(new F(a,.2,c),_e(r?4140842:2365984));if(f.position.y=l,t.add(f),r){for(let U=0;U<5;U++){const D=new g(new F(a,.22,.3),_e(2760218));D.position.set(0,l-.16,-c/2+2.6+U*5.2),t.add(D)}[6,-2,-9].forEach(U=>{const D=new Te(16763274,7,14,2);D.position.set(0,l-.8,U),t.add(D)}),[-1,1].forEach(U=>{for(let D=0;D<9;D++){const z=new g(new Wt(.07,6,5),_e(16767392,{emissive:16757575,emissiveIntensity:1.6}));z.position.set(U*(a/2-1.9),l-.7,-c/2+2+D*2.8),t.add(z)}})}if(i.interior){const U=new Ha().load("/emy-world-3d/"+i.interior);U.colorSpace=ve;const D=960/1200,z=a/l;o?(U.repeat.set(1,l/a*D),U.offset.set(0,.22)):s?(U.repeat.set(1,l/a*D),U.offset.set(0,.3)):n?(U.repeat.set(1,l/a*D),U.offset.set(0,.47)):z>D?(U.repeat.set(D/z,1),U.offset.set((1-D/z)/2,0)):(U.repeat.set(1,z/D),U.offset.set(0,(1-z/D)/2));const q=new g(new Ee(a-.3,l-.2),new Qt({map:U,toneMapped:!1}));q.position.set(0,(l-.2)/2,-c/2+.19),t.add(q)}const m=new g(new Ee(6,1.7),new Qt({map:Q1(i.name),toneMapped:!1}));if(m.position.set(0,l-.9,c/2-.16),m.rotation.y=Math.PI,e==="auditorium"){if(!i.interior){const mt=new g(new Ee(11,5.4),new Qt({color:16773839}));mt.position.set(0,2.6,-c/2+.3),t.add(mt);const xt=new g(new F(11.8,6.2,.3),_e(1774112));xt.position.set(0,2.6,-c/2+.05),t.add(xt)}const U=_e(6039090),D=_e(6958138),z=_e(2756632),q=5,G=4,nt=new Set(["1-1-0","2-1-2","2-0-1","3-0-3","3-1-1"]),$=_e(2831696),rt=_e(9068357);for(let mt=0;mt<q;mt++)for(const xt of[-1,1])for(let Ht=0;Ht<G;Ht++){const se=xt*(1.7+Ht*.92),st=-4.9+mt*1.5,vt=.06+mt*.13,Pt=new qt;Pt.position.set(se,vt,st),t.add(Pt);const Ut=new g(new F(.66,vt+.06,.7),z);Ut.position.y=-(vt+.06)/2+.02,Pt.add(Ut);const re=new g(new F(.64,.16,.6),U);re.position.set(0,.3,.02),Pt.add(re);const jt=new g(new F(.64,.62,.13),D);jt.position.set(0,.6,-.24),jt.rotation.x=-.14,Pt.add(jt);const Ct=new g(new F(.5,.16,.14),U);Ct.position.set(0,.92,-.28),Ct.rotation.x=-.14,Pt.add(Ct);for(const Dt of[-1,1]){const Gt=new g(new F(.09,.12,.58),z);Gt.position.set(Dt*.365,.44,0),Pt.add(Gt)}if(nt.has(`${mt}-${xt>0?1:0}-${Ht}`)){const Dt=new g(new Si(.16,.22,3,10),$);Dt.position.set(0,.62,-.06),Dt.scale.set(1,1,.7),Pt.add(Dt);const Gt=new g(new Wt(.095,12,10),rt);Gt.position.set(0,.94,-.08),Pt.add(Gt);const R=new g(new Wt(.098,12,10,0,Math.PI*2,0,Math.PI*.6),_e(2759700));R.position.set(0,.95,-.09),Pt.add(R);for(const ft of[-1,1]){const it=new g(new Si(.075,.22,3,8),$);it.position.set(ft*.1,.4,.2),it.rotation.x=Math.PI*.42,Pt.add(it)}}}}else if(r){h.material=new $t({map:o?RS():s?AS():TS(),roughness:1});const U=_e(8217159);[{z0:c/2,z1:6,x:a/2},{z0:6,z1:-4,x:a/2-1.2},{z0:-4,z1:-c/2,x:a/2-2.2}].forEach(q=>{[-1,1].forEach(G=>{const nt=q.z0-q.z1,$=new g(new F(.4,l,nt),U);if($.position.set(G*q.x,l/2,(q.z0+q.z1)/2),t.add($),q.x>a/2-2.5){const rt=new g(new F(.1,.5,nt-.4),_e(o?9187130:s?3108730:12077119));rt.position.set(G*(q.x-.24),2.9,(q.z0+q.z1)/2),t.add(rt)}})});const z=new g(new F(a,l,.4),U);if(z.position.set(0,l/2,-c/2-.1),t.add(z),n){const q=new qt;q.position.set(-3.1,0,7.5);const G=new g(new F(2.6,2.5,2.2),_e(15786696));G.position.y=1.25,q.add(G);for(let Ht=0;Ht<5;Ht++){const se=new g(new F(.5,2.5,2.22),_e(Ht%2?12077119:15786696));se.position.set(-1.04+Ht*.52,1.25,0),q.add(se)}const nt=new g(new F(2.8,.14,2.4),_e(15258798));nt.position.y=1.05,q.add(nt);const $=new g(new F(2.9,.12,1.1),_e(12077119));$.position.set(0,2.7,1.5),$.rotation.x=-.22,q.add($),t.add(q);const rt=new qt;rt.position.set(3.2,0,5.5);const mt=new g(new F(1.8,.1,.5),_e(9071172));mt.position.y=.45,rt.add(mt);const xt=new g(new F(1.8,.45,.1),_e(9071172));xt.position.set(0,.75,-.2),rt.add(xt),[-.7,.7].forEach(Ht=>{const se=new g(new F(.12,.45,.42),_e(7032625));se.position.set(Ht,.22,0),rt.add(se)}),t.add(rt)}(s||o)&&([-2.6,2.6].forEach((q,G)=>{const nt=new qt;nt.position.set(q,0,o?G?.4:3.8:G?4.6:8.4);const $=new g(new et(.72,.72,.08,20),_e(15127472));$.position.y=.74,nt.add($);const rt=new g(new et(.07,.09,.74,8),_e(4864556));rt.position.y=.37,nt.add(rt);const mt=new g(new et(.34,.34,.06,12),_e(3812900));mt.position.y=.03,nt.add(mt),[-1,1].forEach(xt=>{const Ht=new g(new F(.5,.06,.5),_e(9071172));Ht.position.set(xt*.95,.46,0),nt.add(Ht);const se=new g(new F(.06,.5,.5),_e(9071172));se.position.set(xt*1.18,.72,0),nt.add(se);const st=new g(new F(.44,.44,.06),_e(7032625));st.position.set(xt*.95,.22,0),nt.add(st)}),t.add(nt)}),[-1,1].forEach(q=>{const G=new g(new et(.42,.32,.7,10),_e(11037002));G.position.set(q*(a/2-1.6),.35,2.2),t.add(G);const nt=new g(new Wt(.55,10,8),_e(4156218));nt.position.set(q*(a/2-1.6),1.05,2.2),t.add(nt)})),[8,1,-6].forEach(q=>{[-1,1].forEach(G=>{const nt=new g(new et(.07,.09,3.2,8),_e(3813414));nt.position.set(G*(a/2-.9),1.6,q),t.add(nt);const $=new g(new Wt(.16,10,8),_e(16767392,{emissive:16757575,emissiveIntensity:1.4}));$.position.set(G*(a/2-.9),3.3,q),t.add($);const rt=new Te(16760954,5,11,2);rt.position.set(G*(a/2-.9),3.2,q),t.add(rt)})})}else if(e==="gallery"){for(let U=0;U<4;U++){const D=new g(new F(1.6,1.1,1.6),_e(15128248));D.position.set(-3.9+U*2.6,.55,-4.6),t.add(D);const z=new g(new F(1.2,1.2,1.2),_e(10475240,{transparent:!0,opacity:.35,roughness:.1}));z.position.set(-3.9+U*2.6,1.8,-4.6),t.add(z);const q=new g(new fl(.32,0),_e(16767370,{emissive:6967840}));q.position.set(-3.9+U*2.6,1.8,-4.6),t.add(q)}[-1,1].forEach(U=>{const D=new g(new et(.5,.55,l,10),_e(15128248));D.position.set(U*(a/2-.8),l/2,2),t.add(D)})}else{const U=new g(new et(1.4,1.4,.15,16),_e(15128248));U.position.set(0,.9,-4.5),t.add(U);const D=new g(new et(.16,.16,.9,8),_e(7034176));D.position.set(0,.45,-4.5),t.add(D);const z=new g(new F(5,2.4,.5),_e(9136970));z.position.set(-5,1.2,-c/2+.5),t.add(z);const q=new g(new Ei(2.4,20),_e(14048384));q.rotation.x=-Math.PI/2,q.position.set(0,.02,-2.5),t.add(q)}const y=new qt;y.position.set(r?-2.7:0,0,r?-c/2+3.4:-c/2+1.7);const v=new g(new Fn(r?.9:1.2,r?.07:.09,8,24),_e(16767370,{emissive:16767370,emissiveIntensity:r?.5:1.2}));v.rotation.x=-Math.PI/2,v.position.y=.06,y.add(v);const b=new g(new Ei(r?.55:.75,20),_e(16767370,{emissive:16757575,emissiveIntensity:r?.35:.9}));b.rotation.x=-Math.PI/2,b.position.y=.03,y.add(b);const C=new Te(16763274,n?2.5:5,6,2);if(C.position.set(0,1.2,0),y.add(C),r){const U=new g(new et(.02,.02,2.2,6),_e(2761504));U.position.y=l-1.1,y.add(U);const D=new g(new Gn(.5,.42,12,1,!0),_e(9071162,{side:Ce}));D.position.y=l-2.3,y.add(D);const z=new g(new Wt(.15,10,8),_e(16769968,{emissive:16760944,emissiveIntensity:1.6}));z.position.y=l-2.45,y.add(z)}t.add(y);const I=new Ji(16770756,4864564,1.25);t.add(I);const P=new Te(16763274,15,r?22:20,2);if(P.position.set(0,l-.6,r?6:1),t.add(P),!r){const U=new Te(16765600,12,16,2);U.position.set(0,l-1.4,c/2-3.2),t.add(U)}const B=new Te(11059455,40,20,2);B.position.set(0,3,-c/2+1.4),t.add(B);const k=new Te(16752320,24,18,2);k.position.set(-5,2.6,-4),t.add(k);let _=0;const M=U=>{_+=U,b.scale.setScalar(1+Math.sin(_*2.2)*.08),v.scale.setScalar(1+Math.sin(_*3)*.04),C.intensity=11+Math.sin(_*2.2)*2.5};return{scene:t,bounds:d,hotspot:{x:y.position.x,z:y.position.z,r:2.6},door:{x:0,z:c/2-1.2,r:1.6},update:M}}const $c=[{id:"lantern",name:"فانوس رمضان",color:4160511,kind:"lantern",street:{near:"mosque",side:1}},{id:"tea",name:"كوباية شاي",color:16726866,kind:"tea",street:{near:"cafe",side:-1}},{id:"fez",name:"طربوش",color:14229562,kind:"fez",street:{near:"cinema",side:1}},{id:"rug",name:"سجادة ملفوفة",color:9060336,kind:"rug",street:{near:"mall",side:-1}},{id:"ball",name:"كورة قدم",color:16053492,kind:"ball",street:{near:"uni",side:1}},{id:"cat",name:"تمثال قط",color:2279608,kind:"cat",place:"gem",depth:.55,side:1},{id:"scroll",name:"بردية",color:2080618,kind:"scroll",place:"pyramids",depth:.5,side:-1},{id:"clock",name:"ساعة منبّه",color:10149935,kind:"clock",place:"dorm",depth:.6,side:1},{id:"fan",name:"مروحة ورقية",color:16732058,kind:"fan",place:"park",depth:.55,side:-1},{id:"float",name:"كرة زجاج عائمة",color:3135208,kind:"float",place:"nile",depth:.5,side:1},{id:"drum",name:"طبل",color:13709270,kind:"drum",place:"party",depth:.45,side:-1},{id:"reel",name:"بكرة فيلم",color:14213098,kind:"reel",place:"cinema",depth:.62,side:1}],Va=$c.length;let Nc=null;function i1(){if(Nc)return Nc;const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.32,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Nc=new Qe(i),Nc}function Cs(i,t={}){return new $t({color:i,emissive:i,emissiveIntensity:.42,roughness:.42,metalness:.08,flatShading:!0,...t})}function IS(i,t){const e=new qt,n=Cs(t),s=Cs(new ie(t).multiplyScalar(.62).getHex());if(i==="lantern"){const o=Cs(1781611),r=Cs(t,{transparent:!0,opacity:.62,depthWrite:!1}),a=new g(new et(.12,.14,.3,8),r);a.position.y=.2,e.add(a);const c=new g(new Wt(.055,8,6),Cs(16771496));c.position.y=.2,c.material.emissiveIntensity=1.6,e.add(c);for(let p=0;p<8;p++){const x=p/8*Math.PI*2,w=new g(new F(.014,.3,.014),o);w.position.set(Math.sin(x)*.128,.2,Math.cos(x)*.128),e.add(w)}const l=new g(new Gn(.15,.1,8),o);l.position.y=.4,e.add(l);const d=new g(new Wt(.03,8,6),o);d.position.y=.47,e.add(d);const h=new g(new et(.16,.17,.04,8),o);h.position.y=.03,e.add(h);const u=new g(new Fn(.05,.012,6,12),o);u.position.y=.53,e.add(u)}else if(i==="tea"){const o=new g(new et(.085,.058,.16,14),n);o.position.y=.1,e.add(o);const r=new g(new et(.078,.078,.06,14),Cs(8004624));r.position.y=.12,e.add(r);const a=new g(new et(.15,.15,.014,16),s);a.position.y=.007,e.add(a)}else if(i==="fez"){const o=new g(new et(.125,.15,.17,14),n);o.position.y=.085,e.add(o);const r=new g(new et(.125,.125,.012,14),s);r.position.y=.175,e.add(r);const a=new g(new et(.006,.006,.07,5),s);a.position.set(.02,.215,0),e.add(a);const c=new g(new Wt(.03,8,6),s);c.position.set(.02,.255,0),e.add(c)}else if(i==="rug"){const o=new g(new et(.11,.11,.5,14),n);o.rotation.z=Math.PI/2,o.position.y=.11,e.add(o),[-.25,.25].forEach(r=>{const a=new g(new et(.115,.115,.02,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.11,0),e.add(a)})}else if(i==="ball"){const o=new g(new Wt(.19,18,14),n);o.position.y=.19,e.add(o);const r=Cs(2367272);[[0,1,0],[.9,.35,.3],[-.8,.3,-.5],[.2,-.9,.35],[-.3,.2,.95]].forEach(([c,l,d])=>{const h=new g(new fl(.072,0),r),u=new H(c,l,d).normalize().multiplyScalar(.175);h.position.set(u.x,.19+u.y,u.z),e.add(h)})}else if(i==="cat"){const o=new g(new Si(.085,.14,4,10),n);o.position.y=.2,e.add(o);const r=new g(new Wt(.078,12,10),n);r.position.y=.36,e.add(r),[-1,1].forEach(l=>{const d=new g(new Gn(.032,.07,4),s);d.position.set(l*.045,.425,0),e.add(d)});const a=new g(new Fn(.07,.014,5,10,Math.PI*1.1),s);a.position.set(0,.13,-.07),a.rotation.set(Math.PI/2,0,.6),e.add(a);const c=new g(new F(.2,.05,.14),s);c.position.y=.025,e.add(c)}else if(i==="scroll"){const o=new g(new et(.05,.05,.4,14),n);o.rotation.z=Math.PI/2,o.position.y=.16,e.add(o),[-.2,.2].forEach(r=>{const a=new g(new et(.062,.062,.03,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.16,0),e.add(a)})}else if(i==="clock"){const o=new g(new et(.13,.13,.09,18),n);o.rotation.x=Math.PI/2,o.position.y=.18,e.add(o);const r=new g(new Ei(.105,20),Cs(16250086));r.position.set(0,.18,.048),e.add(r),[-1,1].forEach(a=>{const c=new g(new Wt(.042,10,8),s);c.position.set(a*.06,.3,0),e.add(c);const l=new g(new et(.012,.012,.05,6),s);l.position.set(a*.06,.03,.02),e.add(l)})}else if(i==="fan"){const o=new g(new et(.28,.28,.012,16,1,!1,-.5,1),n);o.rotation.x=Math.PI/2,o.position.y=.24,e.add(o);for(let r=0;r<5;r++){const a=new g(new F(.008,.27,.008),s),c=-.5+r/4*1;a.position.set(Math.sin(c)*.13,.11+Math.cos(c)*.13,0),a.rotation.z=-c,e.add(a)}}else if(i==="float"){const o=new g(new Wt(.17,18,14),n);o.position.y=.19,e.add(o);const r=new g(new Fn(.17,.013,6,18),s);r.position.y=.19,r.rotation.x=Math.PI/2,e.add(r)}else if(i==="drum"){const o=new g(new et(.16,.16,.2,16),n);o.position.y=.16,e.add(o);const r=new g(new et(.155,.155,.012,16),Cs(16250086));r.position.y=.265,e.add(r);const a=new g(new Fn(.16,.014,6,20),s);a.position.y=.26,a.rotation.x=Math.PI/2,e.add(a)}else if(i==="reel"){[-.03,.03].forEach(r=>{const a=new g(new et(.19,.19,.016,20),n);a.rotation.x=Math.PI/2,a.position.set(0,.22,r),e.add(a)});const o=new g(new et(.05,.05,.08,12),s);o.rotation.x=Math.PI/2,o.position.y=.22,e.add(o);for(let r=0;r<3;r++){const a=new g(new F(.3,.03,.012),s);a.position.y=.22,a.rotation.z=r/3*Math.PI,e.add(a)}}return e}let ro=null;function LS(i){try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;ro=ro||new t,ro.state==="suspended"&&ro.resume();const e=ro.currentTime;[880,1320].forEach((n,s)=>{const o=ro.createOscillator(),r=ro.createGain();o.type="sine",o.frequency.value=n*(1+i%12*.015);const a=e+s*.07;r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.16,a+.02),r.gain.exponentialRampToValueAtTime(1e-4,a+.34),o.connect(r),r.connect(ro.destination),o.start(a),o.stop(a+.36)})}catch{}}function DS({onPick:i,onAllFound:t}={}){const e=new Set,n=[],s=[];let o=0,r=!1;function a(w,f,m,y,v){const b=new qt;b.position.set(f,m,y);const C=IS(w.kind,w.color);C.scale.setScalar(.75),b.add(C);const I=[];C.traverse(k=>{k.isMesh&&k.material&&k.material.emissiveIntensity!==void 0&&I.push(k.material)});const P=new Rm(new Hh({map:i1(),color:w.color,transparent:!0,blending:Dr,depthWrite:!1,opacity:.32}));P.scale.setScalar(.8),P.position.y=.18,b.add(P),v.add(b);const B={def:w,group:b,glow:P,mats:I,baseY:m,phase:Math.random()*6.28,scene:v};return n.push(B),B}function c(w){w.scene.remove(w.group),w.group.traverse(m=>{m.isMesh&&m.geometry.dispose()});const f=n.indexOf(w);f>=0&&n.splice(f,1)}function l(w,f,m){const y=[];for(let v=0;v<14;v++){const b=new Rm(new Hh({map:i1(),color:m,transparent:!0,blending:Dr,depthWrite:!1,opacity:1})),C=Math.random()*Math.PI*2,I=.6+Math.random()*1.4;b.position.copy(f),b.scale.setScalar(.14+Math.random()*.1),b.userData.v=new H(Math.cos(C)*(.6+Math.random()),I,Math.sin(C)*(.6+Math.random())),w.add(b),y.push(b)}s.push({sprites:y,life:0})}function d(w){const f=w.group.position.clone();f.y+=.25;const m=w.scene,y=w.def.color;c(w),l(m,f,y),LS(e.size),e.has(w.def.id)||e.add(w.def.id),i&&i(w.def,e.size),e.size>=Va&&!r&&(r=!0,t&&t())}function h(w,f){$c.filter(m=>m.street).forEach(m=>{if(e.has(m.id))return;const y=f.places.get(m.street.near);if(!y)return;const v=y.entrance.x-y.center.x,b=y.entrance.z-y.center.z,C=Math.hypot(v,b)||1,I=v/C,P=b/C,B=y.entrance.x+I*2.6-P*m.street.side*3.4,k=y.entrance.z+P*2.6+I*m.street.side*3.4,_=(f.heightAt(B,k)||0)+.78;a(m,B,_,k,w)})}function u(w,f){$c.filter(m=>m.place===w).forEach(m=>{if(e.has(m.id)||n.some(C=>C.def.id===m.id))return;const y=f.bounds,v=m.side*Math.max(1.2,y.maxX-1.9),b=y.minZ+m.depth*(y.maxZ-y.minZ);a(m,v,.78,b,f.scene)})}function p(w,f,m){o+=w;for(let y=n.length-1;y>=0;y--){const v=n[y];if(!(v.scene===m))continue;v.group.position.y=v.baseY+Math.sin(o*1.7+v.phase)*.07,v.group.rotation.y+=w*.9;const C=.55+.45*Math.sin(o*2.4+v.phase);v.glow.scale.setScalar(.72+C*.3),v.glow.material.opacity=.22+C*.22;for(const B of v.mats)B.emissiveIntensity=.34+C*.42;const I=v.group.position.x-f.x,P=v.group.position.z-f.z;I*I+P*P<1.15*1.15&&d(v)}for(let y=s.length-1;y>=0;y--){const v=s[y];v.life+=w;const b=v.life/.85;for(const C of v.sprites)C.position.addScaledVector(C.userData.v,w),C.userData.v.y-=w*2.2,C.material.opacity=Math.max(0,1-b);if(b>=1){for(const C of v.sprites)C.parent&&C.parent.remove(C),C.material.dispose();s.splice(y,1)}}}function x(w){e.clear(),(w||[]).forEach(f=>e.add(f));for(let f=n.length-1;f>=0;f--)e.has(n[f].def.id)&&c(n[f]);r=e.size>=Va}return{addStreet:h,addInterior:u,update:p,setFound:x,get found(){return e},get count(){return e.size},get items(){return $c},live:n}}function US(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#2c5a72"),e.addColorStop(.5,"#356c85"),e.addColorStop(1,"#2a5468"),t.fillStyle=e,t.fillRect(0,0,256,256);for(let s=0;s<90;s++){const o=Math.random()*256,r=20+Math.random()*90,a=Math.random()*256;t.fillStyle=`rgba(255, 214, 160, ${.03+Math.random()*.09})`,t.fillRect(a,o,r,1.5+Math.random()*1.5)}const n=new Qe(i);return n.colorSpace=ve,n.wrapS=n.wrapT=Xe,n.repeat.set(18,18),n}function NS(){const i=new qt,t=new $t({color:7031342,roughness:.85}),e=new $t({color:14272676,roughness:.8}),n=new $t({color:15918797,roughness:.95,side:Ce,emissive:16767392,emissiveIntensity:.12}),s=new g(new F(2.2,.62,5.4),t);s.position.y=.2,i.add(s),[-1,1].forEach(p=>{const x=new g(new Gn(1.05,1.6,8,1,!1,0,Math.PI),t);x.rotation.x=-Math.PI/2,x.rotation.y=Math.PI/2,x.position.set(0,.2,p*3.4),i.add(x)});const o=new g(new F(1.9,.08,5),e);o.position.y=.52,i.add(o),[-1,1].forEach(p=>{const x=new g(new F(.1,.16,5.2),e);x.position.set(p*1.1,.6,0),i.add(x)});const r=new g(new et(.06,.08,6.4,8),t);r.position.set(0,3.6,-.6),i.add(r);const a=new g(new et(.045,.045,4.6,6),t);a.position.set(0,5.2,-.9),a.rotation.z=.42,a.rotation.x=-.12,i.add(a);const c=new g(new On,n),l=new On;l.setAttribute("position",new Ze([0,6,-1.1,0,1.3,-1.6,-2,2.4,-1],3)),l.setIndex([0,1,2]),l.computeVertexNormals(),c.geometry=l,i.add(c);const d=new g(new Wt(.14,10,8),new $t({color:16769968,emissive:16757575,emissiveIntensity:1.4}));d.position.set(0,1.5,-3),i.add(d);const h=new g(new et(.04,.04,.9,6),t);h.position.set(0,1,-3),i.add(h);const u=new Te(16763274,8,9,2);return u.position.set(0,1.6,-3),i.add(u),i}function FS({scene:i,dockX:t,groundHeight:e=0}){const n=new g(new Ee(300,340),new $t({map:US(),roughness:.35,metalness:.25,color:10405592}));n.rotation.x=-Math.PI/2,n.position.set(t+140,e-.35,0),i.add(n);const s=new $t({color:12428926,roughness:1}),o=new g(new F(4,1.1,60),s);o.position.set(t-2,e-.2,0),i.add(o);const r=new $t({color:8018490,roughness:.95}),a=new g(new F(14,.25,3.2),r);a.position.set(t+5,e+.35,0),i.add(a);for(let w=0;w<4;w++)[-1,1].forEach(f=>{const m=new g(new et(.13,.13,1.6,7),r);m.position.set(t+1.5+w*4,e+.1,f*1.5),i.add(m)});const c=NS();c.visible=!1,i.add(c);const l=new X1([new H(t+8,0,0),new H(t+26,0,6),new H(t+48,0,-18),new H(t+40,0,-52),new H(t+10,0,-46),new H(t+2,0,-8),new H(t+8,0,0)]);let d=0,h=!1;const u=42,p=new H,x=new H;return{get active(){return h},get dock(){return{x:t+5,z:0}},start(){h=!0,d=0,c.visible=!0,c.position.copy(l.getPoint(0)),c.position.y=e-.18},stop(){h=!1,c.visible=!1},update(w,f,m){if(!h)return null;d=Math.min(1,d+w/u),l.getPoint(d,p),l.getPoint(Math.min(1,d+.002),x),c.position.set(p.x,e-.18+Math.sin(performance.now()/900)*.04,p.z);const y=Math.atan2(x.x-p.x,x.z-p.z);c.rotation.y=y,c.rotation.z=Math.sin(performance.now()/1400)*.012;const v=new H(Math.sin(y),0,Math.cos(y)),b=c.position.y+.56;return f.position.set(p.x+v.x*.6,b,p.z+v.z*.6),f.rotation.y=y,m&&(m.position.set(p.x-v.x*1.1+v.z*.5,b,p.z-v.z*1.1-v.x*.5),m.rotation.y=y),d>=1?(h=!1,c.visible=!1,{done:!0}):{done:!1,progress:d}}}}await document.fonts.load("700 64px Tajawal").catch(()=>{});const nn=i=>document.getElementById(i),e2="emyworld3d.save.v1",Ds=i=>Number(i).toLocaleString("ar-EG",{useGrouping:!1}),pe={coins:0,love:0,stopsDone:0,visited:[],found:[],inside:null,introSeen:!1};let Pa=!1;const Hr=nn("game"),_s=new Zy({canvas:Hr,antialias:!0,powerPreference:"high-performance"});_s.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));_s.setSize(window.innerWidth,window.innerHeight);_s.outputColorSpace=ve;_s.toneMapping=f1;_s.toneMappingExposure=1.12;_s.shadowMap.enabled=!0;_s.shadowMap.type=h1;const ai=new ri(58,window.innerWidth/window.innerHeight,.1,500),tn=new Ki;tn.background=new ie(16238224);tn.fog=new Ai(16238224,110,420);const Fa=new H(-.62,.3,-.72).normalize(),n2=new g(new Wt(320,32,20),new us({side:ci,depthWrite:!1,uniforms:{top:{value:new ie(3878758)},mid:{value:new ie(13197662)},low:{value:new ie(16758906)},bot:{value:new ie(16769200)},sunDir:{value:Fa}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      }`}));tn.add(n2);const rl=new g(new Ei(7,32),new Qt({color:16774351,transparent:!0,opacity:.95,fog:!1,depthWrite:!1})),al=new g(new Ei(15,32),new Qt({color:16756838,transparent:!0,opacity:.16,fog:!1,depthWrite:!1,blending:Dr}));rl.renderOrder=-2;al.renderOrder=-3;tn.add(al);tn.add(rl);const OS=new Ji(16769725,11044703,1.75);tn.add(OS);const jn=new Yo(16761466,2.4);jn.position.copy(Fa).multiplyScalar(90);jn.castShadow=!0;jn.shadow.mapSize.set(1024,1024);jn.shadow.camera.left=-42;jn.shadow.camera.right=42;jn.shadow.camera.top=42;jn.shadow.camera.bottom=-42;jn.shadow.camera.near=1;jn.shadow.camera.far=220;jn.shadow.bias=-8e-4;jn.shadow.normalBias=.04;tn.add(jn);tn.add(jn.target);const i2=new Yo(10467040,.5);i2.position.set(30,18,40);tn.add(i2);const s2=new Yo(16760970,.95);s2.position.set(34,26,88);tn.add(s2);const Gh=new qt,BS=new Qt({color:8215122,fog:!0}),s1=new Qt({color:6702399,fog:!0});for(let i=0;i<120;i++){const t=i/120*Math.PI*2+.11;if(Math.abs(Math.sin(t))<.2)continue;const e=260+i*29%9*18,n=8+i*37%22,s=9+i*13%16,o=new g(new F(s,n,s),i%3===0?s1:BS);if(o.position.set(Math.cos(t)*e,n/2-1.5,Math.sin(t)*e),o.rotation.y=-t,Gh.add(o),i%7===0){const r=new g(new et(.9,1.5,n+14,8),s1);r.position.set(Math.cos(t)*e+6,(n+14)/2-1.5,Math.sin(t)*e),Gh.add(r)}}tn.add(Gh);const cn=oS(tn),$o=DS({onPick:(i,t)=>{pe.found.push(i.id),_o(),Ti(),Os(`وجدت ${i.name} — ${Ds(t)} من ${Ds(Va)}`,3e3)},onAllFound:()=>{pe.unlockedRide=!0,Ti(),Os("لقيت التلاتة عشر كلهم! الفلوكة بقت مستنياك عند المرسى",5200)}});function mu(i,{cast:t=!0}={}){i.traverse(e=>{if(!e.isMesh||e.name==="ground")return;(Array.isArray(e.material)?e.material:[e.material]).some(s=>s&&s.isMeshStandardMaterial)&&(e.castShadow=t,e.receiveShadow=!0)})}mu(tn);await Promise.race([cn.ready,new Promise(i=>setTimeout(i,5e3))]);$o.addStreet(tn,cn);let Wh=-1/0;cn.places.forEach(i=>{Wh=Math.max(Wh,i.center.x)});const Ga=FS({scene:tn,dockX:Wh+18}),zt=t2({height:1.49,girl:!1,skin:15318679,hair:4861984,top:8366296,lower:4082795,shoe:6243376}),ge=t2({height:1.42,girl:!0,skin:15977124,hair:5978662,top:15312814,lower:15312814,shoe:8014386,bag:9133628,hairLength:.15});tn.add(zt.root);tn.add(ge.root);mu(zt.root);mu(ge.root);const cl=Math.PI/2,cs=new H(-20,.06,0);zt.root.position.copy(cs);zt.root.rotation.y=cl;ge.root.position.set(cs.x+1.2,.12,cs.z+1.6);const Vo=new qt,_l=new g(new Fn(1.6,.1,8,30),new Qt({color:16767370,transparent:!0,opacity:.95}));_l.rotation.x=-Math.PI/2;_l.position.y=.16;const gu=new g(new et(.8,.8,8,14,1,!0),new Qt({color:16767370,transparent:!0,opacity:.14,side:Ce,depthWrite:!1}));gu.position.y=4;Vo.add(_l,gu);tn.add(Vo);const be={yaw:cl+Math.PI,pitch:.33,dist:10.5},pn=new H(cs.x,1.2,cs.z);let o2=-10,Ir="third";const Wi=new URLSearchParams(location.search);if(Wi.has("px")){const i=parseFloat(Wi.get("px")),t=parseFloat(Wi.get("pz")),e=cn.heightAt(i,t);zt.root.position.set(i,e,t),ge.root.position.set(i+1.3,e,t+1.7),be.yaw=parseFloat(Wi.get("yaw")||"0"),be.pitch=parseFloat(Wi.get("pitch")||"0.33"),be.dist=parseFloat(Wi.get("dist")||"10.5"),pn.set(i,1.2,t),Wi.has("pyaw")&&(zt.root.rotation.y=parseFloat(Wi.get("pyaw")))}const o1=Wi.has("pyaw")?parseFloat(Wi.get("pyaw")):null;function Jd(i){for(const t of cn.colliders)if(i.x>t.minX-.4&&i.x<t.maxX+.4&&i.z>t.minZ-.4&&i.z<t.maxZ+.4)return!0;return!1}const Fc={x:-14.45,z:-28.2},zS={living:{pos:[.2,1.55,1.9],target:[0,1.05,-6.2]},living_back:{pos:[5,1.55,-2.4],target:[-2,1.1,-6.6]},bedroom:{pos:[1.6,1.5,-10.7],target:[-5.2,1,-11.3]},bedroom_back:{pos:[-6.6,1.6,-12.6],target:[1.2,1.1,-9.8]},kitchen:{pos:[1.9,1.55,-7.9],target:[7.4,.95,-10.9]},kitchen_back:{pos:[6.2,1.55,-13.3],target:[2.2,1,-8.2]},bathroom:{pos:[-.9,1.6,-7.2],target:[-1.4,1.05,-9.6]},bathroom_in:{pos:[.3,1.6,-9.4],target:[-2.3,1.05,-7.4]},hall:{pos:[-3.6,1.6,6.5],target:[-7.4,1.35,4.7]},hall_back:{pos:[-5,1.6,4.2],target:[-3.3,1.5,7.9]},stairs:{pos:[1.2,1.7,-1],target:[6.8,3,-6]},emy_room:{pos:[6.9,5.5,-7.7],target:[6.2,5,-13.3]},emy_room_back:{pos:[4.5,5.5,-9],target:[1.4,5,-13.6]},emy_room_ward:{pos:[7.4,5.5,-11.2],target:[1.2,5,-7.4]},terrace:{pos:[0,5.4,-7.6],target:[-6,5,-11]},terrace_back:{pos:[-7.4,6.4,-7.7],target:[-2.8,5.1,-13.2]}};window.__views=Object.fromEntries(Object.entries(zS).map(([i,t])=>[i,{pos:[t.pos[0]+Fc.x,t.pos[1],t.pos[2]+Fc.z],target:[t.target[0]+Fc.x,t.target[1],t.target[2]+Fc.z]}]));window.__setView=i=>{const t=window.__views[i];return t?(window.__freeCam=t,i):"no view named "+i+"; have "+Object.keys(window.__views).join(",")};window.__clearView=()=>(window.__freeCam=null,"follow");function kS(i){if(window.__freeCam){const r=window.__freeCam;ai.position.set(r.pos[0],r.pos[1],r.pos[2]),ai.lookAt(r.target[0],r.target[1],r.target[2]),zt.root.visible=!1,ge.root.visible=!1;return}if(Ir==="first"){const r=zt.root.position.clone();r.y+=1.62;const a=new H(Math.sin(zt.root.rotation.y),0,Math.cos(zt.root.rotation.y));r.addScaledVector(a,.14),ai.position.copy(r);const c=new H(-Math.sin(be.yaw)*Math.cos(be.pitch),-Math.sin(be.pitch),-Math.cos(be.yaw)*Math.cos(be.pitch));ai.lookAt(r.clone().add(c)),zt.root.visible=!1;return}zt.root.visible=!0;const t=(cn.interiors||[]).find(r=>pn.x>r.minX&&pn.x<r.maxX&&pn.z>r.minZ&&pn.z<r.maxZ),e=t?Math.min(be.dist,4.4):be.dist,n=new H(Math.sin(be.yaw)*Math.cos(be.pitch),Math.sin(be.pitch),Math.cos(be.yaw)*Math.cos(be.pitch)).multiplyScalar(e);let s=pn.clone().add(n);if(Wo==="street"){const r=n.clone().normalize();let a=null;for(let c=.22;c<=1.0001;c+=.04){const l=pn.clone().add(r.clone().multiplyScalar(e*c));if(Jd(l))break;a=l}a?s=a:(s=pn.clone().add(r.clone().multiplyScalar(e*.22)),s.y=pn.y+.9)}if(s.y=Math.max(s.y,1),t&&(s.x=Ls.clamp(s.x,t.minX+.45,t.maxX-.45),s.z=Ls.clamp(s.z,t.minZ+.45,t.maxZ-.45),s.y=Math.min(s.y,t.ceilY-.3)),Wo==="interior"&&Zi){const r=Zi.bounds,a=Ls.clamp(s.x,r.minX+.4,r.maxX-.4),c=Ls.clamp(s.z,r.minZ+.4,r.maxZ-.4),l=Math.hypot(s.x-a,s.z-c);s.x=a,s.z=c,s.y=Math.min(s.y+l*.45,3.9)}if(Jd(s)){const r=s.clone().sub(pn),a=r.length();if(a>.001){r.divideScalar(a);for(let c=a;c>.5;c-=.15){const l=pn.clone().add(r.clone().multiplyScalar(c));if(!Jd(l)){s=l;break}}}}const o=1-Math.pow(.0015,i);ai.position.lerp(s,o),ai.lookAt(pn)}const Ns={x:0,y:0,active:!1},Xi=new Set,Lr=nn("joyBase"),HS=nn("joyKnob");let ll=null,Xh={x:0,y:0};const Ra=46;function r2(i,t){HS.style.transform=`translate(${i}px, ${t}px)`}Lr.addEventListener("pointerdown",i=>{ll=i.pointerId;const t=Lr.getBoundingClientRect();Xh={x:t.left+t.width/2,y:t.top+t.height/2},Lr.setPointerCapture(i.pointerId),c2(i),i.preventDefault()});Lr.addEventListener("pointermove",i=>{i.pointerId===ll&&c2(i)});function a2(i){i.pointerId===ll&&(ll=null,Ns.x=0,Ns.y=0,Ns.active=!1,r2(0,0))}Lr.addEventListener("pointerup",a2);Lr.addEventListener("pointercancel",a2);function c2(i){let t=i.clientX-Xh.x,e=i.clientY-Xh.y;const n=Math.hypot(t,e);n>Ra&&(t=t/n*Ra,e=e/n*Ra),r2(t,e),Ns.x=t/Ra,Ns.y=-e/Ra,Ns.active=!0}let Wa=null,Zc={x:0,y:0};Hr.addEventListener("pointerdown",i=>{Wa=i.pointerId,Zc={x:i.clientX,y:i.clientY},Hr.setPointerCapture(i.pointerId)});Hr.addEventListener("pointermove",i=>{if(i.pointerId!==Wa)return;const t=i.clientX-Zc.x,e=i.clientY-Zc.y;Zc={x:i.clientX,y:i.clientY},be.yaw-=t*.006,be.pitch=Ls.clamp(be.pitch+e*.004,.08,1),o2=performance.now()/1e3});Hr.addEventListener("pointerup",i=>{i.pointerId===Wa&&(Wa=null)});Hr.addEventListener("pointercancel",()=>{Wa=null});window.addEventListener("keydown",i=>Xi.add(i.key.toLowerCase()));window.addEventListener("keyup",i=>Xi.delete(i.key.toLowerCase()));function VS(i,t,e){for(const n of e){const s=n.minX-t,o=n.maxX+t,r=n.minZ-t,a=n.maxZ+t;if(i.x>s&&i.x<o&&i.z>r&&i.z<a){const c=i.x-s,l=o-i.x,d=i.z-r,h=a-i.z,u=Math.min(c,l,d,h);u===c?i.x=s:u===l?i.x=o:u===d?i.z=r:i.z=a}}}let r1=null;function Os(i,t=3600){const e=nn("toast");e.textContent=i,e.classList.remove("hidden"),clearTimeout(r1),r1=setTimeout(()=>e.classList.add("hidden"),t)}function _o(){nn("coins").textContent=Ds(pe.coins),nn("stops").textContent=`محطة ${Ds(pe.stopsDone)} / ١٣`;const i=pe.love>=15?3:pe.love>=10?2:pe.love>=5?1:0;nn("love").textContent=`القرب: ${as.loveTiers[i]}`,nn("found").textContent=`${Ds(pe.found.length)} / ${Ds(Va)}`}function po(i,t){const e=nn("actionBtn");if(!i){e.classList.add("hidden"),e.onclick=null;return}e.textContent=i,e.classList.remove("hidden"),e.onclick=t}function Ti(){if(Pa)try{localStorage.setItem(e2,JSON.stringify({v:1,coins:pe.coins,love:pe.love,stopsDone:pe.stopsDone,visited:pe.visited,found:pe.found,x:zt.root.position.x,z:zt.root.position.z,inside:pe.inside,cam:Ir,introSeen:pe.introSeen,savedAt:Date.now()}))}catch{}}function GS(){try{const i=localStorage.getItem(e2);if(!i)return null;const t=JSON.parse(i);return!t||t.v!==1?null:t}catch{return null}}function WS(i){pe.coins=i.coins||0,pe.love=i.love||0,pe.stopsDone=i.stopsDone||0,pe.visited=Array.isArray(i.visited)?i.visited.slice():[],pe.found=Array.isArray(i.found)?i.found.slice():[],$o.setFound(pe.found),pe.introSeen=!!i.introSeen,i.cam&&d2(i.cam,!0),typeof i.x=="number"&&typeof i.z=="number"&&(zt.root.position.set(i.x,cn.heightAt(i.x,i.z),i.z),ge.root.position.set(i.x+1.2,cn.heightAt(i.x+1.2,i.z+1.4),i.z+1.4),pn.set(i.x,1.2,i.z)),_o(),i.inside&&fu(i.inside)&&xu(i.inside,!0)}function XS(){pe.coins=0,pe.love=0,pe.stopsDone=0,pe.visited=[],pe.found=[],$o.setFound([]),zt.root.position.copy(cs),ge.root.position.set(cs.x+1.2,.12,cs.z+1.6),pn.set(cs.x,1.2,cs.z),zt.root.rotation.y=cl,be.yaw=cl+Math.PI,_o()}function a1({title:i,lines:t=[],buttons:e=[]}){nn("ovTitle").textContent=i;const n=nn("ovLines");n.innerHTML="",t.forEach(o=>{const r=document.createElement("p");r.className="line",r.textContent=o,n.appendChild(r)});const s=nn("ovButtons");s.innerHTML="",e.forEach(o=>{const r=document.createElement("button");r.className=o.cls||"primary",r.textContent=o.label,r.onclick=o.onClick,s.appendChild(r)}),nn("overlay").classList.remove("hidden")}function Oc(){nn("overlay").classList.add("hidden")}function qS(){const i=nn("placesList");i.innerHTML="";let t=null,e=null;if(pe.inside)t=pe.inside,e="in";else{let s=1/0;fo.forEach(o=>{const r=cn.places.get(o.id);if(!r)return;const a=Math.hypot(r.entrance.x-zt.root.position.x,r.entrance.z-zt.root.position.z);a<s&&(s=a,t=o.id)}),e=s<3?"in":"near"}let n=null;if(fo.forEach(s=>{const o=s.id===t,r=document.createElement("button");r.className="place-item"+(pe.visited.includes(s.id)?" done":"")+(o?e==="in"?" here":" near":""),o&&(n=r);const a=document.createElement("span");if(a.textContent=s.name,o){const l=document.createElement("span");l.className="hereTag",l.textContent=e==="in"?"إنت هنا":"أقرب مكان ليك",a.appendChild(l)}const c=document.createElement("span");c.className="num",c.textContent=s.tour?Ds(s.tour):"•",r.appendChild(a),r.appendChild(c),r.onclick=()=>{nn("placesPanel").classList.add("hidden"),pe.inside&&xl(!0);const l=cn.places.get(s.id);zt.root.position.set(l.entrance.x,cn.heightAt(l.entrance.x,l.entrance.z),l.entrance.z),ge.root.position.set(l.entrance.x+1.5,.12,l.entrance.z+1.6),pn.set(l.entrance.x,1.2,l.entrance.z),_u(l,l.entrance.x,l.entrance.z),Os(s.blurb,5200),Ti()},i.appendChild(r)}),n){const s=i.getBoundingClientRect(),o=n.getBoundingClientRect();(o.top<s.top||o.bottom>s.bottom)&&(i.scrollTop+=o.top-s.top-i.clientHeight/2+o.height/2)}}nn("placesBtn").onclick=()=>{nn("placesPanel").classList.remove("hidden"),qS()};nn("closePlaces").onclick=()=>nn("placesPanel").classList.add("hidden");const jd=new Map;let Zi=null,Wo="street";function _u(i,t,e){const n=i.center.x-t,s=i.center.z-e;!n&&!s||(zt.root.rotation.y=Math.atan2(n,s),be.yaw=Math.atan2(-n,-s))}function xu(i,t=!1){const e=fu(i);if(!e)return;if(!jd.has(i)){const s=PS(e);$o.addInterior(i,s),jd.set(i,s)}const n=jd.get(i);Zi=n,Wo="interior",pe.inside=i,tn.remove(zt.root),tn.remove(ge.root),tn.remove(Vo),n.scene.add(zt.root),n.scene.add(ge.root),zt.root.position.set(0,0,1.6),zt.root.rotation.y=Math.PI,ge.root.position.set(1.7,0,2.7),pn.set(0,1.6,1.6),be.dist=n.camDist||11,be.yaw=0,be.pitch=.33,nn("exitBtn").classList.remove("hidden"),po(null),t||Os(e.blurb,4200),Ti()}function xl(i=!1){const t=pe.inside;if(!t)return;const e=cn.places.get(t);Zi.scene.remove(zt.root),Zi.scene.remove(ge.root),tn.add(zt.root),tn.add(ge.root),tn.add(Vo),zt.root.position.set(e.entrance.x,cn.heightAt(e.entrance.x,e.entrance.z),e.entrance.z+2.2),ge.root.position.set(e.entrance.x+1.5,.12,e.entrance.z+2.4),pn.set(e.entrance.x,1.2,e.entrance.z),_u(e,e.entrance.x,e.entrance.z+2.2),be.dist=11,Wo="street",pe.inside=null,Zi=null,nn("exitBtn").classList.add("hidden"),po(null),i||Ti()}nn("exitBtn").onclick=()=>xl(!1);function l2(){Ga.active||(Wo==="interior"&&xl(!0),Ga.start(),be.yaw=-Math.PI/2,be.pitch=.26,be.dist=9.5,Os("الفلوكة بقت ليك — اتفرج على البلد من المية",4600))}function YS(){const i=cn.places.get("nile");i&&(zt.root.position.set(i.entrance.x,cn.heightAt(i.entrance.x,i.entrance.z),i.entrance.z+2.2),ge.root.position.set(i.entrance.x+1.5,.12,i.entrance.z+2.4),pn.set(i.entrance.x,1.2,i.entrance.z),_u(i,i.entrance.x,i.entrance.z+2.2),be.dist=11,Os("وصلنا المرسى تاني",3600),Ti())}function d2(i,t){Ir=i==="first"?"first":"third",zt.root.visible=Ir==="third",nn("camBtn").textContent=Ir==="third"?"أول شخص":"خلف الشخص",t||Ti()}nn("camBtn").onclick=()=>d2(Ir==="third"?"first":"third",!1);function $S(){return zM.find(i=>!pe.visited.includes(i.id))||null}function ZS(i){if(pe.visited.includes(i.id))return;pe.visited.push(i.id),pe.stopsDone=pe.visited.length,pe.coins+=5,_o();const t=13-pe.stopsDone;Os(`محطة ${Ds(i.tour)}: ${i.name} — ٥ عملات${t>0?` · فاضل ${Ds(t)}`:" · خلصت الجولة!"}`,4200),Ti()}const co=new H;let c1=0,Bc=0,Qd=0;function h2(){let i=Ns.x,t=Ns.y,e=Math.hypot(i,t);return e<.12&&(i=(Xi.has("d")||Xi.has("arrowright")?1:0)-(Xi.has("a")||Xi.has("arrowleft")?1:0),t=(Xi.has("w")||Xi.has("arrowup")?1:0)-(Xi.has("s")||Xi.has("arrowdown")?1:0),e=Math.hypot(i,t)),{ix:i,iy:t,mag:e}}function Oa(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}function Kc(i,t,e,n,s,o){i.root.position.x+=t.x*e*n,i.root.position.z+=t.z*e*n,VS(i.root.position,.34,s),i.root.position.y=o(i.root.position.x,i.root.position.z);const r=Math.atan2(t.x,t.z);i.root.rotation.y=Oa(i.root.rotation.y,r,Math.min(1,n*12))}function KS(i){const{ix:t,iy:e,mag:n}=h2(),s=n>.12;let o=!1;if(s){const l=t/n,d=e/n,h=new H(-Math.sin(be.yaw),0,-Math.cos(be.yaw)),u=new H(Math.cos(be.yaw),0,-Math.sin(be.yaw));co.copy(h).multiplyScalar(d).add(u.clone().multiplyScalar(l)).normalize(),o=n>.86||Xi.has("shift");const p=o?5.2:2.3;Kc(zt,co,p,i,cn.colliders,cn.heightAt),zt.play(o?"run":"walk"),zt.mixer.timeScale=Ls.clamp(p/(o?3.23:1.6),.7,1.9),Qd+=p*i,performance.now()/1e3-o2>1.1&&(be.yaw=Oa(be.yaw,zt.root.rotation.y+Math.PI,Math.min(1,i*1.4)));const x=new H(-co.x,0,-co.z).multiplyScalar(.35),w=new H(co.z,0,-co.x).multiplyScalar(.5),f=zt.root.position.clone().add(x).add(w),m=f.clone().sub(ge.root.position);m.y=0;const y=m.length();if(y>14)ge.root.position.set(f.x,zt.root.position.y,f.z),ge.play("idle");else if(y>.35){const v=m.normalize(),b=Math.min(p*1.15,6.2);Kc(ge,v,b,i,cn.colliders,cn.heightAt),ge.play(o?"run":"walk"),ge.mixer.timeScale=ge.current==="run"?1.05:.95+Math.min(n,1)*.35}else ge.play("idle"),ge.root.rotation.y=Oa(ge.root.rotation.y,zt.root.rotation.y,Math.min(1,i*4));Bc+=i,Bc>17&&(Bc=0,Os(as.emyLines[c1%as.emyLines.length],4200),c1+=1)}else{zt.play("idle");const l=new H(Math.sin(zt.root.rotation.y),0,Math.cos(zt.root.rotation.y)),d=zt.root.position.clone().add(l.clone().multiplyScalar(-.35)).add(new H(l.z,0,-l.x).multiplyScalar(.5)),h=d.clone().sub(ge.root.position);h.y=0;const u=h.length();if(u>8)ge.root.position.set(d.x,zt.root.position.y,d.z),ge.root.rotation.y=zt.root.rotation.y,ge.play("idle");else if(u>.26){const p=h.normalize();Kc(ge,p,1.9,i,cn.colliders,cn.heightAt),ge.play("walk"),ge.mixer.timeScale=1.15}else ge.play("idle"),ge.root.rotation.y=Oa(ge.root.rotation.y,zt.root.rotation.y,Math.min(1,i*4));Bc=0}pn.lerp(new H(zt.root.position.x,zt.root.position.y+1.25,zt.root.position.z),Math.min(1,i*8));const r=$S();if(r){const l=cn.places.get(r.id);Vo.position.set(l.entrance.x,.12,l.entrance.z);const d=1+Math.sin(Qd*1.6)*.06;_l.scale.setScalar(d),gu.material.opacity=.1+Math.sin(Qd*1.6)*.03,Vo.visible=!0}else Vo.visible=!1;let a=null,c=1e9;for(const l of fo){const d=cn.places.get(l.id),h=Math.hypot(d.entrance.x-zt.root.position.x,d.entrance.z-zt.root.position.z);h<12&&h<c&&(c=h,a={place:l,spot:d})}a?(c<9&&ZS(a.place),a.place.id==="villa"?po(null):po(a.place.enterLabel,()=>xu(a.place.id))):po(null),$o.update(i,zt.root.position,tn),cn.update(i)}function JS(i){const{ix:t,iy:e,mag:n}=h2();if(n>.12){const c=t/n,l=e/n,d=new H(-Math.sin(be.yaw),0,-Math.cos(be.yaw)),h=new H(Math.cos(be.yaw),0,-Math.sin(be.yaw));co.copy(d).multiplyScalar(l).add(h.clone().multiplyScalar(c)).normalize();const u=2.4,p=zt.root.position.clone();Kc(zt,co,u,i,[],()=>0);const x=Zi.bounds;zt.root.position.x=Ls.clamp(zt.root.position.x,x.minX,x.maxX),zt.root.position.z=Ls.clamp(zt.root.position.z,x.minZ,x.maxZ-1.6),zt.play("walk"),zt.mixer.timeScale=Ls.clamp(u/1.6,.7,1.9);const w=p.clone().sub(ge.root.position);if(w.y=0,w.length()>.5){const f=w.normalize();ge.root.position.addScaledVector(f,Math.min(u*1.1,4)*i),ge.root.rotation.y=Oa(ge.root.rotation.y,Math.atan2(f.x,f.z),Math.min(1,i*10)),ge.play("walk")}else ge.play("idle")}else zt.play("idle"),ge.play("idle");pn.lerp(new H(zt.root.position.x,zt.root.position.y+1.15,zt.root.position.z),Math.min(1,i*8));const o=Zi.hotspot,r=Math.hypot(zt.root.position.x-o.x,zt.root.position.z-o.z),a=fu(pe.inside);r<o.r+.8?pe.inside==="nile"&&pe.found.length>=Va?po("اركب الفلوكة",()=>l2()):po(a.hotspotLabel,()=>{pe.coins+=2,pe.love+=1,_o(),Os(`${a.hotspotLabel} — +٢ عملة`,3200),Ti()}):po(as.exit,()=>xl(!1)),$o.update(i,zt.root.position,Zi.scene),Zi.update(i)}const jS=new EM;let l1=!1;function u2(){const i=Math.min(jS.getDelta(),.05);if(Ga.active){const e=Ga.update(i,zt.root,ge.root);pn.lerp(new H(zt.root.position.x,zt.root.position.y+1.15,zt.root.position.z),Math.min(1,i*8)),zt.play("idle"),ge.play("idle"),e&&e.done&&YS()}else Wo==="street"?KS(i):JS(i);o1!==null&&(zt.root.rotation.y=o1),kS(i),zt.mixer.update(i),ge.mixer.update(i);const t=zt.root.position;jn.position.copy(t).addScaledVector(Fa,90),jn.target.position.copy(t),jn.target.updateMatrixWorld(),n2.position.copy(ai.position),al.position.copy(ai.position).addScaledVector(Fa,300),rl.position.copy(ai.position).addScaledVector(Fa,300),al.lookAt(ai.position),rl.lookAt(ai.position),_s.render(Wo==="street"?tn:Zi.scene,ai),l1||(l1=!0,nn("loading").classList.add("hidden"),QS()),requestAnimationFrame(u2)}function QS(){if(Wi.has("px")){Oc(),pe.introSeen=!0,Pa=!0,_o();return}const i=GS();i&&i.introSeen?a1({title:as.resume,lines:[],buttons:[{label:as.resumeYes,cls:"primary",onClick:()=>{Oc(),Pa=!0,WS(i)}},{label:as.resumeNo,cls:"ghost",onClick:()=>{Oc(),XS(),pe.introSeen=!0,Pa=!0,Ti()}}]}):a1({title:as.title,lines:as.intro,buttons:[{label:as.start,cls:"primary",onClick:()=>{Oc(),pe.introSeen=!0,Pa=!0,Ti()}}]}),_o()}window.__dbg={player:zt,emy:ge,cam:be,camera:ai,scene:tn,renderer:_s,input:Ns,enterPlace:xu,collectibles:$o,ride:Ga,startRide:l2,state:pe,exitPlace:typeof exitPlace=="function"?exitPlace:null};window.addEventListener("resize",()=>{ai.aspect=window.innerWidth/window.innerHeight,ai.updateProjectionMatrix(),_s.setSize(window.innerWidth,window.innerHeight)});document.addEventListener("visibilitychange",()=>{document.hidden&&Ti()});window.addEventListener("pagehide",Ti);_o();u2();
