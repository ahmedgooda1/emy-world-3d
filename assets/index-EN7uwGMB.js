(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const o of s)if(o.type==="childList")for(const r of o.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&n(r)}).observe(document,{childList:!0,subtree:!0});function e(s){const o={};return s.integrity&&(o.integrity=s.integrity),s.referrerPolicy&&(o.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?o.credentials="include":s.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function n(s){if(s.ep)return;s.ep=!0;const o=e(s);fetch(s.href,o)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Ql="169",i0=0,au=1,s0=2,Ff=1,Of=2,Oi=3,gs=0,kn=1,nn=2,us=0,So=1,Ro=2,cu=3,lu=4,o0=5,Os=100,r0=101,a0=102,c0=103,l0=104,d0=200,h0=201,u0=202,f0=203,cl=204,ll=205,p0=206,m0=207,g0=208,_0=209,v0=210,x0=211,y0=212,w0=213,M0=214,dl=0,hl=1,ul=2,Co=3,fl=4,pl=5,ml=6,gl=7,Bf=0,S0=1,b0=2,fs=0,E0=1,T0=2,A0=3,zf=4,R0=5,C0=6,P0=7,kf=300,Po=301,Io=302,_l=303,vl=304,Ba=306,Ke=1e3,vn=1001,xl=1002,si=1003,I0=1004,Ur=1005,fi=1006,vc=1007,zs=1008,Wi=1009,Hf=1010,Vf=1011,yr=1012,td=1013,Hs=1014,Bi=1015,Oo=1016,ed=1017,nd=1018,Lo=1020,Gf=35902,Wf=1021,Xf=1022,mi=1023,qf=1024,Yf=1025,bo=1026,Do=1027,$f=1028,id=1029,Kf=1030,sd=1031,od=1033,fa=33776,pa=33777,ma=33778,ga=33779,yl=35840,wl=35841,Ml=35842,Sl=35843,bl=36196,El=37492,Tl=37496,Al=37808,Rl=37809,Cl=37810,Pl=37811,Il=37812,Ll=37813,Dl=37814,Ul=37815,Nl=37816,Fl=37817,Ol=37818,Bl=37819,zl=37820,kl=37821,_a=36492,Hl=36494,Vl=36495,Zf=36283,Gl=36284,Wl=36285,Xl=36286,L0=2200,D0=2201,U0=2202,Ea=2300,ql=2301,xc=2302,yo=2400,wo=2401,Ta=2402,rd=2500,N0=2501,F0=3200,O0=3201,Jf=0,B0=1,hs="",Se="srgb",xs="srgb-linear",ad="display-p3",za="display-p3-linear",Aa="linear",Qe="srgb",Ra="rec709",Ca="p3",eo=7680,du=519,z0=512,k0=513,H0=514,jf=515,V0=516,G0=517,W0=518,X0=519,Yl=35044,hu="300 es",zi=2e3,Pa=2001;class Ws{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const o=s.indexOf(e);o!==-1&&s.splice(o,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let o=0,r=s.length;o<r;o++)s[o].call(this,t);t.target=null}}}const Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let uu=1234567;const fr=Math.PI/180,Uo=180/Math.PI;function Mi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function _n(i,t,e){return Math.max(t,Math.min(e,i))}function cd(i,t){return(i%t+t)%t}function q0(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Y0(i,t,e){return i!==t?(e-i)/(t-i):0}function pr(i,t,e){return(1-e)*i+e*t}function $0(i,t,e,n){return pr(i,t,1-Math.exp(-e*n))}function K0(i,t=1){return t-Math.abs(cd(i,t*2)-t)}function Z0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function J0(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function j0(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Q0(i,t){return i+Math.random()*(t-i)}function tm(i){return i*(.5-Math.random())}function em(i){i!==void 0&&(uu=i);let t=uu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function nm(i){return i*fr}function im(i){return i*Uo}function sm(i){return(i&i-1)===0&&i!==0}function om(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function rm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function am(i,t,e,n,s){const o=Math.cos,r=Math.sin,a=o(e/2),c=r(e/2),l=o((t+n)/2),d=r((t+n)/2),u=o((t-n)/2),h=r((t-n)/2),f=o((n-t)/2),g=r((n-t)/2);switch(s){case"XYX":i.set(a*d,c*u,c*h,a*l);break;case"YZY":i.set(c*h,a*d,c*u,a*l);break;case"ZXZ":i.set(c*u,c*h,a*d,a*l);break;case"XZX":i.set(a*d,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*d,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function pi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const ki={DEG2RAD:fr,RAD2DEG:Uo,generateUUID:Mi,clamp:_n,euclideanModulo:cd,mapLinear:q0,inverseLerp:Y0,lerp:pr,damp:$0,pingpong:K0,smoothstep:Z0,smootherstep:J0,randInt:j0,randFloat:Q0,randFloatSpread:tm,seededRandom:em,degToRad:nm,radToDeg:im,isPowerOfTwo:sm,ceilPowerOfTwo:om,floorPowerOfTwo:rm,setQuaternionFromProperEuler:am,normalize:ze,denormalize:pi};class kt{constructor(t=0,e=0){kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(_n(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),o=this.x-t.x,r=this.y-t.y;return this.x=o*n-r*s+t.x,this.y=o*s+r*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ye{constructor(t,e,n,s,o,r,a,c,l){ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l)}set(t,e,n,s,o,r,a,c,l){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=o,d[5]=c,d[6]=n,d[7]=r,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[3],c=n[6],l=n[1],d=n[4],u=n[7],h=n[2],f=n[5],g=n[8],v=s[0],p=s[3],m=s[6],x=s[1],w=s[4],T=s[7],L=s[2],I=s[5],P=s[8];return o[0]=r*v+a*x+c*L,o[3]=r*p+a*w+c*I,o[6]=r*m+a*T+c*P,o[1]=l*v+d*x+u*L,o[4]=l*p+d*w+u*I,o[7]=l*m+d*T+u*P,o[2]=h*v+f*x+g*L,o[5]=h*p+f*w+g*I,o[8]=h*m+f*T+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*r*d-e*a*l-n*o*d+n*a*c+s*o*l-s*r*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],u=d*r-a*l,h=a*c-d*o,f=l*o-r*c,g=e*u+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-d*n)*v,t[2]=(a*n-s*r)*v,t[3]=h*v,t[4]=(d*e-s*c)*v,t[5]=(s*o-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(r*e-n*o)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,o,r,a){const c=Math.cos(o),l=Math.sin(o);return this.set(n*c,n*l,-n*(c*r+l*a)+r+t,-s*l,s*c,-s*(-l*r+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(yc.makeScale(t,e)),this}rotate(t){return this.premultiply(yc.makeRotation(-t)),this}translate(t,e){return this.premultiply(yc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const yc=new ye;function Qf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cm(){const i=wr("canvas");return i.style.display="block",i}const fu={};function va(i){i in fu||(fu[i]=!0,console.warn(i))}function lm(i,t,e){return new Promise(function(n,s){function o(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(o,e);break;default:n()}}setTimeout(o,e)})}function dm(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function hm(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const pu=new ye().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),mu=new ye().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Qo={[xs]:{transfer:Aa,primaries:Ra,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Se]:{transfer:Qe,primaries:Ra,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[za]:{transfer:Aa,primaries:Ca,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(mu),fromReference:i=>i.applyMatrix3(pu)},[ad]:{transfer:Qe,primaries:Ca,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(mu),fromReference:i=>i.applyMatrix3(pu).convertLinearToSRGB()}},um=new Set([xs,za]),Oe={enabled:!0,_workingColorSpace:xs,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!um.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Qo[t].toReference,s=Qo[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Qo[i].primaries},getTransfer:function(i){return i===hs?Aa:Qo[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(Qo[t].luminanceCoefficients)}};function Eo(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wc(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let no;class fm{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{no===void 0&&(no=wr("canvas")),no.width=t.width,no.height=t.height;const n=no.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=no}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=wr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),o=s.data;for(let r=0;r<o.length;r++)o[r]=Eo(o[r]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Eo(e[n]/255)*255):e[n]=Eo(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let pm=0;class tp{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Mi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let o;if(Array.isArray(s)){o=[];for(let r=0,a=s.length;r<a;r++)s[r].isDataTexture?o.push(Mc(s[r].image)):o.push(Mc(s[r]))}else o=Mc(s);n.url=o}return e||(t.images[this.uuid]=n),n}}function Mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fm.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let mm=0;class Cn extends Ws{constructor(t=Cn.DEFAULT_IMAGE,e=Cn.DEFAULT_MAPPING,n=vn,s=vn,o=fi,r=zs,a=mi,c=Wi,l=Cn.DEFAULT_ANISOTROPY,d=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Mi(),this.name="",this.source=new tp(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=o,this.minFilter=r,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new kt(0,0),this.repeat=new kt(1,1),this.center=new kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==kf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ke:t.x=t.x-Math.floor(t.x);break;case vn:t.x=t.x<0?0:1;break;case xl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ke:t.y=t.y-Math.floor(t.y);break;case vn:t.y=t.y<0?0:1;break;case xl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=kf;Cn.DEFAULT_ANISOTROPY=1;class Be{constructor(t=0,e=0,n=0,s=1){Be.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=this.w,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s+r[12]*o,this.y=r[1]*e+r[5]*n+r[9]*s+r[13]*o,this.z=r[2]*e+r[6]*n+r[10]*s+r[14]*o,this.w=r[3]*e+r[7]*n+r[11]*s+r[15]*o,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,o;const c=t.elements,l=c[0],d=c[4],u=c[8],h=c[1],f=c[5],g=c[9],v=c[2],p=c[6],m=c[10];if(Math.abs(d-h)<.01&&Math.abs(u-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+v)<.1&&Math.abs(g+p)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(l+1)/2,T=(f+1)/2,L=(m+1)/2,I=(d+h)/4,P=(u+v)/4,B=(g+p)/4;return w>T&&w>L?w<.01?(n=0,s=.707106781,o=.707106781):(n=Math.sqrt(w),s=I/n,o=P/n):T>L?T<.01?(n=.707106781,s=0,o=.707106781):(s=Math.sqrt(T),n=I/s,o=B/s):L<.01?(n=.707106781,s=.707106781,o=0):(o=Math.sqrt(L),n=P/o,s=B/o),this.set(n,s,o,e),this}let x=Math.sqrt((p-g)*(p-g)+(u-v)*(u-v)+(h-d)*(h-d));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(u-v)/x,this.z=(h-d)/x,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gm extends Ws{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Be(0,0,t,e),this.scissorTest=!1,this.viewport=new Be(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const o=new Cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);o.flipY=!1,o.generateMipmaps=n.generateMipmaps,o.internalFormat=n.internalFormat,this.textures=[];const r=n.count;for(let a=0;a<r;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,o=this.textures.length;s<o;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new tp(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class _s extends gm{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ep extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class _m extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=si,this.minFilter=si,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,o,r,a){let c=n[s+0],l=n[s+1],d=n[s+2],u=n[s+3];const h=o[r+0],f=o[r+1],g=o[r+2],v=o[r+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=u;return}if(a===1){t[e+0]=h,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==h||l!==f||d!==g){let p=1-a;const m=c*h+l*f+d*g+u*v,x=m>=0?1:-1,w=1-m*m;if(w>Number.EPSILON){const L=Math.sqrt(w),I=Math.atan2(L,m*x);p=Math.sin(p*I)/L,a=Math.sin(a*I)/L}const T=a*x;if(c=c*p+h*T,l=l*p+f*T,d=d*p+g*T,u=u*p+v*T,p===1-a){const L=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=L,l*=L,d*=L,u*=L}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,o,r){const a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],u=o[r],h=o[r+1],f=o[r+2],g=o[r+3];return t[e]=a*g+d*u+c*f-l*h,t[e+1]=c*g+d*h+l*u-a*f,t[e+2]=l*g+d*f+a*h-c*u,t[e+3]=d*g-a*u-c*h-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,o=t._z,r=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),u=a(o/2),h=c(n/2),f=c(s/2),g=c(o/2);switch(r){case"XYZ":this._x=h*d*u+l*f*g,this._y=l*f*u-h*d*g,this._z=l*d*g+h*f*u,this._w=l*d*u-h*f*g;break;case"YXZ":this._x=h*d*u+l*f*g,this._y=l*f*u-h*d*g,this._z=l*d*g-h*f*u,this._w=l*d*u+h*f*g;break;case"ZXY":this._x=h*d*u-l*f*g,this._y=l*f*u+h*d*g,this._z=l*d*g+h*f*u,this._w=l*d*u-h*f*g;break;case"ZYX":this._x=h*d*u-l*f*g,this._y=l*f*u+h*d*g,this._z=l*d*g-h*f*u,this._w=l*d*u+h*f*g;break;case"YZX":this._x=h*d*u+l*f*g,this._y=l*f*u+h*d*g,this._z=l*d*g-h*f*u,this._w=l*d*u-h*f*g;break;case"XZY":this._x=h*d*u-l*f*g,this._y=l*f*u-h*d*g,this._z=l*d*g+h*f*u,this._w=l*d*u+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],o=e[8],r=e[1],a=e[5],c=e[9],l=e[2],d=e[6],u=e[10],h=n+a+u;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-c)*f,this._y=(o-l)*f,this._z=(r-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(d-c)/f,this._x=.25*f,this._y=(s+r)/f,this._z=(o+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(o-l)/f,this._x=(s+r)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(r-s)/f,this._x=(o+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_n(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,o=t._z,r=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+r*a+s*l-o*c,this._y=s*d+r*c+o*a-n*l,this._z=o*d+r*l+n*c-s*a,this._w=r*d-n*a-s*c-o*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,o=this._z,r=this._w;let a=r*t._w+n*t._x+s*t._y+o*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=r,this._x=n,this._y=s,this._z=o,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*o+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),u=Math.sin((1-e)*d)/l,h=Math.sin(e*d)/l;return this._w=r*u+this._w*h,this._x=n*u+this._x*h,this._y=s*u+this._y*h,this._z=o*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),o=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),o*Math.sin(e),o*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,n=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(gu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(gu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[3]*n+o[6]*s,this.y=o[1]*e+o[4]*n+o[7]*s,this.z=o[2]*e+o[5]*n+o[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,o=t.elements,r=1/(o[3]*e+o[7]*n+o[11]*s+o[15]);return this.x=(o[0]*e+o[4]*n+o[8]*s+o[12])*r,this.y=(o[1]*e+o[5]*n+o[9]*s+o[13])*r,this.z=(o[2]*e+o[6]*n+o[10]*s+o[14])*r,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,o=t.x,r=t.y,a=t.z,c=t.w,l=2*(r*s-a*n),d=2*(a*e-o*s),u=2*(o*n-r*e);return this.x=e+c*l+r*u-a*d,this.y=n+c*d+a*l-o*u,this.z=s+c*u+o*d-r*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s,this.y=o[1]*e+o[5]*n+o[9]*s,this.z=o[2]*e+o[6]*n+o[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,o=t.z,r=e.x,a=e.y,c=e.z;return this.x=s*c-o*a,this.y=o*r-n*c,this.z=n*a-s*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Sc.copy(this).projectOnVector(t),this.sub(Sc)}reflect(t){return this.sub(Sc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(_n(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Sc=new D,gu=new Vi;class Tr{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const o=n.getAttribute("position");if(e===!0&&o!==void 0&&t.isInstancedMesh!==!0)for(let r=0,a=o.count;r<a;r++)t.isMesh===!0?t.getVertexPosition(r,ci):ci.fromBufferAttribute(o,r),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(t.matrixWorld),this.union(Nr)}const s=t.children;for(let o=0,r=s.length;o<r;o++)this.expandByObject(s[o],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(tr),Fr.subVectors(this.max,tr),io.subVectors(t.a,tr),so.subVectors(t.b,tr),oo.subVectors(t.c,tr),$i.subVectors(so,io),Ki.subVectors(oo,so),Ts.subVectors(io,oo);let e=[0,-$i.z,$i.y,0,-Ki.z,Ki.y,0,-Ts.z,Ts.y,$i.z,0,-$i.x,Ki.z,0,-Ki.x,Ts.z,0,-Ts.x,-$i.y,$i.x,0,-Ki.y,Ki.x,0,-Ts.y,Ts.x,0];return!bc(e,io,so,oo,Fr)||(e=[1,0,0,0,1,0,0,0,1],!bc(e,io,so,oo,Fr))?!1:(Or.crossVectors($i,Ki),e=[Or.x,Or.y,Or.z],bc(e,io,so,oo,Fr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Pi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Pi=[new D,new D,new D,new D,new D,new D,new D,new D],ci=new D,Nr=new Tr,io=new D,so=new D,oo=new D,$i=new D,Ki=new D,Ts=new D,tr=new D,Fr=new D,Or=new D,As=new D;function bc(i,t,e,n,s){for(let o=0,r=i.length-3;o<=r;o+=3){As.fromArray(i,o);const a=s.x*Math.abs(As.x)+s.y*Math.abs(As.y)+s.z*Math.abs(As.z),c=t.dot(As),l=e.dot(As),d=n.dot(As);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const vm=new Tr,er=new D,Ec=new D;class ld{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):vm.setFromPoints(t).getCenter(n);let s=0;for(let o=0,r=t.length;o<r;o++)s=Math.max(s,n.distanceToSquared(t[o]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;er.subVectors(t,this.center);const e=er.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ec.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(er.copy(t.center).add(Ec)),this.expandByPoint(er.copy(t.center).sub(Ec))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ii=new D,Tc=new D,Br=new D,Zi=new D,Ac=new D,zr=new D,Rc=new D;class xm{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ii.copy(this.origin).addScaledVector(this.direction,e),Ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Tc.copy(t).add(e).multiplyScalar(.5),Br.copy(e).sub(t).normalize(),Zi.copy(this.origin).sub(Tc);const o=t.distanceTo(e)*.5,r=-this.direction.dot(Br),a=Zi.dot(this.direction),c=-Zi.dot(Br),l=Zi.lengthSq(),d=Math.abs(1-r*r);let u,h,f,g;if(d>0)if(u=r*c-a,h=r*a-c,g=o*d,u>=0)if(h>=-g)if(h<=g){const v=1/d;u*=v,h*=v,f=u*(u+r*h+2*a)+h*(r*u+h+2*c)+l}else h=o,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*c)+l;else h=-o,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*c)+l;else h<=-g?(u=Math.max(0,-(-r*o+a)),h=u>0?-o:Math.min(Math.max(-o,-c),o),f=-u*u+h*(h+2*c)+l):h<=g?(u=0,h=Math.min(Math.max(-o,-c),o),f=h*(h+2*c)+l):(u=Math.max(0,-(r*o+a)),h=u>0?o:Math.min(Math.max(-o,-c),o),f=-u*u+h*(h+2*c)+l);else h=r>0?-o:o,u=Math.max(0,-(r*h+a)),f=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Tc).addScaledVector(Br,h),f}intersectSphere(t,e){Ii.subVectors(t.center,this.origin);const n=Ii.dot(this.direction),s=Ii.dot(Ii)-n*n,o=t.radius*t.radius;if(s>o)return null;const r=Math.sqrt(o-s),a=n-r,c=n+r;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,o,r,a,c;const l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),d>=0?(o=(t.min.y-h.y)*d,r=(t.max.y-h.y)*d):(o=(t.max.y-h.y)*d,r=(t.min.y-h.y)*d),n>r||o>s||((o>n||isNaN(n))&&(n=o),(r<s||isNaN(s))&&(s=r),u>=0?(a=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ii)!==null}intersectTriangle(t,e,n,s,o){Ac.subVectors(e,t),zr.subVectors(n,t),Rc.crossVectors(Ac,zr);let r=this.direction.dot(Rc),a;if(r>0){if(s)return null;a=1}else if(r<0)a=-1,r=-r;else return null;Zi.subVectors(this.origin,t);const c=a*this.direction.dot(zr.crossVectors(Zi,zr));if(c<0)return null;const l=a*this.direction.dot(Ac.cross(Zi));if(l<0||c+l>r)return null;const d=-a*Zi.dot(Rc);return d<0?null:this.at(d/r,o)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class He{constructor(t,e,n,s,o,r,a,c,l,d,u,h,f,g,v,p){He.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,o,r,a,c,l,d,u,h,f,g,v,p)}set(t,e,n,s,o,r,a,c,l,d,u,h,f,g,v,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=o,m[5]=r,m[9]=a,m[13]=c,m[2]=l,m[6]=d,m[10]=u,m[14]=h,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new He().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/ro.setFromMatrixColumn(t,0).length(),o=1/ro.setFromMatrixColumn(t,1).length(),r=1/ro.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*o,e[5]=n[5]*o,e[6]=n[6]*o,e[7]=0,e[8]=n[8]*r,e[9]=n[9]*r,e[10]=n[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,o=t.z,r=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(o),u=Math.sin(o);if(t.order==="XYZ"){const h=r*d,f=r*u,g=a*d,v=a*u;e[0]=c*d,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=h-v*l,e[9]=-a*c,e[2]=v-h*l,e[6]=g+f*l,e[10]=r*c}else if(t.order==="YXZ"){const h=c*d,f=c*u,g=l*d,v=l*u;e[0]=h+v*a,e[4]=g*a-f,e[8]=r*l,e[1]=r*u,e[5]=r*d,e[9]=-a,e[2]=f*a-g,e[6]=v+h*a,e[10]=r*c}else if(t.order==="ZXY"){const h=c*d,f=c*u,g=l*d,v=l*u;e[0]=h-v*a,e[4]=-r*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=r*d,e[9]=v-h*a,e[2]=-r*l,e[6]=a,e[10]=r*c}else if(t.order==="ZYX"){const h=r*d,f=r*u,g=a*d,v=a*u;e[0]=c*d,e[4]=g*l-f,e[8]=h*l+v,e[1]=c*u,e[5]=v*l+h,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=r*c}else if(t.order==="YZX"){const h=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*d,e[4]=v-h*u,e[8]=g*u+f,e[1]=u,e[5]=r*d,e[9]=-a*d,e[2]=-l*d,e[6]=f*u+g,e[10]=h-v*u}else if(t.order==="XZY"){const h=r*c,f=r*l,g=a*c,v=a*l;e[0]=c*d,e[4]=-u,e[8]=l*d,e[1]=h*u+v,e[5]=r*d,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*d,e[10]=v*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ym,t,wm)}lookAt(t,e,n){const s=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Ji.crossVectors(n,Zn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Ji.crossVectors(n,Zn)),Ji.normalize(),kr.crossVectors(Zn,Ji),s[0]=Ji.x,s[4]=kr.x,s[8]=Zn.x,s[1]=Ji.y,s[5]=kr.y,s[9]=Zn.y,s[2]=Ji.z,s[6]=kr.z,s[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,o=this.elements,r=n[0],a=n[4],c=n[8],l=n[12],d=n[1],u=n[5],h=n[9],f=n[13],g=n[2],v=n[6],p=n[10],m=n[14],x=n[3],w=n[7],T=n[11],L=n[15],I=s[0],P=s[4],B=s[8],Q=s[12],_=s[1],b=s[5],U=s[9],O=s[13],z=s[2],Z=s[6],F=s[10],j=s[14],Y=s[3],ht=s[7],Mt=s[11],Ct=s[15];return o[0]=r*I+a*_+c*z+l*Y,o[4]=r*P+a*b+c*Z+l*ht,o[8]=r*B+a*U+c*F+l*Mt,o[12]=r*Q+a*O+c*j+l*Ct,o[1]=d*I+u*_+h*z+f*Y,o[5]=d*P+u*b+h*Z+f*ht,o[9]=d*B+u*U+h*F+f*Mt,o[13]=d*Q+u*O+h*j+f*Ct,o[2]=g*I+v*_+p*z+m*Y,o[6]=g*P+v*b+p*Z+m*ht,o[10]=g*B+v*U+p*F+m*Mt,o[14]=g*Q+v*O+p*j+m*Ct,o[3]=x*I+w*_+T*z+L*Y,o[7]=x*P+w*b+T*Z+L*ht,o[11]=x*B+w*U+T*F+L*Mt,o[15]=x*Q+w*O+T*j+L*Ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],o=t[12],r=t[1],a=t[5],c=t[9],l=t[13],d=t[2],u=t[6],h=t[10],f=t[14],g=t[3],v=t[7],p=t[11],m=t[15];return g*(+o*c*u-s*l*u-o*a*h+n*l*h+s*a*f-n*c*f)+v*(+e*c*f-e*l*h+o*r*h-s*r*f+s*l*d-o*c*d)+p*(+e*l*u-e*a*f-o*r*u+n*r*f+o*a*d-n*l*d)+m*(-s*a*d-e*c*u+e*a*h+s*r*u-n*r*h+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],o=t[3],r=t[4],a=t[5],c=t[6],l=t[7],d=t[8],u=t[9],h=t[10],f=t[11],g=t[12],v=t[13],p=t[14],m=t[15],x=u*p*l-v*h*l+v*c*f-a*p*f-u*c*m+a*h*m,w=g*h*l-d*p*l-g*c*f+r*p*f+d*c*m-r*h*m,T=d*v*l-g*u*l+g*a*f-r*v*f-d*a*m+r*u*m,L=g*u*c-d*v*c-g*a*h+r*v*h+d*a*p-r*u*p,I=e*x+n*w+s*T+o*L;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/I;return t[0]=x*P,t[1]=(v*h*o-u*p*o-v*s*f+n*p*f+u*s*m-n*h*m)*P,t[2]=(a*p*o-v*c*o+v*s*l-n*p*l-a*s*m+n*c*m)*P,t[3]=(u*c*o-a*h*o-u*s*l+n*h*l+a*s*f-n*c*f)*P,t[4]=w*P,t[5]=(d*p*o-g*h*o+g*s*f-e*p*f-d*s*m+e*h*m)*P,t[6]=(g*c*o-r*p*o-g*s*l+e*p*l+r*s*m-e*c*m)*P,t[7]=(r*h*o-d*c*o+d*s*l-e*h*l-r*s*f+e*c*f)*P,t[8]=T*P,t[9]=(g*u*o-d*v*o-g*n*f+e*v*f+d*n*m-e*u*m)*P,t[10]=(r*v*o-g*a*o+g*n*l-e*v*l-r*n*m+e*a*m)*P,t[11]=(d*a*o-r*u*o-d*n*l+e*u*l+r*n*f-e*a*f)*P,t[12]=L*P,t[13]=(d*v*s-g*u*s+g*n*h-e*v*h-d*n*p+e*u*p)*P,t[14]=(g*a*s-r*v*s-g*n*c+e*v*c+r*n*p-e*a*p)*P,t[15]=(r*u*s-d*a*s+d*n*c-e*u*c-r*n*h+e*a*h)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,o=t.z;return e[0]*=n,e[4]*=s,e[8]*=o,e[1]*=n,e[5]*=s,e[9]*=o,e[2]*=n,e[6]*=s,e[10]*=o,e[3]*=n,e[7]*=s,e[11]*=o,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),o=1-n,r=t.x,a=t.y,c=t.z,l=o*r,d=o*a;return this.set(l*r+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*r,0,l*c-s*a,d*c+s*r,o*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,o,r){return this.set(1,n,o,0,t,1,r,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,o=e._x,r=e._y,a=e._z,c=e._w,l=o+o,d=r+r,u=a+a,h=o*l,f=o*d,g=o*u,v=r*d,p=r*u,m=a*u,x=c*l,w=c*d,T=c*u,L=n.x,I=n.y,P=n.z;return s[0]=(1-(v+m))*L,s[1]=(f+T)*L,s[2]=(g-w)*L,s[3]=0,s[4]=(f-T)*I,s[5]=(1-(h+m))*I,s[6]=(p+x)*I,s[7]=0,s[8]=(g+w)*P,s[9]=(p-x)*P,s[10]=(1-(h+v))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let o=ro.set(s[0],s[1],s[2]).length();const r=ro.set(s[4],s[5],s[6]).length(),a=ro.set(s[8],s[9],s[10]).length();this.determinant()<0&&(o=-o),t.x=s[12],t.y=s[13],t.z=s[14],li.copy(this);const l=1/o,d=1/r,u=1/a;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=d,li.elements[5]*=d,li.elements[6]*=d,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,e.setFromRotationMatrix(li),n.x=o,n.y=r,n.z=a,this}makePerspective(t,e,n,s,o,r,a=zi){const c=this.elements,l=2*o/(e-t),d=2*o/(n-s),u=(e+t)/(e-t),h=(n+s)/(n-s);let f,g;if(a===zi)f=-(r+o)/(r-o),g=-2*r*o/(r-o);else if(a===Pa)f=-r/(r-o),g=-r*o/(r-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,o,r,a=zi){const c=this.elements,l=1/(e-t),d=1/(n-s),u=1/(r-o),h=(e+t)*l,f=(n+s)*d;let g,v;if(a===zi)g=(r+o)*u,v=-2*u;else if(a===Pa)g=o*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ro=new D,li=new He,ym=new D(0,0,0),wm=new D(1,1,1),Ji=new D,kr=new D,Zn=new D,_u=new He,vu=new Vi;class Si{constructor(t=0,e=0,n=0,s=Si.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,o=s[0],r=s[4],a=s[8],c=s[1],l=s[5],d=s[9],u=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(_n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-r,o)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_n(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,o),this._z=0);break;case"ZXY":this._x=Math.asin(_n(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,l)):(this._y=0,this._z=Math.atan2(c,o));break;case"ZYX":this._y=Math.asin(-_n(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,o)):(this._x=0,this._z=Math.atan2(-r,l));break;case"YZX":this._z=Math.asin(_n(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,o)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-_n(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _u.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_u,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vu.setFromEuler(this),this.setFromQuaternion(vu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Si.DEFAULT_ORDER="XYZ";class np{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Mm=0;const xu=new D,ao=new Vi,Li=new He,Hr=new D,nr=new D,Sm=new D,bm=new Vi,yu=new D(1,0,0),wu=new D(0,1,0),Mu=new D(0,0,1),Su={type:"added"},Em={type:"removed"},co={type:"childadded",child:null},Cc={type:"childremoved",child:null};class dn extends Ws{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=Mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dn.DEFAULT_UP.clone();const t=new D,e=new Si,n=new Vi,s=new D(1,1,1);function o(){n.setFromEuler(e,!1)}function r(){e.setFromQuaternion(n,void 0,!1)}e._onChange(o),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new He},normalMatrix:{value:new ye}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=dn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new np,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ao.setFromAxisAngle(t,e),this.quaternion.multiply(ao),this}rotateOnWorldAxis(t,e){return ao.setFromAxisAngle(t,e),this.quaternion.premultiply(ao),this}rotateX(t){return this.rotateOnAxis(yu,t)}rotateY(t){return this.rotateOnAxis(wu,t)}rotateZ(t){return this.rotateOnAxis(Mu,t)}translateOnAxis(t,e){return xu.copy(t).applyQuaternion(this.quaternion),this.position.add(xu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yu,t)}translateY(t){return this.translateOnAxis(wu,t)}translateZ(t){return this.translateOnAxis(Mu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Li.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Hr.copy(t):Hr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Li.lookAt(nr,Hr,this.up):Li.lookAt(Hr,nr,this.up),this.quaternion.setFromRotationMatrix(Li),s&&(Li.extractRotation(s.matrixWorld),ao.setFromRotationMatrix(Li),this.quaternion.premultiply(ao.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Su),co.child=t,this.dispatchEvent(co),co.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Em),Cc.child=t,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Li.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Li.multiply(t.parent.matrixWorld)),t.applyMatrix4(Li),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Su),co.child=t,this.dispatchEvent(co),co.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const r=this.children[n].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,t,Sm),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,bm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let o=0,r=s.length;o<r;o++)s[o].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function o(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=o(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const u=c[l];o(t.shapes,u)}else o(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(o(t.materials,this.material[c]));s.material=a}else s.material=o(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(o(t.animations,c))}}if(e){const a=r(t.geometries),c=r(t.materials),l=r(t.textures),d=r(t.images),u=r(t.shapes),h=r(t.skeletons),f=r(t.animations),g=r(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function r(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}dn.DEFAULT_UP=new D(0,1,0);dn.DEFAULT_MATRIX_AUTO_UPDATE=!0;dn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const di=new D,Di=new D,Pc=new D,Ui=new D,lo=new D,ho=new D,bu=new D,Ic=new D,Lc=new D,Dc=new D,Uc=new Be,Nc=new Be,Fc=new Be;class ii{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),di.subVectors(t,e),s.cross(di);const o=s.lengthSq();return o>0?s.multiplyScalar(1/Math.sqrt(o)):s.set(0,0,0)}static getBarycoord(t,e,n,s,o){di.subVectors(s,e),Di.subVectors(n,e),Pc.subVectors(t,e);const r=di.dot(di),a=di.dot(Di),c=di.dot(Pc),l=Di.dot(Di),d=Di.dot(Pc),u=r*l-a*a;if(u===0)return o.set(0,0,0),null;const h=1/u,f=(l*c-a*d)*h,g=(r*d-a*c)*h;return o.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,n,s,o,r,a,c){return this.getBarycoord(t,e,n,s,Ui)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(o,Ui.x),c.addScaledVector(r,Ui.y),c.addScaledVector(a,Ui.z),c)}static getInterpolatedAttribute(t,e,n,s,o,r){return Uc.setScalar(0),Nc.setScalar(0),Fc.setScalar(0),Uc.fromBufferAttribute(t,e),Nc.fromBufferAttribute(t,n),Fc.fromBufferAttribute(t,s),r.setScalar(0),r.addScaledVector(Uc,o.x),r.addScaledVector(Nc,o.y),r.addScaledVector(Fc,o.z),r}static isFrontFacing(t,e,n,s){return di.subVectors(n,e),Di.subVectors(t,e),di.cross(Di).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Di.subVectors(this.a,this.b),di.cross(Di).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ii.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ii.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,o){return ii.getInterpolation(t,this.a,this.b,this.c,e,n,s,o)}containsPoint(t){return ii.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ii.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,o=this.c;let r,a;lo.subVectors(s,n),ho.subVectors(o,n),Ic.subVectors(t,n);const c=lo.dot(Ic),l=ho.dot(Ic);if(c<=0&&l<=0)return e.copy(n);Lc.subVectors(t,s);const d=lo.dot(Lc),u=ho.dot(Lc);if(d>=0&&u<=d)return e.copy(s);const h=c*u-d*l;if(h<=0&&c>=0&&d<=0)return r=c/(c-d),e.copy(n).addScaledVector(lo,r);Dc.subVectors(t,o);const f=lo.dot(Dc),g=ho.dot(Dc);if(g>=0&&f<=g)return e.copy(o);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(ho,a);const p=d*g-f*u;if(p<=0&&u-d>=0&&f-g>=0)return bu.subVectors(o,s),a=(u-d)/(u-d+(f-g)),e.copy(s).addScaledVector(bu,a);const m=1/(p+v+h);return r=v*m,a=h*m,e.copy(n).addScaledVector(lo,r).addScaledVector(ho,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const ip={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function Oc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ae{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Oe.workingColorSpace){if(t=cd(t,1),e=_n(e,0,1),n=_n(n,0,1),e===0)this.r=this.g=this.b=n;else{const o=n<=.5?n*(1+e):n+e-n*e,r=2*n-o;this.r=Oc(r,o,t+1/3),this.g=Oc(r,o,t),this.b=Oc(r,o,t-1/3)}return Oe.toWorkingColorSpace(this,s),this}setStyle(t,e=Se){function n(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let o;const r=s[1],a=s[2];switch(r){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,e);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,e);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const o=s[1],r=o.length;if(r===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(o,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){const n=ip[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Eo(t.r),this.g=Eo(t.g),this.b=Eo(t.b),this}copyLinearToSRGB(t){return this.r=wc(t.r),this.g=wc(t.g),this.b=wc(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return Oe.fromWorkingColorSpace(An.copy(this),t),Math.round(_n(An.r*255,0,255))*65536+Math.round(_n(An.g*255,0,255))*256+Math.round(_n(An.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Oe.workingColorSpace){Oe.fromWorkingColorSpace(An.copy(this),e);const n=An.r,s=An.g,o=An.b,r=Math.max(n,s,o),a=Math.min(n,s,o);let c,l;const d=(a+r)/2;if(a===r)c=0,l=0;else{const u=r-a;switch(l=d<=.5?u/(r+a):u/(2-r-a),r){case n:c=(s-o)/u+(s<o?6:0);break;case s:c=(o-n)/u+2;break;case o:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=Oe.workingColorSpace){return Oe.fromWorkingColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=Se){Oe.fromWorkingColorSpace(An.copy(this),t);const e=An.r,n=An.g,s=An.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ji),this.setHSL(ji.h+t,ji.s+e,ji.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ji),t.getHSL(Vr);const n=pr(ji.h,Vr.h,e),s=pr(ji.s,Vr.s,e),o=pr(ji.l,Vr.l,e);return this.setHSL(n,s,o),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,o=t.elements;return this.r=o[0]*e+o[3]*n+o[6]*s,this.g=o[1]*e+o[4]*n+o[7]*s,this.b=o[2]*e+o[5]*n+o[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const An=new ae;ae.NAMES=ip;let Tm=0;class Bo extends Ws{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tm++}),this.uuid=Mi(),this.name="",this.type="Material",this.blending=So,this.side=gs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=cl,this.blendDst=ll,this.blendEquation=Os,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=Co,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=du,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=eo,this.stencilZFail=eo,this.stencilZPass=eo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==So&&(n.blending=this.blending),this.side!==gs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==cl&&(n.blendSrc=this.blendSrc),this.blendDst!==ll&&(n.blendDst=this.blendDst),this.blendEquation!==Os&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Co&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==du&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==eo&&(n.stencilFail=this.stencilFail),this.stencilZFail!==eo&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==eo&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(o){const r=[];for(const a in o){const c=o[a];delete c.metadata,r.push(c)}return r}if(e){const o=s(t.textures),r=s(t.images);o.length>0&&(n.textures=o),r.length>0&&(n.images=r)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let o=0;o!==s;++o)n[o]=e[o].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ve extends Bo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Bf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const cn=new D,Gr=new kt;class oi{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yl,this.updateRanges=[],this.gpuType=Bi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,o=this.itemSize;s<o;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gr.fromBufferAttribute(this,e),Gr.applyMatrix3(t),this.setXY(e,Gr.x,Gr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),o=ze(o,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=o,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Yl&&(t.usage=this.usage),t}}class sp extends oi{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class op extends oi{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Je extends oi{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Am=0;const ei=new He,Bc=new dn,uo=new D,Jn=new Tr,ir=new Tr,mn=new D;class Sn extends Ws{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Am++}),this.uuid=Mi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qf(t)?op:sp)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const o=new ye().getNormalMatrix(t);n.applyNormalMatrix(o),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,n){return ei.makeTranslation(t,e,n),this.applyMatrix4(ei),this}scale(t,e,n){return ei.makeScale(t,e,n),this.applyMatrix4(ei),this}lookAt(t){return Bc.lookAt(t),Bc.updateMatrix(),this.applyMatrix4(Bc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uo).negate(),this.translate(uo.x,uo.y,uo.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const o=t[n];e.push(o.x,o.y,o.z||0)}return this.setAttribute("position",new Je(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const o=e[n];Jn.setFromBufferAttribute(o),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ld);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let o=0,r=e.length;o<r;o++){const a=e[o];ir.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(Jn.min,ir.min),Jn.expandByPoint(mn),mn.addVectors(Jn.max,ir.max),Jn.expandByPoint(mn)):(Jn.expandByPoint(ir.min),Jn.expandByPoint(ir.max))}Jn.getCenter(n);let s=0;for(let o=0,r=t.count;o<r;o++)mn.fromBufferAttribute(t,o),s=Math.max(s,n.distanceToSquared(mn));if(e)for(let o=0,r=e.length;o<r;o++){const a=e[o],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)mn.fromBufferAttribute(a,l),c&&(uo.fromBufferAttribute(t,l),mn.add(uo)),s=Math.max(s,n.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,o=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new oi(new Float32Array(4*n.count),4));const r=this.getAttribute("tangent"),a=[],c=[];for(let B=0;B<n.count;B++)a[B]=new D,c[B]=new D;const l=new D,d=new D,u=new D,h=new kt,f=new kt,g=new kt,v=new D,p=new D;function m(B,Q,_){l.fromBufferAttribute(n,B),d.fromBufferAttribute(n,Q),u.fromBufferAttribute(n,_),h.fromBufferAttribute(o,B),f.fromBufferAttribute(o,Q),g.fromBufferAttribute(o,_),d.sub(l),u.sub(l),f.sub(h),g.sub(h);const b=1/(f.x*g.y-g.x*f.y);isFinite(b)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(b),p.copy(u).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(b),a[B].add(v),a[Q].add(v),a[_].add(v),c[B].add(p),c[Q].add(p),c[_].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let B=0,Q=x.length;B<Q;++B){const _=x[B],b=_.start,U=_.count;for(let O=b,z=b+U;O<z;O+=3)m(t.getX(O+0),t.getX(O+1),t.getX(O+2))}const w=new D,T=new D,L=new D,I=new D;function P(B){L.fromBufferAttribute(s,B),I.copy(L);const Q=a[B];w.copy(Q),w.sub(L.multiplyScalar(L.dot(Q))).normalize(),T.crossVectors(I,Q);const b=T.dot(c[B])<0?-1:1;r.setXYZW(B,w.x,w.y,w.z,b)}for(let B=0,Q=x.length;B<Q;++B){const _=x[B],b=_.start,U=_.count;for(let O=b,z=b+U;O<z;O+=3)P(t.getX(O+0)),P(t.getX(O+1)),P(t.getX(O+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new oi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new D,o=new D,r=new D,a=new D,c=new D,l=new D,d=new D,u=new D;if(t)for(let h=0,f=t.count;h<f;h+=3){const g=t.getX(h+0),v=t.getX(h+1),p=t.getX(h+2);s.fromBufferAttribute(e,g),o.fromBufferAttribute(e,v),r.fromBufferAttribute(e,p),d.subVectors(r,o),u.subVectors(s,o),d.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,p),a.add(d),c.add(d),l.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),o.fromBufferAttribute(e,h+1),r.fromBufferAttribute(e,h+2),d.subVectors(r,o),u.subVectors(s,o),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)mn.fromBufferAttribute(t,e),mn.normalize(),t.setXYZ(e,mn.x,mn.y,mn.z)}toNonIndexed(){function t(a,c){const l=a.array,d=a.itemSize,u=a.normalized,h=new l.constructor(c.length*d);let f=0,g=0;for(let v=0,p=c.length;v<p;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*d;for(let m=0;m<d;m++)h[g++]=l[f++]}return new oi(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Sn,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const o=this.morphAttributes;for(const a in o){const c=[],l=o[a];for(let d=0,u=l.length;d<u;d++){const h=l[d],f=t(h,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let a=0,c=r.length;a<c;a++){const l=r[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let o=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let u=0,h=l.length;u<h;u++){const f=l[u];d.push(f.toJSON(t.data))}d.length>0&&(s[c]=d,o=!0)}o&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(e))}const o=t.morphAttributes;for(const l in o){const d=[],u=o[l];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let l=0,d=r.length;l<d;l++){const u=r[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Eu=new He,Rs=new xm,Wr=new ld,Tu=new D,Xr=new D,qr=new D,Yr=new D,zc=new D,$r=new D,Au=new D,Kr=new D;class y extends dn{constructor(t=new Sn,e=new Ve){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,r=s.length;o<r;o++){const a=s[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,o=n.morphAttributes.position,r=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(o&&a){$r.set(0,0,0);for(let c=0,l=o.length;c<l;c++){const d=a[c],u=o[c];d!==0&&(zc.fromBufferAttribute(u,t),r?$r.addScaledVector(zc,d):$r.addScaledVector(zc.sub(e),d))}e.add($r)}return e}raycast(t,e){const n=this.geometry,s=this.material,o=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(o),Rs.copy(t.ray).recast(t.near),!(Wr.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(Wr,Tu)===null||Rs.origin.distanceToSquared(Tu)>(t.far-t.near)**2))&&(Eu.copy(o).invert(),Rs.copy(t.ray).applyMatrix4(Eu),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,n){let s;const o=this.geometry,r=this.material,a=o.index,c=o.attributes.position,l=o.attributes.uv,d=o.attributes.uv1,u=o.attributes.normal,h=o.groups,f=o.drawRange;if(a!==null)if(Array.isArray(r))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=r[p.materialIndex],x=Math.max(p.start,f.start),w=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let T=x,L=w;T<L;T+=3){const I=a.getX(T),P=a.getX(T+1),B=a.getX(T+2);s=Zr(this,m,t,n,l,d,u,I,P,B),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=a.getX(p),w=a.getX(p+1),T=a.getX(p+2);s=Zr(this,r,t,n,l,d,u,x,w,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(r))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=r[p.materialIndex],x=Math.max(p.start,f.start),w=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let T=x,L=w;T<L;T+=3){const I=T,P=T+1,B=T+2;s=Zr(this,m,t,n,l,d,u,I,P,B),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const x=p,w=p+1,T=p+2;s=Zr(this,r,t,n,l,d,u,x,w,T),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}}function Rm(i,t,e,n,s,o,r,a){let c;if(t.side===kn?c=n.intersectTriangle(r,o,s,!0,a):c=n.intersectTriangle(s,o,r,t.side===gs,a),c===null)return null;Kr.copy(a),Kr.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(Kr);return l<e.near||l>e.far?null:{distance:l,point:Kr.clone(),object:i}}function Zr(i,t,e,n,s,o,r,a,c,l){i.getVertexPosition(a,Xr),i.getVertexPosition(c,qr),i.getVertexPosition(l,Yr);const d=Rm(i,t,e,n,Xr,qr,Yr,Au);if(d){const u=new D;ii.getBarycoord(Au,Xr,qr,Yr,u),s&&(d.uv=ii.getInterpolatedAttribute(s,a,c,l,u,new kt)),o&&(d.uv1=ii.getInterpolatedAttribute(o,a,c,l,u,new kt)),r&&(d.normal=ii.getInterpolatedAttribute(r,a,c,l,u,new D),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new D,materialIndex:0};ii.getNormal(Xr,qr,Yr,h.normal),d.face=h,d.barycoord=u}return d}class J extends Sn{constructor(t=1,e=1,n=1,s=1,o=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:o,depthSegments:r};const a=this;s=Math.floor(s),o=Math.floor(o),r=Math.floor(r);const c=[],l=[],d=[],u=[];let h=0,f=0;g("z","y","x",-1,-1,n,e,t,r,o,0),g("z","y","x",1,-1,n,e,-t,r,o,1),g("x","z","y",1,1,t,n,e,s,r,2),g("x","z","y",1,-1,t,n,-e,s,r,3),g("x","y","z",1,-1,t,e,n,s,o,4),g("x","y","z",-1,-1,t,e,-n,s,o,5),this.setIndex(c),this.setAttribute("position",new Je(l,3)),this.setAttribute("normal",new Je(d,3)),this.setAttribute("uv",new Je(u,2));function g(v,p,m,x,w,T,L,I,P,B,Q){const _=T/P,b=L/B,U=T/2,O=L/2,z=I/2,Z=P+1,F=B+1;let j=0,Y=0;const ht=new D;for(let Mt=0;Mt<F;Mt++){const Ct=Mt*b-O;for(let $t=0;$t<Z;$t++){const ne=$t*_-U;ht[v]=ne*x,ht[p]=Ct*w,ht[m]=z,l.push(ht.x,ht.y,ht.z),ht[v]=0,ht[p]=0,ht[m]=I>0?1:-1,d.push(ht.x,ht.y,ht.z),u.push($t/P),u.push(1-Mt/B),j+=1}}for(let Mt=0;Mt<B;Mt++)for(let Ct=0;Ct<P;Ct++){const $t=h+Ct+Z*Mt,ne=h+Ct+Z*(Mt+1),nt=h+(Ct+1)+Z*(Mt+1),vt=h+(Ct+1)+Z*Mt;c.push($t,ne,vt),c.push(ne,nt,vt),Y+=6}a.addGroup(f,Y,Q),f+=Y,h+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new J(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function No(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function On(i){const t={};for(let e=0;e<i.length;e++){const n=No(i[e]);for(const s in n)t[s]=n[s]}return t}function Cm(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function rp(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Oe.workingColorSpace}const ap={clone:No,merge:On};var Pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class bi extends Bo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pm,this.fragmentShader=Im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=No(t.uniforms),this.uniformsGroups=Cm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const r=this.uniforms[s].value;r&&r.isTexture?e.uniforms[s]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[s]={type:"m4",value:r.toArray()}:e.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class cp extends dn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=zi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Qi=new D,Ru=new kt,Cu=new kt;class Bn extends cp{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Uo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Uo*2*Math.atan(Math.tan(fr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,Ru,Cu),e.subVectors(Cu,Ru)}setViewOffset(t,e,n,s,o,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(fr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,o=-.5*s;const r=this.view;if(this.view!==null&&this.view.enabled){const c=r.fullWidth,l=r.fullHeight;o+=r.offsetX*s/c,e-=r.offsetY*n/l,s*=r.width/c,n*=r.height/l}const a=this.filmOffset;a!==0&&(o+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const fo=-90,po=1;class Lm extends dn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Bn(fo,po,t,e);s.layers=this.layers,this.add(s);const o=new Bn(fo,po,t,e);o.layers=this.layers,this.add(o);const r=new Bn(fo,po,t,e);r.layers=this.layers,this.add(r);const a=new Bn(fo,po,t,e);a.layers=this.layers,this.add(a);const c=new Bn(fo,po,t,e);c.layers=this.layers,this.add(c);const l=new Bn(fo,po,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,o,r,a,c]=e;for(const l of e)this.remove(l);if(t===zi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Pa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[o,r,a,c,l,d]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,o),t.setRenderTarget(n,1,s),t.render(e,r),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(u,h,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class lp extends Cn{constructor(t,e,n,s,o,r,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:Po,super(t,e,n,s,o,r,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Dm extends _s{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new lp(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:fi}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new J(5,5,5),o=new bi({name:"CubemapFromEquirect",uniforms:No(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kn,blending:us});o.uniforms.tEquirect.value=e;const r=new y(s,o),a=e.minFilter;return e.minFilter===zs&&(e.minFilter=fi),new Lm(1,10,this).update(t,r),e.minFilter=a,r.geometry.dispose(),r.material.dispose(),this}clear(t,e,n,s){const o=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,n,s);t.setRenderTarget(o)}}const kc=new D,Um=new D,Nm=new ye;class ls{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=kc.subVectors(n,e).cross(Um.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(kc),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const o=-(t.start.dot(this.normal)+this.constant)/s;return o<0||o>1?null:e.copy(t.start).addScaledVector(n,o)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Nm.getNormalMatrix(t),s=this.coplanarPoint(kc).applyMatrix4(t),o=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(o),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Cs=new ld,Jr=new D;class dd{constructor(t=new ls,e=new ls,n=new ls,s=new ls,o=new ls,r=new ls){this.planes=[t,e,n,s,o,r]}set(t,e,n,s,o,r){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(o),a[5].copy(r),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zi){const n=this.planes,s=t.elements,o=s[0],r=s[1],a=s[2],c=s[3],l=s[4],d=s[5],u=s[6],h=s[7],f=s[8],g=s[9],v=s[10],p=s[11],m=s[12],x=s[13],w=s[14],T=s[15];if(n[0].setComponents(c-o,h-l,p-f,T-m).normalize(),n[1].setComponents(c+o,h+l,p+f,T+m).normalize(),n[2].setComponents(c+r,h+d,p+g,T+x).normalize(),n[3].setComponents(c-r,h-d,p-g,T-x).normalize(),n[4].setComponents(c-a,h-u,p-v,T-w).normalize(),e===zi)n[5].setComponents(c+a,h+u,p+v,T+w).normalize();else if(e===Pa)n[5].setComponents(a,u,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){return Cs.center.set(0,0,0),Cs.radius=.7071067811865476,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let o=0;o<6;o++)if(e[o].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Jr.x=s.normal.x>0?t.max.x:t.min.x,Jr.y=s.normal.y>0?t.max.y:t.min.y,Jr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Jr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function dp(){let i=null,t=!1,e=null,n=null;function s(o,r){e(o,r),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(o){e=o},setContext:function(o){i=o}}}function Fm(i){const t=new WeakMap;function e(a,c){const l=a.array,d=a.usage,u=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const d=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,d);else{u.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<u.length;f++){const g=u[h],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,u[h]=v)}u.length=h+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function r(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:o,update:r}}class Ue extends Sn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const o=t/2,r=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,u=t/a,h=e/c,f=[],g=[],v=[],p=[];for(let m=0;m<d;m++){const x=m*h-r;for(let w=0;w<l;w++){const T=w*u-o;g.push(T,-x,0),v.push(0,0,1),p.push(w/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){const w=x+l*m,T=x+l*(m+1),L=x+1+l*(m+1),I=x+1+l*m;f.push(w,T,I),f.push(T,L,I)}this.setIndex(f),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(v,3)),this.setAttribute("uv",new Je(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ue(t.width,t.height,t.widthSegments,t.heightSegments)}}var Om=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bm=`#ifdef USE_ALPHAHASH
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
#endif`,zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gm=`#ifdef USE_AOMAP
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
#endif`,Wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xm=`#ifdef USE_BATCHING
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
#endif`,qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$m=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,Jm=`#ifdef USE_BUMPMAP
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ig=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,og=`#if defined( USE_COLOR_ALPHA )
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
#endif`,rg=`#define PI 3.141592653589793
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
} // validated`,ag=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cg=`vec3 transformedNormal = objectNormal;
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
#endif`,lg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ug=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fg="gl_FragColor = linearToOutputTexel( gl_FragColor );",pg=`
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
}`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_g=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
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
}`,Eg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rg=`uniform bool receiveShadow;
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
#endif`,Cg=`#ifdef USE_ENVMAP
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
#endif`,Pg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Lg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Dg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ug=`PhysicalMaterial material;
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
#endif`,Ng=`struct PhysicalMaterial {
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
}`,Fg=`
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hg=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qg=`#if defined( USE_POINTS_UV )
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
#endif`,Yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$g=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Zg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,e_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,s_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,o_=`#ifdef USE_NORMALMAP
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
#endif`,r_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,d_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,h_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,u_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,f_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,__=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,v_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,w_=`float getShadowMask() {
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
}`,M_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,S_=`#ifdef USE_SKINNING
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
#endif`,b_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E_=`#ifdef USE_SKINNING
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
#endif`,T_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,A_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,P_=`#ifdef USE_TRANSMISSION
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
#endif`,I_=`#ifdef USE_TRANSMISSION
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
#endif`,L_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const F_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O_=`uniform sampler2D t2D;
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
}`,B_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,z_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,H_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V_=`#include <common>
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
}`,G_=`#if DEPTH_PACKING == 3200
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
}`,W_=`#define DISTANCE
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
}`,X_=`#define DISTANCE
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
}`,q_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$_=`uniform float scale;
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
}`,K_=`uniform vec3 diffuse;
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
}`,Z_=`#include <common>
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
}`,J_=`uniform vec3 diffuse;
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
}`,j_=`#define LAMBERT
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
}`,Q_=`#define LAMBERT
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
}`,t1=`#define MATCAP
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
}`,e1=`#define MATCAP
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
}`,n1=`#define NORMAL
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
}`,i1=`#define NORMAL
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
}`,s1=`#define PHONG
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
}`,o1=`#define PHONG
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
}`,r1=`#define STANDARD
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
}`,a1=`#define STANDARD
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
}`,c1=`#define TOON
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
}`,l1=`#define TOON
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
}`,d1=`uniform float size;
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
}`,h1=`uniform vec3 diffuse;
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
}`,u1=`#include <common>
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
}`,f1=`uniform vec3 color;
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
}`,p1=`uniform float rotation;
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
}`,m1=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:Om,alphahash_pars_fragment:Bm,alphamap_fragment:zm,alphamap_pars_fragment:km,alphatest_fragment:Hm,alphatest_pars_fragment:Vm,aomap_fragment:Gm,aomap_pars_fragment:Wm,batching_pars_vertex:Xm,batching_vertex:qm,begin_vertex:Ym,beginnormal_vertex:$m,bsdfs:Km,iridescence_fragment:Zm,bumpmap_pars_fragment:Jm,clipping_planes_fragment:jm,clipping_planes_pars_fragment:Qm,clipping_planes_pars_vertex:tg,clipping_planes_vertex:eg,color_fragment:ng,color_pars_fragment:ig,color_pars_vertex:sg,color_vertex:og,common:rg,cube_uv_reflection_fragment:ag,defaultnormal_vertex:cg,displacementmap_pars_vertex:lg,displacementmap_vertex:dg,emissivemap_fragment:hg,emissivemap_pars_fragment:ug,colorspace_fragment:fg,colorspace_pars_fragment:pg,envmap_fragment:mg,envmap_common_pars_fragment:gg,envmap_pars_fragment:_g,envmap_pars_vertex:vg,envmap_physical_pars_fragment:Cg,envmap_vertex:xg,fog_vertex:yg,fog_pars_vertex:wg,fog_fragment:Mg,fog_pars_fragment:Sg,gradientmap_pars_fragment:bg,lightmap_pars_fragment:Eg,lights_lambert_fragment:Tg,lights_lambert_pars_fragment:Ag,lights_pars_begin:Rg,lights_toon_fragment:Pg,lights_toon_pars_fragment:Ig,lights_phong_fragment:Lg,lights_phong_pars_fragment:Dg,lights_physical_fragment:Ug,lights_physical_pars_fragment:Ng,lights_fragment_begin:Fg,lights_fragment_maps:Og,lights_fragment_end:Bg,logdepthbuf_fragment:zg,logdepthbuf_pars_fragment:kg,logdepthbuf_pars_vertex:Hg,logdepthbuf_vertex:Vg,map_fragment:Gg,map_pars_fragment:Wg,map_particle_fragment:Xg,map_particle_pars_fragment:qg,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:$g,morphinstance_vertex:Kg,morphcolor_vertex:Zg,morphnormal_vertex:Jg,morphtarget_pars_vertex:jg,morphtarget_vertex:Qg,normal_fragment_begin:t_,normal_fragment_maps:e_,normal_pars_fragment:n_,normal_pars_vertex:i_,normal_vertex:s_,normalmap_pars_fragment:o_,clearcoat_normal_fragment_begin:r_,clearcoat_normal_fragment_maps:a_,clearcoat_pars_fragment:c_,iridescence_pars_fragment:l_,opaque_fragment:d_,packing:h_,premultiplied_alpha_fragment:u_,project_vertex:f_,dithering_fragment:p_,dithering_pars_fragment:m_,roughnessmap_fragment:g_,roughnessmap_pars_fragment:__,shadowmap_pars_fragment:v_,shadowmap_pars_vertex:x_,shadowmap_vertex:y_,shadowmask_pars_fragment:w_,skinbase_vertex:M_,skinning_pars_vertex:S_,skinning_vertex:b_,skinnormal_vertex:E_,specularmap_fragment:T_,specularmap_pars_fragment:A_,tonemapping_fragment:R_,tonemapping_pars_fragment:C_,transmission_fragment:P_,transmission_pars_fragment:I_,uv_pars_fragment:L_,uv_pars_vertex:D_,uv_vertex:U_,worldpos_vertex:N_,background_vert:F_,background_frag:O_,backgroundCube_vert:B_,backgroundCube_frag:z_,cube_vert:k_,cube_frag:H_,depth_vert:V_,depth_frag:G_,distanceRGBA_vert:W_,distanceRGBA_frag:X_,equirect_vert:q_,equirect_frag:Y_,linedashed_vert:$_,linedashed_frag:K_,meshbasic_vert:Z_,meshbasic_frag:J_,meshlambert_vert:j_,meshlambert_frag:Q_,meshmatcap_vert:t1,meshmatcap_frag:e1,meshnormal_vert:n1,meshnormal_frag:i1,meshphong_vert:s1,meshphong_frag:o1,meshphysical_vert:r1,meshphysical_frag:a1,meshtoon_vert:c1,meshtoon_frag:l1,points_vert:d1,points_frag:h1,shadow_vert:u1,shadow_frag:f1,sprite_vert:p1,sprite_frag:m1},Nt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},xi={basic:{uniforms:On([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:On([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new ae(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:On([Nt.common,Nt.specularmap,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,Nt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:On([Nt.common,Nt.envmap,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.roughnessmap,Nt.metalnessmap,Nt.fog,Nt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:On([Nt.common,Nt.aomap,Nt.lightmap,Nt.emissivemap,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.gradientmap,Nt.fog,Nt.lights,{emissive:{value:new ae(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:On([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,Nt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:On([Nt.points,Nt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:On([Nt.common,Nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:On([Nt.common,Nt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:On([Nt.common,Nt.bumpmap,Nt.normalmap,Nt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:On([Nt.sprite,Nt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:On([Nt.common,Nt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:On([Nt.lights,Nt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};xi.physical={uniforms:On([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const jr={r:0,b:0,g:0},Ps=new Si,g1=new He;function _1(i,t,e,n,s,o,r){const a=new ae(0);let c=o===!0?0:1,l,d,u=null,h=0,f=null;function g(x){let w=x.isScene===!0?x.background:null;return w&&w.isTexture&&(w=(x.backgroundBlurriness>0?e:t).get(w)),w}function v(x){let w=!1;const T=g(x);T===null?m(a,c):T&&T.isColor&&(m(T,1),w=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,r):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function p(x,w){const T=g(w);T&&(T.isCubeTexture||T.mapping===Ba)?(d===void 0&&(d=new y(new J(1,1,1),new bi({name:"BackgroundCubeMaterial",uniforms:No(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(L,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Ps.copy(w.backgroundRotation),Ps.x*=-1,Ps.y*=-1,Ps.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(Ps.y*=-1,Ps.z*=-1),d.material.uniforms.envMap.value=T,d.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(g1.makeRotationFromEuler(Ps)),d.material.toneMapped=Oe.getTransfer(T.colorSpace)!==Qe,(u!==T||h!==T.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,u=T,h=T.version,f=i.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new y(new Ue(2,2),new bi({name:"BackgroundMaterial",uniforms:No(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:gs,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Oe.getTransfer(T.colorSpace)!==Qe,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(u!==T||h!==T.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=T,h=T.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,w){x.getRGB(jr,rp(i)),n.buffers.color.setClear(jr.r,jr.g,jr.b,w,r)}return{getClearColor:function(){return a},setClearColor:function(x,w=1){a.set(x),c=w,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:v,addToRenderList:p}}function v1(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let o=s,r=!1;function a(_,b,U,O,z){let Z=!1;const F=u(O,U,b);o!==F&&(o=F,l(o.object)),Z=f(_,O,U,z),Z&&g(_,O,U,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(Z||r)&&(r=!1,T(_,b,U,O),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function u(_,b,U){const O=U.wireframe===!0;let z=n[_.id];z===void 0&&(z={},n[_.id]=z);let Z=z[b.id];Z===void 0&&(Z={},z[b.id]=Z);let F=Z[O];return F===void 0&&(F=h(c()),Z[O]=F),F}function h(_){const b=[],U=[],O=[];for(let z=0;z<e;z++)b[z]=0,U[z]=0,O[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:U,attributeDivisors:O,object:_,attributes:{},index:null}}function f(_,b,U,O){const z=o.attributes,Z=b.attributes;let F=0;const j=U.getAttributes();for(const Y in j)if(j[Y].location>=0){const Mt=z[Y];let Ct=Z[Y];if(Ct===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(Ct=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(Ct=_.instanceColor)),Mt===void 0||Mt.attribute!==Ct||Ct&&Mt.data!==Ct.data)return!0;F++}return o.attributesNum!==F||o.index!==O}function g(_,b,U,O){const z={},Z=b.attributes;let F=0;const j=U.getAttributes();for(const Y in j)if(j[Y].location>=0){let Mt=Z[Y];Mt===void 0&&(Y==="instanceMatrix"&&_.instanceMatrix&&(Mt=_.instanceMatrix),Y==="instanceColor"&&_.instanceColor&&(Mt=_.instanceColor));const Ct={};Ct.attribute=Mt,Mt&&Mt.data&&(Ct.data=Mt.data),z[Y]=Ct,F++}o.attributes=z,o.attributesNum=F,o.index=O}function v(){const _=o.newAttributes;for(let b=0,U=_.length;b<U;b++)_[b]=0}function p(_){m(_,0)}function m(_,b){const U=o.newAttributes,O=o.enabledAttributes,z=o.attributeDivisors;U[_]=1,O[_]===0&&(i.enableVertexAttribArray(_),O[_]=1),z[_]!==b&&(i.vertexAttribDivisor(_,b),z[_]=b)}function x(){const _=o.newAttributes,b=o.enabledAttributes;for(let U=0,O=b.length;U<O;U++)b[U]!==_[U]&&(i.disableVertexAttribArray(U),b[U]=0)}function w(_,b,U,O,z,Z,F){F===!0?i.vertexAttribIPointer(_,b,U,z,Z):i.vertexAttribPointer(_,b,U,O,z,Z)}function T(_,b,U,O){v();const z=O.attributes,Z=U.getAttributes(),F=b.defaultAttributeValues;for(const j in Z){const Y=Z[j];if(Y.location>=0){let ht=z[j];if(ht===void 0&&(j==="instanceMatrix"&&_.instanceMatrix&&(ht=_.instanceMatrix),j==="instanceColor"&&_.instanceColor&&(ht=_.instanceColor)),ht!==void 0){const Mt=ht.normalized,Ct=ht.itemSize,$t=t.get(ht);if($t===void 0)continue;const ne=$t.buffer,nt=$t.type,vt=$t.bytesPerElement,Lt=nt===i.INT||nt===i.UNSIGNED_INT||ht.gpuType===td;if(ht.isInterleavedBufferAttribute){const Ft=ht.data,oe=Ft.stride,Yt=ht.offset;if(Ft.isInstancedInterleavedBuffer){for(let fe=0;fe<Y.locationSize;fe++)m(Y.location+fe,Ft.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Ft.meshPerAttribute*Ft.count)}else for(let fe=0;fe<Y.locationSize;fe++)p(Y.location+fe);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let fe=0;fe<Y.locationSize;fe++)w(Y.location+fe,Ct/Y.locationSize,nt,Mt,oe*vt,(Yt+Ct/Y.locationSize*fe)*vt,Lt)}else{if(ht.isInstancedBufferAttribute){for(let Ft=0;Ft<Y.locationSize;Ft++)m(Y.location+Ft,ht.meshPerAttribute);_.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Ft=0;Ft<Y.locationSize;Ft++)p(Y.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Ft=0;Ft<Y.locationSize;Ft++)w(Y.location+Ft,Ct/Y.locationSize,nt,Mt,Ct*vt,Ct/Y.locationSize*Ft*vt,Lt)}}else if(F!==void 0){const Mt=F[j];if(Mt!==void 0)switch(Mt.length){case 2:i.vertexAttrib2fv(Y.location,Mt);break;case 3:i.vertexAttrib3fv(Y.location,Mt);break;case 4:i.vertexAttrib4fv(Y.location,Mt);break;default:i.vertexAttrib1fv(Y.location,Mt)}}}}x()}function L(){B();for(const _ in n){const b=n[_];for(const U in b){const O=b[U];for(const z in O)d(O[z].object),delete O[z];delete b[U]}delete n[_]}}function I(_){if(n[_.id]===void 0)return;const b=n[_.id];for(const U in b){const O=b[U];for(const z in O)d(O[z].object),delete O[z];delete b[U]}delete n[_.id]}function P(_){for(const b in n){const U=n[b];if(U[_.id]===void 0)continue;const O=U[_.id];for(const z in O)d(O[z].object),delete O[z];delete U[_.id]}}function B(){Q(),r=!0,o!==s&&(o=s,l(o.object))}function Q(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:B,resetDefaultState:Q,dispose:L,releaseStatesOfGeometry:I,releaseStatesOfProgram:P,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function x1(i,t,e){let n;function s(l){n=l}function o(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function r(l,d,u){u!==0&&(i.drawArraysInstanced(n,l,d,u),e.update(d,n,u))}function a(l,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,u);let f=0;for(let g=0;g<u;g++)f+=d[g];e.update(f,n,1)}function c(l,d,u,h){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)r(l[g],d[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,h,0,u);let g=0;for(let v=0;v<u;v++)g+=d[v];for(let v=0;v<h.length;v++)e.update(g,n,h[v])}}this.setMode=s,this.render=o,this.renderInstances=r,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function y1(i,t,e,n){let s;function o(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(P){return!(P!==mi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const B=P===Oo&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Wi&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Bi&&!B)}function c(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const u=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(h===!0){const P=t.get("EXT_clip_control");P.clipControlEXT(P.LOWER_LEFT_EXT,P.ZERO_TO_ONE_EXT)}const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,I=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:c,textureFormatReadable:r,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:w,maxFragmentUniforms:T,vertexTextures:L,maxSamples:I}}function w1(i){const t=this;let e=null,n=0,s=!1,o=!1;const r=new ls,a=new ye,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const f=u.length!==0||h||n!==0||s;return s=h,n=u.length,f},this.beginShadows=function(){o=!0,d(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(u,h){e=d(u,h,0)},this.setState=function(u,h,f){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=i.get(u);if(!s||g===null||g.length===0||o&&!p)o?d(null):l();else{const x=o?0:n,w=x*4;let T=m.clippingState||null;c.value=T,T=d(g,h,w,f);for(let L=0;L!==w;++L)T[L]=e[L];m.clippingState=T,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,h,f,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const m=f+v*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let w=0,T=f;w!==v;++w,T+=4)r.copy(u[w]).applyMatrix4(x,a),r.normal.toArray(p,T),p[T+3]=r.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}function M1(i){let t=new WeakMap;function e(r,a){return a===_l?r.mapping=Po:a===vl&&(r.mapping=Io),r}function n(r){if(r&&r.isTexture){const a=r.mapping;if(a===_l||a===vl)if(t.has(r)){const c=t.get(r).texture;return e(c,r.mapping)}else{const c=r.image;if(c&&c.height>0){const l=new Dm(c.height);return l.fromEquirectangularTexture(i,r),t.set(r,l),r.addEventListener("dispose",s),e(l.texture,r.mapping)}else return null}}return r}function s(r){const a=r.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap}return{get:n,dispose:o}}class hp extends cp{constructor(t=-1,e=1,n=1,s=-1,o=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=o,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,o,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=o,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let o=n-t,r=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=l*this.view.offsetX,r=o+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(o,r,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Mo=4,Pu=[.125,.215,.35,.446,.526,.582],Bs=20,Hc=new hp,Iu=new ae;let Vc=null,Gc=0,Wc=0,Xc=!1;const Ns=(1+Math.sqrt(5))/2,mo=1/Ns,Lu=[new D(-Ns,mo,0),new D(Ns,mo,0),new D(-mo,0,Ns),new D(mo,0,Ns),new D(0,Ns,-mo),new D(0,Ns,mo),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class Du{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Vc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const o=this._allocateTargets();return o.depthBuffer=!0,this._sceneToCubeUV(t,n,s,o),e>0&&this._blur(o,0,0,e),this._applyPMREM(o),this._cleanup(o),o}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vc,Gc,Wc),this._renderer.xr.enabled=Xc,t.scissorTest=!1,Qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Po||t.mapping===Io?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),Xc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:fi,minFilter:fi,generateMipmaps:!1,type:Oo,format:mi,colorSpace:xs,depthBuffer:!1},s=Uu(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uu(t,e,n);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S1(o)),this._blurMaterial=b1(o,t,e)}return s}_compileMaterial(t){const e=new y(this._lodPlanes[0],t);this._renderer.compile(e,Hc)}_sceneToCubeUV(t,e,n,s){const a=new Bn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,h=d.toneMapping;d.getClearColor(Iu),d.toneMapping=fs,d.autoClear=!1;const f=new Ve({name:"PMREM.Background",side:kn,depthWrite:!1,depthTest:!1}),g=new y(new J,f);let v=!1;const p=t.background;p?p.isColor&&(f.color.copy(p),t.background=null,v=!0):(f.color.copy(Iu),v=!0);for(let m=0;m<6;m++){const x=m%3;x===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):x===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const w=this._cubeSize;Qr(s,x*w,m>2?w:0,w,w),d.setRenderTarget(s),v&&d.render(g,a),d.render(t,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=h,d.autoClear=u,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Po||t.mapping===Io;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nu());const o=s?this._cubemapMaterial:this._equirectMaterial,r=new y(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=t;const c=this._cubeSize;Qr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(r,Hc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let o=1;o<s;o++){const r=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Lu[(s-o-1)%Lu.length];this._blur(t,o-1,o,r,a)}e.autoClear=n}_blur(t,e,n,s,o){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,n,s,"latitudinal",o),this._halfBlur(r,t,n,n,s,"longitudinal",o)}_halfBlur(t,e,n,s,o,r,a){const c=this._renderer,l=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new y(this._lodPlanes[s],l),h=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(o)?Math.PI/(2*f):2*Math.PI/(2*Bs-1),v=o/g,p=isFinite(o)?1+Math.floor(d*v):Bs;p>Bs&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Bs}`);const m=[];let x=0;for(let P=0;P<Bs;++P){const B=P/v,Q=Math.exp(-B*B/2);m.push(Q),P===0?x+=Q:P<p&&(x+=2*Q)}for(let P=0;P<m.length;P++)m[P]=m[P]/x;h.envMap.value=t.texture,h.samples.value=p,h.weights.value=m,h.latitudinal.value=r==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:w}=this;h.dTheta.value=g,h.mipInt.value=w-n;const T=this._sizeLods[s],L=3*T*(s>w-Mo?s-w+Mo:0),I=4*(this._cubeSize-T);Qr(e,L,I,3*T,2*T),c.setRenderTarget(e),c.render(u,Hc)}}function S1(i){const t=[],e=[],n=[];let s=i;const o=i-Mo+1+Pu.length;for(let r=0;r<o;r++){const a=Math.pow(2,s);e.push(a);let c=1/a;r>i-Mo?c=Pu[r-i+Mo-1]:r===0&&(c=0),n.push(c);const l=1/(a-2),d=-l,u=1+l,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,g=6,v=3,p=2,m=1,x=new Float32Array(v*g*f),w=new Float32Array(p*g*f),T=new Float32Array(m*g*f);for(let I=0;I<f;I++){const P=I%3*2/3-1,B=I>2?0:-1,Q=[P,B,0,P+2/3,B,0,P+2/3,B+1,0,P,B,0,P+2/3,B+1,0,P,B+1,0];x.set(Q,v*g*I),w.set(h,p*g*I);const _=[I,I,I,I,I,I];T.set(_,m*g*I)}const L=new Sn;L.setAttribute("position",new oi(x,v)),L.setAttribute("uv",new oi(w,p)),L.setAttribute("faceIndex",new oi(T,m)),t.push(L),s>Mo&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Uu(i,t,e){const n=new _s(i,t,e);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function b1(i,t,e){const n=new Float32Array(Bs),s=new D(0,1,0);return new bi({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hd(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function Nu(){return new bi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hd(),fragmentShader:`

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
		`,blending:us,depthTest:!1,depthWrite:!1})}function Fu(){return new bi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:us,depthTest:!1,depthWrite:!1})}function hd(){return`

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
	`}function E1(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===_l||c===vl,d=c===Po||c===Io;if(l||d){let u=t.get(a);const h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Du(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new Du(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",o),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function o(a){const c=a.target;c.removeEventListener("dispose",o);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:r}}function T1(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&va("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function A1(i,t,e,n){const s={},o=new WeakMap;function r(u){const h=u.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);for(const g in h.morphAttributes){const v=h.morphAttributes[g];for(let p=0,m=v.length;p<m;p++)t.remove(v[p])}h.removeEventListener("dispose",r),delete s[h.id];const f=o.get(h);f&&(t.remove(f),o.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return s[h.id]===!0||(h.addEventListener("dispose",r),s[h.id]=!0,e.memory.geometries++),h}function c(u){const h=u.attributes;for(const g in h)t.update(h[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const v=f[g];for(let p=0,m=v.length;p<m;p++)t.update(v[p],i.ARRAY_BUFFER)}}function l(u){const h=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let w=0,T=x.length;w<T;w+=3){const L=x[w+0],I=x[w+1],P=x[w+2];h.push(L,I,I,P,P,L)}}else if(g!==void 0){const x=g.array;v=g.version;for(let w=0,T=x.length/3-1;w<T;w+=3){const L=w+0,I=w+1,P=w+2;h.push(L,I,I,P,P,L)}}else return;const p=new(Qf(h)?op:sp)(h,1);p.version=v;const m=o.get(u);m&&t.remove(m),o.set(u,p)}function d(u){const h=o.get(u);if(h){const f=u.index;f!==null&&h.version<f.version&&l(u)}else l(u);return o.get(u)}return{get:a,update:c,getWireframeAttribute:d}}function R1(i,t,e){let n;function s(h){n=h}let o,r;function a(h){o=h.type,r=h.bytesPerElement}function c(h,f){i.drawElements(n,f,o,h*r),e.update(f,n,1)}function l(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,o,h*r,g),e.update(f,n,g))}function d(h,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,o,h,0,g);let p=0;for(let m=0;m<g;m++)p+=f[m];e.update(p,n,1)}function u(h,f,g,v){if(g===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<h.length;m++)l(h[m]/r,f[m],v[m]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,o,h,0,v,0,g);let m=0;for(let x=0;x<g;x++)m+=f[x];for(let x=0;x<v.length;x++)e.update(m,n,v[x])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function C1(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(o,r,a){switch(e.calls++,r){case i.TRIANGLES:e.triangles+=a*(o/3);break;case i.LINES:e.lines+=a*(o/2);break;case i.LINE_STRIP:e.lines+=a*(o-1);break;case i.LINE_LOOP:e.lines+=a*o;break;case i.POINTS:e.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function P1(i,t,e){const n=new WeakMap,s=new Be;function o(r,a,c){const l=r.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(a);if(h===void 0||h.count!==u){let Q=function(){P.dispose(),n.delete(a),a.removeEventListener("dispose",Q)};h!==void 0&&h.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let w=0;f===!0&&(w=1),g===!0&&(w=2),v===!0&&(w=3);let T=a.attributes.position.count*w,L=1;T>t.maxTextureSize&&(L=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);const I=new Float32Array(T*L*4*u),P=new ep(I,T,L,u);P.type=Bi,P.needsUpdate=!0;const B=w*4;for(let _=0;_<u;_++){const b=p[_],U=m[_],O=x[_],z=T*L*4*_;for(let Z=0;Z<b.count;Z++){const F=Z*B;f===!0&&(s.fromBufferAttribute(b,Z),I[z+F+0]=s.x,I[z+F+1]=s.y,I[z+F+2]=s.z,I[z+F+3]=0),g===!0&&(s.fromBufferAttribute(U,Z),I[z+F+4]=s.x,I[z+F+5]=s.y,I[z+F+6]=s.z,I[z+F+7]=0),v===!0&&(s.fromBufferAttribute(O,Z),I[z+F+8]=s.x,I[z+F+9]=s.y,I[z+F+10]=s.z,I[z+F+11]=O.itemSize===4?s.w:1)}}h={count:u,texture:P,size:new kt(T,L)},n.set(a,h),a.addEventListener("dispose",Q)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",r.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:o}}function I1(i,t,e,n){let s=new WeakMap;function o(c){const l=n.render.frame,d=c.geometry,u=t.get(c,d);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return u}function r(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:o,dispose:r}}class up extends Cn{constructor(t,e,n,s,o,r,a,c,l,d=bo){if(d!==bo&&d!==Do)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===bo&&(n=Hs),n===void 0&&d===Do&&(n=Lo),super(null,s,o,r,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:si,this.minFilter=c!==void 0?c:si,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const fp=new Cn,Ou=new up(1,1),pp=new ep,mp=new _m,gp=new lp,Bu=[],zu=[],ku=new Float32Array(16),Hu=new Float32Array(9),Vu=new Float32Array(4);function zo(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let o=Bu[s];if(o===void 0&&(o=new Float32Array(s),Bu[s]=o),t!==0){n.toArray(o,0);for(let r=1,a=0;r!==t;++r)a+=e,i[r].toArray(o,a)}return o}function fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function pn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ka(i,t){let e=zu[t];e===void 0&&(e=new Int32Array(t),zu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function L1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function D1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2fv(this.addr,t),pn(e,t)}}function U1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(fn(e,t))return;i.uniform3fv(this.addr,t),pn(e,t)}}function N1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4fv(this.addr,t),pn(e,t)}}function F1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;Vu.set(n),i.uniformMatrix2fv(this.addr,!1,Vu),pn(e,n)}}function O1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;Hu.set(n),i.uniformMatrix3fv(this.addr,!1,Hu),pn(e,n)}}function B1(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),pn(e,t)}else{if(fn(e,n))return;ku.set(n),i.uniformMatrix4fv(this.addr,!1,ku),pn(e,n)}}function z1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function k1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2iv(this.addr,t),pn(e,t)}}function H1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3iv(this.addr,t),pn(e,t)}}function V1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4iv(this.addr,t),pn(e,t)}}function G1(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function W1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(fn(e,t))return;i.uniform2uiv(this.addr,t),pn(e,t)}}function X1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(fn(e,t))return;i.uniform3uiv(this.addr,t),pn(e,t)}}function q1(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(fn(e,t))return;i.uniform4uiv(this.addr,t),pn(e,t)}}function Y1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let o;this.type===i.SAMPLER_2D_SHADOW?(Ou.compareFunction=jf,o=Ou):o=fp,e.setTexture2D(t||o,s)}function $1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||mp,s)}function K1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||gp,s)}function Z1(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||pp,s)}function J1(i){switch(i){case 5126:return L1;case 35664:return D1;case 35665:return U1;case 35666:return N1;case 35674:return F1;case 35675:return O1;case 35676:return B1;case 5124:case 35670:return z1;case 35667:case 35671:return k1;case 35668:case 35672:return H1;case 35669:case 35673:return V1;case 5125:return G1;case 36294:return W1;case 36295:return X1;case 36296:return q1;case 35678:case 36198:case 36298:case 36306:case 35682:return Y1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return K1;case 36289:case 36303:case 36311:case 36292:return Z1}}function j1(i,t){i.uniform1fv(this.addr,t)}function Q1(i,t){const e=zo(t,this.size,2);i.uniform2fv(this.addr,e)}function tv(i,t){const e=zo(t,this.size,3);i.uniform3fv(this.addr,e)}function ev(i,t){const e=zo(t,this.size,4);i.uniform4fv(this.addr,e)}function nv(i,t){const e=zo(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function iv(i,t){const e=zo(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function sv(i,t){const e=zo(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ov(i,t){i.uniform1iv(this.addr,t)}function rv(i,t){i.uniform2iv(this.addr,t)}function av(i,t){i.uniform3iv(this.addr,t)}function cv(i,t){i.uniform4iv(this.addr,t)}function lv(i,t){i.uniform1uiv(this.addr,t)}function dv(i,t){i.uniform2uiv(this.addr,t)}function hv(i,t){i.uniform3uiv(this.addr,t)}function uv(i,t){i.uniform4uiv(this.addr,t)}function fv(i,t,e){const n=this.cache,s=t.length,o=ka(e,s);fn(n,o)||(i.uniform1iv(this.addr,o),pn(n,o));for(let r=0;r!==s;++r)e.setTexture2D(t[r]||fp,o[r])}function pv(i,t,e){const n=this.cache,s=t.length,o=ka(e,s);fn(n,o)||(i.uniform1iv(this.addr,o),pn(n,o));for(let r=0;r!==s;++r)e.setTexture3D(t[r]||mp,o[r])}function mv(i,t,e){const n=this.cache,s=t.length,o=ka(e,s);fn(n,o)||(i.uniform1iv(this.addr,o),pn(n,o));for(let r=0;r!==s;++r)e.setTextureCube(t[r]||gp,o[r])}function gv(i,t,e){const n=this.cache,s=t.length,o=ka(e,s);fn(n,o)||(i.uniform1iv(this.addr,o),pn(n,o));for(let r=0;r!==s;++r)e.setTexture2DArray(t[r]||pp,o[r])}function _v(i){switch(i){case 5126:return j1;case 35664:return Q1;case 35665:return tv;case 35666:return ev;case 35674:return nv;case 35675:return iv;case 35676:return sv;case 5124:case 35670:return ov;case 35667:case 35671:return rv;case 35668:case 35672:return av;case 35669:case 35673:return cv;case 5125:return lv;case 36294:return dv;case 36295:return hv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return pv;case 35680:case 36300:case 36308:case 36293:return mv;case 36289:case 36303:case 36311:case 36292:return gv}}class vv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=J1(e.type)}}class xv{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=_v(e.type)}}class yv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let o=0,r=s.length;o!==r;++o){const a=s[o];a.setValue(t,e[a.id],n)}}}const qc=/(\w+)(\])?(\[|\.)?/g;function Gu(i,t){i.seq.push(t),i.map[t.id]=t}function wv(i,t,e){const n=i.name,s=n.length;for(qc.lastIndex=0;;){const o=qc.exec(n),r=qc.lastIndex;let a=o[1];const c=o[2]==="]",l=o[3];if(c&&(a=a|0),l===void 0||l==="["&&r+2===s){Gu(e,l===void 0?new vv(a,i,t):new xv(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new yv(a),Gu(e,u)),e=u}}}class xa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const o=t.getActiveUniform(e,s),r=t.getUniformLocation(e,o.name);wv(o,r,this)}}setValue(t,e,n,s){const o=this.map[e];o!==void 0&&o.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let o=0,r=e.length;o!==r;++o){const a=e[o],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,o=t.length;s!==o;++s){const r=t[s];r.id in e&&n.push(r)}return n}}function Wu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Mv=37297;let Sv=0;function bv(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),o=Math.min(t+6,e.length);for(let r=s;r<o;r++){const a=r+1;n.push(`${a===t?">":" "} ${a}: ${e[r]}`)}return n.join(`
`)}function Ev(i){const t=Oe.getPrimaries(Oe.workingColorSpace),e=Oe.getPrimaries(i);let n;switch(t===e?n="":t===Ca&&e===Ra?n="LinearDisplayP3ToLinearSRGB":t===Ra&&e===Ca&&(n="LinearSRGBToLinearDisplayP3"),i){case xs:case za:return[n,"LinearTransferOETF"];case Se:case ad:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Xu(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const o=/ERROR: 0:(\d+)/.exec(s);if(o){const r=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+bv(i.getShaderSource(t),r)}else return s}function Tv(i,t){const e=Ev(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Av(i,t){let e;switch(t){case E0:e="Linear";break;case T0:e="Reinhard";break;case A0:e="Cineon";break;case zf:e="ACESFilmic";break;case C0:e="AgX";break;case P0:e="Neutral";break;case R0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ta=new D;function Rv(){Oe.getLuminanceCoefficients(ta);const i=ta.x.toFixed(4),t=ta.y.toFixed(4),e=ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hr).join(`
`)}function Pv(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Iv(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const o=i.getActiveAttrib(t,s),r=o.name;let a=1;o.type===i.FLOAT_MAT2&&(a=2),o.type===i.FLOAT_MAT3&&(a=3),o.type===i.FLOAT_MAT4&&(a=4),e[r]={type:o.type,location:i.getAttribLocation(t,r),locationSize:a}}return e}function hr(i){return i!==""}function qu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Lv=/^[ \t]*#include +<([\w\d./]+)>/gm;function $l(i){return i.replace(Lv,Uv)}const Dv=new Map;function Uv(i,t){let e=xe[t];if(e===void 0){const n=Dv.get(t);if(n!==void 0)e=xe[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $l(e)}const Nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $u(i){return i.replace(Nv,Fv)}function Fv(i,t,e,n){let s="";for(let o=parseInt(t);o<parseInt(e);o++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return s}function Ku(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ov(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ff?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Of?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Oi&&(t="SHADOWMAP_TYPE_VSM"),t}function Bv(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Po:case Io:t="ENVMAP_TYPE_CUBE";break;case Ba:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zv(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Io:t="ENVMAP_MODE_REFRACTION";break}return t}function kv(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Bf:t="ENVMAP_BLENDING_MULTIPLY";break;case S0:t="ENVMAP_BLENDING_MIX";break;case b0:t="ENVMAP_BLENDING_ADD";break}return t}function Hv(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Vv(i,t,e,n){const s=i.getContext(),o=e.defines;let r=e.vertexShader,a=e.fragmentShader;const c=Ov(e),l=Bv(e),d=zv(e),u=kv(e),h=Hv(e),f=Cv(e),g=Pv(o),v=s.createProgram();let p,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(hr).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(hr).join(`
`),m.length>0&&(m+=`
`)):(p=[Ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hr).join(`
`),m=[Ku(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fs?"#define TONE_MAPPING":"",e.toneMapping!==fs?xe.tonemapping_pars_fragment:"",e.toneMapping!==fs?Av("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,Tv("linearToOutputTexel",e.outputColorSpace),Rv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hr).join(`
`)),r=$l(r),r=qu(r,e),r=Yu(r,e),a=$l(a),a=qu(a,e),a=Yu(a,e),r=$u(r),a=$u(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===hu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===hu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const w=x+p+r,T=x+m+a,L=Wu(s,s.VERTEX_SHADER,w),I=Wu(s,s.FRAGMENT_SHADER,T);s.attachShader(v,L),s.attachShader(v,I),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function P(b){if(i.debug.checkShaderErrors){const U=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(L).trim(),z=s.getShaderInfoLog(I).trim();let Z=!0,F=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,L,I);else{const j=Xu(s,L,"vertex"),Y=Xu(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+U+`
`+j+`
`+Y)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(O===""||z==="")&&(F=!1);F&&(b.diagnostics={runnable:Z,programLog:U,vertexShader:{log:O,prefix:p},fragmentShader:{log:z,prefix:m}})}s.deleteShader(L),s.deleteShader(I),B=new xa(s,v),Q=Iv(s,v)}let B;this.getUniforms=function(){return B===void 0&&P(this),B};let Q;this.getAttributes=function(){return Q===void 0&&P(this),Q};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,Mv)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=I,this}let Gv=0;class Wv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),o=this._getShaderStage(n),r=this._getShaderCacheForMaterial(t);return r.has(s)===!1&&(r.add(s),s.usedTimes++),r.has(o)===!1&&(r.add(o),o.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Xv(t),e.set(t,n)),n}}class Xv{constructor(t){this.id=Gv++,this.code=t,this.usedTimes=0}}function qv(i,t,e,n,s,o,r){const a=new np,c=new Wv,l=new Set,d=[],u=s.logarithmicDepthBuffer,h=s.reverseDepthBuffer,f=s.vertexTextures;let g=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,b,U,O,z){const Z=O.fog,F=z.geometry,j=_.isMeshStandardMaterial?O.environment:null,Y=(_.isMeshStandardMaterial?e:t).get(_.envMap||j),ht=Y&&Y.mapping===Ba?Y.image.height:null,Mt=v[_.type];_.precision!==null&&(g=s.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));const Ct=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,$t=Ct!==void 0?Ct.length:0;let ne=0;F.morphAttributes.position!==void 0&&(ne=1),F.morphAttributes.normal!==void 0&&(ne=2),F.morphAttributes.color!==void 0&&(ne=3);let nt,vt,Lt,Ft;if(Mt){const he=xi[Mt];nt=he.vertexShader,vt=he.fragmentShader}else nt=_.vertexShader,vt=_.fragmentShader,c.update(_),Lt=c.getVertexShaderID(_),Ft=c.getFragmentShaderID(_);const oe=i.getRenderTarget(),Yt=z.isInstancedMesh===!0,fe=z.isBatchedMesh===!0,_e=!!_.map,de=!!_.matcap,A=!!Y,ut=!!_.aoMap,it=!!_.lightMap,ot=!!_.bumpMap,lt=!!_.normalMap,St=!!_.displacementMap,Rt=!!_.emissiveMap,R=!!_.metalnessMap,S=!!_.roughnessMap,N=_.anisotropy>0,rt=_.clearcoat>0,pt=_.dispersion>0,ct=_.iridescence>0,Bt=_.sheen>0,It=_.transmission>0,at=N&&!!_.anisotropyMap,le=rt&&!!_.clearcoatMap,yt=rt&&!!_.clearcoatNormalMap,dt=rt&&!!_.clearcoatRoughnessMap,st=ct&&!!_.iridescenceMap,xt=ct&&!!_.iridescenceThicknessMap,mt=Bt&&!!_.sheenColorMap,Wt=Bt&&!!_.sheenRoughnessMap,Dt=!!_.specularMap,re=!!_.specularColorMap,k=!!_.specularIntensityMap,bt=It&&!!_.transmissionMap,G=It&&!!_.thicknessMap,et=!!_.gradientMap,gt=!!_.alphaMap,K=_.alphaTest>0,_t=!!_.alphaHash,Gt=!!_.extensions;let se=fs;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(se=i.toneMapping);const Kt={shaderID:Mt,shaderType:_.type,shaderName:_.name,vertexShader:nt,fragmentShader:vt,defines:_.defines,customVertexShaderID:Lt,customFragmentShaderID:Ft,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:fe,batchingColor:fe&&z._colorsTexture!==null,instancing:Yt,instancingColor:Yt&&z.instanceColor!==null,instancingMorph:Yt&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:xs,alphaToCoverage:!!_.alphaToCoverage,map:_e,matcap:de,envMap:A,envMapMode:A&&Y.mapping,envMapCubeUVHeight:ht,aoMap:ut,lightMap:it,bumpMap:ot,normalMap:lt,displacementMap:f&&St,emissiveMap:Rt,normalMapObjectSpace:lt&&_.normalMapType===B0,normalMapTangentSpace:lt&&_.normalMapType===Jf,metalnessMap:R,roughnessMap:S,anisotropy:N,anisotropyMap:at,clearcoat:rt,clearcoatMap:le,clearcoatNormalMap:yt,clearcoatRoughnessMap:dt,dispersion:pt,iridescence:ct,iridescenceMap:st,iridescenceThicknessMap:xt,sheen:Bt,sheenColorMap:mt,sheenRoughnessMap:Wt,specularMap:Dt,specularColorMap:re,specularIntensityMap:k,transmission:It,transmissionMap:bt,thicknessMap:G,gradientMap:et,opaque:_.transparent===!1&&_.blending===So&&_.alphaToCoverage===!1,alphaMap:gt,alphaTest:K,alphaHash:_t,combine:_.combine,mapUv:_e&&p(_.map.channel),aoMapUv:ut&&p(_.aoMap.channel),lightMapUv:it&&p(_.lightMap.channel),bumpMapUv:ot&&p(_.bumpMap.channel),normalMapUv:lt&&p(_.normalMap.channel),displacementMapUv:St&&p(_.displacementMap.channel),emissiveMapUv:Rt&&p(_.emissiveMap.channel),metalnessMapUv:R&&p(_.metalnessMap.channel),roughnessMapUv:S&&p(_.roughnessMap.channel),anisotropyMapUv:at&&p(_.anisotropyMap.channel),clearcoatMapUv:le&&p(_.clearcoatMap.channel),clearcoatNormalMapUv:yt&&p(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:dt&&p(_.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&p(_.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&p(_.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&p(_.sheenColorMap.channel),sheenRoughnessMapUv:Wt&&p(_.sheenRoughnessMap.channel),specularMapUv:Dt&&p(_.specularMap.channel),specularColorMapUv:re&&p(_.specularColorMap.channel),specularIntensityMapUv:k&&p(_.specularIntensityMap.channel),transmissionMapUv:bt&&p(_.transmissionMap.channel),thicknessMapUv:G&&p(_.thicknessMap.channel),alphaMapUv:gt&&p(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(lt||N),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!F.attributes.uv&&(_e||gt),fog:!!Z,useFog:_.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:h,skinning:z.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:$t,morphTextureStride:ne,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&U.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:_e&&_.map.isVideoTexture===!0&&Oe.getTransfer(_.map.colorSpace)===Qe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===nn,flipSided:_.side===kn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Gt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&_.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function x(_){const b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(const U in _.defines)b.push(U),b.push(_.defines[U]);return _.isRawShaderMaterial===!1&&(w(b,_),T(b,_),b.push(i.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function w(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapCubeUVHeight),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.morphAttributeCount),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function T(_,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reverseDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.alphaToCoverage&&a.enable(20),_.push(a.mask)}function L(_){const b=v[_.type];let U;if(b){const O=xi[b];U=ap.clone(O.uniforms)}else U=_.uniforms;return U}function I(_,b){let U;for(let O=0,z=d.length;O<z;O++){const Z=d[O];if(Z.cacheKey===b){U=Z,++U.usedTimes;break}}return U===void 0&&(U=new Vv(i,b,_,o),d.push(U)),U}function P(_){if(--_.usedTimes===0){const b=d.indexOf(_);d[b]=d[d.length-1],d.pop(),_.destroy()}}function B(_){c.remove(_)}function Q(){c.dispose()}return{getParameters:m,getProgramCacheKey:x,getUniforms:L,acquireProgram:I,releaseProgram:P,releaseShaderCache:B,programs:d,dispose:Q}}function Yv(){let i=new WeakMap;function t(r){return i.has(r)}function e(r){let a=i.get(r);return a===void 0&&(a={},i.set(r,a)),a}function n(r){i.delete(r)}function s(r,a,c){i.get(r)[a]=c}function o(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:o}}function $v(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Zu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Ju(){const i=[];let t=0;const e=[],n=[],s=[];function o(){t=0,e.length=0,n.length=0,s.length=0}function r(u,h,f,g,v,p){let m=i[t];return m===void 0?(m={id:u.id,object:u,geometry:h,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:p},i[t]=m):(m.id=u.id,m.object=u,m.geometry=h,m.material=f,m.groupOrder=g,m.renderOrder=u.renderOrder,m.z=v,m.group=p),t++,m}function a(u,h,f,g,v,p){const m=r(u,h,f,g,v,p);f.transmission>0?n.push(m):f.transparent===!0?s.push(m):e.push(m)}function c(u,h,f,g,v,p){const m=r(u,h,f,g,v,p);f.transmission>0?n.unshift(m):f.transparent===!0?s.unshift(m):e.unshift(m)}function l(u,h){e.length>1&&e.sort(u||$v),n.length>1&&n.sort(h||Zu),s.length>1&&s.sort(h||Zu)}function d(){for(let u=t,h=i.length;u<h;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:o,push:a,unshift:c,finish:d,sort:l}}function Kv(){let i=new WeakMap;function t(n,s){const o=i.get(n);let r;return o===void 0?(r=new Ju,i.set(n,[r])):s>=o.length?(r=new Ju,o.push(r)):r=o[s],r}function e(){i=new WeakMap}return{get:t,dispose:e}}function Zv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new ae};break;case"SpotLight":e={position:new D,direction:new D,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Jv(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let jv=0;function Qv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function tx(i){const t=new Zv,e=Jv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);const s=new D,o=new He,r=new He;function a(l){let d=0,u=0,h=0;for(let Q=0;Q<9;Q++)n.probe[Q].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,x=0,w=0,T=0,L=0,I=0,P=0;l.sort(Qv);for(let Q=0,_=l.length;Q<_;Q++){const b=l[Q],U=b.color,O=b.intensity,z=b.distance,Z=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)d+=U.r*O,u+=U.g*O,h+=U.b*O;else if(b.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(b.sh.coefficients[F],O);P++}else if(b.isDirectionalLight){const F=t.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const j=b.shadow,Y=e.get(b);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,n.directionalShadow[f]=Y,n.directionalShadowMap[f]=Z,n.directionalShadowMatrix[f]=b.shadow.matrix,x++}n.directional[f]=F,f++}else if(b.isSpotLight){const F=t.get(b);F.position.setFromMatrixPosition(b.matrixWorld),F.color.copy(U).multiplyScalar(O),F.distance=z,F.coneCos=Math.cos(b.angle),F.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),F.decay=b.decay,n.spot[v]=F;const j=b.shadow;if(b.map&&(n.spotLightMap[L]=b.map,L++,j.updateMatrices(b),b.castShadow&&I++),n.spotLightMatrix[v]=j.matrix,b.castShadow){const Y=e.get(b);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,n.spotShadow[v]=Y,n.spotShadowMap[v]=Z,T++}v++}else if(b.isRectAreaLight){const F=t.get(b);F.color.copy(U).multiplyScalar(O),F.halfWidth.set(b.width*.5,0,0),F.halfHeight.set(0,b.height*.5,0),n.rectArea[p]=F,p++}else if(b.isPointLight){const F=t.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),F.distance=b.distance,F.decay=b.decay,b.castShadow){const j=b.shadow,Y=e.get(b);Y.shadowIntensity=j.intensity,Y.shadowBias=j.bias,Y.shadowNormalBias=j.normalBias,Y.shadowRadius=j.radius,Y.shadowMapSize=j.mapSize,Y.shadowCameraNear=j.camera.near,Y.shadowCameraFar=j.camera.far,n.pointShadow[g]=Y,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=b.shadow.matrix,w++}n.point[g]=F,g++}else if(b.isHemisphereLight){const F=t.get(b);F.skyColor.copy(b.color).multiplyScalar(O),F.groundColor.copy(b.groundColor).multiplyScalar(O),n.hemi[m]=F,m++}}p>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Nt.LTC_FLOAT_1,n.rectAreaLTC2=Nt.LTC_FLOAT_2):(n.rectAreaLTC1=Nt.LTC_HALF_1,n.rectAreaLTC2=Nt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const B=n.hash;(B.directionalLength!==f||B.pointLength!==g||B.spotLength!==v||B.rectAreaLength!==p||B.hemiLength!==m||B.numDirectionalShadows!==x||B.numPointShadows!==w||B.numSpotShadows!==T||B.numSpotMaps!==L||B.numLightProbes!==P)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=g,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=T,n.spotShadowMap.length=T,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=T+L-I,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=I,n.numLightProbes=P,B.directionalLength=f,B.pointLength=g,B.spotLength=v,B.rectAreaLength=p,B.hemiLength=m,B.numDirectionalShadows=x,B.numPointShadows=w,B.numSpotShadows=T,B.numSpotMaps=L,B.numLightProbes=P,n.version=jv++)}function c(l,d){let u=0,h=0,f=0,g=0,v=0;const p=d.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){const w=l[m];if(w.isDirectionalLight){const T=n.directional[u];T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),u++}else if(w.isSpotLight){const T=n.spot[f];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(p),f++}else if(w.isRectAreaLight){const T=n.rectArea[g];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(p),r.identity(),o.copy(w.matrixWorld),o.premultiply(p),r.extractRotation(o),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(r),T.halfHeight.applyMatrix4(r),g++}else if(w.isPointLight){const T=n.point[h];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(p),h++}else if(w.isHemisphereLight){const T=n.hemi[v];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(p),v++}}}return{setup:a,setupView:c,state:n}}function ju(i){const t=new tx(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function o(d){e.push(d)}function r(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:r}}function ex(i){let t=new WeakMap;function e(s,o=0){const r=t.get(s);let a;return r===void 0?(a=new ju(i),t.set(s,[a])):o>=r.length?(a=new ju(i),r.push(a)):a=r[o],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class nx extends Bo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=F0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ix extends Bo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const sx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ox=`uniform sampler2D shadow_pass;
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
}`;function rx(i,t,e){let n=new dd;const s=new kt,o=new kt,r=new Be,a=new nx({depthPacking:O0}),c=new ix,l={},d=e.maxTextureSize,u={[gs]:kn,[kn]:gs,[nn]:nn},h=new bi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new kt},radius:{value:4}},vertexShader:sx,fragmentShader:ox}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new Sn;g.setAttribute("position",new oi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new y(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ff;let m=this.type;this.render=function(I,P,B){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||I.length===0)return;const Q=i.getRenderTarget(),_=i.getActiveCubeFace(),b=i.getActiveMipmapLevel(),U=i.state;U.setBlending(us),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const O=m!==Oi&&this.type===Oi,z=m===Oi&&this.type!==Oi;for(let Z=0,F=I.length;Z<F;Z++){const j=I[Z],Y=j.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);const ht=Y.getFrameExtents();if(s.multiply(ht),o.copy(Y.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(o.x=Math.floor(d/ht.x),s.x=o.x*ht.x,Y.mapSize.x=o.x),s.y>d&&(o.y=Math.floor(d/ht.y),s.y=o.y*ht.y,Y.mapSize.y=o.y)),Y.map===null||O===!0||z===!0){const Ct=this.type!==Oi?{minFilter:si,magFilter:si}:{};Y.map!==null&&Y.map.dispose(),Y.map=new _s(s.x,s.y,Ct),Y.map.texture.name=j.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();const Mt=Y.getViewportCount();for(let Ct=0;Ct<Mt;Ct++){const $t=Y.getViewport(Ct);r.set(o.x*$t.x,o.y*$t.y,o.x*$t.z,o.y*$t.w),U.viewport(r),Y.updateMatrices(j,Ct),n=Y.getFrustum(),T(P,B,Y.camera,j,this.type)}Y.isPointLightShadow!==!0&&this.type===Oi&&x(Y,B),Y.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(Q,_,b)};function x(I,P){const B=t.update(v);h.defines.VSM_SAMPLES!==I.blurSamples&&(h.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new _s(s.x,s.y)),h.uniforms.shadow_pass.value=I.map.texture,h.uniforms.resolution.value=I.mapSize,h.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(P,null,B,h,v,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(P,null,B,f,v,null)}function w(I,P,B,Q){let _=null;const b=B.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(b!==void 0)_=b;else if(_=B.isPointLight===!0?c:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const U=_.uuid,O=P.uuid;let z=l[U];z===void 0&&(z={},l[U]=z);let Z=z[O];Z===void 0&&(Z=_.clone(),z[O]=Z,P.addEventListener("dispose",L)),_=Z}if(_.visible=P.visible,_.wireframe=P.wireframe,Q===Oi?_.side=P.shadowSide!==null?P.shadowSide:P.side:_.side=P.shadowSide!==null?P.shadowSide:u[P.side],_.alphaMap=P.alphaMap,_.alphaTest=P.alphaTest,_.map=P.map,_.clipShadows=P.clipShadows,_.clippingPlanes=P.clippingPlanes,_.clipIntersection=P.clipIntersection,_.displacementMap=P.displacementMap,_.displacementScale=P.displacementScale,_.displacementBias=P.displacementBias,_.wireframeLinewidth=P.wireframeLinewidth,_.linewidth=P.linewidth,B.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const U=i.properties.get(_);U.light=B}return _}function T(I,P,B,Q,_){if(I.visible===!1)return;if(I.layers.test(P.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&_===Oi)&&(!I.frustumCulled||n.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,I.matrixWorld);const O=t.update(I),z=I.material;if(Array.isArray(z)){const Z=O.groups;for(let F=0,j=Z.length;F<j;F++){const Y=Z[F],ht=z[Y.materialIndex];if(ht&&ht.visible){const Mt=w(I,ht,Q,_);I.onBeforeShadow(i,I,P,B,O,Mt,Y),i.renderBufferDirect(B,null,O,Mt,I,Y),I.onAfterShadow(i,I,P,B,O,Mt,Y)}}}else if(z.visible){const Z=w(I,z,Q,_);I.onBeforeShadow(i,I,P,B,O,Z,null),i.renderBufferDirect(B,null,O,Z,I,null),I.onAfterShadow(i,I,P,B,O,Z,null)}}const U=I.children;for(let O=0,z=U.length;O<z;O++)T(U[O],P,B,Q,_)}function L(I){I.target.removeEventListener("dispose",L);for(const B in l){const Q=l[B],_=I.target.uuid;_ in Q&&(Q[_].dispose(),delete Q[_])}}}const ax={[dl]:hl,[ul]:ml,[fl]:gl,[Co]:pl,[hl]:dl,[ml]:ul,[gl]:fl,[pl]:Co};function cx(i){function t(){let k=!1;const bt=new Be;let G=null;const et=new Be(0,0,0,0);return{setMask:function(gt){G!==gt&&!k&&(i.colorMask(gt,gt,gt,gt),G=gt)},setLocked:function(gt){k=gt},setClear:function(gt,K,_t,Gt,se){se===!0&&(gt*=Gt,K*=Gt,_t*=Gt),bt.set(gt,K,_t,Gt),et.equals(bt)===!1&&(i.clearColor(gt,K,_t,Gt),et.copy(bt))},reset:function(){k=!1,G=null,et.set(-1,0,0,0)}}}function e(){let k=!1,bt=!1,G=null,et=null,gt=null;return{setReversed:function(K){bt=K},setTest:function(K){K?Lt(i.DEPTH_TEST):Ft(i.DEPTH_TEST)},setMask:function(K){G!==K&&!k&&(i.depthMask(K),G=K)},setFunc:function(K){if(bt&&(K=ax[K]),et!==K){switch(K){case dl:i.depthFunc(i.NEVER);break;case hl:i.depthFunc(i.ALWAYS);break;case ul:i.depthFunc(i.LESS);break;case Co:i.depthFunc(i.LEQUAL);break;case fl:i.depthFunc(i.EQUAL);break;case pl:i.depthFunc(i.GEQUAL);break;case ml:i.depthFunc(i.GREATER);break;case gl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}et=K}},setLocked:function(K){k=K},setClear:function(K){gt!==K&&(i.clearDepth(K),gt=K)},reset:function(){k=!1,G=null,et=null,gt=null}}}function n(){let k=!1,bt=null,G=null,et=null,gt=null,K=null,_t=null,Gt=null,se=null;return{setTest:function(Kt){k||(Kt?Lt(i.STENCIL_TEST):Ft(i.STENCIL_TEST))},setMask:function(Kt){bt!==Kt&&!k&&(i.stencilMask(Kt),bt=Kt)},setFunc:function(Kt,he,je){(G!==Kt||et!==he||gt!==je)&&(i.stencilFunc(Kt,he,je),G=Kt,et=he,gt=je)},setOp:function(Kt,he,je){(K!==Kt||_t!==he||Gt!==je)&&(i.stencilOp(Kt,he,je),K=Kt,_t=he,Gt=je)},setLocked:function(Kt){k=Kt},setClear:function(Kt){se!==Kt&&(i.clearStencil(Kt),se=Kt)},reset:function(){k=!1,bt=null,G=null,et=null,gt=null,K=null,_t=null,Gt=null,se=null}}}const s=new t,o=new e,r=new n,a=new WeakMap,c=new WeakMap;let l={},d={},u=new WeakMap,h=[],f=null,g=!1,v=null,p=null,m=null,x=null,w=null,T=null,L=null,I=new ae(0,0,0),P=0,B=!1,Q=null,_=null,b=null,U=null,O=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,F=0;const j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(j)[1]),Z=F>=1):j.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Z=F>=2);let Y=null,ht={};const Mt=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),$t=new Be().fromArray(Mt),ne=new Be().fromArray(Ct);function nt(k,bt,G,et){const gt=new Uint8Array(4),K=i.createTexture();i.bindTexture(k,K),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _t=0;_t<G;_t++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,et,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(bt+_t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return K}const vt={};vt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),Lt(i.DEPTH_TEST),o.setFunc(Co),it(!1),ot(au),Lt(i.CULL_FACE),A(us);function Lt(k){l[k]!==!0&&(i.enable(k),l[k]=!0)}function Ft(k){l[k]!==!1&&(i.disable(k),l[k]=!1)}function oe(k,bt){return d[k]!==bt?(i.bindFramebuffer(k,bt),d[k]=bt,k===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=bt),k===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function Yt(k,bt){let G=h,et=!1;if(k){G=u.get(bt),G===void 0&&(G=[],u.set(bt,G));const gt=k.textures;if(G.length!==gt.length||G[0]!==i.COLOR_ATTACHMENT0){for(let K=0,_t=gt.length;K<_t;K++)G[K]=i.COLOR_ATTACHMENT0+K;G.length=gt.length,et=!0}}else G[0]!==i.BACK&&(G[0]=i.BACK,et=!0);et&&i.drawBuffers(G)}function fe(k){return f!==k?(i.useProgram(k),f=k,!0):!1}const _e={[Os]:i.FUNC_ADD,[r0]:i.FUNC_SUBTRACT,[a0]:i.FUNC_REVERSE_SUBTRACT};_e[c0]=i.MIN,_e[l0]=i.MAX;const de={[d0]:i.ZERO,[h0]:i.ONE,[u0]:i.SRC_COLOR,[cl]:i.SRC_ALPHA,[v0]:i.SRC_ALPHA_SATURATE,[g0]:i.DST_COLOR,[p0]:i.DST_ALPHA,[f0]:i.ONE_MINUS_SRC_COLOR,[ll]:i.ONE_MINUS_SRC_ALPHA,[_0]:i.ONE_MINUS_DST_COLOR,[m0]:i.ONE_MINUS_DST_ALPHA,[x0]:i.CONSTANT_COLOR,[y0]:i.ONE_MINUS_CONSTANT_COLOR,[w0]:i.CONSTANT_ALPHA,[M0]:i.ONE_MINUS_CONSTANT_ALPHA};function A(k,bt,G,et,gt,K,_t,Gt,se,Kt){if(k===us){g===!0&&(Ft(i.BLEND),g=!1);return}if(g===!1&&(Lt(i.BLEND),g=!0),k!==o0){if(k!==v||Kt!==B){if((p!==Os||w!==Os)&&(i.blendEquation(i.FUNC_ADD),p=Os,w=Os),Kt)switch(k){case So:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ro:i.blendFunc(i.ONE,i.ONE);break;case cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case So:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ro:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case cu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}m=null,x=null,T=null,L=null,I.set(0,0,0),P=0,v=k,B=Kt}return}gt=gt||bt,K=K||G,_t=_t||et,(bt!==p||gt!==w)&&(i.blendEquationSeparate(_e[bt],_e[gt]),p=bt,w=gt),(G!==m||et!==x||K!==T||_t!==L)&&(i.blendFuncSeparate(de[G],de[et],de[K],de[_t]),m=G,x=et,T=K,L=_t),(Gt.equals(I)===!1||se!==P)&&(i.blendColor(Gt.r,Gt.g,Gt.b,se),I.copy(Gt),P=se),v=k,B=!1}function ut(k,bt){k.side===nn?Ft(i.CULL_FACE):Lt(i.CULL_FACE);let G=k.side===kn;bt&&(G=!G),it(G),k.blending===So&&k.transparent===!1?A(us):A(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);const et=k.stencilWrite;r.setTest(et),et&&(r.setMask(k.stencilWriteMask),r.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),r.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),St(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Lt(i.SAMPLE_ALPHA_TO_COVERAGE):Ft(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(k){Q!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),Q=k)}function ot(k){k!==i0?(Lt(i.CULL_FACE),k!==_&&(k===au?i.cullFace(i.BACK):k===s0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ft(i.CULL_FACE),_=k}function lt(k){k!==b&&(Z&&i.lineWidth(k),b=k)}function St(k,bt,G){k?(Lt(i.POLYGON_OFFSET_FILL),(U!==bt||O!==G)&&(i.polygonOffset(bt,G),U=bt,O=G)):Ft(i.POLYGON_OFFSET_FILL)}function Rt(k){k?Lt(i.SCISSOR_TEST):Ft(i.SCISSOR_TEST)}function R(k){k===void 0&&(k=i.TEXTURE0+z-1),Y!==k&&(i.activeTexture(k),Y=k)}function S(k,bt,G){G===void 0&&(Y===null?G=i.TEXTURE0+z-1:G=Y);let et=ht[G];et===void 0&&(et={type:void 0,texture:void 0},ht[G]=et),(et.type!==k||et.texture!==bt)&&(Y!==G&&(i.activeTexture(G),Y=G),i.bindTexture(k,bt||vt[k]),et.type=k,et.texture=bt)}function N(){const k=ht[Y];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ct(){try{i.texSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Bt(){try{i.texSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function It(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function le(){try{i.texStorage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function yt(){try{i.texStorage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function dt(){try{i.texImage2D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(){try{i.texImage3D.apply(i,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function xt(k){$t.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),$t.copy(k))}function mt(k){ne.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),ne.copy(k))}function Wt(k,bt){let G=c.get(bt);G===void 0&&(G=new WeakMap,c.set(bt,G));let et=G.get(k);et===void 0&&(et=i.getUniformBlockIndex(bt,k.name),G.set(k,et))}function Dt(k,bt){const et=c.get(bt).get(k);a.get(bt)!==et&&(i.uniformBlockBinding(bt,et,k.__bindingPointIndex),a.set(bt,et))}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},Y=null,ht={},d={},u=new WeakMap,h=[],f=null,g=!1,v=null,p=null,m=null,x=null,w=null,T=null,L=null,I=new ae(0,0,0),P=0,B=!1,Q=null,_=null,b=null,U=null,O=null,$t.set(0,0,i.canvas.width,i.canvas.height),ne.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:Lt,disable:Ft,bindFramebuffer:oe,drawBuffers:Yt,useProgram:fe,setBlending:A,setMaterial:ut,setFlipSided:it,setCullFace:ot,setLineWidth:lt,setPolygonOffset:St,setScissorTest:Rt,activeTexture:R,bindTexture:S,unbindTexture:N,compressedTexImage2D:rt,compressedTexImage3D:pt,texImage2D:dt,texImage3D:st,updateUBOMapping:Wt,uniformBlockBinding:Dt,texStorage2D:le,texStorage3D:yt,texSubImage2D:ct,texSubImage3D:Bt,compressedTexSubImage2D:It,compressedTexSubImage3D:at,scissor:xt,viewport:mt,reset:re}}function Qu(i,t,e,n){const s=lx(n);switch(e){case Wf:return i*t;case qf:return i*t;case Yf:return i*t*2;case $f:return i*t/s.components*s.byteLength;case id:return i*t/s.components*s.byteLength;case Kf:return i*t*2/s.components*s.byteLength;case sd:return i*t*2/s.components*s.byteLength;case Xf:return i*t*3/s.components*s.byteLength;case mi:return i*t*4/s.components*s.byteLength;case od:return i*t*4/s.components*s.byteLength;case fa:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:case Sl:return Math.max(i,16)*Math.max(t,8)/4;case yl:case Ml:return Math.max(i,8)*Math.max(t,8)/2;case bl:case El:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case _a:case Hl:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Zf:case Gl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Wl:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lx(i){switch(i){case Wi:case Hf:return{byteLength:1,components:1};case yr:case Vf:case Oo:return{byteLength:2,components:1};case ed:case nd:return{byteLength:2,components:4};case Hs:case td:case Bi:return{byteLength:4,components:1};case Gf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function dx(i,t,e,n,s,o,r){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new kt,d=new WeakMap;let u;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,S){return f?new OffscreenCanvas(R,S):wr("canvas")}function v(R,S,N){let rt=1;const pt=Rt(R);if((pt.width>N||pt.height>N)&&(rt=N/Math.max(pt.width,pt.height)),rt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ct=Math.floor(rt*pt.width),Bt=Math.floor(rt*pt.height);u===void 0&&(u=g(ct,Bt));const It=S?g(ct,Bt):u;return It.width=ct,It.height=Bt,It.getContext("2d").drawImage(R,0,0,ct,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+pt.width+"x"+pt.height+") to ("+ct+"x"+Bt+")."),It}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+pt.width+"x"+pt.height+")."),R;return R}function p(R){return R.generateMipmaps&&R.minFilter!==si&&R.minFilter!==fi}function m(R){i.generateMipmap(R)}function x(R,S,N,rt,pt=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ct=S;if(S===i.RED&&(N===i.FLOAT&&(ct=i.R32F),N===i.HALF_FLOAT&&(ct=i.R16F),N===i.UNSIGNED_BYTE&&(ct=i.R8)),S===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(ct=i.R8UI),N===i.UNSIGNED_SHORT&&(ct=i.R16UI),N===i.UNSIGNED_INT&&(ct=i.R32UI),N===i.BYTE&&(ct=i.R8I),N===i.SHORT&&(ct=i.R16I),N===i.INT&&(ct=i.R32I)),S===i.RG&&(N===i.FLOAT&&(ct=i.RG32F),N===i.HALF_FLOAT&&(ct=i.RG16F),N===i.UNSIGNED_BYTE&&(ct=i.RG8)),S===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(ct=i.RG8UI),N===i.UNSIGNED_SHORT&&(ct=i.RG16UI),N===i.UNSIGNED_INT&&(ct=i.RG32UI),N===i.BYTE&&(ct=i.RG8I),N===i.SHORT&&(ct=i.RG16I),N===i.INT&&(ct=i.RG32I)),S===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),N===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),N===i.UNSIGNED_INT&&(ct=i.RGB32UI),N===i.BYTE&&(ct=i.RGB8I),N===i.SHORT&&(ct=i.RGB16I),N===i.INT&&(ct=i.RGB32I)),S===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),N===i.UNSIGNED_INT&&(ct=i.RGBA32UI),N===i.BYTE&&(ct=i.RGBA8I),N===i.SHORT&&(ct=i.RGBA16I),N===i.INT&&(ct=i.RGBA32I)),S===i.RGB&&N===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),S===i.RGBA){const Bt=pt?Aa:Oe.getTransfer(rt);N===i.FLOAT&&(ct=i.RGBA32F),N===i.HALF_FLOAT&&(ct=i.RGBA16F),N===i.UNSIGNED_BYTE&&(ct=Bt===Qe?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function w(R,S){let N;return R?S===null||S===Hs||S===Lo?N=i.DEPTH24_STENCIL8:S===Bi?N=i.DEPTH32F_STENCIL8:S===yr&&(N=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Hs||S===Lo?N=i.DEPTH_COMPONENT24:S===Bi?N=i.DEPTH_COMPONENT32F:S===yr&&(N=i.DEPTH_COMPONENT16),N}function T(R,S){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==si&&R.minFilter!==fi?Math.log2(Math.max(S.width,S.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?S.mipmaps.length:1}function L(R){const S=R.target;S.removeEventListener("dispose",L),P(S),S.isVideoTexture&&d.delete(S)}function I(R){const S=R.target;S.removeEventListener("dispose",I),Q(S)}function P(R){const S=n.get(R);if(S.__webglInit===void 0)return;const N=R.source,rt=h.get(N);if(rt){const pt=rt[S.__cacheKey];pt.usedTimes--,pt.usedTimes===0&&B(R),Object.keys(rt).length===0&&h.delete(N)}n.remove(R)}function B(R){const S=n.get(R);i.deleteTexture(S.__webglTexture);const N=R.source,rt=h.get(N);delete rt[S.__cacheKey],r.memory.textures--}function Q(R){const S=n.get(R);if(R.depthTexture&&R.depthTexture.dispose(),R.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(S.__webglFramebuffer[rt]))for(let pt=0;pt<S.__webglFramebuffer[rt].length;pt++)i.deleteFramebuffer(S.__webglFramebuffer[rt][pt]);else i.deleteFramebuffer(S.__webglFramebuffer[rt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[rt])}else{if(Array.isArray(S.__webglFramebuffer))for(let rt=0;rt<S.__webglFramebuffer.length;rt++)i.deleteFramebuffer(S.__webglFramebuffer[rt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let rt=0;rt<S.__webglColorRenderbuffer.length;rt++)S.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[rt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const N=R.textures;for(let rt=0,pt=N.length;rt<pt;rt++){const ct=n.get(N[rt]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),r.memory.textures--),n.remove(N[rt])}n.remove(R)}let _=0;function b(){_=0}function U(){const R=_;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),_+=1,R}function O(R){const S=[];return S.push(R.wrapS),S.push(R.wrapT),S.push(R.wrapR||0),S.push(R.magFilter),S.push(R.minFilter),S.push(R.anisotropy),S.push(R.internalFormat),S.push(R.format),S.push(R.type),S.push(R.generateMipmaps),S.push(R.premultiplyAlpha),S.push(R.flipY),S.push(R.unpackAlignment),S.push(R.colorSpace),S.join()}function z(R,S){const N=n.get(R);if(R.isVideoTexture&&lt(R),R.isRenderTargetTexture===!1&&R.version>0&&N.__version!==R.version){const rt=R.image;if(rt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ne(N,R,S);return}}e.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+S)}function Z(R,S){const N=n.get(R);if(R.version>0&&N.__version!==R.version){ne(N,R,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+S)}function F(R,S){const N=n.get(R);if(R.version>0&&N.__version!==R.version){ne(N,R,S);return}e.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+S)}function j(R,S){const N=n.get(R);if(R.version>0&&N.__version!==R.version){nt(N,R,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+S)}const Y={[Ke]:i.REPEAT,[vn]:i.CLAMP_TO_EDGE,[xl]:i.MIRRORED_REPEAT},ht={[si]:i.NEAREST,[I0]:i.NEAREST_MIPMAP_NEAREST,[Ur]:i.NEAREST_MIPMAP_LINEAR,[fi]:i.LINEAR,[vc]:i.LINEAR_MIPMAP_NEAREST,[zs]:i.LINEAR_MIPMAP_LINEAR},Mt={[z0]:i.NEVER,[X0]:i.ALWAYS,[k0]:i.LESS,[jf]:i.LEQUAL,[H0]:i.EQUAL,[W0]:i.GEQUAL,[V0]:i.GREATER,[G0]:i.NOTEQUAL};function Ct(R,S){if(S.type===Bi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===fi||S.magFilter===vc||S.magFilter===Ur||S.magFilter===zs||S.minFilter===fi||S.minFilter===vc||S.minFilter===Ur||S.minFilter===zs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Y[S.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Y[S.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Y[S.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ht[S.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ht[S.minFilter]),S.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Mt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===si||S.minFilter!==Ur&&S.minFilter!==zs||S.type===Bi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const N=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function $t(R,S){let N=!1;R.__webglInit===void 0&&(R.__webglInit=!0,S.addEventListener("dispose",L));const rt=S.source;let pt=h.get(rt);pt===void 0&&(pt={},h.set(rt,pt));const ct=O(S);if(ct!==R.__cacheKey){pt[ct]===void 0&&(pt[ct]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,N=!0),pt[ct].usedTimes++;const Bt=pt[R.__cacheKey];Bt!==void 0&&(pt[R.__cacheKey].usedTimes--,Bt.usedTimes===0&&B(S)),R.__cacheKey=ct,R.__webglTexture=pt[ct].texture}return N}function ne(R,S,N){let rt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(rt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(rt=i.TEXTURE_3D);const pt=$t(R,S),ct=S.source;e.bindTexture(rt,R.__webglTexture,i.TEXTURE0+N);const Bt=n.get(ct);if(ct.version!==Bt.__version||pt===!0){e.activeTexture(i.TEXTURE0+N);const It=Oe.getPrimaries(Oe.workingColorSpace),at=S.colorSpace===hs?null:Oe.getPrimaries(S.colorSpace),le=S.colorSpace===hs||It===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let yt=v(S.image,!1,s.maxTextureSize);yt=St(S,yt);const dt=o.convert(S.format,S.colorSpace),st=o.convert(S.type);let xt=x(S.internalFormat,dt,st,S.colorSpace,S.isVideoTexture);Ct(rt,S);let mt;const Wt=S.mipmaps,Dt=S.isVideoTexture!==!0,re=Bt.__version===void 0||pt===!0,k=ct.dataReady,bt=T(S,yt);if(S.isDepthTexture)xt=w(S.format===Do,S.type),re&&(Dt?e.texStorage2D(i.TEXTURE_2D,1,xt,yt.width,yt.height):e.texImage2D(i.TEXTURE_2D,0,xt,yt.width,yt.height,0,dt,st,null));else if(S.isDataTexture)if(Wt.length>0){Dt&&re&&e.texStorage2D(i.TEXTURE_2D,bt,xt,Wt[0].width,Wt[0].height);for(let G=0,et=Wt.length;G<et;G++)mt=Wt[G],Dt?k&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,mt.width,mt.height,dt,st,mt.data):e.texImage2D(i.TEXTURE_2D,G,xt,mt.width,mt.height,0,dt,st,mt.data);S.generateMipmaps=!1}else Dt?(re&&e.texStorage2D(i.TEXTURE_2D,bt,xt,yt.width,yt.height),k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt.width,yt.height,dt,st,yt.data)):e.texImage2D(i.TEXTURE_2D,0,xt,yt.width,yt.height,0,dt,st,yt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Dt&&re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,xt,Wt[0].width,Wt[0].height,yt.depth);for(let G=0,et=Wt.length;G<et;G++)if(mt=Wt[G],S.format!==mi)if(dt!==null)if(Dt){if(k)if(S.layerUpdates.size>0){const gt=Qu(mt.width,mt.height,S.format,S.type);for(const K of S.layerUpdates){const _t=mt.data.subarray(K*gt/mt.data.BYTES_PER_ELEMENT,(K+1)*gt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,K,mt.width,mt.height,1,dt,_t,0,0)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,mt.width,mt.height,yt.depth,dt,mt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,xt,mt.width,mt.height,yt.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?k&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,mt.width,mt.height,yt.depth,dt,st,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,G,xt,mt.width,mt.height,yt.depth,0,dt,st,mt.data)}else{Dt&&re&&e.texStorage2D(i.TEXTURE_2D,bt,xt,Wt[0].width,Wt[0].height);for(let G=0,et=Wt.length;G<et;G++)mt=Wt[G],S.format!==mi?dt!==null?Dt?k&&e.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,mt.width,mt.height,dt,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,G,xt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?k&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,mt.width,mt.height,dt,st,mt.data):e.texImage2D(i.TEXTURE_2D,G,xt,mt.width,mt.height,0,dt,st,mt.data)}else if(S.isDataArrayTexture)if(Dt){if(re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,xt,yt.width,yt.height,yt.depth),k)if(S.layerUpdates.size>0){const G=Qu(yt.width,yt.height,S.format,S.type);for(const et of S.layerUpdates){const gt=yt.data.subarray(et*G/yt.data.BYTES_PER_ELEMENT,(et+1)*G/yt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,et,yt.width,yt.height,1,dt,st,gt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,dt,st,yt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,xt,yt.width,yt.height,yt.depth,0,dt,st,yt.data);else if(S.isData3DTexture)Dt?(re&&e.texStorage3D(i.TEXTURE_3D,bt,xt,yt.width,yt.height,yt.depth),k&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,dt,st,yt.data)):e.texImage3D(i.TEXTURE_3D,0,xt,yt.width,yt.height,yt.depth,0,dt,st,yt.data);else if(S.isFramebufferTexture){if(re)if(Dt)e.texStorage2D(i.TEXTURE_2D,bt,xt,yt.width,yt.height);else{let G=yt.width,et=yt.height;for(let gt=0;gt<bt;gt++)e.texImage2D(i.TEXTURE_2D,gt,xt,G,et,0,dt,st,null),G>>=1,et>>=1}}else if(Wt.length>0){if(Dt&&re){const G=Rt(Wt[0]);e.texStorage2D(i.TEXTURE_2D,bt,xt,G.width,G.height)}for(let G=0,et=Wt.length;G<et;G++)mt=Wt[G],Dt?k&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,dt,st,mt):e.texImage2D(i.TEXTURE_2D,G,xt,dt,st,mt);S.generateMipmaps=!1}else if(Dt){if(re){const G=Rt(yt);e.texStorage2D(i.TEXTURE_2D,bt,xt,G.width,G.height)}k&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,st,yt)}else e.texImage2D(i.TEXTURE_2D,0,xt,dt,st,yt);p(S)&&m(rt),Bt.__version=ct.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function nt(R,S,N){if(S.image.length!==6)return;const rt=$t(R,S),pt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+N);const ct=n.get(pt);if(pt.version!==ct.__version||rt===!0){e.activeTexture(i.TEXTURE0+N);const Bt=Oe.getPrimaries(Oe.workingColorSpace),It=S.colorSpace===hs?null:Oe.getPrimaries(S.colorSpace),at=S.colorSpace===hs||Bt===It?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,at);const le=S.isCompressedTexture||S.image[0].isCompressedTexture,yt=S.image[0]&&S.image[0].isDataTexture,dt=[];for(let et=0;et<6;et++)!le&&!yt?dt[et]=v(S.image[et],!0,s.maxCubemapSize):dt[et]=yt?S.image[et].image:S.image[et],dt[et]=St(S,dt[et]);const st=dt[0],xt=o.convert(S.format,S.colorSpace),mt=o.convert(S.type),Wt=x(S.internalFormat,xt,mt,S.colorSpace),Dt=S.isVideoTexture!==!0,re=ct.__version===void 0||rt===!0,k=pt.dataReady;let bt=T(S,st);Ct(i.TEXTURE_CUBE_MAP,S);let G;if(le){Dt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Wt,st.width,st.height);for(let et=0;et<6;et++){G=dt[et].mipmaps;for(let gt=0;gt<G.length;gt++){const K=G[gt];S.format!==mi?xt!==null?Dt?k&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt,0,0,K.width,K.height,xt,K.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt,Wt,K.width,K.height,0,K.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt,0,0,K.width,K.height,xt,mt,K.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt,Wt,K.width,K.height,0,xt,mt,K.data)}}}else{if(G=S.mipmaps,Dt&&re){G.length>0&&bt++;const et=Rt(dt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Wt,et.width,et.height)}for(let et=0;et<6;et++)if(yt){Dt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,dt[et].width,dt[et].height,xt,mt,dt[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Wt,dt[et].width,dt[et].height,0,xt,mt,dt[et].data);for(let gt=0;gt<G.length;gt++){const _t=G[gt].image[et].image;Dt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt+1,0,0,_t.width,_t.height,xt,mt,_t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt+1,Wt,_t.width,_t.height,0,xt,mt,_t.data)}}else{Dt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,xt,mt,dt[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Wt,xt,mt,dt[et]);for(let gt=0;gt<G.length;gt++){const K=G[gt];Dt?k&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt+1,0,0,xt,mt,K.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,gt+1,Wt,xt,mt,K.image[et])}}}p(S)&&m(i.TEXTURE_CUBE_MAP),ct.__version=pt.version,S.onUpdate&&S.onUpdate(S)}R.__version=S.version}function vt(R,S,N,rt,pt,ct){const Bt=o.convert(N.format,N.colorSpace),It=o.convert(N.type),at=x(N.internalFormat,Bt,It,N.colorSpace);if(!n.get(S).__hasExternalTextures){const yt=Math.max(1,S.width>>ct),dt=Math.max(1,S.height>>ct);pt===i.TEXTURE_3D||pt===i.TEXTURE_2D_ARRAY?e.texImage3D(pt,ct,at,yt,dt,S.depth,0,Bt,It,null):e.texImage2D(pt,ct,at,yt,dt,0,Bt,It,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),ot(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,rt,pt,n.get(N).__webglTexture,0,it(S)):(pt===i.TEXTURE_2D||pt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&pt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,rt,pt,n.get(N).__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(R,S,N){if(i.bindRenderbuffer(i.RENDERBUFFER,R),S.depthBuffer){const rt=S.depthTexture,pt=rt&&rt.isDepthTexture?rt.type:null,ct=w(S.stencilBuffer,pt),Bt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,It=it(S);ot(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,It,ct,S.width,S.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,It,ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ct,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Bt,i.RENDERBUFFER,R)}else{const rt=S.textures;for(let pt=0;pt<rt.length;pt++){const ct=rt[pt],Bt=o.convert(ct.format,ct.colorSpace),It=o.convert(ct.type),at=x(ct.internalFormat,Bt,It,ct.colorSpace),le=it(S);N&&ot(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,le,at,S.width,S.height):ot(S)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,le,at,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,at,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ft(R,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),z(S.depthTexture,0);const rt=n.get(S.depthTexture).__webglTexture,pt=it(S);if(S.depthTexture.format===bo)ot(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(S.depthTexture.format===Do)ot(S)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,pt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function oe(R){const S=n.get(R),N=R.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==R.depthTexture){const rt=R.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),rt){const pt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,rt.removeEventListener("dispose",pt)};rt.addEventListener("dispose",pt),S.__depthDisposeCallback=pt}S.__boundDepthTexture=rt}if(R.depthTexture&&!S.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");Ft(S.__webglFramebuffer,R)}else if(N){S.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[rt]),S.__webglDepthbuffer[rt]===void 0)S.__webglDepthbuffer[rt]=i.createRenderbuffer(),Lt(S.__webglDepthbuffer[rt],R,!1);else{const pt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer[rt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,pt,i.RENDERBUFFER,ct)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Lt(S.__webglDepthbuffer,R,!1);else{const rt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(R,S,N){const rt=n.get(R);S!==void 0&&vt(rt.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&oe(R)}function fe(R){const S=R.texture,N=n.get(R),rt=n.get(S);R.addEventListener("dispose",I);const pt=R.textures,ct=R.isWebGLCubeRenderTarget===!0,Bt=pt.length>1;if(Bt||(rt.__webglTexture===void 0&&(rt.__webglTexture=i.createTexture()),rt.__version=S.version,r.memory.textures++),ct){N.__webglFramebuffer=[];for(let It=0;It<6;It++)if(S.mipmaps&&S.mipmaps.length>0){N.__webglFramebuffer[It]=[];for(let at=0;at<S.mipmaps.length;at++)N.__webglFramebuffer[It][at]=i.createFramebuffer()}else N.__webglFramebuffer[It]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){N.__webglFramebuffer=[];for(let It=0;It<S.mipmaps.length;It++)N.__webglFramebuffer[It]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(Bt)for(let It=0,at=pt.length;It<at;It++){const le=n.get(pt[It]);le.__webglTexture===void 0&&(le.__webglTexture=i.createTexture(),r.memory.textures++)}if(R.samples>0&&ot(R)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let It=0;It<pt.length;It++){const at=pt[It];N.__webglColorRenderbuffer[It]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[It]);const le=o.convert(at.format,at.colorSpace),yt=o.convert(at.type),dt=x(at.internalFormat,le,yt,at.colorSpace,R.isXRRenderTarget===!0),st=it(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,st,dt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+It,i.RENDERBUFFER,N.__webglColorRenderbuffer[It])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),Lt(N.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,rt.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,S);for(let It=0;It<6;It++)if(S.mipmaps&&S.mipmaps.length>0)for(let at=0;at<S.mipmaps.length;at++)vt(N.__webglFramebuffer[It][at],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+It,at);else vt(N.__webglFramebuffer[It],R,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+It,0);p(S)&&m(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let It=0,at=pt.length;It<at;It++){const le=pt[It],yt=n.get(le);e.bindTexture(i.TEXTURE_2D,yt.__webglTexture),Ct(i.TEXTURE_2D,le),vt(N.__webglFramebuffer,R,le,i.COLOR_ATTACHMENT0+It,i.TEXTURE_2D,0),p(le)&&m(i.TEXTURE_2D)}e.unbindTexture()}else{let It=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(It=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(It,rt.__webglTexture),Ct(It,S),S.mipmaps&&S.mipmaps.length>0)for(let at=0;at<S.mipmaps.length;at++)vt(N.__webglFramebuffer[at],R,S,i.COLOR_ATTACHMENT0,It,at);else vt(N.__webglFramebuffer,R,S,i.COLOR_ATTACHMENT0,It,0);p(S)&&m(It),e.unbindTexture()}R.depthBuffer&&oe(R)}function _e(R){const S=R.textures;for(let N=0,rt=S.length;N<rt;N++){const pt=S[N];if(p(pt)){const ct=R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Bt=n.get(pt).__webglTexture;e.bindTexture(ct,Bt),m(ct),e.unbindTexture()}}}const de=[],A=[];function ut(R){if(R.samples>0){if(ot(R)===!1){const S=R.textures,N=R.width,rt=R.height;let pt=i.COLOR_BUFFER_BIT;const ct=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=n.get(R),It=S.length>1;if(It)for(let at=0;at<S.length;at++)e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let at=0;at<S.length;at++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(pt|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(pt|=i.STENCIL_BUFFER_BIT)),It){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[at]);const le=n.get(S[at]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,N,rt,0,0,N,rt,pt,i.NEAREST),c===!0&&(de.length=0,A.length=0,de.push(i.COLOR_ATTACHMENT0+at),R.depthBuffer&&R.resolveDepthBuffer===!1&&(de.push(ct),A.push(ct),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,A)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),It)for(let at=0;at<S.length;at++){e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[at]);const le=n.get(S[at]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,le,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const S=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function it(R){return Math.min(s.maxSamples,R.samples)}function ot(R){const S=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function lt(R){const S=r.render.frame;d.get(R)!==S&&(d.set(R,S),R.update())}function St(R,S){const N=R.colorSpace,rt=R.format,pt=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||N!==xs&&N!==hs&&(Oe.getTransfer(N)===Qe?(rt!==mi||pt!==Wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),S}function Rt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=b,this.setTexture2D=z,this.setTexture2DArray=Z,this.setTexture3D=F,this.setTextureCube=j,this.rebindTextures=Yt,this.setupRenderTarget=fe,this.updateRenderTargetMipmap=_e,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ot}function hx(i,t){function e(n,s=hs){let o;const r=Oe.getTransfer(s);if(n===Wi)return i.UNSIGNED_BYTE;if(n===ed)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nd)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Gf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Hf)return i.BYTE;if(n===Vf)return i.SHORT;if(n===yr)return i.UNSIGNED_SHORT;if(n===td)return i.INT;if(n===Hs)return i.UNSIGNED_INT;if(n===Bi)return i.FLOAT;if(n===Oo)return i.HALF_FLOAT;if(n===Wf)return i.ALPHA;if(n===Xf)return i.RGB;if(n===mi)return i.RGBA;if(n===qf)return i.LUMINANCE;if(n===Yf)return i.LUMINANCE_ALPHA;if(n===bo)return i.DEPTH_COMPONENT;if(n===Do)return i.DEPTH_STENCIL;if(n===$f)return i.RED;if(n===id)return i.RED_INTEGER;if(n===Kf)return i.RG;if(n===sd)return i.RG_INTEGER;if(n===od)return i.RGBA_INTEGER;if(n===fa||n===pa||n===ma||n===ga)if(r===Qe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(n===fa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===pa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ma)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ga)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(n===fa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===pa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ma)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ga)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yl||n===wl||n===Ml||n===Sl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(n===yl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===bl||n===El||n===Tl)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(n===bl||n===El)return r===Qe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(n===Tl)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Al||n===Rl||n===Cl||n===Pl||n===Il||n===Ll||n===Dl||n===Ul||n===Nl||n===Fl||n===Ol||n===Bl||n===zl||n===kl)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(n===Al)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Pl)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Il)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ul)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Nl)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fl)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bl)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return r===Qe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===_a||n===Hl||n===Vl)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(n===_a)return r===Qe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Zf||n===Gl||n===Wl||n===Xl)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(n===_a)return o.COMPRESSED_RED_RGTC1_EXT;if(n===Gl)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Wl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Lo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class ux extends Bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Jt extends dn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const fx={type:"move"};class Yc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,o=null,r=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){r=!0;for(const v of t.hand.values()){const p=e.getJointPose(v,n),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(o=e.getPose(t.gripSpace,n),o!==null&&(c.matrix.fromArray(o.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,o.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(o.linearVelocity)):c.hasLinearVelocity=!1,o.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(o.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&o!==null&&(s=o),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fx)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),l!==null&&(l.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const px=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mx=`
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

}`;class gx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Cn,o=t.properties.get(s);o.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new bi({vertexShader:px,fragmentShader:mx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new y(new Ue(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _x extends Ws{constructor(t,e){super();const n=this;let s=null,o=1,r=null,a="local-floor",c=1,l=null,d=null,u=null,h=null,f=null,g=null;const v=new gx,p=e.getContextAttributes();let m=null,x=null;const w=[],T=[],L=new kt;let I=null;const P=new Bn;P.layers.enable(1),P.viewport=new Be;const B=new Bn;B.layers.enable(2),B.viewport=new Be;const Q=[P,B],_=new ux;_.layers.enable(1),_.layers.enable(2);let b=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(nt){let vt=w[nt];return vt===void 0&&(vt=new Yc,w[nt]=vt),vt.getTargetRaySpace()},this.getControllerGrip=function(nt){let vt=w[nt];return vt===void 0&&(vt=new Yc,w[nt]=vt),vt.getGripSpace()},this.getHand=function(nt){let vt=w[nt];return vt===void 0&&(vt=new Yc,w[nt]=vt),vt.getHandSpace()};function O(nt){const vt=T.indexOf(nt.inputSource);if(vt===-1)return;const Lt=w[vt];Lt!==void 0&&(Lt.update(nt.inputSource,nt.frame,l||r),Lt.dispatchEvent({type:nt.type,data:nt.inputSource}))}function z(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",Z);for(let nt=0;nt<w.length;nt++){const vt=T[nt];vt!==null&&(T[nt]=null,w[nt].disconnect(vt))}b=null,U=null,v.reset(),t.setRenderTarget(m),f=null,h=null,u=null,s=null,x=null,ne.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(nt){o=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(nt){a=nt,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||r},this.setReferenceSpace=function(nt){l=nt},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(nt){if(s=nt,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",z),s.addEventListener("inputsourceschange",Z),p.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){const vt={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:o};f=new XRWebGLLayer(s,e,vt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new _s(f.framebufferWidth,f.framebufferHeight,{format:mi,type:Wi,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let vt=null,Lt=null,Ft=null;p.depth&&(Ft=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,vt=p.stencil?Do:bo,Lt=p.stencil?Lo:Hs);const oe={colorFormat:e.RGBA8,depthFormat:Ft,scaleFactor:o};u=new XRWebGLBinding(s,e),h=u.createProjectionLayer(oe),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new _s(h.textureWidth,h.textureHeight,{format:mi,type:Wi,depthTexture:new up(h.textureWidth,h.textureHeight,Lt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,r=await s.requestReferenceSpace(a),ne.setContext(s),ne.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(nt){for(let vt=0;vt<nt.removed.length;vt++){const Lt=nt.removed[vt],Ft=T.indexOf(Lt);Ft>=0&&(T[Ft]=null,w[Ft].disconnect(Lt))}for(let vt=0;vt<nt.added.length;vt++){const Lt=nt.added[vt];let Ft=T.indexOf(Lt);if(Ft===-1){for(let Yt=0;Yt<w.length;Yt++)if(Yt>=T.length){T.push(Lt),Ft=Yt;break}else if(T[Yt]===null){T[Yt]=Lt,Ft=Yt;break}if(Ft===-1)break}const oe=w[Ft];oe&&oe.connect(Lt)}}const F=new D,j=new D;function Y(nt,vt,Lt){F.setFromMatrixPosition(vt.matrixWorld),j.setFromMatrixPosition(Lt.matrixWorld);const Ft=F.distanceTo(j),oe=vt.projectionMatrix.elements,Yt=Lt.projectionMatrix.elements,fe=oe[14]/(oe[10]-1),_e=oe[14]/(oe[10]+1),de=(oe[9]+1)/oe[5],A=(oe[9]-1)/oe[5],ut=(oe[8]-1)/oe[0],it=(Yt[8]+1)/Yt[0],ot=fe*ut,lt=fe*it,St=Ft/(-ut+it),Rt=St*-ut;if(vt.matrixWorld.decompose(nt.position,nt.quaternion,nt.scale),nt.translateX(Rt),nt.translateZ(St),nt.matrixWorld.compose(nt.position,nt.quaternion,nt.scale),nt.matrixWorldInverse.copy(nt.matrixWorld).invert(),oe[10]===-1)nt.projectionMatrix.copy(vt.projectionMatrix),nt.projectionMatrixInverse.copy(vt.projectionMatrixInverse);else{const R=fe+St,S=_e+St,N=ot-Rt,rt=lt+(Ft-Rt),pt=de*_e/S*R,ct=A*_e/S*R;nt.projectionMatrix.makePerspective(N,rt,pt,ct,R,S),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert()}}function ht(nt,vt){vt===null?nt.matrixWorld.copy(nt.matrix):nt.matrixWorld.multiplyMatrices(vt.matrixWorld,nt.matrix),nt.matrixWorldInverse.copy(nt.matrixWorld).invert()}this.updateCamera=function(nt){if(s===null)return;let vt=nt.near,Lt=nt.far;v.texture!==null&&(v.depthNear>0&&(vt=v.depthNear),v.depthFar>0&&(Lt=v.depthFar)),_.near=B.near=P.near=vt,_.far=B.far=P.far=Lt,(b!==_.near||U!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),b=_.near,U=_.far);const Ft=nt.parent,oe=_.cameras;ht(_,Ft);for(let Yt=0;Yt<oe.length;Yt++)ht(oe[Yt],Ft);oe.length===2?Y(_,P,B):_.projectionMatrix.copy(P.projectionMatrix),Mt(nt,_,Ft)};function Mt(nt,vt,Lt){Lt===null?nt.matrix.copy(vt.matrixWorld):(nt.matrix.copy(Lt.matrixWorld),nt.matrix.invert(),nt.matrix.multiply(vt.matrixWorld)),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.updateMatrixWorld(!0),nt.projectionMatrix.copy(vt.projectionMatrix),nt.projectionMatrixInverse.copy(vt.projectionMatrixInverse),nt.isPerspectiveCamera&&(nt.fov=Uo*2*Math.atan(1/nt.projectionMatrix.elements[5]),nt.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(nt){c=nt,h!==null&&(h.fixedFoveation=nt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=nt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let Ct=null;function $t(nt,vt){if(d=vt.getViewerPose(l||r),g=vt,d!==null){const Lt=d.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Ft=!1;Lt.length!==_.cameras.length&&(_.cameras.length=0,Ft=!0);for(let Yt=0;Yt<Lt.length;Yt++){const fe=Lt[Yt];let _e=null;if(f!==null)_e=f.getViewport(fe);else{const A=u.getViewSubImage(h,fe);_e=A.viewport,Yt===0&&(t.setRenderTargetTextures(x,A.colorTexture,h.ignoreDepthValues?void 0:A.depthStencilTexture),t.setRenderTarget(x))}let de=Q[Yt];de===void 0&&(de=new Bn,de.layers.enable(Yt),de.viewport=new Be,Q[Yt]=de),de.matrix.fromArray(fe.transform.matrix),de.matrix.decompose(de.position,de.quaternion,de.scale),de.projectionMatrix.fromArray(fe.projectionMatrix),de.projectionMatrixInverse.copy(de.projectionMatrix).invert(),de.viewport.set(_e.x,_e.y,_e.width,_e.height),Yt===0&&(_.matrix.copy(de.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),Ft===!0&&_.cameras.push(de)}const oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")){const Yt=u.getDepthInformation(Lt[0]);Yt&&Yt.isValid&&Yt.texture&&v.init(t,Yt,s.renderState)}}for(let Lt=0;Lt<w.length;Lt++){const Ft=T[Lt],oe=w[Lt];Ft!==null&&oe!==void 0&&oe.update(Ft,vt,l||r)}Ct&&Ct(nt,vt),vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:vt}),g=null}const ne=new dp;ne.setAnimationLoop($t),this.setAnimationLoop=function(nt){Ct=nt},this.dispose=function(){}}}const Is=new Si,vx=new He;function xx(i,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,rp(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,w,T){m.isMeshBasicMaterial||m.isMeshLambertMaterial?o(p,m):m.isMeshToonMaterial?(o(p,m),u(p,m)):m.isMeshPhongMaterial?(o(p,m),d(p,m)):m.isMeshStandardMaterial?(o(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,T)):m.isMeshMatcapMaterial?(o(p,m),g(p,m)):m.isMeshDepthMaterial?o(p,m):m.isMeshDistanceMaterial?(o(p,m),v(p,m)):m.isMeshNormalMaterial?o(p,m):m.isLineBasicMaterial?(r(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,x,w):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function o(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===kn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===kn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=t.get(m),w=x.envMap,T=x.envMapRotation;w&&(p.envMap.value=w,Is.copy(T),Is.x*=-1,Is.y*=-1,Is.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),p.envMapRotation.value.setFromMatrix4(vx.makeRotationFromEuler(Is)),p.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function r(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,w){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=w*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===kn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function yx(i,t,e,n){let s={},o={},r=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,w){const T=w.program;n.uniformBlockBinding(x,T)}function l(x,w){let T=s[x.id];T===void 0&&(g(x),T=d(x),s[x.id]=T,x.addEventListener("dispose",p));const L=w.program;n.updateUBOMapping(x,L);const I=t.render.frame;o[x.id]!==I&&(h(x),o[x.id]=I)}function d(x){const w=u();x.__bindingPointIndex=w;const T=i.createBuffer(),L=x.__size,I=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,L,I),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,T),T}function u(){for(let x=0;x<a;x++)if(r.indexOf(x)===-1)return r.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const w=s[x.id],T=x.uniforms,L=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let I=0,P=T.length;I<P;I++){const B=Array.isArray(T[I])?T[I]:[T[I]];for(let Q=0,_=B.length;Q<_;Q++){const b=B[Q];if(f(b,I,Q,L)===!0){const U=b.__offset,O=Array.isArray(b.value)?b.value:[b.value];let z=0;for(let Z=0;Z<O.length;Z++){const F=O[Z],j=v(F);typeof F=="number"||typeof F=="boolean"?(b.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,U+z,b.__data)):F.isMatrix3?(b.__data[0]=F.elements[0],b.__data[1]=F.elements[1],b.__data[2]=F.elements[2],b.__data[3]=0,b.__data[4]=F.elements[3],b.__data[5]=F.elements[4],b.__data[6]=F.elements[5],b.__data[7]=0,b.__data[8]=F.elements[6],b.__data[9]=F.elements[7],b.__data[10]=F.elements[8],b.__data[11]=0):(F.toArray(b.__data,z),z+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,U,b.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,w,T,L){const I=x.value,P=w+"_"+T;if(L[P]===void 0)return typeof I=="number"||typeof I=="boolean"?L[P]=I:L[P]=I.clone(),!0;{const B=L[P];if(typeof I=="number"||typeof I=="boolean"){if(B!==I)return L[P]=I,!0}else if(B.equals(I)===!1)return B.copy(I),!0}return!1}function g(x){const w=x.uniforms;let T=0;const L=16;for(let P=0,B=w.length;P<B;P++){const Q=Array.isArray(w[P])?w[P]:[w[P]];for(let _=0,b=Q.length;_<b;_++){const U=Q[_],O=Array.isArray(U.value)?U.value:[U.value];for(let z=0,Z=O.length;z<Z;z++){const F=O[z],j=v(F),Y=T%L,ht=Y%j.boundary,Mt=Y+ht;T+=ht,Mt!==0&&L-Mt<j.storage&&(T+=L-Mt),U.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=T,T+=j.storage}}}const I=T%L;return I>0&&(T+=L-I),x.__size=T,x.__cache={},this}function v(x){const w={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(w.boundary=4,w.storage=4):x.isVector2?(w.boundary=8,w.storage=8):x.isVector3||x.isColor?(w.boundary=16,w.storage=12):x.isVector4?(w.boundary=16,w.storage=16):x.isMatrix3?(w.boundary=48,w.storage=48):x.isMatrix4?(w.boundary=64,w.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),w}function p(x){const w=x.target;w.removeEventListener("dispose",p);const T=r.indexOf(w.__bindingPointIndex);r.splice(T,1),i.deleteBuffer(s[w.id]),delete s[w.id],delete o[w.id]}function m(){for(const x in s)i.deleteBuffer(s[x]);r=[],s={},o={}}return{bind:c,update:l,dispose:m}}class wx{constructor(t={}){const{canvas:e=cm(),context:n=null,depth:s=!0,stencil:o=!1,alpha:r=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=r;const f=new Uint32Array(4),g=new Int32Array(4);let v=null,p=null;const m=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this.toneMapping=fs,this.toneMappingExposure=1;const w=this;let T=!1,L=0,I=0,P=null,B=-1,Q=null;const _=new Be,b=new Be;let U=null;const O=new ae(0);let z=0,Z=e.width,F=e.height,j=1,Y=null,ht=null;const Mt=new Be(0,0,Z,F),Ct=new Be(0,0,Z,F);let $t=!1;const ne=new dd;let nt=!1,vt=!1;const Lt=new He,Ft=new He,oe=new D,Yt=new Be,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _e=!1;function de(){return P===null?j:1}let A=n;function ut(M,H){return e.getContext(M,H)}try{const M={alpha:!0,depth:s,stencil:o,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ql}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",K,!1),A===null){const H="webgl2";if(A=ut(H,M),A===null)throw ut(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let it,ot,lt,St,Rt,R,S,N,rt,pt,ct,Bt,It,at,le,yt,dt,st,xt,mt,Wt,Dt,re,k;function bt(){it=new T1(A),it.init(),Dt=new hx(A,it),ot=new y1(A,it,t,Dt),lt=new cx(A),ot.reverseDepthBuffer&&lt.buffers.depth.setReversed(!0),St=new C1(A),Rt=new Yv,R=new dx(A,it,lt,Rt,ot,Dt,St),S=new M1(w),N=new E1(w),rt=new Fm(A),re=new v1(A,rt),pt=new A1(A,rt,St,re),ct=new I1(A,pt,rt,St),xt=new P1(A,ot,R),yt=new w1(Rt),Bt=new qv(w,S,N,it,ot,re,yt),It=new xx(w,Rt),at=new Kv,le=new ex(it),st=new _1(w,S,N,lt,ct,h,c),dt=new rx(w,ct,ot),k=new yx(A,St,ot,lt),mt=new x1(A,it,St),Wt=new R1(A,it,St),St.programs=Bt.programs,w.capabilities=ot,w.extensions=it,w.properties=Rt,w.renderLists=at,w.shadowMap=dt,w.state=lt,w.info=St}bt();const G=new _x(w,A);this.xr=G,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const M=it.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=it.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(M){M!==void 0&&(j=M,this.setSize(Z,F,!1))},this.getSize=function(M){return M.set(Z,F)},this.setSize=function(M,H,X=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=M,F=H,e.width=Math.floor(M*j),e.height=Math.floor(H*j),X===!0&&(e.style.width=M+"px",e.style.height=H+"px"),this.setViewport(0,0,M,H)},this.getDrawingBufferSize=function(M){return M.set(Z*j,F*j).floor()},this.setDrawingBufferSize=function(M,H,X){Z=M,F=H,j=X,e.width=Math.floor(M*X),e.height=Math.floor(H*X),this.setViewport(0,0,M,H)},this.getCurrentViewport=function(M){return M.copy(_)},this.getViewport=function(M){return M.copy(Mt)},this.setViewport=function(M,H,X,$){M.isVector4?Mt.set(M.x,M.y,M.z,M.w):Mt.set(M,H,X,$),lt.viewport(_.copy(Mt).multiplyScalar(j).round())},this.getScissor=function(M){return M.copy(Ct)},this.setScissor=function(M,H,X,$){M.isVector4?Ct.set(M.x,M.y,M.z,M.w):Ct.set(M,H,X,$),lt.scissor(b.copy(Ct).multiplyScalar(j).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(M){lt.setScissorTest($t=M)},this.setOpaqueSort=function(M){Y=M},this.setTransparentSort=function(M){ht=M},this.getClearColor=function(M){return M.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor.apply(st,arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha.apply(st,arguments)},this.clear=function(M=!0,H=!0,X=!0){let $=0;if(M){let W=!1;if(P!==null){const Et=P.texture.format;W=Et===od||Et===sd||Et===id}if(W){const Et=P.texture.type,Ut=Et===Wi||Et===Hs||Et===yr||Et===Lo||Et===ed||Et===nd,Ht=st.getClearColor(),Vt=st.getClearAlpha(),jt=Ht.r,ee=Ht.g,Xt=Ht.b;Ut?(f[0]=jt,f[1]=ee,f[2]=Xt,f[3]=Vt,A.clearBufferuiv(A.COLOR,0,f)):(g[0]=jt,g[1]=ee,g[2]=Xt,g[3]=Vt,A.clearBufferiv(A.COLOR,0,g))}else $|=A.COLOR_BUFFER_BIT}H&&($|=A.DEPTH_BUFFER_BIT,A.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),X&&($|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",K,!1),at.dispose(),le.dispose(),Rt.dispose(),S.dispose(),N.dispose(),ct.dispose(),re.dispose(),k.dispose(),Bt.dispose(),G.dispose(),G.removeEventListener("sessionstart",Te),G.removeEventListener("sessionend",Ge),We.stop()};function et(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const M=St.autoReset,H=dt.enabled,X=dt.autoUpdate,$=dt.needsUpdate,W=dt.type;bt(),St.autoReset=M,dt.enabled=H,dt.autoUpdate=X,dt.needsUpdate=$,dt.type=W}function K(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function _t(M){const H=M.target;H.removeEventListener("dispose",_t),Gt(H)}function Gt(M){se(M),Rt.remove(M)}function se(M){const H=Rt.get(M).programs;H!==void 0&&(H.forEach(function(X){Bt.releaseProgram(X)}),M.isShaderMaterial&&Bt.releaseShaderCache(M))}this.renderBufferDirect=function(M,H,X,$,W,Et){H===null&&(H=fe);const Ut=W.isMesh&&W.matrixWorld.determinant()<0,Ht=Ae(M,H,X,$,W);lt.setMaterial($,Ut);let Vt=X.index,jt=1;if($.wireframe===!0){if(Vt=pt.getWireframeAttribute(X),Vt===void 0)return;jt=2}const ee=X.drawRange,Xt=X.attributes.position;let Me=ee.start*jt,Ee=(ee.start+ee.count)*jt;Et!==null&&(Me=Math.max(Me,Et.start*jt),Ee=Math.min(Ee,(Et.start+Et.count)*jt)),Vt!==null?(Me=Math.max(Me,0),Ee=Math.min(Ee,Vt.count)):Xt!=null&&(Me=Math.max(Me,0),Ee=Math.min(Ee,Xt.count));const Ne=Ee-Me;if(Ne<0||Ne===1/0)return;re.setup(W,$,Ht,X,Vt);let In,Ie=mt;if(Vt!==null&&(In=rt.get(Vt),Ie=Wt,Ie.setIndex(In)),W.isMesh)$.wireframe===!0?(lt.setLineWidth($.wireframeLinewidth*de()),Ie.setMode(A.LINES)):Ie.setMode(A.TRIANGLES);else if(W.isLine){let Zt=$.linewidth;Zt===void 0&&(Zt=1),lt.setLineWidth(Zt*de()),W.isLineSegments?Ie.setMode(A.LINES):W.isLineLoop?Ie.setMode(A.LINE_LOOP):Ie.setMode(A.LINE_STRIP)}else W.isPoints?Ie.setMode(A.POINTS):W.isSprite&&Ie.setMode(A.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)Ie.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))Ie.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const Zt=W._multiDrawStarts,rn=W._multiDrawCounts,Re=W._multiDrawCount,Gn=Vt?rt.get(Vt).bytesPerElement:1,Ri=Rt.get($).currentProgram.getUniforms();for(let bn=0;bn<Re;bn++)Ri.setValue(A,"_gl_DrawID",bn),Ie.render(Zt[bn]/Gn,rn[bn])}else if(W.isInstancedMesh)Ie.renderInstances(Me,Ne,W.count);else if(X.isInstancedBufferGeometry){const Zt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,rn=Math.min(X.instanceCount,Zt);Ie.renderInstances(Me,Ne,rn)}else Ie.render(Me,Ne)};function Kt(M,H,X){M.transparent===!0&&M.side===nn&&M.forceSinglePass===!1?(M.side=kn,M.needsUpdate=!0,tn(M,H,X),M.side=gs,M.needsUpdate=!0,tn(M,H,X),M.side=nn):tn(M,H,X)}this.compile=function(M,H,X=null){X===null&&(X=M),p=le.get(X),p.init(H),x.push(p),X.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),M!==X&&M.traverseVisible(function(W){W.isLight&&W.layers.test(H.layers)&&(p.pushLight(W),W.castShadow&&p.pushShadow(W))}),p.setupLights();const $=new Set;return M.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const Et=W.material;if(Et)if(Array.isArray(Et))for(let Ut=0;Ut<Et.length;Ut++){const Ht=Et[Ut];Kt(Ht,X,W),$.add(Ht)}else Kt(Et,X,W),$.add(Et)}),x.pop(),p=null,$},this.compileAsync=function(M,H,X=null){const $=this.compile(M,H,X);return new Promise(W=>{function Et(){if($.forEach(function(Ut){Rt.get(Ut).currentProgram.isReady()&&$.delete(Ut)}),$.size===0){W(M);return}setTimeout(Et,10)}it.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let he=null;function je(M){he&&he(M)}function Te(){We.stop()}function Ge(){We.start()}const We=new dp;We.setAnimationLoop(je),typeof self<"u"&&We.setContext(self),this.setAnimationLoop=function(M){he=M,G.setAnimationLoop(M),M===null?We.stop():We.start()},G.addEventListener("sessionstart",Te),G.addEventListener("sessionend",Ge),this.render=function(M,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(H),H=G.getCamera()),M.isScene===!0&&M.onBeforeRender(w,M,H,P),p=le.get(M,x.length),p.init(H),x.push(p),Ft.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),ne.setFromProjectionMatrix(Ft),vt=this.localClippingEnabled,nt=yt.init(this.clippingPlanes,vt),v=at.get(M,m.length),v.init(),m.push(v),G.enabled===!0&&G.isPresenting===!0){const Et=w.xr.getDepthSensingMesh();Et!==null&&Vn(Et,H,-1/0,w.sortObjects)}Vn(M,H,0,w.sortObjects),v.finish(),w.sortObjects===!0&&v.sort(Y,ht),_e=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,_e&&st.addToRenderList(v,M),this.info.render.frame++,nt===!0&&yt.beginShadows();const X=p.state.shadowsArray;dt.render(X,M,H),nt===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();const $=v.opaque,W=v.transmissive;if(p.setupLights(),H.isArrayCamera){const Et=H.cameras;if(W.length>0)for(let Ut=0,Ht=Et.length;Ut<Ht;Ut++){const Vt=Et[Ut];Yn($,W,M,Vt)}_e&&st.render(M);for(let Ut=0,Ht=Et.length;Ut<Ht;Ut++){const Vt=Et[Ut];qn(v,M,Vt,Vt.viewport)}}else W.length>0&&Yn($,W,M,H),_e&&st.render(M),qn(v,M,H);P!==null&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),M.isScene===!0&&M.onAfterRender(w,M,H),re.resetDefaultState(),B=-1,Q=null,x.pop(),x.length>0?(p=x[x.length-1],nt===!0&&yt.setGlobalState(w.clippingPlanes,p.state.camera)):p=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function Vn(M,H,X,$){if(M.visible===!1)return;if(M.layers.test(H.layers)){if(M.isGroup)X=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(H);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||ne.intersectsSprite(M)){$&&Yt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Ft);const Ut=ct.update(M),Ht=M.material;Ht.visible&&v.push(M,Ut,Ht,X,Yt.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||ne.intersectsObject(M))){const Ut=ct.update(M),Ht=M.material;if($&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Yt.copy(M.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Yt.copy(Ut.boundingSphere.center)),Yt.applyMatrix4(M.matrixWorld).applyMatrix4(Ft)),Array.isArray(Ht)){const Vt=Ut.groups;for(let jt=0,ee=Vt.length;jt<ee;jt++){const Xt=Vt[jt],Me=Ht[Xt.materialIndex];Me&&Me.visible&&v.push(M,Ut,Me,X,Yt.z,Xt)}}else Ht.visible&&v.push(M,Ut,Ht,X,Yt.z,null)}}const Et=M.children;for(let Ut=0,Ht=Et.length;Ut<Ht;Ut++)Vn(Et[Ut],H,X,$)}function qn(M,H,X,$){const W=M.opaque,Et=M.transmissive,Ut=M.transparent;p.setupLightsView(X),nt===!0&&yt.setGlobalState(w.clippingPlanes,X),$&&lt.viewport(_.copy($)),W.length>0&&ve(W,H,X),Et.length>0&&ve(Et,H,X),Ut.length>0&&ve(Ut,H,X),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Yn(M,H,X,$){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[$.id]===void 0&&(p.state.transmissionRenderTarget[$.id]=new _s(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Oo:Wi,minFilter:zs,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Oe.workingColorSpace}));const Et=p.state.transmissionRenderTarget[$.id],Ut=$.viewport||_;Et.setSize(Ut.z,Ut.w);const Ht=w.getRenderTarget();w.setRenderTarget(Et),w.getClearColor(O),z=w.getClearAlpha(),z<1&&w.setClearColor(16777215,.5),w.clear(),_e&&st.render(X);const Vt=w.toneMapping;w.toneMapping=fs;const jt=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),p.setupLightsView($),nt===!0&&yt.setGlobalState(w.clippingPlanes,$),ve(M,X,$),R.updateMultisampleRenderTarget(Et),R.updateRenderTargetMipmap(Et),it.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let Xt=0,Me=H.length;Xt<Me;Xt++){const Ee=H[Xt],Ne=Ee.object,In=Ee.geometry,Ie=Ee.material,Zt=Ee.group;if(Ie.side===nn&&Ne.layers.test($.layers)){const rn=Ie.side;Ie.side=kn,Ie.needsUpdate=!0,hn(Ne,X,$,In,Ie,Zt),Ie.side=rn,Ie.needsUpdate=!0,ee=!0}}ee===!0&&(R.updateMultisampleRenderTarget(Et),R.updateRenderTargetMipmap(Et))}w.setRenderTarget(Ht),w.setClearColor(O,z),jt!==void 0&&($.viewport=jt),w.toneMapping=Vt}function ve(M,H,X){const $=H.isScene===!0?H.overrideMaterial:null;for(let W=0,Et=M.length;W<Et;W++){const Ut=M[W],Ht=Ut.object,Vt=Ut.geometry,jt=$===null?Ut.material:$,ee=Ut.group;Ht.layers.test(X.layers)&&hn(Ht,H,X,Vt,jt,ee)}}function hn(M,H,X,$,W,Et){M.onBeforeRender(w,H,X,$,W,Et),M.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),W.onBeforeRender(w,H,X,$,M,Et),W.transparent===!0&&W.side===nn&&W.forceSinglePass===!1?(W.side=kn,W.needsUpdate=!0,w.renderBufferDirect(X,H,$,W,M,Et),W.side=gs,W.needsUpdate=!0,w.renderBufferDirect(X,H,$,W,M,Et),W.side=nn):w.renderBufferDirect(X,H,$,W,M,Et),M.onAfterRender(w,H,X,$,W,Et)}function tn(M,H,X){H.isScene!==!0&&(H=fe);const $=Rt.get(M),W=p.state.lights,Et=p.state.shadowsArray,Ut=W.state.version,Ht=Bt.getParameters(M,W.state,Et,H,X),Vt=Bt.getProgramCacheKey(Ht);let jt=$.programs;$.environment=M.isMeshStandardMaterial?H.environment:null,$.fog=H.fog,$.envMap=(M.isMeshStandardMaterial?N:S).get(M.envMap||$.environment),$.envMapRotation=$.environment!==null&&M.envMap===null?H.environmentRotation:M.envMapRotation,jt===void 0&&(M.addEventListener("dispose",_t),jt=new Map,$.programs=jt);let ee=jt.get(Vt);if(ee!==void 0){if($.currentProgram===ee&&$.lightsStateVersion===Ut)return be(M,Ht),ee}else Ht.uniforms=Bt.getUniforms(M),M.onBeforeCompile(Ht,w),ee=Bt.acquireProgram(Ht,Vt),jt.set(Vt,ee),$.uniforms=Ht.uniforms;const Xt=$.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Xt.clippingPlanes=yt.uniform),be(M,Ht),$.needsLights=Pt(M),$.lightsStateVersion=Ut,$.needsLights&&(Xt.ambientLightColor.value=W.state.ambient,Xt.lightProbe.value=W.state.probe,Xt.directionalLights.value=W.state.directional,Xt.directionalLightShadows.value=W.state.directionalShadow,Xt.spotLights.value=W.state.spot,Xt.spotLightShadows.value=W.state.spotShadow,Xt.rectAreaLights.value=W.state.rectArea,Xt.ltc_1.value=W.state.rectAreaLTC1,Xt.ltc_2.value=W.state.rectAreaLTC2,Xt.pointLights.value=W.state.point,Xt.pointLightShadows.value=W.state.pointShadow,Xt.hemisphereLights.value=W.state.hemi,Xt.directionalShadowMap.value=W.state.directionalShadowMap,Xt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Xt.spotShadowMap.value=W.state.spotShadowMap,Xt.spotLightMatrix.value=W.state.spotLightMatrix,Xt.spotLightMap.value=W.state.spotLightMap,Xt.pointShadowMap.value=W.state.pointShadowMap,Xt.pointShadowMatrix.value=W.state.pointShadowMatrix),$.currentProgram=ee,$.uniformsList=null,ee}function xn(M){if(M.uniformsList===null){const H=M.currentProgram.getUniforms();M.uniformsList=xa.seqWithValue(H.seq,M.uniforms)}return M.uniformsList}function be(M,H){const X=Rt.get(M);X.outputColorSpace=H.outputColorSpace,X.batching=H.batching,X.batchingColor=H.batchingColor,X.instancing=H.instancing,X.instancingColor=H.instancingColor,X.instancingMorph=H.instancingMorph,X.skinning=H.skinning,X.morphTargets=H.morphTargets,X.morphNormals=H.morphNormals,X.morphColors=H.morphColors,X.morphTargetsCount=H.morphTargetsCount,X.numClippingPlanes=H.numClippingPlanes,X.numIntersection=H.numClipIntersection,X.vertexAlphas=H.vertexAlphas,X.vertexTangents=H.vertexTangents,X.toneMapping=H.toneMapping}function Ae(M,H,X,$,W){H.isScene!==!0&&(H=fe),R.resetTextureUnits();const Et=H.fog,Ut=$.isMeshStandardMaterial?H.environment:null,Ht=P===null?w.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:xs,Vt=($.isMeshStandardMaterial?N:S).get($.envMap||Ut),jt=$.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ee=!!X.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Xt=!!X.morphAttributes.position,Me=!!X.morphAttributes.normal,Ee=!!X.morphAttributes.color;let Ne=fs;$.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ne=w.toneMapping);const In=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ie=In!==void 0?In.length:0,Zt=Rt.get($),rn=p.state.lights;if(nt===!0&&(vt===!0||M!==Q)){const Ln=M===Q&&$.id===B;yt.setState($,M,Ln)}let Re=!1;$.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==rn.state.version||Zt.outputColorSpace!==Ht||W.isBatchedMesh&&Zt.batching===!1||!W.isBatchedMesh&&Zt.batching===!0||W.isBatchedMesh&&Zt.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Zt.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Zt.instancing===!1||!W.isInstancedMesh&&Zt.instancing===!0||W.isSkinnedMesh&&Zt.skinning===!1||!W.isSkinnedMesh&&Zt.skinning===!0||W.isInstancedMesh&&Zt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Zt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Zt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Zt.instancingMorph===!1&&W.morphTexture!==null||Zt.envMap!==Vt||$.fog===!0&&Zt.fog!==Et||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==yt.numPlanes||Zt.numIntersection!==yt.numIntersection)||Zt.vertexAlphas!==jt||Zt.vertexTangents!==ee||Zt.morphTargets!==Xt||Zt.morphNormals!==Me||Zt.morphColors!==Ee||Zt.toneMapping!==Ne||Zt.morphTargetsCount!==Ie)&&(Re=!0):(Re=!0,Zt.__version=$.version);let Gn=Zt.currentProgram;Re===!0&&(Gn=tn($,H,W));let Ri=!1,bn=!1,Wn=!1;const Fe=Gn.getUniforms(),yn=Zt.uniforms;if(lt.useProgram(Gn.program)&&(Ri=!0,bn=!0,Wn=!0),$.id!==B&&(B=$.id,bn=!0),Ri||Q!==M){ot.reverseDepthBuffer?(Lt.copy(M.projectionMatrix),dm(Lt),hm(Lt),Fe.setValue(A,"projectionMatrix",Lt)):Fe.setValue(A,"projectionMatrix",M.projectionMatrix),Fe.setValue(A,"viewMatrix",M.matrixWorldInverse);const Ln=Fe.map.cameraPosition;Ln!==void 0&&Ln.setValue(A,oe.setFromMatrixPosition(M.matrixWorld)),ot.logarithmicDepthBuffer&&Fe.setValue(A,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&Fe.setValue(A,"isOrthographic",M.isOrthographicCamera===!0),Q!==M&&(Q=M,bn=!0,Wn=!0)}if(W.isSkinnedMesh){Fe.setOptional(A,W,"bindMatrix"),Fe.setOptional(A,W,"bindMatrixInverse");const Ln=W.skeleton;Ln&&(Ln.boneTexture===null&&Ln.computeBoneTexture(),Fe.setValue(A,"boneTexture",Ln.boneTexture,R))}W.isBatchedMesh&&(Fe.setOptional(A,W,"batchingTexture"),Fe.setValue(A,"batchingTexture",W._matricesTexture,R),Fe.setOptional(A,W,"batchingIdTexture"),Fe.setValue(A,"batchingIdTexture",W._indirectTexture,R),Fe.setOptional(A,W,"batchingColorTexture"),W._colorsTexture!==null&&Fe.setValue(A,"batchingColorTexture",W._colorsTexture,R));const Vo=X.morphAttributes;if((Vo.position!==void 0||Vo.normal!==void 0||Vo.color!==void 0)&&xt.update(W,X,Gn),(bn||Zt.receiveShadow!==W.receiveShadow)&&(Zt.receiveShadow=W.receiveShadow,Fe.setValue(A,"receiveShadow",W.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(yn.envMap.value=Vt,yn.flipEnvMap.value=Vt.isCubeTexture&&Vt.isRenderTargetTexture===!1?-1:1),$.isMeshStandardMaterial&&$.envMap===null&&H.environment!==null&&(yn.envMapIntensity.value=H.environmentIntensity),bn&&(Fe.setValue(A,"toneMappingExposure",w.toneMappingExposure),Zt.needsLights&&Pe(yn,Wn),Et&&$.fog===!0&&It.refreshFogUniforms(yn,Et),It.refreshMaterialUniforms(yn,$,j,F,p.state.transmissionRenderTarget[M.id]),xa.upload(A,xn(Zt),yn,R)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(xa.upload(A,xn(Zt),yn,R),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&Fe.setValue(A,"center",W.center),Fe.setValue(A,"modelViewMatrix",W.modelViewMatrix),Fe.setValue(A,"normalMatrix",W.normalMatrix),Fe.setValue(A,"modelMatrix",W.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){const Ln=$.uniformsGroups;for(let qs=0,$a=Ln.length;qs<$a;qs++){const Ys=Ln[qs];k.update(Ys,Gn),k.bind(Ys,Gn)}}return Gn}function Pe(M,H){M.ambientLightColor.needsUpdate=H,M.lightProbe.needsUpdate=H,M.directionalLights.needsUpdate=H,M.directionalLightShadows.needsUpdate=H,M.pointLights.needsUpdate=H,M.pointLightShadows.needsUpdate=H,M.spotLights.needsUpdate=H,M.spotLightShadows.needsUpdate=H,M.rectAreaLights.needsUpdate=H,M.hemisphereLights.needsUpdate=H}function Pt(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(M,H,X){Rt.get(M.texture).__webglTexture=H,Rt.get(M.depthTexture).__webglTexture=X;const $=Rt.get(M);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=X===void 0,$.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,H){const X=Rt.get(M);X.__webglFramebuffer=H,X.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(M,H=0,X=0){P=M,L=H,I=X;let $=!0,W=null,Et=!1,Ut=!1;if(M){const Vt=Rt.get(M);if(Vt.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(A.FRAMEBUFFER,null),$=!1;else if(Vt.__webglFramebuffer===void 0)R.setupRenderTarget(M);else if(Vt.__hasExternalTextures)R.rebindTextures(M,Rt.get(M.texture).__webglTexture,Rt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const Xt=M.depthTexture;if(Vt.__boundDepthTexture!==Xt){if(Xt!==null&&Rt.has(Xt)&&(M.width!==Xt.image.width||M.height!==Xt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(M)}}const jt=M.texture;(jt.isData3DTexture||jt.isDataArrayTexture||jt.isCompressedArrayTexture)&&(Ut=!0);const ee=Rt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(ee[H])?W=ee[H][X]:W=ee[H],Et=!0):M.samples>0&&R.useMultisampledRTT(M)===!1?W=Rt.get(M).__webglMultisampledFramebuffer:Array.isArray(ee)?W=ee[X]:W=ee,_.copy(M.viewport),b.copy(M.scissor),U=M.scissorTest}else _.copy(Mt).multiplyScalar(j).floor(),b.copy(Ct).multiplyScalar(j).floor(),U=$t;if(lt.bindFramebuffer(A.FRAMEBUFFER,W)&&$&&lt.drawBuffers(M,W),lt.viewport(_),lt.scissor(b),lt.setScissorTest(U),Et){const Vt=Rt.get(M.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+H,Vt.__webglTexture,X)}else if(Ut){const Vt=Rt.get(M.texture),jt=H||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Vt.__webglTexture,X||0,jt)}B=-1},this.readRenderTargetPixels=function(M,H,X,$,W,Et,Ut){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ht=Rt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ht=Ht[Ut]),Ht){lt.bindFramebuffer(A.FRAMEBUFFER,Ht);try{const Vt=M.texture,jt=Vt.format,ee=Vt.type;if(!ot.textureFormatReadable(jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ot.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=M.width-$&&X>=0&&X<=M.height-W&&A.readPixels(H,X,$,W,Dt.convert(jt),Dt.convert(ee),Et)}finally{const Vt=P!==null?Rt.get(P).__webglFramebuffer:null;lt.bindFramebuffer(A.FRAMEBUFFER,Vt)}}},this.readRenderTargetPixelsAsync=async function(M,H,X,$,W,Et,Ut){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ht=Rt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Ut!==void 0&&(Ht=Ht[Ut]),Ht){const Vt=M.texture,jt=Vt.format,ee=Vt.type;if(!ot.textureFormatReadable(jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ot.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(H>=0&&H<=M.width-$&&X>=0&&X<=M.height-W){lt.bindFramebuffer(A.FRAMEBUFFER,Ht);const Xt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Xt),A.bufferData(A.PIXEL_PACK_BUFFER,Et.byteLength,A.STREAM_READ),A.readPixels(H,X,$,W,Dt.convert(jt),Dt.convert(ee),0);const Me=P!==null?Rt.get(P).__webglFramebuffer:null;lt.bindFramebuffer(A.FRAMEBUFFER,Me);const Ee=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await lm(A,Ee,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Xt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Et),A.deleteBuffer(Xt),A.deleteSync(Ee),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,H=null,X=0){M.isTexture!==!0&&(va("WebGLRenderer: copyFramebufferToTexture function signature has changed."),H=arguments[0]||null,M=arguments[1]);const $=Math.pow(2,-X),W=Math.floor(M.image.width*$),Et=Math.floor(M.image.height*$),Ut=H!==null?H.x:0,Ht=H!==null?H.y:0;R.setTexture2D(M,0),A.copyTexSubImage2D(A.TEXTURE_2D,X,0,0,Ut,Ht,W,Et),lt.unbindTexture()},this.copyTextureToTexture=function(M,H,X=null,$=null,W=0){M.isTexture!==!0&&(va("WebGLRenderer: copyTextureToTexture function signature has changed."),$=arguments[0]||null,M=arguments[1],H=arguments[2],W=arguments[3]||0,X=null);let Et,Ut,Ht,Vt,jt,ee;X!==null?(Et=X.max.x-X.min.x,Ut=X.max.y-X.min.y,Ht=X.min.x,Vt=X.min.y):(Et=M.image.width,Ut=M.image.height,Ht=0,Vt=0),$!==null?(jt=$.x,ee=$.y):(jt=0,ee=0);const Xt=Dt.convert(H.format),Me=Dt.convert(H.type);R.setTexture2D(H,0),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,H.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,H.unpackAlignment);const Ee=A.getParameter(A.UNPACK_ROW_LENGTH),Ne=A.getParameter(A.UNPACK_IMAGE_HEIGHT),In=A.getParameter(A.UNPACK_SKIP_PIXELS),Ie=A.getParameter(A.UNPACK_SKIP_ROWS),Zt=A.getParameter(A.UNPACK_SKIP_IMAGES),rn=M.isCompressedTexture?M.mipmaps[W]:M.image;A.pixelStorei(A.UNPACK_ROW_LENGTH,rn.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,rn.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Ht),A.pixelStorei(A.UNPACK_SKIP_ROWS,Vt),M.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,W,jt,ee,Et,Ut,Xt,Me,rn.data):M.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,W,jt,ee,rn.width,rn.height,Xt,rn.data):A.texSubImage2D(A.TEXTURE_2D,W,jt,ee,Et,Ut,Xt,Me,rn),A.pixelStorei(A.UNPACK_ROW_LENGTH,Ee),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ne),A.pixelStorei(A.UNPACK_SKIP_PIXELS,In),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ie),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Zt),W===0&&H.generateMipmaps&&A.generateMipmap(A.TEXTURE_2D),lt.unbindTexture()},this.copyTextureToTexture3D=function(M,H,X=null,$=null,W=0){M.isTexture!==!0&&(va("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,$=arguments[1]||null,M=arguments[2],H=arguments[3],W=arguments[4]||0);let Et,Ut,Ht,Vt,jt,ee,Xt,Me,Ee;const Ne=M.isCompressedTexture?M.mipmaps[W]:M.image;X!==null?(Et=X.max.x-X.min.x,Ut=X.max.y-X.min.y,Ht=X.max.z-X.min.z,Vt=X.min.x,jt=X.min.y,ee=X.min.z):(Et=Ne.width,Ut=Ne.height,Ht=Ne.depth,Vt=0,jt=0,ee=0),$!==null?(Xt=$.x,Me=$.y,Ee=$.z):(Xt=0,Me=0,Ee=0);const In=Dt.convert(H.format),Ie=Dt.convert(H.type);let Zt;if(H.isData3DTexture)R.setTexture3D(H,0),Zt=A.TEXTURE_3D;else if(H.isDataArrayTexture||H.isCompressedArrayTexture)R.setTexture2DArray(H,0),Zt=A.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,H.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,H.unpackAlignment);const rn=A.getParameter(A.UNPACK_ROW_LENGTH),Re=A.getParameter(A.UNPACK_IMAGE_HEIGHT),Gn=A.getParameter(A.UNPACK_SKIP_PIXELS),Ri=A.getParameter(A.UNPACK_SKIP_ROWS),bn=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,Ne.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Ne.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Vt),A.pixelStorei(A.UNPACK_SKIP_ROWS,jt),A.pixelStorei(A.UNPACK_SKIP_IMAGES,ee),M.isDataTexture||M.isData3DTexture?A.texSubImage3D(Zt,W,Xt,Me,Ee,Et,Ut,Ht,In,Ie,Ne.data):H.isCompressedArrayTexture?A.compressedTexSubImage3D(Zt,W,Xt,Me,Ee,Et,Ut,Ht,In,Ne.data):A.texSubImage3D(Zt,W,Xt,Me,Ee,Et,Ut,Ht,In,Ie,Ne),A.pixelStorei(A.UNPACK_ROW_LENGTH,rn),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Re),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Gn),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ri),A.pixelStorei(A.UNPACK_SKIP_IMAGES,bn),W===0&&H.generateMipmaps&&A.generateMipmap(Zt),lt.unbindTexture()},this.initRenderTarget=function(M){Rt.get(M).__webglFramebuffer===void 0&&R.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?R.setTextureCube(M,0):M.isData3DTexture?R.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?R.setTexture2DArray(M,0):R.setTexture2D(M,0),lt.unbindTexture()},this.resetState=function(){L=0,I=0,P=null,lt.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===ad?"display-p3":"srgb",e.unpackColorSpace=Oe.workingColorSpace===za?"display-p3":"srgb"}}class Ar{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ae(t),this.near=e,this.far=n}clone(){return new Ar(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ud extends dn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Mx{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Yl,this.updateRanges=[],this.version=0,this.uuid=Mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,o=this.stride;s<o;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Nn=new D;class Ia{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=pi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pi(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,o){return t=t*this.data.stride+this.offset,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),o=ze(o,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=o,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return new oi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ia(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let o=0;o<this.itemSize;o++)e.push(this.data.array[s+o])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Kl extends Bo{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ae(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let go;const sr=new D,_o=new D,vo=new D,xo=new kt,or=new kt,_p=new He,ea=new D,rr=new D,na=new D,tf=new kt,$c=new kt,ef=new kt;class nf extends dn{constructor(t=new Kl){if(super(),this.isSprite=!0,this.type="Sprite",go===void 0){go=new Sn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Mx(e,5);go.setIndex([0,1,2,0,2,3]),go.setAttribute("position",new Ia(n,3,0,!1)),go.setAttribute("uv",new Ia(n,2,3,!1))}this.geometry=go,this.material=t,this.center=new kt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_o.setFromMatrixScale(this.matrixWorld),_p.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),vo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_o.multiplyScalar(-vo.z);const n=this.material.rotation;let s,o;n!==0&&(o=Math.cos(n),s=Math.sin(n));const r=this.center;ia(ea.set(-.5,-.5,0),vo,r,_o,s,o),ia(rr.set(.5,-.5,0),vo,r,_o,s,o),ia(na.set(.5,.5,0),vo,r,_o,s,o),tf.set(0,0),$c.set(1,0),ef.set(1,1);let a=t.ray.intersectTriangle(ea,rr,na,!1,sr);if(a===null&&(ia(rr.set(-.5,.5,0),vo,r,_o,s,o),$c.set(0,1),a=t.ray.intersectTriangle(ea,na,rr,!1,sr),a===null))return;const c=t.ray.origin.distanceTo(sr);c<t.near||c>t.far||e.push({distance:c,point:sr.clone(),uv:ii.getInterpolation(sr,ea,rr,na,tf,$c,ef,new kt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function ia(i,t,e,n,s,o){xo.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(or.x=o*xo.x-s*xo.y,or.y=s*xo.x+o*xo.y):or.copy(xo),i.copy(t),i.x+=or.x,i.y+=or.y,i.applyMatrix4(_p)}class on extends Cn{constructor(t,e,n,s,o,r,a,c,l){super(t,e,n,s,o,r,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ei{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),o=0;e.push(0);for(let r=1;r<=t;r++)n=this.getPoint(r/t),o+=n.distanceTo(s),e.push(o),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const o=n.length;let r;e?r=e:r=t*n[o-1];let a=0,c=o-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-r,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===r)return s/(o-1);const d=n[s],h=n[s+1]-d,f=(r-d)/h;return(s+f)/(o-1)}getTangent(t,e){let s=t-1e-4,o=t+1e-4;s<0&&(s=0),o>1&&(o=1);const r=this.getPoint(s),a=this.getPoint(o),c=e||(r.isVector2?new kt:new D);return c.copy(a).sub(r).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new D,s=[],o=[],r=[],a=new D,c=new He;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new D)}o[0]=new D,r[0]=new D;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),o[0].crossVectors(s[0],a),r[0].crossVectors(s[0],o[0]);for(let f=1;f<=t;f++){if(o[f]=o[f-1].clone(),r[f]=r[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(_n(s[f-1].dot(s[f]),-1,1));o[f].applyMatrix4(c.makeRotationAxis(a,g))}r[f].crossVectors(s[f],o[f])}if(e===!0){let f=Math.acos(_n(o[0].dot(o[t]),-1,1));f/=t,s[0].dot(a.crossVectors(o[0],o[t]))>0&&(f=-f);for(let g=1;g<=t;g++)o[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),r[g].crossVectors(s[g],o[g])}return{tangents:s,normals:o,binormals:r}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class fd extends Ei{constructor(t=0,e=0,n=1,s=1,o=0,r=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=o,this.aEndAngle=r,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new kt){const n=e,s=Math.PI*2;let o=this.aEndAngle-this.aStartAngle;const r=Math.abs(o)<Number.EPSILON;for(;o<0;)o+=s;for(;o>s;)o-=s;o<Number.EPSILON&&(r?o=0:o=s),this.aClockwise===!0&&!r&&(o===s?o=-s:o=o-s);const a=this.aStartAngle+t*o;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*d-f*u+this.aX,l=h*u+f*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Sx extends fd{constructor(t,e,n,s,o,r){super(t,e,n,n,s,o,r),this.isArcCurve=!0,this.type="ArcCurve"}}function pd(){let i=0,t=0,e=0,n=0;function s(o,r,a,c){i=o,t=a,e=-3*o+3*r-2*a-c,n=2*o-2*r+a+c}return{initCatmullRom:function(o,r,a,c,l){s(r,a,l*(a-o),l*(c-r))},initNonuniformCatmullRom:function(o,r,a,c,l,d,u){let h=(r-o)/l-(a-o)/(l+d)+(a-r)/d,f=(a-r)/d-(c-r)/(d+u)+(c-a)/u;h*=d,f*=d,s(r,a,h,f)},calc:function(o){const r=o*o,a=r*o;return i+t*o+e*r+n*a}}}const sa=new D,Kc=new pd,Zc=new pd,Jc=new pd;class vp extends Ei{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new D){const n=e,s=this.points,o=s.length,r=(o-(this.closed?0:1))*t;let a=Math.floor(r),c=r-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/o)+1)*o:c===0&&a===o-1&&(a=o-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%o]:(sa.subVectors(s[0],s[1]).add(s[0]),l=sa);const u=s[a%o],h=s[(a+1)%o];if(this.closed||a+2<o?d=s[(a+2)%o]:(sa.subVectors(s[o-1],s[o-2]).add(s[o-1]),d=sa),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(h),f),p=Math.pow(h.distanceToSquared(d),f);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),Kc.initNonuniformCatmullRom(l.x,u.x,h.x,d.x,g,v,p),Zc.initNonuniformCatmullRom(l.y,u.y,h.y,d.y,g,v,p),Jc.initNonuniformCatmullRom(l.z,u.z,h.z,d.z,g,v,p)}else this.curveType==="catmullrom"&&(Kc.initCatmullRom(l.x,u.x,h.x,d.x,this.tension),Zc.initCatmullRom(l.y,u.y,h.y,d.y,this.tension),Jc.initCatmullRom(l.z,u.z,h.z,d.z,this.tension));return n.set(Kc.calc(c),Zc.calc(c),Jc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function sf(i,t,e,n,s){const o=(n-t)*.5,r=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+o+r)*c+(-3*e+3*n-2*o-r)*a+o*i+e}function bx(i,t){const e=1-i;return e*e*t}function Ex(i,t){return 2*(1-i)*i*t}function Tx(i,t){return i*i*t}function mr(i,t,e,n){return bx(i,t)+Ex(i,e)+Tx(i,n)}function Ax(i,t){const e=1-i;return e*e*e*t}function Rx(i,t){const e=1-i;return 3*e*e*i*t}function Cx(i,t){return 3*(1-i)*i*i*t}function Px(i,t){return i*i*i*t}function gr(i,t,e,n,s){return Ax(i,t)+Rx(i,e)+Cx(i,n)+Px(i,s)}class xp extends Ei{constructor(t=new kt,e=new kt,n=new kt,s=new kt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new kt){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(gr(t,s.x,o.x,r.x,a.x),gr(t,s.y,o.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Ix extends Ei{constructor(t=new D,e=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new D){const n=e,s=this.v0,o=this.v1,r=this.v2,a=this.v3;return n.set(gr(t,s.x,o.x,r.x,a.x),gr(t,s.y,o.y,r.y,a.y),gr(t,s.z,o.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yp extends Ei{constructor(t=new kt,e=new kt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new kt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new kt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lx extends Ei{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class wp extends Ei{constructor(t=new kt,e=new kt,n=new kt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new kt){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(mr(t,s.x,o.x,r.x),mr(t,s.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dx extends Ei{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){const n=e,s=this.v0,o=this.v1,r=this.v2;return n.set(mr(t,s.x,o.x,r.x),mr(t,s.y,o.y,r.y),mr(t,s.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Mp extends Ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new kt){const n=e,s=this.points,o=(s.length-1)*t,r=Math.floor(o),a=o-r,c=s[r===0?r:r-1],l=s[r],d=s[r>s.length-2?s.length-1:r+1],u=s[r>s.length-3?s.length-1:r+2];return n.set(sf(a,c.x,l.x,d.x,u.x),sf(a,c.y,l.y,d.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new kt().fromArray(s))}return this}}var of=Object.freeze({__proto__:null,ArcCurve:Sx,CatmullRomCurve3:vp,CubicBezierCurve:xp,CubicBezierCurve3:Ix,EllipseCurve:fd,LineCurve:yp,LineCurve3:Lx,QuadraticBezierCurve:wp,QuadraticBezierCurve3:Dx,SplineCurve:Mp});class Ux extends Ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new of[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let o=0;for(;o<s.length;){if(s[o]>=n){const r=s[o]-n,a=this.curves[o],c=a.getLength(),l=c===0?0:1-r/c;return a.getPointAt(l,e)}o++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,o=this.curves;s<o.length;s++){const r=o[s],a=r.isEllipseCurve?t*2:r.isLineCurve||r.isLineCurve3?1:r.isSplineCurve?t*r.points.length:t,c=r.getPoints(a);for(let l=0;l<c.length;l++){const d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new of[s.type]().fromJSON(s))}return this}}class Nx extends Ux{constructor(t){super(),this.type="Path",this.currentPoint=new kt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new yp(this.currentPoint.clone(),new kt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const o=new wp(this.currentPoint.clone(),new kt(t,e),new kt(n,s));return this.curves.push(o),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,o,r){const a=new xp(this.currentPoint.clone(),new kt(t,e),new kt(n,s),new kt(o,r));return this.curves.push(a),this.currentPoint.set(o,r),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Mp(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,o,r){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,o,r),this}absarc(t,e,n,s,o,r){return this.absellipse(t,e,n,n,s,o,r),this}ellipse(t,e,n,s,o,r,a,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,s,o,r,a,c),this}absellipse(t,e,n,s,o,r,a,c){const l=new fd(t,e,n,s,o,r,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class md extends Sn{constructor(t=[new kt(0,-.5),new kt(.5,0),new kt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=_n(s,0,Math.PI*2);const o=[],r=[],a=[],c=[],l=[],d=1/e,u=new D,h=new kt,f=new D,g=new D,v=new D;let p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=e;x++){const w=n+x*d*s,T=Math.sin(w),L=Math.cos(w);for(let I=0;I<=t.length-1;I++){u.x=t[I].x*T,u.y=t[I].y,u.z=t[I].x*L,r.push(u.x,u.y,u.z),h.x=x/e,h.y=I/(t.length-1),a.push(h.x,h.y);const P=c[3*I+0]*T,B=c[3*I+1],Q=c[3*I+0]*L;l.push(P,B,Q)}}for(let x=0;x<e;x++)for(let w=0;w<t.length-1;w++){const T=w+x*t.length,L=T,I=T+t.length,P=T+t.length+1,B=T+1;o.push(L,I,B),o.push(P,B,I)}this.setIndex(o),this.setAttribute("position",new Je(r,3)),this.setAttribute("uv",new Je(a,2)),this.setAttribute("normal",new Je(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new md(t.points,t.segments,t.phiStart,t.phiLength)}}class jn extends md{constructor(t=1,e=1,n=4,s=8){const o=new Nx;o.absarc(0,-e/2,t,Math.PI*1.5,0),o.absarc(0,e/2,t,0,Math.PI*.5),super(o.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new jn(t.radius,t.length,t.capSegments,t.radialSegments)}}class Xi extends Sn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const o=[],r=[],a=[],c=[],l=new D,d=new kt;r.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){const f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),r.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(r[h]/t+1)/2,d.y=(r[h+1]/t+1)/2,c.push(d.x,d.y)}for(let u=1;u<=e;u++)o.push(u,u+1,0);this.setIndex(o),this.setAttribute("position",new Je(r,3)),this.setAttribute("normal",new Je(a,3)),this.setAttribute("uv",new Je(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class ft extends Sn{constructor(t=1,e=1,n=1,s=32,o=1,r=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:o,openEnded:r,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),o=Math.floor(o);const d=[],u=[],h=[],f=[];let g=0;const v=[],p=n/2;let m=0;x(),r===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new Je(u,3)),this.setAttribute("normal",new Je(h,3)),this.setAttribute("uv",new Je(f,2));function x(){const T=new D,L=new D;let I=0;const P=(e-t)/n;for(let B=0;B<=o;B++){const Q=[],_=B/o,b=_*(e-t)+t;for(let U=0;U<=s;U++){const O=U/s,z=O*c+a,Z=Math.sin(z),F=Math.cos(z);L.x=b*Z,L.y=-_*n+p,L.z=b*F,u.push(L.x,L.y,L.z),T.set(Z,P,F).normalize(),h.push(T.x,T.y,T.z),f.push(O,1-_),Q.push(g++)}v.push(Q)}for(let B=0;B<s;B++)for(let Q=0;Q<o;Q++){const _=v[Q][B],b=v[Q+1][B],U=v[Q+1][B+1],O=v[Q][B+1];t>0&&(d.push(_,b,O),I+=3),e>0&&(d.push(b,U,O),I+=3)}l.addGroup(m,I,0),m+=I}function w(T){const L=g,I=new kt,P=new D;let B=0;const Q=T===!0?t:e,_=T===!0?1:-1;for(let U=1;U<=s;U++)u.push(0,p*_,0),h.push(0,_,0),f.push(.5,.5),g++;const b=g;for(let U=0;U<=s;U++){const z=U/s*c+a,Z=Math.cos(z),F=Math.sin(z);P.x=Q*F,P.y=p*_,P.z=Q*Z,u.push(P.x,P.y,P.z),h.push(0,_,0),I.x=Z*.5+.5,I.y=F*.5*_+.5,f.push(I.x,I.y),g++}for(let U=0;U<s;U++){const O=L+U,z=b+U;T===!0?d.push(z,z+1,O):d.push(z+1,z,O),B+=3}l.addGroup(m,B,T===!0?1:2),m+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ft(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Xn extends ft{constructor(t=1,e=1,n=32,s=1,o=!1,r=0,a=Math.PI*2){super(0,t,e,n,s,o,r,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:o,thetaStart:r,thetaLength:a}}static fromJSON(t){return new Xn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class gd extends Sn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const o=[],r=[];a(s),l(n),d(),this.setAttribute("position",new Je(o,3)),this.setAttribute("normal",new Je(o.slice(),3)),this.setAttribute("uv",new Je(r,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const w=new D,T=new D,L=new D;for(let I=0;I<e.length;I+=3)f(e[I+0],w),f(e[I+1],T),f(e[I+2],L),c(w,T,L,x)}function c(x,w,T,L){const I=L+1,P=[];for(let B=0;B<=I;B++){P[B]=[];const Q=x.clone().lerp(T,B/I),_=w.clone().lerp(T,B/I),b=I-B;for(let U=0;U<=b;U++)U===0&&B===I?P[B][U]=Q:P[B][U]=Q.clone().lerp(_,U/b)}for(let B=0;B<I;B++)for(let Q=0;Q<2*(I-B)-1;Q++){const _=Math.floor(Q/2);Q%2===0?(h(P[B][_+1]),h(P[B+1][_]),h(P[B][_])):(h(P[B][_+1]),h(P[B+1][_+1]),h(P[B+1][_]))}}function l(x){const w=new D;for(let T=0;T<o.length;T+=3)w.x=o[T+0],w.y=o[T+1],w.z=o[T+2],w.normalize().multiplyScalar(x),o[T+0]=w.x,o[T+1]=w.y,o[T+2]=w.z}function d(){const x=new D;for(let w=0;w<o.length;w+=3){x.x=o[w+0],x.y=o[w+1],x.z=o[w+2];const T=p(x)/2/Math.PI+.5,L=m(x)/Math.PI+.5;r.push(T,1-L)}g(),u()}function u(){for(let x=0;x<r.length;x+=6){const w=r[x+0],T=r[x+2],L=r[x+4],I=Math.max(w,T,L),P=Math.min(w,T,L);I>.9&&P<.1&&(w<.2&&(r[x+0]+=1),T<.2&&(r[x+2]+=1),L<.2&&(r[x+4]+=1))}}function h(x){o.push(x.x,x.y,x.z)}function f(x,w){const T=x*3;w.x=t[T+0],w.y=t[T+1],w.z=t[T+2]}function g(){const x=new D,w=new D,T=new D,L=new D,I=new kt,P=new kt,B=new kt;for(let Q=0,_=0;Q<o.length;Q+=9,_+=6){x.set(o[Q+0],o[Q+1],o[Q+2]),w.set(o[Q+3],o[Q+4],o[Q+5]),T.set(o[Q+6],o[Q+7],o[Q+8]),I.set(r[_+0],r[_+1]),P.set(r[_+2],r[_+3]),B.set(r[_+4],r[_+5]),L.copy(x).add(w).add(T).divideScalar(3);const b=p(L);v(I,_+0,x,b),v(P,_+2,w,b),v(B,_+4,T,b)}}function v(x,w,T,L){L<0&&x.x===1&&(r[w]=x.x-1),T.x===0&&T.z===0&&(r[w]=L/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gd(t.vertices,t.indices,t.radius,t.details)}}class Ha extends gd{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,o,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ha(t.radius,t.detail)}}class qt extends Sn{constructor(t=1,e=32,n=16,s=0,o=Math.PI*2,r=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:o,thetaStart:r,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(r+a,Math.PI);let l=0;const d=[],u=new D,h=new D,f=[],g=[],v=[],p=[];for(let m=0;m<=n;m++){const x=[],w=m/n;let T=0;m===0&&r===0?T=.5/e:m===n&&c===Math.PI&&(T=-.5/e);for(let L=0;L<=e;L++){const I=L/e;u.x=-t*Math.cos(s+I*o)*Math.sin(r+w*a),u.y=t*Math.cos(r+w*a),u.z=t*Math.sin(s+I*o)*Math.sin(r+w*a),g.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),p.push(I+T,1-w),x.push(l++)}d.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const w=d[m][x+1],T=d[m][x],L=d[m+1][x],I=d[m+1][x+1];(m!==0||r>0)&&f.push(w,T,I),(m!==n-1||c<Math.PI)&&f.push(T,L,I)}this.setIndex(f),this.setAttribute("position",new Je(g,3)),this.setAttribute("normal",new Je(v,3)),this.setAttribute("uv",new Je(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new qt(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Rn extends Sn{constructor(t=1,e=.4,n=12,s=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:o},n=Math.floor(n),s=Math.floor(s);const r=[],a=[],c=[],l=[],d=new D,u=new D,h=new D;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*o,p=f/n*Math.PI*2;u.x=(t+e*Math.cos(p))*Math.cos(v),u.y=(t+e*Math.cos(p))*Math.sin(v),u.z=e*Math.sin(p),a.push(u.x,u.y,u.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),h.subVectors(u,d).normalize(),c.push(h.x,h.y,h.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,p=(s+1)*(f-1)+g-1,m=(s+1)*(f-1)+g,x=(s+1)*f+g;r.push(v,p,x),r.push(p,m,x)}this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(c,3)),this.setAttribute("uv",new Je(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class pe extends Bo{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jf,this.normalScale=new kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function oa(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Fx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ox(i){function t(s,o){return i[s]-i[o]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function rf(i,t,e){const n=i.length,s=new i.constructor(n);for(let o=0,r=0;r!==n;++o){const a=e[o]*t;for(let c=0;c!==t;++c)s[r++]=i[a+c]}return s}function Sp(i,t,e,n){let s=1,o=i[0];for(;o!==void 0&&o[n]===void 0;)o=i[s++];if(o===void 0)return;let r=o[n];if(r!==void 0)if(Array.isArray(r))do r=o[n],r!==void 0&&(t.push(o.time),e.push.apply(e,r)),o=i[s++];while(o!==void 0);else if(r.toArray!==void 0)do r=o[n],r!==void 0&&(t.push(o.time),r.toArray(e,e.length)),o=i[s++];while(o!==void 0);else do r=o[n],r!==void 0&&(t.push(o.time),e.push(r)),o=i[s++];while(o!==void 0)}class Va{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],o=e[n-1];t:{e:{let r;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<o)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(o=s,s=e[++n],t<s)break e}r=e.length;break n}if(!(t>=o)){const a=e[1];t<a&&(n=2,o=a);for(let c=n-2;;){if(o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=o,o=e[--n-1],t>=o)break e}r=n,n=0;break n}break t}for(;n<r;){const a=n+r>>>1;t<e[a]?r=a:n=a+1}if(s=e[n],o=e[n-1],o===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,o,s)}return this.interpolate_(n,o,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,o=t*s;for(let r=0;r!==s;++r)e[r]=n[o+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class Bx extends Va{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yo,endingEnd:yo}}intervalChanged_(t,e,n){const s=this.parameterPositions;let o=t-2,r=t+1,a=s[o],c=s[r];if(a===void 0)switch(this.getSettings_().endingStart){case wo:o=t,a=2*e-n;break;case Ta:o=s.length-2,a=e+s[o]-s[o+1];break;default:o=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case wo:r=t,c=2*n-e;break;case Ta:r=1,c=n+s[1]-s[0];break;default:r=t-1,c=e}const l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=o*d,this._offsetNext=r*d}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,p=v*g,m=-h*p+2*h*v-h*g,x=(1+h)*p+(-1.5-2*h)*v+(-.5+h)*g+1,w=(-1-f)*p+(1.5+f)*v+.5*g,T=f*p-f*v;for(let L=0;L!==a;++L)o[L]=m*r[d+L]+x*r[l+L]+w*r[c+L]+T*r[u+L];return o}}class bp extends Va{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),u=1-d;for(let h=0;h!==a;++h)o[h]=r[l+h]*u+r[c+h]*d;return o}}class zx extends Va{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class Ti{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=oa(e,this.TimeBufferType),this.values=oa(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:oa(t.times,Array),values:oa(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new zx(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bp(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Bx(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ea:e=this.InterpolantFactoryMethodDiscrete;break;case ql:e=this.InterpolantFactoryMethodLinear;break;case xc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ea;case this.InterpolantFactoryMethodLinear:return ql;case this.InterpolantFactoryMethodSmooth:return xc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let o=0,r=s-1;for(;o!==s&&n[o]<t;)++o;for(;r!==-1&&n[r]>e;)--r;if(++r,o!==0||r!==s){o>=r&&(r=Math.max(r,1),o=r-1);const a=this.getValueSize();this.times=n.slice(o,r),this.values=this.values.slice(o*a,r*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,o=n.length;o===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let a=0;a!==o;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(r!==null&&r>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,r),t=!1;break}r=c}if(s!==void 0&&Fx(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xc,o=t.length-1;let r=1;for(let a=1;a<o;++a){let c=!1;const l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{const u=a*n,h=u-n,f=u+n;for(let g=0;g!==n;++g){const v=e[u+g];if(v!==e[h+g]||v!==e[f+g]){c=!0;break}}}if(c){if(a!==r){t[r]=t[a];const u=a*n,h=r*n;for(let f=0;f!==n;++f)e[h+f]=e[u+f]}++r}}if(o>0){t[r]=t[o];for(let a=o*n,c=r*n,l=0;l!==n;++l)e[c+l]=e[a+l];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}Ti.prototype.TimeBufferType=Float32Array;Ti.prototype.ValueBufferType=Float32Array;Ti.prototype.DefaultInterpolation=ql;class ko extends Ti{constructor(t,e,n){super(t,e,n)}}ko.prototype.ValueTypeName="bool";ko.prototype.ValueBufferType=Array;ko.prototype.DefaultInterpolation=Ea;ko.prototype.InterpolantFactoryMethodLinear=void 0;ko.prototype.InterpolantFactoryMethodSmooth=void 0;class Ep extends Ti{}Ep.prototype.ValueTypeName="color";class Mr extends Ti{}Mr.prototype.ValueTypeName="number";class kx extends Va{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const o=this.resultBuffer,r=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e);let l=t*a;for(let d=l+a;l!==d;l+=4)Vi.slerpFlat(o,0,r,l-a,r,l,c);return o}}class Ga extends Ti{InterpolantFactoryMethodLinear(t){return new kx(this.times,this.values,this.getValueSize(),t)}}Ga.prototype.ValueTypeName="quaternion";Ga.prototype.InterpolantFactoryMethodSmooth=void 0;class Ho extends Ti{constructor(t,e,n){super(t,e,n)}}Ho.prototype.ValueTypeName="string";Ho.prototype.ValueBufferType=Array;Ho.prototype.DefaultInterpolation=Ea;Ho.prototype.InterpolantFactoryMethodLinear=void 0;Ho.prototype.InterpolantFactoryMethodSmooth=void 0;class La extends Ti{}La.prototype.ValueTypeName="vector";class _r{constructor(t="",e=-1,n=[],s=rd){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=Mi(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let r=0,a=n.length;r!==a;++r)e.push(Vx(n[r]).scale(s));const o=new this(t.name,t.duration,e,t.blendMode);return o.uuid=t.uuid,o}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let o=0,r=n.length;o!==r;++o)e.push(Ti.toJSON(n[o]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const o=e.length,r=[];for(let a=0;a<o;a++){let c=[],l=[];c.push((a+o-1)%o,a,(a+1)%o),l.push(0,1,0);const d=Ox(c);c=rf(c,1,d),l=rf(l,1,d),!s&&c[0]===0&&(c.push(o),l.push(l[0])),r.push(new Mr(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,r)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},o=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],d=l.name.match(o);if(d&&d.length>1){const u=d[1];let h=s[u];h||(s[u]=h=[]),h.push(l)}}const r=[];for(const a in s)r.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return r}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,h,f,g,v){if(f.length!==0){const p=[],m=[];Sp(f,p,m,g),p.length!==0&&v.push(new u(h,p,m))}},s=[],o=t.name||"default",r=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let u=0;u<l.length;u++){const h=l[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const f={};let g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let v=0;v<h[g].morphTargets.length;v++)f[h[g].morphTargets[v]]=-1;for(const v in f){const p=[],m=[];for(let x=0;x!==h[g].morphTargets.length;++x){const w=h[g];p.push(w.time),m.push(w.morphTarget===v?1:0)}s.push(new Mr(".morphTargetInfluence["+v+"]",p,m))}c=f.length*r}else{const f=".bones["+e[u].name+"]";n(La,f+".position",h,"pos",s),n(Ga,f+".quaternion",h,"rot",s),n(La,f+".scale",h,"scl",s)}}return s.length===0?null:new this(o,c,s,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const o=this.tracks[n];e=Math.max(e,o.times[o.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function Hx(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Mr;case"vector":case"vector2":case"vector3":case"vector4":return La;case"color":return Ep;case"quaternion":return Ga;case"bool":case"boolean":return ko;case"string":return Ho}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Vx(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=Hx(i.type);if(i.times===void 0){const e=[],n=[];Sp(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const af={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Gx{constructor(t,e,n){const s=this;let o=!1,r=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,o===!1&&s.onStart!==void 0&&s.onStart(d,r,a),o=!0},this.itemEnd=function(d){r++,s.onProgress!==void 0&&s.onProgress(d,r,a),r===a&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return l.push(d,u),this},this.removeHandler=function(d){const u=l.indexOf(d);return u!==-1&&l.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=l.length;u<h;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}}const Wx=new Gx;class _d{constructor(t){this.manager=t!==void 0?t:Wx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,o){n.load(t,s,e,o)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}_d.DEFAULT_MATERIAL_NAME="__DEFAULT";class Xx extends _d{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const o=this,r=af.get(t);if(r!==void 0)return o.manager.itemStart(t),setTimeout(function(){e&&e(r),o.manager.itemEnd(t)},0),r;const a=wr("img");function c(){d(),af.add(t,this),e&&e(this),o.manager.itemEnd(t)}function l(u){d(),s&&s(u),o.manager.itemError(t),o.manager.itemEnd(t)}function d(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),o.manager.itemStart(t),a.src=t,a}}class Vs extends _d{constructor(t){super(t)}load(t,e,n,s){const o=new Cn,r=new Xx(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(a){o.image=a,o.needsUpdate=!0,e!==void 0&&e(o)},n,s),o}}class Wa extends dn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class vd extends Wa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const jc=new He,cf=new D,lf=new D;class xd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new kt(512,512),this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dd,this._frameExtents=new kt(1,1),this._viewportCount=1,this._viewports=[new Be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;cf.setFromMatrixPosition(t.matrixWorld),e.position.copy(cf),lf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(lf),e.updateMatrixWorld(),jc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class qx extends xd{constructor(){super(new Bn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Uo*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,o=t.distance||e.far;(n!==e.fov||s!==e.aspect||o!==e.far)&&(e.fov=n,e.aspect=s,e.far=o,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class df extends Wa{constructor(t,e,n=0,s=Math.PI/3,o=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.distance=n,this.angle=s,this.penumbra=o,this.decay=r,this.map=null,this.shadow=new qx}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const hf=new He,ar=new D,Qc=new D;class Yx extends xd{constructor(){super(new Bn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new kt(4,2),this._viewportCount=6,this._viewports=[new Be(2,1,1,1),new Be(0,1,1,1),new Be(3,1,1,1),new Be(1,1,1,1),new Be(3,0,1,1),new Be(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,o=t.distance||n.far;o!==n.far&&(n.far=o,n.updateProjectionMatrix()),ar.setFromMatrixPosition(t.matrixWorld),n.position.copy(ar),Qc.copy(n.position),Qc.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Qc),n.updateMatrixWorld(),s.makeTranslation(-ar.x,-ar.y,-ar.z),hf.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hf)}}class Mn extends Wa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Yx}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class $x extends xd{constructor(){super(new hp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yd extends Wa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dn.DEFAULT_UP),this.updateMatrix(),this.target=new dn,this.shadow=new $x}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Kx{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=uf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=uf();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function uf(){return performance.now()}class Zx{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,o,r;switch(e){case"quaternion":s=this._slerp,o=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,o=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,o=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=o,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,s=this.valueSize,o=t*s+s;let r=this.cumulativeWeight;if(r===0){for(let a=0;a!==s;++a)n[o+a]=n[a];r=e}else{r+=e;const a=e/r;this._mixBufferRegion(n,o,0,a,s)}this.cumulativeWeight=r}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,s=t*e+e,o=this.cumulativeWeight,r=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,o<1){const c=e*this._origIndex;this._mixBufferRegion(n,s,c,1-o,e)}r>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let o=n,r=s;o!==r;++o)e[o]=e[s+o%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,o){if(s>=.5)for(let r=0;r!==o;++r)t[e+r]=t[n+r]}_slerp(t,e,n,s){Vi.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,o){const r=this._workIndex*o;Vi.multiplyQuaternionsFlat(t,r,t,e,t,n),Vi.slerpFlat(t,e,t,e,t,r,s)}_lerp(t,e,n,s,o){const r=1-s;for(let a=0;a!==o;++a){const c=e+a;t[c]=t[c]*r+t[n+a]*s}}_lerpAdditive(t,e,n,s,o){for(let r=0;r!==o;++r){const a=e+r;t[a]=t[a]+t[n+r]*s}}}const wd="\\[\\]\\.:\\/",Jx=new RegExp("["+wd+"]","g"),Md="[^"+wd+"]",jx="[^"+wd.replace("\\.","")+"]",Qx=/((?:WC+[\/:])*)/.source.replace("WC",Md),t2=/(WCOD+)?/.source.replace("WCOD",jx),e2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Md),n2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Md),i2=new RegExp("^"+Qx+t2+e2+n2+"$"),s2=["material","materials","bones","map"];class o2{constructor(t,e,n){const s=n||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,o=n.length;s!==o;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ke{constructor(t,e,n){this.path=e,this.parsedPath=n||ke.parseTrackName(e),this.node=ke.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ke.Composite(t,e,n):new ke(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Jx,"")}static parseTrackName(t){const e=i2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const o=n.nodeName.substring(s+1);s2.indexOf(o)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=o)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(o){for(let r=0;r<o.length;r++){const a=o[r];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,o=n.length;s!==o;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let o=e.propertyIndex;if(t||(t=ke.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const r=t[s];if(r===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(o!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[o]!==void 0&&(o=t.morphTargetDictionary[o])}c=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=o}else r.fromArray!==void 0&&r.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(c=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ke.Composite=o2;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class r2{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;const o=e.tracks,r=o.length,a=new Array(r),c={endingStart:yo,endingEnd:yo};for(let l=0;l!==r;++l){const d=o[l].createInterpolant(null);a[l]=d,d.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=D0,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const s=this._clip.duration,o=t._clip.duration,r=o/s,a=s/o;t.warp(1,r,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const s=this._mixer,o=s.time,r=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=o,c[1]=o+n,l[0]=t/r,l[1]=e/r,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}const o=this._startTime;if(o!==null){const c=(t-o)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const r=this._updateTime(e),a=this._updateWeight(t);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case N0:for(let d=0,u=c.length;d!==u;++d)c[d].evaluate(r),l[d].accumulateAdditive(a);break;case rd:default:for(let d=0,u=c.length;d!==u;++d)c[d].evaluate(r),l[d].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let s=this.time+t,o=this._loopCount;const r=n===U0;if(t===0)return o===-1?s:r&&(o&1)===1?e-s:s;if(n===L0){o===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(o===-1&&(t>=0?(o=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),s>=e||s<0){const a=Math.floor(s/e);s-=e*a,o+=Math.abs(a);const c=this.repetitions-o;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,r)}else this._setEndings(!1,!1,r);this._loopCount=o,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(r&&(o&1)===1)return e-s}return s}_setEndings(t,e,n){const s=this._interpolantSettings;n?(s.endingStart=wo,s.endingEnd=wo):(t?s.endingStart=this.zeroSlopeAtStart?wo:yo:s.endingStart=Ta,e?s.endingEnd=this.zeroSlopeAtEnd?wo:yo:s.endingEnd=Ta)}_scheduleFading(t,e,n){const s=this._mixer,o=s.time;let r=this._weightInterpolant;r===null&&(r=s._lendControlInterpolant(),this._weightInterpolant=r);const a=r.parameterPositions,c=r.sampleValues;return a[0]=o,c[0]=e,a[1]=o+t,c[1]=n,this}}const a2=new Float32Array(1);class c2 extends Ws{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,s=t._clip.tracks,o=s.length,r=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let d=l[c];d===void 0&&(d={},l[c]=d);for(let u=0;u!==o;++u){const h=s[u],f=h.name;let g=d[f];if(g!==void 0)++g.referenceCount,r[u]=g;else{if(g=r[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}const v=e&&e._propertyBindings[u].binding.parsedPath;g=new Zx(ke.create(n,f,v),h.ValueTypeName,h.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),r[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,s=t._clip.uuid,o=this._actionsByClip[s];this._bindAction(t,o&&o.knownActions[0]),this._addInactiveAction(t,s,n)}const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];o.useCount++===0&&(this._lendBinding(o),o.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.useCount===0&&(o.restoreOriginalState(),this._takeBackBinding(o))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const s=this._actions,o=this._actionsByClip;let r=o[e];if(r===void 0)r={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,o[e]=r;else{const a=r.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),r.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;const o=t._clip.uuid,r=this._actionsByClip,a=r[o],c=a.knownActions,l=c[c.length-1],d=t._byClipCacheIndex;l._byClipCacheIndex=d,c[d]=l,c.pop(),t._byClipCacheIndex=null;const u=a.actionByRoot,h=(t._localRoot||this._root).uuid;delete u[h],c.length===0&&delete r[o],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const o=e[n];--o.referenceCount===0&&this._removeInactiveBinding(o)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_addInactiveBinding(t,e,n){const s=this._bindingsByRootAndName,o=this._bindings;let r=s[e];r===void 0&&(r={},s[e]=r),r[n]=t,t._cacheIndex=o.length,o.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,s=n.rootNode.uuid,o=n.path,r=this._bindingsByRootAndName,a=r[s],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[o],Object.keys(a).length===0&&delete r[s]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,o=e[s];t._cacheIndex=s,e[s]=t,o._cacheIndex=n,e[n]=o}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new bp(new Float32Array(2),new Float32Array(2),1,a2),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,o=e[s];t.__cacheIndex=s,e[s]=t,o.__cacheIndex=n,e[n]=o}clipAction(t,e,n){const s=e||this._root,o=s.uuid;let r=typeof t=="string"?_r.findByName(s,t):t;const a=r!==null?r.uuid:t,c=this._actionsByClip[a];let l=null;if(n===void 0&&(r!==null?n=r.blendMode:n=rd),c!==void 0){const u=c.actionByRoot[o];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],r===null&&(r=l._clip)}if(r===null)return null;const d=new r2(this,r,e,n);return this._bindAction(d,l),this._addInactiveAction(d,a,o),d}existingAction(t,e){const n=e||this._root,s=n.uuid,o=typeof t=="string"?_r.findByName(n,t):t,r=o?o.uuid:t,a=this._actionsByClip[r];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,s=this.time+=t,o=Math.sign(t),r=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(s,t,o,r);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(r);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,s=this._actionsByClip,o=s[n];if(o!==void 0){const r=o.knownActions;for(let a=0,c=r.length;a!==c;++a){const l=r[a];this._deactivateAction(l);const d=l._cacheIndex,u=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=d,e[d]=u,e.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const r in n){const a=n[r].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,o=s[e];if(o!==void 0)for(const r in o){const a=o[r];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ql}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ql);const ps=[{id:"cinema",facade:"art/facade_cinema.webp",interior:"art/int_cinema.webp",name:"سينما ليدو",blurb:"قلب البلد. سينما ليدو على الطريق، والفيلم اللي معروض اسمه «حدوتة».",x:0,z:-16,radius:14,enterLabel:"ادخل القاعة",hotspotLabel:"اتفرج على «حدوتة»",tour:1},{id:"gem",facade:"art/facade_gem.webp",interior:"art/int_museum.webp",name:"المتحف المصري الكبير",blurb:"المتحف بواجهته العالية، والأهرامات وراه على طول.",x:86,z:-64,radius:18,enterLabel:"ادخل القاعات",hotspotLabel:"شوف القناع الذهبي",tour:2},{id:"pyramids",facade:"art/facade_pyramids.webp",interior:"art/int_pyramid.webp",name:"الأهرامات",blurb:"تلات أهرام في الرملة، والقعدة هناك هادية والهوا حلو.",x:90,z:-150,radius:30,enterLabel:"ادخل الهرم",hotspotLabel:"افتح حجرة الملك",tour:3},{id:"mosque",facade:"art/facade_mosque.webp",interior:"art/int_mosque.webp",name:"مسجد نوري خطاب",blurb:"مسجد نوري خطاب بقبته ومنارتين، وساحته واسعة.",x:-56,z:-26,radius:14,enterLabel:"ادخل الجامع",hotspotLabel:"اقرا الفاتحة",tour:4},{id:"uni",facade:"art/facade_uni.webp",name:"جامعة الأزهر",blurb:"جامعة الأزهر بأقواسها وأروقتها، والمدينة الجامعية جنبها.",x:45,z:56,radius:16,enterLabel:"ادخل الجامعة",hotspotLabel:"اقعد في الحوش",tour:5},{id:"dorm",facade:"art/facade_dorm.webp",interior:"art/int_dorm.webp",name:"المدينة الجامعية",blurb:"المدينة الجامعية: عمارة طويلة بنور وبلكونات وشبابيك كتير.",x:95,z:42,radius:14,enterLabel:"ادخل الأوضة",hotspotLabel:"ذاكر شوية",tour:6},{id:"ashrafco",facade:"art/facade_ashrafco.webp",name:"أشرفكو للدهانات",blurb:"أشرفكو للدهانات: مخزن وعلب ألوان ورشّة، وريحة بوية حلوة.",x:24,z:74,radius:12,enterLabel:"ادخل المخزن",hotspotLabel:"اختار لون",tour:7},{id:"villa",facade:"art/facade_villa.webp",name:"فيلا إيمان",blurb:"البيت. فيلا واسعة بحوش وشجر وحمام سباحة، وإيمان قاعدة مستنياك.",x:-58,z:70,radius:16,enterLabel:"ادخل البيت",hotspotLabel:"قعدة في الحوش",tour:8},{id:"cafe",facade:"art/facade_cafe.webp",interior:"art/int_cafe.webp",name:"كافيه إيمي",blurb:"كافيه إيمي على الناصية: طربيزات برة وقعدة هادية مع إيمي.",x:-74,z:20,radius:12,enterLabel:"اقعد في الكافيه",hotspotLabel:"اطلب حاجة ساقعة",tour:9},{id:"park",facade:"art/facade_park.webp",interior:"art/int_park.webp",name:"مدينة الملاهي",blurb:"مدينة الملاهي: عجلة كبيرة بتلف، كاروسيل، وقطار صغير بيلف حوالين الحديقة.",x:-104,z:-58,radius:20,enterLabel:"ادخل المدينة",hotspotLabel:"اركب العجلة",tour:10},{id:"mall",facade:"art/facade_mall.webp",interior:"art/int_mall.webp",name:"مول إيمي",blurb:"مول إيمي: هدوم وإكسسوارات تلبّسها لإيمي وتغيّر شكلها.",x:26,z:130,radius:15,enterLabel:"ادخل المول",hotspotLabel:"غيّر هدوم إيمي",tour:11},{id:"nile",facade:"art/facade_nile.webp",interior:"art/int_nile.webp",name:"مرسى النيل",blurb:"مرسى النيل: فلوكة بشراع تلف بيها وتشوف المعالم من المية.",x:122,z:44,radius:14,enterLabel:"اركب الفلوكة",hotspotLabel:"لفة في النيل",tour:12},{id:"party",facade:"art/facade_party.webp",interior:"art/int_party.webp",name:"حفلة وسط البلد",blurb:"حفلة وسط البلد: مسرح وكشافات وحاجات ملوّنة، والدنيا بتبقى ليل.",x:9,z:16,radius:13,enterLabel:"ادخل الحفلة",hotspotLabel:"اطلع على المسرح",tour:13},{id:"rest",facade:"art/facade_rest.webp",interior:"art/int_rest.webp",name:"مطعم إيمي",blurb:"مطعم إيمي: افتح المطعم، استقبل الزباين، وخلّيه من مطعم صغير لمشهور.",x:-40,z:128,radius:14,enterLabel:"ادخل المطعم",hotspotLabel:"حضّر طلب",tour:null},{id:"zoo",facade:"art/facade_zoo.webp",interior:"art/int_zoo.webp",name:"حديقة الحيوانات",blurb:"حديقة الحيوانات: أسد وفيل وزرافة، تدخل وتتفرج وتطعمهم بإيدك.",x:80,z:124,radius:18,enterLabel:"ادخل الحديقة",hotspotLabel:"اطعم الزرافة",tour:null},{id:"station",facade:"art/facade_station.webp",interior:"art/int_station.webp",name:"محطة بنزين",blurb:"محطة بنزين: عبّي العربية واغسلها، والبنزين بيخلص من السواقة.",x:-20,z:112,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"عبّي بنزين",tour:null},{id:"bday",facade:"art/facade_bday.webp",interior:"art/int_bday.webp",name:"عيد ميلاد إيمي",blurb:"حفلة عيد ميلاد إيمي: كعكة وشموع وهدايا وبالونات.",x:52,z:98,radius:14,enterLabel:"ادخل الحفلة",hotspotLabel:"اطفي الشمع",tour:null},{id:"tower",facade:"art/facade_tower.webp",interior:"art/int_tower.webp",name:"برج القاهرة",blurb:"برج القاهرة: اطلع فوقه وشوف المدينة كلها من فوق.",x:-118,z:24,radius:16,enterLabel:"اطلع البرج",hotspotLabel:"شوف المدينة من فوق",tour:null},{id:"wed",facade:"art/facade_wed.webp",interior:"art/int_wed.webp",name:"جنينة الفرح",blurb:"جنينة الفرح: كوشة وكراسي وورد، ومكان تقول فيه لإيمي اللي في قلبك.",x:-104,z:150,radius:16,enterLabel:"ادخل الجنينة",hotspotLabel:"قول اللي في قلبك",tour:null},{id:"flat",facade:"art/facade_flat.webp",interior:"art/int_flat.webp",name:"شقة أحمد",blurb:"شقتك انت. بتفرشها باللي بتجمعه من اللعبة.",x:60,z:-40,radius:12,enterLabel:"ادخل الشقة",hotspotLabel:"رتّب الشقة",tour:null},{id:"train",facade:"art/facade_train.webp",interior:"art/int_train.webp",name:"محطة مصر",blurb:"محطة مصر: من هنا تركب القطر لإسكندرية، وتلف البحر والكورنيش وترجع.",x:100,z:80,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"اركب القطر",tour:null},{id:"airport",facade:"art/facade_airport.webp",interior:"art/int_airport.webp",name:"مطار القاهرة",blurb:"مطار القاهرة: من هنا تسافر إسكندرية وتشوف القلعة والمكتبة والكورنيش.",x:150,z:118,radius:20,enterLabel:"ادخل المطار",hotspotLabel:"اسافر إسكندرية",tour:null}],l2=ps.filter(i=>i.tour).sort((i,t)=>i.tour-t.tour),Sd=i=>ps.find(t=>t.id===i),yi={title:"عالم إيمي",intro:["إنت أحمد، وإيمي معاك. امشي بالچويستيك اللي تحت شمال، واجري لو مستعجل.","الجولة ١٣ محطة. امشي على السهم، وكل محطة توصّلها بتاخد ٥ عملات.","تقدمك بيتحفظ لوحده، وتقدر تكمل من نفس المكان."],start:"ابدأ الجولة",resume:"كمّل من حيث ما وقفت؟",resumeYes:"كمّل",resumeNo:"من الأول",emyLines:["هوا الجو هنا حلو أوي، خدني نتمشى؟","بص على الأهرامات، كل مرة بشوفها بحس إني في حدوتة.","إحنا رايحين فين بعد كده؟","بحب المشي معاك في البلد.","لسه فاضل مشوار؟ خد وقتك، أنا مبسوطة."],loveTiers:["أصحاب","قريبين من بعض","إيمي بتحبك","قلب واحد"],exit:"اخرج"};function Da(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),o={},r={},a=i[0].morphTargetsRelative,c=new Sn;let l=0;for(let d=0;d<i.length;++d){const u=i[d];let h=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,d),l+=f}}if(e){let d=0;const u=[];for(let h=0;h<i.length;++h){const f=i[h].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+d);d+=i[h].attributes.position.count}c.setIndex(u)}for(const d in o){const u=ff(o[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,u)}for(const d in r){const u=r[d][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let h=0;h<u;++h){const f=[];for(let v=0;v<r[d].length;++v)f.push(r[d][v][h]);const g=ff(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(g)}}return c}function ff(i){let t,e,n,s=-1,o=0;for(let l=0;l<i.length;++l){const d=i[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=d.count*e}const r=new t(o),a=new oi(r,e,n);let c=0;for(let l=0;l<i.length;++l){const d=i[l];if(d.isInterleavedBufferAttribute){const u=c/e;for(let h=0,f=d.count;h<f;h++)for(let g=0;g<e;g++){const v=d.getComponent(h,g);a.setComponent(h+u,g,v)}}else r.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}const Ls=14995624,tl=12757118,d2=12428156,h2=2832194,el=7030054,ra=3813414,pf=[4156248,3104122,7162671,9062970,4873579];let cr=null;function u2(){if(cr)return cr;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,62);return e.addColorStop(0,"rgba(255,226,180,0.95)"),e.addColorStop(.35,"rgba(255,186,120,0.45)"),e.addColorStop(.7,"rgba(255,160,90,0.14)"),e.addColorStop(1,"rgba(255,150,80,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),cr=new on(i),cr.colorSpace=Se,cr}function f2(i){let t=i*2654435761%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647)/2147483647}function p2(i,t){const{w:e,h:n,d:s,kind:o="generic",seed:r=1,mat:a}=t,c=s/2,l=f2(r),d=new Map,u=(b,U)=>{d.has(U)||d.set(U,[]),d.get(U).push(b)},h=(b,U,O,z,Z,F,j)=>{const Y=new J(b,U,O);Y.translate(Z,F,j),u(Y,z)},f=pf[Math.floor(l()*pf.length)],g=["cafe","mall","warehouse","gas","hall"].includes(o),v=n>=10;h(e+.24,1,s+.24,d2,0,.5,0);const p=Math.min(2.2,Math.max(1.5,e*.15)),m=2.75,x=(l()<.5?-1:1)*Math.min(e*.24,2.6);h(p,m,.16,4862756,x,m/2+.12,c-.12),h(p*.46,m-.12,.09,el,x-p*.24,m/2+.12,c-.05),h(p*.46,m-.12,.09,el,x+p*.24,m/2+.12,c-.05),h(.22,m+.32,.36,Ls,x-p/2-.11,(m+.32)/2+.1,c-.06),h(.22,m+.32,.36,Ls,x+p/2+.11,(m+.32)/2+.1,c-.06),h(p+.7,.36,.4,Ls,x,m+.3,c-.04),h(p+.9,.16,.55,tl,x,.25,c+.2),h(p+1.3,.15,.95,Ls,x,.13,c+.5);function w(b,U,O,z,Z){h(O,z,.14,h2,b,U,c-.11),h(O+.34,.15,.34,Ls,b,U-z/2-.075,c-.02),h(O+.26,.18,.28,Ls,b,U+z/2+.09,c-.02),Z&&(h(O*.48,z*.98,.07,f,b-O*.73,U,c+.07),h(O*.48,z*.98,.07,f,b+O*.73,U,c+.07))}const T=Math.max(1,Math.floor((n-3.6)/3)),L=1,I=1.45;for(let b=0;b<T;b++){const U=1.75+b*3;if(U+I/2>n-1)break;const O=e-1.4,z=Math.max(2,Math.round(O/2.9));for(let Z=0;Z<z;Z++){const F=-O/2+O/(z-1||1)*Z;b===0&&Math.abs(F-x)<p*.5+L*.9||g&&b===0||w(F,U,L,I,l()>.35)}}if(g){const b=Math.min(e*.72,9);h(b,2,.12,2042419,0,1.35,c-.08),h(b+.4,.24,.34,el,0,2.5,c+.04);const U=Math.min(e*.84,11);h(U,.12,1.7,10115658,0,2.95,c+.85);for(let O=0;O<5;O++){const z=U/5;h(z*.5,.13,1.72,15260092,-U/2+z*(O+.5),2.95,c+.85)}}if(v){const U=Math.min(e*.52,5.2);h(U,.18,1.25,Ls,0,4.6,c+.62),h(U,.1,.12,ra,0,4.6+1.02,c+1.2);for(let O=-2;O<=2;O++)h(.07,.9,.07,ra,O*U/5,4.6+.56,c+1.2);h(.2,.5,1.2,tl,-U/2+.3,4.6-.3,c+.5),h(.2,.5,1.2,tl,U/2-.3,4.6-.3,c+.5)}const P=x+(x>0?-1:1)*(p/2+.95);h(.1,.1,.34,ra,P,3.02,c+.16),h(.26,.06,.26,ra,P,3.24,c+.34);const B=new y(new J(.19,.3,.19),a(16767392,{emissive:16757596,emissiveIntensity:.85,roughness:.4}));B.position.set(P,3.08,c+.34),i.add(B);const Q=u2(),_=new y(new Ue(2.9,3.4),new Ve({map:Q,color:16758903,transparent:!0,opacity:.55,blending:Ro,depthWrite:!1,toneMapped:!1}));_.position.set(P-.35,2.3,c+.05),i.add(_);for(const[b,U]of d){const O=Da(U,!1);if(!O)continue;const z=new y(O,a(b));z.castShadow=!0,z.receiveShadow=!0,i.add(z)}}class Xa extends y{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new Bn;const n=this,s=e.color!==void 0?new ae(e.color):new ae(8355711),o=e.textureWidth||512,r=e.textureHeight||512,a=e.clipBias||0,c=e.shader||Xa.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,d=new ls,u=new D,h=new D,f=new D,g=new He,v=new D(0,0,-1),p=new Be,m=new D,x=new D,w=new Be,T=new He,L=this.camera,I=new _s(o,r,{samples:l,type:Oo}),P=new bi({name:c.name!==void 0?c.name:"unspecified",uniforms:ap.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});P.uniforms.tDiffuse.value=I.texture,P.uniforms.color.value=s,P.uniforms.textureMatrix.value=T,this.material=P,this.onBeforeRender=function(B,Q,_){if(h.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(_.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),m.subVectors(h,f),m.dot(u)>0)return;m.reflect(u).negate(),m.add(h),g.extractRotation(_.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(f),x.subVectors(h,v),x.reflect(u).negate(),x.add(h),L.position.copy(m),L.up.set(0,1,0),L.up.applyMatrix4(g),L.up.reflect(u),L.lookAt(x),L.far=_.far,L.updateMatrixWorld(),L.projectionMatrix.copy(_.projectionMatrix),T.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),T.multiply(L.projectionMatrix),T.multiply(L.matrixWorldInverse),T.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(u,h),d.applyMatrix4(L.matrixWorldInverse),p.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const b=L.projectionMatrix;w.x=(Math.sign(p.x)+b.elements[8])/b.elements[0],w.y=(Math.sign(p.y)+b.elements[9])/b.elements[5],w.z=-1,w.w=(1+b.elements[10])/b.elements[14],p.multiplyScalar(2/p.dot(w)),b.elements[2]=p.x,b.elements[6]=p.y,b.elements[10]=p.z+1-a,b.elements[14]=p.w,n.visible=!1;const U=B.getRenderTarget(),O=B.xr.enabled,z=B.shadowMap.autoUpdate;B.xr.enabled=!1,B.shadowMap.autoUpdate=!1,B.setRenderTarget(I),B.state.buffers.depth.setMask(!0),B.autoClear===!1&&B.clear(),B.render(Q,L),B.xr.enabled=O,B.shadowMap.autoUpdate=z,B.setRenderTarget(U);const Z=_.viewport;Z!==void 0&&B.state.viewport(Z),n.visible=!0},this.getRenderTarget=function(){return I},this.dispose=function(){I.dispose(),n.material.dispose()}}}Xa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const nl={width:18,streetZ:20,houseFrontZ:8,plateCropBottom:.2285,gateHole:{u0:.4167,u1:.6185,vTop:.453}};function At(i,t={}){return new pe({color:i,roughness:.9,metalness:.02,...t})}function Tt(i,t,e,n,s){const o=new y(new J(i,t,e),At(n,s));return o.castShadow=!0,o.receiveShadow=!0,o}let Ds=null;function mf(){if(Ds)return Ds;const i=512,t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d");e.fillStyle="#cbb08a",e.fillRect(0,0,i,i);for(let n=0;n<90;n++){const s=Math.random()*i,o=Math.random()*i,r=40+Math.random()*90,a=.012+Math.random()*.022,c=Math.random()>.45,l=e.createRadialGradient(s,o,0,s,o,r);l.addColorStop(0,c?`rgba(126,102,72,${a})`:`rgba(230,214,186,${a})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,o,r,0,Math.PI*2),e.fill()}for(let n=0;n<900;n++)e.fillStyle=`rgba(96,78,56,${.015+Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*i,1.4,1.4);return Ds=new on(t),Ds.colorSpace=Se,Ds.wrapS=Ds.wrapT=Ke,Ds}let ts=null;function m2(){if(ts)return ts;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#a8916f",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*32,o=n*64+s-32,r=e*64,a=158+(e*7+n*5)%4*9;t.fillStyle=`rgb(${a},${a-18},${a-52})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(104,86,62,0.55)",t.fillRect(o,r,64,2),t.fillRect(o,r,2,64)}return ts=new on(i),ts.colorSpace=Se,ts.wrapS=ts.wrapT=Ke,ts.repeat.set(9,7),ts}let es=null;function g2(){if(es)return es;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#d8c7a4",t.fillRect(0,0,128,128);const e=["#4a6f7a","#7d5560","#cdbb98","#41665c","#6f8f96","#a8825f"];let n=7;const s=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<128;o+=8)for(let r=0;r<128;r+=8){const a=e[Math.floor(s()*e.length)];t.fillStyle=s()<.08?"#b9a684":a,t.fillRect(o+1,r+1,6,6),t.fillStyle=`rgba(20,16,12,${.05+s()*.16})`,t.fillRect(o+1,r+1,6,6)}return es=new on(i),es.colorSpace=Se,es.wrapS=es.wrapT=Ke,es.repeat.set(16,3),es}function _2(i=2.5,t=.62){const n=new Ue(t,i,1,5),s=n.attributes.position;for(let o=0;o<s.count;o++){const a=(s.getY(o)+i/2)/i;s.setX(o,s.getX(o)*(1-a*.72)),s.setZ(o,-a*a*i*.42)}return n.computeVertexNormals(),n.translate(0,i/2,0),n}function gf(i,t,e=6){const n=new Jt;n.position.set(i,0,t);const s=new y(new ft(.17,.3,e,8),At(9071172));s.position.y=e/2,s.castShadow=!0,n.add(s);const o=At(4156218,{side:nn}),r=new y(new qt(.34,8,6),At(4878138));r.position.y=e+.1,r.castShadow=!0,n.add(r);const a=11;for(let c=0;c<a;c++){const l=c/a*Math.PI*2+(c%2?.12:0),d=c%3===0,u=d?3:2.4,h=new Jt;h.position.set(0,e+.12,0),h.rotation.y=l;const f=new y(_2(u,d?.7:.56),o);f.rotation.x=d?1.25:.85,f.castShadow=!0,h.add(f),n.add(h)}return n}let ns=null;function v2(){if(ns)return ns;const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#3f9fbe",t.fillRect(0,0,256,256);for(let e=0;e<90;e++){const n=e*37%256,s=40+e*53%150,o=e*71%256;t.strokeStyle=e%3===0?"rgba(226,248,252,0.30)":"rgba(28,104,128,0.22)",t.lineWidth=1+e%3,t.beginPath(),t.moveTo(o,n),t.bezierCurveTo(o+s*.3,n-5,o+s*.6,n+5,o+s,n),t.stroke()}return ns=new on(i),ns.colorSpace=Se,ns.wrapS=ns.wrapT=Ke,ns.repeat.set(2.5,3.5),ns}function x2({group:i,addCollider:t,toWorld:e,addInterior:n}){const{width:s,streetZ:o,houseFrontZ:r}=nl,a=s/2,c=s/1.5,l=nl.plateCropBottom,d=c*(1-l),u=nl.gateHole,h=-.01760000000000006*s,f=(u.u0-.5)*s+h,g=(u.u1-.5)*s+h,v=(u.vTop-l)*c,p=-a+h,m=a+h,x=.6,w=new Vs().load("/emy-world-3d/art/villa_front_wide.webp");w.colorSpace=Se,w.wrapS=w.wrapT=vn;const T=At(10980454),L=(C,E,V,q,tt,wt,Qt,te,zt,ue)=>{const $e=new Ue(E-C,q-V);let qe;if(ue)qe=new y($e,T),qe.rotation.y=Math.PI;else{const an=w.clone();an.needsUpdate=!0,an.wrapS=an.wrapT=vn,an.repeat.set(wt-tt,te-Qt),an.offset.set(tt,Qt),qe=new y($e,new Ve({map:an,toneMapped:!1}))}qe.position.set((C+E)/2,(V+q)/2,zt),qe.receiveShadow=!ue,i.add(qe)};L(p,f,0,d,0,u.u0,l,1,o),L(g,m,0,d,u.u1,1,l,1,o),L(f,g,v,d,u.u0,u.u1,u.vTop,1,o),L(p,f,0,d,0,1,0,1,o-x,!0),L(g,m,0,d,0,1,0,1,o-x,!0),L(f,g,v,d,0,1,0,1,o-x,!0);const I=(C,E,V,q,tt)=>{const wt=new y(new Ue(C,E),T);wt.rotation.y=tt,wt.position.set(V,q,o-x/2),i.add(wt)};I(x,v,f,v/2,Math.PI/2),I(x,v,g,v/2,-Math.PI/2);const P=new y(new Ue(g-f,x),T);P.rotation.x=Math.PI/2,P.position.set((f+g)/2,v,o-x/2),i.add(P),[[p,f],[g,m]].forEach(([C,E])=>{const V=e((C+E)/2,o-x/2);t(V.x,V.z,E-C,x+.2)});const B=At(2369068,{metalness:.5,roughness:.5}),Q=v-.1,_=(g-f)/2;[-1,1].forEach(C=>{const E=new Jt;E.position.set(C<0?f+.05:g-.05,0,o-.16),E.rotation.y=-C*1.18;for(let V=0;V<7;V++){const q=new y(new J(.05,Q,.05),B);q.position.set(-C*(.14+V*(_-.28)/6),Q/2+.04,0),q.castShadow=!0,E.add(q)}[.3,Q*.55,Q-.16].forEach(V=>{const q=new y(new J(_-.14,.06,.05),B);q.position.set(-C*_/2,V,0),E.add(q)}),i.add(E)});const b=o-r,U=new y(new J(s-1.2,.16,b),new pe({map:m2(),roughness:1}));U.position.set(0,.08,(o+r)/2),U.receiveShadow=!0,i.add(U);const O=-4.35,z=At(14074266,{roughness:.9}),Z=At(5128233,{roughness:.97}),F=o-x,j=new y(new Ue(1.7,2),Z);j.position.set(O,1.05,F+.02),i.add(j),[-1,1].forEach(C=>{const E=Tt(.22,2.15,.14,12560256);E.position.set(O+C*.96,1.075,F-.05),i.add(E);const V=Tt(.3,.22,.2,11573874);V.position.set(O+C*.96,.11,F-.08),i.add(V)});const Y=new y(new ft(1.07,1.07,.14,22,1,!1,0,Math.PI),z);Y.rotation.x=Math.PI/2,Y.position.set(O,2.15,F-.05),i.add(Y);const ht=new y(new ft(.86,.86,.1,20,1,!1,0,Math.PI),Z);ht.rotation.x=Math.PI/2,ht.position.set(O,2.15,F+.02),i.add(ht);const Mt=At(3498031,{roughness:.9}),Ct=At(4485178,{roughness:.9}),$t=At(5340485,{roughness:.9});for(let C=0;C<76;C++){const E=C/75,V=.4+E*2.7,q=1.25*(1-E*.72),tt=Math.sin(C*2.3)*q+Math.sin(C*.7)*.25,wt=.062+C*7%6*.015,Qt=new y(new qt(wt,6,4),[Mt,Ct,$t][C%3]);Qt.position.set(-5.9+tt,V,F-.14-C*3%5*.055),Qt.scale.set(1,.72,.5),Qt.rotation.set(.3*Math.sin(C),C*.7,.4*Math.cos(C*1.3)),i.add(Qt)}const ne=Tt(1.7,.09,.46,13087114);ne.position.set(O,.45,F-.62),i.add(ne),[-.62,.62].forEach(C=>{const E=Tt(.16,.42,.4,11771256);E.position.set(O+C,.21,F-.62),i.add(E)});const nt=O+1.12,vt=F-.34,Lt=3092276,Ft=Tt(.05,.44,.3,Lt);Ft.position.set(nt,2.36,F-.14),i.add(Ft);const oe=Tt(.05,.05,.32,Lt);oe.position.set(nt,2.6,F-.26),i.add(oe);const Yt=new y(new Xn(.2,.14,4),At(Lt,{metalness:.5,roughness:.6}));Yt.rotation.y=Math.PI/4,Yt.position.set(nt,2.53,vt),i.add(Yt);const fe=Tt(.26,.04,.26,Lt);fe.position.set(nt,2.17,vt),i.add(fe),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([C,E])=>{const V=Tt(.024,.34,.024,Lt);V.position.set(nt+C*.1,2.35,vt+E*.1),i.add(V)});const _e=new y(new J(.16,.3,.16),new pe({color:16768174,emissive:16755023,emissiveIntensity:.26,roughness:.55,transparent:!0,opacity:.8}));_e.position.set(nt,2.35,vt),i.add(_e);const de=new y(new qt(.028,8,6),At(Lt));de.position.set(nt,2.62,vt),i.add(de);const A=new Mn(16761478,2.6,6,2);A.position.set(nt,2.3,vt-.18),i.add(A);const ut=mf();ut.repeat.set(1.35,.62);const it=new pe({map:ut,roughness:.95}),ot={"-1":3.5,1:1.45};[-1,1].forEach(C=>{const E=ot[String(C)],V=new y(new J(.5,E,b),it);V.position.set(C*(a-.9),E/2,(o+r)/2),V.castShadow=!0,V.receiveShadow=!0,i.add(V);const q=Tt(.6,.26,b,10125401);q.position.set(C*(a-.9),.13,(o+r)/2),i.add(q);const tt=Tt(.66,.12,b,12757892);tt.position.set(C*(a-.9),E+.06,(o+r)/2),i.add(tt);const wt=e(C*(a-.9),(o+r)/2);t(wt.x,wt.z,.6,b)});const lt=new Jt;lt.position.set(0,0,14.4);const St=3.6,Rt=5,R=.45,S=new Xa(new Ue(St,Rt),{clipBias:.004,textureWidth:384,textureHeight:384,color:4025206});S.rotation.x=-Math.PI/2,S.position.y=.26,lt.add(S);const N=new y(new Ue(St,Rt),new Ve({map:v2(),transparent:!0,opacity:.34,depthWrite:!1}));N.rotation.x=-Math.PI/2,N.position.y=.272,lt.add(N);const rt=N.material.map,pt=()=>{const C=performance.now();rt.offset.x=C*45e-6%1,rt.offset.y=C*28e-6%1,N.material.opacity=.3+Math.sin(C*7e-4)*.08,requestAnimationFrame(pt)};requestAnimationFrame(pt);const ct=new pe({map:g2(),roughness:.85}),Bt=.34;[[R,Bt,Rt+R*2,-2.025,0],[R,Bt,Rt+R*2,St/2+R/2,0],[St,Bt,R,0,Rt/2+R/2],[St,Bt,R,0,-2.725]].forEach(([C,E,V,q,tt])=>{const wt=new y(new J(C,E,V),ct);wt.position.set(q,E/2,tt),wt.castShadow=!0,wt.receiveShadow=!0,lt.add(wt)});const at=new Ve({color:3099216});[[St+.1,.06,0,-2.53],[St+.1,.06,0,Rt/2+.03],[.06,Rt,-1.83,0],[.06,Rt,St/2+.03,0]].forEach(([C,E,V,q])=>{const tt=new y(new J(C,.04,E),at);tt.position.set(V,Bt-.01,q),lt.add(tt)}),i.add(lt);const le=e(0,14.4);t(le.x,le.z,St+R*2,Rt+R*2),[-1,1].forEach(C=>{const E=Tt(1.9,.06,b-.6,13218959);E.position.set(C*3.35,.19,(o+r)/2),i.add(E)}),[[-7.7,16.2],[-7.9,18.9],[7.6,17]].forEach(([C,E])=>{const V=gf(C,E,6.5);i.add(V);const q=e(C,E);t(q.x,q.z,.8,.8)}),[[-4.4,18.6],[4.4,18.6]].forEach(([C,E])=>{const V=new y(new ft(.5,.36,.8,10),At(11036490));V.position.set(C,.4,E),V.castShadow=!0,i.add(V);const q=[4156216,4880962,3498031,5340485];for(let tt=0;tt<9;tt++){const wt=tt/9*Math.PI*2+tt%3*.3,Qt=.28+tt*5%4*.045,te=new y(new qt(Qt,8,6),At(q[tt%4]));te.position.set(C+Math.cos(wt)*.22,1.05+tt*3%5*.055,E+Math.sin(wt)*.22),te.scale.set(1,.72,1),te.rotation.set(.4*Math.sin(wt),wt,.3*Math.cos(wt)),te.castShadow=!0,i.add(te)}});const yt=At(11036490),dt=At(5208644);At(11023710);const st=(C,E,V=1)=>{const q=new Jt;q.position.set(C,0,E);const tt=new y(new ft(.42*V,.3*V,.72*V,12),yt);tt.position.y=.36*V,tt.castShadow=!0,q.add(tt);const wt=[4156216,4880962,3498031];for(let te=0;te<11;te++){const zt=new y(new qt(.22*V,8,6),At(wt[te%3])),ue=te/11*Math.PI*2+te%4*.2,$e=(.78+te*7%6/10*.5)*V;zt.position.set(Math.cos(ue)*(.16+te*3%5/40)*V,$e,Math.sin(ue)*(.16+te*5%5/40)*V),zt.scale.set(1,.55,.8),zt.rotation.set(.5*Math.sin(ue),-ue,.4*Math.cos(ue)),zt.castShadow=!0,q.add(zt)}for(let te=0;te<3;te++){const zt=new y(new qt(.2*V,8,6),dt),ue=te/3*Math.PI*2+.6;zt.position.set(Math.cos(ue)*.13*V,(1.05+te%2*.14)*V,Math.sin(ue)*.13*V),zt.scale.set(1,.75,1),q.add(zt)}i.add(q);const Qt=e(C,E);t(Qt.x,Qt.z,.9*V,.9*V)};[[-6.4,18.3,1],[-6.7,15.6,.85],[-6.4,12.9,1.1],[6.2,18.2,.9],[6.5,12.4,1]].forEach(([C,E,V])=>st(C,E,V));const xt=13877408,mt=9071172;[[3.4,15.2],[3.4,13.3]].forEach(([C,E])=>{const V=new Jt;V.position.set(C,0,E),V.rotation.y=-.06;const q=Tt(.76,.09,2,mt);q.position.y=.34,V.add(q);const tt=Tt(.66,.1,1.3,xt,{roughness:.95});tt.position.set(0,.44,.32),V.add(tt);const wt=Tt(.66,.1,.82,xt,{roughness:.95});wt.position.set(0,.66,-.66),wt.rotation.x=.62,V.add(wt),[-1,1].forEach(Qt=>{const te=Tt(.06,.06,2,mt);te.position.set(Qt*.36,.44,0),V.add(te)}),[[-.3,.86],[.3,.86],[-.3,-.86],[.3,-.86]].forEach(([Qt,te])=>{const zt=Tt(.07,.34,.07,mt);zt.position.set(Qt,.17,te),V.add(zt)}),i.add(V)});const Wt=8,Dt=15,re=r-Dt,k={uA:.4362,uB:1,vA:.5166,vB:1},et=Wt*2*(k.vB-k.vA)*1024/((k.uB-k.uA)*1536),gt={x0:-5.23,x1:-3.47,top:2.9},K=new Vs().load("/emy-world-3d/art/villa_courtyard.webp");K.colorSpace=Se,K.wrapS=K.wrapT=vn,((C,E,V,q,tt,wt,Qt,te,zt,ue,$e,qe,an)=>{const ri=En=>Qt+(En-E)/(V-E)*(te-Qt),gc=En=>zt+En/q*(ue-zt),Zo=(En,ai,Es,Lr,Dr,Jo,ou,t0,e0,n0)=>{const ru=new Ue(ai-En,Lr-Es);let jo;if(n0)jo=new y(ru,T),jo.rotation.y=Math.PI;else{const to=C.clone();to.needsUpdate=!0,to.wrapS=to.wrapT=vn,to.repeat.set(Jo-Dr,t0-ou),to.offset.set(Dr,ou),jo=new y(ru,new Ve({map:to,toneMapped:!1}))}jo.position.set((En+ai)/2,(Es+Lr)/2,e0),i.add(jo)};[!1,!0].forEach(En=>{const ai=En?tt-wt:tt;Zo(E,$e,0,q,Qt,ri($e),zt,ue,ai,En),Zo(qe,V,0,q,ri(qe),te,zt,ue,ai,En),Zo($e,qe,an,q,ri($e),ri(qe),gc(an),ue,ai,En)});const su=(En,ai,Es,Lr,Dr)=>{const Jo=new y(new Ue(En,ai),T);Jo.rotation.y=Dr,Jo.position.set(Es,Lr,tt-wt/2),i.add(Jo)};su(wt,an,$e,an/2,Math.PI/2),su(wt,an,qe,an/2,-Math.PI/2);const _c=new y(new Ue(qe-$e,wt),T);_c.rotation.x=Math.PI/2,_c.position.set(($e+qe)/2,an,tt-wt/2),i.add(_c),[[E,$e],[qe,V]].forEach(([En,ai])=>{const Es=e((En+ai)/2,tt-wt/2);t(Es.x,Es.z,ai-En,wt+.2)})})(K,-Wt,Wt,et,r,.4,k.uA,k.uB,k.vA,k.vB,gt.x0,gt.x1,gt.top);const Gt=Dt+7,se=Tt(Wt*2,.35,Gt,10125148);se.position.set(0,et+.15,(r+re)/2-.35-3.5),i.add(se);const Kt=Tt(Wt*2+.1,.4,Gt+.1,15259828);Kt.position.set(0,et-.25,(r+re)/2-.4-3.5),i.add(Kt);const he=Tt(Wt*2-.4,.2,1.8,14205856);he.position.set(0,.1,r+.9),he.receiveShadow=!0,i.add(he),[-1,1].forEach(C=>{const E=Tt(.14,gt.top,.56,12559484);E.position.set(C<0?gt.x0+.07:gt.x1-.07,gt.top/2,r-.2),i.add(E)});const je=Tt(gt.x1-gt.x0,.16,.56,12559484);je.position.set((gt.x0+gt.x1)/2,gt.top-.08,r-.2),i.add(je);const Te=gt.x1-gt.x0-.14,Ge=gt.top-.26,We=.07,Vn=6965803,qn=9069112,Yn={roughness:.32,metalness:.72},ve=new Jt;ve.position.set(gt.x0+.07,.02,r-.12),ve.rotation.y=-1.02;const hn=Tt(Te,Ge,We,Vn,{roughness:.74});hn.position.set(-Te/2,Ge/2,0),ve.add(hn),[[Te*.6,Ge*.3,-Te/2,Ge*.3],[Te*.6,Ge*.4,-Te/2,Ge*.72]].forEach(([C,E,V,q])=>{[-1,1].forEach(tt=>{const wt=Tt(C,E,.022,qn,{roughness:.8});wt.position.set(V,q,tt*(We/2+.004)),ve.add(wt)})}),[-1,1].forEach(C=>{const E=C*(We/2+.008),V=10516549;[-1,1].forEach(q=>{const tt=Tt(.075,Ge,.016,V);tt.position.set(q<0?-.037:-1.5830000000000002,Ge/2,E),ve.add(tt)}),[.06,Ge*.52,Ge-.05].forEach(q=>{const tt=Tt(Te,.07,.016,V);tt.position.set(-Te/2,q,E),ve.add(tt)})});const tn=Tt(.014,Ge-.06,We+.02,11569746);tn.position.set(-Te,Ge/2,0),ve.add(tn),[-1,1].forEach(C=>{const E=Tt(.1,.24,.014,11569982,Yn);E.position.set(-1.4700000000000002,1.04,C*(We/2+.018)),ve.add(E);const V=Tt(.13,.032,.032,11569982,Yn);V.position.set(-1.4100000000000001,1.04,C*(We/2+.048)),ve.add(V)}),i.add(ve);const xn=(gt.x0+gt.x1)/2,be=new Mn(16770236,42,24,2);be.position.set(xn,4.2,r+6),i.add(be);const Ae=new Mn(16767398,12,18,2);Ae.position.set(xn,1.9,r+3.2),i.add(Ae);const Pe=new Mn(16765602,3,9,2);Pe.position.set(xn,2.6,r-2.2),i.add(Pe);const Pt=Wt,M=re,H=r,X=3.9,$=.35;if(n){const C=e(-Pt,M),E=e(Pt,H);n(Math.min(C.x,E.x),Math.max(C.x,E.x),Math.min(C.z,E.z),Math.max(C.z,E.z),3.9)}const W=(()=>{const C=document.createElement("canvas");C.width=C.height=512;const E=C.getContext("2d"),V=7,q=512/V;for(let wt=0;wt<V;wt++){const Qt=.88+Math.random()*.24;E.fillStyle=`rgb(${Math.round(150*Qt)},${Math.round(104*Qt)},${Math.round(66*Qt)})`,E.fillRect(0,wt*q,512,q);for(let te=0;te<26;te++){E.strokeStyle=`rgba(88,58,34,${.04+Math.random()*.07})`,E.lineWidth=1;const zt=wt*q+Math.random()*q;E.beginPath(),E.moveTo(0,zt);for(let ue=0;ue<=512;ue+=32)E.lineTo(ue,zt+Math.sin(ue*.014+wt*2)*1.6);E.stroke()}E.fillStyle="rgba(58,36,20,0.5)",E.fillRect(wt*.29%1*512,wt*q,2,q),E.fillStyle="rgba(52,32,18,0.45)",E.fillRect(0,wt*q,512,2)}const tt=new on(C);return tt.colorSpace=Se,tt.wrapS=tt.wrapT=Ke,tt.repeat.set(Pt*2/1.4,(H-M)/3),tt})(),Et=new y(new J(Pt*2,.2,H-M),new pe({map:W,roughness:.72}));Et.position.set(0,.1,(H+M)/2-.3),Et.receiveShadow=!0,i.add(Et);const Ut=(()=>{const C=document.createElement("canvas");C.width=C.height=256;const E=C.getContext("2d"),V=E.createRadialGradient(128,128,10,128,128,176);V.addColorStop(0,"#efe0c2"),V.addColorStop(.55,"#d9c6a4"),V.addColorStop(1,"#b39a78"),E.fillStyle=V,E.fillRect(0,0,256,256);const q=new on(C);return q.colorSpace=Se,q})(),Ht=new y(new J(Pt*2+.4,.24,H-M-.9),new pe({map:Ut,roughness:.95,emissive:14272164,emissiveIntensity:.34}));Ht.position.set(0,X,(H+M)/2-.45),i.add(Ht);const Vt=H-M,jt=(H+M)/2,ee=mf().clone();ee.needsUpdate=!0,ee.wrapS=ee.wrapT=Ke,ee.repeat.set(1.1,.9);const Xt=new pe({map:ee,bumpMap:ee,bumpScale:.045,color:16777215,roughness:.95});[-1,1].forEach(C=>{const E=new y(new J($,et,Vt),Xt);E.position.set(C*Pt,et/2,jt),E.receiveShadow=!0,i.add(E);const V=e(C*Pt,jt);t(V.x,V.z,$+.1,Vt)});const Me=5.7,Ee=1.4,Ne=2.3,In=Me-Ee/2,Ie=Me+Ee/2;for(const[C,E]of[[-Pt,In],[Ie,Pt]]){const V=E-C,q=new y(new J(V,et,$),Xt);q.position.set((C+E)/2,et/2,M),q.receiveShadow=!0,i.add(q);const tt=e((C+E)/2,M);t(tt.x,tt.z,V,$+.1)}const Zt=new y(new J(Ee,et-Ne,$),Xt);Zt.position.set(Me,(et+Ne)/2,M),Zt.receiveShadow=!0,i.add(Zt);const rn=At(13349261,{roughness:.95});[-1,1].forEach(C=>{const E=new y(new J(.05,Ne,$+.04),rn);E.position.set(Me+C*(Ee/2-.025),Ne/2,M),i.add(E)});const Re=new y(new J(Ee,.05,$+.04),rn);Re.position.set(Me,Ne-.025,M),i.add(Re);const Gn=At(7031342,{roughness:.7});[-1,1].forEach(C=>{const E=new y(new J(.09,Ne+.09,.06),Gn);E.position.set(Me+C*(Ee/2+.045),(Ne+.09)/2,M+$/2+.03),i.add(E)});const Ri=new y(new J(Ee+.18,.09,.06),Gn);Ri.position.set(Me,Ne+.045,M+$/2+.03),i.add(Ri);const bn=new y(new J(Ee+.1,.03,$+.16),At(9069112,{roughness:.6}));bn.position.set(Me,.215,M),i.add(bn);const Wn=2.6,Fe=1.7,yn=1.9,Vo=new pe({color:13624554,transparent:!0,opacity:.35,roughness:.1,metalness:.2}),Ln=new y(new J(.06,Fe,Wn),Vo);Ln.position.set(-Pt+.235,yn,1.2),i.add(Ln),[-1,1].forEach(C=>{const E=Tt(.1,Fe,.1,12559484);E.position.set(-Pt+.26,yn,1.2+C*Wn/2),i.add(E)});const qs=Tt(.28,.09,Wn+.3,15919314);qs.position.set(-Pt+.16,yn-Fe/2-.05,1.2),i.add(qs);const $a=(()=>{const C=document.createElement("canvas");C.width=512,C.height=336;const E=C.getContext("2d"),V=E.createLinearGradient(0,0,0,150);V.addColorStop(0,"#efb768"),V.addColorStop(.55,"#f6cf95"),V.addColorStop(1,"#f3d6a6"),E.fillStyle=V,E.fillRect(0,0,512,150),E.fillStyle="#c8a678",E.fillRect(0,132,512,34),E.fillStyle="#a98a60",E.fillRect(0,162,512,6);for(let zt=0;zt<30;zt++){const ue=zt*43%540-14,$e=120+zt*31%18;E.fillStyle="rgba(112,142,92,0.75)",E.beginPath(),E.ellipse(ue,$e,30+zt%3*10,14+zt%4*4,0,0,Math.PI*2),E.fill()}for(let zt=0;zt<22;zt++){const ue=zt*61%560-24,$e=150+zt*47%22;E.fillStyle=zt%2?"rgba(64,104,58,0.9)":"rgba(78,118,66,0.9)",E.beginPath(),E.ellipse(ue,$e,34+zt%4*9,17+zt%3*5,0,0,Math.PI*2),E.fill()}E.strokeStyle="rgba(226,214,150,0.45)",E.lineWidth=3,E.beginPath(),E.moveTo(0,152);for(let zt=0;zt<=512;zt+=32)E.lineTo(zt,150+Math.sin(zt*.05)*5);E.stroke(),E.fillStyle="#d9c9a6",E.fillRect(0,176,512,10);const q=E.createLinearGradient(0,186,0,336);q.addColorStop(0,"#7fb0a8"),q.addColorStop(.5,"#5e9490"),q.addColorStop(1,"#3d6f74"),E.fillStyle=q,E.fillRect(0,186,512,150);const tt=E.createLinearGradient(0,186,0,280);tt.addColorStop(0,"rgba(247,214,164,0.45)"),tt.addColorStop(1,"rgba(247,214,164,0)"),E.fillStyle=tt,E.fillRect(0,186,512,94);for(let zt=0;zt<9;zt++){const ue=196+zt*15,$e=.3-zt*.022;for(let qe=0;qe<7;qe++){const an=26+zt*6,ri=(qe*79+zt*37)%512-20;E.fillStyle=`rgba(250,240,220,${$e})`,E.fillRect(ri,ue+qe*13%7,an,2+zt*.4)}}const wt=E.createLinearGradient(0,0,512,0);wt.addColorStop(0,"rgba(40,26,14,0.34)"),wt.addColorStop(.14,"rgba(40,26,14,0)"),wt.addColorStop(.86,"rgba(40,26,14,0)"),wt.addColorStop(1,"rgba(40,26,14,0.34)"),E.fillStyle=wt,E.fillRect(0,0,512,336);const Qt=E.createLinearGradient(0,0,0,336);Qt.addColorStop(0,"rgba(40,26,14,0.30)"),Qt.addColorStop(.18,"rgba(40,26,14,0)"),Qt.addColorStop(.84,"rgba(40,26,14,0)"),Qt.addColorStop(1,"rgba(40,26,14,0.28)"),E.fillStyle=Qt,E.fillRect(0,0,512,336);const te=new on(C);return te.colorSpace=Se,te})(),Ys=new y(new Ue(Wn,Fe),new Ve({map:$a}));Ys.rotation.y=Math.PI/2,Ys.position.set(-Pt+.215,yn,1.2),i.add(Ys),[[0,Fe/2+.05,Wn+.3,.1],[0,-Fe/2-.05,Wn+.3,.1]].forEach(([C,E,V,q])=>{const tt=Tt(.12,q,V,12559484);tt.position.set(-Pt+.25,yn+C,1.2+E),i.add(tt)}),[-1,1].forEach(C=>{const E=Tt(.12,Fe+.2,.1,12559484);E.position.set(-Pt+.25,yn,1.2+C*(Wn/2+.05)),i.add(E)});const Cd=Tt(.08,.07,Wn,12559484);Cd.position.set(-Pt+.265,yn+Fe/2-.22,1.2),i.add(Cd);const Pd=new y(new J(.05,.04,.12),At(12163672,{metalness:.25,roughness:.55}));Pd.position.set(-Pt+.25,yn-.1,1.2),i.add(Pd);const kp=(()=>{const V=document.createElement("canvas");V.width=768,V.height=512;const q=V.getContext("2d"),tt=q.createLinearGradient(0,0,0,512*.72);tt.addColorStop(0,"#8c5f74"),tt.addColorStop(.42,"#e08a4e"),tt.addColorStop(.72,"#f6c884"),tt.addColorStop(1,"#f3d9a8"),q.fillStyle=tt,q.fillRect(0,0,768,512*.72);const wt=q.createRadialGradient(768*.68,512*.6,4,768*.68,512*.6,512*.4);wt.addColorStop(0,"rgba(255,244,208,0.95)"),wt.addColorStop(.25,"rgba(255,206,130,0.55)"),wt.addColorStop(1,"rgba(255,190,120,0)"),q.fillStyle=wt,q.fillRect(0,0,768,512),q.fillStyle="rgba(126,86,84,0.55)",q.beginPath(),q.moveTo(0,512*.7);for(let zt=0;zt<=768;zt+=24)q.lineTo(zt,512*.7-Math.sin(zt*.006)*26-Math.sin(zt*.017)*12);q.lineTo(768,512),q.lineTo(0,512),q.closePath(),q.fill(),q.fillStyle="#6f5a44",q.fillRect(0,512*.78,768,512*.22);const Qt=q.createLinearGradient(0,512*.78,0,512);Qt.addColorStop(0,"rgba(240,196,132,0.85)"),Qt.addColorStop(1,"rgba(150,120,96,0.6)"),q.fillStyle=Qt,q.fillRect(0,512*.79,768,512*.1),[[.24,1],[.34,.78]].forEach(([zt,ue])=>{const $e=768*zt,qe=512*.79;q.strokeStyle="#4a3524",q.lineWidth=5*ue,q.beginPath(),q.moveTo($e,qe),q.quadraticCurveTo($e+8*ue,qe-90*ue,$e+2*ue,qe-170*ue),q.stroke();for(let an=0;an<7;an++){const ri=-Math.PI*.9+an/6*Math.PI*1.8,gc=$e+2*ue+Math.cos(ri)*70*ue,Zo=qe-170*ue+Math.sin(ri)*46*ue+26*ue;q.strokeStyle="#3f5b3a",q.lineWidth=3*ue,q.beginPath(),q.moveTo($e+2*ue,qe-170*ue),q.quadraticCurveTo($e+Math.cos(ri)*40*ue,qe-180*ue+Math.sin(ri)*24*ue,gc,Zo),q.stroke()}});const te=new on(V);return te.colorSpace=Se,te})(),$s=2.9,Go=$s*512/768,Id=new y(new Ue($s,Go),new pe({map:kp,roughness:.9,metalness:0}));Id.position.set(0,2.15,M+.2),i.add(Id);const Hp=At(7031342);[[0,Go/2+.07,$s+.3,.14],[0,-Go/2-.07,$s+.3,.14],[$s/2+.07,0,.14,Go+.28],[-$s/2-.07,0,.14,Go+.28]].forEach(([C,E,V,q])=>{const tt=new y(new J(V,q,.1),Hp);tt.position.set(C,2.15+E,M+.22),i.add(tt)});const ys=new Jt;ys.position.set(0,0,M+.55);const Ld=Tt(2.6,.82,.62,7031342);Ld.position.y=.55,ys.add(Ld);const Dd=Tt(2.72,.07,.68,8215096);Dd.position.y=.99,ys.add(Dd),[-1,1].forEach(C=>{const E=new y(new qt(.045,8,6),At(12163672,{metalness:.25,roughness:.55}));E.position.set(C*.32,.6,.33),ys.add(E)}),[[-.9,9071178,.34],[-.5,3103338,.3],[.7,9058890,.28]].forEach(([C,E,V])=>{const q=Tt(.1,V,.22,E);q.position.set(C,1.06+V/2,0),ys.add(q)});const Ud=new y(new ft(.13,.09,.34,10),At(10465448,{roughness:.5}));Ud.position.set(.25,1.2,0),ys.add(Ud),i.add(ys);const Nd=e(0,M+.55);t(Nd.x,Nd.z,2.7,.7);const $n=new Jt;$n.position.set(.4,0,-4.6);const Ka=13208212,Fd=Tt(3.4,.5,1.1,Ka);Fd.position.y=.45,$n.add(Fd);const Od=Tt(3.4,1.05,.3,Ka);Od.position.set(0,1.02,-.4),$n.add(Od),[-.82,.82].forEach(C=>{const E=Tt(1.5,.72,.2,14262438);E.position.set(C,1.02,-.24),E.rotation.x=-.06,$n.add(E)}),[[-1.05,3103338],[1.05,14203e3]].forEach(([C,E])=>{const V=Tt(.44,.44,.16,E);V.position.set(C,.86,-.1),V.rotation.z=.12*Math.sign(C),$n.add(V)}),At(12090243),[-.82,.82].forEach(C=>{const E=Tt(1.52,.16,1,14262438);E.position.set(C,.76,.02),$n.add(E),[[0,.505],[0,-.505]].forEach(([,V])=>{const q=Tt(1.52,.018,.018,12090243);q.position.set(C,.845,.02+V),$n.add(q)}),[-.76,.76].forEach(V=>{const q=Tt(.018,.018,1,12090243);q.position.set(C+V,.845,.02),$n.add(q)})}),[-1,1].forEach(C=>{const E=Tt(.32,.74,1.1,Ka);E.position.set(C*1.65,.7,0);const V=Tt(.38,.1,1.16,14262438);V.position.set(C*1.65,1.06,0),$n.add(V),$n.add(E);const q=Tt(.7,.18,.8,15255236);q.position.set(C*.75,.78,.05),$n.add(q)}),[[-1.5,-.42],[1.5,-.42],[-1.5,.42],[1.5,.42]].forEach(([C,E])=>{const V=Tt(.12,.2,.12,5914406);V.position.set(C,.1,E),$n.add(V)}),i.add($n);const Vp=(()=>{const C=document.createElement("canvas");C.width=384,C.height=256;const E=C.getContext("2d");E.fillStyle="#8a3a3a",E.fillRect(0,0,384,256),E.fillStyle="#2f5a6a",E.fillRect(0,0,384,26),E.fillRect(0,230,384,26),E.fillStyle="#d8b878",E.fillRect(0,26,384,5),E.fillRect(0,225,384,5);for(let q=0;q<5;q++){const tt=44+q*74;E.beginPath(),E.moveTo(tt,128),E.lineTo(tt+26,92),E.lineTo(tt+52,128),E.lineTo(tt+26,164),E.closePath(),E.fill(),E.fillStyle="#8a3a3a",E.beginPath(),E.moveTo(tt+13,128),E.lineTo(tt+26,110),E.lineTo(tt+39,128),E.lineTo(tt+26,146),E.closePath(),E.fill(),E.fillStyle="#d8b878"}for(let q=0;q<2600;q++)E.fillStyle=`rgba(40,20,16,${.03+Math.random()*.05})`,E.fillRect(Math.random()*384,Math.random()*256,2,1);const V=new on(C);return V.colorSpace=Se,V})(),Bd=new y(new J(5.4,.05,3.6),new pe({map:Vp,roughness:.95}));Bd.position.set(0,.245,-2.4),i.add(Bd);const zd=new y(new J(5.52,.03,3.72),At(7286575));zd.position.set(0,.225,-2.4),i.add(zd);const Cr=At(15524038);[[0,Pt-.19,Pt*2,.06],[0,-Pt+.19,Pt*2,.06]].forEach(([C,E,V,q])=>{const tt=new y(new J(V,.14,q),Cr);tt.position.set(C,.24,E),i.add(tt)}),[-1,1].forEach(C=>{const E=new y(new J(.06,.14,H-M-.4),Cr);E.position.set(C*(Pt-.19),.24,jt),i.add(E)});const Gp=At(14272932);[-1,1].forEach(C=>{const E=new y(new J(.14,2.5,.6),Gp);E.position.set(-Pt+.32,1.55,1.2+C*(Wn/2+.28)),i.add(E)});const Za=new y(new ft(.035,.035,Wn+1.5,8),At(7031342));Za.rotation.x=Math.PI/2,Za.position.set(-Pt+.32,2.88,1.2),i.add(Za);const Ks=new Jt;Ks.position.set(0,0,-2.2);const kd=Tt(1.8,.08,.95,8017462);kd.position.y=.44,Ks.add(kd),[[-.78,.36],[.78,.36],[-.78,-.36],[.78,-.36]].forEach(([C,E])=>{const V=Tt(.08,.42,.08,5914406);V.position.set(C,.21,E),Ks.add(V)});const Ja=Tt(.42,.05,.3,3829642);Ja.position.set(-.35,.5,.05),Ja.rotation.y=.2,Ks.add(Ja);const Hd=new y(new ft(.17,.1,.09,12),At(13214812,{metalness:.6,roughness:.4}));Hd.position.set(.4,.51,-.05),Ks.add(Hd),i.add(Ks);const Vd=gf(-Pt+.9,-M-.9+0,2.1);Vd.position.set(-Pt+.95,.2,-M-.9),i.add(Vd);const Gd=new y(new ft(.42,.32,.62,12),At(11036490));Gd.position.set(-Pt+.95,.51,-M-.9),i.add(Gd);const Wo=new Jt;Wo.position.set(Pt-.55,0,-3.2),[-1.4,0,1.4].forEach(C=>{const E=Tt(.35,2,.08,7031342);E.position.set(0,1,C),Wo.add(E)}),[.6,1.2,1.8].forEach(C=>{const E=Tt(.42,.07,3,8018488);E.position.set(0,C,0),Wo.add(E)}),[3829642,9058890,14203e3,4880962].forEach((C,E)=>{const V=Tt(.26,.3,.2,C);V.position.set(0,.78+E%2*.6,-1.2+E*.6),Wo.add(V)}),i.add(Wo);const Wd=e(Pt-.55,-3.2);t(Wd.x,Wd.z,.5,3);const Wp=8017203,Xo=6045478,Xp=(()=>{const C=document.createElement("canvas");C.width=256,C.height=256;const E=C.getContext("2d");E.fillStyle="#8a6238",E.fillRect(0,0,256,256);for(let q=0;q<90;q++){const tt=Math.random()*256;E.strokeStyle=`rgba(70,44,22,${.05+Math.random()*.12})`,E.lineWidth=.6+Math.random()*1.6,E.beginPath(),E.moveTo(0,tt);for(let wt=0;wt<=256;wt+=24)E.lineTo(wt,tt+Math.sin(wt*.03+q)*2.4);E.stroke()}for(let q=0;q<5;q++){const tt=Math.random()*256;E.strokeStyle="rgba(60,36,18,0.18)",E.lineWidth=2,E.beginPath(),E.moveTo(tt,0);for(let wt=0;wt<=256;wt+=24)E.lineTo(tt+Math.sin(wt*.04+q)*3,wt);E.stroke()}const V=new on(C);return V.colorSpace=Se,V.wrapS=V.wrapT=Ke,V})(),qp=new pe({color:16777215,map:Xp,roughness:.62}),Dn=new Jt;Dn.position.set(-Pt+1.1,0,1.2);const Pr=new y(new J(1.18,.055,1.9),qp);Pr.position.y=.76,Pr.castShadow=!0,Pr.receiveShadow=!0,Dn.add(Pr);const Xd=new y(new J(1.24,.03,1.96),At(Xo,{roughness:.7}));Xd.position.y=.727,Dn.add(Xd);const qd=Tt(.05,.11,1.86,Xo);qd.position.set(.575,.665,0),Dn.add(qd),[-1,1].forEach(C=>{const E=Tt(1.14,.11,.05,Xo);E.position.set(0,.665,C*.905),Dn.add(E)});const Yd=Tt(.04,.15,.62,Wp);Yd.position.set(.6,.66,.34),Dn.add(Yd);const $d=new y(new qt(.016,12,10),At(11569982,{metalness:.72,roughness:.3}));$d.position.set(.635,.66,.34),Dn.add($d),[[-.5,.84],[.5,.84],[-.5,-.84],[.5,-.84]].forEach(([C,E])=>{const V=Tt(.065,.7,.065,Xo);V.position.set(C,.35,E),Dn.add(V);const q=Tt(.085,.05,.085,Xo);q.position.set(C,.025,E),Dn.add(q)});const ja=Tt(.24,.035,.32,9383724);ja.position.set(-.05,.805,-.52),ja.rotation.y=.18,Dn.add(ja);const Qa=Tt(.22,.03,.3,3099243);Qa.position.set(-.03,.838,-.5),Qa.rotation.y=-.12,Dn.add(Qa);const Kd=new y(new ft(.075,.09,.03,16),At(11569982,{metalness:.7,roughness:.35}));Kd.position.set(-.28,.8,.55),Dn.add(Kd);const Zd=new y(new ft(.012,.014,.34,10),At(11569982,{metalness:.7,roughness:.35}));Zd.position.set(-.28,.98,.55),Dn.add(Zd);const tc=new y(new Xn(.15,.16,18,1,!0),At(3104082,{roughness:.8,side:nn}));tc.position.set(-.28,1.2,.55),tc.rotation.x=Math.PI,Dn.add(tc),i.add(Dn);const Jd=e(-Pt+1.1,1.2);t(Jd.x,Jd.z,1.3,2.1);const ws=new Jt;ws.position.set(-Pt+2.15,0,1.2),ws.rotation.y=-Math.PI/2;const jd=Tt(.44,.05,.42,7031342);jd.position.y=.45,ws.add(jd),[[-.18,.17],[.18,.17],[-.18,-.17],[.18,-.17]].forEach(([C,E])=>{const V=Tt(.045,.45,.045,6045478);V.position.set(C,.225,E),ws.add(V)}),[-1,1].forEach(C=>{const E=Tt(.045,.55,.045,6045478);E.position.set(C*.19,.72,-.185),ws.add(E)}),[.86,1.02].forEach((C,E)=>{const V=Tt(.34,E===0?.09:.07,.03,7031342);V.position.set(0,C,-.185),ws.add(V)}),i.add(ws);const Qd=e(-Pt+2.15,1.2);t(Qd.x,Qd.z,.6,.6);const Ms=new Jt;Ms.position.set(Pt-.66,0,1.9);const th=11043663,eh=Tt(.08,2.2,1.7,7032624);eh.position.set(.21,1.1,0),Ms.add(eh),[-1,1].forEach(C=>{const E=Tt(.5,2.2,.06,th);E.position.set(0,1.1,C*.82),Ms.add(E)}),[.04,2.16].forEach(C=>{const E=Tt(.5,.08,1.7,th);E.position.set(0,C,0),Ms.add(E)});const nh=[9058890,3103338,14203e3,4880962,8017462,3829642];for(let C=0;C<4;C++){const E=.42+C*.52,V=Tt(.46,.05,1.6,9399362);V.position.set(0,E,0),Ms.add(V);let q=-.66,tt=0;for(;q<.6;){const wt=.26+(C*7+tt*3)%5*.03,Qt=.06+(C+tt)%3*.02,te=Tt(.26,wt,Qt,nh[(C*3+tt)%nh.length]);te.position.set(-.07,E+.03+wt/2,q+Qt/2),Ms.add(te),q+=Qt+.02,tt+=1}}i.add(Ms);const ih=e(Pt-.66,1.9);t(ih.x,ih.z,.6,1.8);const Ss=new Jt;Ss.position.set(Pt-.95,.2,3.6);const sh=new y(new ft(.26,.19,.42,14),At(11565650));sh.position.y=.21,Ss.add(sh);const oh=new y(new ft(.28,.27,.06,14),At(10250821));oh.position.y=.42,Ss.add(oh);const rh=new y(new ft(.24,.24,.04,12),At(4863526));rh.position.y=.43,Ss.add(rh);const Yp=[4156218,4880962,3498031],$p=new qt(1,8,6);for(let C=0;C<16;C++){const E=C/16*Math.PI*2+C%3*.2,V=.55+C*7%10/10*.75,q=new y($p,At(Yp[C%3]));q.scale.set(.1,.03,.19),q.position.set(Math.cos(E)*(.1+C*3%7/20),V,Math.sin(E)*(.1+C*5%7/20)),q.rotation.set(.5*Math.sin(E),-E,.35),q.castShadow=!0,Ss.add(q)}const ah=new y(new ft(.035,.05,.9,6),At(5925690));ah.position.y=.85,Ss.add(ah),i.add(Ss);const Yi=new Jt;Yi.position.set(3.5,0,-1.4),Yi.rotation.y=-1.9;const ch=Tt(.95,.42,.9,3103338);ch.position.y=.46,Yi.add(ch);const ec=Tt(.95,.85,.22,3103338);ec.position.set(0,.92,-.36),ec.rotation.x=-.1,Yi.add(ec),[-1,1].forEach(C=>{const E=Tt(.18,.3,.9,3103338);E.position.set(C*.47,.66,0),Yi.add(E)}),[[-.38,-.32],[.38,-.32],[-.38,.32],[.38,.32]].forEach(([C,E])=>{const V=Tt(.09,.26,.09,5914406);V.position.set(C,.13,E),Yi.add(V)});const nc=Tt(.4,.4,.14,14203e3);nc.position.set(.1,.78,-.18),nc.rotation.z=.16,Yi.add(nc),i.add(Yi);const lh=e(3.5,-1.4);t(lh.x,lh.z,1,1);const Zs=new Jt;Zs.position.set(3.6,0,-2.6);const dh=new y(new ft(.38,.38,.06,16),At(8215096));dh.position.y=.56,Zs.add(dh);const hh=new y(new ft(.06,.08,.56,10),At(5914406));hh.position.y=.28,Zs.add(hh);const uh=new y(new ft(.26,.3,.05,12),At(5914406));uh.position.y=.03,Zs.add(uh);const fh=new y(new ft(.07,.06,.11,10),At(15261128));fh.position.set(.12,.65,.05),Zs.add(fh),i.add(Zs);const ph=new y(new ft(.22,.28,.06,12),At(12163672,{metalness:.25,roughness:.55}));ph.position.set(2.9,.24,-4.9),i.add(ph);const mh=new y(new ft(.04,.04,1.5,8),At(12163672,{metalness:.25,roughness:.55}));mh.position.set(2.9,1,-4.9),i.add(mh);const Kp=At(16179900,{side:nn,emissive:16757575,emissiveIntensity:.28,roughness:.95}),gh=new y(new ft(.27,.42,.36,24,1,!0),Kp);gh.position.set(2.9,1.85,-4.9),i.add(gh);const ic=new y(new Rn(.27,.012,6,24),At(12163672,{metalness:.25,roughness:.55}));ic.rotation.x=Math.PI/2,ic.position.set(2.9,2.03,-4.9),i.add(ic);const sc=new y(new Rn(.42,.012,6,28),At(12163672,{metalness:.25,roughness:.55}));sc.rotation.x=Math.PI/2,sc.position.set(2.9,1.67,-4.9),i.add(sc);const _h=new y(new qt(.07,10,8),new pe({color:16774096,emissive:16764810,emissiveIntensity:.85}));_h.position.set(2.9,1.78,-4.9),i.add(_h);const vh=new Mn(16763274,9,9,2);vh.position.set(2.9,1.8,-4.9),i.add(vh);const _i=new Jt,oc=X-.62;_i.position.set(0,oc,-1.6);const Ir=3813416,xh=new y(new ft(.11,.14,.07,12),At(Ir));xh.position.y=X-.16-oc,_i.add(xh);const yh=new y(new ft(.028,.028,.42,8),At(Ir));yh.position.y=X-.36-oc,_i.add(yh);const wh=new y(new ft(.135,.115,.2,16),At(Ir));wh.position.y=0,_i.add(wh);const Mh=new y(new ft(.06,.1,.06,14),At(Ir));Mh.position.y=-.13,_i.add(Mh);for(let C=0;C<4;C++){const E=C/4*Math.PI*2,V=Tt(.24,.022,.05,4864556);V.position.set(Math.cos(E)*.2,-.04,Math.sin(E)*.2),V.rotation.y=-E,_i.add(V);const q=Tt(.86,.024,.2,8017462);q.position.set(Math.cos(E)*.66,-.04,Math.sin(E)*.66),q.rotation.y=-E,q.rotation.z=.08,_i.add(q)}const rc=new y(new qt(.11,14,10),new pe({color:16773842,emissive:16763526,emissiveIntensity:.55,roughness:.5}));rc.position.y=-.2,rc.scale.set(1,.8,1),_i.add(rc),i.add(_i);const ac=new Mn(16768176,19,13,2);ac.position.set(0,X-.5,.5),i.add(ac);const Sh=new y(new ft(.3,.22,.14,12),At(3813416));Sh.position.set(0,X-.55,.5),i.add(Sh);const qo=At(15260866,{roughness:.92});[-1,1].forEach(C=>{const E=new y(new J(.14,.16,H-M-.1),qo);E.position.set(C*(Pt-.07),X-.22,jt),i.add(E)}),[M+.07,H-.07].forEach(C=>{const E=new y(new J(Pt*2-.1,.16,.14),qo);E.position.set(0,X-.22,C),i.add(E)});const bh=new y(new ft(.42,.46,.06,20),qo);bh.position.set(0,X-.145,.5),i.add(bh);const Eh=(C,E,V)=>{const q=document.createElement("canvas");q.width=160,q.height=210;const tt=q.getContext("2d"),wt=tt.createLinearGradient(0,0,0,150);wt.addColorStop(0,C),wt.addColorStop(1,E),tt.fillStyle=wt,tt.fillRect(0,0,160,150),tt.fillStyle="rgba(255,238,200,0.85)",tt.beginPath(),tt.arc(104,96,15,0,Math.PI*2),tt.fill(),tt.fillStyle=V,tt.beginPath(),tt.moveTo(0,150),tt.bezierCurveTo(40,132,92,156,160,138),tt.lineTo(160,210),tt.lineTo(0,210),tt.closePath(),tt.fill(),tt.fillStyle="rgba(60,40,24,0.55)",tt.beginPath(),tt.moveTo(0,168),tt.bezierCurveTo(50,158,100,178,160,164),tt.lineTo(160,210),tt.lineTo(0,210),tt.closePath(),tt.fill(),tt.strokeStyle="rgba(48,32,20,0.8)",tt.lineWidth=3,tt.beginPath(),tt.moveTo(44,168),tt.quadraticCurveTo(40,140,46,122),tt.stroke(),tt.lineWidth=2;for(let te=0;te<6;te++){const zt=-.35-te*.42;tt.beginPath(),tt.moveTo(46,122),tt.quadraticCurveTo(46+Math.cos(zt)*16,122+Math.sin(zt)*16,46+Math.cos(zt)*26,122+Math.sin(zt)*26+7),tt.stroke()}const Qt=new on(q);return Qt.colorSpace=Se,Qt};[[-1.5,1.05,"#e8c489","#f0d6a6","#b98d5c"],[.9,.85,"#d9b98a","#e6cfa4","#a97f52"]].forEach(([C,E,V,q,tt])=>{const wt=.9*E,Qt=1.18*E,te=new y(new J(wt,Qt,.06),At(11569982,{metalness:.45,roughness:.45}));te.position.set(C,2.12,M+.21),i.add(te);const zt=new y(new Ue(wt-.14,Qt-.14),new pe({map:Eh(V,q,tt),roughness:.9}));zt.position.set(C,2.12,M+.245),i.add(zt)});const bs=7,Ci=M-bs,Un=(M+Ci)/2,cc=new y(new J(Pt*2,.2,bs),new pe({map:W,roughness:.72}));cc.position.set(0,.1,Un),cc.receiveShadow=!0,i.add(cc);const Th=new y(new J(Pt*2+.4,.24,bs),new pe({map:Ut,roughness:.95,emissive:14272164,emissiveIntensity:.34}));Th.position.set(0,X,Un),i.add(Th),[-1,1].forEach(C=>{const E=new y(new J($,et,bs),Xt);E.position.set(C*Pt,et/2,Un),E.receiveShadow=!0,i.add(E);const V=e(C*Pt,Un);t(V.x,V.z,$+.1,bs)});const lc=new y(new J(Pt*2,et,$),Xt);lc.position.set(0,et/2,Ci),lc.receiveShadow=!0,i.add(lc);const Ah=e(0,Ci);if(t(Ah.x,Ah.z,Pt*2,$+.1),[[0,M-.19,Pt*2,.06],[0,Ci+.19,Pt*2,.06]].forEach(([C,E,V,q])=>{const tt=new y(new J(V,.14,q),Cr);tt.position.set(C,.07,E),i.add(tt)}),[-1,1].forEach(C=>{const E=new y(new J(.06,.14,bs),Cr);E.position.set(C*(Pt-.19),.07,Un),i.add(E)}),n){const C=e(-Pt,Ci),E=e(Pt,M);n(Math.min(C.x,E.x),Math.max(C.x,E.x),Math.min(C.z,E.z),Math.max(C.z,E.z),3.9)}const Rh=7031342,ti=new Jt;ti.position.set(-4.4,0,Un-.6);const Ch=Tt(2,.34,2.3,Rh);Ch.position.y=.2,ti.add(Ch);const Ph=Tt(2.14,1.05,.12,Rh);Ph.position.set(0,.75,-1.16),ti.add(Ph);const Ih=Tt(1.9,.24,2.16,15919832);Ih.position.y=.48,ti.add(Ih);const Lh=Tt(2.02,.2,1.62,13208163);Lh.position.set(0,.62,.34),ti.add(Lh);const Dh=Tt(2.02,.3,.06,12089941);Dh.position.set(0,.52,1.16),ti.add(Dh);const Uh=Tt(1.98,.1,.34,16249316);Uh.position.set(0,.73,-.5),ti.add(Uh);const Nh=Tt(2.04,.08,.5,3104090);Nh.position.set(0,.73,.86),ti.add(Nh),[-.46,.46].forEach(C=>{const E=Tt(.8,.22,.44,16249316);E.position.set(C,.74,-.92),E.rotation.x=-.3,ti.add(E)});const dc=Tt(.52,.3,.14,11891279);dc.position.set(.02,.79,-.62),dc.rotation.x=-.22,ti.add(dc),[[-.92,-1.05],[.92,-1.05],[-.92,1.05],[.92,1.05]].forEach(([C,E])=>{const V=Tt(.12,.2,.12,4862496);V.position.set(C,.1,E),ti.add(V)}),i.add(ti);const Fh=e(-4.4,Un-.6);t(Fh.x,Fh.z,2.1,2.4);const Zp=8017203;[[-6.05,-11.35],[-2.75,-11.35]].forEach(([C,E])=>{const V=Tt(.48,.52,.42,Zp);V.position.set(C,.26,E),i.add(V);const q=new y(new qt(.025,8,6),At(12163672,{metalness:.3,roughness:.5}));q.position.set(C,.34,E+.22),i.add(q);const tt=new y(new ft(.09,.11,.04,12),At(12163672,{metalness:.3,roughness:.5}));tt.position.set(C,.54,E),i.add(tt);const wt=new y(new ft(.018,.018,.26,8),At(12163672,{metalness:.3,roughness:.5}));wt.position.set(C,.68,E),i.add(wt);const Qt=new y(new ft(.13,.17,.18,16,1,!0),At(16179900,{side:nn,emissive:16757575,emissiveIntensity:.25,roughness:.95}));Qt.position.set(C,.86,E),i.add(Qt);const te=e(C,E);t(te.x,te.z,.5,.45)});const Js=new Jt;Js.position.set(-Pt+.42,0,Un-1.6);const Oh=Tt(.72,2.3,2.2,9069112);Oh.position.y=1.15,Js.add(Oh),[-.54,.54].forEach(C=>{const E=Tt(.06,2.14,1,10252352);E.position.set(.38,1.15,C),Js.add(E);const V=new y(new ft(.016,.016,.16,8),At(12163672,{metalness:.5,roughness:.4}));V.position.set(.44,1.15,C+(C<0?.42:-.42)),Js.add(V)});const Bh=Tt(.8,.06,2.26,8017203);Bh.position.y=2.33,Js.add(Bh),i.add(Js);const zh=e(-Pt+.42,Un-1.6);t(zh.x,zh.z,.8,2.3);const kh=new y(new J(3.4,.03,3),new pe({color:9067082,roughness:.95}));kh.position.set(-4.4,.225,Un-.4),i.add(kh);const Hh=Tt(1.5,.36,.46,7031342);Hh.position.set(-4.4,.34,Un+1.15),i.add(Hh);const Vh=new Mn(16768176,13,11,2);Vh.position.set(-4.4,X-.6,Un-.4),i.add(Vh);const Gh=new y(new ft(.02,.02,.5,6),At(3813416));Gh.position.set(-4.4,X-.3,Un-.4),i.add(Gh);const Wh=new y(new ft(.24,.3,.26,18,1,!0),At(16179900,{side:nn,emissive:16757575,emissiveIntensity:.3,roughness:.95}));Wh.position.set(-4.4,X-.62,Un-.4),i.add(Wh),[-1,1].forEach(C=>{const E=new y(new J(.14,.16,bs-.1),qo);E.position.set(C*(Pt-.07),X-.22,Un),i.add(E)}),[Ci+.07,M-.07].forEach(C=>{const E=new y(new J(Pt*2-.1,.16,.14),qo);E.position.set(0,X-.22,C),i.add(E)}),[[-6.3,.95,"#e6cfa4","#f2dcb6","#b98d5c"],[-2.5,.8,"#dfc39a","#efd9b0","#a97f52"]].forEach(([C,E,V,q,tt])=>{const wt=.9*E,Qt=1.18*E,te=new y(new J(wt,Qt,.06),At(11569982,{metalness:.45,roughness:.45}));te.position.set(C,2.05,Ci+.21),i.add(te);const zt=new y(new Ue(wt-.14,Qt-.14),new pe({map:Eh(V,q,tt),roughness:.9}));zt.position.set(C,2.05,Ci+.245),i.add(zt)});const js=.6,Qs=Pt,Xh=Ci,qh=M,vi=(js+Qs)/2,Xe=(Xh+qh)/2,Yo=Xe-.2,$o=1.15;{const C=Yo-$o/2,E=Yo+$o/2;for(const[wt,Qt]of[[Xh,C],[E,qh]]){const te=Qt-wt,zt=new y(new J($,et,te),Xt);zt.position.set(js,et/2,(wt+Qt)/2),zt.receiveShadow=!0,i.add(zt);const ue=e(js,(wt+Qt)/2);t(ue.x,ue.z,$+.1,te)}const V=new y(new J($,et-2.3,$o),Xt);V.position.set(js,(et+2.3)/2,Yo),V.receiveShadow=!0,i.add(V);const q=At(13349261,{roughness:.95});[-1,1].forEach(wt=>{const Qt=new y(new J($+.04,2.3,.05),q);Qt.position.set(js,1.15,Yo+wt*($o/2-.025)),i.add(Qt)});const tt=new y(new J($+.04,.05,$o),q);tt.position.set(js,2.275,Yo),i.add(tt)}const Yh=At(8215100,{roughness:.7}),Jp=At(14275268,{roughness:.5}),jp=At(15393750,{roughness:.45}),Kn=Qs-.35,hc=new y(new J(.6,.82,4.4),Yh);hc.position.set(Kn,.41,Xe-.3),hc.castShadow=!0,i.add(hc);const uc=new y(new J(.66,.06,4.5),Jp);uc.position.set(Kn,.85,Xe-.3),uc.receiveShadow=!0,i.add(uc);const $h=new y(new J(.04,.55,4.4),jp);$h.position.set(Qs-.08,1.16,Xe-.3),i.add($h);{const C=e(Kn,Xe-.3);t(C.x,C.z,.7,4.5)}for(let C=0;C<5;C++){const E=Xe-2.4+C*.9,V=new y(new J(.03,.72,.8),At(9069892,{roughness:.6}));V.position.set(Kn-.31,.43,E),i.add(V);const q=new y(new J(.03,.03,.12),At(4011568,{metalness:.5,roughness:.4}));q.position.set(Kn-.34,.62,E+.3),i.add(q)}const Kh=new y(new J(.42,.04,.5),At(12172994,{metalness:.6,roughness:.35}));Kh.position.set(Kn,.83,Xe-1.5),i.add(Kh);const Zh=new y(new ft(.018,.018,.26,8),At(13225682,{metalness:.7,roughness:.3}));Zh.position.set(Qs-.2,.98,Xe-1.5),i.add(Zh);const Jh=new y(new J(.55,.04,.55),At(3025962,{roughness:.4}));Jh.position.set(Kn,.88,Xe+.7),i.add(Jh);for(const[C,E]of[[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]]){const V=new y(new ft(.075,.075,.015,12),At(1776153,{roughness:.5}));V.position.set(Kn+C,.905,Xe+.7+E),i.add(V)}const jh=new y(new J(.5,.16,.62),At(13159632,{metalness:.5,roughness:.4}));jh.position.set(Kn,1.9,Xe+.7),i.add(jh);const Qh=new y(new J(.24,.55,.24),At(13159632,{metalness:.5,roughness:.4}));Qh.position.set(Kn,2.25,Xe+.7),i.add(Qh);const fc=new y(new J(.34,.72,1.9),Yh);fc.position.set(Qs-.2,1.85,Xe-1.9),fc.castShadow=!0,i.add(fc);for(let C=0;C<2;C++){const E=new y(new J(.03,.62,.9),At(9069892,{roughness:.6}));E.position.set(Qs-.38,1.85,Xe-2.35+C*.92),i.add(E)}const pc=new y(new J(.72,1.75,.72),At(14673126,{roughness:.35,metalness:.25}));pc.position.set(Kn,.88,Xe+1.95),pc.castShadow=!0,i.add(pc);const tu=new y(new J(.74,.02,.74),At(11120820,{metalness:.4,roughness:.4}));tu.position.set(Kn,1.12,Xe+1.95),i.add(tu);{const C=e(Kn,Xe+1.95);t(C.x,C.z,.8,.8)}const mc=new y(new J(1.05,.06,.85),At(9135168,{roughness:.55}));mc.position.set(vi-.5,.74,Xe-.2),mc.castShadow=!0,i.add(mc);for(const[C,E]of[[-.42,-.3],[.42,-.3],[-.42,.3],[.42,.3]]){const V=new y(new J(.06,.72,.06),At(7294771,{roughness:.6}));V.position.set(vi-.5+C,.36,Xe-.2+E),i.add(V)}{const C=e(vi-.5,Xe-.2);t(C.x,C.z,1.1,.9)}[-1,1].forEach(C=>{const E=new y(new J(.42,.05,.42),At(10122576,{roughness:.6}));E.position.set(vi-.5,.45,Xe-.2+C*.72),i.add(E);const V=new y(new J(.42,.45,.05),At(10122576,{roughness:.6}));V.position.set(vi-.5,.68,Xe-.2+C*.93),i.add(V),[-1,1].forEach(q=>{const tt=new y(new J(.04,.44,.04),At(7294771,{roughness:.6}));tt.position.set(vi-.5+q*.18,.22,Xe-.2+C*.72),i.add(tt)})}),[-.55,.35].forEach(C=>{const E=new y(new ft(.008,.008,.5,6),At(2827808));E.position.set(vi-.5+C,X-.35,Xe-.2),i.add(E);const V=new y(new Xn(.14,.16,12,1,!0),At(12083514,{roughness:.6,side:nn}));V.position.set(vi-.5+C,X-.62,Xe-.2),i.add(V);const q=new y(new qt(.045,10,8),new pe({color:16774102,emissive:16767392,emissiveIntensity:1.6}));q.position.set(vi-.5+C,X-.68,Xe-.2),i.add(q)});const eu=new Mn(16768176,10,8,2);eu.position.set(vi-.3,X-.75,Xe-.2),i.add(eu),i.updateMatrixWorld(!0);const Qp=new He().copy(i.matrixWorld).invert(),Ko=new Map,nu=[];i.traverse(C=>{if(!C.isMesh||!C.geometry||C.userData.keepMesh)return;const E=C.material;if(!E||Array.isArray(E)||E.map||E.transparent||E.uniforms||!C.geometry.getAttribute("uv")||!C.geometry.getAttribute("normal"))return;Ko.has(E.uuid)||Ko.set(E.uuid,{mat:E,geos:[],meshes:[]});const V=C.geometry.clone();V.applyMatrix4(new He().multiplyMatrices(Qp,C.matrixWorld)),Ko.get(E.uuid).geos.push(V),Ko.get(E.uuid).meshes.push(C)});let iu=0;return Ko.forEach(({mat:C,geos:E,meshes:V})=>{if(E.length<2){E.forEach(wt=>wt.dispose());return}const q=Da(E,!1);if(E.forEach(wt=>wt.dispose()),!q)return;const tt=new y(q,C);tt.castShadow=!0,tt.receiveShadow=!0,i.add(tt),iu+=V.length,V.forEach(wt=>nu.push(wt))}),nu.forEach(C=>{C.parent&&C.parent.remove(C)}),i.userData.mergedFrom=iu,{fan:_i,roomLight:ac}}const Hn=new Map,_f='Tajawal, "Noto Kufi Arabic", "Geeza Pro", "Segoe UI", system-ui, sans-serif';function Rr(i,t){const e=new on(i);return e.colorSpace=Se,e.anisotropy=4,t&&(e.wrapS=e.wrapT=Ke,e.repeat.set(t[0],t[1])),e}function Tp(i,t={}){const{w:e=512,h:n=160,bg:s="#FFF6E2",fg:o="#2B1B3A",border:r="#E2B25F"}=t,a=`s|${i}|${e}|${n}|${s}|${o}|${r}`;if(Hn.has(a))return Hn.get(a);const c=document.createElement("canvas");c.width=e,c.height=n;const l=c.getContext("2d");l.fillStyle=s,l.fillRect(0,0,e,n);const d=Math.max(6,n*.055);l.strokeStyle=r,l.lineWidth=d,l.strokeRect(d/2,d/2,e-d,n-d),l.fillStyle=o,l.textAlign="center",l.textBaseline="middle",l.direction="rtl";let u=Math.floor(n*.52);for(l.font=`700 ${u}px ${_f}`;l.measureText(i).width>e*.86&&u>14;)u-=2,l.font=`700 ${u}px ${_f}`;l.fillText(i,e/2,n/2+n*.04);const h=Rr(c);return Hn.set(a,h),h}function y2(){const i="sand";if(Hn.has(i))return Hn.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#E7D2A8",e.fillRect(0,0,128,128);for(let s=0;s<900;s++){const o=Math.random()*128,r=Math.random()*128;e.fillStyle=Math.random()>.5?"rgba(196,166,116,0.35)":"rgba(255,246,226,0.35)",e.fillRect(o,r,2,2)}const n=Rr(t,[40,40]);return Hn.set(i,n),n}function vf(){const i="stone";if(Hn.has(i))return Hn.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#D8C6A4",e.fillRect(0,0,128,128),e.strokeStyle="rgba(150,126,94,0.5)",e.lineWidth=2;for(let s=0;s<=128;s+=32){e.beginPath(),e.moveTo(0,s),e.lineTo(128,s),e.stroke();const o=s/32%2?32:0;for(let r=o;r<=128;r+=64)e.beginPath(),e.moveTo(r,s),e.lineTo(r,s+32),e.stroke()}const n=Rr(t,[1,1]);return n.wrapS=n.wrapT=Ke,Hn.set(i,n),n}function xf(i="plain"){const t=`sidewin-${i}`;if(Hn.has(t))return Hn.get(t);const e=128,n=192,s=document.createElement("canvas");s.width=e,s.height=n;const o=s.getContext("2d");o.fillStyle="#E3CFAC",o.fillRect(0,0,e,n);const r=26,a=18,c=76,l=132;o.fillStyle="#8d7654",o.fillRect(r-5,a-5,c+10,l+10);const d=o.createLinearGradient(0,a,0,a+l);if(d.addColorStop(0,"#6f6194"),d.addColorStop(.45,"#8a7a9c"),d.addColorStop(1,"#b9906f"),o.fillStyle=d,o.fillRect(r,a,c,l),o.save(),o.globalAlpha=.18,o.fillStyle="#ffffff",o.beginPath(),o.moveTo(r,a+l*.55),o.lineTo(r+c,a+l*.12),o.lineTo(r+c,a+l*.3),o.lineTo(r,a+l*.78),o.closePath(),o.fill(),o.restore(),o.strokeStyle="#8a6b4a",o.lineWidth=6,o.strokeRect(r,a,c,l),o.lineWidth=4,o.beginPath(),o.moveTo(r+c/2,a),o.lineTo(r+c/2,a+l),o.moveTo(r,a+l*.42),o.lineTo(r+c,a+l*.42),o.stroke(),i==="shutters")for(const h of[4,e-22]){o.fillStyle="#6b4630",o.fillRect(h,a-2,18,l+4),o.fillStyle="#57381f";for(let f=0;f<9;f+=1)o.fillRect(h+3,a+6+f*(l/9),12,4)}else if(i==="mashrabiya"){o.save(),o.beginPath(),o.rect(r,a+l*.42,c,l*.58),o.clip(),o.strokeStyle="#4a2f1f",o.lineWidth=3;for(let h=-6;h<12;h+=1)o.beginPath(),o.moveTo(r+h*12,a+l*.42),o.lineTo(r+h*12+60,a+l),o.stroke(),o.beginPath(),o.moveTo(r+h*12,a+l),o.lineTo(r+h*12+60,a+l*.42),o.stroke();o.restore()}o.save(),o.globalAlpha=.22,o.fillStyle="#6b5540";for(let h=0;h<7;h+=1){const f=r+4+h*11,g=12+h*7%20;o.fillRect(f,a+l+6,3+h%3,g)}o.restore(),o.save(),o.globalAlpha=.35,o.fillStyle="#4a3524",o.fillRect(r-6,a+l+2,c+12,5),o.restore();const u=Rr(s);return Hn.set(t,u),u}function il(){const i="plaster";if(Hn.has(i))return Hn.get(i);const t=512,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#dcc49a"),s.addColorStop(.5,"#d3b98d"),s.addColorStop(1,"#c9ad82"),n.fillStyle=s,n.fillRect(0,0,t,t);for(let r=0;r<90;r+=1){const a=Math.random()*t,c=Math.random()*t,l=24+Math.random()*90,d=Math.random()>.5,u=n.createRadialGradient(a,c,0,a,c,l);u.addColorStop(0,d?"rgba(238,222,190,0.30)":"rgba(160,132,96,0.24)"),u.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=u,n.beginPath(),n.arc(a,c,l,0,Math.PI*2),n.fill()}for(let r=0;r<26;r+=1){const a=Math.random()*t,c=3+Math.random()*14,l=40+Math.random()*200,d=Math.random()*(t-l),u=n.createLinearGradient(0,d,0,d+l);u.addColorStop(0,"rgba(120,95,66,0.20)"),u.addColorStop(1,"rgba(120,95,66,0)"),n.fillStyle=u,n.fillRect(a,d,c,l)}for(let r=0;r<6;r+=1){const a=Math.random()*(t-120),c=Math.random()*(t-90),l=40+Math.random()*90,d=30+Math.random()*70;n.fillStyle=Math.random()>.5?"rgba(226,206,172,0.55)":"rgba(188,160,120,0.45)",n.fillRect(a,c,l,d),n.strokeStyle="rgba(150,124,88,0.35)",n.lineWidth=1.5,n.strokeRect(a,c,l,d)}const o=Rr(e,[1,1]);return o.wrapS=o.wrapT=Ke,Hn.set(i,o),o}const w2={cinema:12823696,gem:13809039,pyramids:13349007,mosque:13217677,uni:13086094,dorm:13480077,ashrafco:13612440,villa:12560265,cafe:12888459,mall:12099713,rest:12822664,zoo:13020558,station:12953741,bday:14268049,tower:13086349,wed:13218192,flat:12493700,train:13809302,airport:12298643},M2={airport:13693439,ashrafco:16777215,bday:16777215,cafe:16777215,cinema:15204351,dorm:16777215,flat:14285311,gem:16777215,mall:12174002,mosque:16777215,rest:15728639,tower:16121855,train:16777215,uni:15925247,villa:15859711},yf=1,ya=.15,Fs=.22,aa=.8/(1-ya-Fs),Us=3.8,wf=3.1,Mf=3,Sf={cinema:"stone3",gem:"stone3",uni:"stone3",train:"stone3",tower:"stone3",ashrafco:"stone3",dorm:"apart70",flat:"apart70",station:"apart70",rest:"apart70",cafe:"plaster3",mosque:"plaster3",villa:"plaster3",bday:"plaster3",mall:"modern3",airport:"modern3",nile:"nileside"},S2={cinema:"roof_cairo",gem:"roof_cairo",mosque:"roof_cairo",uni:"roof_cairo",dorm:"roof_cairo",ashrafco:"roof_cairo",villa:"roof_cairo",cafe:"roof_cairo",rest:"roof_cairo",bday:"roof_cairo",tower:"roof_cairo",wed:"roof_cairo",flat:"roof_cairo",train:"roof_cairo",mall:"roof_modern",airport:"roof_modern",park:"roof_cairo",nile:"roof_cairo",party:"roof_cairo"},bf=.46,b2=.86,E2=new Vs;let wa=0,bd;const T2=new Promise(i=>{bd=i});function lr(i,t){wa+=1;const e=E2.load(i,()=>{wa-=1,t&&t(e),wa===0&&bd()});return e.colorSpace=Se,e.anisotropy=4,e}const sl=new Map;function De(i,t={}){const e=i+JSON.stringify(t);return sl.has(e)||sl.set(e,new pe({color:i,roughness:.9,metalness:0,...t})),sl.get(e)}function ie(i,t,e,n,s){return new y(new J(i,t,e),De(n,s))}const ni={sand:15390382,wall:14996402,ink:2825018,gold:14856799,cream:16774882,rose:14048384},Ef={cinema:{w:16,d:14,h:9,color:14267266,kind:"cinema"},gem:{w:26,d:20,h:14,color:15128248,kind:"museum"},pyramids:{w:38,d:28,h:0,color:ni.sand,kind:"pyramids",open:!0},mosque:{w:16,d:16,h:9,color:15392708,kind:"mosque"},uni:{w:20,d:14,h:10,color:14732200,kind:"arches"},dorm:{w:14,d:12,h:18,color:14272166,kind:"tower"},ashrafco:{w:14,d:12,h:7,color:13220774,kind:"warehouse"},villa:{w:24,d:15,h:9.5,color:15786696,kind:"villa",slot:24,setback:12.5},cafe:{w:12,d:10,h:6,color:14264698,kind:"cafe"},park:{w:34,d:16,h:6.1,kind:"fair",band:1.6},mall:{w:18,d:14,h:12,color:15128252,kind:"mall"},nile:{w:34,d:16,h:6.1,kind:"nile",band:1.6},party:{w:26,d:16,h:7.5,kind:"party",band:1.6},rest:{w:14,d:12,h:7,color:14465172,kind:"generic"},zoo:{w:24,d:18,h:5,color:14075556,kind:"zoo",open:!0},station:{w:16,d:14,h:6,color:13616820,kind:"gas",open:!0},bday:{w:13,d:11,h:7,color:15257012,kind:"generic"},tower:{w:12,d:12,h:40,color:14734006,kind:"cairoTower"},wed:{w:20,d:16,h:5,color:15128248,kind:"garden",open:!0},flat:{w:13,d:11,h:14,color:14207148,kind:"tower"},train:{w:24,d:16,h:11,color:14865334,kind:"hall"},airport:{w:28,d:18,h:11,color:14602944,kind:"hall"}};function Tf(i,t=6,e=1.5,n={}){const s=Tp(i,n);return new y(new Ue(t,e),new Ve({map:s,toneMapped:!1}))}function A2(i=5){const t=new Jt,e=new y(new ft(.16,.26,i,6),De(10122576));e.position.y=i/2,t.add(e);const n=De(6261317,{side:nn});for(let s=0;s<6;s++){const o=new y(new Xn(.42,2.6,4),n);o.position.y=i-.2,o.rotation.z=Math.PI*.42,o.rotation.y=s/6*Math.PI*2,o.position.x=Math.cos(s/6*Math.PI*2)*.9,o.position.z=Math.sin(s/6*Math.PI*2)*.9,o.rotation.x=0,t.add(o)}return t}function R2(){const i=new Jt,t=De(3354682),e=new y(new ft(.16,.22,.34,10),t);e.position.y=.17,i.add(e);const n=new y(new ft(.05,.075,2.45,10),t);n.position.y=1.52,i.add(n);const s=new y(new ft(.105,.105,.1,10),t);s.position.y=2.7,i.add(s);const o=new y(new ft(.075,.105,.2,6),new pe({color:8011538,emissive:16751932,emissiveIntensity:1.15,roughness:.45,metalness:0})),r=new y(new Xi(1.5,18),new Ve({color:16757854,transparent:!0,opacity:.1,depthWrite:!1}));r.rotation.x=-Math.PI/2,r.position.y=.02,o.position.y=2.86,i.add(o);const a=new y(new Xn(.13,.12,6),t);a.position.y=3.01,i.add(a);const c=new y(new qt(.035,8,6),t);return c.position.y=3.1,i.add(c),i.add(r),i}function C2(i){const t=[],e=[],n=(A,ut,it,ot,lt)=>e.push({minX:A,maxX:ut,minZ:it,maxZ:ot,ceilY:lt}),s=[],o=new Map,r=[],a=new y(new Ue(900,900),new pe({color:ni.sand,map:y2(),roughness:1}));a.rotation.x=-Math.PI/2,a.name="ground",a.receiveShadow=!0,i.add(a);const c=(A,ut,it,ot)=>{t.push({minX:A-it/2,maxX:A+it/2,minZ:ut-ot/2,maxZ:ut+ot/2})},l=5.2,d=3,u=2.4,h={w:14,d:12,h:8,color:ni.wall,kind:"generic"},f=(A,ut)=>ut.slot||(ut.h>0&&A.facade?Math.min(ut.h,Us)*aa:ut.w),g=[],v=[],p=[];ps.forEach((A,ut)=>{const it=Ef[A.id]||h,ot={pl:A,cf:it,w:f(A,it)};it.h>0?(ut%2===0?g:v).push(ot):p.push(ot)});const m=new Map,x=[];let w=0,T=0;function L(A,ut){let ot=-(A.reduce((lt,St)=>lt+St.w,0)+u*Math.max(0,A.length-1))/2;w=Math.min(w,ot);for(const lt of A){const St=ot+lt.w/2,Rt=ut===0?-1:1;m.set(lt.pl.id,{x:St,z:Rt*(l+d+(lt.cf.setback||0)+lt.cf.d/2),facing:ut}),ot+=lt.w+u,T=Math.max(T,ot)}}L(g,Math.PI),L(v,0),p.forEach((A,ut)=>{const it=ut%2===0?1:-1;m.set(A.pl.id,{x:-70+ut*42,z:it*(l+d+A.cf.d/2+46),facing:it>0?Math.PI:0})});for(const A of ps){const ut=Ef[A.id]||h,it=m.get(A.id)||{x:A.x*yf,z:A.z*yf,facing:0},ot=it.x,lt=it.z,St=it.facing,Rt=Math.cos(St),R=Math.sin(St),S=(K,_t)=>({x:ot+K*Rt+_t*R,z:lt-K*R+_t*Rt}),N=new Jt;if(N.position.set(ot,.12,lt),N.rotation.y=St,i.add(N),A.id==="villa"){x2({group:N,addCollider:c,toWorld:S,addInterior:n}),x.push({x:ot,side:Math.sign(lt)||1,gap:17.5}),x.push({x:ot,side:-(Math.sign(lt)||1),gap:6.5});const K=S(0,22.5);o.set(A.id,{place:A,center:{x:ot,z:lt},entrance:{x:K.x,z:K.z},group:N});continue}const rt=ut.w+6,pt=ut.d+6,ct=vf().clone();ct.needsUpdate=!0,ct.wrapS=ct.wrapT=Ke,ct.repeat.set(rt/2,pt/4);const Bt=new y(new J(rt,.12,pt),new pe({color:13349778,map:ct,roughness:1}));Bt.position.set(ot,.06,lt),i.add(Bt),s.push({minX:ot-rt/2,maxX:ot+rt/2,minZ:lt-pt/2,maxZ:lt+pt/2,h:.12});const It=new y(new J(rt+.4,.18,pt+.4),De(12889734));It.position.set(ot,.09,lt),It.renderOrder=-1,i.add(It);const at=ut.d,le=A.facade?Sf[A.id]:null,yt=le?wf*Mf:0,dt=le?Math.max(1,Math.min(3,Math.round((ut.h-Us)/yt))):0,st=le?Us+dt*yt+.5:ut.h;st>0&&x.push({x:ot,side:Math.sign(lt)||1});const xt=st>0&&A.facade?lr("/emy-world-3d/"+A.facade):null,mt=le?lr("/emy-world-3d/art/storeys/g_"+A.id+".webp"):null,Wt=A.facade?S2[A.id]:null,Dt=Wt?lr("/emy-world-3d/art/storeys/"+Wt+".webp"):null,re=Us*(ut.band||1),k=xt?Math.min(st,re):0,bt=k*aa,G=ut.slot||(xt?bt:ut.w);if(xt&&(xt.wrapS=xt.wrapT=vn,xt.repeat.set(1,1-ya-Fs),xt.offset.set(0,Fs)),st>0){if(xt){const K=il().clone();K.needsUpdate=!0,K.wrapS=K.wrapT=Ke,K.repeat.set(Math.max(1,at/9),Math.max(1,st/9));const _t=w2[A.id]||15786178,Gt=[0,.16,.3,.09,.22][A.id.length%5],se=new ae(_t).lerp(new ae(8019778),Gt).getHex(),Kt=se,he=new pe({color:se,map:K,roughness:.95}),je=De(10125148),Te=new y(new J(G,st,at),[he,he,je,he,he,he]);Te.position.y=st/2,Te.castShadow=!0,Te.receiveShadow=!0,N.add(Te);const Ge=new y(new Ue(bt,k),new Ve({map:xt,toneMapped:!1}));Ge.position.set(0,k/2,at/2+.01),N.add(Ge),[-1,1].forEach(be=>{for(let Ae=.7;Ae<st-.3;Ae+=1.3){const Pe=ie(.28,1.05,.3,14271131);Pe.position.set(be*(G/2-.04),Ae,at/2-.15),N.add(Pe)}});const We=ie(G+.2,.8,at+.2,new ae(se).multiplyScalar(.82).getHex());We.position.y=.4,N.add(We),[-1,1].forEach(be=>{const Ae=ie(.32,.3,at+.34,Kt);Ae.position.set(be*(G/2+.05),st-.15,0),N.add(Ae)});const Vn=st>12?5:4,qn=Math.max(2,Math.round(at/2.7)),Yn=14996142,ve=[7307116,9068354,6254458,10123854];if([-1,1].forEach(be=>{for(let Pt=0;Pt<Vn;Pt++){const M=2.4+Pt*((st-3.4)/Math.max(1,Vn-1));for(let H=0;H<qn;H++){const X=-at/2+at/(qn+1)*(H+1),$=(Pt*3+H)%5,W=ie(.12,1.66,1.26,Yn);W.position.set(be*(G/2+.06),M,X),N.add(W);const Et=new pe({map:xf($===0?"shutters":$===1?"mashrabiya":"plain"),color:10132118,roughness:.45,metalness:.1}),Ut=new y(new J(.08,1.4,1),Et);Ut.position.set(be*(G/2+.035),M,X),N.add(Ut);const Ht=ie(.34,.12,1.42,14206108);if(Ht.position.set(be*(G/2+.1),M-.9,X),N.add(Ht),$===2||$===3){const Vt=ve[(Pt+H)%ve.length];[-1,1].forEach(jt=>{const ee=ie(.07,1.4,.44,Vt);ee.position.set(be*(G/2+.1),M,X+jt*.42),N.add(ee)})}if($===4){const Vt=ie(.4,.42,.66,14078922);Vt.position.set(be*(G/2+.26),M-.58,X),N.add(Vt);const jt=ie(.03,.34,.58,9407620);jt.position.set(be*(G/2+.47),M-.58,X),N.add(jt)}}}const Ae=new y(new ft(.07,.07,st,6),De(9274488));Ae.position.set(be*(G/2+.1),st/2,at/2-.3),N.add(Ae);const Pe=ie(.02,2.2+st%1.7,1.5,7034176,{transparent:!0,opacity:.1});Pe.position.set(be*(G/2+.02),1.2,-at/2+1.6),N.add(Pe)}),mt){const be=yt*.8,Ae=Math.min(1,bt/be);for(let Pe=0;Pe<dt;Pe++){const Pt=Pe===0?mt:mt.clone();Pt.needsUpdate=!0,Pt.wrapS=Pt.wrapT=vn;const M=Pe%2===1;Pt.repeat.set(M?-Ae:Ae,1),Pt.offset.set(M?(1+Ae)/2:(1-Ae)/2,0);const H=new y(new Ue(bt,yt),new Ve({map:Pt,toneMapped:!1}));H.position.set(0,k+yt*(Pe+.5),at/2+.012+Pe*.002),N.add(H)}}if(!mt&&st>k+1.4){const be=Math.max(2,Math.round(G/2.2));for(let Ae=k+1.5;Ae+1.2<st;Ae+=3)for(let Pe=0;Pe<be;Pe++){const Pt=-G/2+G/(be+1)*(Pe+1),M=(Math.round(Ae)+Pe)%3===1?"shutters":"plain",H=xf(M),X=new pe({map:H,roughness:.55,metalness:.05}),$=new y(new J(1.15,1.55,.1),X);$.position.set(Pt,Ae,at/2+.05),N.add($);const W=ie(1.35,.12,.3,15258798);W.position.set(Pt,Ae-.84,at/2+.09),N.add(W)}}if(Dt){Dt.wrapS=Dt.wrapT=vn;const be=b2-bf;Dt.repeat.set(1,be),Dt.offset.set(0,bf);const Ae=1.5/be,Pe=bt/Ae,Pt=new y(new Ue(bt,Pe),new pe({map:Dt,color:M2[A.id]||16777215,roughness:1,metalness:0}));Pt.position.set(0,st-.1+Pe/2,at/2+.02),N.add(Pt)}const hn=ie(G-.24,.25,at-.24,9137997);hn.position.y=st+.45,N.add(hn);const tn=ie(bt+1.2,.3,1.6,14469540);tn.position.set(0,.15,at/2+.7),N.add(tn);const xn=ie(bt+1.2,.06,1.65,9270096);xn.position.set(0,.03,at/2+.7),N.add(xn)}else{const K=il().clone();K.needsUpdate=!0,K.wrapS=K.wrapT=Ke,K.repeat.set(Math.max(1,G/9),Math.max(1,st/9));const _t=new pe({color:ut.color,map:K,roughness:.95}),Gt=new y(new J(G,st,at),_t);Gt.position.y=st/2,Gt.castShadow=!0,Gt.receiveShadow=!0,N.add(Gt);const se=ie(G+.6,.5,at+.6,15984328);se.position.y=st+.2,N.add(se);const Kt=[...A.id].reduce((he,je)=>he+je.charCodeAt(0),7);p2(N,{w:G,h:st,d:at,kind:ut.kind,seed:Kt,mat:De})}c(ot,lt,G,at)}if(st===0&&A.facade){const K=Us,_t=5,Gt=Us*aa,se=lr("/emy-world-3d/"+A.facade);se.wrapS=se.wrapT=vn,se.repeat.set(.94,1-ya-Fs),se.offset.set(.03,Fs);const Kt=lt>0?Math.PI:0,he=new Jt;he.position.set(ot,.12,lt-Math.sign(lt)*(at/2+3.2)),he.rotation.y=Kt,i.add(he);const je=il().clone();je.needsUpdate=!0,je.wrapS=je.wrapT=Ke,je.repeat.set(Math.max(1,_t/9),Math.max(1,K/9));const Te=new pe({color:15786178,map:je,roughness:.95}),Ge=De(10125148),We=new y(new J(Gt,K,_t),[Te,Te,Ge,Te,Te,Te]);We.position.y=K/2,We.castShadow=!0,We.receiveShadow=!0,he.add(We);const Vn=new y(new Ue(Gt*1.16,K*1.16),new Ve({map:se,toneMapped:!1}));Vn.position.set(0,K/2,_t/2+.01),he.add(Vn),[-1,1].forEach(Pe=>{for(let Pt=.7;Pt<K-.3;Pt+=1.3){const M=ie(.26,1.05,.28,14271131);M.position.set(Pe*(Gt/2-.04),Pt,_t/2-.14),he.add(M)}});const qn=ie(Gt+.1,.16,_t+.1,14271648);qn.position.y=K+.08,he.add(qn);const Yn=ie(Gt+.06,.18,_t+.06,9137997);Yn.position.y=K+.25,he.add(Yn);const ve=ie(Gt+.5,.16,1,14469540);ve.position.set(0,.08,_t/2+.5),he.add(ve);const hn=1.15,tn=2.15,xn=14205856,be=ie(hn,tn,.26,2365970);be.position.set(0,tn/2,_t/2+.02),he.add(be),[-1,1].forEach(Pe=>{const Pt=ie(.14,tn+.12,.34,xn);Pt.position.set(Pe*(hn/2+.07),(tn+.12)/2,_t/2+.05),he.add(Pt)});const Ae=ie(hn+.42,.2,.38,xn);Ae.position.set(0,tn+.22,_t/2+.05),he.add(Ae),c(he.position.x,he.position.z,Gt,_t)}if(!xt){const K=Math.min(G*.2,2.6),_t=Tf(A.name,K,K*.26);_t.position.set(0,st>0?Math.min(st*.62,st-1.6):2.2,at/2+.22),N.add(_t);const Gt=ie(K+.3,K*.26+.3,.12,ni.ink);Gt.position.set(0,_t.position.y,at/2+.06),N.add(Gt),st===0&&[-1,1].forEach(se=>{const Kt=ie(.1,_t.position.y,.1,9071172);Kt.position.set(se*(K/2-.08),_t.position.y/2,at/2+.2),N.add(Kt)})}if(!xt||ut.kind==="villa")switch(ut.kind){case"cinema":{const K=ie(G*.8,2.2,1.2,ni.ink);K.position.set(0,3.4,at/2+.7),N.add(K);const _t=Tf(A.name,Math.min(G*.34,4.4),1.1,{bg:"#2B1B3A",fg:"#E2B25F",border:"#E2B25F"});_t.position.set(0,3.4,at/2+1.32),N.add(_t);for(let se=0;se<4;se++){const Kt=ie(G*.16,.12,1.6,se%2?ni.cream:ni.rose);Kt.position.set(-G*.28+se*G*.19,2.1,at/2+1),N.add(Kt)}const Gt=ie(3.4,2.4,.2,3811908);Gt.position.set(0,1.2,at/2+.08),N.add(Gt);break}case"museum":{for(let K=0;K<4;K++){const _t=ie(G*.9-K*1.6,.3,1.4,15786950);_t.position.set(0,.15+K*.3,at/2+1.6-K*1.2),N.add(_t)}for(let K=0;K<6;K++){const _t=new y(new ft(.45,.5,st*.8,10),De(15918794));_t.position.set(-G*.36+K*(G*.72)/5,st*.4,at/2+.9),N.add(_t)}break}case"pyramids":{[[15,22],[11,16],[7,11]].forEach(([_t,Gt],se)=>{const Kt=new y(new Xn(_t,Gt,4),De(14469020));Kt.rotation.y=Math.PI/4,Kt.position.set(-12+se*13,Gt/2,-4+se*3),N.add(Kt)});break}case"mosque":{const K=new y(new qt(4.4,16,10,0,Math.PI*2,0,Math.PI/2),De(15326400));K.position.set(0,st,0),N.add(K);const _t=new y(new Xn(.25,1.6,8),De(ni.gold));_t.position.set(0,st+4.7,0),N.add(_t),[-1,1].forEach(Gt=>{const se=new y(new ft(.55,.75,16,8),De(15524036));se.position.set(Gt*(G/2+1.2),8,at/2-1),N.add(se);const Kt=new y(new Xn(.8,1.8,8),De(ni.gold));Kt.position.set(Gt*(G/2+1.2),16.8,at/2-1),N.add(Kt)});break}case"arches":{for(let K=0;K<5;K++){const _t=ie(1,st*.7,1,15918794);_t.position.set(-G*.36+K*(G*.72)/4,st*.35,at/2+1),N.add(_t)}break}case"cairoTower":{const K=new y(new ft(2.2,3.2,40,12),De(15129021));K.position.y=20,N.add(K);const _t=new y(new ft(4.4,3.4,3.2,12),De(15787208));_t.position.y=33,N.add(_t);const Gt=new y(new ft(.6,1.2,8,8),De(ni.gold));Gt.position.y=39,N.add(Gt);break}case"warehouse":{for(let K=0;K<3;K++){const _t=new y(new ft(.55,.55,1.2,10),De([14048384,7317718,16767370][K]));_t.position.set(-3+K*2.2,.6,at/2+2.2),N.add(_t)}break}case"villa":{const K=ut.setback||0,_t=at/2+K,Gt=14207400,se=15260864,Kt=1.15,he=ie(G-.8,.12,K-.6,Gt);he.position.set(0,.06,at/2+K/2),N.add(he);const je=ie(3.2,.14,K-.4,se);je.position.set(0,.08,at/2+K/2),N.add(je);const Te=2.4,Ge=(G-2*Te)/2;[-1,1].forEach(ve=>{const hn=ie(Ge,Kt,.45,se);hn.position.set(ve*(Te+Ge/2),Kt/2,_t-.3),N.add(hn);const tn=ie(Ge+.16,.14,.62,14470575);tn.position.set(ve*(Te+Ge/2),Kt+.07,_t-.3),N.add(tn);const xn=S(ve*(Te+Ge/2),_t-.3);c(xn.x,xn.z,Ge,.5);const be=ie(.9,2.7,.9,se);be.position.set(ve*Te,1.35,_t-.3),N.add(be);const Ae=ie(1.1,.16,1.1,14470575);Ae.position.set(ve*Te,2.76,_t-.3),N.add(Ae);const Pe=new y(new qt(.22,10,8),De(15128762));Pe.position.set(ve*Te,3,_t-.3),N.add(Pe);const Pt=S(ve*Te,_t-.3);c(Pt.x,Pt.z,1,1);const M=new Jt;M.position.set(ve*Te,0,_t-.35),M.rotation.y=ve*1.15;for(let W=0;W<5;W++){const Et=ie(.05,2.1,.05,2828848);Et.position.set(ve*(.25+W*.32),1.1,0),M.add(Et)}[.25,2.05].forEach(W=>{const Et=ie(1.7,.06,.05,2828848);Et.position.set(ve*1.05,W,0),M.add(Et)}),N.add(M);const H=ie(.45,1.7,K,se);H.position.set(ve*(G/2-.25),.85,at/2+K/2),N.add(H);const X=ie(.6,.14,K,14470575);X.position.set(ve*(G/2-.25),1.75,at/2+K/2),N.add(X);const $=S(ve*(G/2-.25),at/2+K/2);c($.x,$.z,.55,K)});const We=new Jt;We.position.set(6.6,0,at/2+K*.55);const Vn=ie(6.2,.1,4,6271186,{roughness:.15,metalness:.15});Vn.position.y=.05,We.add(Vn),[[0,2.2,6.6,.4],[0,-2.2,6.6,.4],[3.3,0,.4,4.4],[-3.3,0,.4,4.4]].forEach(([ve,hn,tn,xn])=>{const be=ie(tn,.34,xn,14997434);be.position.set(ve,.17,hn),We.add(be)}),N.add(We);const qn=S(6.6,at/2+K*.55);c(qn.x,qn.z,6.8,4.6),[[-6.6,.45],[6.4,.85],[-7.6,.85]].forEach(([ve,hn])=>{const tn=S(ve,at/2+K*hn);$t(tn.x,tn.z,5)});const Yn=new y(new qt(.18,10,8),De(16769968,{emissive:16757575,emissiveIntensity:1.2}));Yn.position.set(2.6,2.9,at/2+.3),N.add(Yn);break}case"cafe":{const K=ie(G*.9,.2,2.4,ni.rose);K.position.set(0,3.2,at/2+1.1),N.add(K);for(let _t=0;_t<3;_t++){const Gt=new y(new ft(.55,.55,.1,12),De(16182488));Gt.position.set(-3.2+_t*3.2,.85,at/2+2.6),N.add(Gt);const se=new y(new ft(.08,.08,.85,6),De(7034176));se.position.set(-3.2+_t*3.2,.42,at/2+2.6),N.add(se)}break}case"fair":break;case"nile":break;case"stage":break;case"zoo":{const K=De(13482904);[[0,-9,24,.4],[0,9,24,.4],[-12,0,.4,18],[12,0,.4,18]].forEach(([_t,Gt,se,Kt])=>{const he=new y(new J(se||.4,1.2,Kt||.4),K);he.position.set(_t,.6,Gt),N.add(he)});break}case"gas":{const K=ie(12,.5,8,15918794);K.position.set(0,4.6,0),N.add(K),[-3,3].forEach(_t=>{const Gt=ie(.9,1.8,.6,14048384);Gt.position.set(_t,.9,0),N.add(Gt)});break}case"garden":{const K=new y(new Rn(2.6,.25,6,16,Math.PI),De(ni.rose));K.position.set(0,2.6,0),N.add(K);for(let _t=0;_t<4;_t++){const Gt=ie(.8,.1,.8,16182488);Gt.position.set(-6+_t*4,.55,5),N.add(Gt)}break}case"hall":{const K=new y(new ft(6,6,G*.9,16,1,!0,0,Math.PI),De(15260864,{side:nn}));K.rotation.z=Math.PI/2,K.position.set(0,st*.8,0),N.add(K);break}}const et=S(0,at/2+2.5),gt={x:et.x,z:et.z};o.set(A.id,{place:A,center:{x:ot,z:lt},entrance:gt,group:N})}const P=T-w+26+54*2,B=(w+T)/2,Q=vf().clone();Q.needsUpdate=!0,Q.wrapS=Q.wrapT=Ke,Q.repeat.set(P/4,l*2/4);const _=new y(new J(P,.12,l*2),new pe({color:10129539,map:Q,roughness:1}));_.position.set(B,0,0),_.receiveShadow=!0,i.add(_),s.push({minX:B-P/2,maxX:B+P/2,minZ:-l,maxZ:l,h:.06});const b=1.15;[-1,1].forEach(A=>{const ut=[];for(let lt=B-P/2;lt<B+P/2;lt+=b+.06){const St=new J(b,.2,.36);St.translate(lt+b/2,.1,A*(l+.18)),ut.push(St)}const it=Da(ut,!1),ot=new y(it,De(13616038));ot.receiveShadow=!0,ot.castShadow=!0,i.add(ot)});const U=new Map;function O(A,ut,it,ot){const lt=A.uuid+"|"+ut+"|"+it+"|"+ot;let St=U.get(lt);return St||(St=A.clone(),St.needsUpdate=!0,St.wrapS=Ke,St.wrapT=vn,St.repeat.set(ut,it),St.offset.set(0,ot),U.set(lt,St)),St}const z=new Map;function Z(A,ut){let it=z.get(A);it||(it={done:!1,subs:[],tex:null},z.set(A,it),lr(A,ot=>{it.tex=ot,it.done=!0,it.subs.forEach(lt=>lt(ot)),it.subs.length=0})),it.done?ut(it.tex):it.subs.push(ut)}const F=ps.filter(A=>A.facade&&Sf[A.id]);[1,-1].forEach(A=>{let ut=A>0?T+u:w-u;for(let it=0;it<15;it++){const ot=8+it*7%6,lt=8+it*5%9+it%4*2,St=10+it*3%5;[-1,1].forEach(Rt=>{const R=ut+A*ot/2,S=Rt*(l+d+St/2+it%3*1.4),N=new Jt;N.position.set(R,.12,S),N.rotation.y=Rt>0?Math.PI:0,i.add(N);const rt=F[(it*5+(Rt>0?3:0)+(A>0?7:0))%F.length],pt="/emy-world-3d/"+rt.facade,ct="/emy-world-3d/art/storeys/g_"+rt.id+".webp",Bt=[16777215,16182492,15391942,16643302,15720909,15918290],It=Bt[(it+(Rt>0?2:0)+(A>0?4:0))%Bt.length],at=Math.min(Us,Math.max(2.6,lt-2.2)),le=wf*Mf,yt=Math.max(1,Math.min(3,Math.round((lt-at)/le))),dt=yt*le,st=at+dt,xt=at*aa,mt=De(10125148),Wt=[{i:0,w:St},{i:1,w:St},{i:4,w:ot},{i:5,w:ot}],Dt=[mt,mt,mt,mt,mt,mt],re=[mt,mt,mt,mt,mt,mt];Wt.forEach(G=>{Dt[G.i]=new Ve({color:It,toneMapped:!1}),re[G.i]=new Ve({color:It,toneMapped:!1})});const k=new y(new J(ot,at,St),Dt);if(k.position.y=at/2,N.add(k),dt>.4){const G=new y(new J(ot,dt,St),re);G.position.y=at+dt/2,N.add(G)}Z(pt,G=>{Wt.forEach(et=>{const gt=Dt[et.i];gt.map=O(G,Math.max(1,Math.round(et.w/xt)),1-ya-Fs,Fs),gt.needsUpdate=!0})}),Z(ct,G=>{Wt.forEach(et=>{const gt=re[et.i];gt.map=O(G,Math.max(1,Math.round(et.w/(le*.8))),yt,0),gt.needsUpdate=!0})});const bt=ie(ot+.4,.42,St+.4,11047290);bt.position.set(R,st+.21,S),i.add(bt),c(R,S,ot,St)}),ut+=A*(ot+u)}});const j=9071172,Y=7032625;function ht(A,ut,it=.62,ot=0){const lt=new Jt,St=ie(it,it,it,j);St.position.y=it/2,lt.add(St),[-1,1].forEach(R=>{const S=ie(it*.08,it*.9,it*1.02,Y);S.position.set(R*it*.32,it/2,0),lt.add(S)});const Rt=ie(it*1.02,it*.08,it*1.02,Y);return Rt.position.y=it*.96,lt.add(Rt),lt.position.set(A,.12,ut),lt.rotation.y=ot,i.add(lt),c(A,ut,it,it),lt}function Mt(A,ut,it){const ot=new Jt,lt=ie(1.7,.09,.46,j);lt.position.y=.45,ot.add(lt);const St=ie(1.7,.42,.08,j);return St.position.set(0,.72,-.19),ot.add(St),[-.72,.72].forEach(Rt=>{const R=ie(.1,.45,.42,Y);R.position.set(Rt,.22,0),ot.add(R)}),ot.position.set(A,.12,ut),ot.rotation.y=it,i.add(ot),c(A,ut,1.7,.6),ot}function Ct(A,ut,it){const ot=new Jt,lt=ie(2,.16,1.1,j);lt.position.y=.78,ot.add(lt),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([Rt,R])=>{const S=ie(.08,.34,.08,Y);S.position.set(Rt*.92,.98,R*.48),ot.add(S)}),[-.72,.72].forEach(Rt=>{const R=new y(new ft(.42,.42,.1,14),De(4863268));R.rotation.z=Math.PI/2,R.position.set(Rt,.42,.6),ot.add(R)});const St=ie(.08,.08,1.5,Y);return St.position.set(0,.62,-1.2),St.rotation.x=-.16,ot.add(St),[[-.4,0],[.15,.1],[.6,-.05]].forEach(([Rt,R],S)=>{const N=new y(new qt(.24,10,8),De(S%2?13215864:14205850));N.scale.set(1,.8,.9),N.position.set(Rt,.98,R),ot.add(N)}),ot.position.set(A,.12,ut),ot.rotation.y=it,i.add(ot),c(A,ut,2,1.2),ot}function $t(A,ut,it=4.4){const ot=new Jt,lt=new y(new ft(.13,.2,it*.55,8),De(8018490));lt.position.y=it*.28,ot.add(lt);const St=De(6061890,{roughness:1});return[[0,.8,0,.78],[-.45,.72,.2,.58],[.45,.74,-.15,.62],[.1,.92,.1,.5]].forEach(([Rt,R,S,N])=>{const rt=new y(new qt(1*N,10,8),St);rt.position.set(Rt,it*R,S),rt.scale.set(1.1,.9,1.1),ot.add(rt)}),ot.position.set(A,.12,ut),i.add(ot),c(A,ut,.5,.5),ot}const ne=(A,ut,it=2.4)=>{let ot=A;for(let lt=0;lt<12;lt++){const St=x.find(Rt=>Rt.side===ut&&Math.abs(Rt.x-ot)<(Rt.gap||it));if(!St)break;ot=St.x+(St.gap||it)}return ot},nt=14,vt=Math.ceil((B-P/2+6)/nt)*nt;for(let A=vt;A<B+P/2-6;A+=nt)[-1,1].forEach(ut=>{const it=R2(),ot=ut*(l+.75);it.position.set(ne(A+(ut>0?0:nt/2),ut),.12,ot),i.add(it),c(it.position.x,ot,.5,.5)});for(let A=vt-5;A<B+P/2-8;A+=27)[-1,1].forEach(ut=>{const it=A2(5.2),ot=ut*(l+.9);it.position.set(ne(A+(ut>0?9:0),ut),.12,ot),i.add(it),c(it.position.x,ot,.6,.6)});const Lt=l+1,Ft=[["crate",-34,1,.2],["cart",-27,-1,0],["bench",-21,-1,0],["tree",-19.6,1,4.6],["crate",-9,1,.6],["tree",3,-1,4.2],["bench",9,1,0],["crate",15,-1,.1],["cart",22,1,0],["tree",30,-1,4.8],["bench",37,-1,0],["crate",44,1,.4]];for(const[A,ut,it,ot]of Ft){const lt=it*Lt,St=ne(ut,it);A==="crate"?ht(St,lt,.6,ot):A==="bench"?Mt(St,lt,it>0?Math.PI:0):A==="cart"?Ct(St,lt,it>0?Math.PI:0):$t(St,lt,ot)}const oe=(A,ut)=>{let it=0;for(const ot of s)A>ot.minX&&A<ot.maxX&&ut>ot.minZ&&ut<ot.maxZ&&(it=Math.max(it,ot.h));return it};i.updateMatrixWorld(!0);const Yt=new Map;i.traverse(A=>{if(!A.isMesh||!A.geometry||A.userData.dynamic)return;const ut=A.material;if(!ut||Array.isArray(ut)||ut.transparent||ut.uniforms||ut.map||!A.geometry.getAttribute("uv")||!A.geometry.getAttribute("normal"))return;Yt.has(ut.uuid)||Yt.set(ut.uuid,{mat:ut,geos:[],meshes:[]});const it=Yt.get(ut.uuid),ot=A.geometry.clone();ot.applyMatrix4(A.matrixWorld),it.geos.push(ot),it.meshes.push(A)});let fe=0,_e=0;Yt.forEach(({mat:A,geos:ut,meshes:it})=>{if(ut.length<2){ut.forEach(St=>St.dispose());return}const ot=Da(ut,!1);if(!ot){ut.forEach(St=>St.dispose());return}ut.forEach(St=>St.dispose());const lt=new y(ot,A);lt.castShadow=!0,lt.receiveShadow=!0,lt.name="merged-static",i.add(lt),it.forEach(St=>{St.parent&&St.parent.remove(St)}),fe+=it.length,_e+=it.length-1}),i.userData.mergeReport={mergedMeshes:fe,savedCalls:_e};const de=A=>r.forEach(ut=>ut(A));return wa===0&&bd(),{colliders:t,walkables:s,places:o,interiors:e,heightAt:oe,update:de,ready:T2}}const Af={skin:15779488,hair:7161134};function wn(i,t={}){return new pe({color:i,roughness:.85,metalness:0,...t})}function P2(i=1){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,128);let n=i*9301+49297;const s=()=>(n=(n*9301+49297)%233280)/233280;for(let r=0;r<22;r++){const a=s()*128,c=3+s()*8,l=.74+s()*.18,d=e.createLinearGradient(a-c,0,a+c,0);d.addColorStop(0,"rgba(255,255,255,0)"),d.addColorStop(.5,`rgba(${Math.round(255*l)},${Math.round(252*l)},${Math.round(248*l)},0.6)`),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.fillRect(a-c,0,c*2,128)}for(let r=0;r<2200;r++){const a=.04+s()*.07;e.fillStyle=s()>.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a*.85})`,e.fillRect(s()*128,s()*128,1,1)}const o=new on(t);return o.wrapS=o.wrapT=Ke,o.repeat.set(2.2,2.2),o.anisotropy=4,o}function Ni(i,t,e,n,s){const o=new Jt;return o.name=t,o.position.set(e,n,s),i.add(o),o}function gn(i,t,e,n=0,s=0,o=0){const r=new y(t,e);return r.position.set(s,n,o),i.add(r),r}function Ap(i={}){const{height:t=1,skin:e=Af.skin,hair:n=Af.hair,top:s=15312814,lower:o=15312814,shoe:r=8014386,bag:a=null,girl:c=!0,hairLength:l=.13}=i,d=new Jt,u=new Jt;u.name="body",d.add(u);const h=wn(e,{roughness:.72}),f=wn(n,{roughness:.9}),g=P2(3),v=wn(s,{roughness:.92,map:g}),p=wn(o,{roughness:.92,map:g}),m=wn(r,{roughness:.6}),x=wn(new ae(s).multiplyScalar(.82).getHex(),{roughness:.9,map:g}),w=wn(new ae(o).multiplyScalar(.84).getHex(),{roughness:.9,map:g}),T=Ni(u,"hips",0,.62,0),L=Ni(T,"torso",0,0,0),I=new y(new ft(.08,.076,.12,16),v);I.position.y=.06,L.add(I);const P=new y(new ft(.104,.08,.19,16),v);P.position.y=.195,P.scale.set(1,1,.7),L.add(P);for(const dt of[1,-1]){const st=new y(new qt(.03,12,10),v);st.position.set(.088*dt,.262,0),st.scale.set(1.1,.75,.85),L.add(st)}const B=new y(new ft(.04,.055,.045,14),v);B.position.y=.286,L.add(B);const Q=new y(new Rn(.041,.007,6,16),x);Q.position.y=.306,Q.rotation.x=Math.PI/2,L.add(Q);const _=new y(new J(.012,.1,.008),x);_.position.set(0,.225,.07),L.add(_);const b=wn(3090982,{roughness:.4});for(let dt=0;dt<3;dt++){const st=new y(new qt(.0055,10,8),b);st.position.set(0,.19+dt*.033,.075),st.scale.set(1,1,.55),L.add(st)}const U=new y(new ft(.085,.082,.026,16),x);if(U.position.y=.004,L.add(U),c){const dt=new ft(.084,.168,.27,40,6,!0),st=dt.attributes.position;for(let Dt=0;Dt<st.count;Dt++){const re=st.getX(Dt),k=st.getY(Dt),bt=st.getZ(Dt),G=Math.atan2(bt,re),et=(.135-k)/.27,gt=1+.045*Math.sin(G*11)*et+.02*Math.sin(G*23)*et;st.setX(Dt,re*gt),st.setZ(Dt,bt*gt),st.setY(Dt,k-.012*et*et)}dt.computeVertexNormals();const xt=new y(dt,p);xt.position.y=-.115,xt.material.side=nn,T.add(xt);const mt=new y(new ft(.099,.096,.04,28),w);mt.position.y=.014,T.add(mt);const Wt=new y(new Rn(.169,.006,6,28),w);Wt.rotation.x=Math.PI/2,Wt.position.y=-.252,T.add(Wt)}else{const dt=new y(new ft(.079,.098,.17,14),p);dt.position.y=-.072,T.add(dt)}const O=Ni(L,"neck",0,.3,0);gn(O,new ft(.026,.03,.055,10),h,.018);const z=Ni(O,"head",0,.055,0),Z=.075,F=Z*.9;gn(z,new qt(Z,22,18),h,F).scale.set(.9,1.06,.94);const Y=Math.PI/2,ht=1.5,Mt=new y(new qt(Z*1.045,30,20,0,Math.PI*2,0,Math.PI*.3),f);Mt.position.y=F+.001,Mt.scale.set(.94,1.06,.97),z.add(Mt);const Ct=new y(new qt(Z*1.045,30,20,Y+ht/2,Math.PI*2-ht,Math.PI*.26,Math.PI*.2),f);Ct.position.y=F+.001,Ct.scale.set(.94,1.06,.97),z.add(Ct);const $t=new y(new qt(Z*1.045,30,20,Y+ht/2,Math.PI*2-ht,Math.PI*.4,Math.PI*.46),f);$t.position.y=F,$t.scale.set(.94,1.06,.97),z.add($t);const ne=new y(new qt(Z*.86,26,16),f);ne.position.set(0,F+.029,.02),ne.scale.set(1.06,.4,1),ne.rotation.x=-.22,z.add(ne);for(const dt of[1,-1]){const st=new y(new qt(.016,8,6),h);st.position.set(.07*dt,F-.004,-.004),st.scale.set(.5,1,.8),z.add(st)}if(c){const dt=Math.PI*(.72+l*2.2),st=new y(new qt(Z*.99,30,24,Y+ht/2,Math.PI*2-ht,0,dt),f);st.position.set(0,F-.004,-.01),st.scale.set(1,1.42,1.03),st.material.side=nn,z.add(st)}const nt=(dt,st)=>{const xt=dt/.0675,mt=(st-F)/.0795;return .0705*Math.sqrt(Math.max(.02,1-xt*xt-mt*mt))},vt=wn(16183783,{roughness:.26}),Lt=wn(4861724,{roughness:.22}),Ft=wn(1707784,{roughness:.18}),oe=wn(16776696,{roughness:.08}),Yt=wn(2824720,{roughness:.5}),fe=wn(new ae(e).multiplyScalar(.9).getHex(),{roughness:.6}),_e=wn(new ae(e).multiplyScalar(.46).getHex(),{roughness:.65}),de=wn(new ae(e).multiplyScalar(.84).getHex(),{roughness:.8}),A=F+.009,ut=.027;for(const dt of[1,-1]){const st=ut*dt,xt=nt(ut,A)-.0075;gn(z,new qt(.0185,14,10),de,A+.001,st,xt-.006).scale.set(1.05,.86,.5),gn(z,new qt(.0155,16,12),vt,A,st,xt).scale.set(1,.86,.56),gn(z,new qt(.009,14,12),Lt,A-4e-4,st,xt+.0145).scale.set(1,1,.35),gn(z,new qt(.005,12,10),Ft,A-4e-4,st,xt+.017).scale.set(1,1,.3),gn(z,new qt(.0022,8,8),oe,A+.004,st-.003,xt+.0182).scale.set(1,1,.6);const bt=gn(z,new qt(.0136,16,12,0,Math.PI*2,0,Math.PI*.46),h,A+.0016,st,xt+.0012);bt.scale.set(1.08,.92,.74),bt.rotation.x=-.44,gn(z,new qt(.0135,12,10),de,A+.0135,st,xt+.002).scale.set(1.15,.34,.42);const et=gn(z,new Rn(.0138,.0019,5,14,Math.PI*.95),Yt,A+.0092,st,xt+.0062);et.rotation.z=Math.PI*.04;const gt=gn(z,new Rn(.0114,.0024,5,12,Math.PI*.62),Yt,A+.0182,st,xt+.0015);gt.scale.set(1.25,1,.55),gt.rotation.z=Math.PI*.19}const it=nt(0,F+.002);gn(z,new jn(.0055,.02,3,8),h,F-.004,0,it-.001).scale.set(.9,1,.8),gn(z,new qt(.0066,14,12),h,F-.0155,0,it+.0025).scale.set(1.3,.52,.85),gn(z,new qt(.0072,10,8),de,F-.0225,0,it+.001).scale.set(1.15,.4,.6);const Rt=F-.0335,R=nt(0,Rt)-.001;gn(z,new qt(.0105,14,12),fe,Rt+.0022,0,R+.001).scale.set(1.36,.21,.28),gn(z,new qt(.0105,14,12),fe,Rt-.0026,0,R+.0015).scale.set(1.24,.26,.3),gn(z,new J(.03,.0034,.005),_e,Rt,0,R+.0026);for(const dt of[1,-1])gn(z,new qt(.0037,8,8),_e,Rt+.0016,.0148*dt,R+.0015).scale.set(1,.7,.6);function rt(dt){const st=dt==="L"?1:-1,xt=Ni(L,`shoulder${dt}`,.086*st,.252,0);xt.rotation.z=.13*st;const mt=new y(new qt(.032,16,12),v);mt.position.set(0,.004,0),mt.scale.set(1.15,.95,1.05),xt.add(mt);const Wt=new y(new jn(.028,.085,3,10),v);Wt.position.y=-.062,xt.add(Wt);const Dt=new y(new ft(.0315,.0305,.028,14),x);Dt.position.y=-.114,xt.add(Dt);const re=Ni(xt,`elbow${dt}`,0,-.126,0);re.rotation.x=.16;const k=new y(new jn(.0235,.105,3,10),h);k.position.y=-.078,re.add(k);const bt=new Jt;bt.name=`hand${dt}`,bt.position.y=-.152;const G=new y(new jn(.0195,.03,3,10),h);G.position.y=-.014,G.scale.set(1.05,1,.66),bt.add(G);for(let gt=0;gt<4;gt++){const K=new y(new jn(.0062,.032,2,6),h);K.position.set(-.0125+gt*.0086,-.05,.001),K.rotation.z=(gt-1.5)*.06,K.rotation.x=.1,bt.add(K)}const et=new y(new jn(.0072,.024,2,6),h);return et.position.set(.02,-.026,.007),et.rotation.z=-.95,bt.add(et),re.add(bt),{shoulder:xt,elbow:re}}rt("L"),rt("R");function pt(dt){const st=dt==="L"?1:-1,xt=Ni(T,`hip${dt}`,.046*st,-.02,0),mt=new y(new jn(.04,.2,3,9),c?h:p);if(mt.position.y=-.12,xt.add(mt),!c){const bt=new y(new ft(.038,.036,.02,12),w);bt.position.y=-.255,xt.add(bt)}const Wt=Ni(xt,`knee${dt}`,0,-.28,0),Dt=new y(new jn(.032,.2,3,9),h);Dt.position.y=-.11,Wt.add(Dt);const re=Ni(Wt,`ankle${dt}`,0,-.28,0),k=new y(new J(.07,.045,.125),m);return k.position.set(0,-.014,.028),re.add(k),{hip:xt,knee:Wt,ankle:re}}if(pt("L"),pt("R"),a){const dt=wn(a,{roughness:.7}),st=new J(.036,.36,.018),xt=new y(st,dt);xt.position.set(.046,.148,.061),xt.rotation.z=-.6,xt.rotation.x=.04,L.add(xt);const mt=new y(st,dt);mt.position.set(.046,.148,-.061),mt.rotation.z=.6,mt.rotation.x=-.04,L.add(mt);const Wt=new y(new J(.036,.022,.15),dt);Wt.position.set(-.057,.297,0),Wt.rotation.z=.06,L.add(Wt);const Dt=new y(new J(.15,.13,.07),dt);Dt.position.set(.155,-.055,-.015),Dt.rotation.z=-.08,T.add(Dt);const re=new y(new J(.155,.045,.075),dt);re.position.set(.155,.008,-.015),re.rotation.z=-.08,T.add(re)}const ct=new y(new Xi(.34,18),new Ve({color:2825018,transparent:!0,opacity:.22,depthWrite:!1}));ct.rotation.x=-Math.PI/2,ct.position.y=.015,d.add(ct),d.scale.setScalar(t);const Bt=new c2(u),It=I2(),at={idle:Bt.clipAction(It.idle),walk:Bt.clipAction(It.walk),run:Bt.clipAction(It.run)};at.idle.play();let le="idle";function yt(dt,st=.18){if(le===dt)return;const xt=at[dt];if(!xt)return;const mt=at[le];xt.reset(),xt.setEffectiveWeight(1),xt.play(),mt&&mt.crossFadeTo(xt,st,!1),le=dt}return{root:d,mixer:Bt,actions:at,play:yt,get current(){return le},shadow:ct}}function Le(i,t,e,n){const s=[];return n.forEach(o=>s.push(o)),new Mr(`${i}.${t}`,e,s)}function I2(){const i=[0,.25,.5,.75,1],t=[0,.125,.25,.375,.5,.625,.75,.875,1],e=x=>x.slice(4,8).concat(x.slice(0,5)),n=[.6,.44,.18,-.16,-.44,-.2,.08,.42,.6],s=e(n),o=[.1,.16,.12,.26,.52,.95,.72,.22,.1],r=e(o),a=[-.16,.02,.06,.2,.38,-.1,-.22,-.16,-.16],c=e(a),l=[-.34,-.2,-.02,.18,.34,.2,.02,-.18,-.34],d=e(l),u=[-.3,-.24,-.2,-.26,-.34,-.4,-.42,-.36,-.3],h=e(u),f=[.598,.614,.606,.594,.598,.614,.606,.594,.598],g=[.03,.012,0,-.012,-.03,-.012,0,.012,.03],v=new _r("walk",.95,[Le("hipL","rotation[x]",t,n),Le("hipR","rotation[x]",t,s),Le("kneeL","rotation[x]",t,o),Le("kneeR","rotation[x]",t,r),Le("ankleL","rotation[x]",t,a),Le("ankleR","rotation[x]",t,c),Le("shoulderL","rotation[x]",t,l),Le("shoulderR","rotation[x]",t,d),Le("elbowL","rotation[x]",t,u),Le("elbowR","rotation[x]",t,h),Le("hips","position[y]",t,f),Le("hips","rotation[z]",t,g),Le("torso","rotation[y]",t,[.07,.035,0,-.035,-.07,-.035,0,.035,.07]),Le("torso","rotation[x]",t,[.03,.03,.03,.03,.03,.03,.03,.03,.03]),Le("head","rotation[y]",t,[-.04,-.02,0,.02,.04,.02,0,-.02,-.04])]),p=new _r("run",.62,[Le("hipL","rotation[x]",i,[.85,0,-.85,0,.85]),Le("hipR","rotation[x]",i,[-.85,0,.85,0,-.85]),Le("kneeL","rotation[x]",i,[.2,.15,.7,1.5,.2]),Le("kneeR","rotation[x]",i,[.7,1.5,.2,.15,.7]),Le("shoulderL","rotation[x]",i,[-.8,0,.8,0,-.8]),Le("shoulderR","rotation[x]",i,[.8,0,-.8,0,.8]),Le("elbowL","rotation[x]",i,[-1.2,-1,-1.2,-1.4,-1.2]),Le("elbowR","rotation[x]",i,[-1.2,-1.4,-1.2,-1,-1.2]),Le("hips","position[y]",i,[.6,.65,.6,.65,.6]),Le("torso","rotation[x]",i,[.16,.16,.16,.16,.16]),Le("torso","rotation[z]",i,[.07,0,-.07,0,.07]),Le("head","rotation[x]",i,[-.1,-.1,-.1,-.1,-.1])]),m=new _r("idle",3.6,[Le("torso","rotation[x]",[0,1.8,3.6],[.02,.05,.02]),Le("head","rotation[y]",[0,1.2,2.4,3.6],[.05,-.08,.06,.05]),Le("shoulderL","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),Le("shoulderR","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),Le("hips","position[y]",[0,1.8,3.6],[.6,.606,.6])]);return{walk:v,run:p,idle:m}}const Fn=18,ln=17,un=6;function Ce(i,t={}){return new pe({color:i,roughness:.9,metalness:.02,...t})}let is=null;function L2(){if(is)return is;const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#9c8a70",t.fillRect(0,0,512,512);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*64,o=n*128+s-64,r=e*128,a=168+(e*5+n*11)%4*10;t.fillStyle=`rgb(${a},${a-16},${a-46})`,t.fillRect(o+3,r+3,122,122),t.fillStyle="rgba(120,100,74,0.35)",t.fillRect(o,r,128,3),t.fillRect(o,r,3,128)}return is=new on(i),is.colorSpace=Se,is.wrapS=is.wrapT=Ke,is.repeat.set(3,3),is}function ca(i,t,e){const n=new Jt;n.position.set(i,0,t);const s=new y(new J(1.1,1,1.1),Ce(14998472));s.position.y=.5,n.add(s);const o=new y(new J(1.2,.06,1.2),Ce(13352870));o.position.y=1.03,n.add(o);const r=new y(new J(1.04,1,1.04),new pe({color:14675698,transparent:!0,opacity:.16,roughness:.1,metalness:.1,depthWrite:!1}));r.position.y=1.56,n.add(r);const a=new y(new J(1.08,.05,1.08),Ce(9075298));return a.position.y=2.07,n.add(a),e&&(e.position.y=1.12,n.add(e)),n}function D2(){const i=new Jt,t=new y(new ft(.14,.1,.34,12),Ce(11822394));t.position.y=.17,i.add(t);const e=new y(new ft(.07,.12,.12,12),Ce(11033138));return e.position.y=.38,i.add(e),i}function U2(){const i=new Jt,t=new y(new ft(.11,.15,.36,8),Ce(3095108));t.position.y=.18,i.add(t);const e=new y(new qt(.1,10,8),Ce(3819088));return e.position.y=.42,i.add(e),i}function N2(){const i=new Jt,t=new y(new qt(.16,12,10),Ce(3112298));return t.scale.set(1,.6,1.3),t.position.y=.12,i.add(t),i}function F2(){const i=new Jt,t=new y(new ft(.2,.12,.14,14),Ce(9071162));return t.position.y=.08,i.add(t),i}function Rf(i,t,e,n){const s=new Jt;s.position.set(i,0,t),s.rotation.y=n||0;const o=new y(new J(.9,1.1,.9),Ce(14208438));o.position.y=.55,s.add(o);const r=new y(new ft(.22,.3,1.1,10),Ce(e));r.position.y=1.65,s.add(r);const a=new y(new qt(.2,12,10),Ce(e));return a.position.y=2.32,s.add(a),s}function O2(i){const t=new ud;t.background=new ae(2760984),t.fog=new Ar(2760984,34,70);const e={minX:-Fn/2+.6,maxX:Fn/2-.6,minZ:-ln/2+.6,maxZ:ln/2-.6},n=new y(new J(Fn,.2,ln),new pe({map:L2(),roughness:.95}));n.position.y=-.1,t.add(n);const s=new y(new J(Fn,.24,ln),Ce(7035464));s.position.y=un,t.add(s);for(let F=-2;F<=2;F++){const j=new y(new J(Fn,.34,.4),Ce(6048828));j.position.set(0,un-.2,F*3.4),t.add(j)}for(let F=-2;F<=2;F++){const j=new y(new J(.4,.3,ln),Ce(6048828));j.position.set(F*3.6,un-.22,0),t.add(j)}const o=Ce(12364428),r=Ce(9402974),a=(F,j,Y,ht,Mt,Ct)=>{const $t=new y(new J(F,j,Y),o);return $t.position.set(ht,Mt,Ct),t.add($t),$t};a(Fn,un,.3,0,un/2,-ln/2),a(.3,un,ln,-Fn/2,un/2,0),a(.3,un,ln,Fn/2,un/2,0);const c=3;[[-10.5/2,0],[(Fn/2+c/2)/2,0]].forEach(([F])=>{a(Fn/2-c/2,un,.3,F,un/2,ln/2)});const l=new y(new J(c,un-2.9,.3),o);l.position.set(0,un-(un-2.9)/2,ln/2),t.add(l),[[-Fn/2+.2,0],[Fn/2-.2,0]].forEach(([F])=>{const j=new y(new J(.12,.5,ln),r);j.position.set(F,.25,0),t.add(j)});const d=new y(new J(Fn,.5,.12),r);d.position.set(0,.25,-ln/2+.2),t.add(d);const u=new y(new J(Fn/2-c/2,.5,.12),r);u.position.set(-10.5/2,.25,ln/2-.2),t.add(u);const h=u.clone();if(h.position.x=(Fn/2+c/2)/2,t.add(h),i.facade){const F=new Vs().load("/emy-world-3d/"+i.facade);F.colorSpace=Se,F.wrapS=F.wrapT=vn;const j=5.8,Y=j/.8,ht=new y(new Ue(j,Y),new Ve({map:F,toneMapped:!1}));ht.position.set(0,Y/2-.35,ln/2+.2),ht.rotation.y=Math.PI,t.add(ht)}const f=3.4,g=f*(1200/960),v=.85+g/2;if(i.interior){const F=new Vs().load("/emy-world-3d/"+i.interior);F.colorSpace=Se;const j=new y(new Ue(f,g),new Ve({map:F,toneMapped:!1}));j.position.set(0,v,-ln/2+.19),t.add(j);const Y=Ce(3811868,{roughness:.6});[[0,g/2+.09,f+.36,.18],[0,-g/2-.09,f+.36,.18]].forEach(([Mt,Ct,$t,ne])=>{const nt=new y(new J($t,ne,.14),Y);nt.position.set(Mt,v+Ct,-ln/2+.22),t.add(nt)}),[[-f/2-.09,0],[f/2+.09,0]].forEach(([Mt])=>{const Ct=new y(new J(.18,g+.36,.14),Y);Ct.position.set(Mt,v,-ln/2+.22),t.add(Ct)});const ht=new y(new J(.7,.34,.05),Ce(2761504));ht.position.set(f/2+.9,1.9,-ln/2+.18),t.add(ht)}t.add(ca(-6.4,-4.6,D2())),t.add(ca(-6.4,-1.2,U2())),t.add(ca(6.4,-4.6,N2())),t.add(ca(6.4,-1.2,F2())),t.add(Rf(-5.2,3.4,4871520,.5)),t.add(Rf(5.2,3.4,5917244,-.5));const p=new Jt;p.position.set(0,0,1.6);const m=new y(new J(1.4,.35,3),Ce(9073488));m.position.y=.18,p.add(m);const x=new y(new J(1.15,.85,2.7),Ce(12163683));x.position.y=.78,p.add(x);const w=new y(new J(1.2,.16,2.78),Ce(10256204));w.position.y=1.28,p.add(w);for(let F=0;F<3;F++){const j=new y(new J(1.2,.09,.14),Ce(14203e3));j.position.set(0,.95,-.9+F*.9),p.add(j)}t.add(p);const T=new Jt;T.position.set(0,0,-5.8);const L=new y(new ft(.55,.65,1.1,12),Ce(14208438));L.position.y=.55,T.add(L);const I=new y(new qt(.42,16,12,0,Math.PI*2,0,Math.PI*.62),Ce(14263610,{metalness:.7,roughness:.35,emissive:4862472,emissiveIntensity:.35}));I.position.y=1.55,I.rotation.x=Math.PI,I.scale.set(1,1.15,.8),T.add(I),t.add(T);const P=Ce(3813416,{metalness:.5,roughness:.5}),B=Ce(8003368);for(let F=0;F<5;F++){const j=new y(new ft(.05,.06,.95,8),P);j.position.set(-3.2+F*1.6,.47,-4.3),t.add(j);const Y=new y(new qt(.08,8,6),Ce(13214812,{metalness:.6,roughness:.4}));if(Y.position.set(-3.2+F*1.6,.98,-4.3),t.add(Y),F<4){const ht=new y(new ft(.03,.03,1.6,6),B);ht.rotation.z=Math.PI/2,ht.position.set(-3.2+F*1.6+.8,.86,-4.3),t.add(ht)}}[-1,1].forEach(F=>{const j=new Jt;j.position.set(F*7.4,0,5.6);const Y=new y(new J(.6,.14,2.4),Ce(7031344));Y.position.y=.46,j.add(Y),[-.9,.9].forEach(ht=>{const Mt=new y(new J(.5,.44,.16),Ce(4862752));Mt.position.set(0,.22,ht),j.add(Mt)}),t.add(j)});const Q=new vd(16771532,6969930,1.15);t.add(Q),[-5.2,0,5.2].forEach(F=>{const j=new Mn(16769720,26,20,2);j.position.set(0,un-.9,F),t.add(j);const Y=new y(new ft(.42,.3,.16,12),Ce(3813416));Y.position.set(0,un-.62,F),t.add(Y);const ht=new y(new qt(.16,10,8),Ce(16773328,{emissive:16767392,emissiveIntensity:1.8}));ht.position.set(0,un-.78,F),t.add(ht)});const _=new df(16770752,40,12,.62,.7,1.6);_.position.set(0,un-.7,-4.6),_.target.position.set(0,v,-ln/2),t.add(_),t.add(_.target);const b=new df(16768160,34,10,.5,.75,1.6);b.position.set(0,un-.8,-3.6),b.target.position.set(0,1.5,-5.8),t.add(b),t.add(b.target);const U=new Jt;U.position.set(0,0,-4);const O=new y(new Rn(1,.07,8,26),Ce(16767370,{emissive:16767370,emissiveIntensity:.5}));O.rotation.x=-Math.PI/2,O.position.y=.05,U.add(O),t.add(U);let z=0;const Z=F=>{z+=F,O.scale.setScalar(1+Math.sin(z*3)*.04),I.rotation.y=Math.sin(z*.6)*.15};return{scene:t,bounds:e,camDist:8.5,hotspot:{x:0,z:-4,r:2.4},door:{x:0,z:ln/2-1.2,r:1.6},update:Z}}const B2={cinema:"auditorium",gem:"gallery",pyramids:"gallery",mosque:"room",uni:"room",dorm:"room",ashrafco:"room",villa:"room",cafe:"room",park:"midway",mall:"room",nile:"terrace",party:"hall"};function me(i,t={}){return new pe({color:i,roughness:.9,metalness:0,...t})}let ss=null;function z2(){if(ss)return ss;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#8a7256",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*16,o=n*64+s-32,r=e*64,a=150+(e*7+n*13)%5*9;t.fillStyle=`rgb(${a+22},${a},${a-34})`,t.fillRect(o+2,r+2,60,60),t.fillStyle="rgba(255,240,210,0.10)",t.fillRect(o+2,r+2,60,6)}return ss=new on(i),ss.colorSpace=Se,ss.wrapS=ss.wrapT=Ke,ss.repeat.set(5,12),ss}let os=null;function k2(){if(os)return os;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#6b4a30",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=118+e*11%4*10;t.fillStyle=`rgb(${n+26},${n-6},${n-40})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(40,24,14,0.45)",t.fillRect(0,e*32,256,2),t.fillStyle="rgba(255,226,180,0.07)",t.fillRect(0,e*32+3,256,3)}return os=new on(i),os.colorSpace=Se,os.wrapS=os.wrapT=Ke,os.repeat.set(4,14),os}let rs=null;function H2(){if(rs)return rs;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#3d241c",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=70+e*13%4*7;t.fillStyle=`rgb(${n+18},${n-8},${n-20})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(24,10,8,0.5)",t.fillRect(0,e*32,256,2)}return rs=new on(i),rs.colorSpace=Se,rs.wrapS=rs.wrapT=Ke,rs.repeat.set(4,14),rs}let as=null;function V2(){if(as)return as;const i=document.createElement("canvas");i.width=128,i.height=512;const t=i.getContext("2d");t.fillStyle="#7d1a22",t.fillRect(0,0,128,512),t.fillStyle="#b98a3a",t.fillRect(0,0,8,512),t.fillRect(120,0,8,512),t.fillStyle="#c9a45c",t.fillRect(14,0,3,512),t.fillRect(111,0,3,512);for(let e=0;e<512;e+=64)t.fillStyle="rgba(190,140,70,0.55)",t.beginPath(),t.moveTo(64,e+14),t.lineTo(94,e+32),t.lineTo(64,e+50),t.lineTo(34,e+32),t.closePath(),t.fill(),t.fillStyle="rgba(120,20,28,0.9)",t.beginPath(),t.moveTo(64,e+24),t.lineTo(80,e+32),t.lineTo(64,e+40),t.lineTo(48,e+32),t.closePath(),t.fill();return as=new on(i),as.colorSpace=Se,as.wrapS=as.wrapT=Ke,as.repeat.set(1,6),as}function G2(i){if(i.id==="gem")return O2(i);const t=new ud;t.background=new ae(2365478),t.fog=new Ar(2365478,26,48);const e=B2[i.id]||"room",n=e==="midway",s=e==="terrace",o=e==="hall",r=n||s||o,a=11,c=r?26:13,l=r?7:6.5,d={minX:-a/2+.5,maxX:a/2-.5,minZ:-c/2+.5,maxZ:c/2-.5},u=new y(new J(a,.2,c),me(5521978)),h=new y(new J(2.4,.04,c-1),me(6235185));h.position.y=.02,u.position.y=-.1,t.add(u),(!r||o)&&(o&&(h.material=new pe({map:V2(),roughness:1})),t.add(h));const f=me(r?o?6965828:s?7297604:7033152:7033152);r||[[0,l/2,-c/2,a,l,.3],[-a/2,l/2,0,.3,l,c],[a/2,l/2,0,.3,l,c]].forEach(([O,z,Z,F,j,Y])=>{const ht=new y(new J(F,j,Y),f);ht.position.set(O,z,Z),t.add(ht)});const g=3;[[-7/2,c/2],[(a/2+g/2)/2,c/2]].forEach(([U,O])=>{const z=new y(new J(a/2-g/2,l,.3),f);z.position.set(U,l/2,O),t.add(z)});const v=new y(new J(g,.8,.3),f);if(v.position.set(0,l-.4,c/2),t.add(v),i.facade){const U=new Vs().load("/emy-world-3d/"+i.facade);U.colorSpace=Se,U.wrapS=U.wrapT=vn;const O=5.8,z=O/.8,Z=new y(new Ue(O,z),new Ve({map:U,toneMapped:!1}));Z.position.set(0,z/2-.35,c/2+.2),Z.rotation.y=Math.PI,t.add(Z)}const p=new y(new J(a,.2,c),me(r?4140842:2365984));if(p.position.y=l,t.add(p),r){for(let U=0;U<5;U++){const O=new y(new J(a,.22,.3),me(2760218));O.position.set(0,l-.16,-c/2+2.6+U*5.2),t.add(O)}[6,-2,-9].forEach(U=>{const O=new Mn(16763274,7,14,2);O.position.set(0,l-.8,U),t.add(O)}),[-1,1].forEach(U=>{for(let O=0;O<9;O++){const z=new y(new qt(.07,6,5),me(16767392,{emissive:16757575,emissiveIntensity:1.6}));z.position.set(U*(a/2-1.9),l-.7,-c/2+2+O*2.8),t.add(z)}})}if(i.interior){const U=new Vs().load("/emy-world-3d/"+i.interior);U.colorSpace=Se;const O=960/1200,z=a/l;o?(U.repeat.set(1,l/a*O),U.offset.set(0,.22)):s?(U.repeat.set(1,l/a*O),U.offset.set(0,.3)):n?(U.repeat.set(1,l/a*O),U.offset.set(0,.47)):z>O?(U.repeat.set(O/z,1),U.offset.set((1-O/z)/2,0)):(U.repeat.set(1,z/O),U.offset.set(0,(1-z/O)/2));const Z=new y(new Ue(a-.3,l-.2),new Ve({map:U,toneMapped:!1}));Z.position.set(0,(l-.2)/2,-c/2+.19),t.add(Z)}const m=new y(new Ue(6,1.7),new Ve({map:Tp(i.name),toneMapped:!1}));if(m.position.set(0,l-.9,c/2-.16),m.rotation.y=Math.PI,e==="auditorium"){if(!i.interior){const Mt=new y(new Ue(11,5.4),new Ve({color:16773839}));Mt.position.set(0,2.6,-c/2+.3),t.add(Mt);const Ct=new y(new J(11.8,6.2,.3),me(1774112));Ct.position.set(0,2.6,-c/2+.05),t.add(Ct)}const U=me(6039090),O=me(6958138),z=me(2756632),Z=5,F=4,j=new Set(["1-1-0","2-1-2","2-0-1","3-0-3","3-1-1"]),Y=me(2831696),ht=me(9068357);for(let Mt=0;Mt<Z;Mt++)for(const Ct of[-1,1])for(let $t=0;$t<F;$t++){const ne=Ct*(1.7+$t*.92),nt=-4.9+Mt*1.5,vt=.06+Mt*.13,Lt=new Jt;Lt.position.set(ne,vt,nt),t.add(Lt);const Ft=new y(new J(.66,vt+.06,.7),z);Ft.position.y=-(vt+.06)/2+.02,Lt.add(Ft);const oe=new y(new J(.64,.16,.6),U);oe.position.set(0,.3,.02),Lt.add(oe);const Yt=new y(new J(.64,.62,.13),O);Yt.position.set(0,.6,-.24),Yt.rotation.x=-.14,Lt.add(Yt);const fe=new y(new J(.5,.16,.14),U);fe.position.set(0,.92,-.28),fe.rotation.x=-.14,Lt.add(fe);for(const _e of[-1,1]){const de=new y(new J(.09,.12,.58),z);de.position.set(_e*.365,.44,0),Lt.add(de)}if(j.has(`${Mt}-${Ct>0?1:0}-${$t}`)){const _e=new y(new jn(.16,.22,3,10),Y);_e.position.set(0,.62,-.06),_e.scale.set(1,1,.7),Lt.add(_e);const de=new y(new qt(.095,12,10),ht);de.position.set(0,.94,-.08),Lt.add(de);const A=new y(new qt(.098,12,10,0,Math.PI*2,0,Math.PI*.6),me(2759700));A.position.set(0,.95,-.09),Lt.add(A);for(const ut of[-1,1]){const it=new y(new jn(.075,.22,3,8),Y);it.position.set(ut*.1,.4,.2),it.rotation.x=Math.PI*.42,Lt.add(it)}}}}else if(r){u.material=new pe({map:o?H2():s?k2():z2(),roughness:1});const U=me(8217159);[{z0:c/2,z1:6,x:a/2},{z0:6,z1:-4,x:a/2-1.2},{z0:-4,z1:-c/2,x:a/2-2.2}].forEach(Z=>{[-1,1].forEach(F=>{const j=Z.z0-Z.z1,Y=new y(new J(.4,l,j),U);if(Y.position.set(F*Z.x,l/2,(Z.z0+Z.z1)/2),t.add(Y),Z.x>a/2-2.5){const ht=new y(new J(.1,.5,j-.4),me(o?9187130:s?3108730:12077119));ht.position.set(F*(Z.x-.24),2.9,(Z.z0+Z.z1)/2),t.add(ht)}})});const z=new y(new J(a,l,.4),U);if(z.position.set(0,l/2,-c/2-.1),t.add(z),n){const Z=new Jt;Z.position.set(-3.1,0,7.5);const F=new y(new J(2.6,2.5,2.2),me(15786696));F.position.y=1.25,Z.add(F);for(let $t=0;$t<5;$t++){const ne=new y(new J(.5,2.5,2.22),me($t%2?12077119:15786696));ne.position.set(-1.04+$t*.52,1.25,0),Z.add(ne)}const j=new y(new J(2.8,.14,2.4),me(15258798));j.position.y=1.05,Z.add(j);const Y=new y(new J(2.9,.12,1.1),me(12077119));Y.position.set(0,2.7,1.5),Y.rotation.x=-.22,Z.add(Y),t.add(Z);const ht=new Jt;ht.position.set(3.2,0,5.5);const Mt=new y(new J(1.8,.1,.5),me(9071172));Mt.position.y=.45,ht.add(Mt);const Ct=new y(new J(1.8,.45,.1),me(9071172));Ct.position.set(0,.75,-.2),ht.add(Ct),[-.7,.7].forEach($t=>{const ne=new y(new J(.12,.45,.42),me(7032625));ne.position.set($t,.22,0),ht.add(ne)}),t.add(ht)}(s||o)&&([-2.6,2.6].forEach((Z,F)=>{const j=new Jt;j.position.set(Z,0,o?F?.4:3.8:F?4.6:8.4);const Y=new y(new ft(.72,.72,.08,20),me(15127472));Y.position.y=.74,j.add(Y);const ht=new y(new ft(.07,.09,.74,8),me(4864556));ht.position.y=.37,j.add(ht);const Mt=new y(new ft(.34,.34,.06,12),me(3812900));Mt.position.y=.03,j.add(Mt),[-1,1].forEach(Ct=>{const $t=new y(new J(.5,.06,.5),me(9071172));$t.position.set(Ct*.95,.46,0),j.add($t);const ne=new y(new J(.06,.5,.5),me(9071172));ne.position.set(Ct*1.18,.72,0),j.add(ne);const nt=new y(new J(.44,.44,.06),me(7032625));nt.position.set(Ct*.95,.22,0),j.add(nt)}),t.add(j)}),[-1,1].forEach(Z=>{const F=new y(new ft(.42,.32,.7,10),me(11037002));F.position.set(Z*(a/2-1.6),.35,2.2),t.add(F);const j=new y(new qt(.55,10,8),me(4156218));j.position.set(Z*(a/2-1.6),1.05,2.2),t.add(j)})),[8,1,-6].forEach(Z=>{[-1,1].forEach(F=>{const j=new y(new ft(.07,.09,3.2,8),me(3813414));j.position.set(F*(a/2-.9),1.6,Z),t.add(j);const Y=new y(new qt(.16,10,8),me(16767392,{emissive:16757575,emissiveIntensity:1.4}));Y.position.set(F*(a/2-.9),3.3,Z),t.add(Y);const ht=new Mn(16760954,5,11,2);ht.position.set(F*(a/2-.9),3.2,Z),t.add(ht)})})}else if(e==="gallery"){for(let U=0;U<4;U++){const O=new y(new J(1.6,1.1,1.6),me(15128248));O.position.set(-3.9+U*2.6,.55,-4.6),t.add(O);const z=new y(new J(1.2,1.2,1.2),me(10475240,{transparent:!0,opacity:.35,roughness:.1}));z.position.set(-3.9+U*2.6,1.8,-4.6),t.add(z);const Z=new y(new Ha(.32,0),me(16767370,{emissive:6967840}));Z.position.set(-3.9+U*2.6,1.8,-4.6),t.add(Z)}[-1,1].forEach(U=>{const O=new y(new ft(.5,.55,l,10),me(15128248));O.position.set(U*(a/2-.8),l/2,2),t.add(O)})}else{const U=new y(new ft(1.4,1.4,.15,16),me(15128248));U.position.set(0,.9,-4.5),t.add(U);const O=new y(new ft(.16,.16,.9,8),me(7034176));O.position.set(0,.45,-4.5),t.add(O);const z=new y(new J(5,2.4,.5),me(9136970));z.position.set(-5,1.2,-c/2+.5),t.add(z);const Z=new y(new Xi(2.4,20),me(14048384));Z.rotation.x=-Math.PI/2,Z.position.set(0,.02,-2.5),t.add(Z)}const x=new Jt;x.position.set(r?-2.7:0,0,r?-c/2+3.4:-c/2+1.7);const w=new y(new Rn(r?.9:1.2,r?.07:.09,8,24),me(16767370,{emissive:16767370,emissiveIntensity:r?.5:1.2}));w.rotation.x=-Math.PI/2,w.position.y=.06,x.add(w);const T=new y(new Xi(r?.55:.75,20),me(16767370,{emissive:16757575,emissiveIntensity:r?.35:.9}));T.rotation.x=-Math.PI/2,T.position.y=.03,x.add(T);const L=new Mn(16763274,n?2.5:5,6,2);if(L.position.set(0,1.2,0),x.add(L),r){const U=new y(new ft(.02,.02,2.2,6),me(2761504));U.position.y=l-1.1,x.add(U);const O=new y(new Xn(.5,.42,12,1,!0),me(9071162,{side:nn}));O.position.y=l-2.3,x.add(O);const z=new y(new qt(.15,10,8),me(16769968,{emissive:16760944,emissiveIntensity:1.6}));z.position.y=l-2.45,x.add(z)}t.add(x);const I=new vd(16770756,4864564,1.25);t.add(I);const P=new Mn(16763274,15,r?22:20,2);if(P.position.set(0,l-.6,r?6:1),t.add(P),!r){const U=new Mn(16765600,12,16,2);U.position.set(0,l-1.4,c/2-3.2),t.add(U)}const B=new Mn(11059455,40,20,2);B.position.set(0,3,-c/2+1.4),t.add(B);const Q=new Mn(16752320,24,18,2);Q.position.set(-5,2.6,-4),t.add(Q);let _=0;const b=U=>{_+=U,T.scale.setScalar(1+Math.sin(_*2.2)*.08),w.scale.setScalar(1+Math.sin(_*3)*.04),L.intensity=11+Math.sin(_*2.2)*2.5};return{scene:t,bounds:d,hotspot:{x:x.position.x,z:x.position.z,r:2.6},door:{x:0,z:c/2-1.2,r:1.6},update:b}}const Ma=[{id:"lantern",name:"فانوس رمضان",color:4160511,kind:"lantern",street:{near:"mosque",side:1}},{id:"tea",name:"كوباية شاي",color:16726866,kind:"tea",street:{near:"cafe",side:-1}},{id:"fez",name:"طربوش",color:14229562,kind:"fez",street:{near:"cinema",side:1}},{id:"rug",name:"سجادة ملفوفة",color:9060336,kind:"rug",street:{near:"mall",side:-1}},{id:"ball",name:"كورة قدم",color:16053492,kind:"ball",street:{near:"uni",side:1}},{id:"cat",name:"تمثال قط",color:2279608,kind:"cat",place:"gem",depth:.55,side:1},{id:"scroll",name:"بردية",color:2080618,kind:"scroll",place:"pyramids",depth:.5,side:-1},{id:"clock",name:"ساعة منبّه",color:10149935,kind:"clock",place:"dorm",depth:.6,side:1},{id:"fan",name:"مروحة ورقية",color:16732058,kind:"fan",place:"park",depth:.55,side:-1},{id:"float",name:"كرة زجاج عائمة",color:3135208,kind:"float",place:"nile",depth:.5,side:1},{id:"drum",name:"طبل",color:13709270,kind:"drum",place:"party",depth:.45,side:-1},{id:"reel",name:"بكرة فيلم",color:14213098,kind:"reel",place:"cinema",depth:.62,side:1}],Sr=Ma.length;let la=null;function Cf(){if(la)return la;const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.32,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),la=new on(i),la}function Fi(i,t={}){return new pe({color:i,emissive:i,emissiveIntensity:.42,roughness:.42,metalness:.08,flatShading:!0,...t})}function W2(i,t){const e=new Jt,n=Fi(t),s=Fi(new ae(t).multiplyScalar(.62).getHex());if(i==="lantern"){const o=Fi(1781611),r=Fi(t,{transparent:!0,opacity:.62,depthWrite:!1}),a=new y(new ft(.12,.14,.3,8),r);a.position.y=.2,e.add(a);const c=new y(new qt(.055,8,6),Fi(16771496));c.position.y=.2,c.material.emissiveIntensity=1.6,e.add(c);for(let f=0;f<8;f++){const g=f/8*Math.PI*2,v=new y(new J(.014,.3,.014),o);v.position.set(Math.sin(g)*.128,.2,Math.cos(g)*.128),e.add(v)}const l=new y(new Xn(.15,.1,8),o);l.position.y=.4,e.add(l);const d=new y(new qt(.03,8,6),o);d.position.y=.47,e.add(d);const u=new y(new ft(.16,.17,.04,8),o);u.position.y=.03,e.add(u);const h=new y(new Rn(.05,.012,6,12),o);h.position.y=.53,e.add(h)}else if(i==="tea"){const o=new y(new ft(.085,.058,.16,14),n);o.position.y=.1,e.add(o);const r=new y(new ft(.078,.078,.06,14),Fi(8004624));r.position.y=.12,e.add(r);const a=new y(new ft(.15,.15,.014,16),s);a.position.y=.007,e.add(a)}else if(i==="fez"){const o=new y(new ft(.125,.15,.17,14),n);o.position.y=.085,e.add(o);const r=new y(new ft(.125,.125,.012,14),s);r.position.y=.175,e.add(r);const a=new y(new ft(.006,.006,.07,5),s);a.position.set(.02,.215,0),e.add(a);const c=new y(new qt(.03,8,6),s);c.position.set(.02,.255,0),e.add(c)}else if(i==="rug"){const o=new y(new ft(.11,.11,.5,14),n);o.rotation.z=Math.PI/2,o.position.y=.11,e.add(o),[-.25,.25].forEach(r=>{const a=new y(new ft(.115,.115,.02,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.11,0),e.add(a)})}else if(i==="ball"){const o=new y(new qt(.19,18,14),n);o.position.y=.19,e.add(o);const r=Fi(2367272);[[0,1,0],[.9,.35,.3],[-.8,.3,-.5],[.2,-.9,.35],[-.3,.2,.95]].forEach(([c,l,d])=>{const u=new y(new Ha(.072,0),r),h=new D(c,l,d).normalize().multiplyScalar(.175);u.position.set(h.x,.19+h.y,h.z),e.add(u)})}else if(i==="cat"){const o=new y(new jn(.085,.14,4,10),n);o.position.y=.2,e.add(o);const r=new y(new qt(.078,12,10),n);r.position.y=.36,e.add(r),[-1,1].forEach(l=>{const d=new y(new Xn(.032,.07,4),s);d.position.set(l*.045,.425,0),e.add(d)});const a=new y(new Rn(.07,.014,5,10,Math.PI*1.1),s);a.position.set(0,.13,-.07),a.rotation.set(Math.PI/2,0,.6),e.add(a);const c=new y(new J(.2,.05,.14),s);c.position.y=.025,e.add(c)}else if(i==="scroll"){const o=new y(new ft(.05,.05,.4,14),n);o.rotation.z=Math.PI/2,o.position.y=.16,e.add(o),[-.2,.2].forEach(r=>{const a=new y(new ft(.062,.062,.03,14),s);a.rotation.z=Math.PI/2,a.position.set(r,.16,0),e.add(a)})}else if(i==="clock"){const o=new y(new ft(.13,.13,.09,18),n);o.rotation.x=Math.PI/2,o.position.y=.18,e.add(o);const r=new y(new Xi(.105,20),Fi(16250086));r.position.set(0,.18,.048),e.add(r),[-1,1].forEach(a=>{const c=new y(new qt(.042,10,8),s);c.position.set(a*.06,.3,0),e.add(c);const l=new y(new ft(.012,.012,.05,6),s);l.position.set(a*.06,.03,.02),e.add(l)})}else if(i==="fan"){const o=new y(new ft(.28,.28,.012,16,1,!1,-.5,1),n);o.rotation.x=Math.PI/2,o.position.y=.24,e.add(o);for(let r=0;r<5;r++){const a=new y(new J(.008,.27,.008),s),c=-.5+r/4*1;a.position.set(Math.sin(c)*.13,.11+Math.cos(c)*.13,0),a.rotation.z=-c,e.add(a)}}else if(i==="float"){const o=new y(new qt(.17,18,14),n);o.position.y=.19,e.add(o);const r=new y(new Rn(.17,.013,6,18),s);r.position.y=.19,r.rotation.x=Math.PI/2,e.add(r)}else if(i==="drum"){const o=new y(new ft(.16,.16,.2,16),n);o.position.y=.16,e.add(o);const r=new y(new ft(.155,.155,.012,16),Fi(16250086));r.position.y=.265,e.add(r);const a=new y(new Rn(.16,.014,6,20),s);a.position.y=.26,a.rotation.x=Math.PI/2,e.add(a)}else if(i==="reel"){[-.03,.03].forEach(r=>{const a=new y(new ft(.19,.19,.016,20),n);a.rotation.x=Math.PI/2,a.position.set(0,.22,r),e.add(a)});const o=new y(new ft(.05,.05,.08,12),s);o.rotation.x=Math.PI/2,o.position.y=.22,e.add(o);for(let r=0;r<3;r++){const a=new y(new J(.3,.03,.012),s);a.position.y=.22,a.rotation.z=r/3*Math.PI,e.add(a)}}return e}let cs=null;function X2(i){try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;cs=cs||new t,cs.state==="suspended"&&cs.resume();const e=cs.currentTime;[880,1320].forEach((n,s)=>{const o=cs.createOscillator(),r=cs.createGain();o.type="sine",o.frequency.value=n*(1+i%12*.015);const a=e+s*.07;r.gain.setValueAtTime(1e-4,a),r.gain.exponentialRampToValueAtTime(.16,a+.02),r.gain.exponentialRampToValueAtTime(1e-4,a+.34),o.connect(r),r.connect(cs.destination),o.start(a),o.stop(a+.36)})}catch{}}function q2({onPick:i,onAllFound:t}={}){const e=new Set,n=[],s=[];let o=0,r=!1;function a(v,p,m,x,w){const T=new Jt;T.position.set(p,m,x);const L=W2(v.kind,v.color);L.scale.setScalar(.75),T.add(L);const I=[];L.traverse(Q=>{Q.isMesh&&Q.material&&Q.material.emissiveIntensity!==void 0&&I.push(Q.material)});const P=new nf(new Kl({map:Cf(),color:v.color,transparent:!0,blending:Ro,depthWrite:!1,opacity:.32}));P.scale.setScalar(.8),P.position.y=.18,T.add(P),w.add(T);const B={def:v,group:T,glow:P,mats:I,baseY:m,phase:Math.random()*6.28,scene:w};return n.push(B),B}function c(v){v.scene.remove(v.group),v.group.traverse(m=>{m.isMesh&&m.geometry.dispose()});const p=n.indexOf(v);p>=0&&n.splice(p,1)}function l(v,p,m){const x=[];for(let w=0;w<14;w++){const T=new nf(new Kl({map:Cf(),color:m,transparent:!0,blending:Ro,depthWrite:!1,opacity:1})),L=Math.random()*Math.PI*2,I=.6+Math.random()*1.4;T.position.copy(p),T.scale.setScalar(.14+Math.random()*.1),T.userData.v=new D(Math.cos(L)*(.6+Math.random()),I,Math.sin(L)*(.6+Math.random())),v.add(T),x.push(T)}s.push({sprites:x,life:0})}function d(v){const p=v.group.position.clone();p.y+=.25;const m=v.scene,x=v.def.color;c(v),l(m,p,x),X2(e.size),e.has(v.def.id)||e.add(v.def.id),i&&i(v.def,e.size),e.size>=Sr&&!r&&(r=!0,t&&t())}function u(v,p){Ma.filter(m=>m.street).forEach(m=>{if(e.has(m.id))return;const x=p.places.get(m.street.near);if(!x)return;const w=x.entrance.x-x.center.x,T=x.entrance.z-x.center.z,L=Math.hypot(w,T)||1,I=w/L,P=T/L,B=x.entrance.x+I*2.6-P*m.street.side*3.4,Q=x.entrance.z+P*2.6+I*m.street.side*3.4,_=(p.heightAt(B,Q)||0)+.78;a(m,B,_,Q,v)})}function h(v,p){Ma.filter(m=>m.place===v).forEach(m=>{if(e.has(m.id)||n.some(L=>L.def.id===m.id))return;const x=p.bounds,w=m.side*Math.max(1.2,x.maxX-1.9),T=x.minZ+m.depth*(x.maxZ-x.minZ);a(m,w,.78,T,p.scene)})}function f(v,p,m){o+=v;for(let x=n.length-1;x>=0;x--){const w=n[x];if(!(w.scene===m))continue;w.group.position.y=w.baseY+Math.sin(o*1.7+w.phase)*.07,w.group.rotation.y+=v*.9;const L=.55+.45*Math.sin(o*2.4+w.phase);w.glow.scale.setScalar(.72+L*.3),w.glow.material.opacity=.22+L*.22;for(const B of w.mats)B.emissiveIntensity=.34+L*.42;const I=w.group.position.x-p.x,P=w.group.position.z-p.z;I*I+P*P<1.15*1.15&&d(w)}for(let x=s.length-1;x>=0;x--){const w=s[x];w.life+=v;const T=w.life/.85;for(const L of w.sprites)L.position.addScaledVector(L.userData.v,v),L.userData.v.y-=v*2.2,L.material.opacity=Math.max(0,1-T);if(T>=1){for(const L of w.sprites)L.parent&&L.parent.remove(L),L.material.dispose();s.splice(x,1)}}}function g(v){e.clear(),(v||[]).forEach(p=>e.add(p));for(let p=n.length-1;p>=0;p--)e.has(n[p].def.id)&&c(n[p]);r=e.size>=Sr}return{addStreet:u,addInterior:h,update:f,setFound:g,get found(){return e},get count(){return e.size},get items(){return Ma},live:n}}function Y2(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#2c5a72"),e.addColorStop(.5,"#356c85"),e.addColorStop(1,"#2a5468"),t.fillStyle=e,t.fillRect(0,0,256,256);for(let s=0;s<90;s++){const o=Math.random()*256,r=20+Math.random()*90,a=Math.random()*256;t.fillStyle=`rgba(255, 214, 160, ${.03+Math.random()*.09})`,t.fillRect(a,o,r,1.5+Math.random()*1.5)}const n=new on(i);return n.colorSpace=Se,n.wrapS=n.wrapT=Ke,n.repeat.set(18,18),n}function $2(){const i=new Jt,t=new pe({color:7031342,roughness:.85}),e=new pe({color:14272676,roughness:.8}),n=new pe({color:15918797,roughness:.95,side:nn,emissive:16767392,emissiveIntensity:.12}),s=new y(new J(2.2,.62,5.4),t);s.position.y=.2,i.add(s),[-1,1].forEach(f=>{const g=new y(new Xn(1.05,1.6,8,1,!1,0,Math.PI),t);g.rotation.x=-Math.PI/2,g.rotation.y=Math.PI/2,g.position.set(0,.2,f*3.4),i.add(g)});const o=new y(new J(1.9,.08,5),e);o.position.y=.52,i.add(o),[-1,1].forEach(f=>{const g=new y(new J(.1,.16,5.2),e);g.position.set(f*1.1,.6,0),i.add(g)});const r=new y(new ft(.06,.08,6.4,8),t);r.position.set(0,3.6,-.6),i.add(r);const a=new y(new ft(.045,.045,4.6,6),t);a.position.set(0,5.2,-.9),a.rotation.z=.42,a.rotation.x=-.12,i.add(a);const c=new y(new Sn,n),l=new Sn;l.setAttribute("position",new Je([0,6,-1.1,0,1.3,-1.6,-2,2.4,-1],3)),l.setIndex([0,1,2]),l.computeVertexNormals(),c.geometry=l,i.add(c);const d=new y(new qt(.14,10,8),new pe({color:16769968,emissive:16757575,emissiveIntensity:1.4}));d.position.set(0,1.5,-3),i.add(d);const u=new y(new ft(.04,.04,.9,6),t);u.position.set(0,1,-3),i.add(u);const h=new Mn(16763274,8,9,2);return h.position.set(0,1.6,-3),i.add(h),i}function K2({scene:i,dockX:t,groundHeight:e=0}){const n=new y(new Ue(300,340),new pe({map:Y2(),roughness:.35,metalness:.25,color:10405592}));n.rotation.x=-Math.PI/2,n.position.set(t+140,e-.35,0),i.add(n);const s=new pe({color:12428926,roughness:1}),o=new y(new J(4,1.1,60),s);o.position.set(t-2,e-.2,0),i.add(o);const r=new pe({color:8018490,roughness:.95}),a=new y(new J(14,.25,3.2),r);a.position.set(t+5,e+.35,0),i.add(a);for(let v=0;v<4;v++)[-1,1].forEach(p=>{const m=new y(new ft(.13,.13,1.6,7),r);m.position.set(t+1.5+v*4,e+.1,p*1.5),i.add(m)});const c=$2();c.visible=!1,i.add(c);const l=new vp([new D(t+8,0,0),new D(t+26,0,6),new D(t+48,0,-18),new D(t+40,0,-52),new D(t+10,0,-46),new D(t+2,0,-8),new D(t+8,0,0)]);let d=0,u=!1;const h=42,f=new D,g=new D;return{get active(){return u},get dock(){return{x:t+5,z:0}},start(){u=!0,d=0,c.visible=!0,c.position.copy(l.getPoint(0)),c.position.y=e-.18},stop(){u=!1,c.visible=!1},update(v,p,m){if(!u)return null;d=Math.min(1,d+v/h),l.getPoint(d,f),l.getPoint(Math.min(1,d+.002),g),c.position.set(f.x,e-.18+Math.sin(performance.now()/900)*.04,f.z);const x=Math.atan2(g.x-f.x,g.z-f.z);c.rotation.y=x,c.rotation.z=Math.sin(performance.now()/1400)*.012;const w=new D(Math.sin(x),0,Math.cos(x)),T=c.position.y+.56;return p.position.set(f.x+w.x*.6,T,f.z+w.z*.6),p.rotation.y=x,m&&(m.position.set(f.x-w.x*1.1+w.z*.5,T,f.z-w.z*1.1-w.x*.5),m.rotation.y=x),d>=1?(u=!1,c.visible=!1,{done:!0}):{done:!1,progress:d}}}}await document.fonts.load("700 64px Tajawal").catch(()=>{});const Ze=i=>document.getElementById(i),Rp="emyworld3d.save.v1",Hi=i=>Number(i).toLocaleString("ar-EG",{useGrouping:!1}),ce={coins:0,love:0,stopsDone:0,visited:[],found:[],inside:null,introSeen:!1};let ur=!1;const Fo=Ze("game"),Ai=new wx({canvas:Fo,antialias:!0,powerPreference:"high-performance"});Ai.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));Ai.setSize(window.innerWidth,window.innerHeight);Ai.outputColorSpace=Se;Ai.toneMapping=zf;Ai.toneMappingExposure=1.12;Ai.shadowMap.enabled=!0;Ai.shadowMap.type=Of;const zn=new Bn(58,window.innerWidth/window.innerHeight,.1,500),Ye=new ud;Ye.background=new ae(16238224);Ye.fog=new Ar(16238224,110,420);const vr=new D(-.62,.3,-.72).normalize(),Cp=new y(new qt(320,32,20),new bi({side:kn,depthWrite:!1,uniforms:{top:{value:new ae(3878758)},mid:{value:new ae(13197662)},low:{value:new ae(16758906)},bot:{value:new ae(16769200)},sunDir:{value:vr}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      }`}));Ye.add(Cp);const Ua=new y(new Xi(7,32),new Ve({color:16774351,transparent:!0,opacity:.95,fog:!1,depthWrite:!1})),Na=new y(new Xi(15,32),new Ve({color:16756838,transparent:!0,opacity:.16,fog:!1,depthWrite:!1,blending:Ro}));Ua.renderOrder=-2;Na.renderOrder=-3;Ye.add(Na);Ye.add(Ua);const Z2=new vd(16769725,11044703,1.75);Ye.add(Z2);const Pn=new yd(16761466,2.4);Pn.position.copy(vr).multiplyScalar(90);Pn.castShadow=!0;Pn.shadow.mapSize.set(1024,1024);Pn.shadow.camera.left=-42;Pn.shadow.camera.right=42;Pn.shadow.camera.top=42;Pn.shadow.camera.bottom=-42;Pn.shadow.camera.near=1;Pn.shadow.camera.far=220;Pn.shadow.bias=-8e-4;Pn.shadow.normalBias=.04;Ye.add(Pn);Ye.add(Pn.target);const Pp=new yd(10467040,.5);Pp.position.set(30,18,40);Ye.add(Pp);const Ip=new yd(16760970,.95);Ip.position.set(34,26,88);Ye.add(Ip);const Zl=new Jt,J2=new Ve({color:8215122,fog:!0}),Pf=new Ve({color:6702399,fog:!0});for(let i=0;i<120;i++){const t=i/120*Math.PI*2+.11;if(Math.abs(Math.sin(t))<.2)continue;const e=260+i*29%9*18,n=8+i*37%22,s=9+i*13%16,o=new y(new J(s,n,s),i%3===0?Pf:J2);if(o.position.set(Math.cos(t)*e,n/2-1.5,Math.sin(t)*e),o.rotation.y=-t,Zl.add(o),i%7===0){const r=new y(new ft(.9,1.5,n+14,8),Pf);r.position.set(Math.cos(t)*e+6,(n+14)/2-1.5,Math.sin(t)*e),Zl.add(r)}}Ye.add(Zl);const en=C2(Ye),Xs=q2({onPick:(i,t)=>{ce.found.push(i.id),vs(),Qn(),qi(`وجدت ${i.name} — ${Hi(t)} من ${Hi(Sr)}`,3e3)},onAllFound:()=>{ce.unlockedRide=!0,Qn(),qi("لقيت التلاتة عشر كلهم! الفلوكة بقت مستنياك عند المرسى",5200)}});function Ed(i,{cast:t=!0}={}){i.traverse(e=>{if(!e.isMesh||e.name==="ground")return;(Array.isArray(e.material)?e.material:[e.material]).some(s=>s&&s.isMeshStandardMaterial)&&(e.castShadow=t,e.receiveShadow=!0)})}Ed(Ye);await Promise.race([en.ready,new Promise(i=>setTimeout(i,5e3))]);Xs.addStreet(Ye,en);let Jl=-1/0;en.places.forEach(i=>{Jl=Math.max(Jl,i.center.x)});const br=K2({scene:Ye,dockX:Jl+18}),Ot=Ap({height:1.49,girl:!1,skin:15318679,hair:4861984,top:8366296,lower:4082795,shoe:6243376}),ge=Ap({height:1.42,girl:!0,skin:15977124,hair:5978662,top:15312814,lower:15312814,shoe:8014386,bag:9133628,hairLength:.15});Ye.add(Ot.root);Ye.add(ge.root);Ed(Ot.root);Ed(ge.root);const Fa=Math.PI/2,wi=new D(-20,.06,0);Ot.root.position.copy(wi);Ot.root.rotation.y=Fa;ge.root.position.set(wi.x+1.2,.12,wi.z+1.6);const ks=new Jt,qa=new y(new Rn(1.6,.1,8,30),new Ve({color:16767370,transparent:!0,opacity:.95}));qa.rotation.x=-Math.PI/2;qa.position.y=.16;const Td=new y(new ft(.8,.8,8,14,1,!0),new Ve({color:16767370,transparent:!0,opacity:.14,side:nn,depthWrite:!1}));Td.position.y=4;ks.add(qa,Td);Ye.add(ks);const we={yaw:Fa+Math.PI,pitch:.33,dist:10.5},sn=new D(wi.x,1.2,wi.z);let Lp=-10,To="third";const hi=new URLSearchParams(location.search);if(hi.has("px")){const i=parseFloat(hi.get("px")),t=parseFloat(hi.get("pz")),e=en.heightAt(i,t);Ot.root.position.set(i,e,t),ge.root.position.set(i+1.3,e,t+1.7),we.yaw=parseFloat(hi.get("yaw")||"0"),we.pitch=parseFloat(hi.get("pitch")||"0.33"),we.dist=parseFloat(hi.get("dist")||"10.5"),sn.set(i,1.2,t),hi.has("pyaw")&&(Ot.root.rotation.y=parseFloat(hi.get("pyaw")))}const If=hi.has("pyaw")?parseFloat(hi.get("pyaw")):null;function ol(i){for(const t of en.colliders)if(i.x>t.minX-.4&&i.x<t.maxX+.4&&i.z>t.minZ-.4&&i.z<t.maxZ+.4)return!0;return!1}const da={x:-14.45,z:-28.2},j2={living:{pos:[.2,1.55,1.9],target:[0,1.05,-6.2]},living_back:{pos:[5,1.55,-2.4],target:[-2,1.1,-6.6]},bedroom:{pos:[1.6,1.5,-10.7],target:[-5.2,1,-11.3]},bedroom_back:{pos:[-7,1.5,-7.6],target:[1,1.05,-11.8]},kitchen:{pos:[1.9,1.55,-7.9],target:[7.4,.95,-10.9]},kitchen_back:{pos:[6.2,1.55,-13.3],target:[2.2,1,-8.2]}};window.__views=Object.fromEntries(Object.entries(j2).map(([i,t])=>[i,{pos:[t.pos[0]+da.x,t.pos[1],t.pos[2]+da.z],target:[t.target[0]+da.x,t.target[1],t.target[2]+da.z]}]));window.__setView=i=>{const t=window.__views[i];return t?(window.__freeCam=t,i):"no view named "+i+"; have "+Object.keys(window.__views).join(",")};window.__clearView=()=>(window.__freeCam=null,"follow");function Q2(i){if(window.__freeCam){const r=window.__freeCam;zn.position.set(r.pos[0],r.pos[1],r.pos[2]),zn.lookAt(r.target[0],r.target[1],r.target[2]),Ot.root.visible=!0;return}if(To==="first"){const r=Ot.root.position.clone();r.y+=1.62;const a=new D(Math.sin(Ot.root.rotation.y),0,Math.cos(Ot.root.rotation.y));r.addScaledVector(a,.14),zn.position.copy(r);const c=new D(-Math.sin(we.yaw)*Math.cos(we.pitch),-Math.sin(we.pitch),-Math.cos(we.yaw)*Math.cos(we.pitch));zn.lookAt(r.clone().add(c)),Ot.root.visible=!1;return}Ot.root.visible=!0;const t=(en.interiors||[]).find(r=>sn.x>r.minX&&sn.x<r.maxX&&sn.z>r.minZ&&sn.z<r.maxZ),e=t?Math.min(we.dist,4.4):we.dist,n=new D(Math.sin(we.yaw)*Math.cos(we.pitch),Math.sin(we.pitch),Math.cos(we.yaw)*Math.cos(we.pitch)).multiplyScalar(e);let s=sn.clone().add(n);if(Gs==="street"){const r=n.clone().normalize();let a=null;for(let c=.22;c<=1.0001;c+=.04){const l=sn.clone().add(r.clone().multiplyScalar(e*c));if(ol(l))break;a=l}a?s=a:(s=sn.clone().add(r.clone().multiplyScalar(e*.22)),s.y=sn.y+.9)}if(s.y=Math.max(s.y,1),t&&(s.x=ki.clamp(s.x,t.minX+.45,t.maxX-.45),s.z=ki.clamp(s.z,t.minZ+.45,t.maxZ-.45),s.y=Math.min(s.y,t.ceilY-.3)),Gs==="interior"&&gi){const r=gi.bounds,a=ki.clamp(s.x,r.minX+.4,r.maxX-.4),c=ki.clamp(s.z,r.minZ+.4,r.maxZ-.4),l=Math.hypot(s.x-a,s.z-c);s.x=a,s.z=c,s.y=Math.min(s.y+l*.45,3.9)}if(ol(s)){const r=s.clone().sub(sn),a=r.length();if(a>.001){r.divideScalar(a);for(let c=a;c>.5;c-=.15){const l=sn.clone().add(r.clone().multiplyScalar(c));if(!ol(l)){s=l;break}}}}const o=1-Math.pow(.0015,i);zn.position.lerp(s,o),zn.lookAt(sn)}const Gi={x:0,y:0,active:!1},ui=new Set,Ao=Ze("joyBase"),ty=Ze("joyKnob");let Oa=null,jl={x:0,y:0};const dr=46;function Dp(i,t){ty.style.transform=`translate(${i}px, ${t}px)`}Ao.addEventListener("pointerdown",i=>{Oa=i.pointerId;const t=Ao.getBoundingClientRect();jl={x:t.left+t.width/2,y:t.top+t.height/2},Ao.setPointerCapture(i.pointerId),Np(i),i.preventDefault()});Ao.addEventListener("pointermove",i=>{i.pointerId===Oa&&Np(i)});function Up(i){i.pointerId===Oa&&(Oa=null,Gi.x=0,Gi.y=0,Gi.active=!1,Dp(0,0))}Ao.addEventListener("pointerup",Up);Ao.addEventListener("pointercancel",Up);function Np(i){let t=i.clientX-jl.x,e=i.clientY-jl.y;const n=Math.hypot(t,e);n>dr&&(t=t/n*dr,e=e/n*dr),Dp(t,e),Gi.x=t/dr,Gi.y=-e/dr,Gi.active=!0}let Er=null,Sa={x:0,y:0};Fo.addEventListener("pointerdown",i=>{Er=i.pointerId,Sa={x:i.clientX,y:i.clientY},Fo.setPointerCapture(i.pointerId)});Fo.addEventListener("pointermove",i=>{if(i.pointerId!==Er)return;const t=i.clientX-Sa.x,e=i.clientY-Sa.y;Sa={x:i.clientX,y:i.clientY},we.yaw-=t*.006,we.pitch=ki.clamp(we.pitch+e*.004,.08,1),Lp=performance.now()/1e3});Fo.addEventListener("pointerup",i=>{i.pointerId===Er&&(Er=null)});Fo.addEventListener("pointercancel",()=>{Er=null});window.addEventListener("keydown",i=>ui.add(i.key.toLowerCase()));window.addEventListener("keyup",i=>ui.delete(i.key.toLowerCase()));function ey(i,t,e){for(const n of e){const s=n.minX-t,o=n.maxX+t,r=n.minZ-t,a=n.maxZ+t;if(i.x>s&&i.x<o&&i.z>r&&i.z<a){const c=i.x-s,l=o-i.x,d=i.z-r,u=a-i.z,h=Math.min(c,l,d,u);h===c?i.x=s:h===l?i.x=o:h===d?i.z=r:i.z=a}}}let Lf=null;function qi(i,t=3600){const e=Ze("toast");e.textContent=i,e.classList.remove("hidden"),clearTimeout(Lf),Lf=setTimeout(()=>e.classList.add("hidden"),t)}function vs(){Ze("coins").textContent=Hi(ce.coins),Ze("stops").textContent=`محطة ${Hi(ce.stopsDone)} / ١٣`;const i=ce.love>=15?3:ce.love>=10?2:ce.love>=5?1:0;Ze("love").textContent=`القرب: ${yi.loveTiers[i]}`,Ze("found").textContent=`${Hi(ce.found.length)} / ${Hi(Sr)}`}function ms(i,t){const e=Ze("actionBtn");if(!i){e.classList.add("hidden"),e.onclick=null;return}e.textContent=i,e.classList.remove("hidden"),e.onclick=t}function Qn(){if(ur)try{localStorage.setItem(Rp,JSON.stringify({v:1,coins:ce.coins,love:ce.love,stopsDone:ce.stopsDone,visited:ce.visited,found:ce.found,x:Ot.root.position.x,z:Ot.root.position.z,inside:ce.inside,cam:To,introSeen:ce.introSeen,savedAt:Date.now()}))}catch{}}function ny(){try{const i=localStorage.getItem(Rp);if(!i)return null;const t=JSON.parse(i);return!t||t.v!==1?null:t}catch{return null}}function iy(i){ce.coins=i.coins||0,ce.love=i.love||0,ce.stopsDone=i.stopsDone||0,ce.visited=Array.isArray(i.visited)?i.visited.slice():[],ce.found=Array.isArray(i.found)?i.found.slice():[],Xs.setFound(ce.found),ce.introSeen=!!i.introSeen,i.cam&&Op(i.cam,!0),typeof i.x=="number"&&typeof i.z=="number"&&(Ot.root.position.set(i.x,en.heightAt(i.x,i.z),i.z),ge.root.position.set(i.x+1.2,en.heightAt(i.x+1.2,i.z+1.4),i.z+1.4),sn.set(i.x,1.2,i.z)),vs(),i.inside&&Sd(i.inside)&&Rd(i.inside,!0)}function sy(){ce.coins=0,ce.love=0,ce.stopsDone=0,ce.visited=[],ce.found=[],Xs.setFound([]),Ot.root.position.copy(wi),ge.root.position.set(wi.x+1.2,.12,wi.z+1.6),sn.set(wi.x,1.2,wi.z),Ot.root.rotation.y=Fa,we.yaw=Fa+Math.PI,vs()}function Df({title:i,lines:t=[],buttons:e=[]}){Ze("ovTitle").textContent=i;const n=Ze("ovLines");n.innerHTML="",t.forEach(o=>{const r=document.createElement("p");r.className="line",r.textContent=o,n.appendChild(r)});const s=Ze("ovButtons");s.innerHTML="",e.forEach(o=>{const r=document.createElement("button");r.className=o.cls||"primary",r.textContent=o.label,r.onclick=o.onClick,s.appendChild(r)}),Ze("overlay").classList.remove("hidden")}function ha(){Ze("overlay").classList.add("hidden")}function oy(){const i=Ze("placesList");i.innerHTML="";let t=null,e=null;if(ce.inside)t=ce.inside,e="in";else{let s=1/0;ps.forEach(o=>{const r=en.places.get(o.id);if(!r)return;const a=Math.hypot(r.entrance.x-Ot.root.position.x,r.entrance.z-Ot.root.position.z);a<s&&(s=a,t=o.id)}),e=s<3?"in":"near"}let n=null;if(ps.forEach(s=>{const o=s.id===t,r=document.createElement("button");r.className="place-item"+(ce.visited.includes(s.id)?" done":"")+(o?e==="in"?" here":" near":""),o&&(n=r);const a=document.createElement("span");if(a.textContent=s.name,o){const l=document.createElement("span");l.className="hereTag",l.textContent=e==="in"?"إنت هنا":"أقرب مكان ليك",a.appendChild(l)}const c=document.createElement("span");c.className="num",c.textContent=s.tour?Hi(s.tour):"•",r.appendChild(a),r.appendChild(c),r.onclick=()=>{Ze("placesPanel").classList.add("hidden"),ce.inside&&Ya(!0);const l=en.places.get(s.id);Ot.root.position.set(l.entrance.x,en.heightAt(l.entrance.x,l.entrance.z),l.entrance.z),ge.root.position.set(l.entrance.x+1.5,.12,l.entrance.z+1.6),sn.set(l.entrance.x,1.2,l.entrance.z),Ad(l,l.entrance.x,l.entrance.z),qi(s.blurb,5200),Qn()},i.appendChild(r)}),n){const s=i.getBoundingClientRect(),o=n.getBoundingClientRect();(o.top<s.top||o.bottom>s.bottom)&&(i.scrollTop+=o.top-s.top-i.clientHeight/2+o.height/2)}}Ze("placesBtn").onclick=()=>{Ze("placesPanel").classList.remove("hidden"),oy()};Ze("closePlaces").onclick=()=>Ze("placesPanel").classList.add("hidden");const rl=new Map;let gi=null,Gs="street";function Ad(i,t,e){const n=i.center.x-t,s=i.center.z-e;!n&&!s||(Ot.root.rotation.y=Math.atan2(n,s),we.yaw=Math.atan2(-n,-s))}function Rd(i,t=!1){const e=Sd(i);if(!e)return;if(!rl.has(i)){const s=G2(e);Xs.addInterior(i,s),rl.set(i,s)}const n=rl.get(i);gi=n,Gs="interior",ce.inside=i,Ye.remove(Ot.root),Ye.remove(ge.root),Ye.remove(ks),n.scene.add(Ot.root),n.scene.add(ge.root),Ot.root.position.set(0,0,1.6),Ot.root.rotation.y=Math.PI,ge.root.position.set(1.7,0,2.7),sn.set(0,1.6,1.6),we.dist=n.camDist||11,we.yaw=0,we.pitch=.33,Ze("exitBtn").classList.remove("hidden"),ms(null),t||qi(e.blurb,4200),Qn()}function Ya(i=!1){const t=ce.inside;if(!t)return;const e=en.places.get(t);gi.scene.remove(Ot.root),gi.scene.remove(ge.root),Ye.add(Ot.root),Ye.add(ge.root),Ye.add(ks),Ot.root.position.set(e.entrance.x,en.heightAt(e.entrance.x,e.entrance.z),e.entrance.z+2.2),ge.root.position.set(e.entrance.x+1.5,.12,e.entrance.z+2.4),sn.set(e.entrance.x,1.2,e.entrance.z),Ad(e,e.entrance.x,e.entrance.z+2.2),we.dist=11,Gs="street",ce.inside=null,gi=null,Ze("exitBtn").classList.add("hidden"),ms(null),i||Qn()}Ze("exitBtn").onclick=()=>Ya(!1);function Fp(){br.active||(Gs==="interior"&&Ya(!0),br.start(),we.yaw=-Math.PI/2,we.pitch=.26,we.dist=9.5,qi("الفلوكة بقت ليك — اتفرج على البلد من المية",4600))}function ry(){const i=en.places.get("nile");i&&(Ot.root.position.set(i.entrance.x,en.heightAt(i.entrance.x,i.entrance.z),i.entrance.z+2.2),ge.root.position.set(i.entrance.x+1.5,.12,i.entrance.z+2.4),sn.set(i.entrance.x,1.2,i.entrance.z),Ad(i,i.entrance.x,i.entrance.z+2.2),we.dist=11,qi("وصلنا المرسى تاني",3600),Qn())}function Op(i,t){To=i==="first"?"first":"third",Ot.root.visible=To==="third",Ze("camBtn").textContent=To==="third"?"أول شخص":"خلف الشخص",t||Qn()}Ze("camBtn").onclick=()=>Op(To==="third"?"first":"third",!1);function ay(){return l2.find(i=>!ce.visited.includes(i.id))||null}function cy(i){if(ce.visited.includes(i.id))return;ce.visited.push(i.id),ce.stopsDone=ce.visited.length,ce.coins+=5,vs();const t=13-ce.stopsDone;qi(`محطة ${Hi(i.tour)}: ${i.name} — ٥ عملات${t>0?` · فاضل ${Hi(t)}`:" · خلصت الجولة!"}`,4200),Qn()}const ds=new D;let Uf=0,ua=0,al=0;function Bp(){let i=Gi.x,t=Gi.y,e=Math.hypot(i,t);return e<.12&&(i=(ui.has("d")||ui.has("arrowright")?1:0)-(ui.has("a")||ui.has("arrowleft")?1:0),t=(ui.has("w")||ui.has("arrowup")?1:0)-(ui.has("s")||ui.has("arrowdown")?1:0),e=Math.hypot(i,t)),{ix:i,iy:t,mag:e}}function xr(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}function ba(i,t,e,n,s,o){i.root.position.x+=t.x*e*n,i.root.position.z+=t.z*e*n,ey(i.root.position,.34,s),i.root.position.y=o(i.root.position.x,i.root.position.z);const r=Math.atan2(t.x,t.z);i.root.rotation.y=xr(i.root.rotation.y,r,Math.min(1,n*12))}function ly(i){const{ix:t,iy:e,mag:n}=Bp(),s=n>.12;let o=!1;if(s){const l=t/n,d=e/n,u=new D(-Math.sin(we.yaw),0,-Math.cos(we.yaw)),h=new D(Math.cos(we.yaw),0,-Math.sin(we.yaw));ds.copy(u).multiplyScalar(d).add(h.clone().multiplyScalar(l)).normalize(),o=n>.86||ui.has("shift");const f=o?5.2:2.3;ba(Ot,ds,f,i,en.colliders,en.heightAt),Ot.play(o?"run":"walk"),Ot.mixer.timeScale=ki.clamp(f/(o?3.23:1.6),.7,1.9),al+=f*i,performance.now()/1e3-Lp>1.1&&(we.yaw=xr(we.yaw,Ot.root.rotation.y+Math.PI,Math.min(1,i*1.4)));const g=new D(-ds.x,0,-ds.z).multiplyScalar(.35),v=new D(ds.z,0,-ds.x).multiplyScalar(.5),p=Ot.root.position.clone().add(g).add(v),m=p.clone().sub(ge.root.position);m.y=0;const x=m.length();if(x>14)ge.root.position.set(p.x,Ot.root.position.y,p.z),ge.play("idle");else if(x>.35){const w=m.normalize(),T=Math.min(f*1.15,6.2);ba(ge,w,T,i,en.colliders,en.heightAt),ge.play(o?"run":"walk"),ge.mixer.timeScale=ge.current==="run"?1.05:.95+Math.min(n,1)*.35}else ge.play("idle"),ge.root.rotation.y=xr(ge.root.rotation.y,Ot.root.rotation.y,Math.min(1,i*4));ua+=i,ua>17&&(ua=0,qi(yi.emyLines[Uf%yi.emyLines.length],4200),Uf+=1)}else{Ot.play("idle");const l=new D(Math.sin(Ot.root.rotation.y),0,Math.cos(Ot.root.rotation.y)),d=Ot.root.position.clone().add(l.clone().multiplyScalar(-.35)).add(new D(l.z,0,-l.x).multiplyScalar(.5)),u=d.clone().sub(ge.root.position);u.y=0;const h=u.length();if(h>8)ge.root.position.set(d.x,Ot.root.position.y,d.z),ge.root.rotation.y=Ot.root.rotation.y,ge.play("idle");else if(h>.26){const f=u.normalize();ba(ge,f,1.9,i,en.colliders,en.heightAt),ge.play("walk"),ge.mixer.timeScale=1.15}else ge.play("idle"),ge.root.rotation.y=xr(ge.root.rotation.y,Ot.root.rotation.y,Math.min(1,i*4));ua=0}sn.lerp(new D(Ot.root.position.x,Ot.root.position.y+1.25,Ot.root.position.z),Math.min(1,i*8));const r=ay();if(r){const l=en.places.get(r.id);ks.position.set(l.entrance.x,.12,l.entrance.z);const d=1+Math.sin(al*1.6)*.06;qa.scale.setScalar(d),Td.material.opacity=.1+Math.sin(al*1.6)*.03,ks.visible=!0}else ks.visible=!1;let a=null,c=1e9;for(const l of ps){const d=en.places.get(l.id),u=Math.hypot(d.entrance.x-Ot.root.position.x,d.entrance.z-Ot.root.position.z);u<12&&u<c&&(c=u,a={place:l,spot:d})}a?(c<9&&cy(a.place),a.place.id==="villa"?ms(null):ms(a.place.enterLabel,()=>Rd(a.place.id))):ms(null),Xs.update(i,Ot.root.position,Ye),en.update(i)}function dy(i){const{ix:t,iy:e,mag:n}=Bp();if(n>.12){const c=t/n,l=e/n,d=new D(-Math.sin(we.yaw),0,-Math.cos(we.yaw)),u=new D(Math.cos(we.yaw),0,-Math.sin(we.yaw));ds.copy(d).multiplyScalar(l).add(u.clone().multiplyScalar(c)).normalize();const h=2.4,f=Ot.root.position.clone();ba(Ot,ds,h,i,[],()=>0);const g=gi.bounds;Ot.root.position.x=ki.clamp(Ot.root.position.x,g.minX,g.maxX),Ot.root.position.z=ki.clamp(Ot.root.position.z,g.minZ,g.maxZ-1.6),Ot.play("walk"),Ot.mixer.timeScale=ki.clamp(h/1.6,.7,1.9);const v=f.clone().sub(ge.root.position);if(v.y=0,v.length()>.5){const p=v.normalize();ge.root.position.addScaledVector(p,Math.min(h*1.1,4)*i),ge.root.rotation.y=xr(ge.root.rotation.y,Math.atan2(p.x,p.z),Math.min(1,i*10)),ge.play("walk")}else ge.play("idle")}else Ot.play("idle"),ge.play("idle");sn.lerp(new D(Ot.root.position.x,Ot.root.position.y+1.15,Ot.root.position.z),Math.min(1,i*8));const o=gi.hotspot,r=Math.hypot(Ot.root.position.x-o.x,Ot.root.position.z-o.z),a=Sd(ce.inside);r<o.r+.8?ce.inside==="nile"&&ce.found.length>=Sr?ms("اركب الفلوكة",()=>Fp()):ms(a.hotspotLabel,()=>{ce.coins+=2,ce.love+=1,vs(),qi(`${a.hotspotLabel} — +٢ عملة`,3200),Qn()}):ms(yi.exit,()=>Ya(!1)),Xs.update(i,Ot.root.position,gi.scene),gi.update(i)}const hy=new Kx;let Nf=!1;function zp(){const i=Math.min(hy.getDelta(),.05);if(br.active){const e=br.update(i,Ot.root,ge.root);sn.lerp(new D(Ot.root.position.x,Ot.root.position.y+1.15,Ot.root.position.z),Math.min(1,i*8)),Ot.play("idle"),ge.play("idle"),e&&e.done&&ry()}else Gs==="street"?ly(i):dy(i);If!==null&&(Ot.root.rotation.y=If),Q2(i),Ot.mixer.update(i),ge.mixer.update(i);const t=Ot.root.position;Pn.position.copy(t).addScaledVector(vr,90),Pn.target.position.copy(t),Pn.target.updateMatrixWorld(),Cp.position.copy(zn.position),Na.position.copy(zn.position).addScaledVector(vr,300),Ua.position.copy(zn.position).addScaledVector(vr,300),Na.lookAt(zn.position),Ua.lookAt(zn.position),Ai.render(Gs==="street"?Ye:gi.scene,zn),Nf||(Nf=!0,Ze("loading").classList.add("hidden"),uy()),requestAnimationFrame(zp)}function uy(){if(hi.has("px")){ha(),ce.introSeen=!0,ur=!0,vs();return}const i=ny();i&&i.introSeen?Df({title:yi.resume,lines:[],buttons:[{label:yi.resumeYes,cls:"primary",onClick:()=>{ha(),ur=!0,iy(i)}},{label:yi.resumeNo,cls:"ghost",onClick:()=>{ha(),sy(),ce.introSeen=!0,ur=!0,Qn()}}]}):Df({title:yi.title,lines:yi.intro,buttons:[{label:yi.start,cls:"primary",onClick:()=>{ha(),ce.introSeen=!0,ur=!0,Qn()}}]}),vs()}window.__dbg={player:Ot,emy:ge,cam:we,camera:zn,scene:Ye,renderer:Ai,input:Gi,enterPlace:Rd,collectibles:Xs,ride:br,startRide:Fp,state:ce,exitPlace:typeof exitPlace=="function"?exitPlace:null};window.addEventListener("resize",()=>{zn.aspect=window.innerWidth/window.innerHeight,zn.updateProjectionMatrix(),Ai.setSize(window.innerWidth,window.innerHeight)});document.addEventListener("visibilitychange",()=>{document.hidden&&Qn()});window.addEventListener("pagehide",Qn);vs();zp();
