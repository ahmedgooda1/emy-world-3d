(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Qc="169",mu=0,Dl=1,gu=2,ah=1,ch=2,bi=3,is=0,Ln=1,hn=2,ji=0,Qs=1,sr=2,Ul=3,Nl=4,_u=5,xs=100,vu=101,xu=102,yu=103,Mu=104,Su=200,wu=201,Eu=202,bu=203,oc=204,ac=205,Tu=206,Au=207,Ru=208,Cu=209,Pu=210,Iu=211,Lu=212,Du=213,Uu=214,cc=0,lc=1,dc=2,rr=3,hc=4,uc=5,fc=6,pc=7,lh=0,Nu=1,Fu=2,Qi=0,Ou=1,Bu=2,zu=3,dh=4,ku=5,Vu=6,Hu=7,hh=300,or=301,ar=302,mc=303,gc=304,ia=306,He=1e3,un=1001,_c=1002,Wn=1003,Gu=1004,to=1005,ni=1006,ma=1007,Ms=1008,Ii=1009,uh=1010,fh=1011,Vr=1012,tl=1013,Es=1014,Ti=1015,fr=1016,el=1017,nl=1018,cr=1020,ph=35902,mh=1021,gh=1022,si=1023,_h=1024,vh=1025,tr=1026,lr=1027,xh=1028,il=1029,yh=1030,sl=1031,rl=1033,Do=33776,Uo=33777,No=33778,Fo=33779,vc=35840,xc=35841,yc=35842,Mc=35843,Sc=36196,wc=37492,Ec=37496,bc=37808,Tc=37809,Ac=37810,Rc=37811,Cc=37812,Pc=37813,Ic=37814,Lc=37815,Dc=37816,Uc=37817,Nc=37818,Fc=37819,Oc=37820,Bc=37821,Oo=36492,zc=36494,kc=36495,Mh=36283,Vc=36284,Hc=36285,Gc=36286,Wu=2200,Xu=2201,qu=2202,Wo=2300,Wc=2301,ga=2302,Zs=2400,Js=2401,Xo=2402,ol=2500,Yu=2501,$u=3200,Ku=3201,Sh=0,Zu=1,Ji="",ve="srgb",os="srgb-linear",al="display-p3",sa="display-p3-linear",qo="linear",Ve="srgb",Yo="rec709",$o="p3",Ls=7680,Fl=519,Ju=512,ju=513,Qu=514,wh=515,tf=516,ef=517,nf=518,sf=519,Xc=35044,Ol="300 es",Ai=2e3,Ko=2001;class Ts{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bl=1234567;const Nr=Math.PI/180,dr=180/Math.PI;function di(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[t&255]+Mn[t>>8&255]+"-"+Mn[t>>16&15|64]+Mn[t>>24&255]+"-"+Mn[e&63|128]+Mn[e>>8&255]+"-"+Mn[e>>16&255]+Mn[e>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function dn(i,t,e){return Math.max(t,Math.min(e,i))}function cl(i,t){return(i%t+t)%t}function rf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function of(i,t,e){return i!==t?(e-i)/(t-i):0}function Fr(i,t,e){return(1-e)*i+e*t}function af(i,t,e,n){return Fr(i,t,1-Math.exp(-e*n))}function cf(i,t=1){return t-Math.abs(cl(i,t*2)-t)}function lf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function df(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function hf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function uf(i,t){return i+Math.random()*(t-i)}function ff(i){return i*(.5-Math.random())}function pf(i){i!==void 0&&(Bl=i);let t=Bl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function mf(i){return i*Nr}function gf(i){return i*dr}function _f(i){return(i&i-1)===0&&i!==0}function vf(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function xf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function yf(i,t,e,n,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),d=o((t+n)/2),u=r((t-n)/2),h=o((t-n)/2),f=r((n-t)/2),g=o((n-t)/2);switch(s){case"XYX":i.set(a*d,c*u,c*h,a*l);break;case"YZY":i.set(c*h,a*d,c*u,a*l);break;case"ZXZ":i.set(c*u,c*h,a*d,a*l);break;case"XZX":i.set(a*d,c*g,c*f,a*l);break;case"YXY":i.set(c*f,a*d,c*g,a*l);break;case"ZYZ":i.set(c*g,c*f,a*d,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ii(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Ss={DEG2RAD:Nr,RAD2DEG:dr,generateUUID:di,clamp:dn,euclideanModulo:cl,mapLinear:rf,inverseLerp:of,lerp:Fr,damp:af,pingpong:cf,smoothstep:lf,smootherstep:df,randInt:hf,randFloat:uf,randFloatSpread:ff,seededRandom:pf,degToRad:mf,radToDeg:gf,isPowerOfTwo:_f,ceilPowerOfTwo:vf,floorPowerOfTwo:xf,setQuaternionFromProperEuler:yf,normalize:Pe,denormalize:ii};class Lt{constructor(t=0,e=0){Lt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(dn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class de{constructor(t,e,n,s,r,o,a,c,l){de.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],d=n[4],u=n[7],h=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],y=s[4],b=s[7],P=s[2],R=s[5],C=s[8];return r[0]=o*v+a*x+c*P,r[3]=o*m+a*y+c*R,r[6]=o*p+a*b+c*C,r[1]=l*v+d*x+u*P,r[4]=l*m+d*y+u*R,r[7]=l*p+d*b+u*C,r[2]=h*v+f*x+g*P,r[5]=h*m+f*y+g*R,r[8]=h*p+f*b+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*o*d-e*a*l-n*r*d+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],u=d*o-a*l,h=a*c-d*r,f=l*r-o*c,g=e*u+n*h+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*l-d*n)*v,t[2]=(a*n-s*o)*v,t[3]=h*v,t[4]=(d*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(o*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(_a.makeScale(t,e)),this}rotate(t){return this.premultiply(_a.makeRotation(-t)),this}translate(t,e){return this.premultiply(_a.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const _a=new de;function Eh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Hr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mf(){const i=Hr("canvas");return i.style.display="block",i}const zl={};function Bo(i){i in zl||(zl[i]=!0,console.warn(i))}function Sf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function wf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ef(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const kl=new de().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Vl=new de().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Mr={[os]:{transfer:qo,primaries:Yo,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[ve]:{transfer:Ve,primaries:Yo,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[sa]:{transfer:qo,primaries:$o,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(Vl),fromReference:i=>i.applyMatrix3(kl)},[al]:{transfer:Ve,primaries:$o,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(Vl),fromReference:i=>i.applyMatrix3(kl).convertLinearToSRGB()}},bf=new Set([os,sa]),Ae={enabled:!0,_workingColorSpace:os,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!bf.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Mr[t].toReference,s=Mr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Mr[i].primaries},getTransfer:function(i){return i===Ji?qo:Mr[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(Mr[t].luminanceCoefficients)}};function er(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function va(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ds;class Tf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ds===void 0&&(Ds=Hr("canvas")),Ds.width=t.width,Ds.height=t.height;const n=Ds.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ds}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Hr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=er(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(er(e[n]/255)*255):e[n]=er(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Af=0;class bh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Af++}),this.uuid=di(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(xa(s[o].image)):r.push(xa(s[o]))}else r=xa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Tf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Rf=0;class wn extends Ts{constructor(t=wn.DEFAULT_IMAGE,e=wn.DEFAULT_MAPPING,n=un,s=un,r=ni,o=Ms,a=si,c=Ii,l=wn.DEFAULT_ANISOTROPY,d=Ji){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=di(),this.name="",this.source=new bh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new de,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case He:t.x=t.x-Math.floor(t.x);break;case un:t.x=t.x<0?0:1;break;case _c:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case He:t.y=t.y-Math.floor(t.y);break;case un:t.y=t.y<0?0:1;break;case _c:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=hh;wn.DEFAULT_ANISOTROPY=1;class Re{constructor(t=0,e=0,n=0,s=1){Re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],d=c[4],u=c[8],h=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(d-h)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,b=(f+1)/2,P=(p+1)/2,R=(d+h)/4,C=(u+v)/4,N=(g+m)/4;return y>b&&y>P?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=R/n,r=C/n):b>P?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=R/s,r=N/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=C/r,s=N/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(h-d)*(h-d));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(h-d)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Cf extends Ts{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ni,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new wn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new bh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ss extends Cf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Th extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Pf extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Wn,this.minFilter=Wn,this.wrapR=un,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ci{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],d=n[s+2],u=n[s+3];const h=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=u;return}if(a===1){t[e+0]=h,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||c!==h||l!==f||d!==g){let m=1-a;const p=c*h+l*f+d*g+u*v,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const P=Math.sqrt(y),R=Math.atan2(P,p*x);m=Math.sin(m*R)/P,a=Math.sin(a*R)/P}const b=a*x;if(c=c*m+h*b,l=l*m+f*b,d=d*m+g*b,u=u*m+v*b,m===1-a){const P=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=P,l*=P,d*=P,u*=P}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],u=r[o],h=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+d*u+c*f-l*h,t[e+1]=c*g+d*h+l*u-a*f,t[e+2]=l*g+d*f+a*h-c*u,t[e+3]=d*g-a*u-c*h-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),u=a(r/2),h=c(n/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=h*d*u+l*f*g,this._y=l*f*u-h*d*g,this._z=l*d*g+h*f*u,this._w=l*d*u-h*f*g;break;case"YXZ":this._x=h*d*u+l*f*g,this._y=l*f*u-h*d*g,this._z=l*d*g-h*f*u,this._w=l*d*u+h*f*g;break;case"ZXY":this._x=h*d*u-l*f*g,this._y=l*f*u+h*d*g,this._z=l*d*g+h*f*u,this._w=l*d*u-h*f*g;break;case"ZYX":this._x=h*d*u-l*f*g,this._y=l*f*u+h*d*g,this._z=l*d*g-h*f*u,this._w=l*d*u+h*f*g;break;case"YZX":this._x=h*d*u+l*f*g,this._y=l*f*u+h*d*g,this._z=l*d*g-h*f*u,this._w=l*d*u-h*f*g;break;case"XZY":this._x=h*d*u-l*f*g,this._y=l*f*u-h*d*g,this._z=l*d*g+h*f*u,this._w=l*d*u+h*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],d=e[6],u=e[10],h=n+a+u;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(n>a&&n>u){const f=2*Math.sqrt(1+n-a-u);this._w=(d-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>u){const f=2*Math.sqrt(1+a-n-u);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(dn(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+o*a+s*l-r*c,this._y=s*d+o*c+r*a-n*l,this._z=r*d+o*l+n*c-s*a,this._w=o*d-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,a),u=Math.sin((1-e)*d)/l,h=Math.sin(e*d)/l;return this._w=o*u+this._w*h,this._x=n*u+this._x*h,this._y=s*u+this._y*h,this._z=r*u+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),d=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+c*l+o*u-a*d,this.y=n+c*d+a*l-r*u,this.z=s+c*u+r*d-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ya.copy(this).projectOnVector(t),this.sub(ya)}reflect(t){return this.sub(ya.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(dn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ya=new L,Hl=new Ci;class Yr{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Zn):Zn.fromBufferAttribute(r,o),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),eo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(t.matrixWorld),this.union(eo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Sr),no.subVectors(this.max,Sr),Us.subVectors(t.a,Sr),Ns.subVectors(t.b,Sr),Fs.subVectors(t.c,Sr),Ui.subVectors(Ns,Us),Ni.subVectors(Fs,Ns),cs.subVectors(Us,Fs);let e=[0,-Ui.z,Ui.y,0,-Ni.z,Ni.y,0,-cs.z,cs.y,Ui.z,0,-Ui.x,Ni.z,0,-Ni.x,cs.z,0,-cs.x,-Ui.y,Ui.x,0,-Ni.y,Ni.x,0,-cs.y,cs.x,0];return!Ma(e,Us,Ns,Fs,no)||(e=[1,0,0,0,1,0,0,0,1],!Ma(e,Us,Ns,Fs,no))?!1:(io.crossVectors(Ui,Ni),e=[io.x,io.y,io.z],Ma(e,Us,Ns,Fs,no))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(_i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const _i=[new L,new L,new L,new L,new L,new L,new L,new L],Zn=new L,eo=new Yr,Us=new L,Ns=new L,Fs=new L,Ui=new L,Ni=new L,cs=new L,Sr=new L,no=new L,io=new L,ls=new L;function Ma(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){ls.fromArray(i,r);const a=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),c=t.dot(ls),l=e.dot(ls),d=n.dot(ls);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}const If=new Yr,wr=new L,Sa=new L;class ll{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):If.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;wr.subVectors(t,this.center);const e=wr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(wr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(wr.copy(t.center).add(Sa)),this.expandByPoint(wr.copy(t.center).sub(Sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const vi=new L,wa=new L,so=new L,Fi=new L,Ea=new L,ro=new L,ba=new L;class Lf{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wa.copy(t).add(e).multiplyScalar(.5),so.copy(e).sub(t).normalize(),Fi.copy(this.origin).sub(wa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(so),a=Fi.dot(this.direction),c=-Fi.dot(so),l=Fi.lengthSq(),d=Math.abs(1-o*o);let u,h,f,g;if(d>0)if(u=o*c-a,h=o*a-c,g=r*d,u>=0)if(h>=-g)if(h<=g){const v=1/d;u*=v,h*=v,f=u*(u+o*h+2*a)+h*(o*u+h+2*c)+l}else h=r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*c)+l;else h=-r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*c)+l;else h<=-g?(u=Math.max(0,-(-o*r+a)),h=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+h*(h+2*c)+l):h<=g?(u=0,h=Math.min(Math.max(-r,-c),r),f=h*(h+2*c)+l):(u=Math.max(0,-(o*r+a)),h=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+h*(h+2*c)+l);else h=o>0?-r:r,u=Math.max(0,-(o*h+a)),f=-u*u+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(wa).addScaledVector(so,h),f}intersectSphere(t,e){vi.subVectors(t.center,this.origin);const n=vi.dot(this.direction),s=vi.dot(vi)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),d>=0?(r=(t.min.y-h.y)*d,o=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,o=(t.min.y-h.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-h.z)*u,c=(t.max.z-h.z)*u):(a=(t.max.z-h.z)*u,c=(t.min.z-h.z)*u),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,n,s,r){Ea.subVectors(e,t),ro.subVectors(n,t),ba.crossVectors(Ea,ro);let o=this.direction.dot(ba),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Fi.subVectors(this.origin,t);const c=a*this.direction.dot(ro.crossVectors(Fi,ro));if(c<0)return null;const l=a*this.direction.dot(Ea.cross(Fi));if(l<0||c+l>o)return null;const d=-a*Fi.dot(ba);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ue{constructor(t,e,n,s,r,o,a,c,l,d,u,h,f,g,v,m){Ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,d,u,h,f,g,v,m)}set(t,e,n,s,r,o,a,c,l,d,u,h,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=d,p[10]=u,p[14]=h,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ue().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),o=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const h=o*d,f=o*u,g=a*d,v=a*u;e[0]=c*d,e[4]=-c*u,e[8]=l,e[1]=f+g*l,e[5]=h-v*l,e[9]=-a*c,e[2]=v-h*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const h=c*d,f=c*u,g=l*d,v=l*u;e[0]=h+v*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*u,e[5]=o*d,e[9]=-a,e[2]=f*a-g,e[6]=v+h*a,e[10]=o*c}else if(t.order==="ZXY"){const h=c*d,f=c*u,g=l*d,v=l*u;e[0]=h-v*a,e[4]=-o*u,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*d,e[9]=v-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const h=o*d,f=o*u,g=a*d,v=a*u;e[0]=c*d,e[4]=g*l-f,e[8]=h*l+v,e[1]=c*u,e[5]=v*l+h,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const h=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*d,e[4]=v-h*u,e[8]=g*u+f,e[1]=u,e[5]=o*d,e[9]=-a*d,e[2]=-l*d,e[6]=f*u+g,e[10]=h-v*u}else if(t.order==="XZY"){const h=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*d,e[4]=-u,e[8]=l*d,e[1]=h*u+v,e[5]=o*d,e[9]=f*u-g,e[2]=g*u-f,e[6]=a*d,e[10]=v*u+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Df,t,Uf)}lookAt(t,e,n){const s=this.elements;return On.subVectors(t,e),On.lengthSq()===0&&(On.z=1),On.normalize(),Oi.crossVectors(n,On),Oi.lengthSq()===0&&(Math.abs(n.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Oi.crossVectors(n,On)),Oi.normalize(),oo.crossVectors(On,Oi),s[0]=Oi.x,s[4]=oo.x,s[8]=On.x,s[1]=Oi.y,s[5]=oo.y,s[9]=On.y,s[2]=Oi.z,s[6]=oo.z,s[10]=On.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],d=n[1],u=n[5],h=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],y=n[7],b=n[11],P=n[15],R=s[0],C=s[4],N=s[8],K=s[12],_=s[1],w=s[5],D=s[9],U=s[13],O=s[2],k=s[6],F=s[10],X=s[14],V=s[3],ct=s[7],ft=s[11],gt=s[15];return r[0]=o*R+a*_+c*O+l*V,r[4]=o*C+a*w+c*k+l*ct,r[8]=o*N+a*D+c*F+l*ft,r[12]=o*K+a*U+c*X+l*gt,r[1]=d*R+u*_+h*O+f*V,r[5]=d*C+u*w+h*k+f*ct,r[9]=d*N+u*D+h*F+f*ft,r[13]=d*K+u*U+h*X+f*gt,r[2]=g*R+v*_+m*O+p*V,r[6]=g*C+v*w+m*k+p*ct,r[10]=g*N+v*D+m*F+p*ft,r[14]=g*K+v*U+m*X+p*gt,r[3]=x*R+y*_+b*O+P*V,r[7]=x*C+y*w+b*k+P*ct,r[11]=x*N+y*D+b*F+P*ft,r[15]=x*K+y*U+b*X+P*gt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],d=t[2],u=t[6],h=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*u-s*l*u-r*a*h+n*l*h+s*a*f-n*c*f)+v*(+e*c*f-e*l*h+r*o*h-s*o*f+s*l*d-r*c*d)+m*(+e*l*u-e*a*f-r*o*u+n*o*f+r*a*d-n*l*d)+p*(-s*a*d-e*c*u+e*a*h+s*o*u-n*o*h+n*c*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],u=t[9],h=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=u*m*l-v*h*l+v*c*f-a*m*f-u*c*p+a*h*p,y=g*h*l-d*m*l-g*c*f+o*m*f+d*c*p-o*h*p,b=d*v*l-g*u*l+g*a*f-o*v*f-d*a*p+o*u*p,P=g*u*c-d*v*c-g*a*h+o*v*h+d*a*m-o*u*m,R=e*x+n*y+s*b+r*P;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/R;return t[0]=x*C,t[1]=(v*h*r-u*m*r-v*s*f+n*m*f+u*s*p-n*h*p)*C,t[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*p+n*c*p)*C,t[3]=(u*c*r-a*h*r-u*s*l+n*h*l+a*s*f-n*c*f)*C,t[4]=y*C,t[5]=(d*m*r-g*h*r+g*s*f-e*m*f-d*s*p+e*h*p)*C,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*C,t[7]=(o*h*r-d*c*r+d*s*l-e*h*l-o*s*f+e*c*f)*C,t[8]=b*C,t[9]=(g*u*r-d*v*r-g*n*f+e*v*f+d*n*p-e*u*p)*C,t[10]=(o*v*r-g*a*r+g*n*l-e*v*l-o*n*p+e*a*p)*C,t[11]=(d*a*r-o*u*r-d*n*l+e*u*l+o*n*f-e*a*f)*C,t[12]=P*C,t[13]=(d*v*s-g*u*s+g*n*h-e*v*h-d*n*m+e*u*m)*C,t[14]=(g*a*s-o*v*s-g*n*c+e*v*c+o*n*m-e*a*m)*C,t[15]=(o*u*s-d*a*s+d*n*c-e*u*c-o*n*h+e*a*h)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,d=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*o,0,l*c-s*a,d*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,d=o+o,u=a+a,h=r*l,f=r*d,g=r*u,v=o*d,m=o*u,p=a*u,x=c*l,y=c*d,b=c*u,P=n.x,R=n.y,C=n.z;return s[0]=(1-(v+p))*P,s[1]=(f+b)*P,s[2]=(g-y)*P,s[3]=0,s[4]=(f-b)*R,s[5]=(1-(h+p))*R,s[6]=(m+x)*R,s[7]=0,s[8]=(g+y)*C,s[9]=(m-x)*C,s[10]=(1-(h+v))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Os.set(s[0],s[1],s[2]).length();const o=Os.set(s[4],s[5],s[6]).length(),a=Os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Jn.copy(this);const l=1/r,d=1/o,u=1/a;return Jn.elements[0]*=l,Jn.elements[1]*=l,Jn.elements[2]*=l,Jn.elements[4]*=d,Jn.elements[5]*=d,Jn.elements[6]*=d,Jn.elements[8]*=u,Jn.elements[9]*=u,Jn.elements[10]*=u,e.setFromRotationMatrix(Jn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=Ai){const c=this.elements,l=2*r/(e-t),d=2*r/(n-s),u=(e+t)/(e-t),h=(n+s)/(n-s);let f,g;if(a===Ai)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Ko)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ai){const c=this.elements,l=1/(e-t),d=1/(n-s),u=1/(o-r),h=(e+t)*l,f=(n+s)*d;let g,v;if(a===Ai)g=(o+r)*u,v=-2*u;else if(a===Ko)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Os=new L,Jn=new Ue,Df=new L(0,0,0),Uf=new L(1,1,1),Oi=new L,oo=new L,On=new L,Gl=new Ue,Wl=new Ci;class hi{constructor(t=0,e=0,n=0,s=hi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],d=s[9],u=s[2],h=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(dn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-dn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(dn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-dn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(dn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-dn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Gl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Gl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wl.setFromEuler(this),this.setFromQuaternion(Wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}hi.DEFAULT_ORDER="XYZ";class Ah{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Nf=0;const Xl=new L,Bs=new Ci,xi=new Ue,ao=new L,Er=new L,Ff=new L,Of=new Ci,ql=new L(1,0,0),Yl=new L(0,1,0),$l=new L(0,0,1),Kl={type:"added"},Bf={type:"removed"},zs={type:"childadded",child:null},Ta={type:"childremoved",child:null};class tn extends Ts{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tn.DEFAULT_UP.clone();const t=new L,e=new hi,n=new Ci,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new de}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=tn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ah,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(ql,t)}rotateY(t){return this.rotateOnAxis(Yl,t)}rotateZ(t){return this.rotateOnAxis($l,t)}translateOnAxis(t,e){return Xl.copy(t).applyQuaternion(this.quaternion),this.position.add(Xl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ql,t)}translateY(t){return this.translateOnAxis(Yl,t)}translateZ(t){return this.translateOnAxis($l,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ao.copy(t):ao.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Er,ao,this.up):xi.lookAt(ao,Er,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(xi),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Kl),zs.child=t,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bf),Ta.child=t,this.dispatchEvent(Ta),Ta.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),xi.multiply(t.parent.matrixWorld)),t.applyMatrix4(xi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Kl),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,t,Ff),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Er,Of,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),d=o(t.images),u=o(t.shapes),h=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),u.length>0&&(n.shapes=u),h.length>0&&(n.skeletons=h),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const c=[];for(const l in a){const d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}tn.DEFAULT_UP=new L(0,1,0);tn.DEFAULT_MATRIX_AUTO_UPDATE=!0;tn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const jn=new L,yi=new L,Aa=new L,Mi=new L,ks=new L,Vs=new L,Zl=new L,Ra=new L,Ca=new L,Pa=new L,Ia=new Re,La=new Re,Da=new Re;class Gn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),jn.subVectors(t,e),s.cross(jn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){jn.subVectors(s,e),yi.subVectors(n,e),Aa.subVectors(t,e);const o=jn.dot(jn),a=jn.dot(yi),c=jn.dot(Aa),l=yi.dot(yi),d=yi.dot(Aa),u=o*l-a*a;if(u===0)return r.set(0,0,0),null;const h=1/u,f=(l*c-a*d)*h,g=(o*d-a*c)*h;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,Mi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Mi.x),c.addScaledVector(o,Mi.y),c.addScaledVector(a,Mi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ia.setScalar(0),La.setScalar(0),Da.setScalar(0),Ia.fromBufferAttribute(t,e),La.fromBufferAttribute(t,n),Da.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ia,r.x),o.addScaledVector(La,r.y),o.addScaledVector(Da,r.z),o}static isFrontFacing(t,e,n,s){return jn.subVectors(n,e),yi.subVectors(t,e),jn.cross(yi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),yi.subVectors(this.a,this.b),jn.cross(yi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Gn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Gn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Gn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Gn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Gn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ks.subVectors(s,n),Vs.subVectors(r,n),Ra.subVectors(t,n);const c=ks.dot(Ra),l=Vs.dot(Ra);if(c<=0&&l<=0)return e.copy(n);Ca.subVectors(t,s);const d=ks.dot(Ca),u=Vs.dot(Ca);if(d>=0&&u<=d)return e.copy(s);const h=c*u-d*l;if(h<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(ks,o);Pa.subVectors(t,r);const f=ks.dot(Pa),g=Vs.dot(Pa);if(g>=0&&f<=g)return e.copy(r);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(n).addScaledVector(Vs,a);const m=d*g-f*u;if(m<=0&&u-d>=0&&f-g>=0)return Zl.subVectors(r,s),a=(u-d)/(u-d+(f-g)),e.copy(s).addScaledVector(Zl,a);const p=1/(m+v+h);return o=v*p,a=h*p,e.copy(n).addScaledVector(ks,o).addScaledVector(Vs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Rh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},co={h:0,s:0,l:0};function Ua(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ee{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ve){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Ae.workingColorSpace){if(t=cl(t,1),e=dn(e,0,1),n=dn(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ua(o,r,t+1/3),this.g=Ua(o,r,t),this.b=Ua(o,r,t-1/3)}return Ae.toWorkingColorSpace(this,s),this}setStyle(t,e=ve){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ve){const n=Rh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}copyLinearToSRGB(t){return this.r=va(t.r),this.g=va(t.g),this.b=va(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ve){return Ae.fromWorkingColorSpace(Sn.copy(this),t),Math.round(dn(Sn.r*255,0,255))*65536+Math.round(dn(Sn.g*255,0,255))*256+Math.round(dn(Sn.b*255,0,255))}getHexString(t=ve){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.fromWorkingColorSpace(Sn.copy(this),e);const n=Sn.r,s=Sn.g,r=Sn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const d=(a+o)/2;if(a===o)c=0,l=0;else{const u=o-a;switch(l=d<=.5?u/(o+a):u/(2-o-a),o){case n:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-n)/u+2;break;case r:c=(n-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=Ae.workingColorSpace){return Ae.fromWorkingColorSpace(Sn.copy(this),e),t.r=Sn.r,t.g=Sn.g,t.b=Sn.b,t}getStyle(t=ve){Ae.fromWorkingColorSpace(Sn.copy(this),t);const e=Sn.r,n=Sn.g,s=Sn.b;return t!==ve?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Bi),this.setHSL(Bi.h+t,Bi.s+e,Bi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Bi),t.getHSL(co);const n=Fr(Bi.h,co.h,e),s=Fr(Bi.s,co.s,e),r=Fr(Bi.l,co.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Sn=new ee;ee.NAMES=Rh;let zf=0;class pr extends Ts{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=di(),this.name="",this.type="Material",this.blending=Qs,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oc,this.blendDst=ac,this.blendEquation=xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(n.blending=this.blending),this.side!==is&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oc&&(n.blendSrc=this.blendSrc),this.blendDst!==ac&&(n.blendDst=this.blendDst),this.blendEquation!==xs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rr&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class De extends pr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const je=new L,lo=new Lt;class Xn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xc,this.updateRanges=[],this.gpuType=Ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)lo.fromBufferAttribute(this,e),lo.applyMatrix3(t),this.setXY(e,lo.x,lo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix3(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ii(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ii(e,this.array)),e}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ii(e,this.array)),e}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ii(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ii(e,this.array)),e}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),r=Pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xc&&(t.usage=this.usage),t}}class Ch extends Xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Ph extends Xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Be extends Xn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let kf=0;const Vn=new Ue,Na=new tn,Hs=new L,Bn=new Yr,br=new Yr,ln=new L;class gn extends Ts{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Eh(t)?Ph:Ch)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new de().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return Na.lookAt(t),Na.updateMatrix(),this.applyMatrix4(Na.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Be(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ll);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];br.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(Bn.min,br.min),Bn.expandByPoint(ln),ln.addVectors(Bn.max,br.max),Bn.expandByPoint(ln)):(Bn.expandByPoint(br.min),Bn.expandByPoint(br.max))}Bn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ln.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ln));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)ln.fromBufferAttribute(a,l),c&&(Hs.fromBufferAttribute(t,l),ln.add(Hs)),s=Math.max(s,n.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Xn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<n.count;N++)a[N]=new L,c[N]=new L;const l=new L,d=new L,u=new L,h=new Lt,f=new Lt,g=new Lt,v=new L,m=new L;function p(N,K,_){l.fromBufferAttribute(n,N),d.fromBufferAttribute(n,K),u.fromBufferAttribute(n,_),h.fromBufferAttribute(r,N),f.fromBufferAttribute(r,K),g.fromBufferAttribute(r,_),d.sub(l),u.sub(l),f.sub(h),g.sub(h);const w=1/(f.x*g.y-g.x*f.y);isFinite(w)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(w),m.copy(u).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(w),a[N].add(v),a[K].add(v),a[_].add(v),c[N].add(m),c[K].add(m),c[_].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let N=0,K=x.length;N<K;++N){const _=x[N],w=_.start,D=_.count;for(let U=w,O=w+D;U<O;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const y=new L,b=new L,P=new L,R=new L;function C(N){P.fromBufferAttribute(s,N),R.copy(P);const K=a[N];y.copy(K),y.sub(P.multiplyScalar(P.dot(K))).normalize(),b.crossVectors(R,K);const w=b.dot(c[N])<0?-1:1;o.setXYZW(N,y.x,y.y,y.z,w)}for(let N=0,K=x.length;N<K;++N){const _=x[N],w=_.start,D=_.count;for(let U=w,O=w+D;U<O;U+=3)C(t.getX(U+0)),C(t.getX(U+1)),C(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,f=n.count;h<f;h++)n.setXYZ(h,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,d=new L,u=new L;if(t)for(let h=0,f=t.count;h<f;h+=3){const g=t.getX(h+0),v=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(d),c.add(d),l.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let h=0,f=e.count;h<f;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),d.subVectors(o,r),u.subVectors(s,r),d.cross(u),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ln.fromBufferAttribute(t,e),ln.normalize(),t.setXYZ(e,ln.x,ln.y,ln.z)}toNonIndexed(){function t(a,c){const l=a.array,d=a.itemSize,u=a.normalized,h=new l.constructor(c.length*d);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*d;for(let p=0;p<d;p++)h[g++]=l[f++]}return new Xn(h,d,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new gn,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let d=0,u=l.length;d<u;d++){const h=l[d],f=t(h,n);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let u=0,h=l.length;u<h;u++){const f=l[u];d.push(f.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const d=s[l];this.setAttribute(l,d.clone(e))}const r=t.morphAttributes;for(const l in r){const d=[],u=r[l];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,d=o.length;l<d;l++){const u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jl=new Ue,ds=new Lf,ho=new ll,jl=new L,uo=new L,fo=new L,po=new L,Fa=new L,mo=new L,Ql=new L,go=new L;class A extends tn{constructor(t=new gn,e=new De){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){mo.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const d=a[c],u=r[c];d!==0&&(Fa.fromBufferAttribute(u,t),o?mo.addScaledVector(Fa,d):mo.addScaledVector(Fa.sub(e),d))}e.add(mo)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ho.copy(n.boundingSphere),ho.applyMatrix4(r),ds.copy(t.ray).recast(t.near),!(ho.containsPoint(ds.origin)===!1&&(ds.intersectSphere(ho,jl)===null||ds.origin.distanceToSquared(jl)>(t.far-t.near)**2))&&(Jl.copy(r).invert(),ds.copy(t.ray).applyMatrix4(Jl),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ds)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,u=r.attributes.normal,h=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let b=x,P=y;b<P;b+=3){const R=a.getX(b),C=a.getX(b+1),N=a.getX(b+2);s=_o(this,p,t,n,l,d,u,R,C,N),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=a.getX(m),y=a.getX(m+1),b=a.getX(m+2);s=_o(this,o,t,n,l,d,u,x,y,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=h.length;g<v;g++){const m=h[g],p=o[m.materialIndex],x=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let b=x,P=y;b<P;b+=3){const R=b,C=b+1,N=b+2;s=_o(this,p,t,n,l,d,u,R,C,N),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const x=m,y=m+1,b=m+2;s=_o(this,o,t,n,l,d,u,x,y,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Vf(i,t,e,n,s,r,o,a){let c;if(t.side===Ln?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===is,a),c===null)return null;go.copy(a),go.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(go);return l<e.near||l>e.far?null:{distance:l,point:go.clone(),object:i}}function _o(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,uo),i.getVertexPosition(c,fo),i.getVertexPosition(l,po);const d=Vf(i,t,e,n,uo,fo,po,Ql);if(d){const u=new L;Gn.getBarycoord(Ql,uo,fo,po,u),s&&(d.uv=Gn.getInterpolatedAttribute(s,a,c,l,u,new Lt)),r&&(d.uv1=Gn.getInterpolatedAttribute(r,a,c,l,u,new Lt)),o&&(d.normal=Gn.getInterpolatedAttribute(o,a,c,l,u,new L),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a,b:c,c:l,normal:new L,materialIndex:0};Gn.getNormal(uo,fo,po,h.normal),d.face=h,d.barycoord=u}return d}class ut extends gn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],d=[],u=[];let h=0,f=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Be(l,3)),this.setAttribute("normal",new Be(d,3)),this.setAttribute("uv",new Be(u,2));function g(v,m,p,x,y,b,P,R,C,N,K){const _=b/C,w=P/N,D=b/2,U=P/2,O=R/2,k=C+1,F=N+1;let X=0,V=0;const ct=new L;for(let ft=0;ft<F;ft++){const gt=ft*w-U;for(let Ot=0;Ot<k;Ot++){const Zt=Ot*_-D;ct[v]=Zt*x,ct[m]=gt*y,ct[p]=O,l.push(ct.x,ct.y,ct.z),ct[v]=0,ct[m]=0,ct[p]=R>0?1:-1,d.push(ct.x,ct.y,ct.z),u.push(Ot/C),u.push(1-ft/N),X+=1}}for(let ft=0;ft<N;ft++)for(let gt=0;gt<C;gt++){const Ot=h+gt+k*ft,Zt=h+gt+k*(ft+1),et=h+(gt+1)+k*(ft+1),pt=h+(gt+1)+k*ft;c.push(Ot,Zt,pt),c.push(Zt,et,pt),V+=6}a.addGroup(f,V,K),f+=V,h+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ut(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function hr(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Pn(i){const t={};for(let e=0;e<i.length;e++){const n=hr(i[e]);for(const s in n)t[s]=n[s]}return t}function Hf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ih(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}const Lh={clone:hr,merge:Pn};var Gf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ui extends pr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Gf,this.fragmentShader=Wf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=Hf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Dh extends tn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Ai}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const zi=new L,td=new Lt,ed=new Lt;class In extends Dh{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=dr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return dr*2*Math.atan(Math.tan(Nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zi.x,zi.y).multiplyScalar(-t/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-t/zi.z)}getViewSize(t,e){return this.getViewBounds(t,td,ed),e.subVectors(ed,td)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Nr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Gs=-90,Ws=1;class Xf extends tn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new In(Gs,Ws,t,e);s.layers=this.layers,this.add(s);const r=new In(Gs,Ws,t,e);r.layers=this.layers,this.add(r);const o=new In(Gs,Ws,t,e);o.layers=this.layers,this.add(o);const a=new In(Gs,Ws,t,e);a.layers=this.layers,this.add(a);const c=new In(Gs,Ws,t,e);c.layers=this.layers,this.add(c);const l=new In(Gs,Ws,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ko)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,d]=this.children,u=t.getRenderTarget(),h=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(u,h,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Uh extends wn{constructor(t,e,n,s,r,o,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:or,super(t,e,n,s,r,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class qf extends ss{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Uh(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ni}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ut(5,5,5),r=new ui({name:"CubemapFromEquirect",uniforms:hr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ln,blending:ji});r.uniforms.tEquirect.value=e;const o=new A(s,r),a=e.minFilter;return e.minFilter===Ms&&(e.minFilter=ni),new Xf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Oa=new L,Yf=new L,$f=new de;class Ki{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Oa.subVectors(n,e).cross(Yf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Oa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||$f.getNormalMatrix(t),s=this.coplanarPoint(Oa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const hs=new ll,vo=new L;class dl{constructor(t=new Ki,e=new Ki,n=new Ki,s=new Ki,r=new Ki,o=new Ki){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ai){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],d=s[5],u=s[6],h=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],x=s[13],y=s[14],b=s[15];if(n[0].setComponents(c-r,h-l,m-f,b-p).normalize(),n[1].setComponents(c+r,h+l,m+f,b+p).normalize(),n[2].setComponents(c+o,h+d,m+g,b+x).normalize(),n[3].setComponents(c-o,h-d,m-g,b-x).normalize(),n[4].setComponents(c-a,h-u,m-v,b-y).normalize(),e===Ai)n[5].setComponents(c+a,h+u,m+v,b+y).normalize();else if(e===Ko)n[5].setComponents(a,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hs)}intersectsSprite(t){return hs.center.set(0,0,0),hs.radius=.7071067811865476,hs.applyMatrix4(t.matrixWorld),this.intersectsSphere(hs)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(vo.x=s.normal.x>0?t.max.x:t.min.x,vo.y=s.normal.y>0?t.max.y:t.min.y,vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Nh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Kf(i){const t=new WeakMap;function e(a,c){const l=a.array,d=a.usage,u=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,d),a.onUploadCallback();let f;if(l instanceof Float32Array)f=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=i.SHORT;else if(l instanceof Uint32Array)f=i.UNSIGNED_INT;else if(l instanceof Int32Array)f=i.INT;else if(l instanceof Int8Array)f=i.BYTE;else if(l instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){const d=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,d);else{u.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<u.length;f++){const g=u[h],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,u[h]=v)}u.length=h+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];i.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class Le extends gn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,u=t/a,h=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<d;p++){const x=p*h-o;for(let y=0;y<l;y++){const b=y*u-r;g.push(b,-x,0),v.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<a;x++){const y=x+l*p,b=x+l*(p+1),P=x+1+l*(p+1),R=x+1+l*p;f.push(y,b,R),f.push(b,P,R)}this.setIndex(f),this.setAttribute("position",new Be(g,3)),this.setAttribute("normal",new Be(v,3)),this.setAttribute("uv",new Be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Le(t.width,t.height,t.widthSegments,t.heightSegments)}}var Zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jf=`#ifdef USE_ALPHAHASH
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
#endif`,jf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ep=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,np=`#ifdef USE_AOMAP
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
#endif`,ip=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sp=`#ifdef USE_BATCHING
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
#endif`,rp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,op=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ap=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lp=`#ifdef USE_IRIDESCENCE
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
#endif`,dp=`#ifdef USE_BUMPMAP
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
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,pp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,gp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_p=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,xp=`#define PI 3.141592653589793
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
} // validated`,yp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Mp=`vec3 transformedNormal = objectNormal;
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
#endif`,Sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Tp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ap=`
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
}`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pp=`#ifdef USE_ENVMAP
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
#endif`,Ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Lp=`#ifdef USE_ENVMAP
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
#endif`,Dp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Np=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Fp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Op=`#ifdef USE_GRADIENTMAP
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
}`,Bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,zp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vp=`uniform bool receiveShadow;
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
#endif`,Hp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Wp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Yp=`PhysicalMaterial material;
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
#endif`,$p=`struct PhysicalMaterial {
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
}`,Kp=`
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
#endif`,Zp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Jp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,jp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Qp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,e0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,n0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,i0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,s0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,r0=`#if defined( USE_POINTS_UV )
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
#endif`,o0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,a0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,c0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,d0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h0=`#ifdef USE_MORPHTARGETS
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
#endif`,u0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,p0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,m0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v0=`#ifdef USE_NORMALMAP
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
#endif`,x0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,M0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,w0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,E0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,P0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,D0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,U0=`float getShadowMask() {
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
}`,N0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,F0=`#ifdef USE_SKINNING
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
#endif`,O0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,B0=`#ifdef USE_SKINNING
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
#endif`,z0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,k0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,H0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,G0=`#ifdef USE_TRANSMISSION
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
#endif`,W0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const K0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Z0=`uniform sampler2D t2D;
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
}`,J0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,j0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`#include <common>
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
}`,nm=`#if DEPTH_PACKING == 3200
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
}`,im=`#define DISTANCE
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
}`,sm=`#define DISTANCE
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,om=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`uniform float scale;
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
}`,cm=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,dm=`uniform vec3 diffuse;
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
}`,hm=`#define LAMBERT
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
}`,um=`#define LAMBERT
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
}`,fm=`#define MATCAP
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
}`,pm=`#define MATCAP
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
}`,mm=`#define NORMAL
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
}`,gm=`#define NORMAL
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
}`,_m=`#define PHONG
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
}`,vm=`#define PHONG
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
}`,xm=`#define STANDARD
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
}`,ym=`#define STANDARD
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
}`,Mm=`#define TOON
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
}`,Sm=`#define TOON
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
}`,wm=`uniform float size;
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
}`,Em=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,Tm=`uniform vec3 color;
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
}`,Am=`uniform float rotation;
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
}`,Rm=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:Zf,alphahash_pars_fragment:Jf,alphamap_fragment:jf,alphamap_pars_fragment:Qf,alphatest_fragment:tp,alphatest_pars_fragment:ep,aomap_fragment:np,aomap_pars_fragment:ip,batching_pars_vertex:sp,batching_vertex:rp,begin_vertex:op,beginnormal_vertex:ap,bsdfs:cp,iridescence_fragment:lp,bumpmap_pars_fragment:dp,clipping_planes_fragment:hp,clipping_planes_pars_fragment:up,clipping_planes_pars_vertex:fp,clipping_planes_vertex:pp,color_fragment:mp,color_pars_fragment:gp,color_pars_vertex:_p,color_vertex:vp,common:xp,cube_uv_reflection_fragment:yp,defaultnormal_vertex:Mp,displacementmap_pars_vertex:Sp,displacementmap_vertex:wp,emissivemap_fragment:Ep,emissivemap_pars_fragment:bp,colorspace_fragment:Tp,colorspace_pars_fragment:Ap,envmap_fragment:Rp,envmap_common_pars_fragment:Cp,envmap_pars_fragment:Pp,envmap_pars_vertex:Ip,envmap_physical_pars_fragment:Hp,envmap_vertex:Lp,fog_vertex:Dp,fog_pars_vertex:Up,fog_fragment:Np,fog_pars_fragment:Fp,gradientmap_pars_fragment:Op,lightmap_pars_fragment:Bp,lights_lambert_fragment:zp,lights_lambert_pars_fragment:kp,lights_pars_begin:Vp,lights_toon_fragment:Gp,lights_toon_pars_fragment:Wp,lights_phong_fragment:Xp,lights_phong_pars_fragment:qp,lights_physical_fragment:Yp,lights_physical_pars_fragment:$p,lights_fragment_begin:Kp,lights_fragment_maps:Zp,lights_fragment_end:Jp,logdepthbuf_fragment:jp,logdepthbuf_pars_fragment:Qp,logdepthbuf_pars_vertex:t0,logdepthbuf_vertex:e0,map_fragment:n0,map_pars_fragment:i0,map_particle_fragment:s0,map_particle_pars_fragment:r0,metalnessmap_fragment:o0,metalnessmap_pars_fragment:a0,morphinstance_vertex:c0,morphcolor_vertex:l0,morphnormal_vertex:d0,morphtarget_pars_vertex:h0,morphtarget_vertex:u0,normal_fragment_begin:f0,normal_fragment_maps:p0,normal_pars_fragment:m0,normal_pars_vertex:g0,normal_vertex:_0,normalmap_pars_fragment:v0,clearcoat_normal_fragment_begin:x0,clearcoat_normal_fragment_maps:y0,clearcoat_pars_fragment:M0,iridescence_pars_fragment:S0,opaque_fragment:w0,packing:E0,premultiplied_alpha_fragment:b0,project_vertex:T0,dithering_fragment:A0,dithering_pars_fragment:R0,roughnessmap_fragment:C0,roughnessmap_pars_fragment:P0,shadowmap_pars_fragment:I0,shadowmap_pars_vertex:L0,shadowmap_vertex:D0,shadowmask_pars_fragment:U0,skinbase_vertex:N0,skinning_pars_vertex:F0,skinning_vertex:O0,skinnormal_vertex:B0,specularmap_fragment:z0,specularmap_pars_fragment:k0,tonemapping_fragment:V0,tonemapping_pars_fragment:H0,transmission_fragment:G0,transmission_pars_fragment:W0,uv_pars_fragment:X0,uv_pars_vertex:q0,uv_vertex:Y0,worldpos_vertex:$0,background_vert:K0,background_frag:Z0,backgroundCube_vert:J0,backgroundCube_frag:j0,cube_vert:Q0,cube_frag:tm,depth_vert:em,depth_frag:nm,distanceRGBA_vert:im,distanceRGBA_frag:sm,equirect_vert:rm,equirect_frag:om,linedashed_vert:am,linedashed_frag:cm,meshbasic_vert:lm,meshbasic_frag:dm,meshlambert_vert:hm,meshlambert_frag:um,meshmatcap_vert:fm,meshmatcap_frag:pm,meshnormal_vert:mm,meshnormal_frag:gm,meshphong_vert:_m,meshphong_frag:vm,meshphysical_vert:xm,meshphysical_frag:ym,meshtoon_vert:Mm,meshtoon_frag:Sm,points_vert:wm,points_frag:Em,shadow_vert:bm,shadow_frag:Tm,sprite_vert:Am,sprite_frag:Rm},Rt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new de}},envmap:{envMap:{value:null},envMapRotation:{value:new de},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new de}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new de}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new de},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new de},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new de},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new de}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new de}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new de}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0},uvTransform:{value:new de}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new de},alphaMap:{value:null},alphaMapTransform:{value:new de},alphaTest:{value:0}}},ai={basic:{uniforms:Pn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Pn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new ee(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Pn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Pn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Pn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new ee(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Pn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Pn([Rt.points,Rt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Pn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Pn([Rt.common,Rt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Pn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Pn([Rt.sprite,Rt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new de},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new de}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:Pn([Rt.common,Rt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:Pn([Rt.lights,Rt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};ai.physical={uniforms:Pn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new de},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new de},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new de},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new de},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new de},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new de},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new de},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new de},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new de},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new de},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new de},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new de}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};const xo={r:0,b:0,g:0},us=new hi,Cm=new Ue;function Pm(i,t,e,n,s,r,o){const a=new ee(0);let c=r===!0?0:1,l,d,u=null,h=0,f=null;function g(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function v(x){let y=!1;const b=g(x);b===null?p(a,c):b&&b.isColor&&(p(b,1),y=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,y){const b=g(y);b&&(b.isCubeTexture||b.mapping===ia)?(d===void 0&&(d=new A(new ut(1,1,1),new ui({name:"BackgroundCubeMaterial",uniforms:hr(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(P,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),us.copy(y.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),d.material.uniforms.envMap.value=b,d.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Cm.makeRotationFromEuler(us)),d.material.toneMapped=Ae.getTransfer(b.colorSpace)!==Ve,(u!==b||h!==b.version||f!==i.toneMapping)&&(d.material.needsUpdate=!0,u=b,h=b.version,f=i.toneMapping),d.layers.enableAll(),x.unshift(d,d.geometry,d.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new A(new Le(2,2),new ui({name:"BackgroundMaterial",uniforms:hr(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(b.colorSpace)!==Ve,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||h!==b.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,u=b,h=b.version,f=i.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,y){x.getRGB(xo,Ih(i)),n.buffers.color.setClear(xo.r,xo.g,xo.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(a,c)},render:v,addToRenderList:m}}function Im(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,o=!1;function a(_,w,D,U,O){let k=!1;const F=u(U,D,w);r!==F&&(r=F,l(r.object)),k=f(_,U,D,O),k&&g(_,U,D,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,b(_,w,D,U),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function d(_){return i.deleteVertexArray(_)}function u(_,w,D){const U=D.wireframe===!0;let O=n[_.id];O===void 0&&(O={},n[_.id]=O);let k=O[w.id];k===void 0&&(k={},O[w.id]=k);let F=k[U];return F===void 0&&(F=h(c()),k[U]=F),F}function h(_){const w=[],D=[],U=[];for(let O=0;O<e;O++)w[O]=0,D[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:D,attributeDivisors:U,object:_,attributes:{},index:null}}function f(_,w,D,U){const O=r.attributes,k=w.attributes;let F=0;const X=D.getAttributes();for(const V in X)if(X[V].location>=0){const ft=O[V];let gt=k[V];if(gt===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(gt=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(gt=_.instanceColor)),ft===void 0||ft.attribute!==gt||gt&&ft.data!==gt.data)return!0;F++}return r.attributesNum!==F||r.index!==U}function g(_,w,D,U){const O={},k=w.attributes;let F=0;const X=D.getAttributes();for(const V in X)if(X[V].location>=0){let ft=k[V];ft===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&(ft=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&(ft=_.instanceColor));const gt={};gt.attribute=ft,ft&&ft.data&&(gt.data=ft.data),O[V]=gt,F++}r.attributes=O,r.attributesNum=F,r.index=U}function v(){const _=r.newAttributes;for(let w=0,D=_.length;w<D;w++)_[w]=0}function m(_){p(_,0)}function p(_,w){const D=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;D[_]=1,U[_]===0&&(i.enableVertexAttribArray(_),U[_]=1),O[_]!==w&&(i.vertexAttribDivisor(_,w),O[_]=w)}function x(){const _=r.newAttributes,w=r.enabledAttributes;for(let D=0,U=w.length;D<U;D++)w[D]!==_[D]&&(i.disableVertexAttribArray(D),w[D]=0)}function y(_,w,D,U,O,k,F){F===!0?i.vertexAttribIPointer(_,w,D,O,k):i.vertexAttribPointer(_,w,D,U,O,k)}function b(_,w,D,U){v();const O=U.attributes,k=D.getAttributes(),F=w.defaultAttributeValues;for(const X in k){const V=k[X];if(V.location>=0){let ct=O[X];if(ct===void 0&&(X==="instanceMatrix"&&_.instanceMatrix&&(ct=_.instanceMatrix),X==="instanceColor"&&_.instanceColor&&(ct=_.instanceColor)),ct!==void 0){const ft=ct.normalized,gt=ct.itemSize,Ot=t.get(ct);if(Ot===void 0)continue;const Zt=Ot.buffer,et=Ot.type,pt=Ot.bytesPerElement,Et=et===i.INT||et===i.UNSIGNED_INT||ct.gpuType===tl;if(ct.isInterleavedBufferAttribute){const St=ct.data,Ht=St.stride,zt=ct.offset;if(St.isInstancedInterleavedBuffer){for(let se=0;se<V.locationSize;se++)p(V.location+se,St.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let se=0;se<V.locationSize;se++)m(V.location+se);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let se=0;se<V.locationSize;se++)y(V.location+se,gt/V.locationSize,et,ft,Ht*pt,(zt+gt/V.locationSize*se)*pt,Et)}else{if(ct.isInstancedBufferAttribute){for(let St=0;St<V.locationSize;St++)p(V.location+St,ct.meshPerAttribute);_.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let St=0;St<V.locationSize;St++)m(V.location+St);i.bindBuffer(i.ARRAY_BUFFER,Zt);for(let St=0;St<V.locationSize;St++)y(V.location+St,gt/V.locationSize,et,ft,gt*pt,gt/V.locationSize*St*pt,Et)}}else if(F!==void 0){const ft=F[X];if(ft!==void 0)switch(ft.length){case 2:i.vertexAttrib2fv(V.location,ft);break;case 3:i.vertexAttrib3fv(V.location,ft);break;case 4:i.vertexAttrib4fv(V.location,ft);break;default:i.vertexAttrib1fv(V.location,ft)}}}}x()}function P(){N();for(const _ in n){const w=n[_];for(const D in w){const U=w[D];for(const O in U)d(U[O].object),delete U[O];delete w[D]}delete n[_]}}function R(_){if(n[_.id]===void 0)return;const w=n[_.id];for(const D in w){const U=w[D];for(const O in U)d(U[O].object),delete U[O];delete w[D]}delete n[_.id]}function C(_){for(const w in n){const D=n[w];if(D[_.id]===void 0)continue;const U=D[_.id];for(const O in U)d(U[O].object),delete U[O];delete D[_.id]}}function N(){K(),o=!0,r!==s&&(r=s,l(r.object))}function K(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:K,dispose:P,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function Lm(i,t,e){let n;function s(l){n=l}function r(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function o(l,d,u){u!==0&&(i.drawArraysInstanced(n,l,d,u),e.update(d,n,u))}function a(l,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,u);let f=0;for(let g=0;g<u;g++)f+=d[g];e.update(f,n,1)}function c(l,d,u,h){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],d[g],h[g]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,d,0,h,0,u);let g=0;for(let v=0;v<u;v++)g+=d[v];for(let v=0;v<h.length;v++)e.update(g,n,h[v])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Dm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==si&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const N=C===fr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Ii&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ti&&!N)}function c(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const u=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(h===!0){const C=t.get("EXT_clip_control");C.clipControlEXT(C.LOWER_LEFT_EXT,C.ZERO_TO_ONE_EXT)}const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:P,maxSamples:R}}function Um(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Ki,a=new de,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const f=u.length!==0||h||n!==0||s;return s=h,n=u.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,h){e=d(u,h,0)},this.setState=function(u,h,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?d(null):l();else{const x=r?0:n,y=x*4;let b=p.clippingState||null;c.value=b,b=d(g,h,y,f);for(let P=0;P!==y;++P)b[P]=e[P];p.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(u,h,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,x=h.matrixWorldInverse;a.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,b=f;y!==v;++y,b+=4)o.copy(u[y]).applyMatrix4(x,a),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Nm(i){let t=new WeakMap;function e(o,a){return a===mc?o.mapping=or:a===gc&&(o.mapping=ar),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===mc||a===gc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new qf(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Fh extends Dh{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const js=4,nd=[.125,.215,.35,.446,.526,.582],ys=20,Ba=new Fh,id=new ee;let za=null,ka=0,Va=0,Ha=!1;const _s=(1+Math.sqrt(5))/2,Xs=1/_s,sd=[new L(-_s,Xs,0),new L(_s,Xs,0),new L(-Xs,0,_s),new L(Xs,0,_s),new L(0,_s,-Xs),new L(0,_s,Xs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class rd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){za=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(za,ka,Va),this._renderer.xr.enabled=Ha,t.scissorTest=!1,yo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===or||t.mapping===ar?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),za=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Ha=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ni,minFilter:ni,generateMipmaps:!1,type:fr,format:si,colorSpace:os,depthBuffer:!1},s=od(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=od(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fm(r)),this._blurMaterial=Om(r,t,e)}return s}_compileMaterial(t){const e=new A(this._lodPlanes[0],t);this._renderer.compile(e,Ba)}_sceneToCubeUV(t,e,n,s){const a=new In(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,u=d.autoClear,h=d.toneMapping;d.getClearColor(id),d.toneMapping=Qi,d.autoClear=!1;const f=new De({name:"PMREM.Background",side:Ln,depthWrite:!1,depthTest:!1}),g=new A(new ut,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(id),v=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):x===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const y=this._cubeSize;yo(s,x*y,p>2?y:0,y,y),d.setRenderTarget(s),v&&d.render(g,a),d.render(t,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=h,d.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===or||t.mapping===ar;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ad());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new A(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;yo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ba)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=sd[(s-r-1)%sd.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,u=new A(this._lodPlanes[s],l),h=l.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ys-1),v=r/g,m=isFinite(r)?1+Math.floor(d*v):ys;m>ys&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ys}`);const p=[];let x=0;for(let C=0;C<ys;++C){const N=C/v,K=Math.exp(-N*N/2);p.push(K),C===0?x+=K:C<m&&(x+=2*K)}for(let C=0;C<p.length;C++)p[C]=p[C]/x;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:y}=this;h.dTheta.value=g,h.mipInt.value=y-n;const b=this._sizeLods[s],P=3*b*(s>y-js?s-y+js:0),R=4*(this._cubeSize-b);yo(e,P,R,3*b,2*b),c.setRenderTarget(e),c.render(u,Ba)}}function Fm(i){const t=[],e=[],n=[];let s=i;const r=i-js+1+nd.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-js?c=nd[o-i+js-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),d=-l,u=1+l,h=[d,d,u,d,u,u,d,d,u,u,d,u],f=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*f),y=new Float32Array(m*g*f),b=new Float32Array(p*g*f);for(let R=0;R<f;R++){const C=R%3*2/3-1,N=R>2?0:-1,K=[C,N,0,C+2/3,N,0,C+2/3,N+1,0,C,N,0,C+2/3,N+1,0,C,N+1,0];x.set(K,v*g*R),y.set(h,m*g*R);const _=[R,R,R,R,R,R];b.set(_,p*g*R)}const P=new gn;P.setAttribute("position",new Xn(x,v)),P.setAttribute("uv",new Xn(y,m)),P.setAttribute("faceIndex",new Xn(b,p)),t.push(P),s>js&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function od(i,t,e){const n=new ss(i,t,e);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Om(i,t,e){const n=new Float32Array(ys),s=new L(0,1,0);return new ui({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:hl(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function ad(){return new ui({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hl(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function cd(){return new ui({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function hl(){return`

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
	`}function Bm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===mc||c===gc,d=c===or||c===ar;if(l||d){let u=t.get(a);const h=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new rd(i)),u=l?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const f=a.image;return l&&f&&f.height>0||d&&f&&s(f)?(e===null&&(e=new rd(i)),u=l?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let c=0;const l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function zm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Bo("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function km(i,t,e,n){const s={},r=new WeakMap;function o(u){const h=u.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);for(const g in h.morphAttributes){const v=h.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}h.removeEventListener("dispose",o),delete s[h.id];const f=r.get(h);f&&(t.remove(f),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(u,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function c(u){const h=u.attributes;for(const g in h)t.update(h[g],i.ARRAY_BUFFER);const f=u.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function l(u){const h=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const x=f.array;v=f.version;for(let y=0,b=x.length;y<b;y+=3){const P=x[y+0],R=x[y+1],C=x[y+2];h.push(P,R,R,C,C,P)}}else if(g!==void 0){const x=g.array;v=g.version;for(let y=0,b=x.length/3-1;y<b;y+=3){const P=y+0,R=y+1,C=y+2;h.push(P,R,R,C,C,P)}}else return;const m=new(Eh(h)?Ph:Ch)(h,1);m.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function d(u){const h=r.get(u);if(h){const f=u.index;f!==null&&h.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:a,update:c,getWireframeAttribute:d}}function Vm(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,f){i.drawElements(n,f,r,h*o),e.update(f,n,1)}function l(h,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,h*o,g),e.update(f,n,g))}function d(h,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(h,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)l(h[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,h,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x];for(let x=0;x<v.length;x++)e.update(p,n,v[x])}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=u}function Hm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Gm(i,t,e){const n=new WeakMap,s=new Re;function r(o,a,c){const l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=d!==void 0?d.length:0;let h=n.get(a);if(h===void 0||h.count!==u){let K=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",K)};h!==void 0&&h.texture.dispose();const f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let b=a.attributes.position.count*y,P=1;b>t.maxTextureSize&&(P=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const R=new Float32Array(b*P*4*u),C=new Th(R,b,P,u);C.type=Ti,C.needsUpdate=!0;const N=y*4;for(let _=0;_<u;_++){const w=m[_],D=p[_],U=x[_],O=b*P*4*_;for(let k=0;k<w.count;k++){const F=k*N;f===!0&&(s.fromBufferAttribute(w,k),R[O+F+0]=s.x,R[O+F+1]=s.y,R[O+F+2]=s.z,R[O+F+3]=0),g===!0&&(s.fromBufferAttribute(D,k),R[O+F+4]=s.x,R[O+F+5]=s.y,R[O+F+6]=s.z,R[O+F+7]=0),v===!0&&(s.fromBufferAttribute(U,k),R[O+F+8]=s.x,R[O+F+9]=s.y,R[O+F+10]=s.z,R[O+F+11]=U.itemSize===4?s.w:1)}}h={count:u,texture:C,size:new Lt(b,P)},n.set(a,h),a.addEventListener("dispose",K)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Wm(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,d=c.geometry,u=t.get(c,d);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return u}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class Oh extends wn{constructor(t,e,n,s,r,o,a,c,l,d=tr){if(d!==tr&&d!==lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===tr&&(n=Es),n===void 0&&d===lr&&(n=cr),super(null,s,r,o,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Wn,this.minFilter=c!==void 0?c:Wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Bh=new wn,ld=new Oh(1,1),zh=new Th,kh=new Pf,Vh=new Uh,dd=[],hd=[],ud=new Float32Array(16),fd=new Float32Array(9),pd=new Float32Array(4);function mr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=dd[s];if(r===void 0&&(r=new Float32Array(s),dd[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function rn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function on(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ra(i,t){let e=hd[t];e===void 0&&(e=new Int32Array(t),hd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Xm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2fv(this.addr,t),on(e,t)}}function Ym(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(rn(e,t))return;i.uniform3fv(this.addr,t),on(e,t)}}function $m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4fv(this.addr,t),on(e,t)}}function Km(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;pd.set(n),i.uniformMatrix2fv(this.addr,!1,pd),on(e,n)}}function Zm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;fd.set(n),i.uniformMatrix3fv(this.addr,!1,fd),on(e,n)}}function Jm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(rn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),on(e,t)}else{if(rn(e,n))return;ud.set(n),i.uniformMatrix4fv(this.addr,!1,ud),on(e,n)}}function jm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2iv(this.addr,t),on(e,t)}}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3iv(this.addr,t),on(e,t)}}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4iv(this.addr,t),on(e,t)}}function ng(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ig(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(rn(e,t))return;i.uniform2uiv(this.addr,t),on(e,t)}}function sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(rn(e,t))return;i.uniform3uiv(this.addr,t),on(e,t)}}function rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(rn(e,t))return;i.uniform4uiv(this.addr,t),on(e,t)}}function og(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ld.compareFunction=wh,r=ld):r=Bh,e.setTexture2D(t||r,s)}function ag(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||kh,s)}function cg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Vh,s)}function lg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zh,s)}function dg(i){switch(i){case 5126:return Xm;case 35664:return qm;case 35665:return Ym;case 35666:return $m;case 35674:return Km;case 35675:return Zm;case 35676:return Jm;case 5124:case 35670:return jm;case 35667:case 35671:return Qm;case 35668:case 35672:return tg;case 35669:case 35673:return eg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return cg;case 36289:case 36303:case 36311:case 36292:return lg}}function hg(i,t){i.uniform1fv(this.addr,t)}function ug(i,t){const e=mr(t,this.size,2);i.uniform2fv(this.addr,e)}function fg(i,t){const e=mr(t,this.size,3);i.uniform3fv(this.addr,e)}function pg(i,t){const e=mr(t,this.size,4);i.uniform4fv(this.addr,e)}function mg(i,t){const e=mr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function gg(i,t){const e=mr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function _g(i,t){const e=mr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vg(i,t){i.uniform1iv(this.addr,t)}function xg(i,t){i.uniform2iv(this.addr,t)}function yg(i,t){i.uniform3iv(this.addr,t)}function Mg(i,t){i.uniform4iv(this.addr,t)}function Sg(i,t){i.uniform1uiv(this.addr,t)}function wg(i,t){i.uniform2uiv(this.addr,t)}function Eg(i,t){i.uniform3uiv(this.addr,t)}function bg(i,t){i.uniform4uiv(this.addr,t)}function Tg(i,t,e){const n=this.cache,s=t.length,r=ra(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Bh,r[o])}function Ag(i,t,e){const n=this.cache,s=t.length,r=ra(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||kh,r[o])}function Rg(i,t,e){const n=this.cache,s=t.length,r=ra(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Vh,r[o])}function Cg(i,t,e){const n=this.cache,s=t.length,r=ra(e,s);rn(n,r)||(i.uniform1iv(this.addr,r),on(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||zh,r[o])}function Pg(i){switch(i){case 5126:return hg;case 35664:return ug;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return _g;case 5124:case 35670:return vg;case 35667:case 35671:return xg;case 35668:case 35672:return yg;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return wg;case 36295:return Eg;case 36296:return bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Tg;case 35679:case 36299:case 36307:return Ag;case 35680:case 36300:case 36308:case 36293:return Rg;case 36289:case 36303:case 36311:case 36292:return Cg}}class Ig{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=dg(e.type)}}class Lg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pg(e.type)}}class Dg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Ga=/(\w+)(\])?(\[|\.)?/g;function md(i,t){i.seq.push(t),i.map[t.id]=t}function Ug(i,t,e){const n=i.name,s=n.length;for(Ga.lastIndex=0;;){const r=Ga.exec(n),o=Ga.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){md(e,l===void 0?new Ig(a,i,t):new Lg(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new Dg(a),md(e,u)),e=u}}}class zo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Ug(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function gd(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Ng=37297;let Fg=0;function Og(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function Bg(i){const t=Ae.getPrimaries(Ae.workingColorSpace),e=Ae.getPrimaries(i);let n;switch(t===e?n="":t===$o&&e===Yo?n="LinearDisplayP3ToLinearSRGB":t===Yo&&e===$o&&(n="LinearSRGBToLinearDisplayP3"),i){case os:case sa:return[n,"LinearTransferOETF"];case ve:case al:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function _d(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Og(i.getShaderSource(t),o)}else return s}function zg(i,t){const e=Bg(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function kg(i,t){let e;switch(t){case Ou:e="Linear";break;case Bu:e="Reinhard";break;case zu:e="Cineon";break;case dh:e="ACESFilmic";break;case Vu:e="AgX";break;case Hu:e="Neutral";break;case ku:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Mo=new L;function Vg(){Ae.getLuminanceCoefficients(Mo);const i=Mo.x.toFixed(4),t=Mo.y.toFixed(4),e=Mo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function Gg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Dr(i){return i!==""}function vd(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function xd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(i){return i.replace(Xg,Yg)}const qg=new Map;function Yg(i,t){let e=le[t];if(e===void 0){const n=qg.get(t);if(n!==void 0)e=le[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return qc(e)}const $g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function yd(i){return i.replace($g,Kg)}function Kg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Md(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Zg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ah?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===ch?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bi&&(t="SHADOWMAP_TYPE_VSM"),t}function Jg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case or:case ar:t="ENVMAP_TYPE_CUBE";break;case ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ar:t="ENVMAP_MODE_REFRACTION";break}return t}function Qg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case lh:t="ENVMAP_BLENDING_MULTIPLY";break;case Nu:t="ENVMAP_BLENDING_MIX";break;case Fu:t="ENVMAP_BLENDING_ADD";break}return t}function t_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function e_(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Zg(e),l=Jg(e),d=jg(e),u=Qg(e),h=t_(e),f=Hg(e),g=Gg(r),v=s.createProgram();let m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Dr).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Dr).join(`
`),p.length>0&&(p+=`
`)):(m=[Md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),p=[Md(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qi?"#define TONE_MAPPING":"",e.toneMapping!==Qi?le.tonemapping_pars_fragment:"",e.toneMapping!==Qi?kg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,zg("linearToOutputTexel",e.outputColorSpace),Vg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Dr).join(`
`)),o=qc(o),o=vd(o,e),o=xd(o,e),a=qc(a),a=vd(a,e),a=xd(a,e),o=yd(o),a=yd(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ol?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ol?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+m+o,b=x+p+a,P=gd(s,s.VERTEX_SHADER,y),R=gd(s,s.FRAGMENT_SHADER,b);s.attachShader(v,P),s.attachShader(v,R),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function C(w){if(i.debug.checkShaderErrors){const D=s.getProgramInfoLog(v).trim(),U=s.getShaderInfoLog(P).trim(),O=s.getShaderInfoLog(R).trim();let k=!0,F=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,R);else{const X=_d(s,P,"vertex"),V=_d(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+D+`
`+X+`
`+V)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||O==="")&&(F=!1);F&&(w.diagnostics={runnable:k,programLog:D,vertexShader:{log:U,prefix:m},fragmentShader:{log:O,prefix:p}})}s.deleteShader(P),s.deleteShader(R),N=new zo(s,v),K=Wg(s,v)}let N;this.getUniforms=function(){return N===void 0&&C(this),N};let K;this.getAttributes=function(){return K===void 0&&C(this),K};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(v,Ng)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Fg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=R,this}let n_=0;class i_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new s_(t),e.set(t,n)),n}}class s_{constructor(t){this.id=n_++,this.code=t,this.usedTimes=0}}function r_(i,t,e,n,s,r,o){const a=new Ah,c=new i_,l=new Set,d=[],u=s.logarithmicDepthBuffer,h=s.reverseDepthBuffer,f=s.vertexTextures;let g=s.precision;const v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,w,D,U,O){const k=U.fog,F=O.geometry,X=_.isMeshStandardMaterial?U.environment:null,V=(_.isMeshStandardMaterial?e:t).get(_.envMap||X),ct=V&&V.mapping===ia?V.image.height:null,ft=v[_.type];_.precision!==null&&(g=s.getMaxPrecision(_.precision),g!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",g,"instead."));const gt=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Ot=gt!==void 0?gt.length:0;let Zt=0;F.morphAttributes.position!==void 0&&(Zt=1),F.morphAttributes.normal!==void 0&&(Zt=2),F.morphAttributes.color!==void 0&&(Zt=3);let et,pt,Et,St;if(ft){const ue=ai[ft];et=ue.vertexShader,pt=ue.fragmentShader}else et=_.vertexShader,pt=_.fragmentShader,c.update(_),Et=c.getVertexShaderID(_),St=c.getFragmentShaderID(_);const Ht=i.getRenderTarget(),zt=O.isInstancedMesh===!0,se=O.isBatchedMesh===!0,Z=!!_.map,tt=!!_.matcap,E=!!V,$=!!_.aoMap,Q=!!_.lightMap,ht=!!_.bumpMap,_t=!!_.normalMap,Vt=!!_.displacementMap,Ct=!!_.emissiveMap,S=!!_.metalnessMap,M=!!_.roughnessMap,W=_.anisotropy>0,it=_.clearcoat>0,dt=_.dispersion>0,st=_.iridescence>0,rt=_.sheen>0,xt=_.transmission>0,wt=W&&!!_.anisotropyMap,ne=it&&!!_.clearcoatMap,nt=it&&!!_.clearcoatNormalMap,bt=it&&!!_.clearcoatRoughnessMap,Nt=st&&!!_.iridescenceMap,Gt=st&&!!_.iridescenceThicknessMap,yt=rt&&!!_.sheenColorMap,oe=rt&&!!_.sheenRoughnessMap,Tt=!!_.specularMap,Wt=!!_.specularColorMap,I=!!_.specularIntensityMap,Mt=xt&&!!_.transmissionMap,j=xt&&!!_.thicknessMap,B=!!_.gradientMap,J=!!_.alphaMap,at=_.alphaTest>0,Pt=!!_.alphaHash,Jt=!!_.extensions;let jt=Qi;_.toneMapped&&(Ht===null||Ht.isXRRenderTarget===!0)&&(jt=i.toneMapping);const ie={shaderID:ft,shaderType:_.type,shaderName:_.name,vertexShader:et,fragmentShader:pt,defines:_.defines,customVertexShaderID:Et,customFragmentShaderID:St,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:g,batching:se,batchingColor:se&&O._colorsTexture!==null,instancing:zt,instancingColor:zt&&O.instanceColor!==null,instancingMorph:zt&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Ht===null?i.outputColorSpace:Ht.isXRRenderTarget===!0?Ht.texture.colorSpace:os,alphaToCoverage:!!_.alphaToCoverage,map:Z,matcap:tt,envMap:E,envMapMode:E&&V.mapping,envMapCubeUVHeight:ct,aoMap:$,lightMap:Q,bumpMap:ht,normalMap:_t,displacementMap:f&&Vt,emissiveMap:Ct,normalMapObjectSpace:_t&&_.normalMapType===Zu,normalMapTangentSpace:_t&&_.normalMapType===Sh,metalnessMap:S,roughnessMap:M,anisotropy:W,anisotropyMap:wt,clearcoat:it,clearcoatMap:ne,clearcoatNormalMap:nt,clearcoatRoughnessMap:bt,dispersion:dt,iridescence:st,iridescenceMap:Nt,iridescenceThicknessMap:Gt,sheen:rt,sheenColorMap:yt,sheenRoughnessMap:oe,specularMap:Tt,specularColorMap:Wt,specularIntensityMap:I,transmission:xt,transmissionMap:Mt,thicknessMap:j,gradientMap:B,opaque:_.transparent===!1&&_.blending===Qs&&_.alphaToCoverage===!1,alphaMap:J,alphaTest:at,alphaHash:Pt,combine:_.combine,mapUv:Z&&m(_.map.channel),aoMapUv:$&&m(_.aoMap.channel),lightMapUv:Q&&m(_.lightMap.channel),bumpMapUv:ht&&m(_.bumpMap.channel),normalMapUv:_t&&m(_.normalMap.channel),displacementMapUv:Vt&&m(_.displacementMap.channel),emissiveMapUv:Ct&&m(_.emissiveMap.channel),metalnessMapUv:S&&m(_.metalnessMap.channel),roughnessMapUv:M&&m(_.roughnessMap.channel),anisotropyMapUv:wt&&m(_.anisotropyMap.channel),clearcoatMapUv:ne&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:nt&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bt&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Nt&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:oe&&m(_.sheenRoughnessMap.channel),specularMapUv:Tt&&m(_.specularMap.channel),specularColorMapUv:Wt&&m(_.specularColorMap.channel),specularIntensityMapUv:I&&m(_.specularIntensityMap.channel),transmissionMapUv:Mt&&m(_.transmissionMap.channel),thicknessMapUv:j&&m(_.thicknessMap.channel),alphaMapUv:J&&m(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(_t||W),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!F.attributes.uv&&(Z||J),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:h,skinning:O.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:Ot,morphTextureStride:Zt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:jt,decodeVideoTexture:Z&&_.map.isVideoTexture===!0&&Ae.getTransfer(_.map.colorSpace)===Ve,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===hn,flipSided:_.side===Ln,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Jt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&_.extensions.multiDraw===!0||se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ie.vertexUv1s=l.has(1),ie.vertexUv2s=l.has(2),ie.vertexUv3s=l.has(3),l.clear(),ie}function x(_){const w=[];if(_.shaderID?w.push(_.shaderID):(w.push(_.customVertexShaderID),w.push(_.customFragmentShaderID)),_.defines!==void 0)for(const D in _.defines)w.push(D),w.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(y(w,_),b(w,_),w.push(i.outputColorSpace)),w.push(_.customProgramCacheKey),w.join()}function y(_,w){_.push(w.precision),_.push(w.outputColorSpace),_.push(w.envMapMode),_.push(w.envMapCubeUVHeight),_.push(w.mapUv),_.push(w.alphaMapUv),_.push(w.lightMapUv),_.push(w.aoMapUv),_.push(w.bumpMapUv),_.push(w.normalMapUv),_.push(w.displacementMapUv),_.push(w.emissiveMapUv),_.push(w.metalnessMapUv),_.push(w.roughnessMapUv),_.push(w.anisotropyMapUv),_.push(w.clearcoatMapUv),_.push(w.clearcoatNormalMapUv),_.push(w.clearcoatRoughnessMapUv),_.push(w.iridescenceMapUv),_.push(w.iridescenceThicknessMapUv),_.push(w.sheenColorMapUv),_.push(w.sheenRoughnessMapUv),_.push(w.specularMapUv),_.push(w.specularColorMapUv),_.push(w.specularIntensityMapUv),_.push(w.transmissionMapUv),_.push(w.thicknessMapUv),_.push(w.combine),_.push(w.fogExp2),_.push(w.sizeAttenuation),_.push(w.morphTargetsCount),_.push(w.morphAttributeCount),_.push(w.numDirLights),_.push(w.numPointLights),_.push(w.numSpotLights),_.push(w.numSpotLightMaps),_.push(w.numHemiLights),_.push(w.numRectAreaLights),_.push(w.numDirLightShadows),_.push(w.numPointLightShadows),_.push(w.numSpotLightShadows),_.push(w.numSpotLightShadowsWithMaps),_.push(w.numLightProbes),_.push(w.shadowMapType),_.push(w.toneMapping),_.push(w.numClippingPlanes),_.push(w.numClipIntersection),_.push(w.depthPacking)}function b(_,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reverseDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.alphaToCoverage&&a.enable(20),_.push(a.mask)}function P(_){const w=v[_.type];let D;if(w){const U=ai[w];D=Lh.clone(U.uniforms)}else D=_.uniforms;return D}function R(_,w){let D;for(let U=0,O=d.length;U<O;U++){const k=d[U];if(k.cacheKey===w){D=k,++D.usedTimes;break}}return D===void 0&&(D=new e_(i,w,_,r),d.push(D)),D}function C(_){if(--_.usedTimes===0){const w=d.indexOf(_);d[w]=d[d.length-1],d.pop(),_.destroy()}}function N(_){c.remove(_)}function K(){c.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:P,acquireProgram:R,releaseProgram:C,releaseShaderCache:N,programs:d,dispose:K}}function o_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function a_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Sd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function wd(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,h,f,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:h,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=h,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function a(u,h,f,g,v,m){const p=o(u,h,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,h,f,g,v,m){const p=o(u,h,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,h){e.length>1&&e.sort(u||a_),n.length>1&&n.sort(h||Sd),s.length>1&&s.sort(h||Sd)}function d(){for(let u=t,h=i.length;u<h;u++){const f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:d,sort:l}}function c_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new wd,i.set(n,[o])):s>=r.length?(o=new wd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function l_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new ee};break;case"SpotLight":e={position:new L,direction:new L,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function d_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let h_=0;function u_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function f_(i){const t=new l_,e=d_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const s=new L,r=new Ue,o=new Ue;function a(l){let d=0,u=0,h=0;for(let K=0;K<9;K++)n.probe[K].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,y=0,b=0,P=0,R=0,C=0;l.sort(u_);for(let K=0,_=l.length;K<_;K++){const w=l[K],D=w.color,U=w.intensity,O=w.distance,k=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)d+=D.r*U,u+=D.g*U,h+=D.b*U;else if(w.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(w.sh.coefficients[F],U);C++}else if(w.isDirectionalLight){const F=t.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){const X=w.shadow,V=e.get(w);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=k,n.directionalShadowMatrix[f]=w.shadow.matrix,x++}n.directional[f]=F,f++}else if(w.isSpotLight){const F=t.get(w);F.position.setFromMatrixPosition(w.matrixWorld),F.color.copy(D).multiplyScalar(U),F.distance=O,F.coneCos=Math.cos(w.angle),F.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),F.decay=w.decay,n.spot[v]=F;const X=w.shadow;if(w.map&&(n.spotLightMap[P]=w.map,P++,X.updateMatrices(w),w.castShadow&&R++),n.spotLightMatrix[v]=X.matrix,w.castShadow){const V=e.get(w);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,n.spotShadow[v]=V,n.spotShadowMap[v]=k,b++}v++}else if(w.isRectAreaLight){const F=t.get(w);F.color.copy(D).multiplyScalar(U),F.halfWidth.set(w.width*.5,0,0),F.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=F,m++}else if(w.isPointLight){const F=t.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),F.distance=w.distance,F.decay=w.decay,w.castShadow){const X=w.shadow,V=e.get(w);V.shadowIntensity=X.intensity,V.shadowBias=X.bias,V.shadowNormalBias=X.normalBias,V.shadowRadius=X.radius,V.shadowMapSize=X.mapSize,V.shadowCameraNear=X.camera.near,V.shadowCameraFar=X.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=w.shadow.matrix,y++}n.point[g]=F,g++}else if(w.isHemisphereLight){const F=t.get(w);F.skyColor.copy(w.color).multiplyScalar(U),F.groundColor.copy(w.groundColor).multiplyScalar(U),n.hemi[p]=F,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Rt.LTC_FLOAT_1,n.rectAreaLTC2=Rt.LTC_FLOAT_2):(n.rectAreaLTC1=Rt.LTC_HALF_1,n.rectAreaLTC2=Rt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=u,n.ambient[2]=h;const N=n.hash;(N.directionalLength!==f||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==m||N.hemiLength!==p||N.numDirectionalShadows!==x||N.numPointShadows!==y||N.numSpotShadows!==b||N.numSpotMaps!==P||N.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=b+P-R,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,N.directionalLength=f,N.pointLength=g,N.spotLength=v,N.rectAreaLength=m,N.hemiLength=p,N.numDirectionalShadows=x,N.numPointShadows=y,N.numSpotShadows=b,N.numSpotMaps=P,N.numLightProbes=C,n.version=h_++)}function c(l,d){let u=0,h=0,f=0,g=0,v=0;const m=d.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const y=l[p];if(y.isDirectionalLight){const b=n.directional[u];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(y.isSpotLight){const b=n.spot[f];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const b=n.rectArea[g];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){const b=n.point[h];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(m),h++}else if(y.isHemisphereLight){const b=n.hemi[v];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Ed(i){const t=new f_(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function p_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Ed(i),t.set(s,[a])):r>=o.length?(a=new Ed(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class m_ extends pr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=$u,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class g_ extends pr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const __=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,v_=`uniform sampler2D shadow_pass;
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
}`;function x_(i,t,e){let n=new dl;const s=new Lt,r=new Lt,o=new Re,a=new m_({depthPacking:Ku}),c=new g_,l={},d=e.maxTextureSize,u={[is]:Ln,[Ln]:is,[hn]:hn},h=new ui({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:__,fragmentShader:v_}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new gn;g.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new A(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ah;let p=this.type;this.render=function(R,C,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const K=i.getRenderTarget(),_=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),D=i.state;D.setBlending(ji),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const U=p!==bi&&this.type===bi,O=p===bi&&this.type!==bi;for(let k=0,F=R.length;k<F;k++){const X=R[k],V=X.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const ct=V.getFrameExtents();if(s.multiply(ct),r.copy(V.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ct.x),s.x=r.x*ct.x,V.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ct.y),s.y=r.y*ct.y,V.mapSize.y=r.y)),V.map===null||U===!0||O===!0){const gt=this.type!==bi?{minFilter:Wn,magFilter:Wn}:{};V.map!==null&&V.map.dispose(),V.map=new ss(s.x,s.y,gt),V.map.texture.name=X.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const ft=V.getViewportCount();for(let gt=0;gt<ft;gt++){const Ot=V.getViewport(gt);o.set(r.x*Ot.x,r.y*Ot.y,r.x*Ot.z,r.y*Ot.w),D.viewport(o),V.updateMatrices(X,gt),n=V.getFrustum(),b(C,N,V.camera,X,this.type)}V.isPointLightShadow!==!0&&this.type===bi&&x(V,N),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(K,_,w)};function x(R,C){const N=t.update(v);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,f.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new ss(s.x,s.y)),h.uniforms.shadow_pass.value=R.map.texture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,N,h,v,null),f.uniforms.shadow_pass.value=R.mapPass.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,N,f,v,null)}function y(R,C,N,K){let _=null;const w=N.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(w!==void 0)_=w;else if(_=N.isPointLight===!0?c:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const D=_.uuid,U=C.uuid;let O=l[D];O===void 0&&(O={},l[D]=O);let k=O[U];k===void 0&&(k=_.clone(),O[U]=k,C.addEventListener("dispose",P)),_=k}if(_.visible=C.visible,_.wireframe=C.wireframe,K===bi?_.side=C.shadowSide!==null?C.shadowSide:C.side:_.side=C.shadowSide!==null?C.shadowSide:u[C.side],_.alphaMap=C.alphaMap,_.alphaTest=C.alphaTest,_.map=C.map,_.clipShadows=C.clipShadows,_.clippingPlanes=C.clippingPlanes,_.clipIntersection=C.clipIntersection,_.displacementMap=C.displacementMap,_.displacementScale=C.displacementScale,_.displacementBias=C.displacementBias,_.wireframeLinewidth=C.wireframeLinewidth,_.linewidth=C.linewidth,N.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const D=i.properties.get(_);D.light=N}return _}function b(R,C,N,K,_){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&_===bi)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,R.matrixWorld);const U=t.update(R),O=R.material;if(Array.isArray(O)){const k=U.groups;for(let F=0,X=k.length;F<X;F++){const V=k[F],ct=O[V.materialIndex];if(ct&&ct.visible){const ft=y(R,ct,K,_);R.onBeforeShadow(i,R,C,N,U,ft,V),i.renderBufferDirect(N,null,U,ft,R,V),R.onAfterShadow(i,R,C,N,U,ft,V)}}}else if(O.visible){const k=y(R,O,K,_);R.onBeforeShadow(i,R,C,N,U,k,null),i.renderBufferDirect(N,null,U,k,R,null),R.onAfterShadow(i,R,C,N,U,k,null)}}const D=R.children;for(let U=0,O=D.length;U<O;U++)b(D[U],C,N,K,_)}function P(R){R.target.removeEventListener("dispose",P);for(const N in l){const K=l[N],_=R.target.uuid;_ in K&&(K[_].dispose(),delete K[_])}}}const y_={[cc]:lc,[dc]:fc,[hc]:pc,[rr]:uc,[lc]:cc,[fc]:dc,[pc]:hc,[uc]:rr};function M_(i){function t(){let I=!1;const Mt=new Re;let j=null;const B=new Re(0,0,0,0);return{setMask:function(J){j!==J&&!I&&(i.colorMask(J,J,J,J),j=J)},setLocked:function(J){I=J},setClear:function(J,at,Pt,Jt,jt){jt===!0&&(J*=Jt,at*=Jt,Pt*=Jt),Mt.set(J,at,Pt,Jt),B.equals(Mt)===!1&&(i.clearColor(J,at,Pt,Jt),B.copy(Mt))},reset:function(){I=!1,j=null,B.set(-1,0,0,0)}}}function e(){let I=!1,Mt=!1,j=null,B=null,J=null;return{setReversed:function(at){Mt=at},setTest:function(at){at?Et(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(at){j!==at&&!I&&(i.depthMask(at),j=at)},setFunc:function(at){if(Mt&&(at=y_[at]),B!==at){switch(at){case cc:i.depthFunc(i.NEVER);break;case lc:i.depthFunc(i.ALWAYS);break;case dc:i.depthFunc(i.LESS);break;case rr:i.depthFunc(i.LEQUAL);break;case hc:i.depthFunc(i.EQUAL);break;case uc:i.depthFunc(i.GEQUAL);break;case fc:i.depthFunc(i.GREATER);break;case pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}B=at}},setLocked:function(at){I=at},setClear:function(at){J!==at&&(i.clearDepth(at),J=at)},reset:function(){I=!1,j=null,B=null,J=null}}}function n(){let I=!1,Mt=null,j=null,B=null,J=null,at=null,Pt=null,Jt=null,jt=null;return{setTest:function(ie){I||(ie?Et(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(ie){Mt!==ie&&!I&&(i.stencilMask(ie),Mt=ie)},setFunc:function(ie,ue,Ge){(j!==ie||B!==ue||J!==Ge)&&(i.stencilFunc(ie,ue,Ge),j=ie,B=ue,J=Ge)},setOp:function(ie,ue,Ge){(at!==ie||Pt!==ue||Jt!==Ge)&&(i.stencilOp(ie,ue,Ge),at=ie,Pt=ue,Jt=Ge)},setLocked:function(ie){I=ie},setClear:function(ie){jt!==ie&&(i.clearStencil(ie),jt=ie)},reset:function(){I=!1,Mt=null,j=null,B=null,J=null,at=null,Pt=null,Jt=null,jt=null}}}const s=new t,r=new e,o=new n,a=new WeakMap,c=new WeakMap;let l={},d={},u=new WeakMap,h=[],f=null,g=!1,v=null,m=null,p=null,x=null,y=null,b=null,P=null,R=new ee(0,0,0),C=0,N=!1,K=null,_=null,w=null,D=null,U=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,F=0;const X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(F=parseFloat(/^WebGL (\d)/.exec(X)[1]),k=F>=1):X.indexOf("OpenGL ES")!==-1&&(F=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),k=F>=2);let V=null,ct={};const ft=i.getParameter(i.SCISSOR_BOX),gt=i.getParameter(i.VIEWPORT),Ot=new Re().fromArray(ft),Zt=new Re().fromArray(gt);function et(I,Mt,j,B){const J=new Uint8Array(4),at=i.createTexture();i.bindTexture(I,at),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<j;Pt++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(Mt,0,i.RGBA,1,1,B,0,i.RGBA,i.UNSIGNED_BYTE,J):i.texImage2D(Mt+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,J);return at}const pt={};pt[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),pt[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pt[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),Et(i.DEPTH_TEST),r.setFunc(rr),Q(!1),ht(Dl),Et(i.CULL_FACE),E(ji);function Et(I){l[I]!==!0&&(i.enable(I),l[I]=!0)}function St(I){l[I]!==!1&&(i.disable(I),l[I]=!1)}function Ht(I,Mt){return d[I]!==Mt?(i.bindFramebuffer(I,Mt),d[I]=Mt,I===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=Mt),I===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=Mt),!0):!1}function zt(I,Mt){let j=h,B=!1;if(I){j=u.get(Mt),j===void 0&&(j=[],u.set(Mt,j));const J=I.textures;if(j.length!==J.length||j[0]!==i.COLOR_ATTACHMENT0){for(let at=0,Pt=J.length;at<Pt;at++)j[at]=i.COLOR_ATTACHMENT0+at;j.length=J.length,B=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,B=!0);B&&i.drawBuffers(j)}function se(I){return f!==I?(i.useProgram(I),f=I,!0):!1}const Z={[xs]:i.FUNC_ADD,[vu]:i.FUNC_SUBTRACT,[xu]:i.FUNC_REVERSE_SUBTRACT};Z[yu]=i.MIN,Z[Mu]=i.MAX;const tt={[Su]:i.ZERO,[wu]:i.ONE,[Eu]:i.SRC_COLOR,[oc]:i.SRC_ALPHA,[Pu]:i.SRC_ALPHA_SATURATE,[Ru]:i.DST_COLOR,[Tu]:i.DST_ALPHA,[bu]:i.ONE_MINUS_SRC_COLOR,[ac]:i.ONE_MINUS_SRC_ALPHA,[Cu]:i.ONE_MINUS_DST_COLOR,[Au]:i.ONE_MINUS_DST_ALPHA,[Iu]:i.CONSTANT_COLOR,[Lu]:i.ONE_MINUS_CONSTANT_COLOR,[Du]:i.CONSTANT_ALPHA,[Uu]:i.ONE_MINUS_CONSTANT_ALPHA};function E(I,Mt,j,B,J,at,Pt,Jt,jt,ie){if(I===ji){g===!0&&(St(i.BLEND),g=!1);return}if(g===!1&&(Et(i.BLEND),g=!0),I!==_u){if(I!==v||ie!==N){if((m!==xs||y!==xs)&&(i.blendEquation(i.FUNC_ADD),m=xs,y=xs),ie)switch(I){case Qs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sr:i.blendFunc(i.ONE,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Qs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case sr:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ul:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}p=null,x=null,b=null,P=null,R.set(0,0,0),C=0,v=I,N=ie}return}J=J||Mt,at=at||j,Pt=Pt||B,(Mt!==m||J!==y)&&(i.blendEquationSeparate(Z[Mt],Z[J]),m=Mt,y=J),(j!==p||B!==x||at!==b||Pt!==P)&&(i.blendFuncSeparate(tt[j],tt[B],tt[at],tt[Pt]),p=j,x=B,b=at,P=Pt),(Jt.equals(R)===!1||jt!==C)&&(i.blendColor(Jt.r,Jt.g,Jt.b,jt),R.copy(Jt),C=jt),v=I,N=!1}function $(I,Mt){I.side===hn?St(i.CULL_FACE):Et(i.CULL_FACE);let j=I.side===Ln;Mt&&(j=!j),Q(j),I.blending===Qs&&I.transparent===!1?E(ji):E(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),s.setMask(I.colorWrite);const B=I.stencilWrite;o.setTest(B),B&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Vt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Et(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function Q(I){K!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),K=I)}function ht(I){I!==mu?(Et(i.CULL_FACE),I!==_&&(I===Dl?i.cullFace(i.BACK):I===gu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),_=I}function _t(I){I!==w&&(k&&i.lineWidth(I),w=I)}function Vt(I,Mt,j){I?(Et(i.POLYGON_OFFSET_FILL),(D!==Mt||U!==j)&&(i.polygonOffset(Mt,j),D=Mt,U=j)):St(i.POLYGON_OFFSET_FILL)}function Ct(I){I?Et(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function S(I){I===void 0&&(I=i.TEXTURE0+O-1),V!==I&&(i.activeTexture(I),V=I)}function M(I,Mt,j){j===void 0&&(V===null?j=i.TEXTURE0+O-1:j=V);let B=ct[j];B===void 0&&(B={type:void 0,texture:void 0},ct[j]=B),(B.type!==I||B.texture!==Mt)&&(V!==j&&(i.activeTexture(j),V=j),i.bindTexture(I,Mt||pt[I]),B.type=I,B.texture=Mt)}function W(){const I=ct[V];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function it(){try{i.compressedTexImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function dt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function st(){try{i.texSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function rt(){try{i.texSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function xt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function wt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ne(){try{i.texStorage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function nt(){try{i.texStorage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function bt(){try{i.texImage2D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Nt(){try{i.texImage3D.apply(i,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Gt(I){Ot.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Ot.copy(I))}function yt(I){Zt.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),Zt.copy(I))}function oe(I,Mt){let j=c.get(Mt);j===void 0&&(j=new WeakMap,c.set(Mt,j));let B=j.get(I);B===void 0&&(B=i.getUniformBlockIndex(Mt,I.name),j.set(I,B))}function Tt(I,Mt){const B=c.get(Mt).get(I);a.get(Mt)!==B&&(i.uniformBlockBinding(Mt,B,I.__bindingPointIndex),a.set(Mt,B))}function Wt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),l={},V=null,ct={},d={},u=new WeakMap,h=[],f=null,g=!1,v=null,m=null,p=null,x=null,y=null,b=null,P=null,R=new ee(0,0,0),C=0,N=!1,K=null,_=null,w=null,D=null,U=null,Ot.set(0,0,i.canvas.width,i.canvas.height),Zt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:Et,disable:St,bindFramebuffer:Ht,drawBuffers:zt,useProgram:se,setBlending:E,setMaterial:$,setFlipSided:Q,setCullFace:ht,setLineWidth:_t,setPolygonOffset:Vt,setScissorTest:Ct,activeTexture:S,bindTexture:M,unbindTexture:W,compressedTexImage2D:it,compressedTexImage3D:dt,texImage2D:bt,texImage3D:Nt,updateUBOMapping:oe,uniformBlockBinding:Tt,texStorage2D:ne,texStorage3D:nt,texSubImage2D:st,texSubImage3D:rt,compressedTexSubImage2D:xt,compressedTexSubImage3D:wt,scissor:Gt,viewport:yt,reset:Wt}}function bd(i,t,e,n){const s=S_(n);switch(e){case mh:return i*t;case _h:return i*t;case vh:return i*t*2;case xh:return i*t/s.components*s.byteLength;case il:return i*t/s.components*s.byteLength;case yh:return i*t*2/s.components*s.byteLength;case sl:return i*t*2/s.components*s.byteLength;case gh:return i*t*3/s.components*s.byteLength;case si:return i*t*4/s.components*s.byteLength;case rl:return i*t*4/s.components*s.byteLength;case Do:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case No:case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xc:case Mc:return Math.max(i,16)*Math.max(t,8)/4;case vc:case yc:return Math.max(i,8)*Math.max(t,8)/2;case Sc:case wc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Dc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Oo:case zc:case kc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Mh:case Vc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Hc:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function S_(i){switch(i){case Ii:case uh:return{byteLength:1,components:1};case Vr:case fh:case fr:return{byteLength:2,components:1};case el:case nl:return{byteLength:2,components:4};case Es:case tl:case Ti:return{byteLength:4,components:1};case ph:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function w_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Lt,d=new WeakMap;let u;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(S,M){return f?new OffscreenCanvas(S,M):Hr("canvas")}function v(S,M,W){let it=1;const dt=Ct(S);if((dt.width>W||dt.height>W)&&(it=W/Math.max(dt.width,dt.height)),it<1)if(typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&S instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&S instanceof ImageBitmap||typeof VideoFrame<"u"&&S instanceof VideoFrame){const st=Math.floor(it*dt.width),rt=Math.floor(it*dt.height);u===void 0&&(u=g(st,rt));const xt=M?g(st,rt):u;return xt.width=st,xt.height=rt,xt.getContext("2d").drawImage(S,0,0,st,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+st+"x"+rt+")."),xt}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),S;return S}function m(S){return S.generateMipmaps&&S.minFilter!==Wn&&S.minFilter!==ni}function p(S){i.generateMipmap(S)}function x(S,M,W,it,dt=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let st=M;if(M===i.RED&&(W===i.FLOAT&&(st=i.R32F),W===i.HALF_FLOAT&&(st=i.R16F),W===i.UNSIGNED_BYTE&&(st=i.R8)),M===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(st=i.R8UI),W===i.UNSIGNED_SHORT&&(st=i.R16UI),W===i.UNSIGNED_INT&&(st=i.R32UI),W===i.BYTE&&(st=i.R8I),W===i.SHORT&&(st=i.R16I),W===i.INT&&(st=i.R32I)),M===i.RG&&(W===i.FLOAT&&(st=i.RG32F),W===i.HALF_FLOAT&&(st=i.RG16F),W===i.UNSIGNED_BYTE&&(st=i.RG8)),M===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(st=i.RG8UI),W===i.UNSIGNED_SHORT&&(st=i.RG16UI),W===i.UNSIGNED_INT&&(st=i.RG32UI),W===i.BYTE&&(st=i.RG8I),W===i.SHORT&&(st=i.RG16I),W===i.INT&&(st=i.RG32I)),M===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(st=i.RGB8UI),W===i.UNSIGNED_SHORT&&(st=i.RGB16UI),W===i.UNSIGNED_INT&&(st=i.RGB32UI),W===i.BYTE&&(st=i.RGB8I),W===i.SHORT&&(st=i.RGB16I),W===i.INT&&(st=i.RGB32I)),M===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(st=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(st=i.RGBA16UI),W===i.UNSIGNED_INT&&(st=i.RGBA32UI),W===i.BYTE&&(st=i.RGBA8I),W===i.SHORT&&(st=i.RGBA16I),W===i.INT&&(st=i.RGBA32I)),M===i.RGB&&W===i.UNSIGNED_INT_5_9_9_9_REV&&(st=i.RGB9_E5),M===i.RGBA){const rt=dt?qo:Ae.getTransfer(it);W===i.FLOAT&&(st=i.RGBA32F),W===i.HALF_FLOAT&&(st=i.RGBA16F),W===i.UNSIGNED_BYTE&&(st=rt===Ve?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT_4_4_4_4&&(st=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(st=i.RGB5_A1)}return(st===i.R16F||st===i.R32F||st===i.RG16F||st===i.RG32F||st===i.RGBA16F||st===i.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function y(S,M){let W;return S?M===null||M===Es||M===cr?W=i.DEPTH24_STENCIL8:M===Ti?W=i.DEPTH32F_STENCIL8:M===Vr&&(W=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Es||M===cr?W=i.DEPTH_COMPONENT24:M===Ti?W=i.DEPTH_COMPONENT32F:M===Vr&&(W=i.DEPTH_COMPONENT16),W}function b(S,M){return m(S)===!0||S.isFramebufferTexture&&S.minFilter!==Wn&&S.minFilter!==ni?Math.log2(Math.max(M.width,M.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?M.mipmaps.length:1}function P(S){const M=S.target;M.removeEventListener("dispose",P),C(M),M.isVideoTexture&&d.delete(M)}function R(S){const M=S.target;M.removeEventListener("dispose",R),K(M)}function C(S){const M=n.get(S);if(M.__webglInit===void 0)return;const W=S.source,it=h.get(W);if(it){const dt=it[M.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&N(S),Object.keys(it).length===0&&h.delete(W)}n.remove(S)}function N(S){const M=n.get(S);i.deleteTexture(M.__webglTexture);const W=S.source,it=h.get(W);delete it[M.__cacheKey],o.memory.textures--}function K(S){const M=n.get(S);if(S.depthTexture&&S.depthTexture.dispose(),S.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(M.__webglFramebuffer[it]))for(let dt=0;dt<M.__webglFramebuffer[it].length;dt++)i.deleteFramebuffer(M.__webglFramebuffer[it][dt]);else i.deleteFramebuffer(M.__webglFramebuffer[it]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[it])}else{if(Array.isArray(M.__webglFramebuffer))for(let it=0;it<M.__webglFramebuffer.length;it++)i.deleteFramebuffer(M.__webglFramebuffer[it]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let it=0;it<M.__webglColorRenderbuffer.length;it++)M.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[it]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const W=S.textures;for(let it=0,dt=W.length;it<dt;it++){const st=n.get(W[it]);st.__webglTexture&&(i.deleteTexture(st.__webglTexture),o.memory.textures--),n.remove(W[it])}n.remove(S)}let _=0;function w(){_=0}function D(){const S=_;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),_+=1,S}function U(S){const M=[];return M.push(S.wrapS),M.push(S.wrapT),M.push(S.wrapR||0),M.push(S.magFilter),M.push(S.minFilter),M.push(S.anisotropy),M.push(S.internalFormat),M.push(S.format),M.push(S.type),M.push(S.generateMipmaps),M.push(S.premultiplyAlpha),M.push(S.flipY),M.push(S.unpackAlignment),M.push(S.colorSpace),M.join()}function O(S,M){const W=n.get(S);if(S.isVideoTexture&&_t(S),S.isRenderTargetTexture===!1&&S.version>0&&W.__version!==S.version){const it=S.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(W,S,M);return}}e.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+M)}function k(S,M){const W=n.get(S);if(S.version>0&&W.__version!==S.version){Zt(W,S,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+M)}function F(S,M){const W=n.get(S);if(S.version>0&&W.__version!==S.version){Zt(W,S,M);return}e.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+M)}function X(S,M){const W=n.get(S);if(S.version>0&&W.__version!==S.version){et(W,S,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+M)}const V={[He]:i.REPEAT,[un]:i.CLAMP_TO_EDGE,[_c]:i.MIRRORED_REPEAT},ct={[Wn]:i.NEAREST,[Gu]:i.NEAREST_MIPMAP_NEAREST,[to]:i.NEAREST_MIPMAP_LINEAR,[ni]:i.LINEAR,[ma]:i.LINEAR_MIPMAP_NEAREST,[Ms]:i.LINEAR_MIPMAP_LINEAR},ft={[Ju]:i.NEVER,[sf]:i.ALWAYS,[ju]:i.LESS,[wh]:i.LEQUAL,[Qu]:i.EQUAL,[nf]:i.GEQUAL,[tf]:i.GREATER,[ef]:i.NOTEQUAL};function gt(S,M){if(M.type===Ti&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===ni||M.magFilter===ma||M.magFilter===to||M.magFilter===Ms||M.minFilter===ni||M.minFilter===ma||M.minFilter===to||M.minFilter===Ms)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,V[M.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,V[M.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,V[M.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,ct[M.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,ct[M.minFilter]),M.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,ft[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Wn||M.minFilter!==to&&M.minFilter!==Ms||M.type===Ti&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Ot(S,M){let W=!1;S.__webglInit===void 0&&(S.__webglInit=!0,M.addEventListener("dispose",P));const it=M.source;let dt=h.get(it);dt===void 0&&(dt={},h.set(it,dt));const st=U(M);if(st!==S.__cacheKey){dt[st]===void 0&&(dt[st]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),dt[st].usedTimes++;const rt=dt[S.__cacheKey];rt!==void 0&&(dt[S.__cacheKey].usedTimes--,rt.usedTimes===0&&N(M)),S.__cacheKey=st,S.__webglTexture=dt[st].texture}return W}function Zt(S,M,W){let it=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(it=i.TEXTURE_3D);const dt=Ot(S,M),st=M.source;e.bindTexture(it,S.__webglTexture,i.TEXTURE0+W);const rt=n.get(st);if(st.version!==rt.__version||dt===!0){e.activeTexture(i.TEXTURE0+W);const xt=Ae.getPrimaries(Ae.workingColorSpace),wt=M.colorSpace===Ji?null:Ae.getPrimaries(M.colorSpace),ne=M.colorSpace===Ji||xt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let nt=v(M.image,!1,s.maxTextureSize);nt=Vt(M,nt);const bt=r.convert(M.format,M.colorSpace),Nt=r.convert(M.type);let Gt=x(M.internalFormat,bt,Nt,M.colorSpace,M.isVideoTexture);gt(it,M);let yt;const oe=M.mipmaps,Tt=M.isVideoTexture!==!0,Wt=rt.__version===void 0||dt===!0,I=st.dataReady,Mt=b(M,nt);if(M.isDepthTexture)Gt=y(M.format===lr,M.type),Wt&&(Tt?e.texStorage2D(i.TEXTURE_2D,1,Gt,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,Gt,nt.width,nt.height,0,bt,Nt,null));else if(M.isDataTexture)if(oe.length>0){Tt&&Wt&&e.texStorage2D(i.TEXTURE_2D,Mt,Gt,oe[0].width,oe[0].height);for(let j=0,B=oe.length;j<B;j++)yt=oe[j],Tt?I&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,yt.width,yt.height,bt,Nt,yt.data):e.texImage2D(i.TEXTURE_2D,j,Gt,yt.width,yt.height,0,bt,Nt,yt.data);M.generateMipmaps=!1}else Tt?(Wt&&e.texStorage2D(i.TEXTURE_2D,Mt,Gt,nt.width,nt.height),I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,nt.width,nt.height,bt,Nt,nt.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,nt.width,nt.height,0,bt,Nt,nt.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Tt&&Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Gt,oe[0].width,oe[0].height,nt.depth);for(let j=0,B=oe.length;j<B;j++)if(yt=oe[j],M.format!==si)if(bt!==null)if(Tt){if(I)if(M.layerUpdates.size>0){const J=bd(yt.width,yt.height,M.format,M.type);for(const at of M.layerUpdates){const Pt=yt.data.subarray(at*J/yt.data.BYTES_PER_ELEMENT,(at+1)*J/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,at,yt.width,yt.height,1,bt,Pt,0,0)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,yt.width,yt.height,nt.depth,bt,yt.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,j,Gt,yt.width,yt.height,nt.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Tt?I&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,j,0,0,0,yt.width,yt.height,nt.depth,bt,Nt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,j,Gt,yt.width,yt.height,nt.depth,0,bt,Nt,yt.data)}else{Tt&&Wt&&e.texStorage2D(i.TEXTURE_2D,Mt,Gt,oe[0].width,oe[0].height);for(let j=0,B=oe.length;j<B;j++)yt=oe[j],M.format!==si?bt!==null?Tt?I&&e.compressedTexSubImage2D(i.TEXTURE_2D,j,0,0,yt.width,yt.height,bt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,j,Gt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Tt?I&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,yt.width,yt.height,bt,Nt,yt.data):e.texImage2D(i.TEXTURE_2D,j,Gt,yt.width,yt.height,0,bt,Nt,yt.data)}else if(M.isDataArrayTexture)if(Tt){if(Wt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Mt,Gt,nt.width,nt.height,nt.depth),I)if(M.layerUpdates.size>0){const j=bd(nt.width,nt.height,M.format,M.type);for(const B of M.layerUpdates){const J=nt.data.subarray(B*j/nt.data.BYTES_PER_ELEMENT,(B+1)*j/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,B,nt.width,nt.height,1,bt,Nt,J)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,bt,Nt,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,nt.width,nt.height,nt.depth,0,bt,Nt,nt.data);else if(M.isData3DTexture)Tt?(Wt&&e.texStorage3D(i.TEXTURE_3D,Mt,Gt,nt.width,nt.height,nt.depth),I&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,bt,Nt,nt.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,nt.width,nt.height,nt.depth,0,bt,Nt,nt.data);else if(M.isFramebufferTexture){if(Wt)if(Tt)e.texStorage2D(i.TEXTURE_2D,Mt,Gt,nt.width,nt.height);else{let j=nt.width,B=nt.height;for(let J=0;J<Mt;J++)e.texImage2D(i.TEXTURE_2D,J,Gt,j,B,0,bt,Nt,null),j>>=1,B>>=1}}else if(oe.length>0){if(Tt&&Wt){const j=Ct(oe[0]);e.texStorage2D(i.TEXTURE_2D,Mt,Gt,j.width,j.height)}for(let j=0,B=oe.length;j<B;j++)yt=oe[j],Tt?I&&e.texSubImage2D(i.TEXTURE_2D,j,0,0,bt,Nt,yt):e.texImage2D(i.TEXTURE_2D,j,Gt,bt,Nt,yt);M.generateMipmaps=!1}else if(Tt){if(Wt){const j=Ct(nt);e.texStorage2D(i.TEXTURE_2D,Mt,Gt,j.width,j.height)}I&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Nt,nt)}else e.texImage2D(i.TEXTURE_2D,0,Gt,bt,Nt,nt);m(M)&&p(it),rt.__version=st.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function et(S,M,W){if(M.image.length!==6)return;const it=Ot(S,M),dt=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+W);const st=n.get(dt);if(dt.version!==st.__version||it===!0){e.activeTexture(i.TEXTURE0+W);const rt=Ae.getPrimaries(Ae.workingColorSpace),xt=M.colorSpace===Ji?null:Ae.getPrimaries(M.colorSpace),wt=M.colorSpace===Ji||rt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt);const ne=M.isCompressedTexture||M.image[0].isCompressedTexture,nt=M.image[0]&&M.image[0].isDataTexture,bt=[];for(let B=0;B<6;B++)!ne&&!nt?bt[B]=v(M.image[B],!0,s.maxCubemapSize):bt[B]=nt?M.image[B].image:M.image[B],bt[B]=Vt(M,bt[B]);const Nt=bt[0],Gt=r.convert(M.format,M.colorSpace),yt=r.convert(M.type),oe=x(M.internalFormat,Gt,yt,M.colorSpace),Tt=M.isVideoTexture!==!0,Wt=st.__version===void 0||it===!0,I=dt.dataReady;let Mt=b(M,Nt);gt(i.TEXTURE_CUBE_MAP,M);let j;if(ne){Tt&&Wt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,oe,Nt.width,Nt.height);for(let B=0;B<6;B++){j=bt[B].mipmaps;for(let J=0;J<j.length;J++){const at=j[J];M.format!==si?Gt!==null?Tt?I&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,J,0,0,at.width,at.height,Gt,at.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,J,oe,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,J,0,0,at.width,at.height,Gt,yt,at.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,J,oe,at.width,at.height,0,Gt,yt,at.data)}}}else{if(j=M.mipmaps,Tt&&Wt){j.length>0&&Mt++;const B=Ct(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Mt,oe,B.width,B.height)}for(let B=0;B<6;B++)if(nt){Tt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,bt[B].width,bt[B].height,Gt,yt,bt[B].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,oe,bt[B].width,bt[B].height,0,Gt,yt,bt[B].data);for(let J=0;J<j.length;J++){const Pt=j[J].image[B].image;Tt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,J+1,0,0,Pt.width,Pt.height,Gt,yt,Pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,J+1,oe,Pt.width,Pt.height,0,Gt,yt,Pt.data)}}else{Tt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,0,0,Gt,yt,bt[B]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,0,oe,Gt,yt,bt[B]);for(let J=0;J<j.length;J++){const at=j[J];Tt?I&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,J+1,0,0,Gt,yt,at.image[B]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+B,J+1,oe,Gt,yt,at.image[B])}}}m(M)&&p(i.TEXTURE_CUBE_MAP),st.__version=dt.version,M.onUpdate&&M.onUpdate(M)}S.__version=M.version}function pt(S,M,W,it,dt,st){const rt=r.convert(W.format,W.colorSpace),xt=r.convert(W.type),wt=x(W.internalFormat,rt,xt,W.colorSpace);if(!n.get(M).__hasExternalTextures){const nt=Math.max(1,M.width>>st),bt=Math.max(1,M.height>>st);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,st,wt,nt,bt,M.depth,0,rt,xt,null):e.texImage2D(dt,st,wt,nt,bt,0,rt,xt,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),ht(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,dt,n.get(W).__webglTexture,0,Q(M)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,dt,n.get(W).__webglTexture,st),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(S,M,W){if(i.bindRenderbuffer(i.RENDERBUFFER,S),M.depthBuffer){const it=M.depthTexture,dt=it&&it.isDepthTexture?it.type:null,st=y(M.stencilBuffer,dt),rt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=Q(M);ht(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,st,M.width,M.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,st,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,st,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,S)}else{const it=M.textures;for(let dt=0;dt<it.length;dt++){const st=it[dt],rt=r.convert(st.format,st.colorSpace),xt=r.convert(st.type),wt=x(st.internalFormat,rt,xt,st.colorSpace),ne=Q(M);W&&ht(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,wt,M.width,M.height):ht(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,wt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,wt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(S,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),O(M.depthTexture,0);const it=n.get(M.depthTexture).__webglTexture,dt=Q(M);if(M.depthTexture.format===tr)ht(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,it,0);else if(M.depthTexture.format===lr)ht(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0,dt):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,it,0);else throw new Error("Unknown depthTexture format")}function Ht(S){const M=n.get(S),W=S.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==S.depthTexture){const it=S.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),it){const dt=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,it.removeEventListener("dispose",dt)};it.addEventListener("dispose",dt),M.__depthDisposeCallback=dt}M.__boundDepthTexture=it}if(S.depthTexture&&!M.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");St(M.__webglFramebuffer,S)}else if(W){M.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[it]),M.__webglDepthbuffer[it]===void 0)M.__webglDepthbuffer[it]=i.createRenderbuffer(),Et(M.__webglDepthbuffer[it],S,!1);else{const dt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,st=M.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,st),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,st)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),Et(M.__webglDepthbuffer,S,!1);else{const it=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,dt),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,dt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(S,M,W){const it=n.get(S);M!==void 0&&pt(it.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&Ht(S)}function se(S){const M=S.texture,W=n.get(S),it=n.get(M);S.addEventListener("dispose",R);const dt=S.textures,st=S.isWebGLCubeRenderTarget===!0,rt=dt.length>1;if(rt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=M.version,o.memory.textures++),st){W.__webglFramebuffer=[];for(let xt=0;xt<6;xt++)if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer[xt]=[];for(let wt=0;wt<M.mipmaps.length;wt++)W.__webglFramebuffer[xt][wt]=i.createFramebuffer()}else W.__webglFramebuffer[xt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){W.__webglFramebuffer=[];for(let xt=0;xt<M.mipmaps.length;xt++)W.__webglFramebuffer[xt]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(rt)for(let xt=0,wt=dt.length;xt<wt;xt++){const ne=n.get(dt[xt]);ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&ht(S)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let xt=0;xt<dt.length;xt++){const wt=dt[xt];W.__webglColorRenderbuffer[xt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[xt]);const ne=r.convert(wt.format,wt.colorSpace),nt=r.convert(wt.type),bt=x(wt.internalFormat,ne,nt,wt.colorSpace,S.isXRRenderTarget===!0),Nt=Q(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt,bt,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,W.__webglColorRenderbuffer[xt])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Et(W.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(st){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),gt(i.TEXTURE_CUBE_MAP,M);for(let xt=0;xt<6;xt++)if(M.mipmaps&&M.mipmaps.length>0)for(let wt=0;wt<M.mipmaps.length;wt++)pt(W.__webglFramebuffer[xt][wt],S,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,wt);else pt(W.__webglFramebuffer[xt],S,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0);m(M)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(rt){for(let xt=0,wt=dt.length;xt<wt;xt++){const ne=dt[xt],nt=n.get(ne);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture),gt(i.TEXTURE_2D,ne),pt(W.__webglFramebuffer,S,ne,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,0),m(ne)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let xt=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(xt=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,it.__webglTexture),gt(xt,M),M.mipmaps&&M.mipmaps.length>0)for(let wt=0;wt<M.mipmaps.length;wt++)pt(W.__webglFramebuffer[wt],S,M,i.COLOR_ATTACHMENT0,xt,wt);else pt(W.__webglFramebuffer,S,M,i.COLOR_ATTACHMENT0,xt,0);m(M)&&p(xt),e.unbindTexture()}S.depthBuffer&&Ht(S)}function Z(S){const M=S.textures;for(let W=0,it=M.length;W<it;W++){const dt=M[W];if(m(dt)){const st=S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,rt=n.get(dt).__webglTexture;e.bindTexture(st,rt),p(st),e.unbindTexture()}}}const tt=[],E=[];function $(S){if(S.samples>0){if(ht(S)===!1){const M=S.textures,W=S.width,it=S.height;let dt=i.COLOR_BUFFER_BIT;const st=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=n.get(S),xt=M.length>1;if(xt)for(let wt=0;wt<M.length;wt++)e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let wt=0;wt<M.length;wt++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),xt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,rt.__webglColorRenderbuffer[wt]);const ne=n.get(M[wt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,W,it,0,0,W,it,dt,i.NEAREST),c===!0&&(tt.length=0,E.length=0,tt.push(i.COLOR_ATTACHMENT0+wt),S.depthBuffer&&S.resolveDepthBuffer===!1&&(tt.push(st),E.push(st),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,tt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),xt)for(let wt=0;wt<M.length;wt++){e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,rt.__webglColorRenderbuffer[wt]);const ne=n.get(M[wt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.TEXTURE_2D,ne,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){const M=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Q(S){return Math.min(s.maxSamples,S.samples)}function ht(S){const M=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function _t(S){const M=o.render.frame;d.get(S)!==M&&(d.set(S,M),S.update())}function Vt(S,M){const W=S.colorSpace,it=S.format,dt=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||W!==os&&W!==Ji&&(Ae.getTransfer(W)===Ve?(it!==si||dt!==Ii)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),M}function Ct(S){return typeof HTMLImageElement<"u"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame<"u"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=w,this.setTexture2D=O,this.setTexture2DArray=k,this.setTexture3D=F,this.setTextureCube=X,this.rebindTextures=zt,this.setupRenderTarget=se,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ht}function E_(i,t){function e(n,s=Ji){let r;const o=Ae.getTransfer(s);if(n===Ii)return i.UNSIGNED_BYTE;if(n===el)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ph)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uh)return i.BYTE;if(n===fh)return i.SHORT;if(n===Vr)return i.UNSIGNED_SHORT;if(n===tl)return i.INT;if(n===Es)return i.UNSIGNED_INT;if(n===Ti)return i.FLOAT;if(n===fr)return i.HALF_FLOAT;if(n===mh)return i.ALPHA;if(n===gh)return i.RGB;if(n===si)return i.RGBA;if(n===_h)return i.LUMINANCE;if(n===vh)return i.LUMINANCE_ALPHA;if(n===tr)return i.DEPTH_COMPONENT;if(n===lr)return i.DEPTH_STENCIL;if(n===xh)return i.RED;if(n===il)return i.RED_INTEGER;if(n===yh)return i.RG;if(n===sl)return i.RG_INTEGER;if(n===rl)return i.RGBA_INTEGER;if(n===Do||n===Uo||n===No||n===Fo)if(o===Ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Do)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===No)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vc||n===xc||n===yc||n===Mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sc||n===wc||n===Ec)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Sc||n===wc)return o===Ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ec)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bc||n===Tc||n===Ac||n===Rc||n===Cc||n===Pc||n===Ic||n===Lc||n===Dc||n===Uc||n===Nc||n===Fc||n===Oc||n===Bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Tc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ac)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Pc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ic)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Lc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Dc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Uc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Nc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Fc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Oc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return o===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oo||n===zc||n===kc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Oo)return o===Ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Mh||n===Vc||n===Hc||n===Gc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Oo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class b_ extends In{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Yt extends tn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const T_={type:"move"};class Wa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,n),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const A_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,R_=`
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

}`;class C_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new wn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ui({vertexShader:A_,fragmentShader:R_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new A(new Le(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class P_ extends Ts{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,d=null,u=null,h=null,f=null,g=null;const v=new C_,m=e.getContextAttributes();let p=null,x=null;const y=[],b=[],P=new Lt;let R=null;const C=new In;C.layers.enable(1),C.viewport=new Re;const N=new In;N.layers.enable(2),N.viewport=new Re;const K=[C,N],_=new b_;_.layers.enable(1),_.layers.enable(2);let w=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let pt=y[et];return pt===void 0&&(pt=new Wa,y[et]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(et){let pt=y[et];return pt===void 0&&(pt=new Wa,y[et]=pt),pt.getGripSpace()},this.getHand=function(et){let pt=y[et];return pt===void 0&&(pt=new Wa,y[et]=pt),pt.getHandSpace()};function U(et){const pt=b.indexOf(et.inputSource);if(pt===-1)return;const Et=y[pt];Et!==void 0&&(Et.update(et.inputSource,et.frame,l||o),Et.dispatchEvent({type:et.type,data:et.inputSource}))}function O(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",k);for(let et=0;et<y.length;et++){const pt=b[et];pt!==null&&(b[et]=null,y[et].disconnect(pt))}w=null,D=null,v.reset(),t.setRenderTarget(p),f=null,h=null,u=null,s=null,x=null,Zt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){r=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){a=et,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(et){l=et},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(et){if(s=et,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",O),s.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const pt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ss(f.framebufferWidth,f.framebufferHeight,{format:si,type:Ii,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let pt=null,Et=null,St=null;m.depth&&(St=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=m.stencil?lr:tr,Et=m.stencil?cr:Es);const Ht={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=new XRWebGLBinding(s,e),h=u.createProjectionLayer(Ht),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),x=new ss(h.textureWidth,h.textureHeight,{format:si,type:Ii,depthTexture:new Oh(h.textureWidth,h.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Zt.setContext(s),Zt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k(et){for(let pt=0;pt<et.removed.length;pt++){const Et=et.removed[pt],St=b.indexOf(Et);St>=0&&(b[St]=null,y[St].disconnect(Et))}for(let pt=0;pt<et.added.length;pt++){const Et=et.added[pt];let St=b.indexOf(Et);if(St===-1){for(let zt=0;zt<y.length;zt++)if(zt>=b.length){b.push(Et),St=zt;break}else if(b[zt]===null){b[zt]=Et,St=zt;break}if(St===-1)break}const Ht=y[St];Ht&&Ht.connect(Et)}}const F=new L,X=new L;function V(et,pt,Et){F.setFromMatrixPosition(pt.matrixWorld),X.setFromMatrixPosition(Et.matrixWorld);const St=F.distanceTo(X),Ht=pt.projectionMatrix.elements,zt=Et.projectionMatrix.elements,se=Ht[14]/(Ht[10]-1),Z=Ht[14]/(Ht[10]+1),tt=(Ht[9]+1)/Ht[5],E=(Ht[9]-1)/Ht[5],$=(Ht[8]-1)/Ht[0],Q=(zt[8]+1)/zt[0],ht=se*$,_t=se*Q,Vt=St/(-$+Q),Ct=Vt*-$;if(pt.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Ct),et.translateZ(Vt),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Ht[10]===-1)et.projectionMatrix.copy(pt.projectionMatrix),et.projectionMatrixInverse.copy(pt.projectionMatrixInverse);else{const S=se+Vt,M=Z+Vt,W=ht-Ct,it=_t+(St-Ct),dt=tt*Z/M*S,st=E*Z/M*S;et.projectionMatrix.makePerspective(W,it,dt,st,S,M),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function ct(et,pt){pt===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(pt.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(s===null)return;let pt=et.near,Et=et.far;v.texture!==null&&(v.depthNear>0&&(pt=v.depthNear),v.depthFar>0&&(Et=v.depthFar)),_.near=N.near=C.near=pt,_.far=N.far=C.far=Et,(w!==_.near||D!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),w=_.near,D=_.far);const St=et.parent,Ht=_.cameras;ct(_,St);for(let zt=0;zt<Ht.length;zt++)ct(Ht[zt],St);Ht.length===2?V(_,C,N):_.projectionMatrix.copy(C.projectionMatrix),ft(et,_,St)};function ft(et,pt,Et){Et===null?et.matrix.copy(pt.matrixWorld):(et.matrix.copy(Et.matrixWorld),et.matrix.invert(),et.matrix.multiply(pt.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(pt.projectionMatrix),et.projectionMatrixInverse.copy(pt.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=dr*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(et){c=et,h!==null&&(h.fixedFoveation=et),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=et)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_)};let gt=null;function Ot(et,pt){if(d=pt.getViewerPose(l||o),g=pt,d!==null){const Et=d.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let St=!1;Et.length!==_.cameras.length&&(_.cameras.length=0,St=!0);for(let zt=0;zt<Et.length;zt++){const se=Et[zt];let Z=null;if(f!==null)Z=f.getViewport(se);else{const E=u.getViewSubImage(h,se);Z=E.viewport,zt===0&&(t.setRenderTargetTextures(x,E.colorTexture,h.ignoreDepthValues?void 0:E.depthStencilTexture),t.setRenderTarget(x))}let tt=K[zt];tt===void 0&&(tt=new In,tt.layers.enable(zt),tt.viewport=new Re,K[zt]=tt),tt.matrix.fromArray(se.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(se.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Z.x,Z.y,Z.width,Z.height),zt===0&&(_.matrix.copy(tt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),St===!0&&_.cameras.push(tt)}const Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")){const zt=u.getDepthInformation(Et[0]);zt&&zt.isValid&&zt.texture&&v.init(t,zt,s.renderState)}}for(let Et=0;Et<y.length;Et++){const St=b[Et],Ht=y[Et];St!==null&&Ht!==void 0&&Ht.update(St,pt,l||o)}gt&&gt(et,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),g=null}const Zt=new Nh;Zt.setAnimationLoop(Ot),this.setAnimationLoop=function(et){gt=et},this.dispose=function(){}}}const fs=new hi,I_=new Ue;function L_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ih(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,y,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,x,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ln&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ln&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const x=t.get(p),y=x.envMap,b=x.envMapRotation;y&&(m.envMap.value=y,fs.copy(b),fs.x*=-1,fs.y*=-1,fs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),m.envMapRotation.value.setFromMatrix4(I_.makeRotationFromEuler(fs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,x,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ln&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){const b=y.program;n.uniformBlockBinding(x,b)}function l(x,y){let b=s[x.id];b===void 0&&(g(x),b=d(x),s[x.id]=b,x.addEventListener("dispose",m));const P=y.program;n.updateUBOMapping(x,P);const R=t.render.frame;r[x.id]!==R&&(h(x),r[x.id]=R)}function d(x){const y=u();x.__bindingPointIndex=y;const b=i.createBuffer(),P=x.__size,R=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,P,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,b),b}function u(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const y=s[x.id],b=x.uniforms,P=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let R=0,C=b.length;R<C;R++){const N=Array.isArray(b[R])?b[R]:[b[R]];for(let K=0,_=N.length;K<_;K++){const w=N[K];if(f(w,R,K,P)===!0){const D=w.__offset,U=Array.isArray(w.value)?w.value:[w.value];let O=0;for(let k=0;k<U.length;k++){const F=U[k],X=v(F);typeof F=="number"||typeof F=="boolean"?(w.__data[0]=F,i.bufferSubData(i.UNIFORM_BUFFER,D+O,w.__data)):F.isMatrix3?(w.__data[0]=F.elements[0],w.__data[1]=F.elements[1],w.__data[2]=F.elements[2],w.__data[3]=0,w.__data[4]=F.elements[3],w.__data[5]=F.elements[4],w.__data[6]=F.elements[5],w.__data[7]=0,w.__data[8]=F.elements[6],w.__data[9]=F.elements[7],w.__data[10]=F.elements[8],w.__data[11]=0):(F.toArray(w.__data,O),O+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,y,b,P){const R=x.value,C=y+"_"+b;if(P[C]===void 0)return typeof R=="number"||typeof R=="boolean"?P[C]=R:P[C]=R.clone(),!0;{const N=P[C];if(typeof R=="number"||typeof R=="boolean"){if(N!==R)return P[C]=R,!0}else if(N.equals(R)===!1)return N.copy(R),!0}return!1}function g(x){const y=x.uniforms;let b=0;const P=16;for(let C=0,N=y.length;C<N;C++){const K=Array.isArray(y[C])?y[C]:[y[C]];for(let _=0,w=K.length;_<w;_++){const D=K[_],U=Array.isArray(D.value)?D.value:[D.value];for(let O=0,k=U.length;O<k;O++){const F=U[O],X=v(F),V=b%P,ct=V%X.boundary,ft=V+ct;b+=ct,ft!==0&&P-ft<X.storage&&(b+=P-ft),D.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=b,b+=X.storage}}}const R=b%P;return R>0&&(b+=P-R),x.__size=b,x.__cache={},this}function v(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function m(x){const y=x.target;y.removeEventListener("dispose",m);const b=o.indexOf(y.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class U_{constructor(t={}){const{canvas:e=Mf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;const f=new Uint32Array(4),g=new Int32Array(4);let v=null,m=null;const p=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ve,this.toneMapping=Qi,this.toneMappingExposure=1;const y=this;let b=!1,P=0,R=0,C=null,N=-1,K=null;const _=new Re,w=new Re;let D=null;const U=new ee(0);let O=0,k=e.width,F=e.height,X=1,V=null,ct=null;const ft=new Re(0,0,k,F),gt=new Re(0,0,k,F);let Ot=!1;const Zt=new dl;let et=!1,pt=!1;const Et=new Ue,St=new Ue,Ht=new L,zt=new Re,se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Z=!1;function tt(){return C===null?X:1}let E=n;function $(T,z){return e.getContext(T,z)}try{const T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Qc}`),e.addEventListener("webglcontextlost",B,!1),e.addEventListener("webglcontextrestored",J,!1),e.addEventListener("webglcontextcreationerror",at,!1),E===null){const z="webgl2";if(E=$(z,T),E===null)throw $(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Q,ht,_t,Vt,Ct,S,M,W,it,dt,st,rt,xt,wt,ne,nt,bt,Nt,Gt,yt,oe,Tt,Wt,I;function Mt(){Q=new zm(E),Q.init(),Tt=new E_(E,Q),ht=new Dm(E,Q,t,Tt),_t=new M_(E),ht.reverseDepthBuffer&&_t.buffers.depth.setReversed(!0),Vt=new Hm(E),Ct=new o_,S=new w_(E,Q,_t,Ct,ht,Tt,Vt),M=new Nm(y),W=new Bm(y),it=new Kf(E),Wt=new Im(E,it),dt=new km(E,it,Vt,Wt),st=new Wm(E,dt,it,Vt),Gt=new Gm(E,ht,S),nt=new Um(Ct),rt=new r_(y,M,W,Q,ht,Wt,nt),xt=new L_(y,Ct),wt=new c_,ne=new p_(Q),Nt=new Pm(y,M,W,_t,st,h,c),bt=new x_(y,st,ht),I=new D_(E,Vt,ht,_t),yt=new Lm(E,Q,Vt),oe=new Vm(E,Q,Vt),Vt.programs=rt.programs,y.capabilities=ht,y.extensions=Q,y.properties=Ct,y.renderLists=wt,y.shadowMap=bt,y.state=_t,y.info=Vt}Mt();const j=new P_(y,E);this.xr=j,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const T=Q.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Q.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(k,F,!1))},this.getSize=function(T){return T.set(k,F)},this.setSize=function(T,z,G=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=T,F=z,e.width=Math.floor(T*X),e.height=Math.floor(z*X),G===!0&&(e.style.width=T+"px",e.style.height=z+"px"),this.setViewport(0,0,T,z)},this.getDrawingBufferSize=function(T){return T.set(k*X,F*X).floor()},this.setDrawingBufferSize=function(T,z,G){k=T,F=z,X=G,e.width=Math.floor(T*G),e.height=Math.floor(z*G),this.setViewport(0,0,T,z)},this.getCurrentViewport=function(T){return T.copy(_)},this.getViewport=function(T){return T.copy(ft)},this.setViewport=function(T,z,G,q){T.isVector4?ft.set(T.x,T.y,T.z,T.w):ft.set(T,z,G,q),_t.viewport(_.copy(ft).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(gt)},this.setScissor=function(T,z,G,q){T.isVector4?gt.set(T.x,T.y,T.z,T.w):gt.set(T,z,G,q),_t.scissor(w.copy(gt).multiplyScalar(X).round())},this.getScissorTest=function(){return Ot},this.setScissorTest=function(T){_t.setScissorTest(Ot=T)},this.setOpaqueSort=function(T){V=T},this.setTransparentSort=function(T){ct=T},this.getClearColor=function(T){return T.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(T=!0,z=!0,G=!0){let q=0;if(T){let H=!1;if(C!==null){const mt=C.texture.format;H=mt===rl||mt===sl||mt===il}if(H){const mt=C.texture.type,At=mt===Ii||mt===Es||mt===Vr||mt===cr||mt===el||mt===nl,Dt=Nt.getClearColor(),Ft=Nt.getClearAlpha(),Qt=Dt.r,$t=Dt.g,Bt=Dt.b;At?(f[0]=Qt,f[1]=$t,f[2]=Bt,f[3]=Ft,E.clearBufferuiv(E.COLOR,0,f)):(g[0]=Qt,g[1]=$t,g[2]=Bt,g[3]=Ft,E.clearBufferiv(E.COLOR,0,g))}else q|=E.COLOR_BUFFER_BIT}z&&(q|=E.DEPTH_BUFFER_BIT,E.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),G&&(q|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",B,!1),e.removeEventListener("webglcontextrestored",J,!1),e.removeEventListener("webglcontextcreationerror",at,!1),wt.dispose(),ne.dispose(),Ct.dispose(),M.dispose(),W.dispose(),st.dispose(),Wt.dispose(),I.dispose(),rt.dispose(),j.dispose(),j.removeEventListener("sessionstart",$e),j.removeEventListener("sessionend",bn),Je.stop()};function B(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function J(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const T=Vt.autoReset,z=bt.enabled,G=bt.autoUpdate,q=bt.needsUpdate,H=bt.type;Mt(),Vt.autoReset=T,bt.enabled=z,bt.autoUpdate=G,bt.needsUpdate=q,bt.type=H}function at(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Pt(T){const z=T.target;z.removeEventListener("dispose",Pt),Jt(z)}function Jt(T){jt(T),Ct.remove(T)}function jt(T){const z=Ct.get(T).programs;z!==void 0&&(z.forEach(function(G){rt.releaseProgram(G)}),T.isShaderMaterial&&rt.releaseShaderCache(T))}this.renderBufferDirect=function(T,z,G,q,H,mt){z===null&&(z=se);const At=H.isMesh&&H.matrixWorld.determinant()<0,Dt=pe(T,z,G,q,H);_t.setMaterial(q,At);let Ft=G.index,Qt=1;if(q.wireframe===!0){if(Ft=dt.getWireframeAttribute(G),Ft===void 0)return;Qt=2}const $t=G.drawRange,Bt=G.attributes.position;let we=$t.start*Qt,Ce=($t.start+$t.count)*Qt;mt!==null&&(we=Math.max(we,mt.start*Qt),Ce=Math.min(Ce,(mt.start+mt.count)*Qt)),Ft!==null?(we=Math.max(we,0),Ce=Math.min(Ce,Ft.count)):Bt!=null&&(we=Math.max(we,0),Ce=Math.min(Ce,Bt.count));const ke=Ce-we;if(ke<0||ke===1/0)return;Wt.setup(H,q,Dt,G,Ft);let _n,xe=yt;if(Ft!==null&&(_n=it.get(Ft),xe=oe,xe.setIndex(_n)),H.isMesh)q.wireframe===!0?(_t.setLineWidth(q.wireframeLinewidth*tt()),xe.setMode(E.LINES)):xe.setMode(E.TRIANGLES);else if(H.isLine){let kt=q.linewidth;kt===void 0&&(kt=1),_t.setLineWidth(kt*tt()),H.isLineSegments?xe.setMode(E.LINES):H.isLineLoop?xe.setMode(E.LINE_LOOP):xe.setMode(E.LINE_STRIP)}else H.isPoints?xe.setMode(E.POINTS):H.isSprite&&xe.setMode(E.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)xe.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))xe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const kt=H._multiDrawStarts,Ye=H._multiDrawCounts,ye=H._multiDrawCount,vn=Ft?it.get(Ft).bytesPerElement:1,gi=Ct.get(q).currentProgram.getUniforms();for(let xn=0;xn<ye;xn++)gi.setValue(E,"_gl_DrawID",xn),xe.render(kt[xn]/vn,Ye[xn])}else if(H.isInstancedMesh)xe.renderInstances(we,ke,H.count);else if(G.isInstancedBufferGeometry){const kt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Ye=Math.min(G.instanceCount,kt);xe.renderInstances(we,ke,Ye)}else xe.render(we,ke)};function ie(T,z,G){T.transparent===!0&&T.side===hn&&T.forceSinglePass===!1?(T.side=Ln,T.needsUpdate=!0,fe(T,z,G),T.side=is,T.needsUpdate=!0,fe(T,z,G),T.side=hn):fe(T,z,G)}this.compile=function(T,z,G=null){G===null&&(G=T),m=ne.get(G),m.init(z),x.push(m),G.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),T!==G&&T.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(m.pushLight(H),H.castShadow&&m.pushShadow(H))}),m.setupLights();const q=new Set;return T.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const mt=H.material;if(mt)if(Array.isArray(mt))for(let At=0;At<mt.length;At++){const Dt=mt[At];ie(Dt,G,H),q.add(Dt)}else ie(mt,G,H),q.add(mt)}),x.pop(),m=null,q},this.compileAsync=function(T,z,G=null){const q=this.compile(T,z,G);return new Promise(H=>{function mt(){if(q.forEach(function(At){Ct.get(At).currentProgram.isReady()&&q.delete(At)}),q.size===0){H(T);return}setTimeout(mt,10)}Q.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let ue=null;function Ge(T){ue&&ue(T)}function $e(){Je.stop()}function bn(){Je.start()}const Je=new Nh;Je.setAnimationLoop(Ge),typeof self<"u"&&Je.setContext(self),this.setAnimationLoop=function(T){ue=T,j.setAnimationLoop(T),T===null?Je.stop():Je.start()},j.addEventListener("sessionstart",$e),j.addEventListener("sessionend",bn),this.render=function(T,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(z),z=j.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,z,C),m=ne.get(T,x.length),m.init(z),x.push(m),St.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),Zt.setFromProjectionMatrix(St),pt=this.localClippingEnabled,et=nt.init(this.clippingPlanes,pt),v=wt.get(T,p.length),v.init(),p.push(v),j.enabled===!0&&j.isPresenting===!0){const mt=y.xr.getDepthSensingMesh();mt!==null&&Fn(mt,z,-1/0,y.sortObjects)}Fn(T,z,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(V,ct),Z=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Z&&Nt.addToRenderList(v,T),this.info.render.frame++,et===!0&&nt.beginShadows();const G=m.state.shadowsArray;bt.render(G,T,z),et===!0&&nt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=v.opaque,H=v.transmissive;if(m.setupLights(),z.isArrayCamera){const mt=z.cameras;if(H.length>0)for(let At=0,Dt=mt.length;At<Dt;At++){const Ft=mt[At];en(q,H,T,Ft)}Z&&Nt.render(T);for(let At=0,Dt=mt.length;At<Dt;At++){const Ft=mt[At];Te(v,T,Ft,Ft.viewport)}}else H.length>0&&en(q,H,T,z),Z&&Nt.render(T),Te(v,T,z);C!==null&&(S.updateMultisampleRenderTarget(C),S.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(y,T,z),Wt.resetDefaultState(),N=-1,K=null,x.pop(),x.length>0?(m=x[x.length-1],et===!0&&nt.setGlobalState(y.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function Fn(T,z,G,q){if(T.visible===!1)return;if(T.layers.test(z.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(z);else if(T.isLight)m.pushLight(T),T.castShadow&&m.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Zt.intersectsSprite(T)){q&&zt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(St);const At=st.update(T),Dt=T.material;Dt.visible&&v.push(T,At,Dt,G,zt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Zt.intersectsObject(T))){const At=st.update(T),Dt=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),zt.copy(T.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),zt.copy(At.boundingSphere.center)),zt.applyMatrix4(T.matrixWorld).applyMatrix4(St)),Array.isArray(Dt)){const Ft=At.groups;for(let Qt=0,$t=Ft.length;Qt<$t;Qt++){const Bt=Ft[Qt],we=Dt[Bt.materialIndex];we&&we.visible&&v.push(T,At,we,G,zt.z,Bt)}}else Dt.visible&&v.push(T,At,Dt,G,zt.z,null)}}const mt=T.children;for(let At=0,Dt=mt.length;At<Dt;At++)Fn(mt[At],z,G,q)}function Te(T,z,G,q){const H=T.opaque,mt=T.transmissive,At=T.transparent;m.setupLightsView(G),et===!0&&nt.setGlobalState(y.clippingPlanes,G),q&&_t.viewport(_.copy(q)),H.length>0&&We(H,z,G),mt.length>0&&We(mt,z,G),At.length>0&&We(At,z,G),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function en(T,z,G,q){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[q.id]===void 0&&(m.state.transmissionRenderTarget[q.id]=new ss(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?fr:Ii,minFilter:Ms,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace}));const mt=m.state.transmissionRenderTarget[q.id],At=q.viewport||_;mt.setSize(At.z,At.w);const Dt=y.getRenderTarget();y.setRenderTarget(mt),y.getClearColor(U),O=y.getClearAlpha(),O<1&&y.setClearColor(16777215,.5),y.clear(),Z&&Nt.render(G);const Ft=y.toneMapping;y.toneMapping=Qi;const Qt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),m.setupLightsView(q),et===!0&&nt.setGlobalState(y.clippingPlanes,q),We(T,G,q),S.updateMultisampleRenderTarget(mt),S.updateRenderTargetMipmap(mt),Q.has("WEBGL_multisampled_render_to_texture")===!1){let $t=!1;for(let Bt=0,we=z.length;Bt<we;Bt++){const Ce=z[Bt],ke=Ce.object,_n=Ce.geometry,xe=Ce.material,kt=Ce.group;if(xe.side===hn&&ke.layers.test(q.layers)){const Ye=xe.side;xe.side=Ln,xe.needsUpdate=!0,an(ke,G,q,_n,xe,kt),xe.side=Ye,xe.needsUpdate=!0,$t=!0}}$t===!0&&(S.updateMultisampleRenderTarget(mt),S.updateRenderTargetMipmap(mt))}y.setRenderTarget(Dt),y.setClearColor(U,O),Qt!==void 0&&(q.viewport=Qt),y.toneMapping=Ft}function We(T,z,G){const q=z.isScene===!0?z.overrideMaterial:null;for(let H=0,mt=T.length;H<mt;H++){const At=T[H],Dt=At.object,Ft=At.geometry,Qt=q===null?At.material:q,$t=At.group;Dt.layers.test(G.layers)&&an(Dt,z,G,Ft,Qt,$t)}}function an(T,z,G,q,H,mt){T.onBeforeRender(y,z,G,q,H,mt),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),H.onBeforeRender(y,z,G,q,T,mt),H.transparent===!0&&H.side===hn&&H.forceSinglePass===!1?(H.side=Ln,H.needsUpdate=!0,y.renderBufferDirect(G,z,q,H,T,mt),H.side=is,H.needsUpdate=!0,y.renderBufferDirect(G,z,q,H,T,mt),H.side=hn):y.renderBufferDirect(G,z,q,H,T,mt),T.onAfterRender(y,z,G,q,H,mt)}function fe(T,z,G){z.isScene!==!0&&(z=se);const q=Ct.get(T),H=m.state.lights,mt=m.state.shadowsArray,At=H.state.version,Dt=rt.getParameters(T,H.state,mt,z,G),Ft=rt.getProgramCacheKey(Dt);let Qt=q.programs;q.environment=T.isMeshStandardMaterial?z.environment:null,q.fog=z.fog,q.envMap=(T.isMeshStandardMaterial?W:M).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?z.environmentRotation:T.envMapRotation,Qt===void 0&&(T.addEventListener("dispose",Pt),Qt=new Map,q.programs=Qt);let $t=Qt.get(Ft);if($t!==void 0){if(q.currentProgram===$t&&q.lightsStateVersion===At)return Se(T,Dt),$t}else Dt.uniforms=rt.getUniforms(T),T.onBeforeCompile(Dt,y),$t=rt.acquireProgram(Dt,Ft),Qt.set(Ft,$t),q.uniforms=Dt.uniforms;const Bt=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Bt.clippingPlanes=nt.uniform),Se(T,Dt),q.needsLights=cn(T),q.lightsStateVersion=At,q.needsLights&&(Bt.ambientLightColor.value=H.state.ambient,Bt.lightProbe.value=H.state.probe,Bt.directionalLights.value=H.state.directional,Bt.directionalLightShadows.value=H.state.directionalShadow,Bt.spotLights.value=H.state.spot,Bt.spotLightShadows.value=H.state.spotShadow,Bt.rectAreaLights.value=H.state.rectArea,Bt.ltc_1.value=H.state.rectAreaLTC1,Bt.ltc_2.value=H.state.rectAreaLTC2,Bt.pointLights.value=H.state.point,Bt.pointLightShadows.value=H.state.pointShadow,Bt.hemisphereLights.value=H.state.hemi,Bt.directionalShadowMap.value=H.state.directionalShadowMap,Bt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Bt.spotShadowMap.value=H.state.spotShadowMap,Bt.spotLightMatrix.value=H.state.spotLightMatrix,Bt.spotLightMap.value=H.state.spotLightMap,Bt.pointShadowMap.value=H.state.pointShadowMap,Bt.pointShadowMatrix.value=H.state.pointShadowMatrix),q.currentProgram=$t,q.uniformsList=null,$t}function ge(T){if(T.uniformsList===null){const z=T.currentProgram.getUniforms();T.uniformsList=zo.seqWithValue(z.seq,T.uniforms)}return T.uniformsList}function Se(T,z){const G=Ct.get(T);G.outputColorSpace=z.outputColorSpace,G.batching=z.batching,G.batchingColor=z.batchingColor,G.instancing=z.instancing,G.instancingColor=z.instancingColor,G.instancingMorph=z.instancingMorph,G.skinning=z.skinning,G.morphTargets=z.morphTargets,G.morphNormals=z.morphNormals,G.morphColors=z.morphColors,G.morphTargetsCount=z.morphTargetsCount,G.numClippingPlanes=z.numClippingPlanes,G.numIntersection=z.numClipIntersection,G.vertexAlphas=z.vertexAlphas,G.vertexTangents=z.vertexTangents,G.toneMapping=z.toneMapping}function pe(T,z,G,q,H){z.isScene!==!0&&(z=se),S.resetTextureUnits();const mt=z.fog,At=q.isMeshStandardMaterial?z.environment:null,Dt=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:os,Ft=(q.isMeshStandardMaterial?W:M).get(q.envMap||At),Qt=q.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,$t=!!G.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Bt=!!G.morphAttributes.position,we=!!G.morphAttributes.normal,Ce=!!G.morphAttributes.color;let ke=Qi;q.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ke=y.toneMapping);const _n=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,xe=_n!==void 0?_n.length:0,kt=Ct.get(q),Ye=m.state.lights;if(et===!0&&(pt===!0||T!==K)){const nn=T===K&&q.id===N;nt.setState(q,T,nn)}let ye=!1;q.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Ye.state.version||kt.outputColorSpace!==Dt||H.isBatchedMesh&&kt.batching===!1||!H.isBatchedMesh&&kt.batching===!0||H.isBatchedMesh&&kt.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&kt.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&kt.instancing===!1||!H.isInstancedMesh&&kt.instancing===!0||H.isSkinnedMesh&&kt.skinning===!1||!H.isSkinnedMesh&&kt.skinning===!0||H.isInstancedMesh&&kt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&kt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&kt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&kt.instancingMorph===!1&&H.morphTexture!==null||kt.envMap!==Ft||q.fog===!0&&kt.fog!==mt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==nt.numPlanes||kt.numIntersection!==nt.numIntersection)||kt.vertexAlphas!==Qt||kt.vertexTangents!==$t||kt.morphTargets!==Bt||kt.morphNormals!==we||kt.morphColors!==Ce||kt.toneMapping!==ke||kt.morphTargetsCount!==xe)&&(ye=!0):(ye=!0,kt.__version=q.version);let vn=kt.currentProgram;ye===!0&&(vn=fe(q,z,H));let gi=!1,xn=!1,Rs=!1;const Xe=vn.getUniforms(),Yn=kt.uniforms;if(_t.useProgram(vn.program)&&(gi=!0,xn=!0,Rs=!0),q.id!==N&&(N=q.id,xn=!0),gi||K!==T){ht.reverseDepthBuffer?(Et.copy(T.projectionMatrix),wf(Et),Ef(Et),Xe.setValue(E,"projectionMatrix",Et)):Xe.setValue(E,"projectionMatrix",T.projectionMatrix),Xe.setValue(E,"viewMatrix",T.matrixWorldInverse);const nn=Xe.map.cameraPosition;nn!==void 0&&nn.setValue(E,Ht.setFromMatrixPosition(T.matrixWorld)),ht.logarithmicDepthBuffer&&Xe.setValue(E,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Xe.setValue(E,"isOrthographic",T.isOrthographicCamera===!0),K!==T&&(K=T,xn=!0,Rs=!0)}if(H.isSkinnedMesh){Xe.setOptional(E,H,"bindMatrix"),Xe.setOptional(E,H,"bindMatrixInverse");const nn=H.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),Xe.setValue(E,"boneTexture",nn.boneTexture,S))}H.isBatchedMesh&&(Xe.setOptional(E,H,"batchingTexture"),Xe.setValue(E,"batchingTexture",H._matricesTexture,S),Xe.setOptional(E,H,"batchingIdTexture"),Xe.setValue(E,"batchingIdTexture",H._indirectTexture,S),Xe.setOptional(E,H,"batchingColorTexture"),H._colorsTexture!==null&&Xe.setValue(E,"batchingColorTexture",H._colorsTexture,S));const Cs=G.morphAttributes;if((Cs.position!==void 0||Cs.normal!==void 0||Cs.color!==void 0)&&Gt.update(H,G,vn),(xn||kt.receiveShadow!==H.receiveShadow)&&(kt.receiveShadow=H.receiveShadow,Xe.setValue(E,"receiveShadow",H.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Yn.envMap.value=Ft,Yn.flipEnvMap.value=Ft.isCubeTexture&&Ft.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&z.environment!==null&&(Yn.envMapIntensity.value=z.environmentIntensity),xn&&(Xe.setValue(E,"toneMappingExposure",y.toneMappingExposure),kt.needsLights&&ze(Yn,Rs),mt&&q.fog===!0&&xt.refreshFogUniforms(Yn,mt),xt.refreshMaterialUniforms(Yn,q,X,F,m.state.transmissionRenderTarget[T.id]),zo.upload(E,ge(kt),Yn,S)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(zo.upload(E,ge(kt),Yn,S),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Xe.setValue(E,"center",H.center),Xe.setValue(E,"modelViewMatrix",H.modelViewMatrix),Xe.setValue(E,"normalMatrix",H.normalMatrix),Xe.setValue(E,"modelMatrix",H.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const nn=q.uniformsGroups;for(let vr=0,Zr=nn.length;vr<Zr;vr++){const Ps=nn[vr];I.update(Ps,vn),I.bind(Ps,vn)}}return vn}function ze(T,z){T.ambientLightColor.needsUpdate=z,T.lightProbe.needsUpdate=z,T.directionalLights.needsUpdate=z,T.directionalLightShadows.needsUpdate=z,T.pointLights.needsUpdate=z,T.pointLightShadows.needsUpdate=z,T.spotLights.needsUpdate=z,T.spotLightShadows.needsUpdate=z,T.rectAreaLights.needsUpdate=z,T.hemisphereLights.needsUpdate=z}function cn(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,z,G){Ct.get(T.texture).__webglTexture=z,Ct.get(T.depthTexture).__webglTexture=G;const q=Ct.get(T);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=G===void 0,q.__autoAllocateDepthBuffer||Q.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,z){const G=Ct.get(T);G.__webglFramebuffer=z,G.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(T,z=0,G=0){C=T,P=z,R=G;let q=!0,H=null,mt=!1,At=!1;if(T){const Ft=Ct.get(T);if(Ft.__useDefaultFramebuffer!==void 0)_t.bindFramebuffer(E.FRAMEBUFFER,null),q=!1;else if(Ft.__webglFramebuffer===void 0)S.setupRenderTarget(T);else if(Ft.__hasExternalTextures)S.rebindTextures(T,Ct.get(T.texture).__webglTexture,Ct.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Bt=T.depthTexture;if(Ft.__boundDepthTexture!==Bt){if(Bt!==null&&Ct.has(Bt)&&(T.width!==Bt.image.width||T.height!==Bt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(T)}}const Qt=T.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(At=!0);const $t=Ct.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray($t[z])?H=$t[z][G]:H=$t[z],mt=!0):T.samples>0&&S.useMultisampledRTT(T)===!1?H=Ct.get(T).__webglMultisampledFramebuffer:Array.isArray($t)?H=$t[G]:H=$t,_.copy(T.viewport),w.copy(T.scissor),D=T.scissorTest}else _.copy(ft).multiplyScalar(X).floor(),w.copy(gt).multiplyScalar(X).floor(),D=Ot;if(_t.bindFramebuffer(E.FRAMEBUFFER,H)&&q&&_t.drawBuffers(T,H),_t.viewport(_),_t.scissor(w),_t.setScissorTest(D),mt){const Ft=Ct.get(T.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ft.__webglTexture,G)}else if(At){const Ft=Ct.get(T.texture),Qt=z||0;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,Ft.__webglTexture,G||0,Qt)}N=-1},this.readRenderTargetPixels=function(T,z,G,q,H,mt,At){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Dt=Dt[At]),Dt){_t.bindFramebuffer(E.FRAMEBUFFER,Dt);try{const Ft=T.texture,Qt=Ft.format,$t=Ft.type;if(!ht.textureFormatReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ht.textureTypeReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=T.width-q&&G>=0&&G<=T.height-H&&E.readPixels(z,G,q,H,Tt.convert(Qt),Tt.convert($t),mt)}finally{const Ft=C!==null?Ct.get(C).__webglFramebuffer:null;_t.bindFramebuffer(E.FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(T,z,G,q,H,mt,At){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Dt=Ct.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&At!==void 0&&(Dt=Dt[At]),Dt){const Ft=T.texture,Qt=Ft.format,$t=Ft.type;if(!ht.textureFormatReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ht.textureTypeReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=T.width-q&&G>=0&&G<=T.height-H){_t.bindFramebuffer(E.FRAMEBUFFER,Dt);const Bt=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Bt),E.bufferData(E.PIXEL_PACK_BUFFER,mt.byteLength,E.STREAM_READ),E.readPixels(z,G,q,H,Tt.convert(Qt),Tt.convert($t),0);const we=C!==null?Ct.get(C).__webglFramebuffer:null;_t.bindFramebuffer(E.FRAMEBUFFER,we);const Ce=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Sf(E,Ce,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Bt),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,mt),E.deleteBuffer(Bt),E.deleteSync(Ce),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,z=null,G=0){T.isTexture!==!0&&(Bo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,T=arguments[1]);const q=Math.pow(2,-G),H=Math.floor(T.image.width*q),mt=Math.floor(T.image.height*q),At=z!==null?z.x:0,Dt=z!==null?z.y:0;S.setTexture2D(T,0),E.copyTexSubImage2D(E.TEXTURE_2D,G,0,0,At,Dt,H,mt),_t.unbindTexture()},this.copyTextureToTexture=function(T,z,G=null,q=null,H=0){T.isTexture!==!0&&(Bo("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,T=arguments[1],z=arguments[2],H=arguments[3]||0,G=null);let mt,At,Dt,Ft,Qt,$t;G!==null?(mt=G.max.x-G.min.x,At=G.max.y-G.min.y,Dt=G.min.x,Ft=G.min.y):(mt=T.image.width,At=T.image.height,Dt=0,Ft=0),q!==null?(Qt=q.x,$t=q.y):(Qt=0,$t=0);const Bt=Tt.convert(z.format),we=Tt.convert(z.type);S.setTexture2D(z,0),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,z.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,z.unpackAlignment);const Ce=E.getParameter(E.UNPACK_ROW_LENGTH),ke=E.getParameter(E.UNPACK_IMAGE_HEIGHT),_n=E.getParameter(E.UNPACK_SKIP_PIXELS),xe=E.getParameter(E.UNPACK_SKIP_ROWS),kt=E.getParameter(E.UNPACK_SKIP_IMAGES),Ye=T.isCompressedTexture?T.mipmaps[H]:T.image;E.pixelStorei(E.UNPACK_ROW_LENGTH,Ye.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,Ye.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Dt),E.pixelStorei(E.UNPACK_SKIP_ROWS,Ft),T.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,H,Qt,$t,mt,At,Bt,we,Ye.data):T.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,H,Qt,$t,Ye.width,Ye.height,Bt,Ye.data):E.texSubImage2D(E.TEXTURE_2D,H,Qt,$t,mt,At,Bt,we,Ye),E.pixelStorei(E.UNPACK_ROW_LENGTH,Ce),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,ke),E.pixelStorei(E.UNPACK_SKIP_PIXELS,_n),E.pixelStorei(E.UNPACK_SKIP_ROWS,xe),E.pixelStorei(E.UNPACK_SKIP_IMAGES,kt),H===0&&z.generateMipmaps&&E.generateMipmap(E.TEXTURE_2D),_t.unbindTexture()},this.copyTextureToTexture3D=function(T,z,G=null,q=null,H=0){T.isTexture!==!0&&(Bo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,q=arguments[1]||null,T=arguments[2],z=arguments[3],H=arguments[4]||0);let mt,At,Dt,Ft,Qt,$t,Bt,we,Ce;const ke=T.isCompressedTexture?T.mipmaps[H]:T.image;G!==null?(mt=G.max.x-G.min.x,At=G.max.y-G.min.y,Dt=G.max.z-G.min.z,Ft=G.min.x,Qt=G.min.y,$t=G.min.z):(mt=ke.width,At=ke.height,Dt=ke.depth,Ft=0,Qt=0,$t=0),q!==null?(Bt=q.x,we=q.y,Ce=q.z):(Bt=0,we=0,Ce=0);const _n=Tt.convert(z.format),xe=Tt.convert(z.type);let kt;if(z.isData3DTexture)S.setTexture3D(z,0),kt=E.TEXTURE_3D;else if(z.isDataArrayTexture||z.isCompressedArrayTexture)S.setTexture2DArray(z,0),kt=E.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,z.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,z.unpackAlignment);const Ye=E.getParameter(E.UNPACK_ROW_LENGTH),ye=E.getParameter(E.UNPACK_IMAGE_HEIGHT),vn=E.getParameter(E.UNPACK_SKIP_PIXELS),gi=E.getParameter(E.UNPACK_SKIP_ROWS),xn=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,ke.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,ke.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ft),E.pixelStorei(E.UNPACK_SKIP_ROWS,Qt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,$t),T.isDataTexture||T.isData3DTexture?E.texSubImage3D(kt,H,Bt,we,Ce,mt,At,Dt,_n,xe,ke.data):z.isCompressedArrayTexture?E.compressedTexSubImage3D(kt,H,Bt,we,Ce,mt,At,Dt,_n,ke.data):E.texSubImage3D(kt,H,Bt,we,Ce,mt,At,Dt,_n,xe,ke),E.pixelStorei(E.UNPACK_ROW_LENGTH,Ye),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,ye),E.pixelStorei(E.UNPACK_SKIP_PIXELS,vn),E.pixelStorei(E.UNPACK_SKIP_ROWS,gi),E.pixelStorei(E.UNPACK_SKIP_IMAGES,xn),H===0&&z.generateMipmaps&&E.generateMipmap(kt),_t.unbindTexture()},this.initRenderTarget=function(T){Ct.get(T).__webglFramebuffer===void 0&&S.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?S.setTextureCube(T,0):T.isData3DTexture?S.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?S.setTexture2DArray(T,0):S.setTexture2D(T,0),_t.unbindTexture()},this.resetState=function(){P=0,R=0,C=null,_t.reset(),Wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===al?"display-p3":"srgb",e.unpackColorSpace=Ae.workingColorSpace===sa?"display-p3":"srgb"}}class $r{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ee(t),this.near=e,this.far=n}clone(){return new $r(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class ul extends tn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hi,this.environmentIntensity=1,this.environmentRotation=new hi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class N_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xc,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=di()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Rn=new L;class Zo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyMatrix4(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.applyNormalMatrix(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Rn.fromBufferAttribute(this,e),Rn.transformDirection(t),this.setXYZ(e,Rn.x,Rn.y,Rn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ii(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ii(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ii(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ii(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ii(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Pe(e,this.array),n=Pe(n,this.array),s=Pe(s,this.array),r=Pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Zo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Yc extends pr{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let qs;const Tr=new L,Ys=new L,$s=new L,Ks=new Lt,Ar=new Lt,Hh=new Ue,So=new L,Rr=new L,wo=new L,Td=new Lt,Xa=new Lt,Ad=new Lt;class Rd extends tn{constructor(t=new Yc){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new gn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new N_(e,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new Zo(n,3,0,!1)),qs.setAttribute("uv",new Zo(n,2,3,!1))}this.geometry=qs,this.material=t,this.center=new Lt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ys.setFromMatrixScale(this.matrixWorld),Hh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ys.multiplyScalar(-$s.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Eo(So.set(-.5,-.5,0),$s,o,Ys,s,r),Eo(Rr.set(.5,-.5,0),$s,o,Ys,s,r),Eo(wo.set(.5,.5,0),$s,o,Ys,s,r),Td.set(0,0),Xa.set(1,0),Ad.set(1,1);let a=t.ray.intersectTriangle(So,Rr,wo,!1,Tr);if(a===null&&(Eo(Rr.set(-.5,.5,0),$s,o,Ys,s,r),Xa.set(0,1),a=t.ray.intersectTriangle(So,wo,Rr,!1,Tr),a===null))return;const c=t.ray.origin.distanceTo(Tr);c<t.near||c>t.far||e.push({distance:c,point:Tr.clone(),uv:Gn.getInterpolation(Tr,So,Rr,wo,Td,Xa,Ad,new Lt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Eo(i,t,e,n,s,r){Ks.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ar.x=r*Ks.x-s*Ks.y,Ar.y=s*Ks.x+r*Ks.y):Ar.copy(Ks),i.copy(t),i.x+=Ar.x,i.y+=Ar.y,i.applyMatrix4(Hh)}class mn extends wn{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const d=n[s],h=n[s+1]-d,f=(o-d)/h;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new Lt:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,s=[],r=[],o=[],a=new L,c=new Ue;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const d=Math.abs(s[0].x),u=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=l&&(l=d,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),h<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(dn(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(dn(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class fl extends fi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new Lt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),u=Math.sin(this.aRotation),h=c-this.aX,f=l-this.aY;c=h*d-f*u+this.aX,l=h*u+f*d+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class F_ extends fl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function pl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,d,u){let h=(o-r)/l-(a-r)/(l+d)+(a-o)/d,f=(a-o)/d-(c-o)/(d+u)+(c-a)/u;h*=d,f*=d,s(o,a,h,f)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const bo=new L,qa=new pl,Ya=new pl,$a=new pl;class Gh extends fi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new L){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,d;this.closed||a>0?l=s[(a-1)%r]:(bo.subVectors(s[0],s[1]).add(s[0]),l=bo);const u=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=bo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(h),f),m=Math.pow(h.distanceToSquared(d),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),qa.initNonuniformCatmullRom(l.x,u.x,h.x,d.x,g,v,m),Ya.initNonuniformCatmullRom(l.y,u.y,h.y,d.y,g,v,m),$a.initNonuniformCatmullRom(l.z,u.z,h.z,d.z,g,v,m)}else this.curveType==="catmullrom"&&(qa.initCatmullRom(l.x,u.x,h.x,d.x,this.tension),Ya.initCatmullRom(l.y,u.y,h.y,d.y,this.tension),$a.initCatmullRom(l.z,u.z,h.z,d.z,this.tension));return n.set(qa.calc(c),Ya.calc(c),$a.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Cd(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function O_(i,t){const e=1-i;return e*e*t}function B_(i,t){return 2*(1-i)*i*t}function z_(i,t){return i*i*t}function Or(i,t,e,n){return O_(i,t)+B_(i,e)+z_(i,n)}function k_(i,t){const e=1-i;return e*e*e*t}function V_(i,t){const e=1-i;return 3*e*e*i*t}function H_(i,t){return 3*(1-i)*i*i*t}function G_(i,t){return i*i*i*t}function Br(i,t,e,n,s){return k_(i,t)+V_(i,e)+H_(i,n)+G_(i,s)}class Wh extends fi{constructor(t=new Lt,e=new Lt,n=new Lt,s=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Lt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(t,s.x,r.x,o.x,a.x),Br(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class W_ extends fi{constructor(t=new L,e=new L,n=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Br(t,s.x,r.x,o.x,a.x),Br(t,s.y,r.y,o.y,a.y),Br(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xh extends fi{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class X_ extends fi{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qh extends fi{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,s.x,r.x,o.x),Or(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class q_ extends fi{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Or(t,s.x,r.x,o.x),Or(t,s.y,r.y,o.y),Or(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yh extends fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],d=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Cd(a,c.x,l.x,d.x,u.x),Cd(a,c.y,l.y,d.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new Lt().fromArray(s))}return this}}var Pd=Object.freeze({__proto__:null,ArcCurve:F_,CatmullRomCurve3:Gh,CubicBezierCurve:Wh,CubicBezierCurve3:W_,EllipseCurve:fl,LineCurve:Xh,LineCurve3:X_,QuadraticBezierCurve:qh,QuadraticBezierCurve3:q_,SplineCurve:Yh});class Y_ extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Pd[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const d=c[l];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Pd[s.type]().fromJSON(s))}return this}}class $_ extends Y_{constructor(t){super(),this.type="Path",this.currentPoint=new Lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Xh(this.currentPoint.clone(),new Lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new qh(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new Wh(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s),new Lt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Yh(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+l,e+d,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new fl(t,e,n,s,r,o,a,c);if(this.curves.length>0){const u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);const d=l.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ml extends gn{constructor(t=[new Lt(0,-.5),new Lt(.5,0),new Lt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=dn(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],d=1/e,u=new L,h=new Lt,f=new L,g=new L,v=new L;let m=0,p=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(v.x,v.y,v.z);break;default:m=t[x+1].x-t[x].x,p=t[x+1].y-t[x].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let x=0;x<=e;x++){const y=n+x*d*s,b=Math.sin(y),P=Math.cos(y);for(let R=0;R<=t.length-1;R++){u.x=t[R].x*b,u.y=t[R].y,u.z=t[R].x*P,o.push(u.x,u.y,u.z),h.x=x/e,h.y=R/(t.length-1),a.push(h.x,h.y);const C=c[3*R+0]*b,N=c[3*R+1],K=c[3*R+0]*P;l.push(C,N,K)}}for(let x=0;x<e;x++)for(let y=0;y<t.length-1;y++){const b=y+x*t.length,P=b,R=b+t.length,C=b+t.length+1,N=b+1;r.push(P,R,N),r.push(C,N,R)}this.setIndex(r),this.setAttribute("position",new Be(o,3)),this.setAttribute("uv",new Be(a,2)),this.setAttribute("normal",new Be(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ml(t.points,t.segments,t.phiStart,t.phiLength)}}class Nn extends ml{constructor(t=1,e=1,n=4,s=8){const r=new $_;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new Nn(t.radius,t.length,t.capSegments,t.radialSegments)}}class Li extends gn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new L,d=new Lt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,h=3;u<=e;u++,h+=3){const f=n+u/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),d.x=(o[h]/t+1)/2,d.y=(o[h+1]/t+1)/2,c.push(d.x,d.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Be(o,3)),this.setAttribute("normal",new Be(a,3)),this.setAttribute("uv",new Be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Li(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class vt extends gn{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const d=[],u=[],h=[],f=[];let g=0;const v=[],m=n/2;let p=0;x(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new Be(u,3)),this.setAttribute("normal",new Be(h,3)),this.setAttribute("uv",new Be(f,2));function x(){const b=new L,P=new L;let R=0;const C=(e-t)/n;for(let N=0;N<=r;N++){const K=[],_=N/r,w=_*(e-t)+t;for(let D=0;D<=s;D++){const U=D/s,O=U*c+a,k=Math.sin(O),F=Math.cos(O);P.x=w*k,P.y=-_*n+m,P.z=w*F,u.push(P.x,P.y,P.z),b.set(k,C,F).normalize(),h.push(b.x,b.y,b.z),f.push(U,1-_),K.push(g++)}v.push(K)}for(let N=0;N<s;N++)for(let K=0;K<r;K++){const _=v[K][N],w=v[K+1][N],D=v[K+1][N+1],U=v[K][N+1];t>0&&(d.push(_,w,U),R+=3),e>0&&(d.push(w,D,U),R+=3)}l.addGroup(p,R,0),p+=R}function y(b){const P=g,R=new Lt,C=new L;let N=0;const K=b===!0?t:e,_=b===!0?1:-1;for(let D=1;D<=s;D++)u.push(0,m*_,0),h.push(0,_,0),f.push(.5,.5),g++;const w=g;for(let D=0;D<=s;D++){const O=D/s*c+a,k=Math.cos(O),F=Math.sin(O);C.x=K*F,C.y=m*_,C.z=K*k,u.push(C.x,C.y,C.z),h.push(0,_,0),R.x=k*.5+.5,R.y=F*.5*_+.5,f.push(R.x,R.y),g++}for(let D=0;D<s;D++){const U=P+D,O=w+D;b===!0?d.push(O,O+1,U):d.push(O+1,O,U),N+=3}l.addGroup(p,N,b===!0?1:2),p+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class qn extends vt{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new qn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class gl extends gn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),l(n),d(),this.setAttribute("position",new Be(r,3)),this.setAttribute("normal",new Be(r.slice(),3)),this.setAttribute("uv",new Be(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const y=new L,b=new L,P=new L;for(let R=0;R<e.length;R+=3)f(e[R+0],y),f(e[R+1],b),f(e[R+2],P),c(y,b,P,x)}function c(x,y,b,P){const R=P+1,C=[];for(let N=0;N<=R;N++){C[N]=[];const K=x.clone().lerp(b,N/R),_=y.clone().lerp(b,N/R),w=R-N;for(let D=0;D<=w;D++)D===0&&N===R?C[N][D]=K:C[N][D]=K.clone().lerp(_,D/w)}for(let N=0;N<R;N++)for(let K=0;K<2*(R-N)-1;K++){const _=Math.floor(K/2);K%2===0?(h(C[N][_+1]),h(C[N+1][_]),h(C[N][_])):(h(C[N][_+1]),h(C[N+1][_+1]),h(C[N+1][_]))}}function l(x){const y=new L;for(let b=0;b<r.length;b+=3)y.x=r[b+0],y.y=r[b+1],y.z=r[b+2],y.normalize().multiplyScalar(x),r[b+0]=y.x,r[b+1]=y.y,r[b+2]=y.z}function d(){const x=new L;for(let y=0;y<r.length;y+=3){x.x=r[y+0],x.y=r[y+1],x.z=r[y+2];const b=m(x)/2/Math.PI+.5,P=p(x)/Math.PI+.5;o.push(b,1-P)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){const y=o[x+0],b=o[x+2],P=o[x+4],R=Math.max(y,b,P),C=Math.min(y,b,P);R>.9&&C<.1&&(y<.2&&(o[x+0]+=1),b<.2&&(o[x+2]+=1),P<.2&&(o[x+4]+=1))}}function h(x){r.push(x.x,x.y,x.z)}function f(x,y){const b=x*3;y.x=t[b+0],y.y=t[b+1],y.z=t[b+2]}function g(){const x=new L,y=new L,b=new L,P=new L,R=new Lt,C=new Lt,N=new Lt;for(let K=0,_=0;K<r.length;K+=9,_+=6){x.set(r[K+0],r[K+1],r[K+2]),y.set(r[K+3],r[K+4],r[K+5]),b.set(r[K+6],r[K+7],r[K+8]),R.set(o[_+0],o[_+1]),C.set(o[_+2],o[_+3]),N.set(o[_+4],o[_+5]),P.copy(x).add(y).add(b).divideScalar(3);const w=m(P);v(R,_+0,x,w),v(C,_+2,y,w),v(N,_+4,b,w)}}function v(x,y,b,P){P<0&&x.x===1&&(o[y]=x.x-1),b.x===0&&b.z===0&&(o[y]=P/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gl(t.vertices,t.indices,t.radius,t.details)}}class oa extends gl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new oa(t.radius,t.detail)}}class ae extends gn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const d=[],u=new L,h=new L,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){const x=[],y=p/n;let b=0;p===0&&o===0?b=.5/e:p===n&&c===Math.PI&&(b=-.5/e);for(let P=0;P<=e;P++){const R=P/e;u.x=-t*Math.cos(s+R*r)*Math.sin(o+y*a),u.y=t*Math.cos(o+y*a),u.z=t*Math.sin(s+R*r)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),h.copy(u).normalize(),v.push(h.x,h.y,h.z),m.push(R+b,1-y),x.push(l++)}d.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const y=d[p][x+1],b=d[p][x],P=d[p+1][x],R=d[p+1][x+1];(p!==0||o>0)&&f.push(y,b,R),(p!==n-1||c<Math.PI)&&f.push(b,P,R)}this.setIndex(f),this.setAttribute("position",new Be(g,3)),this.setAttribute("normal",new Be(v,3)),this.setAttribute("uv",new Be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ae(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class ri extends gn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],d=new L,u=new L,h=new L;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(v),u.y=(t+e*Math.cos(m))*Math.sin(v),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),d.x=t*Math.cos(v),d.y=t*Math.sin(v),h.subVectors(u,d).normalize(),c.push(h.x,h.y,h.z),l.push(g/s),l.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,x=(s+1)*f+g;o.push(v,m,x),o.push(m,p,x)}this.setIndex(o),this.setAttribute("position",new Be(a,3)),this.setAttribute("normal",new Be(c,3)),this.setAttribute("uv",new Be(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ri(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class me extends pr{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Sh,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}function To(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function K_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Z_(i){function t(s,r){return i[s]-i[r]}const e=i.length,n=new Array(e);for(let s=0;s!==e;++s)n[s]=s;return n.sort(t),n}function Id(i,t,e){const n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){const a=e[r]*t;for(let c=0;c!==t;++c)s[o++]=i[a+c]}return s}function $h(i,t,e,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(t.push(r.time),e.push.apply(e,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(t.push(r.time),o.toArray(e,e.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(t.push(r.time),e.push(o)),r=i[s++];while(r!==void 0)}class aa{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,s=e[n],r=e[n-1];t:{e:{let o;n:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break e}o=e.length;break n}if(!(t>=r)){const a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break e}o=n,n=0;break n}break t}for(;n<o;){const a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class J_ extends aa{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zs,endingEnd:Zs}}intervalChanged_(t,e,n){const s=this.parameterPositions;let r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Js:r=t,a=2*e-n;break;case Xo:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Js:o=t,c=2*n-e;break;case Xo:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}const l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,u=this._offsetNext,h=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-h*m+2*h*v-h*g,x=(1+h)*m+(-1.5-2*h)*v+(-.5+h)*g+1,y=(-1-f)*m+(1.5+f)*v+.5*g,b=f*m-f*v;for(let P=0;P!==a;++P)r[P]=p*o[d+P]+x*o[l+P]+y*o[c+P]+b*o[u+P];return r}}class Kh extends aa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),u=1-d;for(let h=0;h!==a;++h)r[h]=o[l+h]*u+o[c+h]*d;return r}}class j_ extends aa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}}class pi{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=To(e,this.TimeBufferType),this.values=To(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:To(t.times,Array),values:To(t.values,Array)};const s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new j_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Kh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new J_(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Wo:e=this.InterpolantFactoryMethodDiscrete;break;case Wc:e=this.InterpolantFactoryMethodLinear;break;case ga:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Wo;case this.InterpolantFactoryMethodLinear:return Wc;case this.InterpolantFactoryMethodSmooth:return ga}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){const n=this.times,s=n.length;let r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);const a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){const c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&K_(s))for(let a=0,c=s.length;a!==c;++a){const l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ga,r=t.length-1;let o=1;for(let a=1;a<r;++a){let c=!1;const l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{const u=a*n,h=u-n,f=u+n;for(let g=0;g!==n;++g){const v=e[u+g];if(v!==e[h+g]||v!==e[f+g]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];const u=a*n,h=o*n;for(let f=0;f!==n;++f)e[h+f]=e[u+f]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}}pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=Wc;class gr extends pi{constructor(t,e,n){super(t,e,n)}}gr.prototype.ValueTypeName="bool";gr.prototype.ValueBufferType=Array;gr.prototype.DefaultInterpolation=Wo;gr.prototype.InterpolantFactoryMethodLinear=void 0;gr.prototype.InterpolantFactoryMethodSmooth=void 0;class Zh extends pi{}Zh.prototype.ValueTypeName="color";class Gr extends pi{}Gr.prototype.ValueTypeName="number";class Q_ extends aa{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){const r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e);let l=t*a;for(let d=l+a;l!==d;l+=4)Ci.slerpFlat(r,0,o,l-a,o,l,c);return r}}class ca extends pi{InterpolantFactoryMethodLinear(t){return new Q_(this.times,this.values,this.getValueSize(),t)}}ca.prototype.ValueTypeName="quaternion";ca.prototype.InterpolantFactoryMethodSmooth=void 0;class _r extends pi{constructor(t,e,n){super(t,e,n)}}_r.prototype.ValueTypeName="string";_r.prototype.ValueBufferType=Array;_r.prototype.DefaultInterpolation=Wo;_r.prototype.InterpolantFactoryMethodLinear=void 0;_r.prototype.InterpolantFactoryMethodSmooth=void 0;class Jo extends pi{}Jo.prototype.ValueTypeName="vector";class zr{constructor(t="",e=-1,n=[],s=ol){this.name=t,this.tracks=n,this.duration=e,this.blendMode=s,this.uuid=di(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,s=1/(t.fps||1);for(let o=0,a=n.length;o!==a;++o)e.push(ev(n[o]).scale(s));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,s={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,o=n.length;r!==o;++r)e.push(pi.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(t,e,n,s){const r=e.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);const d=Z_(c);c=Id(c,1,d),l=Id(l,1,d),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new Gr(".morphTargetInfluences["+e[a].name+"]",c,l).scale(1/n))}return new this(t,-1,o)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const s=t;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===e)return n[s];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=t.length;a<c;a++){const l=t[a],d=l.name.match(r);if(d&&d.length>1){const u=d[1];let h=s[u];h||(s[u]=h=[]),h.push(l)}}const o=[];for(const a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],e,n));return o}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(u,h,f,g,v){if(f.length!==0){const m=[],p=[];$h(f,m,p,g),m.length!==0&&v.push(new u(h,m,p))}},s=[],r=t.name||"default",o=t.fps||30,a=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let u=0;u<l.length;u++){const h=l[u].keys;if(!(!h||h.length===0))if(h[0].morphTargets){const f={};let g;for(g=0;g<h.length;g++)if(h[g].morphTargets)for(let v=0;v<h[g].morphTargets.length;v++)f[h[g].morphTargets[v]]=-1;for(const v in f){const m=[],p=[];for(let x=0;x!==h[g].morphTargets.length;++x){const y=h[g];m.push(y.time),p.push(y.morphTarget===v?1:0)}s.push(new Gr(".morphTargetInfluence["+v+"]",m,p))}c=f.length*o}else{const f=".bones["+e[u].name+"]";n(Jo,f+".position",h,"pos",s),n(ca,f+".quaternion",h,"rot",s),n(Jo,f+".scale",h,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,s=t.length;n!==s;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function tv(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Gr;case"vector":case"vector2":case"vector3":case"vector4":return Jo;case"color":return Zh;case"quaternion":return ca;case"bool":case"boolean":return gr;case"string":return _r}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function ev(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=tv(i.type);if(i.times===void 0){const e=[],n=[];$h(i.keys,e,n,"value"),i.times=e,i.values=n}return t.parse!==void 0?t.parse(i):new t(i.name,i.times,i.values,i.interpolation)}const Ld={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class nv{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,u){return l.push(d,u),this},this.removeHandler=function(d){const u=l.indexOf(d);return u!==-1&&l.splice(u,2),this},this.getHandler=function(d){for(let u=0,h=l.length;u<h;u+=2){const f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null}}}const iv=new nv;class _l{constructor(t){this.manager=t!==void 0?t:iv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}_l.DEFAULT_MATERIAL_NAME="__DEFAULT";class sv extends _l{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,o=Ld.get(t);if(o!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0),o;const a=Hr("img");function c(){d(),Ld.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(u){d(),s&&s(u),r.manager.itemError(t),r.manager.itemEnd(t)}function d(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(t),a.src=t,a}}class ts extends _l{constructor(t){super(t)}load(t,e,n,s){const r=new wn,o=new sv(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}}class la extends tn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class vl extends la{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ka=new Ue,Dd=new L,Ud=new L;class xl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new dl,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new Re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Dd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dd),Ud.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ud),e.updateMatrixWorld(),Ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ka),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class rv extends xl{constructor(){super(new In(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=dr*2*t.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||s!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=s,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class Nd extends la{constructor(t,e,n=0,s=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new rv}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Fd=new Ue,Cr=new L,Za=new L;class ov extends xl{constructor(){super(new In(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Lt(4,2),this._viewportCount=6,this._viewports=[new Re(2,1,1,1),new Re(0,1,1,1),new Re(3,1,1,1),new Re(1,1,1,1),new Re(3,0,1,1),new Re(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Cr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Cr),Za.copy(n.position),Za.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Za),n.updateMatrixWorld(),s.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Fd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fd)}}class ei extends la{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new ov}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class av extends xl{constructor(){super(new Fh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yl extends la{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tn.DEFAULT_UP),this.updateMatrix(),this.target=new tn,this.shadow=new av}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class cv{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Od(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=Od();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function Od(){return performance.now()}class lv{constructor(t,e,n){this.binding=t,this.valueSize=n;let s,r,o;switch(e){case"quaternion":s=this._slerp,r=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:s=this._lerp,r=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,s=this.valueSize,r=t*s+s;let o=this.cumulativeWeight;if(o===0){for(let a=0;a!==s;++a)n[r+a]=n[a];o=e}else{o+=e;const a=e/o;this._mixBufferRegion(n,r,0,a,s)}this.cumulativeWeight=o}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,s=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,s,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,s=t*e+e,r=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=e*this._origIndex;this._mixBufferRegion(n,s,c,1-r,e)}o>0&&this._mixBufferRegionAdditive(n,s,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){a.setValue(n,s);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,s=n*this._origIndex;t.getValue(e,s);for(let r=n,o=s;r!==o;++r)e[r]=e[s+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,s,r){if(s>=.5)for(let o=0;o!==r;++o)t[e+o]=t[n+o]}_slerp(t,e,n,s){Ci.slerpFlat(t,e,t,e,t,n,s)}_slerpAdditive(t,e,n,s,r){const o=this._workIndex*r;Ci.multiplyQuaternionsFlat(t,o,t,e,t,n),Ci.slerpFlat(t,e,t,e,t,o,s)}_lerp(t,e,n,s,r){const o=1-s;for(let a=0;a!==r;++a){const c=e+a;t[c]=t[c]*o+t[n+a]*s}}_lerpAdditive(t,e,n,s,r){for(let o=0;o!==r;++o){const a=e+o;t[a]=t[a]+t[n+o]*s}}}const Ml="\\[\\]\\.:\\/",dv=new RegExp("["+Ml+"]","g"),Sl="[^"+Ml+"]",hv="[^"+Ml.replace("\\.","")+"]",uv=/((?:WC+[\/:])*)/.source.replace("WC",Sl),fv=/(WCOD+)?/.source.replace("WCOD",hv),pv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sl),mv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sl),gv=new RegExp("^"+uv+fv+pv+mv+"$"),_v=["material","materials","bones","map"];class vv{constructor(t,e,n){const s=n||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class Ie{constructor(t,e,n){this.path=e,this.parsedPath=n||Ie.parseTrackName(e),this.node=Ie.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new Ie.Composite(t,e,n):new Ie(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dv,"")}static parseTrackName(t){const e=gv.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);_v.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let o=0;o<r.length;o++){const a=r[o];if(a.name===e||a.uuid===e)return a;const c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,s=e.propertyName;let r=e.propertyIndex;if(t||(t=Ie.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const o=t[s];if(o===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Ie.Composite=vv;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class xv{constructor(t,e,n=null,s=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=s;const r=e.tracks,o=r.length,a=new Array(o),c={endingStart:Zs,endingEnd:Zs};for(let l=0;l!==o;++l){const d=r[l].createInterpolant(null);a[l]=d,d.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Xu,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const s=this._clip.duration,r=t._clip.duration,o=r/s,a=s/r;t.warp(1,o,e),this.warp(a,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const s=this._mixer,r=s.time,o=this.timeScale;let a=this._timeScaleInterpolant;a===null&&(a=s._lendControlInterpolant(),this._timeScaleInterpolant=a);const c=a.parameterPositions,l=a.sampleValues;return c[0]=r,c[1]=r+n,l[0]=t/o,l[1]=e/o,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,s){if(!this.enabled){this._updateWeight(t);return}const r=this._startTime;if(r!==null){const c=(t-r)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const o=this._updateTime(e),a=this._updateWeight(t);if(a>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Yu:for(let d=0,u=c.length;d!==u;++d)c[d].evaluate(o),l[d].accumulateAdditive(a);break;case ol:default:for(let d=0,u=c.length;d!==u;++d)c[d].evaluate(o),l[d].accumulate(s,a)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const s=n.evaluate(t)[0];e*=s,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let s=this.time+t,r=this._loopCount;const o=n===qu;if(t===0)return r===-1?s:o&&(r&1)===1?e-s:s;if(n===Wu){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(s>=e)s=e;else if(s<0)s=0;else{this.time=s;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),s>=e||s<0){const a=Math.floor(s/e);s-=e*a,r+=Math.abs(a);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=t>0?e:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=s;if(o&&(r&1)===1)return e-s}return s}_setEndings(t,e,n){const s=this._interpolantSettings;n?(s.endingStart=Js,s.endingEnd=Js):(t?s.endingStart=this.zeroSlopeAtStart?Js:Zs:s.endingStart=Xo,e?s.endingEnd=this.zeroSlopeAtEnd?Js:Zs:s.endingEnd=Xo)}_scheduleFading(t,e,n){const s=this._mixer,r=s.time;let o=this._weightInterpolant;o===null&&(o=s._lendControlInterpolant(),this._weightInterpolant=o);const a=o.parameterPositions,c=o.sampleValues;return a[0]=r,c[0]=e,a[1]=r+t,c[1]=n,this}}const yv=new Float32Array(1);class Mv extends Ts{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,s=t._clip.tracks,r=s.length,o=t._propertyBindings,a=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let d=l[c];d===void 0&&(d={},l[c]=d);for(let u=0;u!==r;++u){const h=s[u],f=h.name;let g=d[f];if(g!==void 0)++g.referenceCount,o[u]=g;else{if(g=o[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,c,f));continue}const v=e&&e._propertyBindings[u].binding.parsedPath;g=new lv(Ie.create(n,f,v),h.ValueTypeName,h.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,c,f),o[u]=g}a[u].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,s=t._clip.uuid,r=this._actionsByClip[s];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,s,n)}const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const s=this._actions,r=this._actionsByClip;let o=r[e];if(o===void 0)o={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=o;else{const a=o.knownActions;t._byClipCacheIndex=a.length,a.push(t)}t._cacheIndex=s.length,s.push(t),o.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],s=t._cacheIndex;n._cacheIndex=s,e[s]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,o=this._actionsByClip,a=o[r],c=a.knownActions,l=c[c.length-1],d=t._byClipCacheIndex;l._byClipCacheIndex=d,c[d]=l,c.pop(),t._byClipCacheIndex=null;const u=a.actionByRoot,h=(t._localRoot||this._root).uuid;delete u[h],c.length===0&&delete o[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,s=e.length;n!==s;++n){const r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,s=this._nActiveActions++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,s=--this._nActiveActions,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const s=this._bindingsByRootAndName,r=this._bindings;let o=s[e];o===void 0&&(o={},s[e]=o),o[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,s=n.rootNode.uuid,r=n.path,o=this._bindingsByRootAndName,a=o[s],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete a[r],Object.keys(a).length===0&&delete o[s]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,s=this._nActiveBindings++,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,s=--this._nActiveBindings,r=e[s];t._cacheIndex=s,e[s]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new Kh(new Float32Array(2),new Float32Array(2),1,yv),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,s=--this._nActiveControlInterpolants,r=e[s];t.__cacheIndex=s,e[s]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const s=e||this._root,r=s.uuid;let o=typeof t=="string"?zr.findByName(s,t):t;const a=o!==null?o.uuid:t,c=this._actionsByClip[a];let l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=ol),c!==void 0){const u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;const d=new xv(this,o,e,n);return this._bindAction(d,l),this._addInactiveAction(d,a,r),d}existingAction(t,e){const n=e||this._root,s=n.uuid,r=typeof t=="string"?zr.findByName(n,t):t,o=r?r.uuid:t,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[s]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,s=this.time+=t,r=Math.sign(t),o=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(s,t,r,o);const a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,s=this._actionsByClip,r=s[n];if(r!==void 0){const o=r.knownActions;for(let a=0,c=o.length;a!==c;++a){const l=o[a];this._deactivateAction(l);const d=l._cacheIndex,u=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=d,e[d]=u,e.pop(),this._removeInactiveBindingsForAction(l)}delete s[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const o in n){const a=n[o].actionByRoot,c=a[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const s=this._bindingsByRootAndName,r=s[e];if(r!==void 0)for(const o in r){const a=r[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qc);const es=[{id:"cinema",facade:"art/facade_cinema.webp",interior:"art/int_cinema.webp",name:"سينما ليدو",blurb:"قلب البلد. سينما ليدو على الطريق، والفيلم اللي معروض اسمه «حدوتة».",x:0,z:-16,radius:14,enterLabel:"ادخل القاعة",hotspotLabel:"اتفرج على «حدوتة»",tour:1},{id:"gem",facade:"art/facade_gem.webp",interior:"art/int_museum.webp",name:"المتحف المصري الكبير",blurb:"المتحف بواجهته العالية، والأهرامات وراه على طول.",x:86,z:-64,radius:18,enterLabel:"ادخل القاعات",hotspotLabel:"شوف القناع الذهبي",tour:2},{id:"pyramids",facade:"art/facade_pyramids.webp",interior:"art/int_pyramid.webp",name:"الأهرامات",blurb:"تلات أهرام في الرملة، والقعدة هناك هادية والهوا حلو.",x:90,z:-150,radius:30,enterLabel:"ادخل الهرم",hotspotLabel:"افتح حجرة الملك",tour:3},{id:"mosque",facade:"art/facade_mosque.webp",interior:"art/int_mosque.webp",name:"مسجد نوري خطاب",blurb:"مسجد نوري خطاب بقبته ومنارتين، وساحته واسعة.",x:-56,z:-26,radius:14,enterLabel:"ادخل الجامع",hotspotLabel:"اقرا الفاتحة",tour:4},{id:"uni",facade:"art/facade_uni.webp",name:"جامعة الأزهر",blurb:"جامعة الأزهر بأقواسها وأروقتها، والمدينة الجامعية جنبها.",x:45,z:56,radius:16,enterLabel:"ادخل الجامعة",hotspotLabel:"اقعد في الحوش",tour:5},{id:"dorm",facade:"art/facade_dorm.webp",interior:"art/int_dorm.webp",name:"المدينة الجامعية",blurb:"المدينة الجامعية: عمارة طويلة بنور وبلكونات وشبابيك كتير.",x:95,z:42,radius:14,enterLabel:"ادخل الأوضة",hotspotLabel:"ذاكر شوية",tour:6},{id:"ashrafco",facade:"art/facade_ashrafco.webp",name:"أشرفكو للدهانات",blurb:"أشرفكو للدهانات: مخزن وعلب ألوان ورشّة، وريحة بوية حلوة.",x:24,z:74,radius:12,enterLabel:"ادخل المخزن",hotspotLabel:"اختار لون",tour:7},{id:"villa",facade:"art/facade_villa.webp",name:"فيلا إيمان",blurb:"البيت. فيلا واسعة بحوش وشجر وحمام سباحة، وإيمان قاعدة مستنياك.",x:-58,z:70,radius:16,enterLabel:"ادخل البيت",hotspotLabel:"قعدة في الحوش",tour:8},{id:"cafe",facade:"art/facade_cafe.webp",interior:"art/int_cafe.webp",name:"كافيه إيمي",blurb:"كافيه إيمي على الناصية: طربيزات برة وقعدة هادية مع إيمي.",x:-74,z:20,radius:12,enterLabel:"اقعد في الكافيه",hotspotLabel:"اطلب حاجة ساقعة",tour:9},{id:"park",facade:"art/facade_park.webp",interior:"art/int_park.webp",name:"مدينة الملاهي",blurb:"مدينة الملاهي: عجلة كبيرة بتلف، كاروسيل، وقطار صغير بيلف حوالين الحديقة.",x:-104,z:-58,radius:20,enterLabel:"ادخل المدينة",hotspotLabel:"اركب العجلة",tour:10},{id:"mall",facade:"art/facade_mall.webp",interior:"art/int_mall.webp",name:"مول إيمي",blurb:"مول إيمي: هدوم وإكسسوارات تلبّسها لإيمي وتغيّر شكلها.",x:26,z:130,radius:15,enterLabel:"ادخل المول",hotspotLabel:"غيّر هدوم إيمي",tour:11},{id:"nile",facade:"art/facade_nile.webp",interior:"art/int_nile.webp",name:"مرسى النيل",blurb:"مرسى النيل: فلوكة بشراع تلف بيها وتشوف المعالم من المية.",x:122,z:44,radius:14,enterLabel:"اركب الفلوكة",hotspotLabel:"لفة في النيل",tour:12},{id:"party",facade:"art/facade_party.webp",interior:"art/int_party.webp",name:"حفلة وسط البلد",blurb:"حفلة وسط البلد: مسرح وكشافات وحاجات ملوّنة، والدنيا بتبقى ليل.",x:9,z:16,radius:13,enterLabel:"ادخل الحفلة",hotspotLabel:"اطلع على المسرح",tour:13},{id:"rest",facade:"art/facade_rest.webp",interior:"art/int_rest.webp",name:"مطعم إيمي",blurb:"مطعم إيمي: افتح المطعم، استقبل الزباين، وخلّيه من مطعم صغير لمشهور.",x:-40,z:128,radius:14,enterLabel:"ادخل المطعم",hotspotLabel:"حضّر طلب",tour:null},{id:"zoo",facade:"art/facade_zoo.webp",interior:"art/int_zoo.webp",name:"حديقة الحيوانات",blurb:"حديقة الحيوانات: أسد وفيل وزرافة، تدخل وتتفرج وتطعمهم بإيدك.",x:80,z:124,radius:18,enterLabel:"ادخل الحديقة",hotspotLabel:"اطعم الزرافة",tour:null},{id:"station",facade:"art/facade_station.webp",interior:"art/int_station.webp",name:"محطة بنزين",blurb:"محطة بنزين: عبّي العربية واغسلها، والبنزين بيخلص من السواقة.",x:-20,z:112,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"عبّي بنزين",tour:null},{id:"bday",facade:"art/facade_bday.webp",interior:"art/int_bday.webp",name:"عيد ميلاد إيمي",blurb:"حفلة عيد ميلاد إيمي: كعكة وشموع وهدايا وبالونات.",x:52,z:98,radius:14,enterLabel:"ادخل الحفلة",hotspotLabel:"اطفي الشمع",tour:null},{id:"tower",facade:"art/facade_tower.webp",interior:"art/int_tower.webp",name:"برج القاهرة",blurb:"برج القاهرة: اطلع فوقه وشوف المدينة كلها من فوق.",x:-118,z:24,radius:16,enterLabel:"اطلع البرج",hotspotLabel:"شوف المدينة من فوق",tour:null},{id:"wed",facade:"art/facade_wed.webp",interior:"art/int_wed.webp",name:"جنينة الفرح",blurb:"جنينة الفرح: كوشة وكراسي وورد، ومكان تقول فيه لإيمي اللي في قلبك.",x:-104,z:150,radius:16,enterLabel:"ادخل الجنينة",hotspotLabel:"قول اللي في قلبك",tour:null},{id:"flat",facade:"art/facade_flat.webp",interior:"art/int_flat.webp",name:"شقة أحمد",blurb:"شقتك انت. بتفرشها باللي بتجمعه من اللعبة.",x:60,z:-40,radius:12,enterLabel:"ادخل الشقة",hotspotLabel:"رتّب الشقة",tour:null},{id:"train",facade:"art/facade_train.webp",interior:"art/int_train.webp",name:"محطة مصر",blurb:"محطة مصر: من هنا تركب القطر لإسكندرية، وتلف البحر والكورنيش وترجع.",x:100,z:80,radius:16,enterLabel:"ادخل المحطة",hotspotLabel:"اركب القطر",tour:null},{id:"airport",facade:"art/facade_airport.webp",interior:"art/int_airport.webp",name:"مطار القاهرة",blurb:"مطار القاهرة: من هنا تسافر إسكندرية وتشوف القلعة والمكتبة والكورنيش.",x:150,z:118,radius:20,enterLabel:"ادخل المطار",hotspotLabel:"اسافر إسكندرية",tour:null}],Sv=es.filter(i=>i.tour).sort((i,t)=>i.tour-t.tour),wl=i=>es.find(t=>t.id===i),ci={title:"عالم إيمي",intro:["إنت أحمد، وإيمي معاك. امشي بالچويستيك اللي تحت شمال، واجري لو مستعجل.","الجولة ١٣ محطة. امشي على السهم، وكل محطة توصّلها بتاخد ٥ عملات.","تقدمك بيتحفظ لوحده، وتقدر تكمل من نفس المكان."],start:"ابدأ الجولة",resume:"كمّل من حيث ما وقفت؟",resumeYes:"كمّل",resumeNo:"من الأول",emyLines:["هوا الجو هنا حلو أوي، خدني نتمشى؟","بص على الأهرامات، كل مرة بشوفها بحس إني في حدوتة.","إحنا رايحين فين بعد كده؟","بحب المشي معاك في البلد.","لسه فاضل مشوار؟ خد وقتك، أنا مبسوطة."],loveTiers:["أصحاب","قريبين من بعض","إيمي بتحبك","قلب واحد"],exit:"اخرج"};function $c(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new gn;let l=0;for(let d=0;d<i.length;++d){const u=i[d];let h=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),h++}if(h!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,d),l+=f}}if(e){let d=0;const u=[];for(let h=0;h<i.length;++h){const f=i[h].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+d);d+=i[h].attributes.position.count}c.setIndex(u)}for(const d in r){const u=Bd(r[d]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;c.setAttribute(d,u)}for(const d in o){const u=o[d][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[d]=[];for(let h=0;h<u;++h){const f=[];for(let v=0;v<o[d].length;++v)f.push(o[d][v][h]);const g=Bd(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;c.morphAttributes[d].push(g)}}return c}function Bd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const d=i[l];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*e}const o=new t(r),a=new Xn(o,e,n);let c=0;for(let l=0;l<i.length;++l){const d=i[l];if(d.isInterleavedBufferAttribute){const u=c/e;for(let h=0,f=d.count;h<f;h++)for(let g=0;g<e;g++){const v=d.getComponent(h,g);a.setComponent(h+u,g,v)}}else o.set(d.array,c);c+=d.count*e}return s!==void 0&&(a.gpuType=s),a}const ps=14995624,Ja=12757118,wv=12428156,Ev=2832194,ja=7030054,Ao=3813414,zd=[4156248,3104122,7162671,9062970,4873579];let Pr=null;function bv(){if(Pr)return Pr;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,64,2,64,64,62);return e.addColorStop(0,"rgba(255,226,180,0.95)"),e.addColorStop(.35,"rgba(255,186,120,0.45)"),e.addColorStop(.7,"rgba(255,160,90,0.14)"),e.addColorStop(1,"rgba(255,150,80,0)"),t.fillStyle=e,t.fillRect(0,0,128,128),Pr=new mn(i),Pr.colorSpace=ve,Pr}function Tv(i){let t=i*2654435761%2147483647;return t<=0&&(t+=2147483646),()=>(t=t*16807%2147483647)/2147483647}function Av(i,t){const{w:e,h:n,d:s,kind:r="generic",seed:o=1,mat:a}=t,c=s/2,l=Tv(o),d=new Map,u=(w,D)=>{d.has(D)||d.set(D,[]),d.get(D).push(w)},h=(w,D,U,O,k,F,X)=>{const V=new ut(w,D,U);V.translate(k,F,X),u(V,O)},f=zd[Math.floor(l()*zd.length)],g=["cafe","mall","warehouse","gas","hall"].includes(r),v=n>=10;h(e+.24,1,s+.24,wv,0,.5,0);const m=Math.min(2.2,Math.max(1.5,e*.15)),p=2.75,x=(l()<.5?-1:1)*Math.min(e*.24,2.6);h(m,p,.16,4862756,x,p/2+.12,c-.12),h(m*.46,p-.12,.09,ja,x-m*.24,p/2+.12,c-.05),h(m*.46,p-.12,.09,ja,x+m*.24,p/2+.12,c-.05),h(.22,p+.32,.36,ps,x-m/2-.11,(p+.32)/2+.1,c-.06),h(.22,p+.32,.36,ps,x+m/2+.11,(p+.32)/2+.1,c-.06),h(m+.7,.36,.4,ps,x,p+.3,c-.04),h(m+.9,.16,.55,Ja,x,.25,c+.2),h(m+1.3,.15,.95,ps,x,.13,c+.5);function y(w,D,U,O,k){h(U,O,.14,Ev,w,D,c-.11),h(U+.34,.15,.34,ps,w,D-O/2-.075,c-.02),h(U+.26,.18,.28,ps,w,D+O/2+.09,c-.02),k&&(h(U*.48,O*.98,.07,f,w-U*.73,D,c+.07),h(U*.48,O*.98,.07,f,w+U*.73,D,c+.07))}const b=Math.max(1,Math.floor((n-3.6)/3)),P=1,R=1.45;for(let w=0;w<b;w++){const D=1.75+w*3;if(D+R/2>n-1)break;const U=e-1.4,O=Math.max(2,Math.round(U/2.9));for(let k=0;k<O;k++){const F=-U/2+U/(O-1||1)*k;w===0&&Math.abs(F-x)<m*.5+P*.9||g&&w===0||y(F,D,P,R,l()>.35)}}if(g){const w=Math.min(e*.72,9);h(w,2,.12,2042419,0,1.35,c-.08),h(w+.4,.24,.34,ja,0,2.5,c+.04);const D=Math.min(e*.84,11);h(D,.12,1.7,10115658,0,2.95,c+.85);for(let U=0;U<5;U++){const O=D/5;h(O*.5,.13,1.72,15260092,-D/2+O*(U+.5),2.95,c+.85)}}if(v){const D=Math.min(e*.52,5.2);h(D,.18,1.25,ps,0,4.6,c+.62),h(D,.1,.12,Ao,0,4.6+1.02,c+1.2);for(let U=-2;U<=2;U++)h(.07,.9,.07,Ao,U*D/5,4.6+.56,c+1.2);h(.2,.5,1.2,Ja,-D/2+.3,4.6-.3,c+.5),h(.2,.5,1.2,Ja,D/2-.3,4.6-.3,c+.5)}const C=x+(x>0?-1:1)*(m/2+.95);h(.1,.1,.34,Ao,C,3.02,c+.16),h(.26,.06,.26,Ao,C,3.24,c+.34);const N=new A(new ut(.19,.3,.19),a(16767392,{emissive:16757596,emissiveIntensity:.85,roughness:.4}));N.position.set(C,3.08,c+.34),i.add(N);const K=bv(),_=new A(new Le(2.9,3.4),new De({map:K,color:16758903,transparent:!0,opacity:.55,blending:sr,depthWrite:!1,toneMapped:!1}));_.position.set(C-.35,2.3,c+.05),i.add(_);for(const[w,D]of d){const U=$c(D,!1);if(!U)continue;const O=new A(U,a(w));O.castShadow=!0,O.receiveShadow=!0,i.add(O)}}class da extends A{constructor(t,e={}){super(t),this.isReflector=!0,this.type="Reflector",this.camera=new In;const n=this,s=e.color!==void 0?new ee(e.color):new ee(8355711),r=e.textureWidth||512,o=e.textureHeight||512,a=e.clipBias||0,c=e.shader||da.ReflectorShader,l=e.multisample!==void 0?e.multisample:4,d=new Ki,u=new L,h=new L,f=new L,g=new Ue,v=new L(0,0,-1),m=new Re,p=new L,x=new L,y=new Re,b=new Ue,P=this.camera,R=new ss(r,o,{samples:l,type:fr}),C=new ui({name:c.name!==void 0?c.name:"unspecified",uniforms:Lh.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});C.uniforms.tDiffuse.value=R.texture,C.uniforms.color.value=s,C.uniforms.textureMatrix.value=b,this.material=C,this.onBeforeRender=function(N,K,_){if(h.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(_.matrixWorld),g.extractRotation(n.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(h,f),p.dot(u)>0)return;p.reflect(u).negate(),p.add(h),g.extractRotation(_.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(f),x.subVectors(h,v),x.reflect(u).negate(),x.add(h),P.position.copy(p),P.up.set(0,1,0),P.up.applyMatrix4(g),P.up.reflect(u),P.lookAt(x),P.far=_.far,P.updateMatrixWorld(),P.projectionMatrix.copy(_.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(P.projectionMatrix),b.multiply(P.matrixWorldInverse),b.multiply(n.matrixWorld),d.setFromNormalAndCoplanarPoint(u,h),d.applyMatrix4(P.matrixWorldInverse),m.set(d.normal.x,d.normal.y,d.normal.z,d.constant);const w=P.projectionMatrix;y.x=(Math.sign(m.x)+w.elements[8])/w.elements[0],y.y=(Math.sign(m.y)+w.elements[9])/w.elements[5],y.z=-1,y.w=(1+w.elements[10])/w.elements[14],m.multiplyScalar(2/m.dot(y)),w.elements[2]=m.x,w.elements[6]=m.y,w.elements[10]=m.z+1-a,w.elements[14]=m.w,n.visible=!1;const D=N.getRenderTarget(),U=N.xr.enabled,O=N.shadowMap.autoUpdate;N.xr.enabled=!1,N.shadowMap.autoUpdate=!1,N.setRenderTarget(R),N.state.buffers.depth.setMask(!0),N.autoClear===!1&&N.clear(),N.render(K,P),N.xr.enabled=U,N.shadowMap.autoUpdate=O,N.setRenderTarget(D);const k=_.viewport;k!==void 0&&N.state.viewport(k),n.visible=!0},this.getRenderTarget=function(){return R},this.dispose=function(){R.dispose(),n.material.dispose()}}}da.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};const Qa={width:18,streetZ:20,houseFrontZ:8,plateCropBottom:.2285,gateHole:{u0:.4167,u1:.6185,vTop:.453}};function Fe(i,t={}){return new me({color:i,roughness:.9,metalness:.02,...t})}function ce(i,t,e,n,s){const r=new A(new ut(i,t,e),Fe(n,s));return r.castShadow=!0,r.receiveShadow=!0,r}let ms=null;function kd(){if(ms)return ms;const i=512,t=document.createElement("canvas");t.width=t.height=i;const e=t.getContext("2d");e.fillStyle="#cbb08a",e.fillRect(0,0,i,i);for(let n=0;n<90;n++){const s=Math.random()*i,r=Math.random()*i,o=40+Math.random()*90,a=.012+Math.random()*.022,c=Math.random()>.45,l=e.createRadialGradient(s,r,0,s,r,o);l.addColorStop(0,c?`rgba(126,102,72,${a})`:`rgba(230,214,186,${a})`),l.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=l,e.beginPath(),e.arc(s,r,o,0,Math.PI*2),e.fill()}for(let n=0;n<900;n++)e.fillStyle=`rgba(96,78,56,${.015+Math.random()*.03})`,e.fillRect(Math.random()*i,Math.random()*i,1.4,1.4);return ms=new mn(t),ms.colorSpace=ve,ms.wrapS=ms.wrapT=He,ms}let ki=null;function Rv(){if(ki)return ki;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#a8916f",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*32,r=n*64+s-32,o=e*64,a=158+(e*7+n*5)%4*9;t.fillStyle=`rgb(${a},${a-18},${a-52})`,t.fillRect(r+2,o+2,60,60),t.fillStyle="rgba(104,86,62,0.55)",t.fillRect(r,o,64,2),t.fillRect(r,o,2,64)}return ki=new mn(i),ki.colorSpace=ve,ki.wrapS=ki.wrapT=He,ki.repeat.set(9,7),ki}let Vi=null;function Cv(){if(Vi)return Vi;const i=document.createElement("canvas");i.width=i.height=128;const t=i.getContext("2d");t.fillStyle="#d8c7a4",t.fillRect(0,0,128,128);const e=["#4a6f7a","#7d5560","#cdbb98","#41665c","#6f8f96","#a8825f"];let n=7;const s=()=>(n=n*16807%2147483647)/2147483647;for(let r=0;r<128;r+=8)for(let o=0;o<128;o+=8){const a=e[Math.floor(s()*e.length)];t.fillStyle=s()<.08?"#b9a684":a,t.fillRect(r+1,o+1,6,6),t.fillStyle=`rgba(20,16,12,${.05+s()*.16})`,t.fillRect(r+1,o+1,6,6)}return Vi=new mn(i),Vi.colorSpace=ve,Vi.wrapS=Vi.wrapT=He,Vi.repeat.set(16,3),Vi}function Pv(i=2.5,t=.62){const n=new Le(t,i,1,5),s=n.attributes.position;for(let r=0;r<s.count;r++){const a=(s.getY(r)+i/2)/i;s.setX(r,s.getX(r)*(1-a*.72)),s.setZ(r,-a*a*i*.42)}return n.computeVertexNormals(),n.translate(0,i/2,0),n}function Vd(i,t,e=6){const n=new Yt;n.position.set(i,0,t);const s=new A(new vt(.17,.3,e,8),Fe(9071172));s.position.y=e/2,s.castShadow=!0,n.add(s);const r=Fe(4156218,{side:hn}),o=new A(new ae(.34,8,6),Fe(4878138));o.position.y=e+.1,o.castShadow=!0,n.add(o);const a=11;for(let c=0;c<a;c++){const l=c/a*Math.PI*2+(c%2?.12:0),d=c%3===0,u=d?3:2.4,h=new Yt;h.position.set(0,e+.12,0),h.rotation.y=l;const f=new A(Pv(u,d?.7:.56),r);f.rotation.x=d?1.25:.85,f.castShadow=!0,h.add(f),n.add(h)}return n}let Hi=null;function Iv(){if(Hi)return Hi;const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d");t.fillStyle="#3f9fbe",t.fillRect(0,0,256,256);for(let e=0;e<90;e++){const n=e*37%256,s=40+e*53%150,r=e*71%256;t.strokeStyle=e%3===0?"rgba(226,248,252,0.30)":"rgba(28,104,128,0.22)",t.lineWidth=1+e%3,t.beginPath(),t.moveTo(r,n),t.bezierCurveTo(r+s*.3,n-5,r+s*.6,n+5,r+s,n),t.stroke()}return Hi=new mn(i),Hi.colorSpace=ve,Hi.wrapS=Hi.wrapT=He,Hi.repeat.set(2.5,3.5),Hi}function Lv({group:i,addCollider:t,toWorld:e}){const{width:n,streetZ:s,houseFrontZ:r}=Qa,o=n/2,a=n/1.5,c=Qa.plateCropBottom,l=a*(1-c),d=Qa.gateHole,u=-.01760000000000006*n,h=(d.u0-.5)*n+u,f=(d.u1-.5)*n+u,g=(d.vTop-c)*a,v=-o+u,m=o+u,p=.6,x=new ts().load("/emy-world-3d/art/villa_front_wide.webp");x.colorSpace=ve,x.wrapS=x.wrapT=un;const y=Fe(10980454),b=(lt,Y,ot,It,qt,te,qe,Ke,fn,Tn)=>{const $n=new Le(Y-lt,It-ot);let An;if(Tn)An=new A($n,y),An.rotation.y=Math.PI;else{const Un=x.clone();Un.needsUpdate=!0,Un.wrapS=Un.wrapT=un,Un.repeat.set(te-qt,Ke-qe),Un.offset.set(qt,qe),An=new A($n,new De({map:Un,toneMapped:!1}))}An.position.set((lt+Y)/2,(ot+It)/2,fn),An.receiveShadow=!Tn,i.add(An)};b(v,h,0,l,0,d.u0,c,1,s),b(f,m,0,l,d.u1,1,c,1,s),b(h,f,g,l,d.u0,d.u1,d.vTop,1,s),b(v,h,0,l,0,1,0,1,s-p,!0),b(f,m,0,l,0,1,0,1,s-p,!0),b(h,f,g,l,0,1,0,1,s-p,!0);const P=(lt,Y,ot,It,qt)=>{const te=new A(new Le(lt,Y),y);te.rotation.y=qt,te.position.set(ot,It,s-p/2),i.add(te)};P(p,g,h,g/2,Math.PI/2),P(p,g,f,g/2,-Math.PI/2);const R=new A(new Le(f-h,p),y);R.rotation.x=Math.PI/2,R.position.set((h+f)/2,g,s-p/2),i.add(R),[[v,h],[f,m]].forEach(([lt,Y])=>{const ot=e((lt+Y)/2,s-p/2);t(ot.x,ot.z,Y-lt,p+.2)});const C=Fe(2369068,{metalness:.5,roughness:.5}),N=g-.1,K=(f-h)/2;[-1,1].forEach(lt=>{const Y=new Yt;Y.position.set(lt<0?h+.05:f-.05,0,s-.16),Y.rotation.y=-lt*1.18;for(let ot=0;ot<7;ot++){const It=new A(new ut(.05,N,.05),C);It.position.set(-lt*(.14+ot*(K-.28)/6),N/2+.04,0),It.castShadow=!0,Y.add(It)}[.3,N*.55,N-.16].forEach(ot=>{const It=new A(new ut(K-.14,.06,.05),C);It.position.set(-lt*K/2,ot,0),Y.add(It)}),i.add(Y)});const _=s-r,w=new A(new ut(n-1.2,.16,_),new me({map:Rv(),roughness:1}));w.position.set(0,.08,(s+r)/2),w.receiveShadow=!0,i.add(w);const D=kd();D.repeat.set(1.35,.62);const U=new me({map:D,roughness:.95}),O={"-1":3.5,1:1.45};[-1,1].forEach(lt=>{const Y=O[String(lt)],ot=new A(new ut(.5,Y,_),U);ot.position.set(lt*(o-.9),Y/2,(s+r)/2),ot.castShadow=!0,ot.receiveShadow=!0,i.add(ot);const It=ce(.6,.26,_,10125401);It.position.set(lt*(o-.9),.13,(s+r)/2),i.add(It);const qt=ce(.66,.12,_,12757892);qt.position.set(lt*(o-.9),Y+.06,(s+r)/2),i.add(qt);const te=e(lt*(o-.9),(s+r)/2);t(te.x,te.z,.6,_)});const k=new Yt;k.position.set(0,0,14.4);const F=3.6,X=5,V=.45,ct=new da(new Le(F,X),{clipBias:.004,textureWidth:384,textureHeight:384,color:4025206});ct.rotation.x=-Math.PI/2,ct.position.y=.26,k.add(ct);const ft=new A(new Le(F,X),new De({map:Iv(),transparent:!0,opacity:.34,depthWrite:!1}));ft.rotation.x=-Math.PI/2,ft.position.y=.272,k.add(ft);const gt=ft.material.map,Ot=()=>{const lt=performance.now();gt.offset.x=lt*45e-6%1,gt.offset.y=lt*28e-6%1,ft.material.opacity=.3+Math.sin(lt*7e-4)*.08,requestAnimationFrame(Ot)};requestAnimationFrame(Ot);const Zt=new me({map:Cv(),roughness:.85}),et=.34;[[V,et,X+V*2,-2.025,0],[V,et,X+V*2,F/2+V/2,0],[F,et,V,0,X/2+V/2],[F,et,V,0,-2.725]].forEach(([lt,Y,ot,It,qt])=>{const te=new A(new ut(lt,Y,ot),Zt);te.position.set(It,Y/2,qt),te.castShadow=!0,te.receiveShadow=!0,k.add(te)});const Et=new De({color:3099216});[[F+.1,.06,0,-2.53],[F+.1,.06,0,X/2+.03],[.06,X,-1.83,0],[.06,X,F/2+.03,0]].forEach(([lt,Y,ot,It])=>{const qt=new A(new ut(lt,.04,Y),Et);qt.position.set(ot,et-.01,It),k.add(qt)}),i.add(k);const St=e(0,14.4);t(St.x,St.z,F+V*2,X+V*2),[-1,1].forEach(lt=>{const Y=ce(1.9,.06,_-.6,13218959);Y.position.set(lt*3.35,.19,(s+r)/2),i.add(Y)}),[[-7.7,16.2],[-7.9,18.9],[7.6,17]].forEach(([lt,Y])=>{const ot=Vd(lt,Y,6.5);i.add(ot);const It=e(lt,Y);t(It.x,It.z,.8,.8)}),[[-4.4,18.6],[4.4,18.6]].forEach(([lt,Y])=>{const ot=new A(new vt(.5,.36,.8,10),Fe(11036490));ot.position.set(lt,.4,Y),ot.castShadow=!0,i.add(ot);const It=new A(new ae(.62,10,8),Fe(4880962));It.position.set(lt,1.15,Y),It.castShadow=!0,i.add(It)});const Ht=Fe(11036490),zt=Fe(5208644),se=Fe(11023710),Z=(lt,Y,ot=1)=>{const It=new Yt;It.position.set(lt,0,Y);const qt=new A(new vt(.42*ot,.3*ot,.72*ot,12),Ht);qt.position.y=.36*ot,qt.castShadow=!0,It.add(qt);for(let Ke=0;Ke<5;Ke++){const fn=new A(new ae(.34*ot,8,6),zt),Tn=Ke/5*Math.PI*2;fn.position.set(Math.cos(Tn)*.22*ot,(.86+Ke%2*.18)*ot,Math.sin(Tn)*.22*ot),fn.scale.set(1,.8,1),fn.castShadow=!0,It.add(fn)}const te=new A(new ae(.26*ot,8,6),se);te.position.y=1.12*ot,It.add(te),i.add(It);const qe=e(lt,Y);t(qe.x,qe.z,.9*ot,.9*ot)};[[-6.4,18.3,1],[-6.7,15.6,.85],[-6.4,12.9,1.1],[6.2,18.2,.9],[6.5,12.4,1]].forEach(([lt,Y,ot])=>Z(lt,Y,ot));const tt=13877408,E=9071172;[[3.4,15.2],[3.4,13.3]].forEach(([lt,Y])=>{const ot=new Yt;ot.position.set(lt,0,Y),ot.rotation.y=-.06;const It=ce(.76,.09,2,E);It.position.y=.34,ot.add(It);const qt=ce(.66,.1,1.3,tt,{roughness:.95});qt.position.set(0,.44,.32),ot.add(qt);const te=ce(.66,.1,.82,tt,{roughness:.95});te.position.set(0,.66,-.66),te.rotation.x=.62,ot.add(te),[-1,1].forEach(qe=>{const Ke=ce(.06,.06,2,E);Ke.position.set(qe*.36,.44,0),ot.add(Ke)}),[[-.3,.86],[.3,.86],[-.3,-.86],[.3,-.86]].forEach(([qe,Ke])=>{const fn=ce(.07,.34,.07,E);fn.position.set(qe,.17,Ke),ot.add(fn)}),i.add(ot)});const $=8,Q=15,ht=r-Q,_t={uA:.4362,uB:1,vA:.5166,vB:1},S=$*2*(_t.vB-_t.vA)*1024/((_t.uB-_t.uA)*1536),M={x0:-5.23,x1:-3.47,top:2.9},W=new ts().load("/emy-world-3d/art/villa_courtyard.webp");W.colorSpace=ve,W.wrapS=W.wrapT=un,((lt,Y,ot,It,qt,te,qe,Ke,fn,Tn,$n,An,Un)=>{const Jr=yn=>qe+(yn-Y)/(ot-Y)*(Ke-qe),hu=yn=>fn+yn/It*(Tn-fn),fa=(yn,Kn,as,jr,Qr,xr,Il,uu,fu,pu)=>{const Ll=new Le(Kn-yn,jr-as);let yr;if(pu)yr=new A(Ll,y),yr.rotation.y=Math.PI;else{const Is=lt.clone();Is.needsUpdate=!0,Is.wrapS=Is.wrapT=un,Is.repeat.set(xr-Qr,uu-Il),Is.offset.set(Qr,Il),yr=new A(Ll,new De({map:Is,toneMapped:!1}))}yr.position.set((yn+Kn)/2,(as+jr)/2,fu),i.add(yr)};[!1,!0].forEach(yn=>{const Kn=yn?qt-te:qt;fa(Y,$n,0,It,qe,Jr($n),fn,Tn,Kn,yn),fa(An,ot,0,It,Jr(An),Ke,fn,Tn,Kn,yn),fa($n,An,Un,It,Jr($n),Jr(An),hu(Un),Tn,Kn,yn)});const Pl=(yn,Kn,as,jr,Qr)=>{const xr=new A(new Le(yn,Kn),y);xr.rotation.y=Qr,xr.position.set(as,jr,qt-te/2),i.add(xr)};Pl(te,Un,$n,Un/2,Math.PI/2),Pl(te,Un,An,Un/2,-Math.PI/2);const pa=new A(new Le(An-$n,te),y);pa.rotation.x=Math.PI/2,pa.position.set(($n+An)/2,Un,qt-te/2),i.add(pa),[[Y,$n],[An,ot]].forEach(([yn,Kn])=>{const as=e((yn+Kn)/2,qt-te/2);t(as.x,as.z,Kn-yn,te+.2)})})(W,-$,$,S,r,.4,_t.uA,_t.uB,_t.vA,_t.vB,M.x0,M.x1,M.top);const dt=ce($*2,.35,Q,10125148);dt.position.set(0,S+.15,(r+ht)/2-.35),i.add(dt);const st=ce($*2+.1,.4,Q+.1,15259828);st.position.set(0,S-.25,(r+ht)/2-.4),i.add(st);const rt=ce($*2-.4,.2,1.8,14205856);rt.position.set(0,.1,r+.9),rt.receiveShadow=!0,i.add(rt),[-1,1].forEach(lt=>{const Y=ce(.14,M.top,.56,12559484);Y.position.set(lt<0?M.x0+.07:M.x1-.07,M.top/2,r-.2),i.add(Y)});const xt=ce(M.x1-M.x0,.16,.56,12559484);xt.position.set((M.x0+M.x1)/2,M.top-.08,r-.2),i.add(xt);const wt=M.x1-M.x0-.14,ne=M.top-.26,nt=.07,bt=5453855,Nt=7031342,Gt={roughness:.32,metalness:.72},yt=new Yt;yt.position.set(M.x0+.07,.02,r-.12),yt.rotation.y=-1.3;const oe=ce(wt,ne,nt,bt,{roughness:.74});oe.position.set(-wt/2,ne/2,0),yt.add(oe),[[wt*.6,ne*.3,-wt/2,ne*.3],[wt*.6,ne*.4,-wt/2,ne*.72]].forEach(([lt,Y,ot,It])=>{[-1,1].forEach(qt=>{const te=ce(lt,Y,.022,Nt,{roughness:.8});te.position.set(ot,It,qt*(nt/2+.004)),yt.add(te)})}),[-1,1].forEach(lt=>{const Y=ce(.1,.24,.014,11569982,Gt);Y.position.set(-1.4700000000000002,1.04,lt*(nt/2+.012)),yt.add(Y);const ot=ce(.13,.032,.032,11569982,Gt);ot.position.set(-1.4100000000000001,1.04,lt*(nt/2+.042)),yt.add(ot)}),i.add(yt);const Tt=$,Wt=ht,I=r,Mt=3.9,j=.35,B=(()=>{const lt=document.createElement("canvas");lt.width=lt.height=512;const Y=lt.getContext("2d"),ot=7,It=512/ot;for(let te=0;te<ot;te++){const qe=.88+Math.random()*.24;Y.fillStyle=`rgb(${Math.round(150*qe)},${Math.round(104*qe)},${Math.round(66*qe)})`,Y.fillRect(0,te*It,512,It);for(let Ke=0;Ke<26;Ke++){Y.strokeStyle=`rgba(88,58,34,${.04+Math.random()*.07})`,Y.lineWidth=1;const fn=te*It+Math.random()*It;Y.beginPath(),Y.moveTo(0,fn);for(let Tn=0;Tn<=512;Tn+=32)Y.lineTo(Tn,fn+Math.sin(Tn*.014+te*2)*1.6);Y.stroke()}Y.fillStyle="rgba(58,36,20,0.5)";for(let Ke=0;Ke<3;Ke++)Y.fillRect((Ke*.37+te*.21)%1*512,te*It,2,It);Y.fillStyle="rgba(52,32,18,0.45)",Y.fillRect(0,te*It,512,2)}const qt=new mn(lt);return qt.colorSpace=ve,qt.wrapS=qt.wrapT=He,qt.repeat.set(2.2,2.6),qt})(),J=new A(new ut(Tt*2,.2,I-Wt),new me({map:B,roughness:.72}));J.position.set(0,.1,(I+Wt)/2-.3),J.receiveShadow=!0,i.add(J);const at=ce(Tt*2+.4,.24,I-Wt-.9,14272164);at.position.set(0,Mt,(I+Wt)/2-.45),i.add(at);const Pt=I-Wt,Jt=(I+Wt)/2,jt=kd().clone();jt.needsUpdate=!0,jt.wrapS=jt.wrapT=He,jt.repeat.set(1.1,.9);const ie=new me({map:jt,color:16777215,roughness:.95});[-1,1].forEach(lt=>{const Y=new A(new ut(j,S,Pt),ie);Y.position.set(lt*Tt,S/2,Jt),Y.receiveShadow=!0,i.add(Y);const ot=e(lt*Tt,Jt);t(ot.x,ot.z,j+.1,Pt)});const ue=new A(new ut(Tt*2,S,j),ie);ue.position.set(0,S/2,Wt),ue.receiveShadow=!0,i.add(ue);const Ge=e(0,Wt);t(Ge.x,Ge.z,Tt*2,j+.1);const $e=2.6,bn=1.7,Je=1.9,Fn=new me({color:13624554,transparent:!0,opacity:.35,roughness:.1,metalness:.2}),Te=new A(new ut(.06,bn,$e),Fn);Te.position.set(-Tt+.2,Je,1.2),i.add(Te),[-1,1].forEach(lt=>{const Y=ce(.1,bn,.1,12559484);Y.position.set(-Tt+.22,Je,1.2+lt*$e/2),i.add(Y)});const en=ce(.5,.12,$e+.4,15919314);en.position.set(-Tt+.25,Je-bn/2-.06,1.2),i.add(en);const We=new ts().load("/emy-world-3d/art/villa_living.webp");We.colorSpace=ve;const an=2.6,fe=an/1.5,ge=new A(new Le(an,fe),new me({map:We,roughness:.92,metalness:0}));ge.position.set(0,2.35,Wt+.2),i.add(ge);const Se=Fe(7031342);[[0,fe/2+.07,an+.3,.14],[0,-fe/2-.07,an+.3,.14]].forEach(([lt,Y,ot,It])=>{const qt=new A(new ut(ot,It,.1),Se);qt.position.set(lt,2.35+Y,Wt+.22),i.add(qt)});const pe=new Yt;pe.position.set(0,0,Wt+.55);const ze=ce(2.6,.82,.62,7031342);ze.position.y=.55,pe.add(ze);const cn=ce(2.72,.07,.68,8215096);cn.position.y=.99,pe.add(cn),[-1,1].forEach(lt=>{const Y=new A(new ae(.045,8,6),Fe(13214812,{metalness:.7,roughness:.35}));Y.position.set(lt*.32,.6,.33),pe.add(Y)}),[[-.9,9071178,.34],[-.5,3103338,.3],[.7,9058890,.28]].forEach(([lt,Y,ot])=>{const It=ce(.1,ot,.22,Y);It.position.set(lt,1.06+ot/2,0),pe.add(It)});const T=new A(new vt(.13,.09,.34,10),Fe(10465448,{roughness:.5}));T.position.set(.25,1.2,0),pe.add(T),i.add(pe);const z=e(0,Wt+.55);t(z.x,z.z,2.7,.7);const G=new Yt;G.position.set(.4,0,-4.6);const q=13208212,H=ce(3.4,.5,1.1,q);H.position.y=.45,G.add(H);const mt=ce(3.4,.9,.3,q);mt.position.set(0,.95,-.4),G.add(mt),[-.82,.82].forEach(lt=>{const Y=ce(1.5,.72,.2,14262438);Y.position.set(lt,1.02,-.24),Y.rotation.x=-.06,G.add(Y)}),[[-1.05,3103338],[1.05,14203e3]].forEach(([lt,Y])=>{const ot=ce(.44,.44,.16,Y);ot.position.set(lt,.86,-.1),ot.rotation.z=.12*Math.sign(lt),G.add(ot)}),[-.82,.82].forEach(lt=>{const Y=ce(1.52,.16,1,14262438);Y.position.set(lt,.76,.02),G.add(Y)}),[-1,1].forEach(lt=>{const Y=ce(.3,.65,1.1,q);Y.position.set(lt*1.65,.65,0),G.add(Y);const ot=ce(.7,.18,.8,15255236);ot.position.set(lt*.75,.78,.05),G.add(ot)}),[[-1.5,-.42],[1.5,-.42],[-1.5,.42],[1.5,.42]].forEach(([lt,Y])=>{const ot=ce(.12,.2,.12,5914406);ot.position.set(lt,.1,Y),G.add(ot)}),i.add(G);const At=(()=>{const lt=document.createElement("canvas");lt.width=384,lt.height=256;const Y=lt.getContext("2d");Y.fillStyle="#8a3a3a",Y.fillRect(0,0,384,256),Y.fillStyle="#2f5a6a",Y.fillRect(0,0,384,26),Y.fillRect(0,230,384,26),Y.fillStyle="#d8b878",Y.fillRect(0,26,384,5),Y.fillRect(0,225,384,5);for(let It=0;It<5;It++){const qt=44+It*74;Y.beginPath(),Y.moveTo(qt,128),Y.lineTo(qt+26,92),Y.lineTo(qt+52,128),Y.lineTo(qt+26,164),Y.closePath(),Y.fill(),Y.fillStyle="#8a3a3a",Y.beginPath(),Y.moveTo(qt+13,128),Y.lineTo(qt+26,110),Y.lineTo(qt+39,128),Y.lineTo(qt+26,146),Y.closePath(),Y.fill(),Y.fillStyle="#d8b878"}for(let It=0;It<2600;It++)Y.fillStyle=`rgba(40,20,16,${.03+Math.random()*.05})`,Y.fillRect(Math.random()*384,Math.random()*256,2,1);const ot=new mn(lt);return ot.colorSpace=ve,ot})(),Dt=new A(new ut(5.4,.04,3.6),new me({map:At,roughness:.95}));Dt.position.set(0,.22,-2.4),i.add(Dt);const Ft=Fe(15524038);[[0,Tt-.19,Tt*2,.06],[0,-Tt+.19,Tt*2,.06]].forEach(([lt,Y,ot,It])=>{const qt=new A(new ut(ot,.14,It),Ft);qt.position.set(lt,.24,Y),i.add(qt)}),[-1,1].forEach(lt=>{const Y=new A(new ut(.06,.14,I-Wt-.4),Ft);Y.position.set(lt*(Tt-.19),.24,Jt),i.add(Y)});const Qt=Fe(14272932);[-1,1].forEach(lt=>{const Y=new A(new ut(.14,2.5,.6),Qt);Y.position.set(-Tt+.32,1.55,1.2+lt*($e/2+.28)),i.add(Y)});const $t=new A(new vt(.035,.035,$e+1.5,8),Fe(7031342));$t.rotation.x=Math.PI/2,$t.position.set(-Tt+.32,2.88,1.2),i.add($t);const Bt=new Yt;Bt.position.set(0,0,-2.2);const we=ce(1.8,.08,.95,8017462);we.position.y=.44,Bt.add(we),[[-.78,.36],[.78,.36],[-.78,-.36],[.78,-.36]].forEach(([lt,Y])=>{const ot=ce(.08,.42,.08,5914406);ot.position.set(lt,.21,Y),Bt.add(ot)});const Ce=ce(.42,.05,.3,3829642);Ce.position.set(-.35,.5,.05),Ce.rotation.y=.2,Bt.add(Ce);const ke=new A(new vt(.17,.1,.09,12),Fe(13214812,{metalness:.6,roughness:.4}));ke.position.set(.4,.51,-.05),Bt.add(ke),i.add(Bt);const _n=Vd(-Tt+.9,-Wt-.9+0,2.1);_n.position.set(-Tt+.95,.2,-Wt-.9),i.add(_n);const xe=new A(new vt(.42,.32,.62,12),Fe(11036490));xe.position.set(-Tt+.95,.51,-Wt-.9),i.add(xe);const kt=lt=>{const Y=document.createElement("canvas");Y.width=256,Y.height=192;const ot=Y.getContext("2d"),It=ot.createLinearGradient(0,0,0,192);lt?(It.addColorStop(0,"#e8a95c"),It.addColorStop(.55,"#f2cf9a"),It.addColorStop(1,"#8a6a4a")):(It.addColorStop(0,"#7fa9c4"),It.addColorStop(.6,"#dfe7d8"),It.addColorStop(1,"#6f8a5a")),ot.fillStyle=It,ot.fillRect(0,0,256,192),ot.fillStyle=lt?"rgba(120,84,52,0.85)":"rgba(74,104,70,0.9)",ot.fillRect(0,150,256,42),ot.fillStyle=lt?"#5a3f26":"#3f5b3a",ot.beginPath(),ot.moveTo(168,150),ot.lineTo(172,92),ot.lineTo(176,150),ot.closePath(),ot.fill();for(let te=0;te<5;te++){const qe=te/5*Math.PI*2;ot.beginPath(),ot.ellipse(172+Math.cos(qe)*14,92+Math.sin(qe)*8,20,6,qe,0,Math.PI*2),ot.fill()}const qt=new mn(Y);return qt.colorSpace=ve,qt};[[1.6,-1],[1.6,1]].forEach(([lt,Y],ot)=>{const te=new A(new Le(1.1,.85),new me({map:kt(ot),roughness:.92}));te.rotation.y=-Math.PI/2,te.position.set(Tt-.2,lt,Y),i.add(te);const qe=new A(new ut(.06,.85+.14,1.1+.14),Fe(5914406));qe.position.set(Tt-.17,lt,Y),i.add(qe)});const Ye=new Yt;Ye.position.set(Tt-.55,0,-3.2),[-1.4,0,1.4].forEach(lt=>{const Y=ce(.35,2,.08,7031342);Y.position.set(0,1,lt),Ye.add(Y)}),[.6,1.2,1.8].forEach(lt=>{const Y=ce(.42,.07,3,8018488);Y.position.set(0,lt,0),Ye.add(Y)}),[3829642,9058890,14203e3,4880962].forEach((lt,Y)=>{const ot=ce(.26,.3,.2,lt);ot.position.set(0,.78+Y%2*.6,-1.2+Y*.6),Ye.add(ot)}),i.add(Ye);const ye=e(Tt-.55,-3.2);t(ye.x,ye.z,.5,3);const vn=new Yt;vn.position.set(-Tt+1.1,0,1.2);const gi=ce(1.2,.1,2,7031342);gi.position.y=.78,vn.add(gi),[[-.45,.85],[.45,.85],[-.45,-.85],[.45,-.85]].forEach(([lt,Y])=>{const ot=ce(.09,.78,.09,5914406);ot.position.set(lt,.39,Y),vn.add(ot)}),i.add(vn);const xn=e(-Tt+1.1,1.2);t(xn.x,xn.z,1.3,2.1);const Rs=new A(new vt(.22,.28,.06,12),Fe(13214812,{metalness:.7,roughness:.35}));Rs.position.set(2.9,.24,-4.9),i.add(Rs);const Xe=new A(new vt(.04,.04,1.5,8),Fe(13214812,{metalness:.7,roughness:.35}));Xe.position.set(2.9,1,-4.9),i.add(Xe);const Yn=new A(new qn(.42,.4,12,1,!0),Fe(16769968,{side:hn,emissive:16757575,emissiveIntensity:.35}));Yn.position.set(2.9,1.85,-4.9),i.add(Yn);const Cs=new ei(16763274,9,9,2);Cs.position.set(2.9,1.8,-4.9),i.add(Cs);const nn=new Yt;nn.position.set(0,Mt-.35,-1.6);const vr=new A(new vt(.05,.05,.4,6),Fe(3813416));nn.add(vr);const Zr=new A(new vt(.16,.16,.12,10),Fe(3813416));Zr.position.y=-.24,nn.add(Zr);for(let lt=0;lt<3;lt++){const Y=ce(1.1,.03,.24,7031342);Y.position.set(Math.cos(lt/3*Math.PI*2)*.62,-.24,Math.sin(lt/3*Math.PI*2)*.62),Y.rotation.y=-(lt/3)*Math.PI*2,nn.add(Y)}i.add(nn);const Ps=new ei(16768176,12,16,2);Ps.position.set(0,Mt-.8,.5),i.add(Ps);const Cl=new A(new vt(.3,.22,.14,12),Fe(3813416));return Cl.position.set(0,Mt-.55,.5),i.add(Cl),{fan:nn,roomLight:Ps}}const Dn=new Map,Hd='Tajawal, "Noto Kufi Arabic", "Geeza Pro", "Segoe UI", system-ui, sans-serif';function Kr(i,t){const e=new mn(i);return e.colorSpace=ve,e.anisotropy=4,t&&(e.wrapS=e.wrapT=He,e.repeat.set(t[0],t[1])),e}function Jh(i,t={}){const{w:e=512,h:n=160,bg:s="#FFF6E2",fg:r="#2B1B3A",border:o="#E2B25F"}=t,a=`s|${i}|${e}|${n}|${s}|${r}|${o}`;if(Dn.has(a))return Dn.get(a);const c=document.createElement("canvas");c.width=e,c.height=n;const l=c.getContext("2d");l.fillStyle=s,l.fillRect(0,0,e,n);const d=Math.max(6,n*.055);l.strokeStyle=o,l.lineWidth=d,l.strokeRect(d/2,d/2,e-d,n-d),l.fillStyle=r,l.textAlign="center",l.textBaseline="middle",l.direction="rtl";let u=Math.floor(n*.52);for(l.font=`700 ${u}px ${Hd}`;l.measureText(i).width>e*.86&&u>14;)u-=2,l.font=`700 ${u}px ${Hd}`;l.fillText(i,e/2,n/2+n*.04);const h=Kr(c);return Dn.set(a,h),h}function Dv(){const i="sand";if(Dn.has(i))return Dn.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#E7D2A8",e.fillRect(0,0,128,128);for(let s=0;s<900;s++){const r=Math.random()*128,o=Math.random()*128;e.fillStyle=Math.random()>.5?"rgba(196,166,116,0.35)":"rgba(255,246,226,0.35)",e.fillRect(r,o,2,2)}const n=Kr(t,[40,40]);return Dn.set(i,n),n}function Gd(){const i="stone";if(Dn.has(i))return Dn.get(i);const t=document.createElement("canvas");t.width=128,t.height=128;const e=t.getContext("2d");e.fillStyle="#D8C6A4",e.fillRect(0,0,128,128),e.strokeStyle="rgba(150,126,94,0.5)",e.lineWidth=2;for(let s=0;s<=128;s+=32){e.beginPath(),e.moveTo(0,s),e.lineTo(128,s),e.stroke();const r=s/32%2?32:0;for(let o=r;o<=128;o+=64)e.beginPath(),e.moveTo(o,s),e.lineTo(o,s+32),e.stroke()}const n=Kr(t,[1,1]);return n.wrapS=n.wrapT=He,Dn.set(i,n),n}function Wd(i="plain"){const t=`sidewin-${i}`;if(Dn.has(t))return Dn.get(t);const e=128,n=192,s=document.createElement("canvas");s.width=e,s.height=n;const r=s.getContext("2d");r.fillStyle="#E3CFAC",r.fillRect(0,0,e,n);const o=26,a=18,c=76,l=132;r.fillStyle="#8d7654",r.fillRect(o-5,a-5,c+10,l+10);const d=r.createLinearGradient(0,a,0,a+l);if(d.addColorStop(0,"#6f6194"),d.addColorStop(.45,"#8a7a9c"),d.addColorStop(1,"#b9906f"),r.fillStyle=d,r.fillRect(o,a,c,l),r.save(),r.globalAlpha=.18,r.fillStyle="#ffffff",r.beginPath(),r.moveTo(o,a+l*.55),r.lineTo(o+c,a+l*.12),r.lineTo(o+c,a+l*.3),r.lineTo(o,a+l*.78),r.closePath(),r.fill(),r.restore(),r.strokeStyle="#8a6b4a",r.lineWidth=6,r.strokeRect(o,a,c,l),r.lineWidth=4,r.beginPath(),r.moveTo(o+c/2,a),r.lineTo(o+c/2,a+l),r.moveTo(o,a+l*.42),r.lineTo(o+c,a+l*.42),r.stroke(),i==="shutters")for(const h of[4,e-22]){r.fillStyle="#6b4630",r.fillRect(h,a-2,18,l+4),r.fillStyle="#57381f";for(let f=0;f<9;f+=1)r.fillRect(h+3,a+6+f*(l/9),12,4)}else if(i==="mashrabiya"){r.save(),r.beginPath(),r.rect(o,a+l*.42,c,l*.58),r.clip(),r.strokeStyle="#4a2f1f",r.lineWidth=3;for(let h=-6;h<12;h+=1)r.beginPath(),r.moveTo(o+h*12,a+l*.42),r.lineTo(o+h*12+60,a+l),r.stroke(),r.beginPath(),r.moveTo(o+h*12,a+l),r.lineTo(o+h*12+60,a+l*.42),r.stroke();r.restore()}r.save(),r.globalAlpha=.22,r.fillStyle="#6b5540";for(let h=0;h<7;h+=1){const f=o+4+h*11,g=12+h*7%20;r.fillRect(f,a+l+6,3+h%3,g)}r.restore(),r.save(),r.globalAlpha=.35,r.fillStyle="#4a3524",r.fillRect(o-6,a+l+2,c+12,5),r.restore();const u=Kr(s);return Dn.set(t,u),u}function tc(){const i="plaster";if(Dn.has(i))return Dn.get(i);const t=512,e=document.createElement("canvas");e.width=t,e.height=t;const n=e.getContext("2d"),s=n.createLinearGradient(0,0,0,t);s.addColorStop(0,"#dcc49a"),s.addColorStop(.5,"#d3b98d"),s.addColorStop(1,"#c9ad82"),n.fillStyle=s,n.fillRect(0,0,t,t);for(let o=0;o<90;o+=1){const a=Math.random()*t,c=Math.random()*t,l=24+Math.random()*90,d=Math.random()>.5,u=n.createRadialGradient(a,c,0,a,c,l);u.addColorStop(0,d?"rgba(238,222,190,0.30)":"rgba(160,132,96,0.24)"),u.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=u,n.beginPath(),n.arc(a,c,l,0,Math.PI*2),n.fill()}for(let o=0;o<26;o+=1){const a=Math.random()*t,c=3+Math.random()*14,l=40+Math.random()*200,d=Math.random()*(t-l),u=n.createLinearGradient(0,d,0,d+l);u.addColorStop(0,"rgba(120,95,66,0.20)"),u.addColorStop(1,"rgba(120,95,66,0)"),n.fillStyle=u,n.fillRect(a,d,c,l)}for(let o=0;o<6;o+=1){const a=Math.random()*(t-120),c=Math.random()*(t-90),l=40+Math.random()*90,d=30+Math.random()*70;n.fillStyle=Math.random()>.5?"rgba(226,206,172,0.55)":"rgba(188,160,120,0.45)",n.fillRect(a,c,l,d),n.strokeStyle="rgba(150,124,88,0.35)",n.lineWidth=1.5,n.strokeRect(a,c,l,d)}const r=Kr(e,[1,1]);return r.wrapS=r.wrapT=He,Dn.set(i,r),r}const Uv={cinema:12823696,gem:13809039,pyramids:13349007,mosque:13217677,uni:13086094,dorm:13480077,ashrafco:13612440,villa:12560265,cafe:12888459,mall:12099713,rest:12822664,zoo:13020558,station:12953741,bday:14268049,tower:13086349,wed:13218192,flat:12493700,train:13809302,airport:12298643},Nv={airport:13693439,ashrafco:16777215,bday:16777215,cafe:16777215,cinema:15204351,dorm:16777215,flat:14285311,gem:16777215,mall:12174002,mosque:16777215,rest:15728639,tower:16121855,train:16777215,uni:15925247,villa:15859711},Xd=1,ko=.15,vs=.22,Ro=.8/(1-ko-vs),gs=3.8,qd=3.1,Yd=3,$d={cinema:"stone3",gem:"stone3",uni:"stone3",train:"stone3",tower:"stone3",ashrafco:"stone3",dorm:"apart70",flat:"apart70",station:"apart70",rest:"apart70",cafe:"plaster3",mosque:"plaster3",villa:"plaster3",bday:"plaster3",mall:"modern3",airport:"modern3",nile:"nileside"},Fv={cinema:"roof_cairo",gem:"roof_cairo",mosque:"roof_cairo",uni:"roof_cairo",dorm:"roof_cairo",ashrafco:"roof_cairo",villa:"roof_cairo",cafe:"roof_cairo",rest:"roof_cairo",bday:"roof_cairo",tower:"roof_cairo",wed:"roof_cairo",flat:"roof_cairo",train:"roof_cairo",mall:"roof_modern",airport:"roof_modern",park:"roof_cairo",nile:"roof_cairo",party:"roof_cairo"},Kd=.46,Ov=.86,Bv=new ts;let Vo=0,El;const zv=new Promise(i=>{El=i});function Ir(i,t){Vo+=1;const e=Bv.load(i,()=>{Vo-=1,t&&t(e),Vo===0&&El()});return e.colorSpace=ve,e.anisotropy=4,e}const ec=new Map;function be(i,t={}){const e=i+JSON.stringify(t);return ec.has(e)||ec.set(e,new me({color:i,roughness:.9,metalness:0,...t})),ec.get(e)}function Xt(i,t,e,n,s){return new A(new ut(i,t,e),be(n,s))}const Hn={sand:15390382,wall:14996402,ink:2825018,gold:14856799,cream:16774882,rose:14048384},Zd={cinema:{w:16,d:14,h:9,color:14267266,kind:"cinema"},gem:{w:26,d:20,h:14,color:15128248,kind:"museum"},pyramids:{w:38,d:28,h:0,color:Hn.sand,kind:"pyramids",open:!0},mosque:{w:16,d:16,h:9,color:15392708,kind:"mosque"},uni:{w:20,d:14,h:10,color:14732200,kind:"arches"},dorm:{w:14,d:12,h:18,color:14272166,kind:"tower"},ashrafco:{w:14,d:12,h:7,color:13220774,kind:"warehouse"},villa:{w:24,d:15,h:9.5,color:15786696,kind:"villa",slot:24,setback:12.5},cafe:{w:12,d:10,h:6,color:14264698,kind:"cafe"},park:{w:34,d:16,h:6.1,kind:"fair",band:1.6},mall:{w:18,d:14,h:12,color:15128252,kind:"mall"},nile:{w:34,d:16,h:6.1,kind:"nile",band:1.6},party:{w:26,d:16,h:7.5,kind:"party",band:1.6},rest:{w:14,d:12,h:7,color:14465172,kind:"generic"},zoo:{w:24,d:18,h:5,color:14075556,kind:"zoo",open:!0},station:{w:16,d:14,h:6,color:13616820,kind:"gas",open:!0},bday:{w:13,d:11,h:7,color:15257012,kind:"generic"},tower:{w:12,d:12,h:40,color:14734006,kind:"cairoTower"},wed:{w:20,d:16,h:5,color:15128248,kind:"garden",open:!0},flat:{w:13,d:11,h:14,color:14207148,kind:"tower"},train:{w:24,d:16,h:11,color:14865334,kind:"hall"},airport:{w:28,d:18,h:11,color:14602944,kind:"hall"}};function Jd(i,t=6,e=1.5,n={}){const s=Jh(i,n);return new A(new Le(t,e),new De({map:s,toneMapped:!1}))}function kv(i=5){const t=new Yt,e=new A(new vt(.16,.26,i,6),be(10122576));e.position.y=i/2,t.add(e);const n=be(6261317,{side:hn});for(let s=0;s<6;s++){const r=new A(new qn(.42,2.6,4),n);r.position.y=i-.2,r.rotation.z=Math.PI*.42,r.rotation.y=s/6*Math.PI*2,r.position.x=Math.cos(s/6*Math.PI*2)*.9,r.position.z=Math.sin(s/6*Math.PI*2)*.9,r.rotation.x=0,t.add(r)}return t}function Vv(){const i=new Yt,t=be(3354682),e=new A(new vt(.16,.22,.34,10),t);e.position.y=.17,i.add(e);const n=new A(new vt(.05,.075,2.45,10),t);n.position.y=1.52,i.add(n);const s=new A(new vt(.105,.105,.1,10),t);s.position.y=2.7,i.add(s);const r=new A(new vt(.075,.105,.2,6),new me({color:8011538,emissive:16751932,emissiveIntensity:1.15,roughness:.45,metalness:0})),o=new A(new Li(1.5,18),new De({color:16757854,transparent:!0,opacity:.1,depthWrite:!1}));o.rotation.x=-Math.PI/2,o.position.y=.02,r.position.y=2.86,i.add(r);const a=new A(new qn(.13,.12,6),t);a.position.y=3.01,i.add(a);const c=new A(new ae(.035,8,6),t);return c.position.y=3.1,i.add(c),i.add(o),i}function Hv(i){const t=[],e=[],n=new Map,s=[],r=new A(new Le(900,900),new me({color:Hn.sand,map:Dv(),roughness:1}));r.rotation.x=-Math.PI/2,r.name="ground",r.receiveShadow=!0,i.add(r);const o=(Z,tt,E,$)=>{t.push({minX:Z-E/2,maxX:Z+E/2,minZ:tt-$/2,maxZ:tt+$/2})},a=5.2,c=3,l=2.4,d={w:14,d:12,h:8,color:Hn.wall,kind:"generic"},u=(Z,tt)=>tt.slot||(tt.h>0&&Z.facade?Math.min(tt.h,gs)*Ro:tt.w),h=[],f=[],g=[];es.forEach((Z,tt)=>{const E=Zd[Z.id]||d,$={pl:Z,cf:E,w:u(Z,E)};E.h>0?(tt%2===0?h:f).push($):g.push($)});const v=new Map,m=[];let p=0,x=0;function y(Z,tt){let $=-(Z.reduce((Q,ht)=>Q+ht.w,0)+l*Math.max(0,Z.length-1))/2;p=Math.min(p,$);for(const Q of Z){const ht=$+Q.w/2,_t=tt===0?-1:1;v.set(Q.pl.id,{x:ht,z:_t*(a+c+(Q.cf.setback||0)+Q.cf.d/2),facing:tt}),$+=Q.w+l,x=Math.max(x,$)}}y(h,Math.PI),y(f,0),g.forEach((Z,tt)=>{const E=tt%2===0?1:-1;v.set(Z.pl.id,{x:-70+tt*42,z:E*(a+c+Z.cf.d/2+46),facing:E>0?Math.PI:0})});for(const Z of es){const tt=Zd[Z.id]||d,E=v.get(Z.id)||{x:Z.x*Xd,z:Z.z*Xd,facing:0},$=E.x,Q=E.z,ht=E.facing,_t=Math.cos(ht),Vt=Math.sin(ht),Ct=(B,J)=>({x:$+B*_t+J*Vt,z:Q-B*Vt+J*_t}),S=new Yt;if(S.position.set($,.12,Q),S.rotation.y=ht,i.add(S),Z.id==="villa"){Lv({group:S,addCollider:o,toWorld:Ct}),m.push({x:$,side:Math.sign(Q)||1,gap:17.5}),m.push({x:$,side:-(Math.sign(Q)||1),gap:6.5});const B=Ct(0,22.5);n.set(Z.id,{place:Z,center:{x:$,z:Q},entrance:{x:B.x,z:B.z},group:S});continue}const M=tt.w+6,W=tt.d+6,it=Gd().clone();it.needsUpdate=!0,it.wrapS=it.wrapT=He,it.repeat.set(M/2,W/4);const dt=new A(new ut(M,.12,W),new me({color:13349778,map:it,roughness:1}));dt.position.set($,.06,Q),i.add(dt),e.push({minX:$-M/2,maxX:$+M/2,minZ:Q-W/2,maxZ:Q+W/2,h:.12});const st=new A(new ut(M+.4,.18,W+.4),be(12889734));st.position.set($,.09,Q),st.renderOrder=-1,i.add(st);const rt=tt.d,xt=Z.facade?$d[Z.id]:null,wt=xt?qd*Yd:0,ne=xt?Math.max(1,Math.min(3,Math.round((tt.h-gs)/wt))):0,nt=xt?gs+ne*wt+.5:tt.h;nt>0&&m.push({x:$,side:Math.sign(Q)||1});const bt=nt>0&&Z.facade?Ir("/emy-world-3d/"+Z.facade):null,Nt=xt?Ir("/emy-world-3d/art/storeys/g_"+Z.id+".webp"):null,Gt=Z.facade?Fv[Z.id]:null,yt=Gt?Ir("/emy-world-3d/art/storeys/"+Gt+".webp"):null,oe=gs*(tt.band||1),Tt=bt?Math.min(nt,oe):0,Wt=Tt*Ro,I=tt.slot||(bt?Wt:tt.w);if(bt&&(bt.wrapS=bt.wrapT=un,bt.repeat.set(1,1-ko-vs),bt.offset.set(0,vs)),nt>0){if(bt){const B=tc().clone();B.needsUpdate=!0,B.wrapS=B.wrapT=He,B.repeat.set(Math.max(1,rt/9),Math.max(1,nt/9));const J=Uv[Z.id]||15786178,at=[0,.16,.3,.09,.22][Z.id.length%5],Pt=new ee(J).lerp(new ee(8019778),at).getHex(),Jt=Pt,jt=new me({color:Pt,map:B,roughness:.95}),ie=be(10125148),ue=new A(new ut(I,nt,rt),[jt,jt,ie,jt,jt,jt]);ue.position.y=nt/2,ue.castShadow=!0,ue.receiveShadow=!0,S.add(ue);const Ge=new A(new Le(Wt,Tt),new De({map:bt,toneMapped:!1}));Ge.position.set(0,Tt/2,rt/2+.01),S.add(Ge),[-1,1].forEach(fe=>{for(let ge=.7;ge<nt-.3;ge+=1.3){const Se=Xt(.28,1.05,.3,14271131);Se.position.set(fe*(I/2-.04),ge,rt/2-.15),S.add(Se)}});const $e=Xt(I+.2,.8,rt+.2,new ee(Pt).multiplyScalar(.82).getHex());$e.position.y=.4,S.add($e),[-1,1].forEach(fe=>{const ge=Xt(.32,.3,rt+.34,Jt);ge.position.set(fe*(I/2+.05),nt-.15,0),S.add(ge)});const bn=nt>12?5:4,Je=Math.max(2,Math.round(rt/2.7)),Fn=14996142,Te=[7307116,9068354,6254458,10123854];if([-1,1].forEach(fe=>{for(let pe=0;pe<bn;pe++){const ze=2.4+pe*((nt-3.4)/Math.max(1,bn-1));for(let cn=0;cn<Je;cn++){const T=-rt/2+rt/(Je+1)*(cn+1),z=(pe*3+cn)%5,G=Xt(.12,1.66,1.26,Fn);G.position.set(fe*(I/2+.06),ze,T),S.add(G);const q=new me({map:Wd(z===0?"shutters":z===1?"mashrabiya":"plain"),color:10132118,roughness:.45,metalness:.1}),H=new A(new ut(.08,1.4,1),q);H.position.set(fe*(I/2+.035),ze,T),S.add(H);const mt=Xt(.34,.12,1.42,14206108);if(mt.position.set(fe*(I/2+.1),ze-.9,T),S.add(mt),z===2||z===3){const At=Te[(pe+cn)%Te.length];[-1,1].forEach(Dt=>{const Ft=Xt(.07,1.4,.44,At);Ft.position.set(fe*(I/2+.1),ze,T+Dt*.42),S.add(Ft)})}if(z===4){const At=Xt(.4,.42,.66,14078922);At.position.set(fe*(I/2+.26),ze-.58,T),S.add(At);const Dt=Xt(.03,.34,.58,9407620);Dt.position.set(fe*(I/2+.47),ze-.58,T),S.add(Dt)}}}const ge=new A(new vt(.07,.07,nt,6),be(9274488));ge.position.set(fe*(I/2+.1),nt/2,rt/2-.3),S.add(ge);const Se=Xt(.02,2.2+nt%1.7,1.5,7034176,{transparent:!0,opacity:.1});Se.position.set(fe*(I/2+.02),1.2,-rt/2+1.6),S.add(Se)}),Nt){const fe=wt*.8,ge=Math.min(1,Wt/fe);for(let Se=0;Se<ne;Se++){const pe=Se===0?Nt:Nt.clone();pe.needsUpdate=!0,pe.wrapS=pe.wrapT=un;const ze=Se%2===1;pe.repeat.set(ze?-ge:ge,1),pe.offset.set(ze?(1+ge)/2:(1-ge)/2,0);const cn=new A(new Le(Wt,wt),new De({map:pe,toneMapped:!1}));cn.position.set(0,Tt+wt*(Se+.5),rt/2+.012+Se*.002),S.add(cn)}}if(!Nt&&nt>Tt+1.4){const fe=Math.max(2,Math.round(I/2.2));for(let ge=Tt+1.5;ge+1.2<nt;ge+=3)for(let Se=0;Se<fe;Se++){const pe=-I/2+I/(fe+1)*(Se+1),ze=(Math.round(ge)+Se)%3===1?"shutters":"plain",cn=Wd(ze),T=new me({map:cn,roughness:.55,metalness:.05}),z=new A(new ut(1.15,1.55,.1),T);z.position.set(pe,ge,rt/2+.05),S.add(z);const G=Xt(1.35,.12,.3,15258798);G.position.set(pe,ge-.84,rt/2+.09),S.add(G)}}if(yt){yt.wrapS=yt.wrapT=un;const fe=Ov-Kd;yt.repeat.set(1,fe),yt.offset.set(0,Kd);const ge=1.5/fe,Se=Wt/ge,pe=new A(new Le(Wt,Se),new me({map:yt,color:Nv[Z.id]||16777215,roughness:1,metalness:0}));pe.position.set(0,nt-.1+Se/2,rt/2+.02),S.add(pe)}const en=Xt(I-.24,.25,rt-.24,9137997);en.position.y=nt+.45,S.add(en);const We=Xt(Wt+1.2,.3,1.6,14469540);We.position.set(0,.15,rt/2+.7),S.add(We);const an=Xt(Wt+1.2,.06,1.65,9270096);an.position.set(0,.03,rt/2+.7),S.add(an)}else{const B=tc().clone();B.needsUpdate=!0,B.wrapS=B.wrapT=He,B.repeat.set(Math.max(1,I/9),Math.max(1,nt/9));const J=new me({color:tt.color,map:B,roughness:.95}),at=new A(new ut(I,nt,rt),J);at.position.y=nt/2,at.castShadow=!0,at.receiveShadow=!0,S.add(at);const Pt=Xt(I+.6,.5,rt+.6,15984328);Pt.position.y=nt+.2,S.add(Pt);const Jt=[...Z.id].reduce((jt,ie)=>jt+ie.charCodeAt(0),7);Av(S,{w:I,h:nt,d:rt,kind:tt.kind,seed:Jt,mat:be})}o($,Q,I,rt)}if(nt===0&&Z.facade){const B=gs,J=5,at=gs*Ro,Pt=Ir("/emy-world-3d/"+Z.facade);Pt.wrapS=Pt.wrapT=un,Pt.repeat.set(.94,1-ko-vs),Pt.offset.set(.03,vs);const Jt=Q>0?Math.PI:0,jt=new Yt;jt.position.set($,.12,Q-Math.sign(Q)*(rt/2+3.2)),jt.rotation.y=Jt,i.add(jt);const ie=tc().clone();ie.needsUpdate=!0,ie.wrapS=ie.wrapT=He,ie.repeat.set(Math.max(1,J/9),Math.max(1,B/9));const ue=new me({color:15786178,map:ie,roughness:.95}),Ge=be(10125148),$e=new A(new ut(at,B,J),[ue,ue,Ge,ue,ue,ue]);$e.position.y=B/2,$e.castShadow=!0,$e.receiveShadow=!0,jt.add($e);const bn=new A(new Le(at*1.16,B*1.16),new De({map:Pt,toneMapped:!1}));bn.position.set(0,B/2,J/2+.01),jt.add(bn),[-1,1].forEach(Se=>{for(let pe=.7;pe<B-.3;pe+=1.3){const ze=Xt(.26,1.05,.28,14271131);ze.position.set(Se*(at/2-.04),pe,J/2-.14),jt.add(ze)}});const Je=Xt(at+.1,.16,J+.1,14271648);Je.position.y=B+.08,jt.add(Je);const Fn=Xt(at+.06,.18,J+.06,9137997);Fn.position.y=B+.25,jt.add(Fn);const Te=Xt(at+.5,.16,1,14469540);Te.position.set(0,.08,J/2+.5),jt.add(Te);const en=1.15,We=2.15,an=14205856,fe=Xt(en,We,.26,2365970);fe.position.set(0,We/2,J/2+.02),jt.add(fe),[-1,1].forEach(Se=>{const pe=Xt(.14,We+.12,.34,an);pe.position.set(Se*(en/2+.07),(We+.12)/2,J/2+.05),jt.add(pe)});const ge=Xt(en+.42,.2,.38,an);ge.position.set(0,We+.22,J/2+.05),jt.add(ge),o(jt.position.x,jt.position.z,at,J)}if(!bt){const B=Math.min(I*.2,2.6),J=Jd(Z.name,B,B*.26);J.position.set(0,nt>0?Math.min(nt*.62,nt-1.6):2.2,rt/2+.22),S.add(J);const at=Xt(B+.3,B*.26+.3,.12,Hn.ink);at.position.set(0,J.position.y,rt/2+.06),S.add(at),nt===0&&[-1,1].forEach(Pt=>{const Jt=Xt(.1,J.position.y,.1,9071172);Jt.position.set(Pt*(B/2-.08),J.position.y/2,rt/2+.2),S.add(Jt)})}if(!bt||tt.kind==="villa")switch(tt.kind){case"cinema":{const B=Xt(I*.8,2.2,1.2,Hn.ink);B.position.set(0,3.4,rt/2+.7),S.add(B);const J=Jd(Z.name,Math.min(I*.34,4.4),1.1,{bg:"#2B1B3A",fg:"#E2B25F",border:"#E2B25F"});J.position.set(0,3.4,rt/2+1.32),S.add(J);for(let Pt=0;Pt<4;Pt++){const Jt=Xt(I*.16,.12,1.6,Pt%2?Hn.cream:Hn.rose);Jt.position.set(-I*.28+Pt*I*.19,2.1,rt/2+1),S.add(Jt)}const at=Xt(3.4,2.4,.2,3811908);at.position.set(0,1.2,rt/2+.08),S.add(at);break}case"museum":{for(let B=0;B<4;B++){const J=Xt(I*.9-B*1.6,.3,1.4,15786950);J.position.set(0,.15+B*.3,rt/2+1.6-B*1.2),S.add(J)}for(let B=0;B<6;B++){const J=new A(new vt(.45,.5,nt*.8,10),be(15918794));J.position.set(-I*.36+B*(I*.72)/5,nt*.4,rt/2+.9),S.add(J)}break}case"pyramids":{[[15,22],[11,16],[7,11]].forEach(([J,at],Pt)=>{const Jt=new A(new qn(J,at,4),be(14469020));Jt.rotation.y=Math.PI/4,Jt.position.set(-12+Pt*13,at/2,-4+Pt*3),S.add(Jt)});break}case"mosque":{const B=new A(new ae(4.4,16,10,0,Math.PI*2,0,Math.PI/2),be(15326400));B.position.set(0,nt,0),S.add(B);const J=new A(new qn(.25,1.6,8),be(Hn.gold));J.position.set(0,nt+4.7,0),S.add(J),[-1,1].forEach(at=>{const Pt=new A(new vt(.55,.75,16,8),be(15524036));Pt.position.set(at*(I/2+1.2),8,rt/2-1),S.add(Pt);const Jt=new A(new qn(.8,1.8,8),be(Hn.gold));Jt.position.set(at*(I/2+1.2),16.8,rt/2-1),S.add(Jt)});break}case"arches":{for(let B=0;B<5;B++){const J=Xt(1,nt*.7,1,15918794);J.position.set(-I*.36+B*(I*.72)/4,nt*.35,rt/2+1),S.add(J)}break}case"cairoTower":{const B=new A(new vt(2.2,3.2,40,12),be(15129021));B.position.y=20,S.add(B);const J=new A(new vt(4.4,3.4,3.2,12),be(15787208));J.position.y=33,S.add(J);const at=new A(new vt(.6,1.2,8,8),be(Hn.gold));at.position.y=39,S.add(at);break}case"warehouse":{for(let B=0;B<3;B++){const J=new A(new vt(.55,.55,1.2,10),be([14048384,7317718,16767370][B]));J.position.set(-3+B*2.2,.6,rt/2+2.2),S.add(J)}break}case"villa":{const B=tt.setback||0,J=rt/2+B,at=14207400,Pt=15260864,Jt=1.15,jt=Xt(I-.8,.12,B-.6,at);jt.position.set(0,.06,rt/2+B/2),S.add(jt);const ie=Xt(3.2,.14,B-.4,Pt);ie.position.set(0,.08,rt/2+B/2),S.add(ie);const ue=2.4,Ge=(I-2*ue)/2;[-1,1].forEach(Te=>{const en=Xt(Ge,Jt,.45,Pt);en.position.set(Te*(ue+Ge/2),Jt/2,J-.3),S.add(en);const We=Xt(Ge+.16,.14,.62,14470575);We.position.set(Te*(ue+Ge/2),Jt+.07,J-.3),S.add(We);const an=Ct(Te*(ue+Ge/2),J-.3);o(an.x,an.z,Ge,.5);const fe=Xt(.9,2.7,.9,Pt);fe.position.set(Te*ue,1.35,J-.3),S.add(fe);const ge=Xt(1.1,.16,1.1,14470575);ge.position.set(Te*ue,2.76,J-.3),S.add(ge);const Se=new A(new ae(.22,10,8),be(15128762));Se.position.set(Te*ue,3,J-.3),S.add(Se);const pe=Ct(Te*ue,J-.3);o(pe.x,pe.z,1,1);const ze=new Yt;ze.position.set(Te*ue,0,J-.35),ze.rotation.y=Te*1.15;for(let G=0;G<5;G++){const q=Xt(.05,2.1,.05,2828848);q.position.set(Te*(.25+G*.32),1.1,0),ze.add(q)}[.25,2.05].forEach(G=>{const q=Xt(1.7,.06,.05,2828848);q.position.set(Te*1.05,G,0),ze.add(q)}),S.add(ze);const cn=Xt(.45,1.7,B,Pt);cn.position.set(Te*(I/2-.25),.85,rt/2+B/2),S.add(cn);const T=Xt(.6,.14,B,14470575);T.position.set(Te*(I/2-.25),1.75,rt/2+B/2),S.add(T);const z=Ct(Te*(I/2-.25),rt/2+B/2);o(z.x,z.z,.55,B)});const $e=new Yt;$e.position.set(6.6,0,rt/2+B*.55);const bn=Xt(6.2,.1,4,6271186,{roughness:.15,metalness:.15});bn.position.y=.05,$e.add(bn),[[0,2.2,6.6,.4],[0,-2.2,6.6,.4],[3.3,0,.4,4.4],[-3.3,0,.4,4.4]].forEach(([Te,en,We,an])=>{const fe=Xt(We,.34,an,14997434);fe.position.set(Te,.17,en),$e.add(fe)}),S.add($e);const Je=Ct(6.6,rt/2+B*.55);o(Je.x,Je.z,6.8,4.6),[[-6.6,.45],[6.4,.85],[-7.6,.85]].forEach(([Te,en])=>{const We=Ct(Te,rt/2+B*en);ft(We.x,We.z,5)});const Fn=new A(new ae(.18,10,8),be(16769968,{emissive:16757575,emissiveIntensity:1.2}));Fn.position.set(2.6,2.9,rt/2+.3),S.add(Fn);break}case"cafe":{const B=Xt(I*.9,.2,2.4,Hn.rose);B.position.set(0,3.2,rt/2+1.1),S.add(B);for(let J=0;J<3;J++){const at=new A(new vt(.55,.55,.1,12),be(16182488));at.position.set(-3.2+J*3.2,.85,rt/2+2.6),S.add(at);const Pt=new A(new vt(.08,.08,.85,6),be(7034176));Pt.position.set(-3.2+J*3.2,.42,rt/2+2.6),S.add(Pt)}break}case"fair":break;case"nile":break;case"stage":break;case"zoo":{const B=be(13482904);[[0,-9,24,.4],[0,9,24,.4],[-12,0,.4,18],[12,0,.4,18]].forEach(([J,at,Pt,Jt])=>{const jt=new A(new ut(Pt||.4,1.2,Jt||.4),B);jt.position.set(J,.6,at),S.add(jt)});break}case"gas":{const B=Xt(12,.5,8,15918794);B.position.set(0,4.6,0),S.add(B),[-3,3].forEach(J=>{const at=Xt(.9,1.8,.6,14048384);at.position.set(J,.9,0),S.add(at)});break}case"garden":{const B=new A(new ri(2.6,.25,6,16,Math.PI),be(Hn.rose));B.position.set(0,2.6,0),S.add(B);for(let J=0;J<4;J++){const at=Xt(.8,.1,.8,16182488);at.position.set(-6+J*4,.55,5),S.add(at)}break}case"hall":{const B=new A(new vt(6,6,I*.9,16,1,!0,0,Math.PI),be(15260864,{side:hn}));B.rotation.z=Math.PI/2,B.position.set(0,nt*.8,0),S.add(B);break}}const Mt=Ct(0,rt/2+2.5),j={x:Mt.x,z:Mt.z};n.set(Z.id,{place:Z,center:{x:$,z:Q},entrance:j,group:S})}const P=x-p+26+54*2,R=(p+x)/2,C=Gd().clone();C.needsUpdate=!0,C.wrapS=C.wrapT=He,C.repeat.set(P/4,a*2/4);const N=new A(new ut(P,.12,a*2),new me({color:10129539,map:C,roughness:1}));N.position.set(R,0,0),N.receiveShadow=!0,i.add(N),e.push({minX:R-P/2,maxX:R+P/2,minZ:-a,maxZ:a,h:.06});const K=1.15;[-1,1].forEach(Z=>{const tt=[];for(let Q=R-P/2;Q<R+P/2;Q+=K+.06){const ht=new ut(K,.2,.36);ht.translate(Q+K/2,.1,Z*(a+.18)),tt.push(ht)}const E=$c(tt,!1),$=new A(E,be(13616038));$.receiveShadow=!0,$.castShadow=!0,i.add($)});const _=new Map;function w(Z,tt,E,$){const Q=Z.uuid+"|"+tt+"|"+E+"|"+$;let ht=_.get(Q);return ht||(ht=Z.clone(),ht.needsUpdate=!0,ht.wrapS=He,ht.wrapT=un,ht.repeat.set(tt,E),ht.offset.set(0,$),_.set(Q,ht)),ht}const D=new Map;function U(Z,tt){let E=D.get(Z);E||(E={done:!1,subs:[],tex:null},D.set(Z,E),Ir(Z,$=>{E.tex=$,E.done=!0,E.subs.forEach(Q=>Q($)),E.subs.length=0})),E.done?tt(E.tex):E.subs.push(tt)}const O=es.filter(Z=>Z.facade&&$d[Z.id]);[1,-1].forEach(Z=>{let tt=Z>0?x+l:p-l;for(let E=0;E<15;E++){const $=8+E*7%6,Q=8+E*5%9+E%4*2,ht=10+E*3%5;[-1,1].forEach(_t=>{const Vt=tt+Z*$/2,Ct=_t*(a+c+ht/2+E%3*1.4),S=new Yt;S.position.set(Vt,.12,Ct),S.rotation.y=_t>0?Math.PI:0,i.add(S);const M=O[(E*5+(_t>0?3:0)+(Z>0?7:0))%O.length],W="/emy-world-3d/"+M.facade,it="/emy-world-3d/art/storeys/g_"+M.id+".webp",dt=[16777215,16182492,15391942,16643302,15720909,15918290],st=dt[(E+(_t>0?2:0)+(Z>0?4:0))%dt.length],rt=Math.min(gs,Math.max(2.6,Q-2.2)),xt=qd*Yd,wt=Math.max(1,Math.min(3,Math.round((Q-rt)/xt))),ne=wt*xt,nt=rt+ne,bt=rt*Ro,Nt=be(10125148),Gt=[{i:0,w:ht},{i:1,w:ht},{i:4,w:$},{i:5,w:$}],yt=[Nt,Nt,Nt,Nt,Nt,Nt],oe=[Nt,Nt,Nt,Nt,Nt,Nt];Gt.forEach(I=>{yt[I.i]=new De({color:st,toneMapped:!1}),oe[I.i]=new De({color:st,toneMapped:!1})});const Tt=new A(new ut($,rt,ht),yt);if(Tt.position.y=rt/2,S.add(Tt),ne>.4){const I=new A(new ut($,ne,ht),oe);I.position.y=rt+ne/2,S.add(I)}U(W,I=>{Gt.forEach(Mt=>{const j=yt[Mt.i];j.map=w(I,Math.max(1,Math.round(Mt.w/bt)),1-ko-vs,vs),j.needsUpdate=!0})}),U(it,I=>{Gt.forEach(Mt=>{const j=oe[Mt.i];j.map=w(I,Math.max(1,Math.round(Mt.w/(xt*.8))),wt,0),j.needsUpdate=!0})});const Wt=Xt($+.4,.42,ht+.4,11047290);Wt.position.set(Vt,nt+.21,Ct),i.add(Wt),o(Vt,Ct,$,ht)}),tt+=Z*($+l)}});const k=9071172,F=7032625;function X(Z,tt,E=.62,$=0){const Q=new Yt,ht=Xt(E,E,E,k);ht.position.y=E/2,Q.add(ht),[-1,1].forEach(Vt=>{const Ct=Xt(E*.08,E*.9,E*1.02,F);Ct.position.set(Vt*E*.32,E/2,0),Q.add(Ct)});const _t=Xt(E*1.02,E*.08,E*1.02,F);return _t.position.y=E*.96,Q.add(_t),Q.position.set(Z,.12,tt),Q.rotation.y=$,i.add(Q),o(Z,tt,E,E),Q}function V(Z,tt,E){const $=new Yt,Q=Xt(1.7,.09,.46,k);Q.position.y=.45,$.add(Q);const ht=Xt(1.7,.42,.08,k);return ht.position.set(0,.72,-.19),$.add(ht),[-.72,.72].forEach(_t=>{const Vt=Xt(.1,.45,.42,F);Vt.position.set(_t,.22,0),$.add(Vt)}),$.position.set(Z,.12,tt),$.rotation.y=E,i.add($),o(Z,tt,1.7,.6),$}function ct(Z,tt,E){const $=new Yt,Q=Xt(2,.16,1.1,k);Q.position.y=.78,$.add(Q),[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([_t,Vt])=>{const Ct=Xt(.08,.34,.08,F);Ct.position.set(_t*.92,.98,Vt*.48),$.add(Ct)}),[-.72,.72].forEach(_t=>{const Vt=new A(new vt(.42,.42,.1,14),be(4863268));Vt.rotation.z=Math.PI/2,Vt.position.set(_t,.42,.6),$.add(Vt)});const ht=Xt(.08,.08,1.5,F);return ht.position.set(0,.62,-1.2),ht.rotation.x=-.16,$.add(ht),[[-.4,0],[.15,.1],[.6,-.05]].forEach(([_t,Vt],Ct)=>{const S=new A(new ae(.24,10,8),be(Ct%2?13215864:14205850));S.scale.set(1,.8,.9),S.position.set(_t,.98,Vt),$.add(S)}),$.position.set(Z,.12,tt),$.rotation.y=E,i.add($),o(Z,tt,2,1.2),$}function ft(Z,tt,E=4.4){const $=new Yt,Q=new A(new vt(.13,.2,E*.55,8),be(8018490));Q.position.y=E*.28,$.add(Q);const ht=be(6061890,{roughness:1});return[[0,.8,0,.78],[-.45,.72,.2,.58],[.45,.74,-.15,.62],[.1,.92,.1,.5]].forEach(([_t,Vt,Ct,S])=>{const M=new A(new ae(1*S,10,8),ht);M.position.set(_t,E*Vt,Ct),M.scale.set(1.1,.9,1.1),$.add(M)}),$.position.set(Z,.12,tt),i.add($),o(Z,tt,.5,.5),$}const gt=(Z,tt,E=2.4)=>{let $=Z;for(let Q=0;Q<12;Q++){const ht=m.find(_t=>_t.side===tt&&Math.abs(_t.x-$)<(_t.gap||E));if(!ht)break;$=ht.x+(ht.gap||E)}return $},Ot=14,Zt=Math.ceil((R-P/2+6)/Ot)*Ot;for(let Z=Zt;Z<R+P/2-6;Z+=Ot)[-1,1].forEach(tt=>{const E=Vv(),$=tt*(a+.75);E.position.set(gt(Z+(tt>0?0:Ot/2),tt),.12,$),i.add(E),o(E.position.x,$,.5,.5)});for(let Z=Zt-5;Z<R+P/2-8;Z+=27)[-1,1].forEach(tt=>{const E=kv(5.2),$=tt*(a+.9);E.position.set(gt(Z+(tt>0?9:0),tt),.12,$),i.add(E),o(E.position.x,$,.6,.6)});const et=a+1,pt=[["crate",-34,1,.2],["cart",-27,-1,0],["bench",-21,-1,0],["tree",-19.6,1,4.6],["crate",-9,1,.6],["tree",3,-1,4.2],["bench",9,1,0],["crate",15,-1,.1],["cart",22,1,0],["tree",30,-1,4.8],["bench",37,-1,0],["crate",44,1,.4]];for(const[Z,tt,E,$]of pt){const Q=E*et,ht=gt(tt,E);Z==="crate"?X(ht,Q,.6,$):Z==="bench"?V(ht,Q,E>0?Math.PI:0):Z==="cart"?ct(ht,Q,E>0?Math.PI:0):ft(ht,Q,$)}const Et=(Z,tt)=>{let E=0;for(const $ of e)Z>$.minX&&Z<$.maxX&&tt>$.minZ&&tt<$.maxZ&&(E=Math.max(E,$.h));return E};i.updateMatrixWorld(!0);const St=new Map;i.traverse(Z=>{if(!Z.isMesh||!Z.geometry||Z.userData.dynamic)return;const tt=Z.material;if(!tt||Array.isArray(tt)||tt.transparent||tt.uniforms||tt.map||!Z.geometry.getAttribute("uv")||!Z.geometry.getAttribute("normal"))return;St.has(tt.uuid)||St.set(tt.uuid,{mat:tt,geos:[],meshes:[]});const E=St.get(tt.uuid),$=Z.geometry.clone();$.applyMatrix4(Z.matrixWorld),E.geos.push($),E.meshes.push(Z)});let Ht=0,zt=0;St.forEach(({mat:Z,geos:tt,meshes:E})=>{if(tt.length<2){tt.forEach(ht=>ht.dispose());return}const $=$c(tt,!1);if(!$){tt.forEach(ht=>ht.dispose());return}tt.forEach(ht=>ht.dispose());const Q=new A($,Z);Q.castShadow=!0,Q.receiveShadow=!0,Q.name="merged-static",i.add(Q),E.forEach(ht=>{ht.parent&&ht.parent.remove(ht)}),Ht+=E.length,zt+=E.length-1}),i.userData.mergeReport={mergedMeshes:Ht,savedCalls:zt};const se=Z=>s.forEach(tt=>tt(Z));return Vo===0&&El(),{colliders:t,walkables:e,places:n,heightAt:Et,update:se,ready:zv}}const jd={skin:15779488,hair:7161134};function Si(i,t={}){return new me({color:i,roughness:.85,metalness:0,...t})}function Gv(i=1){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d");e.fillStyle="#ffffff",e.fillRect(0,0,128,128);let n=i*9301+49297;const s=()=>(n=(n*9301+49297)%233280)/233280;for(let o=0;o<22;o++){const a=s()*128,c=3+s()*8,l=.74+s()*.18,d=e.createLinearGradient(a-c,0,a+c,0);d.addColorStop(0,"rgba(255,255,255,0)"),d.addColorStop(.5,`rgba(${Math.round(255*l)},${Math.round(252*l)},${Math.round(248*l)},0.6)`),d.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=d,e.fillRect(a-c,0,c*2,128)}for(let o=0;o<2200;o++){const a=.04+s()*.07;e.fillStyle=s()>.5?`rgba(255,255,255,${a})`:`rgba(0,0,0,${a*.85})`,e.fillRect(s()*128,s()*128,1,1)}const r=new mn(t);return r.wrapS=r.wrapT=He,r.repeat.set(2.2,2.2),r.anisotropy=4,r}function wi(i,t,e,n,s){const r=new Yt;return r.name=t,r.position.set(e,n,s),i.add(r),r}function nc(i,t,e,n=0,s=0,r=0){const o=new A(t,e);return o.position.set(s,n,r),i.add(o),o}function jh(i={}){const{height:t=1,skin:e=jd.skin,hair:n=jd.hair,top:s=15312814,lower:r=15312814,shoe:o=8014386,bag:a=null,girl:c=!0,hairLength:l=.13}=i,d=new Yt,u=new Yt;u.name="body",d.add(u);const h=Si(e,{roughness:.72}),f=Si(n,{roughness:.9}),g=Gv(3),v=Si(s,{roughness:.92,map:g}),m=Si(r,{roughness:.92,map:g}),p=Si(o,{roughness:.6}),x=Si(new ee(s).multiplyScalar(.82).getHex(),{roughness:.9,map:g}),y=Si(new ee(r).multiplyScalar(.84).getHex(),{roughness:.9,map:g}),b=wi(u,"hips",0,.62,0),P=wi(b,"torso",0,0,0),R=new A(new vt(.08,.076,.12,16),v);R.position.y=.06,P.add(R);const C=new A(new vt(.104,.08,.19,16),v);C.position.y=.195,C.scale.set(1,1,.7),P.add(C);for(const E of[1,-1]){const $=new A(new ae(.03,12,10),v);$.position.set(.088*E,.262,0),$.scale.set(1.1,.75,.85),P.add($)}const N=new A(new vt(.04,.055,.045,14),v);N.position.y=.286,P.add(N);const K=new A(new ri(.041,.007,6,16),x);K.position.y=.306,K.rotation.x=Math.PI/2,P.add(K);const _=new A(new ut(.012,.1,.008),x);_.position.set(0,.225,.07),P.add(_);const w=new A(new vt(.085,.082,.026,16),x);if(w.position.y=.004,P.add(w),c){const E=new A(new vt(.082,.155,.26,18,1,!0),m);E.position.y=-.115,E.material.side=hn,b.add(E)}else{const E=new A(new vt(.086,.098,.17,14),m);E.position.y=-.06,b.add(E)}const D=wi(P,"neck",0,.3,0);nc(D,new vt(.026,.03,.055,10),h,.018);const U=wi(D,"head",0,.055,0),O=.075,k=O*.9;nc(U,new ae(O,22,18),h,k).scale.set(.9,1.06,.94);const X=Math.PI/2,V=1.5,ct=new A(new ae(O*1.045,22,14,0,Math.PI*2,0,Math.PI*.4),f);ct.position.y=k+.002,ct.scale.set(.94,1.06,.97),U.add(ct);const ft=new A(new ae(O*1.045,22,14,X+V/2,Math.PI*2-V,Math.PI*.3,Math.PI*.52),f);ft.position.y=k,ft.scale.set(.94,1.06,.97),U.add(ft);const gt=new A(new ae(O*1.05,18,10,X-.72,1.44,0,Math.PI*.34),f);gt.position.set(.004,k+.02,.002),gt.rotation.set(.16,.08,.05),U.add(gt);const Ot=new A(new ae(O*.94,16,12),f);Ot.position.set(0,k-.006,-.026),Ot.scale.set(.96,1.02,.82),U.add(Ot);const Zt=[{x:-.042,y:k+.008,rz:.62,ry:-.34,len:.05,r:.011},{x:-.018,y:k+.024,rz:.24,ry:-.14,len:.058,r:.012},{x:.008,y:k+.026,rz:-.1,ry:.1,len:.056,r:.012},{x:.034,y:k+.012,rz:-.52,ry:.32,len:.048,r:.011}];for(const E of Zt){const $=new A(new Nn(E.r,E.len,3,8),f);$.position.set(E.x,E.y+.006,O*.84),$.rotation.set(.16,E.ry,E.rz),$.scale.set(1,1,.8),U.add($)}for(const E of[1,-1]){const $=new A(new ae(.032,12,10),f);$.position.set(.062*E,k-.006,-.008),$.scale.set(.9,1.25,1.1),U.add($);const Q=new A(new ae(.016,8,6),h);Q.position.set(.07*E,k-.004,-.004),Q.scale.set(.5,1,.8),U.add(Q)}if(c){const E=new A(new vt(O*.99,O*1.06,l,18,1,!0,X+V/2,Math.PI*2-V),f);E.position.set(0,k-l/2+.004,-.004),E.material.side=hn,U.add(E);for(const $ of[1,-1]){const Q=new A(new Nn(.026,l*.9,4,9),f);Q.position.set(.066*$,k-l*.55,.02),Q.rotation.z=.05*$,U.add(Q)}}const et=Si(2365972,{roughness:.35});for(const E of[1,-1])nc(U,new ae(.0105,10,8),et,k+.01,.026*E,O*.9).scale.set(1,1.06,.55);function pt(E){const $=E==="L"?1:-1,Q=wi(P,`shoulder${E}`,.088*$,.258,0);Q.rotation.z=.09*$;const ht=new A(new Nn(.027,.12,3,9),v);ht.position.y=-.082,Q.add(ht);const _t=new A(new vt(.03,.029,.022,12),x);_t.position.y=-.158,Q.add(_t);const Vt=wi(Q,`elbow${E}`,0,-.165,0);Vt.rotation.x=.16;const Ct=new A(new Nn(.024,.1,3,9),h);Ct.position.y=-.072,Vt.add(Ct);const S=new Yt;S.name=`hand${E}`,S.position.y=-.14;const M=new A(new Nn(.0165,.026,3,8),h);M.position.y=-.012,M.scale.set(1.05,1,.62),S.add(M);for(let it=0;it<4;it++){const dt=new A(new Nn(.0055,.028,2,6),h);dt.position.set(-.0105+it*.0072,-.044,.001),dt.rotation.z=(it-1.5)*.06,dt.rotation.x=.1,S.add(dt)}const W=new A(new Nn(.0065,.022,2,6),h);return W.position.set(.017,-.022,.006),W.rotation.z=-.95,S.add(W),Vt.add(S),{shoulder:Q,elbow:Vt}}pt("L"),pt("R");function Et(E){const $=E==="L"?1:-1,Q=wi(b,`hip${E}`,.046*$,-.02,0),ht=new A(new Nn(.04,.2,3,9),c?h:m);if(ht.position.y=-.12,Q.add(ht),!c){const M=new A(new vt(.038,.036,.02,12),y);M.position.y=-.255,Q.add(M)}const _t=wi(Q,`knee${E}`,0,-.28,0),Vt=new A(new Nn(.032,.2,3,9),h);Vt.position.y=-.11,_t.add(Vt);const Ct=wi(_t,`ankle${E}`,0,-.28,0),S=new A(new ut(.07,.045,.125),p);return S.position.set(0,-.014,.028),Ct.add(S),{hip:Q,knee:_t,ankle:Ct}}if(Et("L"),Et("R"),a){const E=Si(a,{roughness:.7}),$=new A(new ut(.03,.34,.03),E);$.position.set(.02,.16,.06),$.rotation.z=-.55,P.add($);const Q=new A(new ut(.15,.13,.07),E);Q.position.set(.16,-.06,.02),Q.rotation.z=-.08,b.add(Q)}const St=new A(new Li(.34,18),new De({color:2825018,transparent:!0,opacity:.22,depthWrite:!1}));St.rotation.x=-Math.PI/2,St.position.y=.015,d.add(St),d.scale.setScalar(t);const Ht=new Mv(u),zt=Wv(),se={idle:Ht.clipAction(zt.idle),walk:Ht.clipAction(zt.walk),run:Ht.clipAction(zt.run)};se.idle.play();let Z="idle";function tt(E,$=.18){if(Z===E)return;const Q=se[E];if(!Q)return;const ht=se[Z];Q.reset(),Q.setEffectiveWeight(1),Q.play(),ht&&ht.crossFadeTo(Q,$,!1),Z=E}return{root:d,mixer:Ht,actions:se,play:tt,get current(){return Z},shadow:St}}function Ee(i,t,e,n){const s=[];return n.forEach(r=>s.push(r)),new Gr(`${i}.${t}`,e,s)}function Wv(){const i=[0,.25,.5,.75,1],t=[0,.125,.25,.375,.5,.625,.75,.875,1],e=x=>x.slice(4,8).concat(x.slice(0,5)),n=[.6,.44,.18,-.16,-.44,-.2,.08,.42,.6],s=e(n),r=[.1,.16,.12,.26,.52,.95,.72,.22,.1],o=e(r),a=[-.16,.02,.06,.2,.38,-.1,-.22,-.16,-.16],c=e(a),l=[-.34,-.2,-.02,.18,.34,.2,.02,-.18,-.34],d=e(l),u=[-.3,-.24,-.2,-.26,-.34,-.4,-.42,-.36,-.3],h=e(u),f=[.598,.614,.606,.594,.598,.614,.606,.594,.598],g=[.03,.012,0,-.012,-.03,-.012,0,.012,.03],v=new zr("walk",.95,[Ee("hipL","rotation[x]",t,n),Ee("hipR","rotation[x]",t,s),Ee("kneeL","rotation[x]",t,r),Ee("kneeR","rotation[x]",t,o),Ee("ankleL","rotation[x]",t,a),Ee("ankleR","rotation[x]",t,c),Ee("shoulderL","rotation[x]",t,l),Ee("shoulderR","rotation[x]",t,d),Ee("elbowL","rotation[x]",t,u),Ee("elbowR","rotation[x]",t,h),Ee("hips","position[y]",t,f),Ee("hips","rotation[z]",t,g),Ee("torso","rotation[y]",t,[.07,.035,0,-.035,-.07,-.035,0,.035,.07]),Ee("torso","rotation[x]",t,[.03,.03,.03,.03,.03,.03,.03,.03,.03]),Ee("head","rotation[y]",t,[-.04,-.02,0,.02,.04,.02,0,-.02,-.04])]),m=new zr("run",.62,[Ee("hipL","rotation[x]",i,[.85,0,-.85,0,.85]),Ee("hipR","rotation[x]",i,[-.85,0,.85,0,-.85]),Ee("kneeL","rotation[x]",i,[.2,.15,.7,1.5,.2]),Ee("kneeR","rotation[x]",i,[.7,1.5,.2,.15,.7]),Ee("shoulderL","rotation[x]",i,[-.8,0,.8,0,-.8]),Ee("shoulderR","rotation[x]",i,[.8,0,-.8,0,.8]),Ee("elbowL","rotation[x]",i,[-1.2,-1,-1.2,-1.4,-1.2]),Ee("elbowR","rotation[x]",i,[-1.2,-1.4,-1.2,-1,-1.2]),Ee("hips","position[y]",i,[.6,.65,.6,.65,.6]),Ee("torso","rotation[x]",i,[.16,.16,.16,.16,.16]),Ee("torso","rotation[z]",i,[.07,0,-.07,0,.07]),Ee("head","rotation[x]",i,[-.1,-.1,-.1,-.1,-.1])]),p=new zr("idle",3.6,[Ee("torso","rotation[x]",[0,1.8,3.6],[.02,.05,.02]),Ee("head","rotation[y]",[0,1.2,2.4,3.6],[.05,-.08,.06,.05]),Ee("shoulderL","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),Ee("shoulderR","rotation[x]",[0,1.8,3.6],[-.06,.02,-.06]),Ee("hips","position[y]",[0,1.8,3.6],[.6,.606,.6])]);return{walk:v,run:m,idle:p}}const Cn=18,Qe=17,sn=6;function Me(i,t={}){return new me({color:i,roughness:.9,metalness:.02,...t})}let Gi=null;function Xv(){if(Gi)return Gi;const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#9c8a70",t.fillRect(0,0,512,512);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*64,r=n*128+s-64,o=e*128,a=168+(e*5+n*11)%4*10;t.fillStyle=`rgb(${a},${a-16},${a-46})`,t.fillRect(r+3,o+3,122,122),t.fillStyle="rgba(120,100,74,0.35)",t.fillRect(r,o,128,3),t.fillRect(r,o,3,128)}return Gi=new mn(i),Gi.colorSpace=ve,Gi.wrapS=Gi.wrapT=He,Gi.repeat.set(3,3),Gi}function Co(i,t,e){const n=new Yt;n.position.set(i,0,t);const s=new A(new ut(1.1,1,1.1),Me(14998472));s.position.y=.5,n.add(s);const r=new A(new ut(1.2,.06,1.2),Me(13352870));r.position.y=1.03,n.add(r);const o=new A(new ut(1.04,1,1.04),new me({color:14675698,transparent:!0,opacity:.16,roughness:.1,metalness:.1,depthWrite:!1}));o.position.y=1.56,n.add(o);const a=new A(new ut(1.08,.05,1.08),Me(9075298));return a.position.y=2.07,n.add(a),e&&(e.position.y=1.12,n.add(e)),n}function qv(){const i=new Yt,t=new A(new vt(.14,.1,.34,12),Me(11822394));t.position.y=.17,i.add(t);const e=new A(new vt(.07,.12,.12,12),Me(11033138));return e.position.y=.38,i.add(e),i}function Yv(){const i=new Yt,t=new A(new vt(.11,.15,.36,8),Me(3095108));t.position.y=.18,i.add(t);const e=new A(new ae(.1,10,8),Me(3819088));return e.position.y=.42,i.add(e),i}function $v(){const i=new Yt,t=new A(new ae(.16,12,10),Me(3112298));return t.scale.set(1,.6,1.3),t.position.y=.12,i.add(t),i}function Kv(){const i=new Yt,t=new A(new vt(.2,.12,.14,14),Me(9071162));return t.position.y=.08,i.add(t),i}function Qd(i,t,e,n){const s=new Yt;s.position.set(i,0,t),s.rotation.y=n||0;const r=new A(new ut(.9,1.1,.9),Me(14208438));r.position.y=.55,s.add(r);const o=new A(new vt(.22,.3,1.1,10),Me(e));o.position.y=1.65,s.add(o);const a=new A(new ae(.2,12,10),Me(e));return a.position.y=2.32,s.add(a),s}function Zv(i){const t=new ul;t.background=new ee(2760984),t.fog=new $r(2760984,34,70);const e={minX:-Cn/2+.6,maxX:Cn/2-.6,minZ:-Qe/2+.6,maxZ:Qe/2-.6},n=new A(new ut(Cn,.2,Qe),new me({map:Xv(),roughness:.95}));n.position.y=-.1,t.add(n);const s=new A(new ut(Cn,.24,Qe),Me(7035464));s.position.y=sn,t.add(s);for(let F=-2;F<=2;F++){const X=new A(new ut(Cn,.34,.4),Me(6048828));X.position.set(0,sn-.2,F*3.4),t.add(X)}for(let F=-2;F<=2;F++){const X=new A(new ut(.4,.3,Qe),Me(6048828));X.position.set(F*3.6,sn-.22,0),t.add(X)}const r=Me(12364428),o=Me(9402974),a=(F,X,V,ct,ft,gt)=>{const Ot=new A(new ut(F,X,V),r);return Ot.position.set(ct,ft,gt),t.add(Ot),Ot};a(Cn,sn,.3,0,sn/2,-Qe/2),a(.3,sn,Qe,-Cn/2,sn/2,0),a(.3,sn,Qe,Cn/2,sn/2,0);const c=3;[[-10.5/2,0],[(Cn/2+c/2)/2,0]].forEach(([F])=>{a(Cn/2-c/2,sn,.3,F,sn/2,Qe/2)});const l=new A(new ut(c,sn-2.9,.3),r);l.position.set(0,sn-(sn-2.9)/2,Qe/2),t.add(l),[[-Cn/2+.2,0],[Cn/2-.2,0]].forEach(([F])=>{const X=new A(new ut(.12,.5,Qe),o);X.position.set(F,.25,0),t.add(X)});const d=new A(new ut(Cn,.5,.12),o);d.position.set(0,.25,-Qe/2+.2),t.add(d);const u=new A(new ut(Cn/2-c/2,.5,.12),o);u.position.set(-10.5/2,.25,Qe/2-.2),t.add(u);const h=u.clone();if(h.position.x=(Cn/2+c/2)/2,t.add(h),i.facade){const F=new ts().load("/emy-world-3d/"+i.facade);F.colorSpace=ve,F.wrapS=F.wrapT=un;const X=5.8,V=X/.8,ct=new A(new Le(X,V),new De({map:F,toneMapped:!1}));ct.position.set(0,V/2-.35,Qe/2+.2),ct.rotation.y=Math.PI,t.add(ct)}const f=3.4,g=f*(1200/960),v=.85+g/2;if(i.interior){const F=new ts().load("/emy-world-3d/"+i.interior);F.colorSpace=ve;const X=new A(new Le(f,g),new De({map:F,toneMapped:!1}));X.position.set(0,v,-Qe/2+.19),t.add(X);const V=Me(3811868,{roughness:.6});[[0,g/2+.09,f+.36,.18],[0,-g/2-.09,f+.36,.18]].forEach(([ft,gt,Ot,Zt])=>{const et=new A(new ut(Ot,Zt,.14),V);et.position.set(ft,v+gt,-Qe/2+.22),t.add(et)}),[[-f/2-.09,0],[f/2+.09,0]].forEach(([ft])=>{const gt=new A(new ut(.18,g+.36,.14),V);gt.position.set(ft,v,-Qe/2+.22),t.add(gt)});const ct=new A(new ut(.7,.34,.05),Me(2761504));ct.position.set(f/2+.9,1.9,-Qe/2+.18),t.add(ct)}t.add(Co(-6.4,-4.6,qv())),t.add(Co(-6.4,-1.2,Yv())),t.add(Co(6.4,-4.6,$v())),t.add(Co(6.4,-1.2,Kv())),t.add(Qd(-5.2,3.4,4871520,.5)),t.add(Qd(5.2,3.4,5917244,-.5));const m=new Yt;m.position.set(0,0,1.6);const p=new A(new ut(1.4,.35,3),Me(9073488));p.position.y=.18,m.add(p);const x=new A(new ut(1.15,.85,2.7),Me(12163683));x.position.y=.78,m.add(x);const y=new A(new ut(1.2,.16,2.78),Me(10256204));y.position.y=1.28,m.add(y);for(let F=0;F<3;F++){const X=new A(new ut(1.2,.09,.14),Me(14203e3));X.position.set(0,.95,-.9+F*.9),m.add(X)}t.add(m);const b=new Yt;b.position.set(0,0,-5.8);const P=new A(new vt(.55,.65,1.1,12),Me(14208438));P.position.y=.55,b.add(P);const R=new A(new ae(.42,16,12,0,Math.PI*2,0,Math.PI*.62),Me(14263610,{metalness:.7,roughness:.35,emissive:4862472,emissiveIntensity:.35}));R.position.y=1.55,R.rotation.x=Math.PI,R.scale.set(1,1.15,.8),b.add(R),t.add(b);const C=Me(3813416,{metalness:.5,roughness:.5}),N=Me(8003368);for(let F=0;F<5;F++){const X=new A(new vt(.05,.06,.95,8),C);X.position.set(-3.2+F*1.6,.47,-4.3),t.add(X);const V=new A(new ae(.08,8,6),Me(13214812,{metalness:.6,roughness:.4}));if(V.position.set(-3.2+F*1.6,.98,-4.3),t.add(V),F<4){const ct=new A(new vt(.03,.03,1.6,6),N);ct.rotation.z=Math.PI/2,ct.position.set(-3.2+F*1.6+.8,.86,-4.3),t.add(ct)}}[-1,1].forEach(F=>{const X=new Yt;X.position.set(F*7.4,0,5.6);const V=new A(new ut(.6,.14,2.4),Me(7031344));V.position.y=.46,X.add(V),[-.9,.9].forEach(ct=>{const ft=new A(new ut(.5,.44,.16),Me(4862752));ft.position.set(0,.22,ct),X.add(ft)}),t.add(X)});const K=new vl(16771532,6969930,1.15);t.add(K),[-5.2,0,5.2].forEach(F=>{const X=new ei(16769720,26,20,2);X.position.set(0,sn-.9,F),t.add(X);const V=new A(new vt(.42,.3,.16,12),Me(3813416));V.position.set(0,sn-.62,F),t.add(V);const ct=new A(new ae(.16,10,8),Me(16773328,{emissive:16767392,emissiveIntensity:1.8}));ct.position.set(0,sn-.78,F),t.add(ct)});const _=new Nd(16770752,40,12,.62,.7,1.6);_.position.set(0,sn-.7,-4.6),_.target.position.set(0,v,-Qe/2),t.add(_),t.add(_.target);const w=new Nd(16768160,34,10,.5,.75,1.6);w.position.set(0,sn-.8,-3.6),w.target.position.set(0,1.5,-5.8),t.add(w),t.add(w.target);const D=new Yt;D.position.set(0,0,-4);const U=new A(new ri(1,.07,8,26),Me(16767370,{emissive:16767370,emissiveIntensity:.5}));U.rotation.x=-Math.PI/2,U.position.y=.05,D.add(U),t.add(D);let O=0;const k=F=>{O+=F,U.scale.setScalar(1+Math.sin(O*3)*.04),R.rotation.y=Math.sin(O*.6)*.15};return{scene:t,bounds:e,camDist:8.5,hotspot:{x:0,z:-4,r:2.4},door:{x:0,z:Qe/2-1.2,r:1.6},update:k}}const Jv={cinema:"auditorium",gem:"gallery",pyramids:"gallery",mosque:"room",uni:"room",dorm:"room",ashrafco:"room",villa:"room",cafe:"room",park:"midway",mall:"room",nile:"terrace",party:"hall"};function re(i,t={}){return new me({color:i,roughness:.9,metalness:0,...t})}let Wi=null;function jv(){if(Wi)return Wi;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#8a7256",t.fillRect(0,0,256,256);for(let e=0;e<4;e++)for(let n=0;n<4;n++){const s=e%2*16,r=n*64+s-32,o=e*64,a=150+(e*7+n*13)%5*9;t.fillStyle=`rgb(${a+22},${a},${a-34})`,t.fillRect(r+2,o+2,60,60),t.fillStyle="rgba(255,240,210,0.10)",t.fillRect(r+2,o+2,60,6)}return Wi=new mn(i),Wi.colorSpace=ve,Wi.wrapS=Wi.wrapT=He,Wi.repeat.set(5,12),Wi}let Xi=null;function Qv(){if(Xi)return Xi;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#6b4a30",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=118+e*11%4*10;t.fillStyle=`rgb(${n+26},${n-6},${n-40})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(40,24,14,0.45)",t.fillRect(0,e*32,256,2),t.fillStyle="rgba(255,226,180,0.07)",t.fillRect(0,e*32+3,256,3)}return Xi=new mn(i),Xi.colorSpace=ve,Xi.wrapS=Xi.wrapT=He,Xi.repeat.set(4,14),Xi}let qi=null;function tx(){if(qi)return qi;const i=document.createElement("canvas");i.width=i.height=256;const t=i.getContext("2d");t.fillStyle="#3d241c",t.fillRect(0,0,256,256);for(let e=0;e<8;e++){const n=70+e*13%4*7;t.fillStyle=`rgb(${n+18},${n-8},${n-20})`,t.fillRect(0,e*32+1,256,30),t.fillStyle="rgba(24,10,8,0.5)",t.fillRect(0,e*32,256,2)}return qi=new mn(i),qi.colorSpace=ve,qi.wrapS=qi.wrapT=He,qi.repeat.set(4,14),qi}let Yi=null;function ex(){if(Yi)return Yi;const i=document.createElement("canvas");i.width=128,i.height=512;const t=i.getContext("2d");t.fillStyle="#7d1a22",t.fillRect(0,0,128,512),t.fillStyle="#b98a3a",t.fillRect(0,0,8,512),t.fillRect(120,0,8,512),t.fillStyle="#c9a45c",t.fillRect(14,0,3,512),t.fillRect(111,0,3,512);for(let e=0;e<512;e+=64)t.fillStyle="rgba(190,140,70,0.55)",t.beginPath(),t.moveTo(64,e+14),t.lineTo(94,e+32),t.lineTo(64,e+50),t.lineTo(34,e+32),t.closePath(),t.fill(),t.fillStyle="rgba(120,20,28,0.9)",t.beginPath(),t.moveTo(64,e+24),t.lineTo(80,e+32),t.lineTo(64,e+40),t.lineTo(48,e+32),t.closePath(),t.fill();return Yi=new mn(i),Yi.colorSpace=ve,Yi.wrapS=Yi.wrapT=He,Yi.repeat.set(1,6),Yi}function nx(i){if(i.id==="gem")return Zv(i);const t=new ul;t.background=new ee(2365478),t.fog=new $r(2365478,26,48);const e=Jv[i.id]||"room",n=e==="midway",s=e==="terrace",r=e==="hall",o=n||s||r,a=11,c=o?26:13,l=o?7:6.5,d={minX:-a/2+.5,maxX:a/2-.5,minZ:-c/2+.5,maxZ:c/2-.5},u=new A(new ut(a,.2,c),re(5521978)),h=new A(new ut(2.4,.04,c-1),re(6235185));h.position.y=.02,u.position.y=-.1,t.add(u),(!o||r)&&(r&&(h.material=new me({map:ex(),roughness:1})),t.add(h));const f=re(o?r?6965828:s?7297604:7033152:7033152);o||[[0,l/2,-c/2,a,l,.3],[-a/2,l/2,0,.3,l,c],[a/2,l/2,0,.3,l,c]].forEach(([U,O,k,F,X,V])=>{const ct=new A(new ut(F,X,V),f);ct.position.set(U,O,k),t.add(ct)});const g=3;[[-7/2,c/2],[(a/2+g/2)/2,c/2]].forEach(([D,U])=>{const O=new A(new ut(a/2-g/2,l,.3),f);O.position.set(D,l/2,U),t.add(O)});const v=new A(new ut(g,.8,.3),f);if(v.position.set(0,l-.4,c/2),t.add(v),i.facade){const D=new ts().load("/emy-world-3d/"+i.facade);D.colorSpace=ve,D.wrapS=D.wrapT=un;const U=5.8,O=U/.8,k=new A(new Le(U,O),new De({map:D,toneMapped:!1}));k.position.set(0,O/2-.35,c/2+.2),k.rotation.y=Math.PI,t.add(k)}const m=new A(new ut(a,.2,c),re(o?4140842:2365984));if(m.position.y=l,t.add(m),o){for(let D=0;D<5;D++){const U=new A(new ut(a,.22,.3),re(2760218));U.position.set(0,l-.16,-c/2+2.6+D*5.2),t.add(U)}[6,-2,-9].forEach(D=>{const U=new ei(16763274,7,14,2);U.position.set(0,l-.8,D),t.add(U)}),[-1,1].forEach(D=>{for(let U=0;U<9;U++){const O=new A(new ae(.07,6,5),re(16767392,{emissive:16757575,emissiveIntensity:1.6}));O.position.set(D*(a/2-1.9),l-.7,-c/2+2+U*2.8),t.add(O)}})}if(i.interior){const D=new ts().load("/emy-world-3d/"+i.interior);D.colorSpace=ve;const U=960/1200,O=a/l;r?(D.repeat.set(1,l/a*U),D.offset.set(0,.22)):s?(D.repeat.set(1,l/a*U),D.offset.set(0,.3)):n?(D.repeat.set(1,l/a*U),D.offset.set(0,.47)):O>U?(D.repeat.set(U/O,1),D.offset.set((1-U/O)/2,0)):(D.repeat.set(1,O/U),D.offset.set(0,(1-O/U)/2));const k=new A(new Le(a-.3,l-.2),new De({map:D,toneMapped:!1}));k.position.set(0,(l-.2)/2,-c/2+.19),t.add(k)}const p=new A(new Le(6,1.7),new De({map:Jh(i.name),toneMapped:!1}));if(p.position.set(0,l-.9,c/2-.16),p.rotation.y=Math.PI,e==="auditorium"){if(!i.interior){const ft=new A(new Le(11,5.4),new De({color:16773839}));ft.position.set(0,2.6,-c/2+.3),t.add(ft);const gt=new A(new ut(11.8,6.2,.3),re(1774112));gt.position.set(0,2.6,-c/2+.05),t.add(gt)}const D=re(6039090),U=re(6958138),O=re(2756632),k=5,F=4,X=new Set(["1-1-0","2-1-2","2-0-1","3-0-3","3-1-1"]),V=re(2831696),ct=re(9068357);for(let ft=0;ft<k;ft++)for(const gt of[-1,1])for(let Ot=0;Ot<F;Ot++){const Zt=gt*(1.7+Ot*.92),et=-4.9+ft*1.5,pt=.06+ft*.13,Et=new Yt;Et.position.set(Zt,pt,et),t.add(Et);const St=new A(new ut(.66,pt+.06,.7),O);St.position.y=-(pt+.06)/2+.02,Et.add(St);const Ht=new A(new ut(.64,.16,.6),D);Ht.position.set(0,.3,.02),Et.add(Ht);const zt=new A(new ut(.64,.62,.13),U);zt.position.set(0,.6,-.24),zt.rotation.x=-.14,Et.add(zt);const se=new A(new ut(.5,.16,.14),D);se.position.set(0,.92,-.28),se.rotation.x=-.14,Et.add(se);for(const Z of[-1,1]){const tt=new A(new ut(.09,.12,.58),O);tt.position.set(Z*.365,.44,0),Et.add(tt)}if(X.has(`${ft}-${gt>0?1:0}-${Ot}`)){const Z=new A(new Nn(.16,.22,3,10),V);Z.position.set(0,.62,-.06),Z.scale.set(1,1,.7),Et.add(Z);const tt=new A(new ae(.095,12,10),ct);tt.position.set(0,.94,-.08),Et.add(tt);const E=new A(new ae(.098,12,10,0,Math.PI*2,0,Math.PI*.6),re(2759700));E.position.set(0,.95,-.09),Et.add(E);for(const $ of[-1,1]){const Q=new A(new Nn(.075,.22,3,8),V);Q.position.set($*.1,.4,.2),Q.rotation.x=Math.PI*.42,Et.add(Q)}}}}else if(o){u.material=new me({map:r?tx():s?Qv():jv(),roughness:1});const D=re(8217159);[{z0:c/2,z1:6,x:a/2},{z0:6,z1:-4,x:a/2-1.2},{z0:-4,z1:-c/2,x:a/2-2.2}].forEach(k=>{[-1,1].forEach(F=>{const X=k.z0-k.z1,V=new A(new ut(.4,l,X),D);if(V.position.set(F*k.x,l/2,(k.z0+k.z1)/2),t.add(V),k.x>a/2-2.5){const ct=new A(new ut(.1,.5,X-.4),re(r?9187130:s?3108730:12077119));ct.position.set(F*(k.x-.24),2.9,(k.z0+k.z1)/2),t.add(ct)}})});const O=new A(new ut(a,l,.4),D);if(O.position.set(0,l/2,-c/2-.1),t.add(O),n){const k=new Yt;k.position.set(-3.1,0,7.5);const F=new A(new ut(2.6,2.5,2.2),re(15786696));F.position.y=1.25,k.add(F);for(let Ot=0;Ot<5;Ot++){const Zt=new A(new ut(.5,2.5,2.22),re(Ot%2?12077119:15786696));Zt.position.set(-1.04+Ot*.52,1.25,0),k.add(Zt)}const X=new A(new ut(2.8,.14,2.4),re(15258798));X.position.y=1.05,k.add(X);const V=new A(new ut(2.9,.12,1.1),re(12077119));V.position.set(0,2.7,1.5),V.rotation.x=-.22,k.add(V),t.add(k);const ct=new Yt;ct.position.set(3.2,0,5.5);const ft=new A(new ut(1.8,.1,.5),re(9071172));ft.position.y=.45,ct.add(ft);const gt=new A(new ut(1.8,.45,.1),re(9071172));gt.position.set(0,.75,-.2),ct.add(gt),[-.7,.7].forEach(Ot=>{const Zt=new A(new ut(.12,.45,.42),re(7032625));Zt.position.set(Ot,.22,0),ct.add(Zt)}),t.add(ct)}(s||r)&&([-2.6,2.6].forEach((k,F)=>{const X=new Yt;X.position.set(k,0,r?F?.4:3.8:F?4.6:8.4);const V=new A(new vt(.72,.72,.08,20),re(15127472));V.position.y=.74,X.add(V);const ct=new A(new vt(.07,.09,.74,8),re(4864556));ct.position.y=.37,X.add(ct);const ft=new A(new vt(.34,.34,.06,12),re(3812900));ft.position.y=.03,X.add(ft),[-1,1].forEach(gt=>{const Ot=new A(new ut(.5,.06,.5),re(9071172));Ot.position.set(gt*.95,.46,0),X.add(Ot);const Zt=new A(new ut(.06,.5,.5),re(9071172));Zt.position.set(gt*1.18,.72,0),X.add(Zt);const et=new A(new ut(.44,.44,.06),re(7032625));et.position.set(gt*.95,.22,0),X.add(et)}),t.add(X)}),[-1,1].forEach(k=>{const F=new A(new vt(.42,.32,.7,10),re(11037002));F.position.set(k*(a/2-1.6),.35,2.2),t.add(F);const X=new A(new ae(.55,10,8),re(4156218));X.position.set(k*(a/2-1.6),1.05,2.2),t.add(X)})),[8,1,-6].forEach(k=>{[-1,1].forEach(F=>{const X=new A(new vt(.07,.09,3.2,8),re(3813414));X.position.set(F*(a/2-.9),1.6,k),t.add(X);const V=new A(new ae(.16,10,8),re(16767392,{emissive:16757575,emissiveIntensity:1.4}));V.position.set(F*(a/2-.9),3.3,k),t.add(V);const ct=new ei(16760954,5,11,2);ct.position.set(F*(a/2-.9),3.2,k),t.add(ct)})})}else if(e==="gallery"){for(let D=0;D<4;D++){const U=new A(new ut(1.6,1.1,1.6),re(15128248));U.position.set(-3.9+D*2.6,.55,-4.6),t.add(U);const O=new A(new ut(1.2,1.2,1.2),re(10475240,{transparent:!0,opacity:.35,roughness:.1}));O.position.set(-3.9+D*2.6,1.8,-4.6),t.add(O);const k=new A(new oa(.32,0),re(16767370,{emissive:6967840}));k.position.set(-3.9+D*2.6,1.8,-4.6),t.add(k)}[-1,1].forEach(D=>{const U=new A(new vt(.5,.55,l,10),re(15128248));U.position.set(D*(a/2-.8),l/2,2),t.add(U)})}else{const D=new A(new vt(1.4,1.4,.15,16),re(15128248));D.position.set(0,.9,-4.5),t.add(D);const U=new A(new vt(.16,.16,.9,8),re(7034176));U.position.set(0,.45,-4.5),t.add(U);const O=new A(new ut(5,2.4,.5),re(9136970));O.position.set(-5,1.2,-c/2+.5),t.add(O);const k=new A(new Li(2.4,20),re(14048384));k.rotation.x=-Math.PI/2,k.position.set(0,.02,-2.5),t.add(k)}const x=new Yt;x.position.set(o?-2.7:0,0,o?-c/2+3.4:-c/2+1.7);const y=new A(new ri(o?.9:1.2,o?.07:.09,8,24),re(16767370,{emissive:16767370,emissiveIntensity:o?.5:1.2}));y.rotation.x=-Math.PI/2,y.position.y=.06,x.add(y);const b=new A(new Li(o?.55:.75,20),re(16767370,{emissive:16757575,emissiveIntensity:o?.35:.9}));b.rotation.x=-Math.PI/2,b.position.y=.03,x.add(b);const P=new ei(16763274,n?2.5:5,6,2);if(P.position.set(0,1.2,0),x.add(P),o){const D=new A(new vt(.02,.02,2.2,6),re(2761504));D.position.y=l-1.1,x.add(D);const U=new A(new qn(.5,.42,12,1,!0),re(9071162,{side:hn}));U.position.y=l-2.3,x.add(U);const O=new A(new ae(.15,10,8),re(16769968,{emissive:16760944,emissiveIntensity:1.6}));O.position.y=l-2.45,x.add(O)}t.add(x);const R=new vl(16770756,4864564,1.25);t.add(R);const C=new ei(16763274,15,o?22:20,2);if(C.position.set(0,l-.6,o?6:1),t.add(C),!o){const D=new ei(16765600,12,16,2);D.position.set(0,l-1.4,c/2-3.2),t.add(D)}const N=new ei(11059455,40,20,2);N.position.set(0,3,-c/2+1.4),t.add(N);const K=new ei(16752320,24,18,2);K.position.set(-5,2.6,-4),t.add(K);let _=0;const w=D=>{_+=D,b.scale.setScalar(1+Math.sin(_*2.2)*.08),y.scale.setScalar(1+Math.sin(_*3)*.04),P.intensity=11+Math.sin(_*2.2)*2.5};return{scene:t,bounds:d,hotspot:{x:x.position.x,z:x.position.z,r:2.6},door:{x:0,z:c/2-1.2,r:1.6},update:w}}const Ho=[{id:"lantern",name:"فانوس رمضان",color:4160511,kind:"lantern",street:{near:"mosque",side:1}},{id:"tea",name:"كوباية شاي",color:16726866,kind:"tea",street:{near:"cafe",side:-1}},{id:"fez",name:"طربوش",color:14229562,kind:"fez",street:{near:"cinema",side:1}},{id:"rug",name:"سجادة ملفوفة",color:9060336,kind:"rug",street:{near:"mall",side:-1}},{id:"ball",name:"كورة قدم",color:16053492,kind:"ball",street:{near:"uni",side:1}},{id:"cat",name:"تمثال قط",color:2279608,kind:"cat",place:"gem",depth:.55,side:1},{id:"scroll",name:"بردية",color:2080618,kind:"scroll",place:"pyramids",depth:.5,side:-1},{id:"clock",name:"ساعة منبّه",color:10149935,kind:"clock",place:"dorm",depth:.6,side:1},{id:"fan",name:"مروحة ورقية",color:16732058,kind:"fan",place:"park",depth:.55,side:-1},{id:"float",name:"كرة زجاج عائمة",color:3135208,kind:"float",place:"nile",depth:.5,side:1},{id:"drum",name:"طبل",color:13709270,kind:"drum",place:"party",depth:.45,side:-1},{id:"reel",name:"بكرة فيلم",color:14213098,kind:"reel",place:"cinema",depth:.62,side:1}],Wr=Ho.length;let Po=null;function th(){if(Po)return Po;const i=document.createElement("canvas");i.width=i.height=64;const t=i.getContext("2d"),e=t.createRadialGradient(32,32,0,32,32,32);return e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.32,"rgba(255,255,255,0.5)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(0,0,64,64),Po=new mn(i),Po}function Ei(i,t={}){return new me({color:i,emissive:i,emissiveIntensity:.42,roughness:.42,metalness:.08,flatShading:!0,...t})}function ix(i,t){const e=new Yt,n=Ei(t),s=Ei(new ee(t).multiplyScalar(.62).getHex());if(i==="lantern"){const r=Ei(1781611),o=Ei(t,{transparent:!0,opacity:.62,depthWrite:!1}),a=new A(new vt(.12,.14,.3,8),o);a.position.y=.2,e.add(a);const c=new A(new ae(.055,8,6),Ei(16771496));c.position.y=.2,c.material.emissiveIntensity=1.6,e.add(c);for(let f=0;f<8;f++){const g=f/8*Math.PI*2,v=new A(new ut(.014,.3,.014),r);v.position.set(Math.sin(g)*.128,.2,Math.cos(g)*.128),e.add(v)}const l=new A(new qn(.15,.1,8),r);l.position.y=.4,e.add(l);const d=new A(new ae(.03,8,6),r);d.position.y=.47,e.add(d);const u=new A(new vt(.16,.17,.04,8),r);u.position.y=.03,e.add(u);const h=new A(new ri(.05,.012,6,12),r);h.position.y=.53,e.add(h)}else if(i==="tea"){const r=new A(new vt(.085,.058,.16,14),n);r.position.y=.1,e.add(r);const o=new A(new vt(.078,.078,.06,14),Ei(8004624));o.position.y=.12,e.add(o);const a=new A(new vt(.15,.15,.014,16),s);a.position.y=.007,e.add(a)}else if(i==="fez"){const r=new A(new vt(.125,.15,.17,14),n);r.position.y=.085,e.add(r);const o=new A(new vt(.125,.125,.012,14),s);o.position.y=.175,e.add(o);const a=new A(new vt(.006,.006,.07,5),s);a.position.set(.02,.215,0),e.add(a);const c=new A(new ae(.03,8,6),s);c.position.set(.02,.255,0),e.add(c)}else if(i==="rug"){const r=new A(new vt(.11,.11,.5,14),n);r.rotation.z=Math.PI/2,r.position.y=.11,e.add(r),[-.25,.25].forEach(o=>{const a=new A(new vt(.115,.115,.02,14),s);a.rotation.z=Math.PI/2,a.position.set(o,.11,0),e.add(a)})}else if(i==="ball"){const r=new A(new ae(.19,18,14),n);r.position.y=.19,e.add(r);const o=Ei(2367272);[[0,1,0],[.9,.35,.3],[-.8,.3,-.5],[.2,-.9,.35],[-.3,.2,.95]].forEach(([c,l,d])=>{const u=new A(new oa(.072,0),o),h=new L(c,l,d).normalize().multiplyScalar(.175);u.position.set(h.x,.19+h.y,h.z),e.add(u)})}else if(i==="cat"){const r=new A(new Nn(.085,.14,4,10),n);r.position.y=.2,e.add(r);const o=new A(new ae(.078,12,10),n);o.position.y=.36,e.add(o),[-1,1].forEach(l=>{const d=new A(new qn(.032,.07,4),s);d.position.set(l*.045,.425,0),e.add(d)});const a=new A(new ri(.07,.014,5,10,Math.PI*1.1),s);a.position.set(0,.13,-.07),a.rotation.set(Math.PI/2,0,.6),e.add(a);const c=new A(new ut(.2,.05,.14),s);c.position.y=.025,e.add(c)}else if(i==="scroll"){const r=new A(new vt(.05,.05,.4,14),n);r.rotation.z=Math.PI/2,r.position.y=.16,e.add(r),[-.2,.2].forEach(o=>{const a=new A(new vt(.062,.062,.03,14),s);a.rotation.z=Math.PI/2,a.position.set(o,.16,0),e.add(a)})}else if(i==="clock"){const r=new A(new vt(.13,.13,.09,18),n);r.rotation.x=Math.PI/2,r.position.y=.18,e.add(r);const o=new A(new Li(.105,20),Ei(16250086));o.position.set(0,.18,.048),e.add(o),[-1,1].forEach(a=>{const c=new A(new ae(.042,10,8),s);c.position.set(a*.06,.3,0),e.add(c);const l=new A(new vt(.012,.012,.05,6),s);l.position.set(a*.06,.03,.02),e.add(l)})}else if(i==="fan"){const r=new A(new vt(.28,.28,.012,16,1,!1,-.5,1),n);r.rotation.x=Math.PI/2,r.position.y=.24,e.add(r);for(let o=0;o<5;o++){const a=new A(new ut(.008,.27,.008),s),c=-.5+o/4*1;a.position.set(Math.sin(c)*.13,.11+Math.cos(c)*.13,0),a.rotation.z=-c,e.add(a)}}else if(i==="float"){const r=new A(new ae(.17,18,14),n);r.position.y=.19,e.add(r);const o=new A(new ri(.17,.013,6,18),s);o.position.y=.19,o.rotation.x=Math.PI/2,e.add(o)}else if(i==="drum"){const r=new A(new vt(.16,.16,.2,16),n);r.position.y=.16,e.add(r);const o=new A(new vt(.155,.155,.012,16),Ei(16250086));o.position.y=.265,e.add(o);const a=new A(new ri(.16,.014,6,20),s);a.position.y=.26,a.rotation.x=Math.PI/2,e.add(a)}else if(i==="reel"){[-.03,.03].forEach(o=>{const a=new A(new vt(.19,.19,.016,20),n);a.rotation.x=Math.PI/2,a.position.set(0,.22,o),e.add(a)});const r=new A(new vt(.05,.05,.08,12),s);r.rotation.x=Math.PI/2,r.position.y=.22,e.add(r);for(let o=0;o<3;o++){const a=new A(new ut(.3,.03,.012),s);a.position.y=.22,a.rotation.z=o/3*Math.PI,e.add(a)}}return e}let $i=null;function sx(i){try{const t=window.AudioContext||window.webkitAudioContext;if(!t)return;$i=$i||new t,$i.state==="suspended"&&$i.resume();const e=$i.currentTime;[880,1320].forEach((n,s)=>{const r=$i.createOscillator(),o=$i.createGain();r.type="sine",r.frequency.value=n*(1+i%12*.015);const a=e+s*.07;o.gain.setValueAtTime(1e-4,a),o.gain.exponentialRampToValueAtTime(.16,a+.02),o.gain.exponentialRampToValueAtTime(1e-4,a+.34),r.connect(o),o.connect($i.destination),r.start(a),r.stop(a+.36)})}catch{}}function rx({onPick:i,onAllFound:t}={}){const e=new Set,n=[],s=[];let r=0,o=!1;function a(v,m,p,x,y){const b=new Yt;b.position.set(m,p,x);const P=ix(v.kind,v.color);P.scale.setScalar(.75),b.add(P);const R=[];P.traverse(K=>{K.isMesh&&K.material&&K.material.emissiveIntensity!==void 0&&R.push(K.material)});const C=new Rd(new Yc({map:th(),color:v.color,transparent:!0,blending:sr,depthWrite:!1,opacity:.32}));C.scale.setScalar(.8),C.position.y=.18,b.add(C),y.add(b);const N={def:v,group:b,glow:C,mats:R,baseY:p,phase:Math.random()*6.28,scene:y};return n.push(N),N}function c(v){v.scene.remove(v.group),v.group.traverse(p=>{p.isMesh&&p.geometry.dispose()});const m=n.indexOf(v);m>=0&&n.splice(m,1)}function l(v,m,p){const x=[];for(let y=0;y<14;y++){const b=new Rd(new Yc({map:th(),color:p,transparent:!0,blending:sr,depthWrite:!1,opacity:1})),P=Math.random()*Math.PI*2,R=.6+Math.random()*1.4;b.position.copy(m),b.scale.setScalar(.14+Math.random()*.1),b.userData.v=new L(Math.cos(P)*(.6+Math.random()),R,Math.sin(P)*(.6+Math.random())),v.add(b),x.push(b)}s.push({sprites:x,life:0})}function d(v){const m=v.group.position.clone();m.y+=.25;const p=v.scene,x=v.def.color;c(v),l(p,m,x),sx(e.size),e.has(v.def.id)||e.add(v.def.id),i&&i(v.def,e.size),e.size>=Wr&&!o&&(o=!0,t&&t())}function u(v,m){Ho.filter(p=>p.street).forEach(p=>{if(e.has(p.id))return;const x=m.places.get(p.street.near);if(!x)return;const y=x.entrance.x-x.center.x,b=x.entrance.z-x.center.z,P=Math.hypot(y,b)||1,R=y/P,C=b/P,N=x.entrance.x+R*2.6-C*p.street.side*3.4,K=x.entrance.z+C*2.6+R*p.street.side*3.4,_=(m.heightAt(N,K)||0)+.78;a(p,N,_,K,v)})}function h(v,m){Ho.filter(p=>p.place===v).forEach(p=>{if(e.has(p.id)||n.some(P=>P.def.id===p.id))return;const x=m.bounds,y=p.side*Math.max(1.2,x.maxX-1.9),b=x.minZ+p.depth*(x.maxZ-x.minZ);a(p,y,.78,b,m.scene)})}function f(v,m,p){r+=v;for(let x=n.length-1;x>=0;x--){const y=n[x];if(!(y.scene===p))continue;y.group.position.y=y.baseY+Math.sin(r*1.7+y.phase)*.07,y.group.rotation.y+=v*.9;const P=.55+.45*Math.sin(r*2.4+y.phase);y.glow.scale.setScalar(.72+P*.3),y.glow.material.opacity=.22+P*.22;for(const N of y.mats)N.emissiveIntensity=.34+P*.42;const R=y.group.position.x-m.x,C=y.group.position.z-m.z;R*R+C*C<1.15*1.15&&d(y)}for(let x=s.length-1;x>=0;x--){const y=s[x];y.life+=v;const b=y.life/.85;for(const P of y.sprites)P.position.addScaledVector(P.userData.v,v),P.userData.v.y-=v*2.2,P.material.opacity=Math.max(0,1-b);if(b>=1){for(const P of y.sprites)P.parent&&P.parent.remove(P),P.material.dispose();s.splice(x,1)}}}function g(v){e.clear(),(v||[]).forEach(m=>e.add(m));for(let m=n.length-1;m>=0;m--)e.has(n[m].def.id)&&c(n[m]);o=e.size>=Wr}return{addStreet:u,addInterior:h,update:f,setFound:g,get found(){return e},get count(){return e.size},get items(){return Ho},live:n}}function ox(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=t.createLinearGradient(0,0,0,256);e.addColorStop(0,"#2c5a72"),e.addColorStop(.5,"#356c85"),e.addColorStop(1,"#2a5468"),t.fillStyle=e,t.fillRect(0,0,256,256);for(let s=0;s<90;s++){const r=Math.random()*256,o=20+Math.random()*90,a=Math.random()*256;t.fillStyle=`rgba(255, 214, 160, ${.03+Math.random()*.09})`,t.fillRect(a,r,o,1.5+Math.random()*1.5)}const n=new mn(i);return n.colorSpace=ve,n.wrapS=n.wrapT=He,n.repeat.set(18,18),n}function ax(){const i=new Yt,t=new me({color:7031342,roughness:.85}),e=new me({color:14272676,roughness:.8}),n=new me({color:15918797,roughness:.95,side:hn,emissive:16767392,emissiveIntensity:.12}),s=new A(new ut(2.2,.62,5.4),t);s.position.y=.2,i.add(s),[-1,1].forEach(f=>{const g=new A(new qn(1.05,1.6,8,1,!1,0,Math.PI),t);g.rotation.x=-Math.PI/2,g.rotation.y=Math.PI/2,g.position.set(0,.2,f*3.4),i.add(g)});const r=new A(new ut(1.9,.08,5),e);r.position.y=.52,i.add(r),[-1,1].forEach(f=>{const g=new A(new ut(.1,.16,5.2),e);g.position.set(f*1.1,.6,0),i.add(g)});const o=new A(new vt(.06,.08,6.4,8),t);o.position.set(0,3.6,-.6),i.add(o);const a=new A(new vt(.045,.045,4.6,6),t);a.position.set(0,5.2,-.9),a.rotation.z=.42,a.rotation.x=-.12,i.add(a);const c=new A(new gn,n),l=new gn;l.setAttribute("position",new Be([0,6,-1.1,0,1.3,-1.6,-2,2.4,-1],3)),l.setIndex([0,1,2]),l.computeVertexNormals(),c.geometry=l,i.add(c);const d=new A(new ae(.14,10,8),new me({color:16769968,emissive:16757575,emissiveIntensity:1.4}));d.position.set(0,1.5,-3),i.add(d);const u=new A(new vt(.04,.04,.9,6),t);u.position.set(0,1,-3),i.add(u);const h=new ei(16763274,8,9,2);return h.position.set(0,1.6,-3),i.add(h),i}function cx({scene:i,dockX:t,groundHeight:e=0}){const n=new A(new Le(300,340),new me({map:ox(),roughness:.35,metalness:.25,color:10405592}));n.rotation.x=-Math.PI/2,n.position.set(t+140,e-.35,0),i.add(n);const s=new me({color:12428926,roughness:1}),r=new A(new ut(4,1.1,60),s);r.position.set(t-2,e-.2,0),i.add(r);const o=new me({color:8018490,roughness:.95}),a=new A(new ut(14,.25,3.2),o);a.position.set(t+5,e+.35,0),i.add(a);for(let v=0;v<4;v++)[-1,1].forEach(m=>{const p=new A(new vt(.13,.13,1.6,7),o);p.position.set(t+1.5+v*4,e+.1,m*1.5),i.add(p)});const c=ax();c.visible=!1,i.add(c);const l=new Gh([new L(t+8,0,0),new L(t+26,0,6),new L(t+48,0,-18),new L(t+40,0,-52),new L(t+10,0,-46),new L(t+2,0,-8),new L(t+8,0,0)]);let d=0,u=!1;const h=42,f=new L,g=new L;return{get active(){return u},get dock(){return{x:t+5,z:0}},start(){u=!0,d=0,c.visible=!0,c.position.copy(l.getPoint(0)),c.position.y=e-.18},stop(){u=!1,c.visible=!1},update(v,m,p){if(!u)return null;d=Math.min(1,d+v/h),l.getPoint(d,f),l.getPoint(Math.min(1,d+.002),g),c.position.set(f.x,e-.18+Math.sin(performance.now()/900)*.04,f.z);const x=Math.atan2(g.x-f.x,g.z-f.z);c.rotation.y=x,c.rotation.z=Math.sin(performance.now()/1400)*.012;const y=new L(Math.sin(x),0,Math.cos(x)),b=c.position.y+.56;return m.position.set(f.x+y.x*.6,b,f.z+y.z*.6),m.rotation.y=x,p&&(p.position.set(f.x-y.x*1.1+y.z*.5,b,f.z-y.z*1.1-y.x*.5),p.rotation.y=x),d>=1?(u=!1,c.visible=!1,{done:!0}):{done:!1,progress:d}}}}await document.fonts.load("700 64px Tajawal").catch(()=>{});const Oe=i=>document.getElementById(i),Qh="emyworld3d.save.v1",Ri=i=>Number(i).toLocaleString("ar-EG",{useGrouping:!1}),Kt={coins:0,love:0,stopsDone:0,visited:[],found:[],inside:null,introSeen:!1};let Ur=!1;const ur=Oe("game"),mi=new U_({canvas:ur,antialias:!0,powerPreference:"high-performance"});mi.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));mi.setSize(window.innerWidth,window.innerHeight);mi.outputColorSpace=ve;mi.toneMapping=dh;mi.toneMappingExposure=1.12;mi.shadowMap.enabled=!0;mi.shadowMap.type=ch;const zn=new In(58,window.innerWidth/window.innerHeight,.1,500),Ne=new ul;Ne.background=new ee(16238224);Ne.fog=new $r(16238224,110,420);const kr=new L(-.62,.3,-.72).normalize(),tu=new A(new ae(320,32,20),new ui({side:Ln,depthWrite:!1,uniforms:{top:{value:new ee(3878758)},mid:{value:new ee(13197662)},low:{value:new ee(16758906)},bot:{value:new ee(16769200)},sunDir:{value:kr}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`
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
      }`}));Ne.add(tu);const jo=new A(new Li(7,32),new De({color:16774351,transparent:!0,opacity:.95,fog:!1,depthWrite:!1})),Qo=new A(new Li(15,32),new De({color:16756838,transparent:!0,opacity:.16,fog:!1,depthWrite:!1,blending:sr}));jo.renderOrder=-2;Qo.renderOrder=-3;Ne.add(Qo);Ne.add(jo);const lx=new vl(16769725,11044703,1.75);Ne.add(lx);const En=new yl(16761466,2.4);En.position.copy(kr).multiplyScalar(90);En.castShadow=!0;En.shadow.mapSize.set(1024,1024);En.shadow.camera.left=-42;En.shadow.camera.right=42;En.shadow.camera.top=42;En.shadow.camera.bottom=-42;En.shadow.camera.near=1;En.shadow.camera.far=220;En.shadow.bias=-8e-4;En.shadow.normalBias=.04;Ne.add(En);Ne.add(En.target);const eu=new yl(10467040,.5);eu.position.set(30,18,40);Ne.add(eu);const nu=new yl(16760970,.95);nu.position.set(34,26,88);Ne.add(nu);const Kc=new Yt,dx=new De({color:8215122,fog:!0}),eh=new De({color:6702399,fog:!0});for(let i=0;i<120;i++){const t=i/120*Math.PI*2+.11;if(Math.abs(Math.sin(t))<.2)continue;const e=260+i*29%9*18,n=8+i*37%22,s=9+i*13%16,r=new A(new ut(s,n,s),i%3===0?eh:dx);if(r.position.set(Math.cos(t)*e,n/2-1.5,Math.sin(t)*e),r.rotation.y=-t,Kc.add(r),i%7===0){const o=new A(new vt(.9,1.5,n+14,8),eh);o.position.set(Math.cos(t)*e+6,(n+14)/2-1.5,Math.sin(t)*e),Kc.add(o)}}Ne.add(Kc);const Ze=Hv(Ne),As=rx({onPick:(i,t)=>{Kt.found.push(i.id),rs(),kn(),Di(`وجدت ${i.name} — ${Ri(t)} من ${Ri(Wr)}`,3e3)},onAllFound:()=>{Kt.unlockedRide=!0,kn(),Di("لقيت التلاتة عشر كلهم! الفلوكة بقت مستنياك عند المرسى",5200)}});function bl(i,{cast:t=!0}={}){i.traverse(e=>{if(!e.isMesh||e.name==="ground")return;(Array.isArray(e.material)?e.material:[e.material]).some(s=>s&&s.isMeshStandardMaterial)&&(e.castShadow=t,e.receiveShadow=!0)})}bl(Ne);await Promise.race([Ze.ready,new Promise(i=>setTimeout(i,5e3))]);As.addStreet(Ne,Ze);let Zc=-1/0;Ze.places.forEach(i=>{Zc=Math.max(Zc,i.center.x)});const Xr=cx({scene:Ne,dockX:Zc+18}),Ut=jh({height:1.49,girl:!1,skin:15318679,hair:4861984,top:8366296,lower:4082795,shoe:15262420}),_e=jh({height:1.42,girl:!0,skin:15977124,hair:5978662,top:15312814,lower:15312814,shoe:8014386,bag:9133628,hairLength:.15});Ne.add(Ut.root);Ne.add(_e.root);bl(Ut.root);bl(_e.root);const ta=Math.PI/2,li=new L(-20,.06,0);Ut.root.position.copy(li);Ut.root.rotation.y=ta;_e.root.position.set(li.x+1.2,.12,li.z+1.6);const ws=new Yt,ha=new A(new ri(1.6,.1,8,30),new De({color:16767370,transparent:!0,opacity:.95}));ha.rotation.x=-Math.PI/2;ha.position.y=.16;const Tl=new A(new vt(.8,.8,8,14,1,!0),new De({color:16767370,transparent:!0,opacity:.14,side:hn,depthWrite:!1}));Tl.position.y=4;ws.add(ha,Tl);Ne.add(ws);const he={yaw:ta+Math.PI,pitch:.33,dist:10.5},pn=new L(li.x,1.2,li.z);let iu=-10,nr="third";const Qn=new URLSearchParams(location.search);if(Qn.has("px")){const i=parseFloat(Qn.get("px")),t=parseFloat(Qn.get("pz")),e=Ze.heightAt(i,t);Ut.root.position.set(i,e,t),_e.root.position.set(i+1.3,e,t+1.7),he.yaw=parseFloat(Qn.get("yaw")||"0"),he.pitch=parseFloat(Qn.get("pitch")||"0.33"),he.dist=parseFloat(Qn.get("dist")||"10.5"),pn.set(i,1.2,t),Qn.has("pyaw")&&(Ut.root.rotation.y=parseFloat(Qn.get("pyaw")))}const nh=Qn.has("pyaw")?parseFloat(Qn.get("pyaw")):null;function ic(i){for(const t of Ze.colliders)if(i.x>t.minX-.4&&i.x<t.maxX+.4&&i.z>t.minZ-.4&&i.z<t.maxZ+.4)return!0;return!1}function hx(i){if(nr==="first"){const s=Ut.root.position.clone();s.y+=1.62;const r=new L(Math.sin(Ut.root.rotation.y),0,Math.cos(Ut.root.rotation.y));s.addScaledVector(r,.14),zn.position.copy(s);const o=new L(-Math.sin(he.yaw)*Math.cos(he.pitch),-Math.sin(he.pitch),-Math.cos(he.yaw)*Math.cos(he.pitch));zn.lookAt(s.clone().add(o)),Ut.root.visible=!1;return}Ut.root.visible=!0;const t=new L(Math.sin(he.yaw)*Math.cos(he.pitch),Math.sin(he.pitch),Math.cos(he.yaw)*Math.cos(he.pitch)).multiplyScalar(he.dist);let e=pn.clone().add(t);if(bs==="street"){const s=t.clone().normalize();let r=!1;for(let o=1;o>=.22;o-=.04){const a=pn.clone().add(s.clone().multiplyScalar(he.dist*o));if(!ic(a)){e=a,r=!0;break}}r||(e=pn.clone().add(s.clone().multiplyScalar(he.dist*.22)),e.y=pn.y+.9)}if(e.y=Math.max(e.y,1),bs==="interior"&&oi){const s=oi.bounds,r=Ss.clamp(e.x,s.minX+.4,s.maxX-.4),o=Ss.clamp(e.z,s.minZ+.4,s.maxZ-.4),a=Math.hypot(e.x-r,e.z-o);e.x=r,e.z=o,e.y=Math.min(e.y+a*.45,3.9)}if(ic(e)){const s=e.clone().sub(pn),r=s.length();if(r>.001){s.divideScalar(r);for(let o=r;o>.5;o-=.15){const a=pn.clone().add(s.clone().multiplyScalar(o));if(!ic(a)){e=a;break}}}}const n=1-Math.pow(.0015,i);zn.position.lerp(e,n),zn.lookAt(pn)}const Pi={x:0,y:0,active:!1},ti=new Set,ir=Oe("joyBase"),ux=Oe("joyKnob");let ea=null,Jc={x:0,y:0};const Lr=46;function su(i,t){ux.style.transform=`translate(${i}px, ${t}px)`}ir.addEventListener("pointerdown",i=>{ea=i.pointerId;const t=ir.getBoundingClientRect();Jc={x:t.left+t.width/2,y:t.top+t.height/2},ir.setPointerCapture(i.pointerId),ou(i),i.preventDefault()});ir.addEventListener("pointermove",i=>{i.pointerId===ea&&ou(i)});function ru(i){i.pointerId===ea&&(ea=null,Pi.x=0,Pi.y=0,Pi.active=!1,su(0,0))}ir.addEventListener("pointerup",ru);ir.addEventListener("pointercancel",ru);function ou(i){let t=i.clientX-Jc.x,e=i.clientY-Jc.y;const n=Math.hypot(t,e);n>Lr&&(t=t/n*Lr,e=e/n*Lr),su(t,e),Pi.x=t/Lr,Pi.y=-e/Lr,Pi.active=!0}let qr=null,Go={x:0,y:0};ur.addEventListener("pointerdown",i=>{qr=i.pointerId,Go={x:i.clientX,y:i.clientY},ur.setPointerCapture(i.pointerId)});ur.addEventListener("pointermove",i=>{if(i.pointerId!==qr)return;const t=i.clientX-Go.x,e=i.clientY-Go.y;Go={x:i.clientX,y:i.clientY},he.yaw-=t*.006,he.pitch=Ss.clamp(he.pitch+e*.004,.08,1),iu=performance.now()/1e3});ur.addEventListener("pointerup",i=>{i.pointerId===qr&&(qr=null)});ur.addEventListener("pointercancel",()=>{qr=null});window.addEventListener("keydown",i=>ti.add(i.key.toLowerCase()));window.addEventListener("keyup",i=>ti.delete(i.key.toLowerCase()));function fx(i,t,e){for(const n of e){const s=n.minX-t,r=n.maxX+t,o=n.minZ-t,a=n.maxZ+t;if(i.x>s&&i.x<r&&i.z>o&&i.z<a){const c=i.x-s,l=r-i.x,d=i.z-o,u=a-i.z,h=Math.min(c,l,d,u);h===c?i.x=s:h===l?i.x=r:h===d?i.z=o:i.z=a}}}let ih=null;function Di(i,t=3600){const e=Oe("toast");e.textContent=i,e.classList.remove("hidden"),clearTimeout(ih),ih=setTimeout(()=>e.classList.add("hidden"),t)}function rs(){Oe("coins").textContent=Ri(Kt.coins),Oe("stops").textContent=`محطة ${Ri(Kt.stopsDone)} / ١٣`;const i=Kt.love>=15?3:Kt.love>=10?2:Kt.love>=5?1:0;Oe("love").textContent=`القرب: ${ci.loveTiers[i]}`,Oe("found").textContent=`${Ri(Kt.found.length)} / ${Ri(Wr)}`}function ns(i,t){const e=Oe("actionBtn");if(!i){e.classList.add("hidden"),e.onclick=null;return}e.textContent=i,e.classList.remove("hidden"),e.onclick=t}function kn(){if(Ur)try{localStorage.setItem(Qh,JSON.stringify({v:1,coins:Kt.coins,love:Kt.love,stopsDone:Kt.stopsDone,visited:Kt.visited,found:Kt.found,x:Ut.root.position.x,z:Ut.root.position.z,inside:Kt.inside,cam:nr,introSeen:Kt.introSeen,savedAt:Date.now()}))}catch{}}function px(){try{const i=localStorage.getItem(Qh);if(!i)return null;const t=JSON.parse(i);return!t||t.v!==1?null:t}catch{return null}}function mx(i){Kt.coins=i.coins||0,Kt.love=i.love||0,Kt.stopsDone=i.stopsDone||0,Kt.visited=Array.isArray(i.visited)?i.visited.slice():[],Kt.found=Array.isArray(i.found)?i.found.slice():[],As.setFound(Kt.found),Kt.introSeen=!!i.introSeen,i.cam&&cu(i.cam,!0),typeof i.x=="number"&&typeof i.z=="number"&&(Ut.root.position.set(i.x,Ze.heightAt(i.x,i.z),i.z),_e.root.position.set(i.x+1.2,Ze.heightAt(i.x+1.2,i.z+1.4),i.z+1.4),pn.set(i.x,1.2,i.z)),rs(),i.inside&&wl(i.inside)&&Rl(i.inside,!0)}function gx(){Kt.coins=0,Kt.love=0,Kt.stopsDone=0,Kt.visited=[],Kt.found=[],As.setFound([]),Ut.root.position.copy(li),_e.root.position.set(li.x+1.2,.12,li.z+1.6),pn.set(li.x,1.2,li.z),Ut.root.rotation.y=ta,he.yaw=ta+Math.PI,rs()}function sh({title:i,lines:t=[],buttons:e=[]}){Oe("ovTitle").textContent=i;const n=Oe("ovLines");n.innerHTML="",t.forEach(r=>{const o=document.createElement("p");o.className="line",o.textContent=r,n.appendChild(o)});const s=Oe("ovButtons");s.innerHTML="",e.forEach(r=>{const o=document.createElement("button");o.className=r.cls||"primary",o.textContent=r.label,o.onclick=r.onClick,s.appendChild(o)}),Oe("overlay").classList.remove("hidden")}function Io(){Oe("overlay").classList.add("hidden")}function _x(){const i=Oe("placesList");i.innerHTML="";let t=null,e=null;if(Kt.inside)t=Kt.inside,e="in";else{let s=1/0;es.forEach(r=>{const o=Ze.places.get(r.id);if(!o)return;const a=Math.hypot(o.entrance.x-Ut.root.position.x,o.entrance.z-Ut.root.position.z);a<s&&(s=a,t=r.id)}),e=s<3?"in":"near"}let n=null;if(es.forEach(s=>{const r=s.id===t,o=document.createElement("button");o.className="place-item"+(Kt.visited.includes(s.id)?" done":"")+(r?e==="in"?" here":" near":""),r&&(n=o);const a=document.createElement("span");if(a.textContent=s.name,r){const l=document.createElement("span");l.className="hereTag",l.textContent=e==="in"?"إنت هنا":"أقرب مكان ليك",a.appendChild(l)}const c=document.createElement("span");c.className="num",c.textContent=s.tour?Ri(s.tour):"•",o.appendChild(a),o.appendChild(c),o.onclick=()=>{Oe("placesPanel").classList.add("hidden"),Kt.inside&&ua(!0);const l=Ze.places.get(s.id);Ut.root.position.set(l.entrance.x,Ze.heightAt(l.entrance.x,l.entrance.z),l.entrance.z),_e.root.position.set(l.entrance.x+1.5,.12,l.entrance.z+1.6),pn.set(l.entrance.x,1.2,l.entrance.z),Al(l,l.entrance.x,l.entrance.z),Di(s.blurb,5200),kn()},i.appendChild(o)}),n){const s=i.getBoundingClientRect(),r=n.getBoundingClientRect();(r.top<s.top||r.bottom>s.bottom)&&(i.scrollTop+=r.top-s.top-i.clientHeight/2+r.height/2)}}Oe("placesBtn").onclick=()=>{Oe("placesPanel").classList.remove("hidden"),_x()};Oe("closePlaces").onclick=()=>Oe("placesPanel").classList.add("hidden");const sc=new Map;let oi=null,bs="street";function Al(i,t,e){const n=i.center.x-t,s=i.center.z-e;!n&&!s||(Ut.root.rotation.y=Math.atan2(n,s),he.yaw=Math.atan2(-n,-s))}function Rl(i,t=!1){const e=wl(i);if(!e)return;if(!sc.has(i)){const s=nx(e);As.addInterior(i,s),sc.set(i,s)}const n=sc.get(i);oi=n,bs="interior",Kt.inside=i,Ne.remove(Ut.root),Ne.remove(_e.root),Ne.remove(ws),n.scene.add(Ut.root),n.scene.add(_e.root),Ut.root.position.set(0,0,1.6),Ut.root.rotation.y=Math.PI,_e.root.position.set(1.7,0,2.7),pn.set(0,1.6,1.6),he.dist=n.camDist||11,he.yaw=0,he.pitch=.33,Oe("exitBtn").classList.remove("hidden"),ns(null),t||Di(e.blurb,4200),kn()}function ua(i=!1){const t=Kt.inside;if(!t)return;const e=Ze.places.get(t);oi.scene.remove(Ut.root),oi.scene.remove(_e.root),Ne.add(Ut.root),Ne.add(_e.root),Ne.add(ws),Ut.root.position.set(e.entrance.x,Ze.heightAt(e.entrance.x,e.entrance.z),e.entrance.z+2.2),_e.root.position.set(e.entrance.x+1.5,.12,e.entrance.z+2.4),pn.set(e.entrance.x,1.2,e.entrance.z),Al(e,e.entrance.x,e.entrance.z+2.2),he.dist=11,bs="street",Kt.inside=null,oi=null,Oe("exitBtn").classList.add("hidden"),ns(null),i||kn()}Oe("exitBtn").onclick=()=>ua(!1);function au(){Xr.active||(bs==="interior"&&ua(!0),Xr.start(),he.yaw=-Math.PI/2,he.pitch=.26,he.dist=9.5,Di("الفلوكة بقت ليك — اتفرج على البلد من المية",4600))}function vx(){const i=Ze.places.get("nile");i&&(Ut.root.position.set(i.entrance.x,Ze.heightAt(i.entrance.x,i.entrance.z),i.entrance.z+2.2),_e.root.position.set(i.entrance.x+1.5,.12,i.entrance.z+2.4),pn.set(i.entrance.x,1.2,i.entrance.z),Al(i,i.entrance.x,i.entrance.z+2.2),he.dist=11,Di("وصلنا المرسى تاني",3600),kn())}function cu(i,t){nr=i==="first"?"first":"third",Ut.root.visible=nr==="third",Oe("camBtn").textContent=nr==="third"?"أول شخص":"خلف الشخص",t||kn()}Oe("camBtn").onclick=()=>cu(nr==="third"?"first":"third",!1);function xx(){return Sv.find(i=>!Kt.visited.includes(i.id))||null}function yx(i){if(Kt.visited.includes(i.id))return;Kt.visited.push(i.id),Kt.stopsDone=Kt.visited.length,Kt.coins+=5,rs();const t=13-Kt.stopsDone;Di(`محطة ${Ri(i.tour)}: ${i.name} — ٥ عملات${t>0?` · فاضل ${Ri(t)}`:" · خلصت الجولة!"}`,4200),kn()}const Zi=new L;let rh=0,Lo=0,rc=0;function lu(){let i=Pi.x,t=Pi.y,e=Math.hypot(i,t);return e<.12&&(i=(ti.has("d")||ti.has("arrowright")?1:0)-(ti.has("a")||ti.has("arrowleft")?1:0),t=(ti.has("w")||ti.has("arrowup")?1:0)-(ti.has("s")||ti.has("arrowdown")?1:0),e=Math.hypot(i,t)),{ix:i,iy:t,mag:e}}function na(i,t,e){let n=(t-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*e}function jc(i,t,e,n,s,r){i.root.position.x+=t.x*e*n,i.root.position.z+=t.z*e*n,fx(i.root.position,.34,s),i.root.position.y=r(i.root.position.x,i.root.position.z);const o=Math.atan2(t.x,t.z);i.root.rotation.y=na(i.root.rotation.y,o,Math.min(1,n*12))}function Mx(i){const{ix:t,iy:e,mag:n}=lu(),s=n>.12;let r=!1;if(s){const l=t/n,d=e/n,u=new L(-Math.sin(he.yaw),0,-Math.cos(he.yaw)),h=new L(Math.cos(he.yaw),0,-Math.sin(he.yaw));Zi.copy(u).multiplyScalar(d).add(h.clone().multiplyScalar(l)).normalize(),r=n>.86||ti.has("shift");const f=r?5.2:2.3;jc(Ut,Zi,f,i,Ze.colliders,Ze.heightAt),Ut.play(r?"run":"walk"),Ut.mixer.timeScale=Ss.clamp(f/(r?3.23:1.6),.7,1.9),rc+=f*i,performance.now()/1e3-iu>1.1&&(he.yaw=na(he.yaw,Ut.root.rotation.y+Math.PI,Math.min(1,i*1.4)));const g=new L(-Zi.x,0,-Zi.z).multiplyScalar(1.5),v=new L(Zi.z,0,-Zi.x).multiplyScalar(.7),p=Ut.root.position.clone().add(g).add(v).clone().sub(_e.root.position);if(p.y=0,p.length()>.35){const y=p.normalize(),b=Math.min(f*1.15,6.2);jc(_e,y,b,i,Ze.colliders,Ze.heightAt),_e.play(r?"run":"walk"),_e.mixer.timeScale=_e.current==="run"?1.05:.95+Math.min(n,1)*.35}else _e.play("idle"),_e.root.rotation.y=na(_e.root.rotation.y,Ut.root.rotation.y,Math.min(1,i*4));Lo+=i,Lo>17&&(Lo=0,Di(ci.emyLines[rh%ci.emyLines.length],4200),rh+=1)}else Ut.play("idle"),_e.play("idle"),Lo=0;pn.lerp(new L(Ut.root.position.x,Ut.root.position.y+1.25,Ut.root.position.z),Math.min(1,i*8));const o=xx();if(o){const l=Ze.places.get(o.id);ws.position.set(l.entrance.x,.12,l.entrance.z);const d=1+Math.sin(rc*1.6)*.06;ha.scale.setScalar(d),Tl.material.opacity=.1+Math.sin(rc*1.6)*.03,ws.visible=!0}else ws.visible=!1;let a=null,c=1e9;for(const l of es){const d=Ze.places.get(l.id),u=Math.hypot(d.entrance.x-Ut.root.position.x,d.entrance.z-Ut.root.position.z);u<12&&u<c&&(c=u,a={place:l,spot:d})}a?(c<9&&yx(a.place),a.place.id==="villa"?ns(null):ns(a.place.enterLabel,()=>Rl(a.place.id))):ns(null),As.update(i,Ut.root.position,Ne),Ze.update(i)}function Sx(i){const{ix:t,iy:e,mag:n}=lu();if(n>.12){const c=t/n,l=e/n,d=new L(-Math.sin(he.yaw),0,-Math.cos(he.yaw)),u=new L(Math.cos(he.yaw),0,-Math.sin(he.yaw));Zi.copy(d).multiplyScalar(l).add(u.clone().multiplyScalar(c)).normalize();const h=2.4,f=Ut.root.position.clone();jc(Ut,Zi,h,i,[],()=>0);const g=oi.bounds;Ut.root.position.x=Ss.clamp(Ut.root.position.x,g.minX,g.maxX),Ut.root.position.z=Ss.clamp(Ut.root.position.z,g.minZ,g.maxZ-1.6),Ut.play("walk"),Ut.mixer.timeScale=Ss.clamp(h/1.6,.7,1.9);const v=f.clone().sub(_e.root.position);if(v.y=0,v.length()>.5){const m=v.normalize();_e.root.position.addScaledVector(m,Math.min(h*1.1,4)*i),_e.root.rotation.y=na(_e.root.rotation.y,Math.atan2(m.x,m.z),Math.min(1,i*10)),_e.play("walk")}else _e.play("idle")}else Ut.play("idle"),_e.play("idle");pn.lerp(new L(Ut.root.position.x,Ut.root.position.y+1.15,Ut.root.position.z),Math.min(1,i*8));const r=oi.hotspot,o=Math.hypot(Ut.root.position.x-r.x,Ut.root.position.z-r.z),a=wl(Kt.inside);o<r.r+.8?Kt.inside==="nile"&&Kt.found.length>=Wr?ns("اركب الفلوكة",()=>au()):ns(a.hotspotLabel,()=>{Kt.coins+=2,Kt.love+=1,rs(),Di(`${a.hotspotLabel} — +٢ عملة`,3200),kn()}):ns(ci.exit,()=>ua(!1)),As.update(i,Ut.root.position,oi.scene),oi.update(i)}const wx=new cv;let oh=!1;function du(){const i=Math.min(wx.getDelta(),.05);if(Xr.active){const e=Xr.update(i,Ut.root,_e.root);pn.lerp(new L(Ut.root.position.x,Ut.root.position.y+1.15,Ut.root.position.z),Math.min(1,i*8)),Ut.play("idle"),_e.play("idle"),e&&e.done&&vx()}else bs==="street"?Mx(i):Sx(i);nh!==null&&(Ut.root.rotation.y=nh),hx(i),Ut.mixer.update(i),_e.mixer.update(i);const t=Ut.root.position;En.position.copy(t).addScaledVector(kr,90),En.target.position.copy(t),En.target.updateMatrixWorld(),tu.position.copy(zn.position),Qo.position.copy(zn.position).addScaledVector(kr,300),jo.position.copy(zn.position).addScaledVector(kr,300),Qo.lookAt(zn.position),jo.lookAt(zn.position),mi.render(bs==="street"?Ne:oi.scene,zn),oh||(oh=!0,Oe("loading").classList.add("hidden"),Ex()),requestAnimationFrame(du)}function Ex(){if(Qn.has("px")){Io(),Kt.introSeen=!0,Ur=!0,rs();return}const i=px();i&&i.introSeen?sh({title:ci.resume,lines:[],buttons:[{label:ci.resumeYes,cls:"primary",onClick:()=>{Io(),Ur=!0,mx(i)}},{label:ci.resumeNo,cls:"ghost",onClick:()=>{Io(),gx(),Kt.introSeen=!0,Ur=!0,kn()}}]}):sh({title:ci.title,lines:ci.intro,buttons:[{label:ci.start,cls:"primary",onClick:()=>{Io(),Kt.introSeen=!0,Ur=!0,kn()}}]}),rs()}window.__dbg={player:Ut,emy:_e,cam:he,camera:zn,scene:Ne,renderer:mi,input:Pi,enterPlace:Rl,collectibles:As,ride:Xr,startRide:au,state:Kt,exitPlace:typeof exitPlace=="function"?exitPlace:null};window.addEventListener("resize",()=>{zn.aspect=window.innerWidth/window.innerHeight,zn.updateProjectionMatrix(),mi.setSize(window.innerWidth,window.innerHeight)});document.addEventListener("visibilitychange",()=>{document.hidden&&kn()});window.addEventListener("pagehide",kn);rs();du();
